import test from 'node:test'
import assert from 'node:assert/strict'
import {
  applyAction,
  createMatch,
  positionKey,
  winningSealThreats,
  type Game,
  type Rank,
  type Skill,
} from '../src/game/rules.ts'
import { chooseAction } from '../src/game/ai.ts'
import { bait, canFinish } from '../src/game/master-tactics.ts'

function board(red: Record<number, Rank>, black: Record<number, Rank>): Game {
  const { game } = createMatch(0, () => 0, 'classic')
  game.sides = ['red', 'black']
  game.board.fill(null)
  for (const side of game.sides) {
    if (side) for (const [i, rank] of Object.entries(side === 'red' ? red : black)) game.board[+i] = { side, rank }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

const offer = { type: 'move', from: 12, to: 11 } as const
test('送兵引士到 D2，背後有仕能反吃才值得設局', () => {
  const game = board({ 12: 'pawn', 19: 'guard' }, { 3: 'guard', 31: 'king' })
  const before = structuredClone(game)
  const match = applyAction({ game, deck: [] }, offer)
  assert.ok(bait(match, offer) > 0)
  assert.deepEqual(game, before)
  // C2 將不能吃兵，卻能吃掉反擊的紅仕。
  const poisoned = board({ 12: 'pawn', 19: 'guard' }, { 3: 'guard', 10: 'king' })
  assert.equal(bait(applyAction({ game: poisoned, deck: [] }, offer), offer), 0)
})

test('設局會檢查移走後的炮架，不能把送子當作誘餌', () => {
  const a = board({ 12: 'pawn', 27: 'cannon', 19: 'horse' }, { 3: 'guard', 31: 'king' })
  assert.ok(bait(applyAction({ game: a, deck: [] }, offer), offer) > 0)
  const b = board({ 12: 'pawn', 27: 'cannon' }, { 3: 'guard', 31: 'king' })
  assert.equal(bait(applyAction({ game: b, deck: [] }, offer), offer), 0)
})

test('宗師設下炮架陷阱，黑士若吃 C1 兵便讓紅炮隔士奪第五印', () => {
  const game = board({ 0: 'cannon', 1: 'pawn', 12: 'pawn' }, { 3: 'guard', 4: 'horse', 31: 'king' })
  game.variant = 'seals'
  game.ruleset = 'single5'
  game.seals = [4]
  game.scores = [4, 2]
  game.used = [
    ['diagonal', 'swap'],
    ['diagonal', 'swap'],
  ]
  const root = { game, deck: [] }
  const move = chooseAction(game, 'master', () => 0, { nodes: 48000 })
  assert.deepEqual(move, { type: 'move', from: 1, to: 2 })
  assert.equal(move.type, 'move')
  const trap = applyAction(root, move)
  assert.ok(bait(trap, move) > 0)
  assert.equal(canFinish(trap.game, 0), false)
  const declines = applyAction(trap, { type: 'move', from: 31, to: 30 })
  assert.equal(canFinish(declines.game, 0), false)
  const takes = applyAction(trap, { type: 'move', from: 3, to: 2 })
  assert.ok(canFinish(takes.game, 0))
  const finish = chooseAction(takes.game, 'master', () => 0, { nodes: 0 })
  assert.deepEqual(finish, { type: 'move', from: 0, to: 4 })
  assert.deepEqual(applyAction(takes, finish).game.result, { winner: 0, reason: 'seals' })
})

test('搜尋中的決勝威脅與裁判一致，涵蓋雙方、暗炮架、踏風和移形', () => {
  const game = board({ 0: 'cannon', 11: 'guard', 17: 'pawn' }, { 3: 'horse', 15: 'cannon', 25: 'king' })
  game.variant = 'seals'
  game.ruleset = 'single5'
  game.board[1] = game.board[13] = 'hidden'
  game.scores = [4, 4]
  for (const spent of [[], ['diagonal'], ['swap'], ['diagonal', 'swap']] as Skill[][]) {
    game.used = [spent, spent]
    for (let at = 0; at < 32; ++at) {
      game.seals = [at]
      for (const turn of [0, 1] as const) {
        assert.equal(canFinish(game, turn), winningSealThreats(game, turn).length > 0)
      }
    }
  }
})
