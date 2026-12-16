import assert from 'node:assert/strict'
import test from 'node:test'
import { createMatch, type Match } from '../src/game/rules.ts'

const { defense } = await import(new URL('../scripts/benchmark-tactics.mjs', import.meta.url).href)
const { interval } = await import(new URL('../scripts/benchmark-stats.mjs', import.meta.url).href)
const { actionOf, rng, seed } = await import(new URL('../scripts/benchmark.mjs', import.meta.url).href)

function fixture(): Match {
  const { game } = createMatch(0, () => 0, 'seals', 'dual3')
  game.board.fill(null)
  game.sides = ['red', 'black']
  game.used = [['double', 'swap', 'diagonal'], ['double', 'swap', 'diagonal']]
  game.scores[1] = 2
  game.board[1] = { side: 'black', rank: 'king' }
  game.board[31] = { side: 'red', rank: 'pawn' }
  return { game, deck: [] }
}

test('相同牌序只交換先手，其他決策取樣不影響下一手種子', () => {
  const deckSeed = seed('deck', 1)
  const a = createMatch(0, rng(deckSeed))
  const b = createMatch(1, rng(deckSeed))
  assert.deepEqual(a.deck, b.deck)
  assert.notEqual(a.game.turn, b.game.turn)
  assert.notEqual(seed('move', 1, 0), deckSeed)
  const first = rng(seed('move', 1, 0))
  const next = rng(seed('move', 1, 1))()
  for (let i = 0; i < 100; i++) first()
  assert.equal(rng(seed('move', 1, 1))(), next)
  assert.deepEqual(actionOf(['D', 0, 31, 100]), { type: 'flip', at: 0, second: 31 })
})

test('防第三印區分無威脅、無解、可直接獲勝與可穩定防守', () => {
  const match = fixture()
  const { game } = match
  assert.equal(defense(match).category, 'impossible')
  game.scores[1] = 1
  assert.equal(defense(match), null)
  game.scores[1] = 2
  game.board[0] = { side: 'red', rank: 'pawn' }
  assert.equal(defense(match).category, 'canWin')
  game.board[27] = { side: 'black', rank: 'pawn' }
  const risk = defense(match)
  assert.equal(risk.category, 'guaranteed')
  assert.equal(risk.chance({ type: 'move', from: 0, to: 1 }), 1)
  assert.equal(risk.chance({ type: 'move', from: 0, to: 8 }), 0)
})

test('雙照防移形按剩餘枚數不放回加權，改變實際牌序不影響判定', () => {
  const match = fixture()
  const { game } = match
  game.used = [['swap', 'diagonal'], ['double', 'diagonal']]
  game.board[14] = { side: 'black', rank: 'guard' }
  for (const i of [2, 3, 9, 22]) game.board[i] = 'hidden'
  match.deck.push({ side: 'red', rank: 'guard' }, { side: 'red', rank: 'guard' },
    { side: 'black', rank: 'guard' }, { side: 'black', rank: 'horse' })
  // Only revealing two black pieces prevents both adjacent captures and both swaps.
  for (const deck of [match.deck, match.deck.toReversed()]) {
    const risk = defense({ game, deck })
    assert.equal(risk.category, 'probabilistic')
    assert.equal(risk.chance({ type: 'flip', at: 9 }), 0)
    assert.equal(risk.chance({ type: 'flip', at: 9, second: 22 }), (2 / 4) * (1 / 3))
    assert.equal(risk.best, 1 / 6)
  }
})

test('配對重抽以 50 副牌為單位，每副各勝一局時得分率固定一半', () => {
  assert.deepEqual(interval(Array(50).fill(.5)), [.5, .5, .5])
  assert.throws(() => interval(Array(100).fill(.5)))
})
