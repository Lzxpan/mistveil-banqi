// From a clone containing the v1.4 release. This test has its own seed
// namespace, record directory and game variants, separate from benchmark.mjs.
import assert from 'node:assert/strict'
import { execFileSync, fork } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { availableParallelism, cpus } from 'node:os'
import { join } from 'node:path'
import { gzipSync, gunzipSync } from 'node:zlib'
import { chooseAction } from '../src/game/ai.ts'
import { applyAction, createMatch, glyph, legalActions } from '../src/game/rules.ts'
import { actionOf, digest, json, jsonl, rng, seed } from './benchmark.mjs'
import { interval } from './benchmark-stats.mjs'

const baseline = 'dec271ad58c0c33a1f7d175b383b9ab76e400cee'
const variants = ['seals', 'classic']
const rivals = ['hard', 'normal']
const script = new URL(import.meta.url)
const benchmark = 'docs/ai-benchmark/v15'
const source = name => new URL('../src/game/' + name, script)

function hashes() {
  return Object.fromEntries(['ai.ts', 'hard.ts', 'rules.ts']
    .map(f => [f, digest(readFileSync(source(f)))]))
}

// Preserve the old candidate generator, evaluation and search exactly.
// Replace only the stop condition with a reproducible node limit. Do not
// execute code supplied by a benchmark data file or a configurable git ref.
async function opponent({ hard, normal }) {
  const read = file => execFileSync('git', ['show', baseline + ':src/game/' + file], { encoding:'utf8' })
  assert.equal(read('rules.ts'), readFileSync(source('rules.ts'), 'utf8'))
  const code = read('ai.ts')
  const stop = '++visited % 64 === 0 && performance.now() >= deadline'
  assert.ok(code.includes(stop))
  const fixed = code.replace(stop, '++visited > (hard ? ' + hard + ' : ' + normal + ')')
    .replace("'./rules.ts'", JSON.stringify(source('rules.ts').href))
  const encoded = Buffer.from(stripTypeScriptTypes(fixed)).toString('base64')
  return (await import('data:text/javascript;base64,' + encoded)).chooseAction
}

function games({ pairs, series }) {
  const jobs = []
  for (let pair = 1; pair <= pairs; pair++) {
    for (const variant of variants) {
      for (const rival of rivals) {
        const deck = seed('strength', series, variant, 'deck', pair)
        jobs.push({ variant, rival, pair, deck })
      }
    }
  }
  return jobs
}

function encode(a) {
  if (a.type === 'flip') return [a.second == null ? 'F' : 'D', a.at, a.second ?? -1]
  return [a.skill === 'swap' ? 'S' : a.skill === 'diagonal' ? 'X' : 'M', a.from, a.to]
}

function play(job, first, config, legacy) {
  const { variant, rival, pair, deck } = job
  let match = createMatch(first, rng(deck), variant, 'dual3')
  const steps = []
  while (!match.game.result) {
    const { game } = match
    const stream = rng(seed('strength', config.series, variant, 'decision', pair, steps.length))
    // Seat 1 is the challenger. Neither policy has access to the draw pile.
    const action = game.turn === 1
      ? chooseAction(game, 'hard', stream, { nodes: config.hard })
      : legacy(game, rival, stream)
    match = applyAction(match, action)
    steps.push(encode(action))
  }
  return { ...job, first, result: match.game.result, steps, history: digest(JSON.stringify(match.game.history)) }
}

// Probe the v1.2 archive, independent of the paired games above. In
// particular, always check every guaranteed block, not only sampled flips.
async function tactics(config) {
  const { replay } = await import('./benchmark-replay.mjs')
  const { defense } = await import('./benchmark-tactics.mjs')
  const { unique } = replay('docs/ai-benchmark')
  const legacy = await opponent(config)
  const counts = {}
  for (const { id, ply, match } of unique) {
    const { game } = match
    const actions = legalActions(game)
    const risk = defense(match, actions)
    const claims = a => a.type === 'move' && game.seals.includes(a.to)
    const opportunity = actions.some(claims)
    const checks = {}
    if (game.scores[game.turn] === 2 && opportunity) checks.win = claims
    if (risk?.category === 'guaranteed') checks.block = a => risk.chance(a) === 1
    if (game.history.at(-1)?.claimed != null && opportunity) checks.counter = claims
    if (!Object.keys(checks).length) continue
    const stream = () => rng(seed('probe', id, ply))
    const old = legacy(game, 'hard', stream())
    const hard = chooseAction(game, 'hard', stream(), { nodes:config.hard })
    for (const [kind, check] of Object.entries(checks)) {
      const count = counts[kind] ??= { total:0, old:0, hard:0 }
      count.total++
      if (check(old)) count.old++
      if (check(hard)) count.hard++
    }
  }
  return counts
}

async function run(config) {
  const todo = games(config)
  const rows = []
  const workers = Math.min(3, availableParallelism(), todo.length)
  const started = Date.now()
  const engine = hashes()
  await Promise.all(Array.from({ length: workers }, () => new Promise((resolve, reject) => {
    const worker = fork(script)
    const next = () => {
      if (todo.length) worker.send(todo.shift())
      else worker.disconnect()
    }
    worker.on('error', reject)
    worker.on('exit', code => code === 0 ? resolve() : reject(Error('Worker exit ' + code)))
    worker.on('message', pair => {
      if (pair) {
        rows.push(...pair)
        if (rows.length % 40 === 0) console.log(rows.length, '/', config.pairs * 8, Math.round((Date.now() - started) / 1000), 's')
      }
      next()
    })
    worker.send({ config })
  })))
  const probes = await tactics(config)
  assert.deepEqual(engine, hashes(), 'Engine changed during the run. Use a new sample.')
  const positions = new Map(games(config).map(({ variant, rival, pair }, i) => [[variant, rival, pair].join(), i]))
  const order = r => positions.get([r.variant,r.rival,r.pair].join()) * 2 + r.first
  rows.sort((a,b) => order(a) - order(b))
  const encoded = gzipSync(jsonl(rows), { level: 9 })
  const manifest = { config, baseline, engine, probes, workers, node: process.version, cpu: cpus()[0]?.model,
    elapsedSeconds: Math.round((Date.now() - started) / 1000), sha256: digest(encoded) }
  return { manifest, encoded }
}

function validate({ manifest, encoded }) {
  assert.equal(manifest.baseline, baseline)
  assert.equal(digest(encoded), manifest.sha256)
  const rows = gunzipSync(encoded).toString().trim().split('\n').map(line => JSON.parse(line))
  const jobs = games(manifest.config)
  assert.equal(rows.length, jobs.length * 2)
  const decks = new Set()
  for (const [i, job] of jobs.entries()) {
    for (const first of [0, 1]) {
      const { steps, result, history, ...metadata } = rows[2*i + first]
      assert.deepEqual(metadata, { ...job, first })
      let match = createMatch(first, rng(job.deck), job.variant, 'dual3')
      decks.add(match.deck.map(glyph).join(''))
      for (const step of steps) {
        const action = actionOf(step)
        assert.deepEqual(encode(action), step)
        match = applyAction(match, action)
      }
      assert.ok(match.game.result)
      assert.deepEqual(match.game.result, result)
      assert.equal(digest(JSON.stringify(match.game.history)), history)
    }
  }
  assert.equal(decks.size, variants.length * manifest.config.pairs)
  return rows
}

const points = row => row.result.winner ?? .5
const pct = score => (score * 100).toFixed(2) + '%'
function report(manifest, rows) {
  const { pairs, hard, normal, series } = manifest.config
  const missed = []
  const text = [
    '# 霧隱暗棋 1.5 高階 AI 配對測試', '',
    '這是固定搜尋節點的縮時實驗。它衡量指定預算下的決策，無法推算網頁版完整思考時間的勝率或真人對戰體感。', '',
    '| 玩法 | 新高階對手 | 勝／和／敗 | 得分率 | 配對 95% 區間 | 先手／後手得分率 | 平均手數 |',
    '|---|---|---|---|---|---|---|',
  ]
  for (const variant of variants) for (const rival of rivals) {
    const group = rows.filter(r => r.variant === variant && r.rival === rival)
    const rates = Array.from({ length: pairs }, (_, i) => (points(group[i*2]) + points(group[i*2+1])) / 2)
    const [score, low, high] = interval(rates, pairs)
    const name = (variant === 'classic' ? '經典' : '奪印') + '對' + (rival === 'hard' ? '舊高階' : '中階')
    if (score < (rival === 'hard' ? .6 : .65) || low <= .5) missed.push(name)
    const wdl = [1, .5, 0].map(value => group.filter(r => points(r) === value).length)
    const starts = [1, 0].map(s => pct(group.filter(r => r.first === s).reduce((sum, r) => sum + points(r), 0) / pairs))
    const plies = group.reduce((sum, r) => sum + r.steps.length, 0) / group.length
    text.push('| ' + [variant === 'classic' ? '經典' : '奪印', rival === 'hard' ? '1.4 高階' : '中階',
      wdl.join('／'), pct(score), pct(low) + ' 至 ' + pct(high), starts.join('／'), plies.toFixed(1)].join(' | ') + ' |')
  }
  text.push('', '實驗目標為對舊高階得分率至少 60%，對中階至少 65%，且各組配對區間下限均高於 50%。' +
    (missed.length ? missed.join('、') + '尚未達到上述條件。' : '本次縮時實驗的四組均符合上述條件。'))
  text.push('', '## 共同局面', '',
    '取 1.2 封存對局去重後的關鍵局面，兩版重新決策，使用和配對實驗相同的節點上限。穩擋須對所有可能翻子結果成立。當手反奪可有其他更佳選擇，比例不直接代表棋力。', '',
    '| 指標 | 1.4 高階 | 新高階 |', '|---|---|---|')
  for (const [key, name] of Object.entries({ win:'可拿第三印', block:'可穩擋第三印', counter:'可當手反奪印' })) {
    const count = manifest.probes[key]
    text.push('| ' + name + ' | ' + count.old + '/' + count.total + ' | ' + count.hard + '/' + count.total + ' |')
  }
  text.push('', '## 實驗方法', '',
    '- 採 ' + manifest.node + '、' + manifest.cpu + '，以 ' + manifest.workers + ' 個子程序分派牌序。',
    '- 每種玩法使用 ' + pairs + ' 副獨立牌序，同玩法的兩組共用牌序。每副固定席次、交換先手各打一局，共 ' + rows.length + ' 局、' + rows.reduce((s,r)=>s+r.steps.length,0) + ' 手。牌序依實際翻棋先後揭露。',
    '- 新高階在席次 1。勝得 1 分、和得半分、敗得 0 分。每副的兩局先取平均，再以牌序為單位重抽 10,000 次，列出第 2.5 與 97.5 百分位。各組分別估計，未做多重比較校正。',
    '- 新舊高階各 ' + hard + ' 個搜尋節點，中階 ' + normal + ' 個節點，按舊版 35 與 230 毫秒之比縮放。採各引擎的節點定義，每節點工作量、排序與前置成本可不同。',
    '- 舊高階與中階取自 ' + baseline + '，只將時間截止改為節點截止。實驗牌序與各手決策使用不同亂數串流，種子系列為 ' + series + '。',
    '- games.jsonl.gz 以 F、D、M、S、X 記錄單翻、雙照、走吃、移形、踏風，格號由 A1 的 0 逐列至 H4 的 31。run.json 保存環境與檔案雜湊。', '',
    '## 重現', '',
    '在含舊版本的 Git 工作目錄執行以下命令。第一行逐手重播封存棋譜與核對終局，第二行重測共同局面，第三行以相同種子和預算重跑引擎並輸出至全新目錄。', '',
    '```sh', 'node scripts/strength.mjs --verify ' + benchmark, 'node scripts/strength.mjs --probe ' + benchmark,
    'node scripts/strength.mjs --run scratch/recheck ' + hard + ' ' + pairs + ' ' + series, '```', '')
  return text.join('\n')
}

if (process.send) {
  const { config } = await new Promise(ok => process.once('message', ok))
  const legacy = await opponent(config)
  process.on('message', job => process.send([0,1].map(first => play(job, first, config, legacy))))
  process.send(null)
} else {
  const [mode = '--verify', dir = benchmark, budget = '1000', count = '100', series = 'v15-a'] = process.argv.slice(2)
  const file = name => join(dir, name)
  if (mode === '--probe') {
    const manifest = JSON.parse(readFileSync(file('run.json'), 'utf8'))
    assert.deepEqual(manifest.engine, hashes())
    assert.equal(manifest.baseline, baseline)
    const probes = await tactics(manifest.config)
    assert.deepEqual(probes, manifest.probes)
    console.log('已重測並核對共同局面', probes)
  } else if (mode === '--verify') {
    const encoded = readFileSync(file('games.jsonl.gz'))
    const manifest = JSON.parse(readFileSync(file('run.json'), 'utf8'))
    const rows = validate({ manifest, encoded })
    assert.equal(readFileSync(file('report.md'), 'utf8'), report(manifest, rows))
    console.log('已重播並核對', rows.length, '局')
  } else {
    assert.equal(mode, '--run')
    const hard = Number(budget)
    const pairs = Number(count)
    assert.ok(Number.isSafeInteger(hard) && hard > 0 && Number.isSafeInteger(pairs) && pairs > 0)
    assert.match(series, /^[a-zA-Z0-9-]+$/)
    mkdirSync(dir, { recursive:true })
    assert.ok(!existsSync(file('run.json')), '請使用全新的輸出目錄')
    const { manifest, encoded } = await run({ pairs, series, hard, normal: Math.max(1, Math.round(hard * 35 / 230)) })
    const rows = validate({ manifest, encoded })
    const summary = report(manifest, rows)
    writeFileSync(file('games.jsonl.gz'), encoded, { flag:'wx' })
    writeFileSync(file('run.json'), json(manifest), { flag:'wx' })
    writeFileSync(file('report.md'), summary, { flag:'wx' })
    console.log(summary)
  }
}
