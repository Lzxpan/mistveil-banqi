import {
  COUNTS, RANKS, applyAction, isLegacy, isPiece, sealCandidates,
  type Action, type Game, type Match, type Piece,
} from './rules.ts'

// Reconstruct the multiset solely from public information, never the host's deck.
export function unseen(game: Game): Piece[] {
  if (!game.board.includes('hidden')) return []
  const known = game.board.filter(isPiece)
  for (const { captured } of game.history) if (captured) known.push(captured)
  const bag: Piece[] = []
  for (const side of ['red', 'black'] as const) {
    for (const rank of RANKS) {
      const count = COUNTS[rank] - known.filter(p => p.side === side && p.rank === rank).length
      for (let i = 0; i < count; i++) bag.push({ side, rank })
    }
  }
  return bag
}

// At the root and when proving a loss use every possible next seal. Deeper
// heuristic searches may use evenly spaced samples. No real draw or game RNG
// is consulted. Seal relocation affects neither the move nor its result.
export function moveOutcomes(match: Match, move: Extract<Action, { type: 'move' }>, limit = Infinity): Match[] {
  const child = applyAction(match, move, () => 0)
  if (child.game.result || !match.game.seals.includes(move.to) || isLegacy(match.game)) return [child]
  const squares = sealCandidates(child.game.board, move.to)
  const count = Math.min(squares.length, limit)
  return Array.from({ length: count }, (_, i) => {
    const at = squares[Math.floor((i + 0.5) * squares.length / count)]!
    return { game: { ...child.game, seals: [at] }, deck: child.deck }
  })
}
