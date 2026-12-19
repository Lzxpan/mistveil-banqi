import type { Difficulty } from './ai.ts'
import { duelValue } from './duel.ts'
import { WIDTH, isPiece, legalActions, positionKey, winScore, type Game, type Rank } from './rules.ts'

// Position-only estimate, shared by the UI and the Worker. Keep the playing
// search, its difficulty, the private deck and random draws out of this check.
const MATERIAL: Record<Rank, number> = {
  king: 6, guard: 5, elephant: 4, rook: 3, horse: 2, cannon: 4, pawn: 1,
}

function stalled(game: Game, minimum: number): boolean {
  if (game.result || game.quiet < 8 || game.quiet >= 60 || !game.sides[0] || !game.sides[1]) return false
  if (game.quiet < minimum && game.repetitions?.[positionKey(game)] !== 2) return false
  if (game.board.includes('hidden')) return false

  const seals = game.variant !== 'classic'
  if (seals) {
    if (game.scores[0] !== game.scores[1] || game.scores[0] >= winScore(game) - 1) return false
    if (game.used[0].includes('diagonal') !== game.used[1].includes('diagonal')) return false
    // A non-capturing claim does not reset the regular 60-ply counter.
    if (game.history.slice(-8).some(move => move.claimed != null)) return false
  }

  const pieces = game.board.filter(isPiece)
  if (!pieces.length || pieces.length > 8) return false
  const [a, b] = game.sides.map(side => pieces.filter(p => p.side === side).map(p => p.rank))
  if (a.length !== b.length) return false
  if (a.length <= 2) {
    // A single rank advantage often decides a sparse chase.
    if (a.sort().join() !== b.sort().join()) return false
  } else {
    const total = (ranks: Rank[]) => ranks.reduce((sum, rank) => sum + MATERIAL[rank], 0)
    const left = total(a), right = total(b)
    if (Math.abs(left - right) > Math.min(left, right) * 0.1) return false
  }

  const mobility = []
  for (const turn of [0, 1] as const) {
    const actions = legalActions({ ...game, turn })
    // Inspect both sides, including cannon screens and any unused diagonal.
    if (actions.length < 2 || actions.some(move =>
      move.type !== 'move' || isPiece(game.board[move.to]) || game.seals.includes(move.to))) return false
    mobility.push(actions.length)
  }
  if (Math.abs(mobility[0] - mobility[1]) > a.length + 1) return false

  for (const seal of game.seals) {
    const nearest = game.sides.map(side => {
      let distance = Infinity
      game.board.forEach((p, i) => {
        if (isPiece(p) && p.side === side) {
          distance = Math.min(distance, Math.abs(i % WIDTH - seal % WIDTH) +
            Math.abs(Math.floor(i / WIDTH) - Math.floor(seal / WIDTH)))
        }
      })
      return distance
    })
    if (Math.abs(nearest[0] - nearest[1]) > 2) return false
  }
  return true
}

// Equal material does not imply a draw. With two pieces and no fog,
// the side that can force a capture may be the side NOT on move.
function wonByComputer(game: Game, level?: Difficulty) {
  if (level !== 'master' && level !== 'hard') return false
  const d = duelValue(game)
  return d !== undefined && (game.turn === 1 ? d > 0 : d < 0)
}

export function acceptsDraw(game: Game, level?: Difficulty): boolean {
  return game.turn === 0 && stalled(game, 12) && !wonByComputer(game, level)
}

export function shouldOfferDraw(game: Game, level?: Difficulty): boolean {
  return game.turn === 1 && stalled(game, 24) && !wonByComputer(game, level)
}
