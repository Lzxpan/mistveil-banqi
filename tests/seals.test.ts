import assert from 'node:assert/strict'
import test from 'node:test'
import { applyAction, createMatch, nextSeal, skillTargets } from '../src/game/rules.ts'

test('兩條靈印預覽路線從各自的起點出發，各自循環', () => {
  const { game } = createMatch()
  const routes = [[9, 20, 14, 2, 25, 12, 9], [22, 11, 17, 29, 6, 19, 22]]
  routes.forEach(([start, ...steps], path) => {
    let at = game.seals[path]
    assert.equal(at, start)
    for (const expected of steps) {
      at = nextSeal(path, at)
      assert.equal(at, expected)
    }
  })
  assert.deepEqual(game.seals, [9, 22])
})

test('踏風從 D2 到 E3 只移動 E3 的印，起點的印不動', () => {
  const match = createMatch()
  const { game } = match
  game.sides = ['red', 'black']
  game.scores = [1, 1]
  game.seals = [20, 11]
  game.board.fill(null)
  game.board[11] = { side: 'red', rank: 'pawn' }
  game.board[31] = { side: 'black', rank: 'rook' }
  game.board[20] = 'hidden'
  match.deck = [{ side: 'black', rank: 'king' }]
  const action = { type: 'move', skill: 'diagonal', from: 11, to: 20 } as const
  assert.ok(!skillTargets(game, 11, 'diagonal').includes(20))
  assert.throws(() => applyAction(match, action))
  assert.deepEqual(game.used[0], [])
  game.board[20] = match.deck.pop()!
  const { game: after } = applyAction(match, action)
  assert.deepEqual(after.seals, [nextSeal(0, 20), 11])
  assert.deepEqual(after.scores, [2, 1])
  assert.deepEqual(after.used[0], ['diagonal'])
  assert.equal(after.history[0].claimed, 20)
})
