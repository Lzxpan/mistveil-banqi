// Run from repository root on Node 22.18+. Experiment only, never imported by the game.
import assert from 'node:assert/strict'
import { fork } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync, gunzipSync } from 'node:zlib'
import { chooseAction } from '../src/game/ai.ts'
import { applyAction, createMatch, glyph, sealCandidates, winningSealThreats } from '../src/game/rules.ts'
import { actionOf, digest, engine, groups, json, jsonl, rng, rootSeed, seed } from './benchmark.mjs'

const script = new URL(import.meta.url)
const defaultDir = 'docs/seal-study/engine'
const config = { series: 'single5-reroll-v1', rootSeed, groups, pairs: 100, nodes: { normal: 500, hard: 1000 } }

function jobs() {
  return Array.from({ length: config.pairs }, (_, i) => groups.map((_, g) =>
    ({ group: (i + g) % groups.length, pair: i + 1 }))).flat()
}

function parameters({ group, pair }, first, policy) {
  const stream = name => seed(config.series, group, pair, name)
  return { id: [group, pair, first, policy].join('-'), group, pair, seats: groups[group], first, policy,
    deckSeed: stream('deck'), sealSeed: stream('seal'), decisionSeed: stream('decision') }
}

function encode(move) {
  if (move.type === 'flip') return [move.second == null ? 'F' : 'D', move.at, move.second ?? -1]
  return [move.skill === 'swap' ? 'S' : move.skill === 'diagonal' ? 'X' : 'M', move.from, move.to]
}

// The second draw of claim k cannot consume the first draw of claim k+1.
// Neither policy nor starting seat is part of any random key.
export function play(job, first, policy) {
  const params = parameters(job, first, policy)
  const { seats, deckSeed, sealSeed, decisionSeed } = params
  const draw = (k, i) => rng(seed(sealSeed, k, i))()
  let match = createMatch(first, rng(deckSeed), 'seals', 'single5', () => draw(0, 0))
  const deck = match.deck.map(glyph).reverse().join('')
  const initial = match.game.seals[0]
  const steps = [], placements = [], turns = [0, 0]
  while (!match.game.result) {
    const { game } = match
    const level = seats[game.turn]
    const stream = rng(seed(decisionSeed, game.turn, turns[game.turn]++))
    const action = chooseAction(game, level, stream, { nodes: config.nodes[level] })
    let draws = 0
    match = applyAction(match, action, () => draw(placements.length + 1, draws++), policy)
    steps.push(encode(action))
    if (draws) {
      assert.ok(draws === 1 || (draws === 2 && policy === 'B'))
      const choices = sealCandidates(match.game.board, action.to)
      const candidate = choices[Math.floor(draw(placements.length + 1, 0) * choices.length)]
      const final = match.game.seals[0]
      assert.equal(draws === 2, candidate !== final)
      placements.push({ ply: steps.length, first: candidate, final })
    }
  }
  const { result, scores, history } = match.game
  return { ...params, deck, initial, steps, placements, scores, result, historyHash: digest(JSON.stringify(history)) }
}

// Reconstruct from stored identities and accepted placements, not seeds or AI.
// A missing or illegal placement fails loudly rather than drawing another.
export function replay(row) {
  let match = createMatch(row.first, () => 0, 'seals', 'single5', () => 0)
  const pieces = new Map(match.deck.map(p => [glyph(p), p]))
  match.deck = [...row.deck].reverse().map(g => pieces.get(g))
  match.game.seals = [row.initial]
  match.pendingSeals = row.placements.map(p => p.final)
  const states = [match.game]
  let placed = 0
  for (const step of row.steps) {
    const action = actionOf(step)
    assert.deepEqual(encode(action), step)
    match = applyAction(match, action, () => assert.fail('缺少合法換印紀錄'))
    const { game } = match
    if (!game.result && game.history.at(-1).claimed != null) {
      const placement = row.placements[placed++]
      assert.equal(placement.ply, states.length)
      assert.equal(placement.final, game.seals[0])
    }
    states.push(game)
  }
  assert.equal(placed, row.placements.length)
  assert.ok(match.game.result)
  assert.deepEqual(match.game.result, row.result)
  assert.deepEqual(match.game.scores, row.scores)
  assert.equal(digest(JSON.stringify(match.game.history)), row.historyHash)
  return states
}

function playBlock(job) {
  return [0, 1].flatMap(first => ['A', 'B'].map(policy => play(job, first, policy)))
}

async function simulate(dir) {
  mkdirSync(dir, { recursive: true })
  const todo = jobs(), rows = []
  const workers = Math.min(3, availableParallelism())
  const start = Date.now()
  const hashes = engine()
  await Promise.all(Array.from({ length: workers }, () => new Promise((done, fail) => {
    const child = fork(script, ['--worker'])
    const next = () => todo.length ? child.send(todo.shift()) : child.disconnect()
    child.on('error', fail)
    child.on('exit', code => code === 0 ? done() : fail(Error('worker exit ' + code)))
    child.on('message', block => {
      rows.push(...block)
      if (rows.length % 100 === 0) console.log('引擎對局', rows.length, Math.round((Date.now() - start) / 1000), '秒')
      next()
    })
    next()
  })))
  assert.deepEqual(engine(), hashes)
  rows.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))
  const data = gzipSync(jsonl(rows), { level: 9 })
  writeFileSync(join(dir, 'games.jsonl.gz'), data, { flag: 'wx' })
  writeFileSync(join(dir, 'run.json'), json({ config, engine: hashes, node: process.version, workers,
    elapsedSeconds: Math.round((Date.now() - start) / 1000), sha256: digest(data) }), { flag: 'wx' })
}

export function readGames(dir = defaultDir) {
  const manifest = JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8'))
  const data = readFileSync(join(dir, 'games.jsonl.gz'))
  assert.equal(digest(data), manifest.sha256)
  assert.deepEqual(manifest.config, config)
  const rows = gunzipSync(data).toString().trim().split('\n').map(line => JSON.parse(line))
  assert.equal(rows.length, jobs().length * 4)
  return rows
}

// A separate audit of this experiment's RNG transcript. Never used to
// reconstruct a board on --replay or to resolve decisions on the live site.
function audit(rows) {
  const byId = new Map(rows.map(row => [row.id, row]))
  const decks = new Set()
  for (const job of jobs()) {
    for (const turn of [0, 1]) {
      let a
      for (const arm of ['A', 'B']) {
        const params = parameters(job, turn, arm)
        const row = byId.get(params.id)
        for (const key in params) assert.deepEqual(row[key], params[key])
        const draw = (k, i) => rng(seed(params.sealSeed, k, i))()
        const deck = createMatch(turn, rng(params.deckSeed), 'seals', 'single5', () => draw(0, 0))
        assert.equal(row.deck, deck.deck.map(glyph).reverse().join(''))
        decks.add(row.deck)
        assert.equal(row.initial, deck.game.seals[0])
        const states = replay(row)
        for (const [i, { ply, first, final }] of row.placements.entries()) {
          const state = states[ply]
          const choices = sealCandidates(state.board, state.history.at(-1).claimed)
          assert.equal(first, choices[Math.floor(choices.length * draw(i + 1, 0))])
          const rest = choices.filter(s => s !== first)
          const threatens = winningSealThreats({ ...state, seals: [first] }, state.turn).length > 0
          const retry = arm === 'B' && rest.length && threatens
          assert.equal(final, retry ? rest[Math.floor(rest.length * draw(i + 1, 1))] : first)
        }
        if (arm === 'A') a = row
        else {
          const end = row.placements.find(p => p.first !== p.final)?.ply
          assert.deepEqual(a.steps.slice(0, end), row.steps.slice(0, end))
        }
      }
    }
  }
  assert.equal(decks.size, jobs().length)
}

async function main() {
  const [mode = '--verify', dir = defaultDir, id] = process.argv.slice(2)
  if (mode === '--worker') return process.on('message', job => process.send(playBlock(job)))
  if (mode === '--simulate') return simulate(dir)
  if (mode === '--run') await simulate(dir)
  const rows = readGames(dir)
  const { study, showGame } = await import('./seal-report.mjs')
  if (mode === '--replay') return showGame(rows.find(r => r.id === id), replay)
  assert.ok(['--run', '--report', '--verify'].includes(mode))
  audit(rows)
  const result = study(rows, replay)
  if (mode === '--verify') assert.equal(readFileSync(join(dir, 'report.md'), 'utf8'), result)
  else writeFileSync(join(dir, 'report.md'), result, {flag: 'wx'})
  console.log(result)
}
if (resolve(process.argv[1] ?? '') === fileURLToPath(script)) {
  main().catch(error => { console.error(error); process.exitCode = 1 })
}
