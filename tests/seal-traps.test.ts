import test from 'node:test'
import assert from 'node:assert/strict'
import { chooseAction } from '../src/game/ai.ts'
import {
  applyAction,
  createMatch,
  legalActions,
  positionKey,
  type Action,
  type Game,
  type Rank,
  type Seat,
} from '../src/game/rules.ts'

// Constructed, fully revealed positions. The seal is empty and either side's
// claim ends play, so no branch requires a hypothetical random placement.
function puzzle(seal: number, red: Record<number, Rank>, black: Record<number, Rank>): Game {
  const { game } = createMatch(1, () => 0.5)
  game.sides = ['black', 'red']
  game.board.fill(null)
  game.scores = [4, 4]
  game.seals = [seal]
  game.used = [
    ['double', 'swap'],
    ['double', 'swap'],
  ]
  for (const side of ['red', 'black'] as const) {
    for (const [at, rank] of Object.entries(side === 'red' ? red : black)) {
      game.board[Number(at)] = { side, rank }
    }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

function after(game: Game, action: Action) {
  return applyAction({ game, deck: [] }, action, () => assert.fail('第五印不應再抽印')).game
}

// Independent proof using the referee, with no evaluation or pruning by the AI.
// Ordering speeds up witness discovery, never dropping an opposing reply.
function forcesSeal(game: Game, attacker: Seat, plies: number): boolean {
  if (game.result) return game.result.winner === attacker && game.result.reason === 'seals'
  if (!plies) return false
  const seal = game.seals[0]
  const moves = legalActions(game)
  if (moves.some((a) => a.type === 'move' && a.to === seal)) return game.turn === attacker
  if (plies === 1) return false
  const distance = (a: Action) => {
    assert.equal(a.type, 'move')
    return Math.abs((a.to % 8) - (seal % 8)) + Math.abs((a.to >> 3) - (seal >> 3))
  }
  moves.sort((a, b) => distance(a) - distance(b))
  const wins = (a: Action) => forcesSeal(after(game, a), attacker, plies - 1)
  return game.turn === attacker ? moves.some(wins) : moves.every(wins)
}

test('四印防守，放棄 F1 吃卒，只有 B4 傌進 B3 才能擋下黑馬五手奪印', () => {
  const game = puzzle(
    0,
    { 5: 'rook', 7: 'pawn', 25: 'horse', 26: 'pawn', 31: 'guard' },
    { 3: 'horse', 6: 'pawn', 14: 'cannon', 21: 'guard', 23: 'cannon' },
  )
  game.used[0].push('diagonal')
  const escape = { type: 'move', from: 25, to: 17 }
  const safe = legalActions(game).filter((a) => !forcesSeal(after(game, a), 0, 5))
  assert.deepEqual(safe, [escape])
  assert.deepEqual(
    chooseAction(game, 'master', () => 0.5, { nodes: 9000 }),
    escape,
  )
})

test('四印競速，E3 傌進 D3 反遭黑方七手奪印，E4 兵進 D4 則可七手奪印', () => {
  const game = puzzle(
    16,
    { 20: 'horse', 23: 'rook', 28: 'pawn', 30: 'king' },
    { 3: 'pawn', 6: 'elephant', 12: 'rook', 15: 'horse' },
  )
  const advance = { type: 'move', from: 28, to: 27 }
  assert.ok(forcesSeal(after(game, { type: 'move', from: 20, to: 19 }), 0, 7))
  const wins = legalActions(game).filter((a) => forcesSeal(after(game, a), 1, 6))
  assert.deepEqual(wins, [advance])
  assert.deepEqual(
    chooseAction(game, 'master', () => 0.5, { nodes: 30000 }),
    advance,
  )
})
