import type { MoveRecord } from './rules.ts'

const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)')

// The board and the CPU agree on when the last counter lands. A cosmetic
// glint never holds up the next turn or blocks an input.
export function travelTime(last?: MoveRecord, motion = true) {
  if (!last || !motion || (reduced && reduced.matches)) return 0
  const { action } = last
  if (action.type === 'flip') return action.second == null ? 250 : 270
  return action.skill === 'swap' ? 250 : action.skill === 'diagonal' ? 180 : last.captured ? 190 : 160
}
