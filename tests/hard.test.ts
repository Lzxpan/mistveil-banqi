import assert from 'node:assert/strict'
import test from 'node:test'
import { chooseAction } from '../src/game/ai.ts'
import {
  applyAction,
  createMatch,
  legalActions,
  positionKey,
  type Game,
  type Rank,
  type Variant,
} from '../src/game/rules.ts'

const rng = () => 0.4
const choose = (game: Game, nodes = 1000) => chooseAction(game, 'hard', rng, { nodes })

function position(red: Record<number, Rank>, black: Record<number, Rank>, variant: Variant = 'seals'): Game {
  const { game } = createMatch(0, rng, variant)
  game.board.fill(null)
  if (variant === 'seals') game.seals = [9]
  game.sides = ['red', 'black']
  game.used = [
    ['diagonal', 'double', 'swap'],
    ['diagonal', 'double', 'swap'],
  ]
  for (const side of ['red', 'black'] as const) {
    for (const [index, rank] of Object.entries(side === 'red' ? red : black)) {
      game.board[Number(index)] = { side, rank }
    }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

test('舊版高階看見 B2 奪印會讓對手立刻在 E3 取勝，改取 G3', () => {
  const game = position({ 8: 'guard', 23: 'guard' }, { 28: 'rook' })
  game.ruleset = 'dual3'
  game.seals = [9, 22]
  game.scores = [1, 2]
  const trap = applyAction({ game, deck: [] }, { type: 'move', from: 8, to: 9 })
  const loss = applyAction(trap, { type: 'move', from: 28, to: 20 })
  assert.deepEqual(loss.game.result, { reason: 'seals', winner: 1 })
  assert.deepEqual(choose(game), { type: 'move', from: 23, to: 22 })
})

test('高階沒有搜尋時間時也能取第五印及在舊版用雙照同封移形', () => {
  const game = position({ 0: 'pawn' }, { 1: 'king', 31: 'guard' })
  game.used[0] = []
  game.scores[0] = 4
  assert.deepEqual(choose(game, 0), { type: 'move', from: 0, to: 9, skill: 'diagonal' })
  const opening = applyAction(createMatch(0, rng, 'seals', 'dual3'), { type: 'flip', at: 3 }).game
  opening.scores[0] = 2
  assert.deepEqual(choose(opening, 0), { type: 'flip', at: 9, second: 22 })
})

test('固定節點高階只用公開局面，候選與迭代深度都不依賴時鐘', (t) => {
  const { game } = applyAction(createMatch(0, rng), { type: 'flip', at: 13 })
  const copy = structuredClone(game)
  Object.defineProperty(game, 'deck', { get: () => assert.fail('不得存取未揭示牌序') })
  const clock = t.mock.method(performance, 'now', () => assert.fail('固定節點不讀取時鐘'))
  const action = choose(game, 4000)
  assert.deepEqual(action, choose(copy, 4000))
  assert.equal(clock.mock.callCount(), 0)
  assert.deepEqual(game, copy)
  assert.ok(legalActions(game).some((a) => JSON.stringify(a) === JSON.stringify(action)))
})

test('經典高階會使用炮架取勝，並避開吃小失大的反吃', () => {
  const finish = position({ 8: 'cannon', 10: 'pawn' }, { 14: 'king' }, 'classic')
  const trap = position({ 0: 'guard' }, { 1: 'horse', 2: 'king' }, 'classic')
  assert.deepEqual(choose(finish, 0), { type: 'move', from: 8, to: 14 })
  assert.deepEqual(choose(trap), { type: 'move', from: 0, to: 8 })
})

test('對手已無移形，翻開其他暗子仍擋不住明棋威脅', () => {
  const game = position({ 0: 'pawn', 9: 'rook', 30: 'guard' }, { 1: 'king', 31: 'guard' })
  game.board = game.board.map((cell) => cell ?? 'hidden')
  game.repetitions = { [positionKey(game)]: 1 }
  game.scores[1] = 4
  game.used[0] = ['diagonal', 'swap']
  const action = choose(game, 1)
  assert.deepEqual(action, { type: 'move', from: 0, to: 1 })
})

test('高階搜尋中途超時，保留最後完整深度的合法選擇', (t) => {
  const game = position({ 8: 'guard', 23: 'guard' }, { 28: 'rook' }, 'classic')
  const expected = choose(game, 63)
  let ticks = 0
  t.mock.method(performance, 'now', () => 10_000 * ticks++)
  assert.deepEqual(chooseAction(game, 'hard', rng), expected)
  assert.equal(ticks, 2)
})

test('單印高階的首翻依當前印格選相鄰位置，包含四角和邊緣', () => {
  for (let at = 0; at < 32; at++) {
    const { game } = createMatch(1, () => (at + 0.5) / 32)
    assert.deepEqual(game.seals, [at])
    const action = choose(game, 0)
    assert.ok(action.type === 'flip')
    assert.equal(Math.abs(action.at % 8 - at % 8) + Math.abs(Math.floor(action.at / 8) - Math.floor(at / 8)), 1)
  }
})

test('奪印換位後若有一格可能被反奪第五印，高階會優先選必能守住的走法', t => {
  const game = position({ 8: 'pawn', 11: 'guard' }, { 10: 'guard', 31: 'rook' })
  game.scores = [3, 4]
  const claim = { type: 'move', from: 8, to: 9 } as const
  const first = applyAction({ game, deck: [] }, claim, () => 0)
  assert.deepEqual(first.game.seals, [0])
  assert.equal(legalActions(first.game).some(a => a.type === 'move' && a.to === 0), false)
  t.mock.method(crypto, 'getRandomValues', () => assert.fail('搜尋不動用遊戲亂數'))
  assert.deepEqual(choose(game, 0), { type: 'move', from: 11, to: 10 })
})
