import {
  HEIGHT, WIDTH, winScore, applyAction, canCapture, isPiece, legalActions,
  positionKey, skillTargets, targets,
  type Action, type Game, type Match, type Piece, type Rank, type Seat,
} from './rules.ts'

import { moveOutcomes, unseen } from './search.ts'
import { chooseHard } from './hard.ts'
import { chooseMaster } from './master.ts'
import { solveDuel } from './duel.ts'

export type Difficulty = 'easy' | 'normal' | 'hard' | 'master'
type Move = Extract<Action, { type: 'move' }>

const VALUE: Record<Rank, number> = {
  king: 430, guard: 330, elephant: 255, rook: 205, horse: 165, cannon: 285, pawn: 100,
}
const WIN = 100_000
const SEAL_VALUE = [0, 420, 1060, 1850, 2800]
const distance = (a: number, b: number) =>
  Math.abs(a % WIDTH - b % WIDTH) + Math.abs(Math.floor(a / WIDTH) - Math.floor(b / WIDTH))
const nearestSeal = (game: Game, at: number) =>
  game.seals.length ? Math.min(...game.seals.map(s => distance(s, at))) : 0

// Spread samples across the whole bag. A second draw is always without replacement.
// Every flip candidate is judged against the same set of possible outcomes.
function sampleDecks(bag: Piece[], limit: number, rng: () => number): Piece[][] {
  const count = Math.min(limit, bag.length)
  const offset = rng()
  return Array.from({ length: count }, (_, i) => {
    const deck = bag.slice()
    const first = deck.splice(Math.floor((i + offset) * bag.length / count), 1)[0]!
    if (deck.length) deck.push(deck.splice(Math.floor(rng() * deck.length), 1)[0]!)
    deck.push(first)
    return deck
  })
}

function flipOptions(game: Game, rng: () => number): Action[] {
  const choices: { at: number, value: number }[] = []
  const enemy: Seat = game.turn === 0 ? 1 : 0
  const classic = game.variant === 'classic'
  const canDeny = !classic && !game.used[enemy].includes('swap')
  game.board.forEach((cell, at) => {
    if (cell !== 'hidden') return
    const nearest = nearestSeal(game, at)
    let value = (nearest === 0 && canDeny ? 25 : -nearest * 3) + rng() * 2
    game.board.forEach((piece, from) => {
      if (isPiece(piece) && distance(at, from) === 1) {
        value += piece.side === game.sides[game.turn] ? 1 : -6
      }
    })
    choices.push({ at, value })
  })
  choices.sort((a, b) => b.value - a.value)
  const options: Action[] = choices.slice(0, 4).map(({ at }) => ({ type: 'flip', at }))
  if (!classic && choices.length >= 2 && !game.used[game.turn].includes('double')) {
    const a = choices[0]!.at
    const b = choices[1]!.at
    options.push({ type: 'flip', at: Math.min(a, b), second: Math.max(a, b) })
  }
  return options
}

// Search ordinary moves, diagonal moves and swaps that take or approach a seal.
// Avoid expanding hundreds of interchangeable hidden-square pairs at each node.
function orderedMoves(game: Game, root: boolean): Move[] {
  const moves = legalActions(game, false).filter((a): a is Move => a.type === 'move')
  const swaps = game.used[game.turn].includes('swap') ? [] : game.seals.filter(s => game.board[s] === 'hidden')
  if (game.variant !== 'classic') game.board.forEach((piece, from) => {
    if (!isPiece(piece) || piece.side !== game.sides[game.turn]) return
    for (const to of skillTargets(game, from, 'diagonal')) moves.push({ type: 'move', from, to, skill: 'diagonal' })
    if (root) {
      for (const to of skillTargets(game, from, 'swap')) {
        if (game.seals.some(s => distance(to, s) <= 1)) moves.push({ type: 'move', from, to, skill: 'swap' })
      }
    } else {
      for (const to of swaps) moves.push({ type: 'move', from, to, skill: 'swap' })
    }
  })
  const ranked = moves.map(move => {
    const target = game.board[move.to]
    const seal = game.seals.includes(move.to)
    const near = nearestSeal(game, move.to)
    const gain = (seal ? 900 : 0) + (isPiece(target) ? VALUE[target.rank] : 0)
    const cost = move.skill === 'swap' ? 40 : move.skill ? 12 : 0
    return { move, gain, value: gain - cost - near * 4 }
  })
  ranked.sort((a, b) => b.value - a.value)
  // Never prune an immediate capture at the root, even if many swaps score.
  return ranked.filter((r, i) => root ? i < 28 || r.gain > 0 : i < 12).map(r => r.move)
}

// In an uncovered classic endgame, close the distance to weaker pieces.
// Threats from cannons require a screen, so only targets() evaluates those.
function pursuit(game: Game, piece: Piece, from: number) {
  if (piece.rank === 'cannon') return 0
  let bonus = 0
  for (let at = 0; at < game.board.length; at++) {
    const other = game.board[at]
    if (isPiece(other) && canCapture(piece, other) && !canCapture(other, piece)) {
      bonus = Math.max(bonus, (WIDTH + HEIGHT - 1 - distance(from, at)) * 4)
    }
  }
  return bonus
}

function evaluate({ game, deck }: Match, includeInitiative = true): number {
  const me = game.turn
  const enemy = me === 0 ? 1 : 0
  const side = game.sides[me]
  const reserve = (seat: Seat) =>
    SEAL_VALUE[game.scores[seat]]! + (game.used[seat].includes('diagonal') ? 0 : 48) +
    (!deck.length || game.used[seat].includes('swap') ? 0 : 110)
  const classic = game.variant === 'classic'
  let score = classic ? 0 : reserve(me) - reserve(enemy)
  let initiative = 0
  for (const piece of deck) score += (piece.side === side ? 1 : -1) * VALUE[piece.rank]
  const canSwap = !classic && !game.used[me].includes('swap') && game.seals.some(s => game.board[s] === 'hidden')
  for (let from = 0; from < game.board.length; from++) {
    const p = game.board[from]
    if (!isPiece(p)) continue
    const own = p.side === side
    const moves = targets(game.board, from)
    const position = classic ? (deck.length ? 0 : pursuit(game, p, from))
      : Math.max(0, 5 - nearestSeal(game, from)) * 6
    score += (own ? 1 : -1) * (VALUE[p.rank] + moves.length * 3 + position)
    if (!own || !includeInitiative) continue
    if (!classic) {
      moves.push(...skillTargets(game, from, 'diagonal'))
      const claim = canSwap || moves.some(to => game.seals.includes(to))
      if (claim && game.scores[me] === winScore(game) - 1) return WIN - 100
      if (claim) initiative = Math.max(initiative, 350)
    }
    for (const to of moves) {
      const victim = game.board[to]
      if (isPiece(victim)) initiative = Math.max(initiative, VALUE[victim.rank])
    }
  }
  return score + initiative * 0.8
}

export function chooseAction(game: Game, difficulty: Difficulty, rng = Math.random, limits?: { nodes: number }): Action {
  const random = <T>(items: T[]) => items[Math.floor(rng() * items.length)]!
  if (game.result) throw new Error('對局已結束')
  if ((difficulty === 'hard' || difficulty === 'master') && game.variant === 'classic') {
    const solved = solveDuel(game)
    if (solved) return solved
  }
  if (difficulty === 'master') return chooseMaster(game,rng,limits?.nodes)
  if (difficulty === 'hard') return chooseHard(game, unseen(game), rng, limits?.nodes)
  if (game.sides[game.turn] === null) return random(legalActions(game, false))

  const moves = orderedMoves(game, true)
  const flips = flipOptions(game, rng)
  const options = [...moves, ...flips]
  if (!options.length) throw new Error('沒有合法著法')
  if (options.length === 1) return options[0]!
  const deck = unseen(game)
  const candidates = moves.map(action => ({ action, outcomes: moveOutcomes({ game, deck }, action) }))
  const win = candidates.find(c => c.outcomes[0]!.game.result?.winner === game.turn)
  if (win) return win.action

  if (difficulty === 'easy') {
    const gains = moves.filter(a => game.seals.includes(a.to) || isPiece(game.board[a.to]))
    if (gains.length && rng() < 0.7) return random(gains)
    if (flips.length && rng() < 0.6) return random(flips)
    return random(options)
  }

  const samples = sampleDecks(deck, 6, rng)
  const last = game.history.at(-2)?.action
  const roots = options.map((action, i) => {
    const outcomes = action.type === 'flip'
      ? samples.map(deck => applyAction({ game, deck }, action))
      : candidates[i]!.outcomes
    let bonus = 0
    if (action.type === 'flip') {
      // Prefer opening a new front to indefinitely shuffling safe pieces.
      bonus = (action.second === undefined ? 9 : 30) + Math.min(game.quiet, 12) * 15
    } else {
      if (last?.type === 'move' && action.from === last.to && action.to === last.from) bonus -= 35
      if (game.repetitions?.[positionKey(outcomes[0]!.game)]) bonus -= 45
    }
    return { action, outcomes, bonus: bonus + rng() * 5 }
  })

  // Iterative deepening with alpha-beta pruning. Below the sampled root a player
  // can always elect to reveal a piece instead of making a losing forced move.
  // A benchmark can use a fixed node budget independent of machine load.
  const nodes = limits?.nodes
  const deadline = nodes == null ? performance.now() + 35 : 0
  const timeout = Symbol()
  let visited = 0
  function search(match: Match, depth: number, alpha: number, beta: number): number {
    visited++
    if (nodes == null ? visited % 64 === 0 && performance.now() >= deadline : visited > nodes) throw timeout
    const result = match.game.result
    if (result) {
      if (result.winner === null) return 0
      return (result.winner === match.game.turn ? 1 : -1) * (WIN + depth)
    }
    if (depth === 0) return evaluate(match)
    let best = match.deck.length ? evaluate(match, false) : -Infinity
    for (const move of orderedMoves(match.game, false)) {
      alpha = Math.max(alpha, best)
      if (alpha >= beta) break
      const children = moveOutcomes(match, move, 4)
      // Every random destination must contribute to the mean, so a chance
      // node needs a full search window for each outcome.
      const value = children.length === 1
        ? -search(children[0]!, depth - 1, -beta, -alpha)
        : -children.reduce((sum, child) => sum + search(child, depth - 1, -Infinity, Infinity), 0) / children.length
      best = Math.max(best, value)
    }
    return best
  }

  let choice = options[0]!
  for (let depth = 0; depth <= 2; depth++) {
    let best = -Infinity
    let next = choice
    try {
      for (const { action, outcomes, bonus } of roots) {
        let score = 0
        for (const child of outcomes) {
          score -= search(child, depth, -Infinity, Infinity) / outcomes.length
        }
        if (score + bonus > best) {
          best = score + bonus
          next = action
        }
      }
    } catch (err) {
      if (err !== timeout) throw err
      break
    }
    choice = next
    if (best >= WIN) break
  }
  return choice
}
