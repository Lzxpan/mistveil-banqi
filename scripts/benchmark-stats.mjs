import assert from 'node:assert/strict'
import { groups, levels, pairCount, rng, seed } from './benchmark.mjs'

export const resamples = 10_000
const total = values => values.reduce((sum, x) => sum + x, 0)
const mean = values => total(values) / values.length
const quantile = (sorted, q) => sorted[Math.floor(q * (sorted.length - 1))]
const round = n => Number(n.toFixed(6))

// Aggregate all colors, turn orders and (for the overall opening statistic)
// all three matchups within each deck before resampling those 50 units.
export function interval(deckScores, expectedPairs = pairCount) {
  assert.equal(deckScores.length, expectedPairs)
  const random = rng(seed('ci'))
  const draws = []
  for (let i = 0; i < resamples; i++) {
    let sum = 0
    for (let j = 0; j < deckScores.length; j++) sum += deckScores[Math.floor(random() * deckScores.length)]
    draws.push(sum / deckScores.length)
  }
  draws.sort((a, b) => a - b)
  return [mean(deckScores), quantile(draws, .025), quantile(draws, .975)].map(round)
}

const point = (row, seat) => row.result.winner === null ? .5 : Number(row.result.winner === seat)
function perDeck(rows, score) {
  return Array.from({length: pairCount}, (_, i) => mean(rows.filter(r => r.pair === i + 1).map(score)))
}
function wdl(rows, seat) {
  const values = rows.map(row => point(row, seat))
  return [1,.5,0].map(value => values.filter(v => v === value).length)
}
function matchups(rows) {
  const durations = rows.map(r => r.steps.length).sort((a, b) => a - b)
  const rates = perDeck(rows, row => point(row, 1))
  return {
    seats: rows[0].seats, wdl: wdl(rows, 1),
    firstWdl: wdl(rows.filter(row => row.first === 1), 1),
    secondWdl: wdl(rows.filter(row => row.first === 0), 1),
    pairs: [rates.filter(v => v > .5).length, rates.filter(v => v === .5).length, rates.filter(v => v < .5).length],
    seat1: interval(rates), difference: interval(rates.map(v => 2 * v - 1)),
    firstPlayer: interval(perDeck(rows, r => point(r, r.first))),
    plies: { mean: round(mean(durations)), median: (durations[49]+durations[50])/2, max: durations.at(-1) },
  }
}

export function overall(games) {
  const reasons = {}, times = Object.fromEntries(levels.map(level => [level, []]))
  for (const row of games) {
    const key = row.result.reason
    reasons[key] = (reasons[key] ?? 0) + 1
    for (const [ply, step] of row.steps.entries()) times[row.seats[(ply + row.first) % 2]].push(step[3])
  }
  const timingUs = Object.fromEntries(levels.map(level => {
    const list = times[level].sort((a, b) => a - b)
    return [level, { n: list.length, median: quantile(list, .5), p95: quantile(list, .95), max: list.at(-1) }]
  }))
  return {
    games: games.length, plies: total(games.map(g => g.steps.length)), reasons,
    starterPoints: interval(perDeck(games, row => point(row, row.first))),
    matchups: groups.map((_, g) => matchups(games.filter(row => row.group === g))),
    timingUs,
  }
}
