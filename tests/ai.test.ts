import assert from 'node:assert/strict'
import test from 'node:test'
import { isDeepStrictEqual } from 'node:util'
import { chooseAction } from '../src/game/ai.ts'
import { moveOutcomes } from '../src/game/search.ts'
import { applyAction, createMatch, legalActions, positionKey, sealCandidates, type Game, type Rank } from '../src/game/rules.ts'

const rng = () => 0.37

function position(red: Record<number, Rank>, black: Record<number, Rank>): Game {
  const { game } = createMatch(0, rng)
  game.board.fill(null)
  game.seals = [9]
  game.sides = ['red', 'black']
  game.used = [['diagonal', 'double', 'swap'], ['diagonal', 'double', 'swap']]
  for (const side of ['red', 'black'] as const) {
    for (const [index, rank] of Object.entries(side === 'red' ? red : black)) {
      game.board[Number(index)] = { side, rank }
    }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

test('四種難度只使用公開局面，落子合法，且不更動傳入的棋局', () => {
  for (const difficulty of ['easy', 'normal', 'hard', 'master'] as const) {
    let match = createMatch(1, rng)
    for (let i = 0; i < 8 && !match.game.result; i++) {
      const prior = structuredClone(match.game)
      const move = chooseAction(match.game, difficulty, rng, difficulty === 'master' ? {nodes:3200} : undefined)
      assert.deepEqual(match.game, prior)
      assert.ok(legalActions(prior).some(a => isDeepStrictEqual(a, move)))
      match = applyAction(match, move, rng)
    }
  }
})

test('以炮隔子吃掉最後一枚敵棋，終局後拒絕走棋', () => {
  const game = position({ 8: 'cannon', 10: 'pawn' }, { 14: 'king' })
  const action = chooseAction(game, 'normal', rng)
  assert.deepEqual(action, { type: 'move', from: 8, to: 14 })
  const finished = applyAction({ game, deck: [] }, action).game
  assert.deepEqual(finished.result, { winner: 0, reason: 'elimination' })
  assert.throws(() => chooseAction(finished, 'normal', rng))
})

test('僅剩一枚棋子時，避開吃子後立即被反吃的陷阱', () => {
  const game = position({ 0: 'guard' }, { 1: 'horse', 2: 'king' })
  assert.deepEqual(chooseAction(game, 'normal', rng), { type: 'move', from: 0, to: 8 })
})

test('可吃將時，仍優先用踏風或移形奪下第五印獲勝', () => {
  const game = position({ 0: 'pawn' }, { 1: 'king', 31: 'horse' })
  game.scores[0] = 4
  game.used[0] = []
  assert.deepEqual(chooseAction(game, 'normal', rng), { type: 'move', from: 0, to: 9, skill: 'diagonal' })
  game.board[9] = 'hidden'
  assert.deepEqual(chooseAction(game, 'normal', rng), { type: 'move', from: 0, to: 9, skill: 'swap' })
})

test('吃掉威脅靈印的敵棋，阻止對手取得第五印', () => {
  const game = position({ 0: 'pawn', 30: 'guard' }, { 1: 'king', 31: 'guard' })
  game.scores[1] = 4
  assert.deepEqual(chooseAction(game, 'normal', rng), { type: 'move', from: 0, to: 1 })
})

test('舊版雙照同時翻開兩枚靈印上的暗子，阻止對手移形取勝', () => {
  const { game } = applyAction(createMatch(0, rng, 'seals', 'dual3'), { type: 'flip', at: 0 })
  game.scores[0] = 2
  const action = chooseAction(game, 'normal', rng)
  assert.ok(action.type === 'flip')
  assert.deepEqual(new Set([action.at, action.second]), new Set(game.seals))
})

test('己方子力有優勢時，避免重複局面判和', () => {
  const game = position({ 0: 'guard', 4: 'king' }, { 31: 'horse' })
  const repeated = { type: 'move', from: 0, to: 1 } as const
  const next = applyAction({ game, deck: [] }, repeated)
  game.repetitions![positionKey(next.game)] = 2
  assert.notDeepEqual(chooseAction(game, 'normal', rng), repeated)
})

test('走入、移形取印的每個推演分支與實際亂數分位一致，決勝印不再換位', () => {
  const game = position({ 8: 'guard' }, { 31: 'rook' })
  game.used[0] = []
  for (const skill of [undefined, 'swap'] as const) {
    if (skill) game.board[9] = 'hidden'
    const action = { type: 'move', from: 8, to: 9, skill } as const
    const match = { game, deck: skill ? [{ side: 'red', rank: 'pawn' } as const] : [] }
    game.scores[0] = 3
    const choices = moveOutcomes(match, action)
    const cells = sealCandidates(choices[0]!.game.board, 9)
    assert.deepEqual(choices.map(c => c.game.seals[0]), cells)
    choices.forEach((next, index) => {
      assert.deepEqual(next, applyAction(match, action, () => (index + 0.5) / cells.length))
    })
    game.scores[0] = 4
    const final = moveOutcomes(match, action)
    assert.equal(final.length, 1)
    assert.deepEqual(final[0]!.game.result, { reason: 'seals', winner: 0 })
    assert.deepEqual(final[0]!.game.seals, [])
  }
})
