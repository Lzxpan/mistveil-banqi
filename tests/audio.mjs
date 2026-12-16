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

function stereoWav(rate, frames) {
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
  return wav
}

// Optional 16-bit PCM exports, without normalization or gain changes.
async function saveWav(track, rate, frames) {
  const wav = stereoWav(rate, frames)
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
  for (const path of ['audio.ts', 'music.ts', 'audio/score.ts', 'audio/partial.ts']) {
    const code = readFileSync(new URL('../src/' + path, import.meta.url), 'utf8')
    sources.set('/' + path, ts.transpileModule(code, {
      compilerOptions: { target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext },
    }).outputText)
  }
  // A 1-second reference tone exercises real decoding and playback, without
  // bundling a recording or depending on the availability of a voice service.
  const line = stereoWav(8000, 8000)
  for (let frame = 0; frame < 8000; frame++) {
    const sample = Math.round(8000 * Math.sin(frame * Math.PI / 16))
    for (const offset of [44, 46]) line.writeInt16LE(sample, offset + frame * 4)
  }
  await page.route('**/*', route => {
    const path = new URL(route.request().url()).pathname
    if (path === '/speech.wav') return route.fulfill({ contentType: 'audio/wav', body: line })
    if (path === '/damaged.wav') return route.fulfill({ contentType: 'audio/wav', body: 'bad audio' })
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
      const { notes, length } = score
      const unit = key === 'guqin' ? .445 : .16
      const phrases = key === 'guqin' ? 16 : 32
      const beats = key === 'guqin' ? 8 : 12
      const theme = key === 'guqin' ? 'qin' : 'xiao'
      const motif = notes.filter(n => n.part === theme && n.at < beats * unit)
        .map(n => [Number((n.at / unit).toFixed(2)), n.pitch])
      // Check phrase starts in the actual performance, including the variation.
      for (let phrase = 0; phrase < phrases; phrase++) {
        if (!notes.some(n => n.part === 'qin' && Math.abs(n.at - phrase * beats * unit) < 1e-7)) {
          throw Error('樂句未按指定拍速開始')
        }
      }
      if (!notes.every(n => n.at >= 0 && n.duration > 0 && n.at + n.duration <= length)) {
        throw Error('樂句超出循環範圍')
      }
      const flute = variation => notes.filter(n => n.part === 'dizi' && (n.at >= length / 2) === variation)
        .map(n => n.pitch)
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
        togetherAt: windowStart, stems, motif, fluteA: flute(false), fluteB: flute(true),
        seam: Math.max(Math.abs(left[0]-left.at(-1)), Math.abs(right[0]-right.at(-1))),
      }
    }, track)
    const { motif, fluteA, fluteB, ...mix } = report
    console.log(mix)
    assert.deepEqual(motif, track === 'guqin'
      ? [[0,-7],[.25,5],[1.5,7],[2,9],[3.5,7],[5,0],[5.4,5]]
      : [[.5,2],[3,7],[6,10],[8,7],[10,5]])
    assert.ok(fluteA.length && fluteB.length)
    assert.notDeepEqual(fluteA, fluteB)
    assert.ok(report.seam < .001, '循環交界振幅差過大')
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
    const create = AudioContext.prototype.createBuffer
    window.buses = []
    window.voices = []
    window.samples = 0
    AudioContext.prototype.createBuffer = function (...args) {
      window.samples++
      return create.apply(this, args)
    }
    AudioNode.prototype.connect = function (to, ...args) {
      if (to instanceof AudioDestinationNode) window.buses.push(this)
      return connect.call(this, to, ...args)
    }
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.voices.push(this)
      return start.apply(this, args)
    }
    document.addEventListener('pointerdown', window.audio.unlockAudio)
    document.addEventListener('pointerdown', () => {
      window.samplesDuringGesture = window.samples
      // The first tap may also switch music off before warming is complete.
      window.audio.setAudio(true, false)
    }, { once: true })
    window.audio.setAudio(true, true)
  })
  await page.click('button')
  await page.waitForTimeout(120)
  assert.deepEqual(await page.evaluate(() => [window.samplesDuringGesture, window.samples, window.voices.length]),
    [0, 0, 0], '首次觸控先解鎖，停止配樂時取消準備，避免延遲播放')
  await page.evaluate(() => window.audio.setAudio(true, true))
  await page.waitForFunction(() => window.buses[0]?.context.state === 'running' && window.voices.length &&
    Math.abs(window.buses[1].gain.value - .5) < .001)
  const controls = await page.evaluate(async () => {
    const [fx, music] = window.buses
    const { setAudio, playSound } = window.audio
    const levels = () => [fx, music].map(bus => Math.round(bus.gain.value * 100))
    // Audio automation runs on the audio clock. A loaded CI browser may
    // advance that clock more slowly than the wall clock between callbacks.
    const until = async ready => {
      const deadline = performance.now() + 3000
      while (!ready() && performance.now() < deadline) await new Promise(resolve => setTimeout(resolve, 25))
    }
    const settled = async () => {
      const target = fx.context.currentTime + .28
      await until(() => fx.context.currentTime >= target)
      return levels()
    }
    const initial = levels()
    setAudio(true, true, 'guqin', 20, 90)
    // Chromium can defer an idle bus's gain automation until it has input.
    playSound('preview')
    const sliders = await settled()
    const before = window.voices.length
    setAudio(true, true, 'bamboo', 20, 90)
    const switched = window.voices.length > before
    const effects = ['threat', 'preview', 'turn'].map(cue => {
      const count = window.voices.length
      playSound(cue)
      return window.voices.length > count
    })
    setAudio(true, true, 'bamboo', 0, 43)
    const noEffects = await settled()
    const count = window.voices.length
    playSound('dice')
    const muted = window.voices.length === count
    setAudio(true, true, 'bamboo', 40, 0)
    playSound('preview')
    const noMusic = await settled()
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
    await until(() => fx.context.state === 'suspended')
    const background = fx.context.state
    delete document.hidden
    document.dispatchEvent(new Event('visibilitychange'))
    await until(() => fx.context.state === 'running')
    const returned = fx.context.state
    setAudio(false, false)
    await until(() => fx.context.state === 'suspended')
    return { initial, sliders, switched, effects, noEffects, muted, noMusic, background, returned, stopped: fx.context.state }
  })
  assert.deepEqual(controls, {
    initial: [80, 50], sliders: [20, 90], switched: true, effects: [true, true, true],
    noEffects: [0, 43], muted: true, noMusic: [40, 0], background: 'suspended', returned: 'running', stopped: 'suspended',
  })
  await page.evaluate(() => {
    window.audio.setAudio(true, true, 'guqin', 80, 60)
    window.audio.playSound('turn')
    window.audio.playVoice('/speech.wav', .7)
  })
  await page.waitForFunction(() => {
    const [fx, music, speech] = window.buses
    return Math.abs(speech.gain.value - .7) < .001 && Math.abs(music.gain.value - .301) < .002 &&
      Math.abs(fx.gain.value - .8) < .001
  }, null, { timeout: 4000 })
  const restored = () => page.waitForFunction(() => Math.abs(window.buses[1].gain.value - .6) < .001)
  await restored()
  await page.evaluate(() => window.audio.playVoice('/speech.wav', .4))
  await page.waitForFunction(() => window.buses[1].gain.value < .315)
  await page.evaluate(() => window.audio.stopVoice())
  await restored()
  await page.evaluate(() => window.audio.playVoice('/damaged.wav', .5))
  await page.waitForTimeout(250)
  assert.ok(await page.evaluate(() => Math.abs(window.buses[1].gain.value - .6) < .001))
  // Narration has its own switch even when effects and the music are both off.
  await page.evaluate(() => {
    window.audio.setAudio(false, false)
    window.audio.playVoice('/speech.wav', .55, seconds => { window.spokenDuration = seconds })
  })
  await page.waitForFunction(() => window.spokenDuration === 1 && Math.abs(window.buses[2].gain.value - .55) < .001 &&
    window.buses[2].context.state === 'running')
  // An older decode can finish after a different line has already begun.
  // Hold its completion (not the fetch) to exercise the race beyond AbortController.
  await page.evaluate(() => {
    const ctx = window.buses[2].context
    const decode = ctx.decodeAudioData
    ctx.decodeAudioData = async function (...args) {
      ctx.decodeAudioData = decode
      const buffer = await decode.apply(this, args)
      await new Promise(resolve => { window.releaseOld = resolve })
      return buffer
    }
    window.beforeSwitch = window.voices.length
    window.started = []
    window.audio.playVoice('/speech.wav?old', .25, () => window.started.push('old'))
  })
  await page.waitForFunction(() => !!window.releaseOld)
  await page.evaluate(() => window.audio.playVoice('/speech.wav?new', .85, () => window.started.push('new')))
  await page.waitForFunction(() => window.started.includes('new'))
  await page.evaluate(() => window.releaseOld())
  assert.deepEqual(await page.evaluate(() => window.started), ['new'])
  assert.equal(await page.evaluate(() => window.voices.length - window.beforeSwitch), 1)
  await page.waitForFunction(() => Math.abs(window.buses[2].gain.value - .85) < .001)
  const cache = await page.evaluate(async () => {
    const ctx = window.buses[2].context
    const originalFetch = window.fetch
    const originalDecode = ctx.decodeAudioData
    const loads = []
    let decoded = 0
    window.fetch = function (url, ...args) {
      loads.push(url.split('?').at(-1))
      return originalFetch.call(this, url, ...args)
    }
    ctx.decodeAudioData = function (...args) {
      decoded++
      return originalDecode.apply(this, args)
    }
    function speak(key) {
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error(key + ' 語音未播放')), 4000)
        window.audio.playVoice('/speech.wav?' + key, .8, () => {
          clearTimeout(timer)
          resolve(window.voices.at(-1).buffer)
        })
      })
    }
    const current = window.voices.at(-1).buffer
    // 'old' was cancelled while decoding. Fill the cache, refresh 'new',
    // then add a seventh key. Only 'old' should require a second fetch.
    await speak('old')
    for (const key of ['a', 'b', 'c', 'd']) await speak(key)
    const reused = await speak('new') === current
    await speak('e')
    const kept = await speak('new') === current
    await speak('old')
    window.fetch = originalFetch
    ctx.decodeAudioData = originalDecode
    return { reused, kept, loads, decoded }
  })
  assert.deepEqual(cache, {
    reused: true, kept: true, loads: ['old', 'a', 'b', 'c', 'd', 'e', 'old'], decoded: 7,
  }, '只保留最近使用的六句，重播不下載或解碼，取消的語音不進入快取')
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.waitForFunction(() => window.buses[2].context.state === 'suspended')
  assert.deepEqual(errors, [])
  console.log('✔ 分批預熱、雙倍拍速、主題與變奏、循環、十聲部、切曲、獨立音量、語音降低配樂 6 dB、六句快取、解碼失敗、搶播防護與背景暫停')
} finally {
  await browser.close()
}
