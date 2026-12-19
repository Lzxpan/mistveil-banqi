import {
  applyAction,
  isPiece,
  legalActions,
  positionKey,
  skillTargets,
  targets,
  winScore,
  winningSealThreats,
  type Action,
  type Game,
  type Match,
  type Piece,
  type Seat,
} from './rules.ts'
import { duelValue } from './duel.ts'
import { moveOutcomes, unseen } from './search.ts'
import { WIN, assess, distance, value } from './master-eval.ts'

type Move = Extract<Action, { type: 'move' }>
type Flip = Extract<Action, { type: 'flip' }>
type Branch = { child: Match; weight: number }
type Line = { action: Action; branches: Branch[]; bonus: number; score: number; risk: number }
const other = (turn: Seat): Seat => (turn === 0 ? 1 : 0)

// Collapse equivalent copies. An ordered pair has n*(n-1) equiprobable draws,
// not n*n. These are hypothetical bags, independent of the authority's RNG.
function draws(bag: Piece[], double: boolean) {
  const choices: { deck: Piece[]; weight: number }[] = []
  const distinct = (a: Piece[], i: number) => !i || a[i - 1].side !== a[i].side || a[i - 1].rank !== a[i].rank
  function copies(a: Piece[], i: number) {
    let n = 1
    while (i + n < a.length && !distinct(a, i + n)) ++n
    return n
  }
  for (let i = 0; i < bag.length; i++) {
    if (!distinct(bag, i)) continue
    const rest = bag.slice()
    const first = rest.splice(i, 1)[0]
    const weight = copies(bag, i) / bag.length
    if (!double) choices.push({ deck: [...rest, first], weight })
    else
      for (let j = 0; j < rest.length; j++) {
        if (!distinct(rest, j)) continue
        const deck = rest.slice()
        deck.push(deck.splice(j, 1)[0], first)
        choices.push({ deck, weight: (weight * copies(rest, j)) / rest.length })
      }
  }
  return choices
}

function open(game: Game, action: Flip, samples: ReturnType<typeof draws>): Branch[] {
  return samples.map(({ deck, weight }) => ({ child: applyAction({ game, deck }, action), weight }))
}

function staticScore(m: Match, ply: number) {
  if (!m.deck.length && m.game.variant === 'classic') {
    const d = duelValue(m.game)
    if (d !== undefined) return d ? Math.sign(d) * (WIN - ply - Math.abs(d)) : 0
  }
  return assess(m, ply)
}

// The first pass is independent of the deepening budget. Compare every move,
// every single reveal and a shortlist of double reveals with exact weights.
// Include both live seals for old dual-seal saves even if neither ranks well.
function candidates(root: Match, last: Action | undefined): Line[] {
  const { game: g, deck } = root
  const results: Line[] = []
  const singles: Line[] = []
  const samples = draws(deck, false)
  const add = (action: Action, branches: Branch[], bonus: number) => {
    let score = 0,
      risk = 0
    for (const { child, weight } of branches) {
      const v = staticScore(child, 1)
      score -= weight * v
      if (v >= WIN - 2) risk += weight
    }
    const line = { action, branches, score: score + bonus, bonus, risk }
    results.push(line)
    return line
  }
  const curiosity = g.variant === 'classic' ? Math.min(12, g.quiet) * 5 - 23 : 3 + Math.min(12, g.quiet) * 6
  for (const a of legalActions(g)) {
    if (a.type === 'flip') {
      if (a.second == null) singles.push(add(a, open(g, a, samples), curiosity))
      continue
    }
    const outcomes = moveOutcomes(root, a)
    const child = outcomes[0].game
    if (child.result?.winner === g.turn) return [add(a, [{ child: outcomes[0], weight: 1 }], 0)]
    const repeat = child.repetitions?.[positionKey(child)] === 2
    const back = last?.type === 'move' && a.to === last.from && a.from === last.to
    const bonus = child.result ? 0 : (g.seals.includes(a.to) ? 82 : 0) - (repeat ? 42 : 0) - (back ? 21 : 0)
    add(
      a,
      outcomes.map((child) => ({ child, weight: 1 / outcomes.length })),
      bonus,
    )
  }
  const order = (a: Line, b: Line) => b.score - a.score
  if (g.variant !== 'classic' && deck.length >= 2 && !g.used[g.turn].includes('double')) {
    const best = singles
      .sort(order)
      .slice(0, 3)
      .map((line) => (line.action as Flip).at)
    for (const s of g.seals) if (g.board[s] === 'hidden' && !best.includes(s)) best.push(s)
    const pairs = draws(deck, true)
    best.sort((a, b) => a - b)
    for (let i = 0; i < best.length; ++i)
      for (let j = i + 1; j < best.length; ++j) {
        const flip: Flip = { type: 'flip', at: best[i], second: best[j] }
        add(flip, open(g, flip, pairs), curiosity)
      }
  }
  // Never gamble away a guaranteed block of a live fifth-seal threat.
  // When every action risks defeat, compare their actual expectations.
  const danger = winningSealThreats(g, other(g.turn)).length > 0
  const safe = results.filter((r) => (danger ? !r.risk : r.risk < 0.999999))
  const ranked = (safe.length ? safe : results).sort(order)
  let single = 0,
    double = 0,
    swaps = 0
  return ranked.filter(({ action: a }) => {
    if (a.type === 'flip') return a.second == null ? ++single <= 3 : ++double <= 1
    return a.skill !== 'swap' || g.seals.includes(a.to) || ++swaps <= 3
  })
}

// Order checks, captures and forcing approaches first. There is no hidden
// identity attached to a cannon screen, even within a speculative variation.
function moves(g: Game, capturesOnly: boolean, refutation?: Move) {
  const out: { a: Move; priority: number }[] = []
  const diag = g.variant !== 'classic' && !g.used[g.turn].includes('diagonal')
  const swap = g.variant !== 'classic' && !g.used[g.turn].includes('swap')
  const add = (from: number, to: number, skill?: Move['skill']) => {
    const p = g.board[to],
      seal = g.seals.includes(to)
    if (capturesOnly && !isPiece(p) && !seal) return
    const retry = refutation?.from === from && refutation.to === to && refutation.skill === skill
    const priority =
      (retry ? 3500 : 0) +
      (seal ? 2000 : 0) +
      (isPiece(p) ? value[p.rank] : 0) -
      (skill ? 14 : 0) -
      (g.seals.length ? distance(g.seals[0], to) * 3 : 0)
    out.push({ a: { type: 'move', from, to, ...(skill && { skill }) }, priority })
  }
  for (let from = 0; from < g.board.length; ++from) {
    const p = g.board[from]
    if (!isPiece(p) || p.side !== g.sides[g.turn]) continue
    for (const to of targets(g.board, from)) add(from, to)
    if (diag) for (const to of skillTargets(g, from, 'diagonal')) add(from, to, 'diagonal')
    if (swap) for (const to of g.seals) if (g.board[to] === 'hidden') add(from, to, 'swap')
  }
  return out.sort((a, b) => b.priority - a.priority)
}

// Prefer a relevant reveal over treating a player with hidden counters as
// forced to move a vulnerable piece. This choice is made BEFORE the draw.
function probe(g: Game): Flip {
  let at = -1,
    best = -Infinity
  for (let i = 0; i < 32; ++i) {
    if (g.board[i] !== 'hidden') continue
    if (g.seals.includes(i)) return { type: 'flip', at: i }
    let score = 0
    for (let from = 0; from < 32; ++from) {
      const p = g.board[from]
      if (!isPiece(p)) continue
      if (distance(i, from) === 1) score += p.side === g.sides[g.turn] ? 3 : -9
    }
    if (score > best) {
      best = score
      at = i
    }
  }
  return { type: 'flip', at }
}

export function chooseMaster(game: Game, rng: () => number, nodes?: number): Action {
  if (!game.sides[game.turn]) {
    const starts = game.board.flatMap((c, i) =>
      c === 'hidden' && (!game.seals.length || game.seals.some((s) => distance(s, i) === 1)) ? [i] : [],
    )
    // A central opening offers more exits. Avoid isolated corners.
    const centre = starts.filter((i) => i >= 9 && i <= 22 && i % 8 > 0 && i % 8 < 7)
    const choices = centre.length ? centre : starts
    return { type: 'flip', at: choices[Math.floor(rng() * choices.length)] }
  }
  const deck = unseen(game)
  const critical = !deck.length || game.scores.includes(winScore(game) - 1)
  const deadline = nodes == null ? performance.now() + (critical ? 4600 : deck.length > 22 ? 1400 : 2750) : 0
  const root = { game: { ...game, history: [] }, deck }
  let lines = candidates(root, game.history.at(-2)?.action)
  if (!lines.length) throw new Error('沒有合法著法')
  if (lines.length === 1 || nodes === 0) return lines[0].action

  const timeout = Symbol()
  let visited = 0
  // Per-decision only. Use exact cached scores only after irreversible
  // actions reset repetition history. Include the remaining public multiset.
  const cache = new Map<string, number>()
  // Re-try a quiet move that refuted a sibling at this ply. Only ordering
  // is shared: the move must be generated legally on the new board.
  const refutations: (Move | undefined)[] = []
  function search(m: Match, depth: number, alpha: number, beta: number, ply: number): number {
    ++visited
    if (nodes == null ? visited % 32 === 0 && performance.now() >= deadline : visited > nodes) throw timeout
    const { game: g, deck: bag } = m
    if (g.result) return staticScore(m, ply)
    if (!bag.length && g.variant === 'classic') {
      const d = duelValue(g)
      if (d !== undefined) return d ? Math.sign(d) * (WIN - ply - Math.abs(d)) : 0
    }
    // Extend volatile exchanges beyond the normal horizon. Only the
    // tactical extension allows standing pat on a fully revealed board.
    if (depth <= (g.variant === 'classic' ? -4 : -2)) return assess(m, ply)
    const quietSearch = depth <= 0
    const options = moves(g, quietSearch, refutations[ply])
    if (g.scores[g.turn] === winScore(g) - 1 && options.some((x) => g.seals.includes(x.a.to))) return WIN - ply - 1
    if (quietSearch && !options.length) return assess(m, ply)
    const key =
      depth >= 1 && !g.quiet
        ? [
            depth,
            ply,
            positionKey(g),
            g.scores,
            g.seals,
            ...g.used.map((u) => u.join(',')),
            ...bag.map((p) => p.side + p.rank),
          ].join('/')
        : ''
    if (key && cache.has(key)) return cache.get(key)!
    const initial = alpha
    let best = quietSearch ? assess(m, ply, false) : -Infinity
    if (bag.length && depth === 1) {
      // A speculative flip passes the initiative to the opponent. In
      // particular it cannot save a loose piece from an existing capture.
      best = -assess({ game: { ...g, turn: other(g.turn) }, deck: bag }, ply + 1)
    }
    for (const { a } of options) {
      alpha = Math.max(alpha, best)
      if (alpha >= beta) break
      const children = moveOutcomes(m, a, depth > 0 ? 6 : 4)
      const v =
        children.length === 1
          ? -search(children[0], depth - 1, -beta, -alpha, ply + 1)
          : -children.reduce((sum, c) => sum + search(c, depth - 1, -Infinity, Infinity, ply + 1), 0) /
            children.length
      best = Math.max(best, v)
      if (best >= beta && !g.board[a.to] && !g.seals.includes(a.to)) refutations[ply] = a
    }
    if (bag.length && depth >= 2 && best < beta && best < WIN - ply - 1) {
      const flip = probe(g)
      const scenarios = open(g, flip, draws(bag, false))
      const ev = -scenarios.reduce(
        (sum, { child, weight }) => sum + weight * search(child, depth - 2, -Infinity, Infinity, ply + 1),
        0,
      )
      best = Math.max(best, ev)
    }
    if (key && best > initial && best < beta && cache.size < 24000) cache.set(key, best)
    return best
  }

  // Only replace the incumbent after a full iteration. Each chance branch
  // must have a full search window, not an alpha-beta cutoff from another roll.
  for (let depth = 0; depth <= 16; depth++) {
    let best = -Infinity
    try {
      for (const line of lines) {
        let v = line.bonus
        for (const { child, weight } of line.branches) {
          const beta = line.branches.length === 1 ? line.bonus - best : Infinity
          v -= weight * search(child, depth, -Infinity, beta, 1)
        }
        line.score = v
        best = Math.max(best, v)
      }
    } catch (e) {
      if (e !== timeout) throw e
      break
    }
    lines.sort((a, b) => b.score - a.score)
    if (depth === 0 && deck.length) {
      // Every reveal square has already had a weighted comparison. Reserve
      // the expensive reply tree for the best single and double flips.
      let single = false
      lines = lines.filter(({ action: a }) => {
        if (a.type !== 'flip' || a.second != null) return true
        if (single) return false
        single = true
        return true
      })
    }
    if (best > WIN - 60 && !deck.length && game.variant === 'classic') break
  }
  return lines[0].action
}
