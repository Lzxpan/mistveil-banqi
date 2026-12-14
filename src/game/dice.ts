import { DICE_MS, type DiceRoll, type DiceState } from '../protocol.ts'
import type { Seat } from './rules.ts'

export function total(roll: DiceRoll) {
  return roll.faces[0] + roll.faces[1]
}

export function diceLeader(dice: DiceState): Seat | null {
  const [a, b] = dice.rolls
  if (!a || !b || total(a) === total(b)) return null
  return total(a) > total(b) ? 0 : 1
}

export function endOfRoll(dice: DiceState) {
  return Math.max(dice.rolls[0]?.at ?? 0, dice.rolls[1]?.at ?? 0) + DICE_MS
}

// Sample only complete groups of six to give each face the same probability.
function d6() {
  const byte = new Uint8Array(1)
  do { crypto.getRandomValues(byte) } while (byte[0] >= 252)
  return byte[0] % 6 + 1
}

export function rollAgainstComputer(dice: DiceState, now: number): DiceState {
  const reroll = dice.rolls[0] != null
  if (reroll && (diceLeader(dice) != null || now < endOfRoll(dice))) return dice
  const pair = (): DiceRoll => ({ faces: [d6(), d6()], at: now })
  return { attempt: dice.attempt + Number(reroll), rolls: [pair(), pair()] }
}
