import assert from 'node:assert/strict'
import test from 'node:test'
import {
  applyAction, createMatch, legalActions, positionKey, skillTargets,
  type Action, type Cell, type Match, type Piece, type Rank,
} from '../src/game/rules.ts'

const red = (rank: Rank): Piece => ({ side: 'red', rank })
const black = (rank: Rank): Piece => ({ side: 'black', rank })

function classic(cells: Record<number, Cell>, deck: Piece[] = []): Match {
  const { game } = createMatch(0, () => 0, 'classic')
  game.sides = ['red', 'black']
  Object.assign(game.board.fill(null), cells)
  game.repetitions = { [positionKey(game)]: 1 }
  return { game, deck }
}

test('經典首翻決定雙方陣營，未翻棋序與靈印模式相同', () => {
  const match = createMatch(1, () => 0.9999, 'classic')
  assert.equal(match.game.variant, 'classic')
  assert.deepEqual(match.game.seals, [])
  assert.deepEqual(match.deck, createMatch(1, () => 0.9999).deck)
  assert.equal(legalActions(match.game).length, 32)
  const { game } = applyAction(match, { type: 'flip', at: 9 })
  assert.deepEqual(game.sides, ['red', 'black'])
  assert.equal(game.turn, 0)
  assert.equal(game.variant, 'classic')
  assert.deepEqual(game.seals, [])
  assert.equal(legalActions(game).length, 31)
})

test('經典模式只提供一般走法，拒絕全部棋術且不改動對局', () => {
  const match = classic({ 0: red('pawn'), 1: 'hidden', 2: 'hidden', 9: black('king') }, [red('rook'), black('horse')])
  const before = structuredClone(match)
  const { game } = match
  assert.deepEqual(legalActions(game), legalActions(game, false))
  assert.deepEqual(skillTargets(game, 0, 'swap'), [])
  assert.deepEqual(skillTargets(game, 0, 'diagonal'), [])
  const invalid: Action[] = [
    { type: 'flip', at: 1, second: 2 },
    { type: 'move', from: 0, to: 1, skill: 'swap' },
    { type: 'move', from: 0, to: 9, skill: 'diagonal' },
  ]
  for (const action of invalid) assert.throws(() => applyAction(match, action))
  assert.deepEqual(match, before)
})

test('經典兵吃將、炮隔暗子吃子與消滅判勝，不會在靈印起點得分', () => {
  const pawn = classic({ 8: red('pawn'), 9: black('king') })
  const { game } = applyAction(pawn, { type: 'move', from: 8, to: 9 })
  assert.deepEqual(game.result, { winner: 0, reason: 'elimination' })
  assert.deepEqual(game.scores, [0, 0])
  assert.deepEqual(game.seals, [])
  assert.equal(game.history[0].claimed, undefined)
  const king = classic({ 8: red('king'), 9: black('pawn') })
  assert.throws(() => applyAction(king, { type: 'move', from: 8, to: 9 }))
  const cannon = classic({ 16: red('cannon'), 17: 'hidden', 22: black('king') }, [black('pawn')])
  const remaining = applyAction(cannon, { type: 'move', from: 16, to: 22 })
  assert.equal(remaining.game.result, null)
  assert.deepEqual(remaining.game.history[0].captured, black('king'))
  assert.deepEqual(remaining.game.scores, [0, 0])
})

test('經典模式僅剩斜走時無棋可走，直接判負', () => {
  const match = classic({ 0: black('pawn'), 1: red('guard'), 9: red('rook') })
  const { game } = applyAction(match, { type: 'move', from: 9, to: 8 })
  assert.deepEqual(game.result, { winner: 0, reason: 'blocked' })
})

test('經典走過靈印起點不重設重複局面，三次重複或六十手未吃未翻判和', () => {
  let match = classic({ 8: red('rook'), 23: black('rook') })
  for (let i = 0; i < 2; i++) {
    for (const [from, to] of [[8, 9], [23, 22], [9, 8], [22, 23]]) {
      match = applyAction(match, { type: 'move', from, to })
    }
  }
  assert.deepEqual(match.game.result, { winner: null, reason: 'repetition' })
  assert.deepEqual(match.game.scores, [0, 0])
  const quiet = classic({ 8: red('rook'), 23: black('rook') })
  quiet.game.quiet = 59
  assert.deepEqual(applyAction(quiet, { type: 'move', from: 8, to: 9 }).game.result, { winner: null, reason: 'quiet' })
})

test('未標模式的舊局與指定靈印模式可用相同棋術、奪印並保留相同棋譜', () => {
  const old = createMatch(0, () => 0, 'seals', 'dual3')
  delete old.game.variant
  delete old.game.ruleset
  const current = createMatch(0, () => 0, 'seals', 'dual3')
  const actions: Action[] = [
    { type: 'flip', at: 0 }, { type: 'flip', at: 1, second: 2 },
    { type: 'move', from: 0, to: 9, skill: 'swap' },
  ]
  const resumed = actions.reduce((match, action) => applyAction(match, action), old)
  const explicit = actions.reduce((match, action) => applyAction(match, action), current)
  assert.deepEqual({ ...resumed.game, ruleset: 'dual3' }, explicit.game)
  assert.deepEqual(resumed.deck, explicit.deck)
  assert.deepEqual(resumed.game.scores, [1, 0])
  assert.deepEqual(resumed.game.seals, [20, 22])
})
