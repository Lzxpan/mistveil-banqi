import assert from 'node:assert/strict'
import test from 'node:test'
import { chooseAction } from '../src/game/ai.ts'
import { createMatch, positionKey, type Game, type Rank } from '../src/game/rules.ts'

function board(red: Record<number, Rank>, black: Record<number, Rank>, classic = false): Game {
  const { game } = createMatch(0, () => 0.11, classic ? 'classic' : 'seals')
  game.board.fill(null)
  game.sides = ['red', 'black']
  game.used = [
    ['diagonal', 'swap', 'double'],
    ['diagonal', 'swap', 'double'],
  ]
  for (const side of ['red', 'black'] as const) {
    for (const [at, rank] of Object.entries(side === 'red' ? red : black)) game.board[Number(at)] = { side, rank }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

test('宗師即使沒有時間深化，也不放任唯一的黑車從 C2 取第五印', () => {
  // Taking the seal with the pawn lets the rook collect the fifth on a possible new square.
  const g = board({ 8: 'pawn', 11: 'guard' }, { 10: 'rook', 31: 'pawn' })
  g.seals = [9]
  g.scores = [3, 4]
  for (const nodes of [0, 100, 6000]) {
    assert.deepEqual(
      chooseAction(g, 'master', () => 0.25, { nodes }),
      { type: 'move', from: 11, to: 10 },
    )
  }
})

test('宗師在經典模式避開吃馬後被將吃掉最後一子', () => {
  const g = board({ 0: 'guard' }, { 1: 'horse', 2: 'king' }, true)
  assert.deepEqual(
    chooseAction(g, 'master', () => 0.25, { nodes: 0 }),
    { type: 'move', from: 0, to: 8 },
  )
})

test('宗師在搜尋中斷時仍保留已完成的判斷，不拿其他分支的局面直接落子', (t) => {
  const g = board({ 8: 'guard', 23: 'guard' }, { 28: 'rook' }, true)
  let ticks = 0
  t.mock.method(performance, 'now', () => 10000 * ticks++)
  assert.deepEqual(
    chooseAction(g, 'master', () => 0.38),
    chooseAction(g, 'master', () => 0.38, { nodes: 31 }),
  )
  assert.equal(ticks, 2)
})
