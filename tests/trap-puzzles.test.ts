import assert from 'node:assert/strict'
import test from 'node:test'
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

// Fully revealed, constructed positions. Independently verify the tactics with
// the referee, including blocking, repetition and draw outcomes at every ply.
function puzzle(red: Record<number, Rank>, black: Record<number, Rank>) {
  const { game } = createMatch(1, () => 0, 'classic')
  game.sides = ['black', 'red']
  game.board.fill(null)
  for (const side of ['red', 'black'] as const) {
    for (const [at, rank] of Object.entries(side === 'red' ? red : black)) game.board[Number(at)] = { side, rank }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

const move = (from: number, to: number): Action => ({ type: 'move', from, to })
const play = (game: Game, action: Action) => applyAction({ game, deck: [] }, action).game
const choose = (game: Game) => chooseAction(game, 'master', () => 0.22, { nodes: 24_000 })

function forcesWin(game: Game, seat: Seat, plies: number): boolean {
  if (game.result) return game.result.winner === seat
  if (!plies) return false
  const captures = (a: Action) => Number(a.type === 'move' && !!game.board[a.to])
  const actions = legalActions(game).sort((a, b) => captures(b) - captures(a))
  const wins = (a: Action) => forcesWin(play(game, a), seat, plies - 1)
  return game.turn === seat ? actions.some(wins) : actions.every(wins)
}

test('經典宗師以 D4 兵進 C4 誘卒，對方拒吃也能在七手內取勝', () => {
  const game = puzzle({ 9: 'king', 11: 'pawn', 18: 'rook', 27: 'pawn' }, { 16: 'cannon', 25: 'pawn' })
  const wins = legalActions(game).filter((a) => forcesWin(play(game, a), 1, 6))
  assert.deepEqual(wins, [move(27, 26)])
  const first = choose(game)
  assert.deepEqual(first, wins[0])
  const offered = play(game, first)
  assert.equal(legalActions(offered).length, 6)
  const taken = play(offered, move(25, 26))
  const reply = choose(taken)
  assert.deepEqual(reply, move(18, 26))
  assert.ok(forcesWin(play(taken, reply), 1, 4))
})

test('經典宗師拒吃誘炮，僅 C1 炮退至 D1 能避開八手內的必敗線', () => {
  const game = puzzle({ 2: 'cannon', 16: 'pawn' }, { 10: 'elephant', 17: 'rook', 18: 'cannon' })
  const bait = play(game, move(2, 18))
  assert.ok(forcesWin(bait, 0, 7))
  assert.ok(!forcesWin(bait, 0, 5))
  const safe = legalActions(game).filter((a) => !forcesWin(play(game, a), 0, 7))
  assert.deepEqual(safe, [move(2, 3)])
  assert.deepEqual(choose(game), safe[0])
})

test('經典宗師以帥為餌，D1 進 C1 是唯一能在九手內取勝的首著', () => {
  const game = puzzle({ 3: 'king', 16: 'elephant', 19: 'guard' }, { 0: 'elephant', 10: 'pawn' })
  const wins = legalActions(game).filter((a) => forcesWin(play(game, a), 1, 8))
  assert.deepEqual(wins, [move(3, 2)])
  const first = choose(game)
  assert.deepEqual(first, wins[0])
  const taken = play(play(game, first), move(10, 2))
  assert.equal(taken.history.at(-1)?.captured?.rank, 'king')
  assert.ok(!forcesWin(taken, 1, 5))
  assert.ok(forcesWin(play(taken, choose(taken)), 1, 6))
})

test('經典宗師兩兵對將卒，拒吃 A3 將並選對攻入 B2 的兵，轉為九手內必勝', () => {
  const game = puzzle({ 10: 'pawn', 17: 'pawn' }, { 1: 'pawn', 9: 'pawn', 16: 'king' })
  const greedy = play(game, move(17, 16))
  assert.equal(greedy.history.at(-1)?.captured?.rank, 'king')
  assert.ok(forcesWin(greedy, 0, 9))
  const wins = legalActions(game).filter((a) => forcesWin(play(game, a), 1, 8))
  assert.deepEqual(wins, [move(17, 9)])
  assert.deepEqual(
    chooseAction(game, 'master', () => 0.22, { nodes: 5_000 }),
    wins[0],
  )
})

test('經典宗師不貪吃 A1 車，先用 B2 仕取 C2 卒才能在十一手內取勝', () => {
  const game = puzzle({ 1: 'elephant', 9: 'guard' }, { 0: 'rook', 8: 'guard', 10: 'pawn' })
  assert.ok(forcesWin(play(game, move(1, 0)), 0, 3))
  const wins = legalActions(game).filter((a) => forcesWin(play(game, a), 1, 10))
  assert.deepEqual(wins, [move(9, 10)])
  assert.ok(!forcesWin(play(game, wins[0]), 1, 8))
  assert.deepEqual(choose(game), wins[0])
})

test('經典宗師識破隔士打卒的陷阱，先吃 C2 車而非 B1 士才能在十一手內取勝', () => {
  const game = puzzle({ 2: 'cannon', 9: 'guard', 17: 'rook' }, { 0: 'pawn', 1: 'guard', 10: 'rook' })
  assert.ok(forcesWin(play(game, move(2, 0)), 0, 9))
  const wins = legalActions(game).filter((a) => forcesWin(play(game, a), 1, 10))
  assert.deepEqual(wins, [move(9, 10)])
  assert.ok(!forcesWin(play(game, wins[0]), 1, 8))
  assert.deepEqual(
    chooseAction(game, 'master', () => 0.22, { nodes: 48_000 }),
    wins[0],
  )
})
