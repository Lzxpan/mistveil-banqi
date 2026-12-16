import {
  WIDTH,
  winScore,
  isLegacy,
  applyAction,
  canCapture,
  isPiece,
  nextSeal,
  positionKey,
  skillTargets,
  targets,
  type Action,
  type Game,
  type Match,
  type Piece,
  type Rank,
  type Seat,
} from './rules.ts'
import { moveOutcomes } from './search.ts'

type Move = Extract<Action, { type: 'move' }>
type Flip = Extract<Action, { type: 'flip' }>
const WIN = 100_000
const VALUE: Record<Rank, number> = {
  king: 570,
  guard: 415,
  elephant: 310,
  rook: 240,
  horse: 165,
  cannon: 365,
  pawn: 100,
}
const SEALS = [0, 1050, 2450, 4100, 6050]
const dist = (a: number, b: number) =>
  Math.abs((a % WIDTH) - (b % WIDTH)) + Math.abs(Math.floor(a / WIDTH) - Math.floor(b / WIDTH))

// A reveal adjacent to an enemy can give away a capture. In particular, avoid
// exposing a piece across a cannon's screen. Do not prune the live seals.
function reveals(game: Game, rng: () => number): Flip[] {
  const own = game.sides[game.turn]
  const classic = game.variant === 'classic'
  const scored: { at: number; score: number }[] = []
  game.board.forEach((c, at) => {
    if (c !== 'hidden') return
    let score = rng()
    game.seals.forEach((s, i) => {
      score += s === at ? 100 : dist(at, s) === 1 ? 8 : 0
      if (isLegacy(game) && dist(at, nextSeal(i, s)) === 1) score += 4
    })
    game.board.forEach((p, from) => {
      if (!isPiece(p)) return
      const ours = p.side === own
      const d = dist(from, at)
      if (d === 1) score += ours ? 3 : -10
      if (
        d === 2 &&
        p.rank === 'cannon' &&
        (from % WIDTH === at % WIDTH || Math.floor(from / WIDTH) === Math.floor(at / WIDTH)) &&
        game.board[(from + at) / 2]
      )
        score += ours ? 5 : -12
    })
    scored.push({ at, score })
  })
  scored.sort((a, b) => b.score - a.score)
  const choices: Flip[] = scored.slice(0, 8).map(({ at }) => ({ type: 'flip', at }))
  if (!classic && !game.used[game.turn].includes('double')) {
    for (let i = 1; i < Math.min(4, scored.length); ++i) {
      const a = scored[0]!.at,
        b = scored[i]!.at
      choices.push({ type: 'flip', at: Math.min(a, b), second: Math.max(a, b) })
    }
  }
  return choices
}

// Common stratified draws for each candidate, always without replacement.
// The remaining bag is a multiset computed from visible pieces and captures.
function draws(bag: Piece[], rng: () => number): Piece[][] {
  const count = Math.min(16, bag.length)
  const offset = rng()
  return Array.from({ length: count }, (_, i) => {
    const deck = bag.slice()
    const first = deck.splice(Math.floor(((offset + i) * bag.length) / count), 1)[0]!
    if (deck.length) deck.push(deck.splice(Math.floor(rng() * deck.length), 1)[0]!)
    deck.push(first)
    return deck
  })
}

function moves(game: Game, root = false): Move[] {
  const pieces: { move: Move; priority: number }[] = []
  const add = (move: Move) => {
    const target = game.board[move.to]
    const gain = isPiece(target) ? VALUE[target.rank] : 0
    const seal = game.seals.includes(move.to)
    const priority = gain + (seal ? 1000 : 0) - (move.skill === 'swap' ? 90 : move.skill ? 45 : 0)
    pieces.push({ move, priority })
  }
  const side = game.sides[game.turn]
  const seals = game.variant !== 'classic'
  const swap = seals && !game.used[game.turn].includes('swap')
  const diagonal = seals && !game.used[game.turn].includes('diagonal')
  game.board.forEach((p, from) => {
    if (!isPiece(p) || p.side !== side) return
    for (const to of targets(game.board, from)) add({ type: 'move', from, to })
    if (diagonal)
      for (const to of skillTargets(game, from, 'diagonal')) add({ type: 'move', from, to, skill: 'diagonal' })
    if (swap) {
      const squares = root ? skillTargets(game, from, 'swap') : game.seals.filter((at) => game.board[at] === 'hidden')
      for (const to of squares) {
        if (!root || game.scores[1 - game.turn] === winScore(game) - 1 || game.seals.some((s) => dist(to, s) <= 1)) {
          add({ type: 'move', from, to, skill: 'swap' })
        }
      }
    }
  })
  return pieces.sort((a, b) => b.priority - a.priority).map((x) => x.move)
}

// A reveal never changes occupancy. Against an existing winning move only
// swapping to a hidden seal can be prevented by flipping. Check *all* legal
// reveal outcomes for that defense, even when a rare piece isn't sampled.
function canClaim(g: Game) {
  if (g.result) return false
  const side = g.sides[g.turn]
  const swap = !g.used[g.turn].includes('swap') && g.seals.some((s) => g.board[s] === 'hidden')
  const diagonal = !g.used[g.turn].includes('diagonal')
  return g.board.some(
    (p, i) =>
      isPiece(p) &&
      p.side === side &&
      (swap ||
        targets(g.board, i).some((to) => g.seals.includes(to)) ||
        (diagonal && skillTargets(g, i, 'diagonal').some((to) => g.seals.includes(to)))),
  )
}

function guaranteedFlip(g: Game, bag: Piece[], a: Flip) {
  // Called only with a live threat. If swap is spent, all existing threats
  // are visible moves, which no reveal can stop.
  if (g.used[g.turn].includes('swap')) return false
  if (g.seals.some((s) => g.board[s] === 'hidden' && s !== a.at && s !== a.second)) return false
  const board = g.board.slice()
  const after = { ...g, board }
  for (let i = 0; i < bag.length; i++) {
    board[a.at] = bag[i]!
    if (a.second == null) {
      if (canClaim(after)) return false
    } else {
      for (let j = 0; j < bag.length; j++) {
        if (i === j) continue
        board[a.second] = bag[j]!
        if (canClaim(after)) return false
      }
    }
  }
  return true
}

function evaluate({ game, deck }: Match, initiative = true): number {
  const me = game.turn,
    enemy = me === 0 ? 1 : 0
  const own = game.sides[me]
  const classic = game.variant === 'classic'
  const canTrade = game.seals.some((s) => game.board[s] === 'hidden')
  const reserve = (s: 0 | 1) =>
    SEALS[game.scores[s]]! +
    (game.used[s].includes('diagonal') ? 0 : 240) +
    (game.used[s].includes('double') || deck.length < 2 ? 0 : 25) +
    (game.used[s].includes('swap') || !deck.length ? 0 : canTrade ? 725 : 285)
  let score = classic ? 0 : reserve(me) - reserve(enemy)
  // With the fog gone, reward closing escape lanes as well as chasing.
  // A lone cannon without a screen cannot finish a game by itself.
  const late = classic && !deck.length
  const active = late ? game.board.filter(isPiece) : []
  let immediate = 0
  let counter = 0
  for (const p of deck) score += (p.side === own ? 1 : -1) * VALUE[p.rank] * (classic ? 1 : 0.16)
  for (let from = 0; from < game.board.length; ++from) {
    const p = game.board[from]
    if (!isPiece(p)) continue
    const ours = p.side === own
    const seat = ours ? me : enemy
    const destinations = targets(game.board, from)
    let value = VALUE[p.rank] * (classic ? 1 : 0.45) + destinations.length * 4
    if (classic) {
      // Connected pieces can defend a recapture. Closing the distance with
      // several superior pieces restricts an otherwise elusive lone pawn.
      if (p.rank !== 'cannon') {
        const x = from % WIDTH
        for (const i of [from - WIDTH, from + WIDTH, x > 0 ? from - 1 : -1, x + 1 < WIDTH ? from + 1 : -1]) {
          const q = game.board[i]
          if (isPiece(q) && q.side === p.side) value += 7
        }
      }
      if (late && p.rank === 'cannon' && active.length <= 2) value = 10
      if (late && p.rank !== 'cannon') {
        let pursuit = 0
        let danger = 0
        for (let i = 0; i < game.board.length; ++i) {
          const q = game.board[i]
          if (isPiece(q) && canCapture(p, q) && !canCapture(q, p)) {
            pursuit = Math.max(pursuit, (11 - dist(from, i)) * 12)
          } else if (isPiece(q) && canCapture(q, p) && !canCapture(p, q)) {
            danger = Math.max(danger, 6 - dist(from, i))
          }
        }
        value += pursuit
        if (danger) value += (destinations.length - 4) * danger * 3
        if (pursuit) value += destinations.length * 3
      }
    } else {
      for (let i = 0; i < game.seals.length; i++) {
        const s = game.seals[i]!
        const near = dist(from, s)
        value += Math.max(0, 4 - near) * 15 + (near === 1 ? 85 : 0)
        if (isLegacy(game) && dist(from, nextSeal(i, s)) === 1) value += 36
      }
      if (!game.used[seat].includes('diagonal'))
        destinations.push(...skillTargets(ours ? game : { ...game, turn: enemy }, from, 'diagonal'))
      if ((canTrade && !game.used[seat].includes('swap')) || destinations.some((to) => game.seals.includes(to))) {
        if (ours && initiative && game.scores[me] === winScore(game) - 1) return WIN
        if (ours) immediate = Math.max(immediate, 850)
        else counter = Math.max(counter, game.scores[enemy] === winScore(game) - 1 ? 1200 : 500)
      }
    }
    for (const to of destinations) {
      const victim = game.board[to]
      if (!isPiece(victim)) continue
      let gain = VALUE[victim.rank] * (classic ? 0.92 : 0.51)
      if (classic) {
        // Check the board *after* the capture: moving the screen can both
        // uncover and disable a distant cannon's recapture.
        const after = game.board.slice()
        after[from] = null
        after[to] = p
        if (after.some((q, i) => isPiece(q) && q.side === victim.side && targets(after, i).includes(to))) {
          gain -= VALUE[p.rank] * 0.82
        }
      }
      if (ours) immediate = Math.max(immediate, gain)
      else counter = Math.max(counter, gain * 0.42)
    }
    score += ours ? value : -value
  }
  return score + (initiative ? immediate - counter : 0)
}

// A fixed node limit replaces the wall clock for deterministic strength tests.
export function chooseHard(game: Game, deck: Piece[], rng: () => number, nodes?: number): Action {
  const classic = game.variant === 'classic'
  const critical = !classic && game.scores.includes(winScore(game) - 1)
  const deadline = nodes == null ? performance.now() + (critical || !deck.length ? 4300 : 1350) : 0
  if (!game.sides[game.turn]) {
    // Start beside the live seal. Only a legacy board has predictable routes.
    const squares = classic ? [10, 11, 12, 13, 18, 19, 20, 21] : isLegacy(game) ? [10, 21]
      : game.board.flatMap((_, i) => dist(i, game.seals[0]!) === 1 ? [i] : [])
    const starts = squares.filter((at) => game.board[at] === 'hidden')
    if (!starts.length) throw new Error('沒有合法著法')
    return { type: 'flip', at: starts[Math.floor(rng() * starts.length)]! }
  }
  const samples = draws(deck, rng)
  const root = { game: { ...game, history: [] }, deck }
  let alternatives: { action: Action; outcomes: Match[]; bonus: number }[] = []
  const last = game.history.at(-2)?.action
  for (const action of moves(game, true)) {
    const outcomes = moveOutcomes(root, action)
    const child = outcomes[0]!
    if (child.game.result?.winner === game.turn) return action
    const undo = last?.type === 'move' && last.from === action.to && last.to === action.from
    const repeat = game.repetitions?.[positionKey(child.game)]
    // Winning the tempo now matters more than a hypothetical swap later.
    const tempo = game.seals.includes(action.to) ? 185 : action.skill === 'swap' ? -160 : 0
    alternatives.push({ action, outcomes, bonus: tempo - (undo ? 20 : 0) - (repeat ? 34 : 0) })
  }
  for (const action of reveals(game, rng)) {
    const outcomes = samples.map((deck) => applyAction({ game: root.game, deck }, action))
    alternatives.push({ action, outcomes, bonus: Math.min(game.quiet, 9) * 8 + (classic ? 4 : 0) })
  }
  if (!alternatives.length) throw new Error('沒有合法著法')
  const enemy = { ...game, turn: (1 - game.turn) as Seat }
  if (!classic && game.scores[enemy.turn] === winScore(game) - 1 && canClaim(enemy)) {
    const defenses = alternatives.filter(({ action, outcomes }) =>
      action.type === 'move' ? outcomes.every(({ game }) => !canClaim(game)) : guaranteedFlip(enemy, deck, action),
    )
    if (defenses.length) alternatives = defenses
  }
  if (alternatives.length === 1) return alternatives[0]!.action
  const timeout = Symbol()
  let count = 0
  const cache = new Map<string, number>()
  function search(match: Match, depth: number, alpha: number, beta: number, reply = false): number {
    ++count
    if (nodes == null ? count % 64 === 0 && performance.now() >= deadline : count > nodes) throw timeout
    const { game: g, deck: bag } = match
    if (g.result) return g.result.winner == null ? 0 : g.result.winner === g.turn ? WIN + depth : -WIN - depth
    if (!depth) return evaluate(match)
    const key =
      !reply && depth >= 2 && !g.quiet
        ? [
            depth,
            positionKey(g),
            ...g.scores,
            ...g.seals,
            ...g.used.map((u) => u.join(',')),
            ...bag.map((p) => p.side + p.rank),
          ].join('/')
        : ''
    if (key && cache.has(key)) return cache.get(key)!
    let best = bag.length ? evaluate(match, false) : -Infinity
    // The opponent can open a fresh front or deny a swap. Model a reply as
    // a chance node over unseen pieces, never as a known next piece.
    if (reply && bag.length && depth >= 2) {
      const options = reveals(g, () => 0.5)
      const candidates = options.filter((a, i) => i === 0 || (a.second != null && g.seals.includes(a.second)))
      const scenarios = draws(bag, () => 0.5)
      best = -Infinity
      for (const action of candidates) {
        let value = 0
        for (const sample of scenarios) {
          value -= search(applyAction({ game: g, deck: sample }, action), 0, -Infinity, Infinity)
        }
        best = Math.max(best, value / scenarios.length)
      }
    }
    const initial = alpha
    for (const move of moves(g)) {
      alpha = Math.max(alpha, best)
      if (alpha >= beta) break
      const children = moveOutcomes(match, move, 6)
      const value = children.length === 1
        ? -search(children[0]!, depth - 1, -beta, -alpha)
        : -children.reduce((sum, child) => sum + search(child, depth - 1, -Infinity, Infinity), 0) / children.length
      best = Math.max(best, value)
    }
    if (key && best > initial && best < beta && cache.size < 16000) cache.set(key, best)
    return best
  }

  let choice: Action = alternatives[0]!.action
  for (let depth = 0; depth <= 12; ++depth) {
    let best = -Infinity
    let next = choice
    try {
      const ordering = new Map<Action, number>()
      for (const { action, outcomes, bonus } of alternatives) {
        let total = 0
        for (const child of outcomes) {
          total -= search(child, depth, -Infinity, outcomes.length === 1 ? bonus - best : Infinity, true)
        }
        const score = total / outcomes.length + bonus
        ordering.set(action, score)
        if (score > best) {
          best = score
          next = action
        }
      }
      alternatives.sort((a, b) => ordering.get(b.action)! - ordering.get(a.action)!)
      if (depth === 0) {
        // Reserve further depth for the best reveals and every tactical move.
        let singles = 0,
          doubles = 0
        alternatives = alternatives.filter(
          ({ action }) => action.type === 'move' || (action.second == null ? ++singles <= 3 : ++doubles <= 2),
        )
      }
    } catch (e) {
      if (e !== timeout) throw e
      break
    }
    choice = next
    if (best >= WIN) break
  }
  return choice
}
