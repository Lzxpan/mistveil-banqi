// node tests/audio.mjs   |   AUDIO_DIR=/tmp/banqi-music node tests/audio.mjs
// Chromium executes the same Web Audio graphs as the game, without a dev server.
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import ts from 'typescript'

const output = process.env.AUDIO_DIR
if (output) mkdirSync(output, { recursive: true })
const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync)
const browser = await chromium.launch({ executablePath })
const errors = []
const page = await browser.newPage()
page.on('pageerror', e => errors.push(e.message))

// Optional 16-bit PCM exports, without normalization or gain changes.
async function saveWav(track, rate, frames) {
  const bytes = frames * 4
  const wav = Buffer.alloc(44 + bytes)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(bytes + 36, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(2, 22)
  wav.writeUInt32LE(rate, 24)
  wav.writeUInt32LE(rate * 4, 28)
  wav.writeUInt16LE(4, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(bytes, 40)
  for (let start = 0; start < frames; start += 131072) {
    const data = await page.evaluate(start => {
      const end = Math.min(start + 131072, window.rendered.length)
      const left = window.rendered.getChannelData(0)
      const right = window.rendered.getChannelData(1)
      const pcm = new Int16Array((end - start) * 2)
      for (let i = start; i < end; i++) {
        pcm[2 * (i - start)] = Math.round(left[i] * 32767)
        pcm[2 * (i - start) + 1] = Math.round(right[i] * 32767)
      }
      const raw = new Uint8Array(pcm.buffer)
      let binary = ''
      for (let i = 0; i < raw.length; i += 8192) binary += String.fromCharCode(...raw.subarray(i, i + 8192))
      return btoa(binary)
    }, start)
    Buffer.from(data, 'base64').copy(wav, 44 + 4 * start)
  }
  writeFileSync(join(output, track + '.wav'), wav)
}

try {
  const sources = new Map()
  for (const path of ['audio.ts', 'music.ts', 'audio/score.ts']) {
    const code = readFileSync(new URL('../src/' + path, import.meta.url), 'utf8')
    sources.set('/' + path, ts.transpileModule(code, {
      compilerOptions: { target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext },
    }).outputText)
  }
  await page.route('**/*', route => {
    const path = new URL(route.request().url()).pathname
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<button>play</button>' })
    if (!sources.has(path)) return route.abort()
    return route.fulfill({ contentType: 'text/javascript', body: sources.get(path) })
  })
  await page.goto('http://localhost/')
  await page.evaluate(async () => {
    window.music = await import('/music.ts')
    window.audio = await import('/audio.ts')
  })
  for (const track of ['guqin', 'bamboo']) {
    const report = await page.evaluate(async key => {
      const { scores, instruments, renderTrack, ensemble, tracks } = window.music
      const score = scores[key]
      // Find actual, overlapping notation, then render each stem independently
      // in that same window. Merely declaring ten instrument names cannot pass.
      const windowStart = score.notes.find(n =>
        new Set(score.notes.filter(m => m.at <= n.at && m.at + m.duration > n.at + .11).map(m => m.part)).size === 10
      )?.at
      if (windowStart == null) throw Error('沒有十聲部重疊的合奏段')
      const stems = {}
      for (const part of Object.keys(instruments)) {
        const ctx = new OfflineAudioContext(2, 24000, 24000)
        const band = ensemble(ctx, ctx.destination)
        const start = windowStart - .4
        for (const n of score.notes) {
          if (n.part === part && n.at >= start && n.at <= windowStart) band.play(n, n.at - start)
        }
        const buffer = await ctx.startRendering()
        const samples = buffer.getChannelData(0).subarray(10080, 12000)
        stems[instruments[part]] = Math.max(...samples.map(Math.abs))
      }
      const mix = await renderTrack(key)
      window.rendered = mix
      let peak = 0, sum = 0, spread = 0
      const left = mix.getChannelData(0), right = mix.getChannelData(1)
      for (let i = 0; i < mix.length; i++) {
        if (!Number.isFinite(left[i] + right[i])) throw Error('音訊樣本無效')
        peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]))
        sum += left[i] ** 2 + right[i] ** 2
        spread += (left[i] - right[i]) ** 2
      }
      return {
        track: tracks[key], notes: score.notes.length, seconds: mix.duration, frames: mix.length, rate: mix.sampleRate,
        peak, rms: Math.sqrt(sum / (2 * mix.length)), stereo: Math.sqrt(spread / mix.length),
        togetherAt: windowStart, stems,
      }
    }, track)
    console.log(report)
    assert.equal(report.seconds, track === 'guqin' ? 56.96 : 61.44)
    assert.equal(Object.keys(report.stems).length, 10)
    for (const [part, peak] of Object.entries(report.stems)) assert.ok(peak > .0005, part)
    assert.ok(report.peak > .08 && report.peak < .93)
    assert.ok(report.rms > .01 && report.rms < .16 && report.stereo > .001)
    if (output) await saveWav(track, report.rate, report.frames)
  }

  // Observe the real-time buses without altering gain or clock semantics.
  await page.evaluate(() => {
    const connect = AudioNode.prototype.connect
    const start = AudioBufferSourceNode.prototype.start
    window.buses = []
    window.voices = []
    AudioNode.prototype.connect = function (to, ...args) {
      if (to instanceof AudioDestinationNode) window.buses.push(this)
      return connect.call(this, to, ...args)
    }
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.voices.push(this)
      return start.apply(this, args)
    }
    document.addEventListener('pointerdown', window.audio.unlockAudio)
    window.audio.setAudio(true, true)
  })
  await page.click('button')
  await page.waitForFunction(() => window.buses[0]?.context.state === 'running' && window.voices.length)
  const controls = await page.evaluate(async () => {
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
    const [fx, music] = window.buses
    const { setAudio, playSound } = window.audio
    const levels = () => [fx, music].map(bus => Math.round(bus.gain.value * 100))
    const initial = levels()
    setAudio(true, true, 'guqin', 20, 90)
    // Chromium can defer an idle bus's gain automation until it has input.
    playSound('preview')
    await wait(275)
    const sliders = levels()
    const before = window.voices.length
    setAudio(true, true, 'bamboo', 20, 90)
    const switched = window.voices.length > before
    const effects = ['threat', 'preview', 'turn'].map(cue => {
      const count = window.voices.length
      playSound(cue)
      return window.voices.length > count
    })
    setAudio(true, true, 'bamboo', 0, 43)
    await wait(280)
    const noEffects = levels()
    const count = window.voices.length
    playSound('dice')
    const muted = window.voices.length === count
    setAudio(true, true, 'bamboo', 40, 0)
    playSound('preview')
    await wait(240)
    const noMusic = levels()
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
    await wait(175)
    const background = fx.context.state
    delete document.hidden
    document.dispatchEvent(new Event('visibilitychange'))
    await wait(175)
    const returned = fx.context.state
    setAudio(false, false)
    await wait(175)
    return { initial, sliders, switched, effects, noEffects, muted, noMusic, background, returned, stopped: fx.context.state }
  })
  assert.deepEqual(controls, {
    initial: [80, 50], sliders: [20, 90], switched: true, effects: [true, true, true],
    noEffects: [0, 43], muted: true, noMusic: [40, 0], background: 'suspended', returned: 'running', stopped: 'suspended',
  })
  assert.deepEqual(errors, [])
  console.log('✔ 兩首十聲部合奏、即時切曲、獨立音量、新提示音與背景暫停')
} finally {
  await browser.close()
}
