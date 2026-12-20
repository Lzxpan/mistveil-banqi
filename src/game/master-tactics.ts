import { isPiece, skillTargets, targets, winScore, type Action, type Game, type Match, type Seat } from './rules.ts'
import { value } from './master-eval.ts'
import { moveOutcomes } from './search.ts'

type Move = Extract<Action, { type: 'move' }>

// Recompute all legal attackers after every exchange. Vacating a square may
// either supply or remove a cannon screen, and a diagonal is single use.
function attackers(g: Game, at: number) {
  const list: Move[] = []
  const diagonal = g.variant !== 'classic' && !g.used[g.turn].includes('diagonal')
  for (let from = 0; from < g.board.length; ++from) {
    const p = g.board[from]
    if (!isPiece(p) || p.side !== g.sides[g.turn]) continue
    if (targets(g.board, from).includes(at)) list.push({ type: 'move', from, to: at })
    else if (diagonal && skillTargets(g, from, 'diagonal').includes(at))
      list.push({ type: 'move', from, to: at, skill: 'diagonal' })
  }
  return list
}

export function canFinish(g: Game, turn: Seat) {
  if (g.variant === 'classic' || g.result || g.scores[turn] !== winScore(g) - 1) return false
  const diag = !g.used[turn].includes('diagonal')
  const swap = !g.used[turn].includes('swap') && g.seals.some((at) => g.board[at] === 'hidden')
  const view = turn === g.turn ? g : { ...g, turn }
  for (let i = 0; i < g.board.length; i++) {
    const p = g.board[i]
    if (!isPiece(p) || p.side !== g.sides[turn]) continue
    if (
      swap ||
      targets(g.board, i).some((to) => g.seals.includes(to)) ||
      (diag && skillTargets(view, i, 'diagonal').some((to) => g.seals.includes(to)))
    )
      return true
  }
  return false
}

// An offered piece is only bait if taking it unlocks a concrete punishment.
// No credit for hoping the opponent will roll a particular new seal.
// The exchange is optional at each step; a side can always decline it.
function exchange(m: Match, at: number, depth: number): number {
  const g = m.game
  if (g.result || !depth) return 0
  const target = g.board[at]
  if (!isPiece(target)) return 0
  let best = 0
  for (const a of attackers(g, at)) {
    const next = moveOutcomes(m, a)[0]
    if (next.game.result?.winner === g.turn) return 2000
    if (next.game.result || canFinish(next.game, next.game.turn)) continue
    best = Math.max(best, value[target.rank] - exchange(next, at, depth - 1))
  }
  return best
}

export function bait(after: Match, offer: Move): number {
  const g = after.game
  const piece = g.board[offer.to]
  if (!isPiece(piece) || g.result || g.seals.includes(offer.to)) return 0
  let reward = 0
  for (const take of attackers(g, offer.to)) {
    const caught = moveOutcomes(after, take)[0]
    if (caught.game.result) continue
    if (canFinish(caught.game, caught.game.turn)) return 48
    const net = exchange(caught, offer.to, 3) - value[piece.rank]
    if (net > 0) reward = Math.max(reward, Math.min(38, net * 0.12))
  }
  return reward
}
