import assert from 'node:assert/strict'
import test from 'node:test'
import {
  applyAction, createMatch, positionKey, sealCandidates, winningSealThreats,
  type Action, type Cell, type Match, type Piece, type Rank, type SealPolicy,
} from '../src/game/rules.ts'
import { instantFinish } from '../src/game/review.ts'
import { shouldResign } from '../src/game/resign.ts'

const red = (rank: Rank): Piece => ({ side: 'red', rank })
const black = (rank: Rank): Piece => ({ side: 'black', rank })
const move = (from: number, to: number, skill?: 'swap' | 'diagonal') =>
  ({ type: 'move', from, to, ...(skill && { skill }) } as const)
const noDraw = () => assert.fail('不應再抽印')

function position(cells: Record<number, Cell>, seal: number, scores: [number, number] = [3, 4]): Match {
  const { game } = createMatch(0, () => 0)
  Object.assign(game.board.fill(null), cells)
  game.seals = [seal]
  game.sides = ['red', 'black']
  game.scores = scores
  game.used = [[], ['diagonal', 'swap']]
  return { game, deck: [] }
}

// Specify the destination(s) in board coordinates, then feed uniform fractions
// for the post-move pool. An extra draw or an omitted draw fails the test.
function claim(match: Match, from: number, policy: SealPolicy, ...draws: number[]) {
  const { board, seals: [to] } = match.game
  const after = board.slice()
  after[to] = board[from]
  after[from] = null
  const pool = sealCandidates(after, to)
  const next = applyAction(match, move(from, to), () => {
    const index = pool.indexOf(draws.shift() ?? -1)
    assert.ok(index >= 0)
    const fraction = (index + .5) / pool.length
    pool.splice(index, 1)
    return fraction
  }, policy)
  assert.equal(draws.length, 0)
  return next
}

// Only the reported moves and scores are known. These are minimal positions,
// not reconstructions of all the covered pieces or the original 64/58 plies.
for (const [title, piece, from, to, score, rival, origin, seal, stillWins] of [
  ['紅相 D3→C3，黑車 B2→B3', red('elephant'), 19, 18, 3, black('rook'), 9, 17, 1],
  ['紅傌 B3→A3，黑砲 G3→G2', red('horse'), 17, 16, 2, black('cannon'), 22, 14, 21],
] as const) {
  test('合成末段 ' + title + '，A 即勝，B 可解圍亦可第二抽仍即勝', () => {
    const start = position({ [from]: piece, [origin]: rival }, to, [score, 4])
    const a = claim(start, from, 'A', seal)
    assert.deepEqual(a.game.scores, [score + 1, 4])
    assert.deepEqual(winningSealThreats(a.game, 1), [move(origin, seal)])
    const won = applyAction(a, move(origin, seal), noDraw)
    assert.deepEqual(won.game.result, { reason: 'seals', winner: 1 })
    assert.equal(instantFinish(won.game)?.last.claimed, seal)
    const b = claim(start, from, 'B', seal, 0)
    assert.deepEqual(b.game, { ...a.game, seals: [0] })
    assert.deepEqual(winningSealThreats(b.game, 1), [])
    assert.deepEqual(claim(start, from, 'B', 0), b)
    const danger = claim(start, from, 'B', seal, stillWins)
    assert.deepEqual(winningSealThreats(danger.game, 1), [move(origin, stillWins)])
    // Old saved placements, including a first or second draw that wins,
    // are authoritative. An ineligible old square must not enter the pool.
    for (const recorded of [a, b, danger]) {
      assert.deepEqual(applyAction({ ...start, pendingSeals: recorded.game.seals }, move(from, to),
        noDraw, 'B'), recorded)
    }
    assert.deepEqual(claim({ ...start, pendingSeals: [to] }, from, 'B', seal, 0), b)
  })
}

test('合成 F2 反例，拿第四印的是剛走完的一方，對手有一手，不列立即反奪', () => {
  const start = position({ 11: red('rook'), 31: black('rook') }, 12, [3, 0])
  const fourth = claim(start, 11, 'B', 13)
  assert.deepEqual(fourth.game.scores, [4, 0])
  assert.deepEqual(winningSealThreats(fourth.game, 0), [move(12, 13)])
  const reply = applyAction(fourth, move(31, 30), noDraw, 'B')
  const finish = applyAction(reply, move(12, 13), noDraw, 'B')
  assert.deepEqual(finish.game.result, { winner: 0, reason: 'seals' })
  assert.equal(instantFinish(finish.game), undefined)
})

test('只剩一格維持原抽，兩格時從原池剔除第一格，不能改抽明子', () => {
  const start = position({ 0: black('rook'), 1: red('rook') }, 2)
  const pieces = createMatch(0, () => 0).deck
  for (const side of ['red', 'black']) pieces.splice(pieces.findIndex(p => p.rank === 'rook' && p.side === side), 1)
  for (let i = 3; i < 32; i++) start.game.board[i] = pieces.pop()!
  const one = claim(start, 1, 'B', 1)
  assert.deepEqual(one.game.seals, [1])
  assert.ok(winningSealThreats(one.game, 1).some(a => a.from === 0))
  start.game.board[13] = null
  assert.deepEqual(claim(start, 1, 'B', 1, 13).game.seals, [13])
})

test('換色與換座均一致。踏風與移形只在可用時觸發，暗子身分不影響結果', () => {
  for (const side of ['red', 'black'] as const) {
    const other = side === 'red' ? 'black' : 'red'
    for (const skill of ['diagonal', 'swap'] as const) {
      const start = position({ 0: { side, rank: 'horse' }, 31: { side: other, rank: 'rook' } }, 30)
      start.game.turn = 1
      start.game.sides = [side, other]
      start.game.scores = [4, 1]
      if (skill === 'swap') start.game.board[9] = 'hidden'
      for (const piece of [red('guard'), black('king')]) {
        if (skill === 'swap') start.deck = [piece]
        start.game.used[0] = []
        const a = claim(start, 31, 'A', 9)
        assert.deepEqual(winningSealThreats(a.game, 0), [move(0, 9, skill)])
        assert.deepEqual(claim(start, 31, 'B', 9, 31).game.seals, [31])
        start.game.used[0] = [skill]
        assert.deepEqual(claim(start, 31, 'B', 9).game.seals, [9])
        assert.deepEqual(winningSealThreats({ ...a.game, used: start.game.used }, 0), [])
      }
    }
  }
})

test('公開即勝能辨認明印上的普通吃入與隔一暗架砲擊。暗印不可直接吃', () => {
  // The source is always covered or empty after a claim. A newly drawn
  // square cannot already be revealed, so test a later flip on that square.
  const start = position({ 0: black('cannon'), 1: 'hidden', 2: 'hidden', 3: black('rook') }, 2)
  start.deck = [red('horse'), red('pawn')]
  assert.deepEqual(winningSealThreats(start.game, 1), [])
  const after = applyAction(start, { type: 'flip', at: 2 }, noDraw, 'B')
  const wins = winningSealThreats(after.game, 1)
  assert.deepEqual(wins, [move(0, 2), move(3, 2)])
  for (const action of wins) {
    assert.deepEqual(applyAction(after, action, noDraw, 'B').game.result, { reason: 'seals', winner: 1 })
  }
  after.game.board[1] = null
  assert.deepEqual(winningSealThreats(after.game, 1), [move(3, 2)])
})

test('B 不改首印、未得分的走棋、翻棋、雙照、經典或舊三印，不因終局重抽', () => {
  const fresh = createMatch(0, () => 0, 'seals', 'single5', () => 0.5)
  assert.deepEqual(fresh.game.seals, [16])
  assert.deepEqual(fresh.deck, createMatch(0, () => 0).deck)
  const opened = applyAction(fresh, { type: 'flip', at: 1 }, noDraw, 'B')
  opened.game.scores = [4, 0]
  const double = applyAction(opened, { type: 'flip', at: 16, second: 2 }, noDraw, 'B')
  assert.deepEqual(double.game.seals, [16])
  assert.deepEqual(double.game.scores, [4, 0])
  const ongoing = position({ 0: red('rook'), 31: black('rook') }, 1)
  const quiet = structuredClone(ongoing)
  quiet.game.quiet = 59
  const won = structuredClone(ongoing)
  won.game.scores[0] = 4
  const eliminated = position({ 0: red('rook'), 1: black('pawn') }, 1)
  const blocked = position({ 0: black('pawn'), 2: red('guard'), 8: red('guard') }, 1)
  for (const [match, action, reason] of [
    [ongoing, move(0, 8), undefined],
    [quiet, move(0, 1), 'quiet'],
    [won, move(0, 1), 'seals'],
    [eliminated, move(0, 1), 'elimination'],
    [blocked, move(2, 1), 'blocked'],
  ] as const) {
    const next = applyAction(match, action, noDraw, 'B')
    assert.equal(next.game.result?.reason, reason)
    assert.deepEqual(next, applyAction(match, action, noDraw))
  }
  for (const variant of ['classic', 'seals'] as const) {
    const start = createMatch(0, () => 0, variant, 'dual3', noDraw)
    const action: Action = { type: 'flip', at: 8 }
    const ready = applyAction(applyAction(start, action), { type: 'flip', at: 0 })
    if (variant === 'classic') {
      assert.deepEqual(applyAction(ready, { type: 'flip', at: 9 }, noDraw, 'B').game.seals, [])
    } else {
      const swap = move(8, 9, 'swap')
      for (const ruleset of ['dual3', undefined] as const) {
        ready.game.ruleset = ruleset
        assert.deepEqual(applyAction(ready, swap, noDraw, 'B'), applyAction(ready, swap, noDraw))
      }
    }
  }
})

test('五印殘局可防守、可六十手和棋、可三次重複或暗子資訊不足時不誤認輸', () => {
  const { game } = position({ 1: red('guard'), 31: black('pawn') }, 9, [4, 0])
  game.turn = 1
  assert.equal(shouldResign(game, 500), true)
  assert.equal(shouldResign({ ...game, quiet: 59 }, 500), false)
  const reply = applyAction({ game, deck: [] }, move(31, 30))
  const key = positionKey(reply.game)
  assert.equal(shouldResign({ ...game, repetitions: { [key]: 2 } }, 500), false)
  game.board[0] = 'hidden'
  assert.equal(shouldResign(game, 500), false)
  game.board[0] = black('king')
  assert.equal(shouldResign(game, 500), false)
})
