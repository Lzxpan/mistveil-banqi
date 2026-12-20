// node scripts/measure-depth.mjs 16000 > scratch/depth.json
// node scripts/measure-depth.mjs --time > scratch/time.json
// Count only completed iterative-deepening passes, including the root ply.
// This is nominal depth, not the length of every branch or tactical extension.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { chooseMaster } from '../src/game/master.ts'
import { applyAction, createMatch, legalActions, winningSealThreats } from '../src/game/rules.ts'
import { actionOf, digest, rng, seed } from './benchmark.mjs'
import { baseline, previousMaster } from './master-baseline.mjs'

const timed = process.argv[2] === '--time'
const nodes = timed ? undefined : Number(process.argv[2] ?? 16000)
assert.ok(timed || (Number.isSafeInteger(nodes) && nodes > 0))
const perStage = timed ? 2 : 8
const old = await previousMaster((source) => {
  const signature = 'nodes?: number): Action {'
  const complete = 'lines.sort((a, b) => b.score - a.score)'
  assert.ok(source.includes(signature) && source.includes(complete))
  return source
    .replace(signature, 'nodes?: number, onDepth?: (n: number) => void): Action {')
    .replace(complete, complete + '\n    onDepth?.(depth + 1)')
})

const file = 'docs/ai-benchmark/v22/games.jsonl'
const games = readFileSync(file, 'utf8')
const archive = JSON.parse(readFileSync('docs/ai-benchmark/v22/summary.json', 'utf8'))
assert.equal(digest(games), archive.sha256)
const rows = games.trim().split('\n').map(JSON.parse)

// Take the first eligible games at each stage, at most once per
// stage per game. Selection never consults either engine or its depth.
function positions(variant) {
  const samples = []
  const quotas = new Map([
    [18, perStage],
    [6, perStage],
    [0, perStage],
  ])
  for (const row of rows) {
    if (row.variant !== variant) continue
    let match = createMatch(row.first, rng(row.deckSeed), variant, 'single5', rng(row.sealSeed))
    assert.deepEqual(match.game.seals, row.placements.slice(0, 1))
    let seal = 1
    const used = new Set()
    for (const step of row.steps) {
      const { game } = match
      const covered = game.board.filter((p) => p === 'hidden').length
      const stage = [18, 6, 0].find((n) => covered === n || (n > 0 && covered === n - 1))
      if (quotas.get(stage) && !used.has(stage) && !winningSealThreats(game, 1 - game.turn).length) {
        const moves = legalActions(game).filter((a) => a.type === 'move')
        // Avoid forced moves, immediate wins and solved 1 vs 1 endings.
        if (
          moves.length >= 2 &&
          game.board.filter(Boolean).length > 2 &&
          !moves.some((a) => applyAction(match, a, () => 0).game.result?.winner === game.turn)
        ) {
          const { pair, first } = row
          samples.push({ pair, first, ply: game.history.length, covered, game })
          quotas.set(stage, quotas.get(stage) - 1)
          used.add(stage)
          if (samples.length === 3 * perStage) return samples
        }
      }
      const a = actionOf(step)
      if (a.type === 'move' && game.seals.includes(a.to)) match.pendingSeals = [row.placements[seal++]]
      match = applyAction(match, a, () => assert.fail('缺少換印紀錄'))
    }
  }
  assert.fail('未取得足夠的公開盤面')
}

function measure(engine, game, key) {
  let depth = 0
  const copy = structuredClone(game)
  const start = performance.now()
  const action = engine(copy, rng(key), nodes, (d) => {
    assert.ok(Number.isInteger(d) && d > depth)
    depth = d
  })
  const ms = Math.round(performance.now() - start)
  assert.ok(legalActions(game).some((a) => isDeepStrictEqual(a, action)))
  return { depth, ms }
}

function summary(records) {
  const stats = (name) => {
    const a = records.map((r) => r[name]).sort((x, y) => x - y)
    const mean = a.reduce((s, x) => s + x, 0) / a.length
    return { mean: +mean.toFixed(3), median: (a[a.length / 2 - 1] + a[a.length / 2]) / 2 }
  }
  return {
    count: records.length,
    old: stats('old'),
    current: stats('current'),
    deeper: records.filter((r) => r.current > r.old).length,
    shallower: records.filter((r) => r.current < r.old).length,
  }
}

const results = {}
for (const variant of ['seals', 'classic']) {
  const records = positions(variant).map(({ game, ...pos }, i) => {
    const key = seed('depth', variant, pos.pair, pos.first, pos.ply)
    // Alternate which engine runs first on the timed sample.
    const run = (engine) => measure(engine, game, key)
    const [a, b] = timed && i % 2 ? [run(chooseMaster), run(old)].reverse() : [run(old), run(chooseMaster)]
    return { ...pos, old: a.depth, current: b.depth, ...(timed && { oldMs: a.ms, currentMs: b.ms }) }
  })
  assert.ok(
    records.some((r) => r.current > 0),
    '新版未回報完整深度，請檢查 onDepth 或提高節點預算',
  )
  results[variant] = {
    all: summary(records),
    fog: summary(records.filter((r) => r.covered)),
    open: summary(records.filter((r) => !r.covered)),
    records,
  }
}
console.log(JSON.stringify({ baseline, file, nodes, ...(timed && { timed }), results }))
