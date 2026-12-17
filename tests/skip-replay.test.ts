import assert from 'node:assert/strict'
import test from 'node:test'
import { instantFinish, repetitionPlies } from '../src/game/review.ts'
import { applyAction, createMatch, positionKey, type Match } from '../src/game/rules.ts'
import { opposite, replay } from '../src/game/table.ts'

function pass(match: Match): Match {
  const { game } = match
  const skips = [...(game.skips ?? []), { ply: game.history.length, seat: game.turn }]
  return { ...match, game: { ...game, turn: opposite(game.turn), skips } }
}

test('首翻前雙方各讓兩次，第三次逾時判負，棋譜仍為零手', () => {
  const start = createMatch(1, () => 0, 'classic')
  const { game } = pass(pass(pass(pass(start))))
  game.result = { reason: 'timeout', winner: 0 }
  assert.deepEqual(replay(game, 0).game, game)
  assert.deepEqual(game.repetitions, start.game.repetitions)
  assert.equal(game.history.length, 0)
})

test('開局、兩手之間及最後一手之後的逾時逐段還原，不佔落子手數或改變印格', () => {
  const opening = pass(createMatch(1, () => 0))
  const first = pass(applyAction(opening, { type: 'flip', at: 1 }))
  const claim = applyAction(first, { type: 'move', from: 1, to: 0, skill: 'swap' }, () => .99)
  const last = pass(pass(applyAction(claim, { type: 'flip', at: 2 })))
  last.game.result = { reason: 'disconnect', winner: 1 }
  const publicLog = structuredClone(last.game)
  for (const [ply, snapshot] of [opening, first, claim, last].entries()) {
    assert.deepEqual(replay(publicLog, ply).game, snapshot.game)
  }
  assert.deepEqual(publicLog, last.game)
  assert.equal(last.game.quiet, 0)
  assert.equal(last.game.history.length, 3)
})

test('兩次奪印之間即使雙方各讓一手，仍不能列為換印後立即決勝', () => {
  let m = createMatch(0, () => 0)
  for (const at of [1,2]) m = applyAction(m, { type: 'flip', at })
  m = applyAction(m, { type: 'move', from: 1, to: 0, skill: 'swap' }, () => 0)
  m.game.scores[1] = 4
  const { game } = applyAction(m, { type: 'move', from: 2, to: 1, skill: 'swap' })
  assert.ok(instantFinish(game))
  game.skips = [{ ply: 3, seat: 1 }, { ply: 3, seat: 0 }]
  assert.equal(instantFinish(game), undefined)
})

test('三次重複只計落子瞬間的行棋方，不將逾時換手算成新局面', () => {
  let m = createMatch(0, () => 0, 'classic')
  m.deck = []
  const { game } = m
  game.board.fill(null)
  game.board[0] = { side: 'red', rank: 'rook' }
  game.board[31] = { side: 'black', rank: 'rook' }
  game.sides = ['red','black']
  game.repetitions = { [positionKey(game)]: 1 }
  for (let i = 0; i < 2; i++) {
    for (const [from,to] of [[0,1],[31,30]]) {
      m = pass(applyAction(m, { type: 'move', from, to }))
      m = applyAction(m, { type: 'move', from: to, to: from })
    }
  }
  assert.equal(m.game.result?.reason, 'repetition')
  assert.deepEqual(repetitionPlies(m.game), [0,4,8])
})
