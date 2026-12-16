// Assess only consecutive frames of a single, visible animation. Waiting for a
// turn, bringing a tab back or allocating a new drawing buffer isn't a sample.
const scales = [1, 1, 1, 1, .88, .76, .64]

export class JadeQuality {
  private level = 0
  private slowRuns = 0
  private steadyRuns = 0
  private frames = 0
  private slow = 0
  private stalls = 0

  get scale() { return scales[this.level]! }
  get effects() { return Math.min(this.level, 3) }

  sample(ms: number) {
    this.frames++
    if (ms > 20) this.slow++
    if (ms > 34) this.stalls++
  }

  cancel() {
    this.frames = this.slow = this.stalls = 0
  }

  // Step down after two poor animations. Restore only after a longer run of
  // smooth motion. Apply changes after the last frame, never during a flip.
  finish() {
    const { frames, slow, stalls } = this
    this.cancel()
    if (frames < 3 && stalls < 2) return false
    const prior = this.level
    this.slowRuns = slow / frames >= .25 || stalls >= 2 ? this.slowRuns + 1 : 0
    this.steadyRuns = !stalls && slow / frames <= .05 ? this.steadyRuns + 1 : 0
    if (this.slowRuns >= 2) {
      this.level = Math.min(scales.length - 1, this.level + 1)
      this.slowRuns = 0
    } else if (this.steadyRuns >= 6) {
      this.level = Math.max(0, this.level - 1)
      this.steadyRuns = 0
    }
    return prior !== this.level
  }
}
