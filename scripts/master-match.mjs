// node scripts/master-match.mjs scratch/run 12 1200 m01 [both|classic|seals] [baseline=2.2.0]
// node scripts/master-match.mjs --verify scratch/run
// Fixed search nodes, no wall clock, resignation or draw negotiations.
import assert from 'node:assert/strict'
import { fork } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { join } from 'node:path'
import { chooseAction } from '../src/game/ai.ts'
import { applyAction, createMatch, glyph } from '../src/game/rules.ts'
import { actionOf, digest, json, jsonl, rng, seed } from './benchmark.mjs'
import { interval } from './benchmark-stats.mjs'
import { baseline, previousMaster } from './master-baseline.mjs'

const option = 'baseline=2.2.0'

function encode(a) {
  if (a.type === 'flip') return [a.second == null ? 'F' : 'D', a.at, a.second ?? -1]
  return [a.skill === 'swap' ? 'S' : a.skill === 'diagonal' ? 'X' : 'M', a.from, a.to]
}

function play({ variant, pair, nodes, series }, first, replay, opponent) {
  // The two runs use the same permutation, seal fractions and per-ply
  // decision streams. A different board can map a seal fraction to another cell.
  const key = tag => seed('master-match', series, variant, pair, tag)
  const deckSeed = key('deck'), sealSeed = key('seal'), decisionSeed = key('decision')
  const draw = rng(sealSeed)
  let match = createMatch(first, rng(deckSeed), variant, 'single5', draw)
  const deck = match.deck.map(glyph).reverse().join('')
  const placements = [...match.game.seals]
  const steps = []
  while (!match.game.result) {
    const { game } = match
    const stream = rng(seed(decisionSeed, steps.length))
    const action = replay ? actionOf(replay.steps[steps.length])
      : game.turn === 0 && opponent ? opponent(game, 'master', stream, { nodes })
      : chooseAction(game, game.turn === 0 ? 'hard' : 'master', stream, { nodes })
    steps.push(encode(action))
    if (replay && action.type === 'move' && game.seals.includes(action.to))
      match.pendingSeals = [replay.placements[placements.length]]
    match = applyAction(match, action, replay ? () => assert.fail('缺少合法換印紀錄') : draw)
    if (!match.game.result && match.game.history.at(-1).claimed != null) placements.push(match.game.seals[0])
  }
  const { scores, result } = match.game
  return { variant, pair, first, deckSeed, sealSeed, decisionSeed, deck, placements, steps, scores, result }
}

function summary(rows, pairs) {
  const points = rows.map(r => r.result.winner ?? .5) // seat 1 is master
  const paired = Array.from({length:pairs}, (_, i) => (points[2*i] + points[2*i+1])/2)
  const [score, low, high] = interval(paired, pairs)
  const wdl = games => [1, null, 0].map(winner => games.filter(g => g.result.winner === winner).length)
  return { games: rows.length, plies: rows.reduce((n, g) => n + g.steps.length, 0),
    masterWDL: wdl(rows), firstWDL: wdl(rows.filter(g => g.first === 1)),
    secondWDL: wdl(rows.filter(g => g.first === 0)), score, pairedBootstrap95: [low, high] }
}

async function run(jobs) {
  const rows = []
  const queue = jobs.entries()
  const workers = Math.min(3, availableParallelism(), jobs.length)
  await Promise.all(Array.from({ length: workers }, () => new Promise((resolve, reject) => {
    const child = fork(new URL(import.meta.url), jobs[0].baseline ? [option] : [])
    function next() {
      const job = queue.next()
      if (job.done) child.disconnect()
      else child.send(job.value)
    }
    child.on('error', reject)
    child.on('exit', code => code === 0 ? resolve() : reject(Error('Worker exit ' + code)))
    child.on('message', ([index, pair]) => {
      rows[index] = pair
      console.log(jobs[index].variant, jobs[index].pair, pair.map(r => r.result.winner ?? 'draw'))
      next()
    })
    next()
  })))
  return rows.flat()
}

if (process.send) {
  const opponent = process.argv[2] === option ? await previousMaster() : undefined
  process.on('message', ([i, job]) => process.send([i, [0,1].map(first => play(job, first, undefined, opponent))]))
} else {
  const [mode, count, budget, series, variant = 'both', rival, ...extra] = process.argv.slice(2)
  assert.ok(!extra.length && (rival === undefined || rival === option), '比較對手只能指定 ' + option)
  const verify = mode === '--verify'
  const dir = verify ? count : mode
  assert.ok(dir, '請指定對戰輸出目錄')
  const log = join(dir, 'games.jsonl'), report = join(dir, 'summary.json')
  if (!verify) assert.ok(!existsSync(log) && !existsSync(report), '請選擇新的輸出目錄')
  const config = verify ? JSON.parse(readFileSync(report, 'utf8')).config :
    { pairs: Number(count), nodes: Number(budget), series, variant, ...(rival && { baseline:'2.2.0' }) }
  assert.ok(config.baseline === undefined || config.baseline === '2.2.0')
  const seats = [config.baseline ? 'master@2.2.0' : 'hard', 'master']
  for (const n of [config.pairs, config.nodes]) assert.ok(Number.isSafeInteger(n) && n > 0)
  assert.ok(typeof config.series === 'string' && config.series.length > 0, '請指定種子系列')
  assert.ok(['both', 'classic', 'seals'].includes(config.variant))
  const variants = config.variant === 'both' ? ['seals', 'classic'] : [config.variant]
  const jobs = Array.from({ length:config.pairs }, (_, i) =>
    variants.map(variant => ({ ...config, variant, pair:i+1 }))).flat()
  const rows = verify ? readFileSync(log, 'utf8').trim().split('\n').map(line => JSON.parse(line)) : await run(jobs)
  assert.equal(rows.length, jobs.length*2)
  rows.forEach((row, i) => assert.deepEqual(row, play(jobs[Math.floor(i/2)], i%2, row)))
  const data = jsonl(rows)
  const results = Object.fromEntries(variants.map(v => [v, summary(rows.filter(r => r.variant === v), config.pairs)]))
  const text = json({ seats, config, ...(config.baseline && { baseline }), sha256: digest(data), results })
  if (verify) assert.equal(readFileSync(report, 'utf8'), text)
  else {
    mkdirSync(dir, { recursive:true })
    writeFileSync(log, data, { flag:'wx' })
    writeFileSync(report, text, { flag:'wx' })
  }
  console.log(text)
}
