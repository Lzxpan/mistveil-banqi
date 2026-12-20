import {
  WIDTH,
  canCapture,
  isPiece,
  skillTargets,
  targets,
  winScore,
  type Cell,
  type Game,
  type Match,
  type Piece,
  type Rank,
  type Seat,
} from './rules.ts'

export const WIN = 15_000
export const value: Record<Rank, number> = {
  king: 610,
  guard: 445,
  elephant: 320,
  rook: 255,
  horse: 185,
  cannon: 465,
  pawn: 110,
}

export const distance = (a: number, b: number) => Math.abs((a % WIDTH) - (b % WIDTH)) + Math.abs((a >> 3) - (b >> 3))

// A cannon can become a defender or lose its screen as the attacker moves.
// Rebuild occupancy before looking for a legal recapture.
function trade(board: Cell[], from: number, to: number, attacker: Piece, victim: Piece, diagonal: boolean) {
  const after = board.slice()
  after[from] = null
  after[to] = attacker
  let defended = false
  for (let i = 0; i < after.length; i++) {
    const p = after[i]
    if (!isPiece(p) || p.side !== victim.side) continue
    const adjacent =
      distance(i, to) === 1 ||
      (diagonal && Math.abs((i % WIDTH) - (to % WIDTH)) === 1 && Math.abs((i >> 3) - (to >> 3)) === 1)
    if (p.rank === 'cannon' ? targets(after, i).includes(to) : adjacent && canCapture(p, attacker)) {
      defended = true
      break
    }
  }
  return value[victim.rank] - (defended ? value[attacker.rank] * 0.94 : 0)
}

const seals = [0, 570, 1270, 2140, 3330]
// A covered second occupant is a potential target, never a known victim.
function cannonPressure(board: Cell[], at: number) {
  let pressure = 0
  for (const step of [-8, 8, -1, 1]) {
    let screen = false
    for (let i = at + step; i >= 0 && i < 32; i += step) {
      if (Math.abs(step) === 1 && i >> 3 !== at >> 3) break
      if (!board[i]) continue
      if (screen) {
        if (board[i] === 'hidden') pressure += 19
        break
      }
      screen = true
    }
  }
  return pressure
}

const central = Array.from({ length: 32 }, (_, i) => Math.min(i % 8, 7 - (i % 8)) + Math.min(i >> 3, 3 - (i >> 3)))

function reserve(g: Game, seat: Seat, hidden: number) {
  const used = g.used[seat]
  return (
    seals[g.scores[seat]!]! +
    (used.includes('diagonal') ? 0 : 220) +
    (!hidden || used.includes('swap') ? 0 : Math.min(340, hidden * 80)) +
    (hidden < 2 || used.includes('double') ? 0 : 25)
  )
}

// Value from the side to move. A covered piece is part of the material
// balance, never assigned to a square. Its full value was already counted
// before it appeared, so a flip cannot create fictitious material.
export function assess({ game: g, deck }: Match, ply: number, initiative = true): number {
  if (g.result) return g.result.winner == null ? 0 : (g.result.winner === g.turn ? 1 : -1) * (WIN - ply)
  const us = g.turn,
    them = (1 - us) as Seat,
    side = g.sides[us]
  const classic = g.variant === 'classic'
  const board = g.board
  const open = deck.length === 0
  const count = [0, 0]
  const pawns = [0, 0]
  const kings = [0, 0]
  let material = 0
  for (const p of deck) {
    const seat = p.side === side ? us : them
    count[seat]++
    material += (seat === us ? 1 : -1) * (value[p.rank] + 42)
    if (p.rank === 'pawn') pawns[seat]++
    if (p.rank === 'king') kings[seat]++
  }
  for (const p of board) {
    if (!isPiece(p)) continue
    const seat = p.side === side ? us : them
    count[seat]++
    if (p.rank === 'pawn') pawns[seat]++
    if (p.rank === 'king') kings[seat]++
  }
  const population = count[0]! + count[1]!
  const hiddenSeal = g.seals.some((at) => board[at] === 'hidden')
  const claim = [false, false]
  const attack = [0, 0]
  const race = [12, 12]
  let position = 0
  for (let from = 0; from < board.length; ++from) {
    const p = board[from]
    if (!isPiece(p)) continue
    const ours = p.side === side
    const seat = ours ? us : them,
      enemy = ours ? them : us
    const sign = ours ? 1 : -1
    const moves = targets(board, from)
    const freedom = moves.length
    let worth = value[p.rank] + 42
    if (p.rank === 'cannon') worth -= Math.max(0, 10 - population) * 41
    if (p.rank === 'king' && !pawns[enemy]) worth += 175
    if (p.rank === 'pawn' && kings[enemy]) worth += 34
    material += sign * worth
    let stance = freedom * (classic ? 9 : 12) + central[from]! * (classic ? 5 : 11)
    if (classic) {
      if (!open && p.rank === 'cannon') stance += cannonPressure(board, from)
      let chase = 0,
        danger = 0
      for (let i = 0; i < board.length; ++i) {
        const q = board[i]
        if (!isPiece(q)) continue
        const d = distance(from, i)
        if (p.side === q.side) {
          if (d === 1 && p.rank !== 'cannon') stance += 7
        } else if (open || d <= 3) {
          const hunts = canCapture(p, q),
            hunted = canCapture(q, p)
          if (hunts && !hunted) {
            chase = Math.max(chase, (open ? 11 : 4) - d)
            if (d <= 2) stance += 10
          }
          if (hunted && !hunts) danger = Math.max(danger, (open ? 6 : 4) - d)
        }
      }
      // In sparse endings, use all the hunters to take away escape squares.
      stance += chase * (population <= 7 ? 14 : 8) - danger * (5 - Math.min(freedom, 4)) * 5
    } else {
      const diag = !g.used[seat].includes('diagonal')
      if (diag) moves.push(...skillTargets(ours ? g : { ...g, turn: seat }, from, 'diagonal'))
      if (hiddenSeal && !g.used[seat].includes('swap')) claim[seat] = true
      for (const at of g.seals) {
        if (moves.includes(at)) claim[seat] = true
        const d = distance(from, at)
        const shortcut = diag && from % 8 !== at % 8 && from >> 3 !== at >> 3
        const steps = d === 0 ? 2 : d - (shortcut ? 1 : 0)
        race[seat] = Math.min(race[seat]!, steps)
        stance += Math.max(0, 4 - steps) * 16 + (steps === 1 ? 34 : 0)
      }
    }
    position += sign * stance
    if (initiative)
      for (const to of moves) {
        const victim = board[to]
        if (!isPiece(victim)) continue
        if (ours && count[enemy] === 1) return WIN - ply - 1
        if (value[victim.rank] > attack[seat]!)
          attack[seat] = Math.max(
            attack[seat]!,
            trade(board, from, to, p, victim, !classic && !g.used[enemy].includes('diagonal')),
          )
      }
  }

  if (!classic) {
    if (initiative && claim[us] && g.scores[us] === winScore(g) - 1) return WIN - ply - 1
    position += reserve(g, us, deck.length) - reserve(g, them, deck.length)
    // Reach and retained skills matter even if neither side can score yet.
    // A lost tempo in the final sprint can cost the game. Don't treat a
    // covered or occupied seal as a clear path to victory.
    const sprint = g.scores.includes(winScore(g) - 1) && g.seals.some((at) => board[at] === null)
    position += Math.max(-3, Math.min(3, race[them]! - race[us]!)) * (sprint ? 205 : 61)
    if (initiative)
      position += claim[us]
        ? 560 + g.scores[us] * 80
        : claim[them]
          ? g.scores[them] === winScore(g) - 1
            ? -1100
            : -375
          : 0
  }
  const score = position + (classic ? 1 : 0.82) * (material + attack[us]! * 0.93 - attack[them]! * 0.32)
  return Math.max(-WIN / 2, Math.min(WIN / 2, score))
}
