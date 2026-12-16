// A fixed-frequency sinusoid satisfies s[n+1] = 2cos(step)s[n] - s[n-1].
// Keep phase in double precision, just like Math.sin. Only the final mix is
// rounded to Float32. This saves a trig call per sample during first-touch setup.
export function addPartial(out: Float32Array, step: number, gain: number, damping: number, cutoff: number) {
  const scale = 2 * Math.cos(step)
  let previous = -Math.sin(step)
  let wave = 0
  for (let i = 0; i < out.length && gain > cutoff; i++, gain *= damping) {
    out[i] += gain * wave
    const next = scale * wave - previous
    previous = wave
    wave = next
  }
}
