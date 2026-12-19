import {
  HEIGHT,
  WIDTH,
  applyAction,
  canCapture,
  glyph,
  isPiece,
  legalActions,
  targets,
  type Action,
  type Cell,
  type Game,
} from './rules.ts'

const N = HEIGHT * WIDTH
let normal: Int8Array | undefined

// Index = mover * N + opponent. At odd Manhattan distance only the mover
// can ever make a capture: every step switches both parity and turn. A lone
// cannon has no screen. Thus ONE table suffices for every rank combination.
function distances(blocked?: Set<number>): Int8Array {
  const steps = Array.from({ length: N }, (_, i) => {
    const board = Array<Cell>(N).fill(null)
    board[i] = { side: 'red', rank: 'pawn' }
    return targets(board, i)
  })
  const table = new Int8Array(N * N)
  const remaining = new Uint8Array(N * N)
  const queue: number[] = []
  for (let a = 0; a < N; a++) {
    remaining.fill(steps[a].length, a * N, (a + 1) * N)
    for (const b of steps[a]) {
      const key = a * N + b
      if (blocked?.has(key)) continue
      table[key] = 1
      queue.push(key)
    }
  }
  // Retrograde breadth-first: one losing reply proves the fastest win;
  // only after every reply wins do we know the longest forced loss.
  for (let i = 0; i < queue.length; i++) {
    const child = queue[i]
    const b = Math.floor(child / N)
    for (const a of steps[child % N]) {
      const key = a * N + b
      if (a === b || table[key] || blocked?.has(key)) continue
      const d = table[child]
      if (d > 0 && --remaining[key]) continue
      table[key] = d > 0 ? -d - 1 : 1 - d
      queue.push(key)
    }
  }
  return table
}

/** Signed plies to capture for the mover. Zero denotes a draw under perfect play. */
export function duelValue(game: Game): number | undefined {
  if (game.variant !== 'classic' || game.result || !game.sides[game.turn]) return
  let a = -1,
    b = -1
  for (let i = 0; i < N; i++) {
    const p = game.board[i]
    if (p === null) continue
    if (!isPiece(p)) return
    if (p.side === game.sides[game.turn]) {
      if (a !== -1) return
      a = i
    } else {
      if (b !== -1) return
      b = i
    }
  }
  const us = game.board[a],
    them = game.board[b]
  if (!isPiece(us) || !isPiece(them)) return
  const key = a * N + b
  normal ??= distances()
  const d = normal[key]
  if (Math.abs(d) + game.quiet > 60 || !(d > 0 ? canCapture(us, them) : canCapture(them, us))) return 0

  // Winning paths strictly decrease in distance. Only already twice-visited
  // positions can interrupt the chase. The root itself never needs revisiting.
  let blocked: Set<number> | undefined
  for (const position in game.repetitions) {
    if (game.repetitions[position] < 2) continue
    const x = position.indexOf(glyph(us)) - 1,
      y = position.indexOf(glyph(them)) - 1
    if (x < 0 || y < 0) continue
    const index = position[0] === String(game.turn) ? x * N + y : y * N + x
    if (index !== key) (blocked ??= new Set()).add(index)
  }
  if (!blocked) return d
  const adjusted = distances(blocked)[key]
  return Math.abs(adjusted) + game.quiet <= 60 ? adjusted : 0
}

/** Prefer faster wins or longer resistance. Use real draw adjudication on each exit. */
export function solveDuel(game: Game): Action | undefined {
  if (duelValue(game) === undefined) return
  let best = -Infinity,
    choice: Action | undefined
  for (const action of legalActions(game)) {
    const child = applyAction({ game, deck: [] }, action).game
    if (child.result?.winner === game.turn) return action
    const value = child.result ? 0 : duelValue(child)
    if (value === undefined) return
    const score = value > 0 ? value - 100 : value < 0 ? value + 100 : child.result ? 1 : 0
    if (score > best) {
      best = score
      choice = action
    }
  }
  return choice
}
