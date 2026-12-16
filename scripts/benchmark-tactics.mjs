import assert from 'node:assert/strict'
import { applyAction, glyph, legalActions, PATHS, winScore } from '../src/game/rules.ts'
import { actionOf, levels } from './benchmark.mjs'

export const skills = ['double', 'swap', 'diagonal']
const skill = a => a.type === 'flip' && a.second != null ? 'double' : a.skill
const takes = (game, a) => a.type === 'move' && game.seals.includes(a.to)
const claims = game => legalActions(game).filter(a => takes(game, a))

// A reveal doesn't move a piece. It cannot change the geometry of an existing
// legal capture or move, nor prevent a swap to a square still face down.
// If every threat is a swap and its target(s) are revealed, enumerate the
// remaining multiset without replacement, weighting identical pieces by count.
// This is an offline audit only. Actual future draws are never shown to the AI.
function revealSafety(match, threats, a) {
  if (threats.some(m => m.skill !== 'swap' || (m.to !== a.at && m.to !== a.second))) return 0
  const bag = match.deck.slice().sort((p, q) => glyph(p).codePointAt(0) - glyph(q).codePointAt(0))
  let safe = 0, outcomes = 0
  const enumerate = (rest, drawn, weight) => {
    if (drawn.length === (a.second == null ? 1 : 2)) {
      const { game } = applyAction({ game: match.game, deck: [...rest, ...drawn.slice().reverse()] }, a)
      outcomes += weight
      if (!claims(game).length) safe += weight
      return
    }
    for (let i = 0; i < rest.length;) {
      let j = i + 1
      while (j < rest.length && glyph(rest[j]) === glyph(rest[i])) j++
      enumerate(rest.toSpliced(i, 1), [...drawn, rest[i]], weight * (j - i))
      i = j
    }
  }
  enumerate(bag, [], 1)
  assert.equal(outcomes, bag.length * (a.second == null ? 1 : bag.length - 1))
  return safe / outcomes
}

export function defense(match, actions = legalActions(match.game)) {
  const { game } = match
  const other = 1 - game.turn
  if (game.scores[other] !== winScore(game) - 1) return null
  const threats = claims({ ...game, turn: other })
  if (!threats.length) return null
  const chances = new Map()
  let immediateWin = false, best = 0
  for (const a of actions) {
    let chance
    if (a.type === 'move') {
      const child = applyAction(match, a).game
      if (child.result?.winner === game.turn) immediateWin = true
      chance = Number(!claims(child).length)
    } else {
      chance = revealSafety(match, threats, a)
    }
    chances.set(JSON.stringify(a), chance)
    best = Math.max(best, chance)
  }
  return {
    category: immediateWin ? 'canWin' : best === 1 ? 'guaranteed' : best === 0 ? 'impossible' : 'probabilistic',
    best,
    chance(a) {
      const chance = chances.get(JSON.stringify(a))
      assert.notEqual(chance, undefined)
      return chance
    },
  }
}

function empty() {
  return {
    moves: 0, immediateThird: 0, takesThird: 0,
    replies: 0, replyOptions: 0, counter: 0, samePath: 0,
    threats: 0, canWin: 0, chosenWin: 0, impossible: 0, probabilistic: 0,
    guaranteed: 0, blocked: 0, expectedBlocks: 0, chanceOnlyExpected: 0,
    skills: Object.fromEntries(skills.map(k => [k, {
      opportunities: 0, held: 0, used: 0, late: 0, seals: 0,
      heldThenUsed: 0, heldThenScored: 0, heldThenWonOrBlocked: 0,
    }])),
  }
}

// First opportunity is measured on the actual public history. A probe replays
// just this decision, never appending a hypothetical path to a played game.
function measure(stats, context, step, outcome, probe) {
  const { game, risk, first, counter, reply, route, winning, held } = context
  const a = actionOf(step)
  const k = skill(a)
  const won = outcome.result?.winner === game.turn
  const scored = takes(game, a)
  const safe = risk && risk.category === 'guaranteed' && risk.chance(a) === 1
  stats.moves++
  if (winning) {
    stats.immediateThird++
    if (scored) stats.takesThird++
  }
  if (reply) stats.replies++
  if (counter) {
    stats.replyOptions++
    if (scored) {
      stats.counter++
      if (a.to === game.seals[route]) stats.samePath++
    }
  }
  if (risk) {
    stats.threats++
    stats[risk.category]++
    if (risk.category === 'canWin' && won) stats.chosenWin++
    if (risk.category === 'guaranteed') {
      if (safe) stats.blocked++
      stats.expectedBlocks += risk.chance(a)
    }
    if (risk.category === 'probabilistic') stats.chanceOnlyExpected += risk.chance(a)
  }
  for (const key of first) {
    stats.skills[key].opportunities++
    if (k !== key) stats.skills[key].held++
  }
  if (k) {
    const s = stats.skills[k]
    s.used++
    if (game.scores.includes(winScore(game) - 1)) s.late++
    if (scored) s.seals++
    if (!probe && held.has(k)) {
      s.heldThenUsed++
      if (scored) s.heldThenScored++
      if (won || safe) s.heldThenWonOrBlocked++
    }
  }
  return { safe, scored, k }
}

export function tacticalSummary(games) {
  const actual = levels.map(empty)
  const common = levels.map(empty)
  const examples = {}
  const comparison = { sameAction: 0, bothCounter: 0, onlyNormal: 0, onlyHard: 0, neither: 0 }
  const compared = new Set()
  for (const row of games) {
    const seen = [new Set(), new Set()], held = [new Set(), new Set()]
    for (const { match, next, source, step } of row.positions) {
      const { game } = match
      const turn = game.turn
      const actions = legalActions(game)
      const first = skills.filter(k => !seen[turn].has(k) && actions.some(a => skill(a) === k) &&
        actions.some(a => skill(a) !== k))
      const previous = game.history.at(-1)?.claimed
      const opportunity = actions.some(a => takes(game, a))
      const context = {
        game, first, held: held[turn], risk: defense(match, actions),
        reply: previous != null, counter: previous != null && opportunity,
        route: previous == null ? -1 : PATHS.findIndex(path => path.includes(previous)),
        winning: game.scores[turn] === winScore(game) - 1 && opportunity,
      }
      const chosen = measure(actual[levels.indexOf(row.seats[turn])], context, step, next.game, false)
      for (const k of first) {
        seen[turn].add(k)
        if (chosen.k !== k) held[turn].add(k)
      }
      if (compared.has(source)) continue
      compared.add(source)
      const choices = source.decisions.map((decision, i) =>
        measure(common[i], context, decision, applyAction(match, actionOf(decision)).game, true))
      const ref = { id: source.id, ply: source.ply, steps: source.decisions.map(d => d.slice(0, 3)) }
      if (ref.steps[1].join() === ref.steps[2].join()) comparison.sameAction++
      if (context.counter) {
        comparison[choices[1].scored
          ? choices[2].scored ? 'bothCounter' : 'onlyNormal'
          : choices[2].scored ? 'onlyHard' : 'neither']++
      }
      if (context.risk?.category === 'guaranteed' && choices.some(c => c.safe) && choices.some(c => !c.safe))
        examples.block ??= ref
      if (context.counter && choices.some(c => c.scored) && choices.some(c => !c.scored)) examples.counter ??= ref
      if (first.length && choices.some(c => first.includes(c.k)) && choices.some(c => !first.includes(c.k)))
        examples.hold ??= { ...ref, first }
    }
  }
  // A one-step probe cannot establish what an AI would do later.
  for (const c of common) for (const k of skills) {
    for (const field of Object.keys(c.skills[k])) if (field.startsWith('heldThen')) delete c.skills[k][field]
  }
  return { levels, actual, common, comparison, examples }
}
