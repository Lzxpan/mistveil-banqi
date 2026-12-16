// Node 22.18+; no dependencies or network. Run from the repository root.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { arch, cpus, platform, release, availableParallelism } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { chooseAction } from '../src/game/ai.ts'
import { applyAction, createMatch, glyph } from '../src/game/rules.ts'

export const groups = [['easy','normal'], ['easy','hard'], ['normal','hard']]
export const levels = ['easy','normal','hard']
export const skillCodes = { S: 'swap', X: 'diagonal' }
export const pairCount = 50
export const rootSeed = 20261214
export const digest = content => createHash('sha256').update(content).digest('hex')
export const seed = (...parts) => parseInt(digest([rootSeed, ...parts].join('/')).slice(0, 8), 16)

// Mulberry32. A separate stream for each decision prevents one search's
// variable consumption of random numbers from affecting later turns.
export function rng(initial) {
  let value = initial
  return () => {
    value = (value + 0x6D2B79F5) | 0
    let x = Math.imul(value ^ value >>> 15, 1 | value)
    x ^= x + Math.imul(x ^ x >>> 7, 61 | x)
    return ((x ^ x >>> 14) >>> 0) / 4294967296
  }
}

export function actionOf([kind, a, b]) {
  if (kind === 'F') return { type: 'flip', at: a }
  if (kind === 'D') return { type: 'flip', at: a, second: b }
  assert.ok(['M', 'S', 'X'].includes(kind))
  return { type: 'move', from: a, to: b, ...(kind === 'M' ? {} : { skill: skillCodes[kind] }) }
}

function decide(game, level, decisionSeed) {
  const stream = rng(decisionSeed)
  const start = performance.now()
  const action = chooseAction(game, level, stream)
  const us = Math.round((performance.now() - start) * 1000)
  const step = action.type === 'flip'
    ? [action.second == null ? 'F' : 'D', action.at, action.second ?? -1, us]
    : [action.skill === 'swap' ? 'S' : action.skill === 'diagonal' ? 'X' : 'M', action.from, action.to, us]
  assert.deepEqual(actionOf(step), action)
  return step
}

function playPair({ group, pair }) {
  const seats = groups[group]
  const deckSeed = seed('deck', pair)
  const games = [0,1].map(first => {
    // This is the historical two-route experiment, with paired deterministic seal paths.
    let match = createMatch(first, rng(deckSeed), 'seals', 'dual3')
    const deck = match.deck.map(glyph).reverse().join('')
    const steps = []
    while (!match.game.result) {
      const { game } = match
      const step = decide(game, seats[game.turn], seed('move', pair, steps.length))
      match = applyAction(match, actionOf(step))
      steps.push(step)
    }
    const { result, scores, history } = match.game
    return { id: [group,pair,first].join('-'), seats, pair, first, deckSeed, deck, steps, result, scores,
      historyHash: digest(JSON.stringify(history)) }
  })
  assert.equal(games[0].deck, games[1].deck)
  return games
}

function runWorker() {
  for (const job of workerData.jobs) {
    const result = workerData.probes
      ? { id: job.id, ply: job.ply, decisions: levels.map(level => decide(job.game, level, seed('probe', job.id, job.ply))) }
      : playPair(job)
    parentPort.postMessage(result)
  }
}

export async function parallel(jobs, probes = false) {
  const workers = Math.min(3, availableParallelism() > 1 ? availableParallelism() - 1 : 1, jobs.length)
  const results = []
  await Promise.all(Array.from({ length: workers }, (_, i) => new Promise((ok, fail) => {
    const work = jobs.filter((_, j) => j % workers === i)
    const w = new Worker(new URL(import.meta.url), { workerData: { jobs: work, probes } })
    w.on('message', result => {
      results.push(result)
      if (results.length % (probes ? 500 : 25) === 0 || results.length === jobs.length)
        console.log(new Date().toISOString(), probes ? '共同局面' : '配對', results.length, '/', jobs.length)
    })
    w.on('error', fail)
    w.on('exit', code => code ? fail(Error('worker exit ' + code)) : ok())
  })))
  assert.equal(results.length, jobs.length)
  return { workers, results }
}

export const engine = () => Object.fromEntries(['ai.ts','hard.ts','search.ts','rules.ts'].map(filename => [
  filename, digest(readFileSync(new URL('../src/game/' + filename, import.meta.url))),
]))
export const json = data => JSON.stringify(data, null, 2) + '\n'
export const jsonl = rows => rows.map(row => JSON.stringify(row) + '\n').join('')

async function simulate(out) {
  mkdirSync(out, { recursive: true })
  const started = new Date().toISOString()
  console.log(started, '開始 AI 對戰', out)
  const manifest = { rootSeed, pairCount, groups, engine: engine(), started,
    runtime: { node: process.version, os: platform(), release: release(), arch: arch(),
      cpu: cpus()[0]?.model, logicalCPUs: availableParallelism() } }
  writeFileSync(join(out, 'run.json'), json(manifest), { flag: 'wx' })
  // Each worker rotates through groups, instead of assigning the slowest
  // pairing to one worker. Both games in a pair run serially on the same worker.
  const jobs = Array.from({ length: pairCount }, (_, i) =>
    groups.map((_, g) => ({ group: (i + g) % groups.length, pair: i + 1 }))).flat()
  const { workers, results } = await parallel(jobs)
  const rows = results.flat().sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))
  const hashes = {}
  for (let i = 0; i < groups.length; i++) {
    const filename = groups[i].join('-') + '.jsonl'
    const content = jsonl(rows.filter(row => row.id.startsWith(i + '-')))
    hashes[filename] = digest(content)
    writeFileSync(join(out, filename), content)
  }
  assert.deepEqual(engine(), manifest.engine)
  writeFileSync(join(out, 'run.json'), json({ ...manifest, workers, finished: new Date().toISOString(), hashes }))
  console.log('完整對局', rows.length, '總手數', rows.reduce((n, r) => n + r.steps.length, 0))
}

async function main() {
  const [mode = '--run', dir] = process.argv.slice(2)
  if (mode === '--replay') {
    const { showGame } = await import('./benchmark-replay.mjs')
    return showGame(resolve(process.argv[4] ?? 'docs/ai-benchmark'), dir)
  }
  assert.ok(['--run','--simulate','--analyse','--verify','--probe'].includes(mode), '請使用 --run / --simulate / --probe / --analyse / --verify')
  const out = resolve(dir ?? (['--run','--simulate'].includes(mode) ? 'docs/ai-benchmark/run-' + Date.now() : 'docs/ai-benchmark'))
  if (['--run','--simulate'].includes(mode)) await simulate(out)
  if (['--run', '--probe'].includes(mode)) {
    const { probe } = await import('./benchmark-replay.mjs')
    await probe(out)
  }
  if (['--run','--analyse','--verify'].includes(mode)) {
    const { analyse } = await import('./benchmark-report.mjs')
    await analyse(out, mode === '--verify')
  }
}

if (!isMainThread) runWorker()
else if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error); process.exitCode = 1 })
}
