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
import { bait, canFinish } from './master-tactics.ts'
import { duelValue } from './duel.ts'
import { moveOutcomes, unseen } from './search.ts'
import { WIN, assess, distance, value } from './master-eval.ts'

type Move = Extract<Action, { type: 'move' }>
type Flip = Extract<Action, { type: 'flip' }>
type Branch = { child: Match; weight: number }
type Line = {
  action: Action
  branches: Branch[]
  bonus: number
  score: number
  risk: number
  lure: number
  stable: number
}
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
    const line = { action, branches, score: score + bonus, bonus, risk, lure: 0, stable: score }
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
  const short = ranked.filter(({ action: a }) => {
    if (a.type === 'flip') return a.second == null ? ++single <= 3 : ++double <= 1
    return a.skill !== 'swap' || g.seals.includes(a.to) || ++swaps <= 3
  })
  for (const line of short) {
    if (line.action.type === 'move' && line.branches.length === 1 && !line.risk)
      line.lure = bait(line.branches[0].child, line.action)
  }
  return short
}

// Order checks, captures and forcing approaches first. There is no hidden
// identity attached to a cannon screen, even within a speculative variation.
function moves(g: Game, capturesOnly: boolean, refutation?: Move, pv?: Move, history?: Int32Array) {
  const out: { a: Move; priority: number }[] = []
  const urgency = g.seals.length && g.scores.includes(winScore(g) - 1) ? 42 : 3
  const diag = g.variant !== 'classic' && !g.used[g.turn].includes('diagonal')
  const swap = g.variant !== 'classic' && !g.used[g.turn].includes('swap')
  const add = (from: number, to: number, skill?: Move['skill']) => {
    const p = g.board[to],
      seal = g.seals.includes(to)
    if (capturesOnly && !isPiece(p) && !seal) return
    const retry = refutation?.from === from && refutation.to === to && refutation.skill === skill
    const first = pv?.from === from && pv.to === to && pv.skill === skill
    const attacker = g.board[from]
    const priority =
      (first ? 8000 : retry ? 1050 : 0) +
      (isPiece(attacker) && isPiece(p) ? 1100 - value[attacker.rank] * 0.16 : 0) +
      (history ? Math.min(800, history[from * 32 + to]) : 0) +
      (seal ? 2000 : 0) +
      (isPiece(p) ? value[p.rank] : 0) -
      (skill ? 14 : 0) -
      (g.seals.length ? distance(g.seals[0], to) * urgency : 0)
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

function sameHistory(a: Game['repetitions'], b: Game['repetitions']) {
  if (a === b) return true
  if (!a || !b) return false
  for (const key in a) if (a[key] !== b[key]) return false
  for (const key in b) if (!(key in a)) return false
  return true
}

export function chooseMaster(
  game: Game,
  rng: () => number,
  nodes?: number,
  onDepth?: (depth: number) => void,
): Action {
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
  const classic = game.variant === 'classic'
  const history = [new Int32Array(1024), new Int32Array(1024)]
  const refutations: (Move | undefined)[] = []
  type Entry = {
    depth: number
    ply: number
    best?: Move
    score: number
    bound: 'lower' | 'upper' | 'exact'
    quiet: number
    repetitions: Game['repetitions']
  }
  const cache = new Map<string, Entry>()
  const keyBag = new WeakMap<Piece[], string>()
  const qLimit = classic ? -6 : -3
  function search(m: Match, depth: number, alpha: number, beta: number, ply: number): number {
    ++visited
    if (nodes == null ? visited % 32 === 0 && performance.now() >= deadline : visited > nodes) throw timeout
    const { game: g, deck: bag } = m
    if (g.result) return staticScore(m, ply)
    // A live position cannot be won before our move or lost before their
    // reply. Skip lines that cannot improve the known finishing distance.
    if (WIN - ply - 1 <= alpha) return WIN - ply - 1
    if (-WIN + ply + 2 >= beta) return -WIN + ply + 2
    if (!bag.length && classic) {
      const d = duelValue(g)
      if (d !== undefined) return d ? Math.sign(d) * (WIN - ply - Math.abs(d)) : 0
    }
    if (!classic && canFinish(g, g.turn)) return WIN - ply - 1
    if (depth <= qLimit) return assess(m, ply)
    // If the seal can be taken next turn, a quiet block may be the only
    // answer. Extend to include evasions, never stand pat under this threat.
    const mustBlock = !classic && canFinish(g, other(g.turn))
    const tactical = depth <= 0 && !mustBlock
    let key = ''
    let hit: Entry | undefined
    if (depth >= 1) {
      let bagId = keyBag.get(bag)
      if (bagId === undefined) {
        bagId = bag.map((p) => p.side + p.rank).join('')
        keyBag.set(bag, bagId)
      }
      key = positionKey(g) + '/' + g.scores + '/' + g.seals + '/' + g.used[0] + '/' + g.used[1] + '/' + bagId
      hit = cache.get(key)
      // Same position reached on a different path may draw in fewer moves.
      // Only borrow ordering then, not the score or a cutoff.
      if (
        hit &&
        hit.depth === depth &&
        hit.ply === ply &&
        hit.quiet === g.quiet &&
        (hit.bound === 'exact' || (hit.bound === 'lower' ? hit.score >= beta : hit.score <= alpha)) &&
        (!g.quiet || sameHistory(hit.repetitions, g.repetitions))
      )
        return hit.score
    }
    const options = moves(g, tactical, refutations[ply], hit?.best, history[g.turn])
    if (tactical && !options.length) return assess(m, ply)
    const initial = alpha
    let best = tactical ? assess(m, ply, false) : -Infinity
    let bestMove: Move | undefined
    // Revealing elsewhere cannot change occupancy, remove a cannon screen
    // or stop a direct claim. Revealing the seal itself CAN prevent a swap.
    const losingFlip = mustBlock && !g.seals.some((at) => g.board[at] === 'hidden')
    if (losingFlip && bag.length) best = -WIN + ply + 2
    if (bag.length && depth > 0 && depth < 3 && !mustBlock) {
      best = -assess({ game: { ...g, turn: other(g.turn) }, deck: bag }, ply + 1)
    }
    let index = 0
    for (const { a } of options) {
      alpha = Math.max(alpha, best)
      if (alpha >= beta) break
      const quiet = !g.board[a.to] && !g.seals.includes(a.to) && !a.skill
      const children = moveOutcomes(m, a, depth > 0 ? 6 : 4)
      let v: number
      if (children.length === 1 && mustBlock && canFinish(children[0].game, children[0].game.turn)) {
        v = -WIN + ply + 2
      } else if (children.length === 1) {
        const child = children[0]
        // Principal variation search. Probe later alternatives narrowly.
        // Always recheck at full depth if a reduced quiet move challenges
        // the incumbent. Never reduce a capture, a skill or seal defence.
        const scout = index > 0 && depth >= 2 && alpha + 0.01 < beta
        const reduce =
          index >= 4 &&
          depth >= 3 &&
          quiet &&
          !mustBlock &&
          !child.game.result &&
          !canFinish(child.game, g.turn) &&
          !canFinish(child.game, child.game.turn)
        const extra = reduce ? (depth >= 6 && index >= 9 ? 2 : 1) : 0
        v = -search(child, depth - 1 - extra, scout ? -alpha - 0.01 : -beta, -alpha, ply + 1)
        if ((extra && (v > alpha || alpha < -WIN / 2)) || (scout && v > alpha && v < beta)) {
          v = -search(child, depth - 1, -beta, -alpha, ply + 1)
        }
      } else {
        // All sampled seal outcomes use a full window, never a score bound.
        const nextDepth = depth > 1 ? depth - 2 : depth - 1
        v =
          -children.reduce((sum, c) => sum + search(c, nextDepth, -Infinity, Infinity, ply + 1), 0) / children.length
      }
      if (v > best) {
        best = v
        bestMove = a
      }
      if (best >= beta && quiet) {
        refutations[ply] = a
        if (depth > 0) history[g.turn][a.from * 32 + a.to] += depth * depth
      }
      index++
    }
    if (bag.length && !losingFlip && (depth >= 3 || mustBlock) && best < beta && best < WIN - ply - 1) {
      const flip = probe(g)
      const scenarios = open(g, flip, draws(bag, false))
      const ev = -scenarios.reduce(
        (sum, { child, weight }) =>
          sum + weight * search(child, depth - (scenarios.length > 5 ? 3 : 2), -Infinity, Infinity, ply + 1),
        0,
      )
      if (ev > best) {
        best = ev
        bestMove = undefined
      }
    }
    if (key && (hit || cache.size < 32000)) {
      cache.set(key, {
        depth,
        ply,
        quiet: g.quiet,
        repetitions: g.repetitions,
        best: bestMove,
        score: best,
        bound: best <= initial ? 'upper' : best >= beta ? 'lower' : 'exact',
      })
    }
    return best
  }

  // Spend more plies on deterministic lines, while retaining the exact
  // root distribution for every reveal and seal. A double reveal can
  // have nearly two hundred distinct outcomes. Reuse completed averages
  // rather than repeating identical subtrees every iteration.
  let choice = lines[0].action
  for (let depth = 0; depth <= 28; ++depth) {
    let best = -Infinity
    let candidate = choice
    try {
      for (const line of lines) {
        const n = line.branches.length
        const reduction = n >= 40 ? 3 : n >= 9 ? 2 : n > 1 ? 1 : 0
        if (depth === 0 || depth > reduction) {
          let total = 0
          for (const { child, weight } of line.branches) {
            const bound = n === 1 ? Math.max(0, line.bonus + line.lure) - best : Infinity
            total -= weight * search(child, Math.max(0, depth - reduction), -Infinity, bound, 1)
          }
          line.stable = total
        }
        // A lure breaks close decisions only. Score the opponent's best
        // reply first; never trade a forced win or a draw for bait.
        let score = line.stable
        if (Math.abs(score) < WIN / 2 && score !== 0) {
          const offset = line.bonus + line.lure
          score += score < 0 ? Math.min(-score * 0.5, offset) : Math.max(-score * 0.5, offset)
        }
        line.score = score
        if (score > best) {
          best = score
          candidate = line.action
        }
      }
    } catch (e) {
      if (e !== timeout) throw e
      break
    }
    choice = candidate
    onDepth?.(depth + 1)
    lines.sort((a, b) => b.score - a.score)
    if (depth === 0 && deck.length) {
      let single = false
      lines = lines.filter(({ action: a }) => {
        if (a.type !== 'flip' || a.second != null) return true
        if (single) return false
        single = true
        return true
      })
    }
    if (best > WIN - 60 && !deck.length && classic) break
  }
  return choice
}
