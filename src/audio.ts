type Cue = 'select' | 'flip' | 'move' | 'capture' | 'seal' | 'double' | 'swap' |
  'diagonal' | 'win' | 'lose' | 'draw' | 'start' | 'dice'
type Voice = 'wood' | 'jade' | 'bell' | 'string' | 'wind'

// Frequency, amplitude and time to decay by 60 dB. The wooden board has
// short, inharmonic resonances. The string has slightly stretched overtones.
const partials = {
  wood: [[255, .48, .14], [492, .29, .09], [860, .32, .065], [1750, .16, .04], [3210, .07, .023]],
  jade: [[480, .42, .12], [1190, .33, .18], [2320, .15, .11], [3320, .1, .06]],
  bell: [[440, .55, 2.1], [883, .26, 1.5], [1328, .12, 1], [2319, .045, .47]],
  string: [[220, .47, 3.1], [440.4, .3, 2], [661.2, .17, 1.2], [882, .11, .7],
    [1104, .07, .51], [1327, .045, .43], [1776, .022, .29]],
  wind: [],
}

function render(ctx: AudioContext, voice: Voice) {
  const rate = ctx.sampleRate
  const duration = Math.max(.36, ...partials[voice].map(p => p[2]))
  const buffer = ctx.createBuffer(1, Math.ceil(rate * duration), rate)
  const data = buffer.getChannelData(0)
  for (const [hz, amplitude, decay] of partials[voice]) {
    let gain = amplitude
    const damp = Math.exp(-6.91 / (rate * decay))
    const step = Math.PI * 2 * hz / rate
    for (let i = 0; i < data.length && gain > .0001; i++, gain *= damp) {
      data[i] += gain * Math.sin(step * i)
    }
  }

  let noise = 0
  const attack = { wood: .0009, jade: .0006, bell: .006, string: .004, wind: .08 }[voice]
  const grain = { wood: .45, jade: .29, bell: .015, string: .09, wind: 0 }[voice]
  for (let i = 0; i < data.length; i++) {
    const t = i / rate
    noise += (Math.random() * 2 - 1 - noise) * (voice === 'wind' ? .037 + .22 * t : .48)
    if (voice === 'wind') data[i] = noise * Math.sin(Math.PI * t / duration) ** 2
    else data[i] = (data[i] + noise * grain * Math.exp(-170 * t)) * Math.min(1, t / attack)
  }
  return buffer
}

// A short stereo impulse for the strings. Keep game sounds close and dry.
function makeRoom(ctx: AudioContext) {
  const impulse = ctx.createBuffer(2, Math.round(1.9 * ctx.sampleRate), ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel)
    let reflection = 0
    for (let i = Math.round(.026 * ctx.sampleRate); i < data.length; i++) {
      reflection += .23 * (Math.random() * 2 - 1 - reflection)
      data[i] = reflection * Math.exp(-6.8 * i / data.length)
    }
  }
  const room = ctx.createConvolver()
  room.buffer = impulse
  return room
}

// Each phrase lasts eight beats. Pairs are [beat, semitones from A3].
const phrases = [
  [[0, -7], [.25, 5], [1.5, 7], [2, 9], [3.5, 7], [5, 0], [5.4, 5]],
  [[0, -12], [.5, 2], [2, 5], [3, 2], [4.5, 0], [6, -3]],
  [[0, -7], [1, 5], [1.5, 9], [2.5, 12], [4, 14], [4.5, 12], [6, 9]],
  [[0, -5], [.25, 7], [1.75, 9], [3, 5], [4, 2], [5, 0], [6.5, 2]],
  [[0, -7], [.5, 5], [2, 0], [3, 2], [4.5, 5], [5, 7], [5.75, 9]],
  [[0, -3], [.5, 12], [1.5, 14], [2, 17], [3.5, 14], [5, 9], [6, 7]],
  [[0, -12], [.5, 5], [1, 7], [2.5, 9], [4, 7], [4.75, 5], [6, 2]],
  [[0, -7], [.5, 0], [2, 2], [3.5, 5], [4, -7]],
]

let effects = true
let music = false

function createEngine(ctx: AudioContext) {
  const fx = ctx.createGain()
  const strings = ctx.createGain()
  const ambience = ctx.createGain()
  fx.connect(ctx.destination)
  strings.connect(ambience).connect(ctx.destination)
  let room: ConvolverNode | undefined
  const buffers = new Map<Voice, AudioBuffer>()
  const active = new Map<AudioBufferSourceNode, GainNode>()

  function note(bus: GainNode, at: number, voice: Voice, pitch: number, volume: number) {
    if (active.size >= 24) return
    if (!buffers.has(voice)) buffers.set(voice, render(ctx, voice))
    const source = ctx.createBufferSource()
    source.buffer = buffers.get(voice)!
    source.playbackRate.value = 2 ** (pitch / 12)
    // Small pitch releases and slides keep repeated plucks from sounding rigid.
    if (voice === 'string') {
      source.detune.setValueAtTime(pitch >= 9 ? -44 : 8, at)
      source.detune.setTargetAtTime(0, at + .025, .046)
    }
    const gain = ctx.createGain()
    gain.gain.value = volume
    source.connect(gain).connect(bus)
    active.set(source, bus)
    source.onended = () => {
      active.delete(source)
      source.disconnect()
      gain.disconnect()
    }
    source.start(at)
  }

  let timer: number | undefined
  let next = 0
  let phrase = 0
  function schedule() {
    const now = ctx.currentTime
    if (next < now + .35) {
      // Use the audio clock for the entire phrase. Skip missed time on wake.
      next = Math.max(next, now + .06)
      for (const [beat, pitch] of phrases[phrase]) {
        note(strings, next + beat * .89, 'string', pitch, beat === 0 ? .108 : .085 + Math.random() * .02)
      }
      next += .89 * 8
      phrase = (phrase + 1) % phrases.length
    }
    timer = window.setTimeout(schedule, Math.max(100, (next - ctx.currentTime - .28) * 1000))
  }

  function sync() {
    const audible = !document.hidden
    const now = ctx.currentTime
    const enableFx = effects && audible
    const enableMusic = music && audible
    if (enableMusic && timer === undefined) {
      if (!room) {
        room = makeRoom(ctx)
        strings.connect(room).connect(ambience)
      }
      next = now
      schedule()
    } else if (!enableMusic && timer !== undefined) {
      window.clearTimeout(timer)
      timer = undefined
    }
    fx.gain.setTargetAtTime(enableFx ? 1 : 0, now, .009)
    ambience.gain.setTargetAtTime(enableMusic ? 1 : 0, now, .03)
    const pause = !enableFx && !enableMusic
    for (const [source, bus] of active) {
      // A suspended clock cannot advance through a fade. Stop immediately
      // to avoid replaying the last attack when the page becomes visible.
      if (bus === strings ? !enableMusic : !enableFx) source.stop(pause ? now : now + .09)
    }
    if (pause) {
      void ctx.suspend().catch(() => {})
    } else if (ctx.state !== 'running') {
      void ctx.resume().catch(() => {})
    }
  }

  function play(cue: Cue) {
    const now = ctx.currentTime
    const hit = (voice: Voice, pitch: number, level: number, delay = 0) =>
      note(fx, now + delay, voice, pitch, level)
    const chime = (...pitches: number[]) => pitches.forEach((pitch, i) =>
      hit('bell', pitch, .128, i * .124))
    const drift = Math.random() * 1.2 - .6
    switch (cue) {
      case 'dice':
        hit('jade', 8 + drift, .11)
        for (const [i, time] of [.37, .47, .73, .83, .95, 1.05].entries()) {
          hit('wood', (i % 2 ? 9 : 5) + drift, .22 - i * .028, time)
          hit('jade', 7 + drift, .09 - i * .014, time + .016)
        }
        break
      case 'select': hit('jade', -2 + drift, .12); break
      case 'flip':
        hit('wood', 6 + drift, .23)
        hit('jade', -3, .19, .105)
        hit('wood', -1, .27, .115)
        break
      case 'move':
        hit('wood', drift, .3)
        hit('jade', -4, .14, .01)
        break
      case 'capture':
        hit('jade', drift, .28)
        hit('wood', -6, .4, .04)
        hit('jade', -7, .13, .115)
        break
      case 'double': chime(0, 7); break
      case 'swap': hit('wind', -2, .29); chime(5, -3); break
      case 'diagonal': hit('wind', 3, .38); chime(-3, 9); break
      case 'seal': chime(5, 9, 12); break
      case 'start': chime(-7, 0); break
      case 'win': chime(-7, -3, 0, 5, 9, 17); break
      case 'lose': chime(2, 0, -5, -10); break
      case 'draw': chime(0, 2, -7); break
    }
  }

  document.addEventListener('visibilitychange', sync)
  return { ctx, play, sync }
}

let engine: ReturnType<typeof createEngine> | undefined

/** Called from pointerdown or keydown. No audio context is created on page load. */
export function unlockAudio(): void {
  if (typeof AudioContext === 'undefined') return
  if (!engine) {
    try {
      engine = createEngine(new AudioContext())
    } catch {
      return // Restricted browser contexts can still play the game silently.
    }
    engine.sync()
  } else if (engine.ctx.state !== 'running') engine.sync()
}

export function setAudio(sfx: boolean, bgm: boolean): void {
  effects = sfx
  music = bgm
  engine?.sync()
}

export function playSound(cue: Cue): void {
  if (effects && engine && !document.hidden) engine.play(cue)
}
