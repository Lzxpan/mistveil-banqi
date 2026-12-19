import assert from 'node:assert/strict'
import test from 'node:test'
import { isDeepStrictEqual } from 'node:util'
import { chooseAction } from '../src/game/ai.ts'
import { applyAction, createMatch, legalActions, positionKey, type Rank } from '../src/game/rules.ts'

const levels = ['easy', 'normal', 'hard', 'master'] as const
const seeded = (seed: number) => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32)

function endgame(red: Record<number, Rank>, black: Record<number, Rank>) {
  const { game } = createMatch(0, seeded(1), 'classic')
  game.board.fill(null)
  game.sides = ['red', 'black']
  for (const side of game.sides) {
    if (!side) continue
    for (const [index, rank] of Object.entries(side === 'red' ? red : black)) {
      game.board[Number(index)] = { side, rank }
    }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

test('經典首翻後各難度只翻一子，沒有印格時不計算無限大或非數值距離', t => {
  const initial = createMatch(0, () => .37, 'classic')
  const { game } = applyAction(initial, { type: 'flip', at: 0 })
  const before = structuredClone(game)
  // Math.min(...[]) would yield Infinity and invalidate the candidate ordering.
  const min = Math.min
  t.mock.method(Math, 'min', (...values: number[]) => {
    const result = min(...values)
    assert.ok(Number.isFinite(result))
    return result
  })
  for (const level of levels) {
    const action = chooseAction(game, level, () => .94, {nodes:2500})
    assert.ok(action.type === 'flip' && action.second === undefined)
    assert.ok(legalActions(game).some(a => isDeepStrictEqual(a, action)))
    assert.deepEqual(game, before)
  }
})

test('經典明棋殘局會追擊弱子，並避開吃子後立即敗局的陷阱', () => {
  const chase = endgame({ 8: 'guard' }, { 15: 'pawn' })
  const trap = endgame({ 0: 'guard' }, { 1: 'horse', 2: 'king' })
  for (const level of ['normal', 'hard', 'master'] as const) {
    assert.deepEqual(chooseAction(chase, level, () => .3, {nodes:3200}), { type: 'move', from: 8, to: 9 })
    assert.deepEqual(chooseAction(trap, level, () => .3, {nodes:3200}), { type: 'move', from: 0, to: 8 })
  }
})

test('經典四種難度都能以兵吃將結束對局，不能以踏風斜吃', () => {
  const game = endgame({ 0: 'pawn', 8: 'pawn' }, { 9: 'king' })
  for (const level of levels) {
    const action = chooseAction(game, level, seeded(9))
    assert.deepEqual(action, { type: 'move', from: 8, to: 9 })
    const next = applyAction({ game, deck: [] }, action)
    assert.deepEqual(next.game.result, { winner: 0, reason: 'elimination' })
    assert.deepEqual(next.game.scores, [0, 0])
  }
})

test('經典完整對局逐手合法，沒有施術或奪印', () => {
  const decide = seeded(5568)
  let match = createMatch(1, seeded(1977), 'classic')
  while (!match.game.result) {
    const { game } = match
    assert.ok(game.history.length < 64 * 60)
    const action = chooseAction(game, game.turn === 0 ? 'easy' : 'normal', decide)
    assert.ok(legalActions(game).some(a => isDeepStrictEqual(a, action)))
    if (action.type === 'flip') assert.equal(action.second, undefined)
    else assert.equal(action.skill, undefined)
    match = applyAction(match, action)
    assert.equal(match.game.variant, 'classic')
    assert.deepEqual(match.game.seals, [])
    assert.deepEqual(match.game.used, [[], []])
    assert.deepEqual(match.game.scores, [0, 0])
  }
  assert.ok(['elimination', 'blocked', 'quiet', 'repetition'].includes(match.game.result.reason))
})

test('未標模式的舊局和奪印模式都能用踏風取得第三印', () => {
  const game = endgame({ 0: 'pawn' }, { 9: 'king', 31: 'guard' })
  game.seals = [9, 22]
  game.scores[0] = 2
  for (const variant of ['seals', undefined] as const) {
    for (const level of levels) {
      assert.deepEqual(chooseAction({ ...game, variant }, level, seeded(5)), {
        type: 'move', from: 0, to: 9, skill: 'diagonal',
      })
    }
  }
})
