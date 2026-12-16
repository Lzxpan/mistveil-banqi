import test from 'node:test'
import assert from 'node:assert/strict'
import { addPartial } from '../src/audio/partial.ts'

test('touch cues and music preserve the original sine, envelope and silent tail at phone sample rates', () => {
  for (const [rate, hz, length, decay] of [
    [24000, 79, 1, .92], [24000, 220, 3.3, 3.1], [24000, 3080, 1, 0],
    [44100, 860, .36, .065], [48000, 440, 2.1, 2.1], [96000, 220, 1.38, 1.38],
  ]) {
    const out = new Float32Array(Math.ceil(rate * length)).fill(.03125)
    const step = 2 * Math.PI * hz / rate
    const damping = decay ? Math.exp(-6.91 / (rate * decay)) : 1
    const cutoff = rate === 24000 ? .00015 : .0001
    let gain = .55
    addPartial(out, step, gain, damping, cutoff)
    let maxError = 0
    for (let i=0; i<out.length; i++,gain*=damping) {
      const expected = gain > cutoff ? .03125 + gain * Math.sin(step*i) : .03125
      maxError = Math.max(maxError, Math.abs(out[i]-expected))
    }
    assert.ok(maxError < 1e-7, String(maxError))
  }
})
