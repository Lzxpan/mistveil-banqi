import assert from 'node:assert/strict'
import test from 'node:test'
import {
  applyAction, canCapture, createMatch, glyph, legalActions, positionKey, skillTargets, targets,
  type Action, type Cell, type Match, type Piece, type Rank,
} from '../src/game/rules.ts'

const red = (rank: Rank): Piece => ({ side: 'red', rank })
const black = (rank: Rank): Piece => ({ side: 'black', rank })

function position(cells: Record<number, Cell>, deck: Piece[] = []): Match {
  return {
    deck,
    game: {
      board: Object.assign(Array<Cell>(32).fill(null), cells),
      sides: ['red', 'black'], turn: 0, history: [], quiet: 0, result: null,
      seals: [9, 22], scores: [0, 0], used: [[], []],
    },
  }
}

test('全局 32 枚暗子、兩色各 16 枚，首翻者定色，不洩漏牌庫', () => {
  const start = createMatch(1, () => 0.9999)
  const { game, deck } = start
  assert.deepEqual(game.board, Array(32).fill('hidden'))
  assert.deepEqual(game.sides, [null, null])
  assert.deepEqual(deck.map(glyph).sort(), [...'帥仕仕相相俥俥傌傌炮炮兵兵兵兵兵將士士象象車車馬馬砲砲卒卒卒卒卒'].sort())
  assert.deepEqual(legalActions(game), game.board.map((_, at) => ({ type: 'flip', at })))
  assert.ok(!JSON.stringify(game).includes('rank'))
  assert.throws(() => applyAction(start, { type: 'flip', at: 1, second: 2 }))
  const first = applyAction(start, { type: 'flip', at: 9 })
  assert.deepEqual(first.game.sides, ['red', 'black'])
  assert.equal(first.game.turn, 0)
  assert.deepEqual(first.game.scores, [0, 0])
  assert.equal(first.deck.length, 31)
  assert.equal(deck.length, 32)
  assert.equal(game.board[9], 'hidden')
  const second = applyAction(first, { type: 'flip', at: 22 })
  assert.deepEqual(second.game.sides, first.game.sides)
})

test('拒絕非法操作，乾淨的棋譜只記錄合法欄位', () => {
  const match = position({ 0: red('king'), 1: black('pawn'), 2: 'hidden' }, [black('rook')])
  const old = structuredClone(match)
  const invalid: unknown[] = [
    null, false, [], {}, { type: 'pass' },
    ...[-1, 32, 1.5, '2', false, {}, 0, null].map(at => ({ type: 'flip', at })),
    ...[[0, 1], [0, 2], [1, 0], [2, 1], [0, 32], ['0', 8], [0, -1], [0, 0]].map(([from, to]) => ({ type: 'move', from, to })),
    { type: 'move', from: 0, to: 8, skill: 'double' },
    { type: 'flip', at: 2, second: null },
  ]
  for (const action of invalid) assert.throws(() => applyAction(match, action as Action))
  const injected = { type: 'move' as const, from: 0, to: 8, captured: black('king'), winner: 1 }
  const { game } = applyAction(match, injected)
  assert.deepEqual(game.history, [{ seat: 0, action: { type: 'move', from: 0, to: 8 }, piece: red('king') }])
  assert.deepEqual(match, old)
})

test('依階級吃子，兵卒可吃將帥，將帥不可吃兵卒，四邊不可跨列', () => {
  assert.equal(canCapture(red('pawn'), black('king')), true)
  assert.equal(canCapture(red('king'), black('pawn')), false)
  assert.equal(canCapture(black('rook'), red('rook')), true)
  assert.equal(canCapture(black('rook'), red('horse')), true)
  assert.equal(canCapture(black('rook'), red('elephant')), false)
  assert.equal(canCapture(red('horse'), red('pawn')), false)
  assert.equal(canCapture(red('pawn'), black('cannon')), false)
  const { game } = position({ 7: red('guard'), 8: black('rook'), 15: 'hidden' })
  assert.deepEqual(targets(game.board, 7), [6])
  assert.deepEqual(targets(game.board, 15), [])
  assert.deepEqual(skillTargets(game, 7, 'diagonal'), [14])
})

test('炮可移一格，吃子需隔一枚明子或暗子，暗子與友軍不能成為目標', () => {
  const { board } = position({
    8: red('cannon'), 10: 'hidden', 13: black('king'), 14: black('horse'),
    16: black('pawn'), 24: black('rook'),
  }).game
  assert.deepEqual(targets(board, 8), [0, 24, 9, 13])
  board[13] = 'hidden'
  board[24] = red('horse')
  assert.deepEqual(targets(board, 8), [0, 9])
  board[10] = null
  assert.deepEqual(targets(board, 8), [0, 9, 14])
})

test('雙照一次翻兩枚不同暗子，雙方各限一次，暗子為零號格也有效', () => {
  const start = createMatch()
  const first = applyAction(start, { type: 'flip', at: 1 })
  assert.equal(legalActions(first.game, false).length, 31)
  assert.equal(legalActions(first.game).length, 31 + 31 * 30 / 2)
  assert.throws(() => applyAction(first, { type: 'flip', at: 2, second: 1 }))
  assert.throws(() => applyAction(first, { type: 'flip', at: 2, second: 2 }))
  const both = applyAction(first, { type: 'flip', at: 2, second: 0 })
  assert.equal(both.game.turn, 0)
  assert.equal(both.deck.length, 29)
  assert.deepEqual(both.game.history[1]?.secondPiece, both.game.board[0])
  assert.deepEqual(both.game.used, [[], ['double']])
  const other = applyAction(both, { type: 'flip', at: 3, second: 4 })
  assert.deepEqual(other.game.used, [['double'], ['double']])
  assert.throws(() => applyAction(other, { type: 'flip', at: 5, second: 6 }))
})

test('移形交換任意暗子不翻面，只有主動移動的明子奪印，已用的棋術不能重複使用', () => {
  const match = position({ 9: red('pawn'), 22: 'hidden', 11: black('king') }, [black('rook')])
  assert.deepEqual(skillTargets(match.game, 9, 'swap'), [22])
  assert.deepEqual(skillTargets(match.game, 11, 'swap'), [])
  assert.throws(() => applyAction(match, { type: 'move', from: 9, to: 11, skill: 'swap' }))
  const swap = applyAction(match, { type: 'move', from: 9, to: 22, skill: 'swap' })
  assert.deepEqual(swap.deck, match.deck)
  assert.equal(swap.game.board[9], 'hidden')
  assert.deepEqual(swap.game.board[22], red('pawn'))
  assert.deepEqual(swap.game.seals, [9, 11])
  assert.deepEqual(swap.game.scores, [1, 0])
  assert.equal(swap.game.history[0]?.claimed, 22)
  assert.equal(swap.game.history[0]?.captured, undefined)
  assert.deepEqual(match.game.used, [[], []])
  const next = applyAction(swap, { type: 'move', from: 11, to: 10 })
  assert.throws(() => applyAction(next, { type: 'move', from: 22, to: 9, skill: 'swap' }))
})

test('踏風可斜向吃子奪印，炮只能斜移到空格，不能斜吃', () => {
  const match = position({ 0: red('pawn'), 9: black('king'), 31: black('rook'), 18: red('cannon') })
  assert.deepEqual(skillTargets(match.game, 18, 'diagonal').sort((a, b) => a - b), [11, 25, 27])
  assert.throws(() => applyAction(match, { type: 'move', from: 18, to: 9, skill: 'diagonal' }))
  const { game } = applyAction(match, { type: 'move', from: 0, to: 9, skill: 'diagonal' })
  assert.deepEqual(game.history[0]?.captured, black('king'))
  assert.equal(game.history[0]?.claimed, 9)
  assert.deepEqual(game.seals, [20, 22])
  assert.deepEqual(game.used, [['diagonal'], []])
  assert.equal(game.result, null)
})

test('常規步法可奪印，取得第三印時優先判勝，結束後不能操作', () => {
  const match = position({ 8: red('rook'), 31: black('horse') })
  match.game.quiet = 59
  match.game.scores = [2, 1]
  const won = applyAction(match, { type: 'move', from: 8, to: 9 })
  assert.deepEqual(won.game.scores, [3, 1])
  assert.deepEqual(won.game.result, { winner: 0, reason: 'seals' })
  assert.deepEqual(legalActions(won.game), [])
  assert.deepEqual(skillTargets(won.game, 31, 'diagonal'), [])
  assert.throws(() => applyAction(won, { type: 'move', from: 31, to: 30 }))
})

test('有暗子時也會判定吃光，仍有未翻的對方棋子則繼續', () => {
  for (const piece of [red('horse'), black('horse')]) {
    const match = position({ 0: red('rook'), 1: black('pawn'), 2: 'hidden' }, [piece])
    match.game.quiet = 59
    const { game } = applyAction(match, { type: 'move', from: 0, to: 1 })
    assert.equal(game.quiet, 0)
    assert.deepEqual(game.result, piece.side === 'red' ? { winner: 0, reason: 'elimination' } : null)
  }
})

test('無一般走法時尚可使用棋術，所有走法用盡才判負', () => {
  const match = position({ 0: black('pawn'), 1: red('guard'), 9: red('rook') })
  const action = { type: 'move', from: 9, to: 8 } as const
  const { game } = applyAction(match, action)
  assert.equal(game.result, null)
  assert.deepEqual(legalActions(game, false), [])
  assert.deepEqual(legalActions(game), [{ type: 'move', from: 0, to: 9, skill: 'diagonal' }])
  match.game.used[1].push('diagonal')
  assert.deepEqual(applyAction(match, action).game.result, { winner: 0, reason: 'blocked' })
})

test('同局面同輪走三次判和，移動後沒有吃翻達 60 手也判和', () => {
  let match = position({ 0: red('king'), 31: black('king') })
  const key = positionKey(match.game)
  assert.notEqual(key, positionKey({ board: match.game.board, turn: 1 }))
  for (let i = 0; i < 2; i++) {
    assert.equal(match.game.result, null)
    for (const [from, to] of [[0, 1], [31, 30], [1, 0], [30, 31]] as const) {
      match = applyAction(match, { type: 'move', from, to })
    }
    assert.equal(match.game.repetitions?.[key], i + 2)
  }
  assert.deepEqual(match.game.result, { winner: null, reason: 'repetition' })
  const quiet = position({ 0: red('king'), 31: black('king') })
  quiet.game.quiet = 59
  assert.deepEqual(applyAction(quiet, { type: 'move', from: 0, to: 1 }).game.result, { winner: null, reason: 'quiet' })
})
