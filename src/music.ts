import { addPartial } from './audio/partial.ts'
import { scores, type Note, type Part, type Track } from './audio/score.ts'
export { instruments, scores, tracks, type Track } from './audio/score.ts'

// All ten instruments are synthesized locally. Pitch is relative to A3, except
// for the two untuned percussion voices, where it offsets their natural pitch.
type Timbre = {
  root: number, gain: number, pan: number, attack: number, noise: number,
  // Frequency ratio, level and decay time to -60 dB. Sustained sounds loop
  // on integer cycles with a separate envelope for each articulation.
  modes: [number, number, number?][], vibrato?: number,
}
const timbres: Record<Part, Timbre> = {
  qin: { root: 220, gain: .185, pan: -.08, attack: .004, noise: .105,
    modes: [[1, .47, 3.1], [2.002, .3, 2], [3.006, .17, 1.2], [4.01, .11, .7], [5.02, .07, .51], [6.03, .045, .43], [8.07, .022, .29]] },
  zheng: { root: 330, gain: .095, pan: .45, attack: .0028, noise: .09,
    modes: [[1, .46, 3.3], [2, .28, 2.2], [3.001, .18, 1.6], [4.006, .12, .95], [6.02, .12, .68], [9.07, .06, .28]] },
  pipa: { root: 220, gain: .095, pan: -.52, attack: .0018, noise: .22,
    modes: [[1, .38, 1.1], [2, .26, .68], [3.01, .28, .39], [5.01, .19, .29], [7, .1, .14], [11, .06, .09]] },
  yangqin: { root: 440, gain: .083, pan: .56, attack: .0024, noise: .095,
    modes: [[1, .34, 2.9], [1.004, .27, 2.7], [2.008, .16, 1.85], [3.01, .12, 1.23], [4.02, .1, .74], [7.1, .08, .4]] },
  xiao: { root: 440, gain: .084, pan: -.12, attack: .05, noise: .08, vibrato: .0028,
    modes: [[1, .72], [2, .19], [3, .082], [4, .038], [6, .012]] },
  dizi: { root: 440, gain: .045, pan: .33, attack: .035, noise: .055, vibrato: .0036,
    modes: [[1, .61], [2, .28], [3, .16], [4, .13], [5, .085], [6, .05], [8, .026]] },
  erhu: { root: 220, gain: .071, pan: -.35, attack: .092, noise: .025, vibrato: .009,
    modes: [[1, .36], [2, .31], [3, .21], [4, .13], [5, .15], [6, .066], [8, .1], [9, .044], [12, .018]] },
  sheng: { root: 220, gain: .048, pan: .2, attack: .12, noise: .013, vibrato: 0,
    modes: [[1, .4], [2, .12], [3, .15], [5, .083], [6, .045], [7, .032]] },
  drum: { root: 79, gain: .18, pan: 0, attack: .002, noise: .21,
    modes: [[1, .69, .92], [1.51, .28, .52], [2.16, .21, .23], [4.17, .16, .085], [6.3, .09, .045]] },
  wood: { root: 705, gain: .111, pan: -.44, attack: .0015, noise: .18,
    modes: [[1, .65, .19], [1.58, .22, .079], [2.66, .13, .041], [4.84, .052, .024]] },
}

// Cached mono samples at 24 kHz keep memory use independent of device rate.
// Fixed grain also makes the offline and in-game performances reproducible.
function synth(ctx: BaseAudioContext, part: Part) {
  const { root, modes, noise, vibrato } = timbres[part]
  const rate = 24000
  const n = Math.ceil(rate * Math.max(...modes.map(m => m[2] ?? 1)))
  const sample = ctx.createBuffer(1, n, rate)
  const out = sample.getChannelData(0)
  const step = 2 * Math.PI / rate
  let grain = 0, seed = 127
  for (let i = 0; i < n; i++) {
    seed = Math.imul(1664525, seed) + 1013904223 | 0
    grain += .44 * (seed / 2147483648 - grain)
    const air = vibrato != null ? Math.min(1, i / 144, (n - i) / 144) : Math.exp(-150 * i / rate)
    out[i] = grain * noise * air
  }
  for (const [ratio, level, decay] of modes) {
    const radial = root * ratio * step
    const damping = decay ? Math.exp(-6.91 / (rate * decay)) : 1
    if (!vibrato) {
      addPartial(out, radial, level, damping, .00015)
      continue
    }
    let gain = level
    for (let i = 0; i < n && gain > .00015; i++, gain *= damping) {
      const phase = vibrato / 5 * root * ratio * Math.sin(5 * step * i)
      out[i] += gain * Math.sin(radial * i + phase)
    }
  }
  return sample
}

// Each instrument has a fixed seat. Only one short stereo room response is
// needed for the entire ensemble. Game cues stay on a separate dry bus.
function makeRoom(ctx: BaseAudioContext) {
  // Shorter reflections leave the rapid plucked notes distinct at double tempo.
  const n = Math.round(1.08 * ctx.sampleRate)
  const impulse = ctx.createBuffer(2, n, ctx.sampleRate)
  let seed = 129
  for (let channel = 0; channel < 2; channel++) {
    const out = impulse.getChannelData(channel)
    let reflection = 0
    for (let i = Math.round(.025 * ctx.sampleRate); i < n; i++) {
      seed = Math.imul(1664525, seed) + 1013904223 | 0
      reflection += .25 * (seed / 2147483648 - reflection)
      out[i] = reflection * Math.exp(-6.8 * i / n)
    }
  }
  const room = ctx.createConvolver()
  room.buffer = impulse
  return room
}

export function ensemble(ctx: BaseAudioContext, output: AudioNode) {
  const input = ctx.createGain()
  const wet = ctx.createGain()
  wet.gain.value = .48
  input.connect(output)
  input.connect(makeRoom(ctx)).connect(wet).connect(output)
  const voices = new Map<Part, { sample: AudioBuffer, seat: StereoPannerNode }>()
  const active = new Set<AudioBufferSourceNode>()

  function instrument(part: Part) {
    let voice = voices.get(part)
    if (!voice) {
      const seat = ctx.createStereoPanner()
      seat.pan.value = timbres[part].pan
      seat.connect(input)
      voice = { sample: synth(ctx, part), seat }
      voices.set(part, voice)
    }
    return voice
  }

  // The real-time player prepares one sample per task. Offline rendering
  // and isolated stems can still request only the parts they need.
  const remaining = Object.keys(timbres) as Part[]
  function prepareNext() {
    const part = remaining.shift()
    if (part) instrument(part)
    return remaining.length === 0
  }

  function play(note: Note, at: number) {
    const { part, duration, strength, pitch } = note
    const timbre = timbres[part]
    const voice = instrument(part)
    const source = ctx.createBufferSource()
    source.buffer = voice.sample
    const base = part === 'drum' || part === 'wood' ? 1 : 220 / timbre.root
    source.playbackRate.value = base * 2 ** (pitch / 12)
    source.loop = timbre.vibrato != null
    const bend = part === 'erhu' ? -92 : part === 'drum' ? 460 : part === 'xiao' ? -32 :
      part === 'qin' ? (pitch >= 9 ? -44 : 8) : part === 'zheng' ? 18 : 0
    if (bend) {
      source.detune.setValueAtTime(bend, at)
      source.detune.setTargetAtTime(0, at + .012, part === 'drum' ? .018 : .051)
    }

    const envelope = ctx.createGain()
    const peak = timbre.gain * strength
    const end = at + duration
    const level = envelope.gain
    level.setValueAtTime(0, at)
    level.linearRampToValueAtTime(peak, at + Math.min(timbre.attack, .23 * duration))
    if (source.loop) {
      level.linearRampToValueAtTime(peak * .81, at + .42 * duration)
      level.linearRampToValueAtTime(peak * .93, end - Math.min(.21, .26 * duration))
    } else level.setValueAtTime(peak, end - Math.min(.08, duration * .3))
    level.linearRampToValueAtTime(0, end)
    source.connect(envelope).connect(voice.seat)
    source.onended = () => {
      active.delete(source)
      source.disconnect()
      envelope.disconnect()
    }
    active.add(source)
    source.start(at)
    source.stop(end)
  }

  function stop(immediate: boolean) {
    const now = ctx.currentTime
    input.gain.cancelScheduledValues(now)
    input.gain.setTargetAtTime(0, now, .006)
    const until = immediate ? now : now + .035
    for (const source of active) source.stop(until)
    active.clear()
    input.gain.setTargetAtTime(1, until + .001, .008)
  }
  return { play, stop, prepareNext }
}

/** Render one complete score at full level without a device or a real-time timer. */
export async function renderTrack(track: Track, sampleRate = 44100): Promise<AudioBuffer> {
  const { notes, length } = scores[track]
  const ctx = new OfflineAudioContext(2, Math.round(length * sampleRate), sampleRate)
  const band = ensemble(ctx, ctx.destination)
  for (const note of notes) band.play(note, note.at)
  return ctx.startRendering()
}
