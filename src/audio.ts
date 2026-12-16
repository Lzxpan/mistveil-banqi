import { ensemble, scores, type Track } from './music.ts'
export { tracks, type Track } from './music.ts'

type Cue = 'select' | 'flip' | 'move' | 'capture' | 'seal' | 'double' | 'swap' |
  'diagonal' | 'win' | 'lose' | 'draw' | 'start' | 'dice' | 'threat' | 'preview' | 'turn'
type Voice = 'wood' | 'jade' | 'bell' | 'bowl' | 'wind'

// Frequency, amplitude and time to decay by 60 dB. The wooden board has
// short, inharmonic resonances. A low bronze bowl underpins the brighter chimes.
const partials = {
  wood: [[255, .48, .14], [492, .29, .09], [860, .32, .065], [1750, .16, .04], [3210, .07, .023]],
  jade: [[480, .42, .12], [1190, .33, .18], [2320, .15, .11], [3320, .1, .06]],
  bell: [[440, .55, 2.1], [883, .26, 1.5], [1328, .12, 1], [2319, .045, .47]],
  bowl: [[220, .49, 1.38], [442, .23, 1.12], [610, .08, .75], [1023, .047, .34]],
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
  const attack = { wood: .0009, jade: .0006, bell: .006, bowl: .008, wind: .08 }[voice]
  const grain = { wood: .45, jade: .29, bell: .015, bowl: .016, wind: 0 }[voice]
  for (let i = 0; i < data.length; i++) {
    const t = i / rate
    noise += (Math.random() * 2 - 1 - noise) * (voice === 'wind' ? .037 + .22 * t : .48)
    if (voice === 'wind') data[i] = noise * Math.sin(Math.PI * t / duration) ** 2
    else data[i] = (data[i] + noise * grain * Math.exp(-170 * t)) * Math.min(1, t / attack)
  }
  return buffer
}

let effects = true
let music = false
let track: Track = 'bamboo'
let effectsGain = .8
let musicGain = .5

function createEngine(ctx: AudioContext) {
  const fx = ctx.createGain()
  const ambience = ctx.createGain()
  fx.gain.value = effects ? effectsGain : 0
  ambience.gain.value = music ? musicGain : 0
  fx.connect(ctx.destination)
  ambience.connect(ctx.destination)
  const speech = ctx.createGain()
  speech.connect(ctx.destination)
  let pending: AbortController | undefined
  let speaking: AudioBufferSourceNode | undefined
  const clips = new Map<string, AudioBuffer>()
  const buffers = new Map<Voice, AudioBuffer>()
  const active = new Set<AudioBufferSourceNode>()

  function note(at: number, voice: Voice, pitch: number, volume: number) {
    if (active.size >= 24) return
    if (!buffers.has(voice)) buffers.set(voice, render(ctx, voice))
    const source = ctx.createBufferSource()
    source.buffer = buffers.get(voice)!
    source.playbackRate.value = 2 ** (pitch / 12)
    const gain = ctx.createGain()
    gain.gain.value = volume
    source.connect(gain).connect(fx)
    active.add(source)
    source.onended = () => {
      active.delete(source)
      source.disconnect()
      gain.disconnect()
    }
    source.start(at)
  }

  let band: ReturnType<typeof ensemble> | undefined
  let warming: number | undefined
  let prepared = false
  let playing: Track | undefined
  let timer: number | undefined
  let start = 0
  let index = 0
  let paused = false

  // Unlock the context inside the gesture, but yield between the room
  // response and each sample. Start the score clock only once all parts
  // are ready, so a slower device cannot skip notes in the opening bar.
  function prepareMusic() {
    warming = undefined
    if (!music || document.hidden) return
    if (!band) band = ensemble(ctx, ambience)
    else if (band.prepareNext()) {
      prepared = true
      sync()
      return
    }
    warming = window.setTimeout(prepareMusic, 0)
  }

  // Only queue a short window, so polyphony and memory stay bounded on phones.
  // The audio clock, not wall time, determines the position within each loop.
  function schedule() {
    if (!playing || !band) return
    const { notes, length } = scores[playing]
    const now = ctx.currentTime
    if (now - start >= length) {
      start += Math.floor((now - start) / length) * length
      index = 0
    }
    while (start + notes[index].at < now + .92) {
      const note = notes[index++]
      const at = start + note.at
      if (at >= now - .04) band.play(note, at)
      if (index === notes.length) {
        index = 0
        start += length
      }
    }
    timer = window.setTimeout(schedule, 410)
  }

  function cancelVoice() {
    pending?.abort()
    pending = undefined
    if (speaking) {
      speaking.stop()
      speaking = undefined
    }
  }

  function stopVoice() {
    cancelVoice()
    sync()
  }

  function setVoiceVolume(volume: number) {
    if (!pending && !speaking) return
    if (!Number.isFinite(volume) || volume <= 0) return stopVoice()
    speech.gain.setTargetAtTime(Math.min(1, volume), ctx.currentTime, .009)
  }

  // Dialogue stays independent of effects. Only lower the score after the clip
  // is decoded. A late fetch/decode cannot replace a newer line or resume after hiding.
  async function playVoice(url: string, volume: number, onStart?: (seconds: number) => void) {
    cancelVoice()
    if (document.hidden || !url || !Number.isFinite(volume) || volume <= 0) return sync()
    const request = pending = new AbortController()
    speech.gain.cancelScheduledValues(ctx.currentTime)
    speech.gain.value = Math.min(1, volume)
    sync()
    const timeout = window.setTimeout(() => {
      if (pending === request) stopVoice()
    }, 3000)
    try {
      let buffer = clips.get(url)
      if (!buffer) {
        const response = await fetch(url, { signal: request.signal })
        if (!response.ok || pending !== request) return
        const bytes = await response.arrayBuffer()
        if (pending !== request) return
        buffer = await ctx.decodeAudioData(bytes)
        if (pending !== request || document.hidden) return
      }
      // Replays touch the most recent end. Never retain a cancelled decode,
      // or preload the remaining voices in the standalone edition.
      clips.delete(url)
      clips.set(url, buffer)
      if (clips.size > 6) clips.delete(clips.keys().next().value!)
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.connect(speech)
      source.onended = () => {
        source.disconnect()
        if (speaking === source) {
          speaking = undefined
          sync()
        }
      }
      source.start(ctx.currentTime + .04)
      speaking = source
      onStart?.(buffer.duration)
    } catch {
      // The text remains available even if the file is missing or unsupported.
    } finally {
      window.clearTimeout(timeout)
      if (pending === request) {
        pending = undefined
        sync()
      }
    }
  }

  function sync() {
    const now = ctx.currentTime
    const enableFx = effects && !document.hidden
    const enableMusic = music && !document.hidden
    if (document.hidden) cancelVoice()
    const pause = !enableFx && !enableMusic && !pending && !speaking
    if (playing && (!enableMusic || playing !== track)) {
      window.clearTimeout(timer)
      band?.stop(pause)
      playing = undefined
    }
    if (!enableMusic && warming != null) {
      window.clearTimeout(warming)
      warming = undefined
    }
    if (enableMusic && !prepared) warming ??= window.setTimeout(prepareMusic, 0)
    if (enableMusic && prepared && !playing) {
      playing = track
      index = 0
      start = ctx.currentTime + .075
      schedule()
    }
    // A slider change must never restart the other channel or its score.
    fx.gain.setTargetAtTime(enableFx ? effectsGain : 0, now, .009)
    const level = speaking ? musicGain * 10 ** (-6 / 20) : musicGain
    ambience.gain.setTargetAtTime(enableMusic ? level : 0, now, speaking ? .014 : .04)
    if (!enableFx) {
      for (const source of active) source.stop(pause ? now : now + .05)
      active.clear()
    }
    if (pause) {
      if (!paused) void ctx.suspend().catch(() => {})
    } else if (paused || ctx.state !== 'running') {
      void ctx.resume().catch(() => {})
    }
    paused = pause
  }

  function play(cue: Cue) {
    const now = ctx.currentTime
    const hit = (voice: Voice, pitch: number, level: number, delay = 0) =>
      note(now + delay, voice, pitch, level)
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
      case 'preview':
        hit('jade', 4 + drift, .069)
        hit('bell', 7, .052, .033)
        break
      case 'turn':
        hit('wood', 4, .085)
        hit('bell', 0, .089, .074)
        break
      case 'threat':
        hit('wood', -10, .27)
        hit('bowl', 2, .21, .03)
        hit('bowl', -5, .19, .252)
        break
      case 'seal':
        hit('bowl', -7, .153)
        chime(5, 9, 12)
        break
      case 'start': chime(-7, 0); break
      case 'win': chime(-7, -3, 0, 5, 9, 17); break
      case 'lose': chime(2, 0, -5, -10); break
      case 'draw': chime(0, 2, -7); break
    }
  }

  document.addEventListener('visibilitychange', sync)
  return { ctx, play, sync, playVoice, setVoiceVolume, stopVoice }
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

function fraction(level: number, fallback: number) {
  return Math.min(100, Math.max(0, Number.isFinite(level) ? level : fallback)) / 100
}

export function setAudio(sfx: boolean, bgm: boolean, tune: Track = 'bamboo', sfxLevel = 80, musicLevel = 50): void {
  effectsGain = fraction(sfxLevel, 80)
  musicGain = fraction(musicLevel, 50)
  track = tune === 'guqin' ? 'guqin' : 'bamboo'
  effects = sfx && effectsGain > 0
  music = bgm && musicGain > 0
  engine?.sync()
}

export function playSound(cue: Cue): void {
  if (effects && engine && !document.hidden) engine.play(cue)
}

/** Volume is linear from 0 to 1. The caller owns the dialogue preference. */
export function playVoice(url: string, volume: number, onStart?: (seconds: number) => void): void {
  void engine?.playVoice(url, volume, onStart)
}

export function setVoiceVolume(volume: number): void {
  engine?.setVoiceVolume(volume)
}

export function stopVoice(): void {
  engine?.stopVoice()
}
