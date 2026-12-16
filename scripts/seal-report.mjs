import assert from 'node:assert/strict'
import { winningSealThreats } from '../src/game/rules.ts'
import { formatMove, levels, position, skillIds } from '../src/game/table.ts'
import { groups, rng, seed } from './benchmark.mjs'

export function measure(row, states) {
  const result = states.at(-1).result
  const stats = { group: row.group, pair: row.pair, first: row.first, policy: row.policy,
    plies: states.length - 1, seals: Number(result.reason === 'seals'),
    repetition: Number(result.reason === 'repetition'), quiet: Number(result.reason === 'quiet'),
    elimination: Number(result.reason === 'elimination'), blocked: Number(result.reason === 'blocked'),
    placements: row.placements.length, eligible: 0, direct: 0, available: 0, redraw: 0, still: 0,
    behind: 0, comeback: 0, skills: Object.fromEntries(skillIds.map(id => [id, { used: 0, late: 0, won: 0 }])) }
  for (const { ply, first, final } of row.placements) {
    const game = states[ply]
    assert.equal(game.seals[0], final)
    if (game.scores[game.turn] !== 4) continue
    stats.eligible++
    const immediate = winningSealThreats(game, game.turn).length > 0
    if (immediate) stats.available++
    if (first !== final) {
      stats.redraw++
      if (immediate) stats.still++
    }
    if (states[ply + 1].result?.reason === 'seals') {
      assert.ok(immediate)
      assert.equal(states[ply + 1].history.at(-1).claimed, final)
      stats.direct++
    }
  }
  for (const seat of [0, 1]) {
    const fell = states.find(g => g.scores[1 - seat] - g.scores[seat] >= 2)
    if (fell) stats.behind++
    const used = states.at(-1).used[seat]
    // The skill reserve only shrinks. Count each side at most once, even if
    // several skills were spent after first falling behind by two.
    const late = fell ? used.filter(id => !fell.used[seat].includes(id)) : []
    const won = result.winner === seat
    if (won && late.length) stats.comeback++
    for (const id of used) {
      stats.skills[id].used++
      if (late.includes(id)) {
        stats.skills[id].late++
        if (won) stats.skills[id].won++
      }
    }
  }
  return stats
}

const sum = (rows, key) => rows.reduce((n, row) => n + row[key], 0)
function quantile(sorted, q) {
  const h = q * (sorted.length - 1)
  const i = Math.floor(h)
  return sorted[i] + (h - i) * (sorted[Math.ceil(h)] - sorted[i])
}

function metrics(rows) {
  const lengths = Float64Array.from(rows, r => r.plies).sort()
  const behind = sum(rows, 'behind')
  return {
    direct: 100 * sum(rows, 'direct') / rows.length,
    median: quantile(lengths, .5), p95: quantile(lengths, .95),
    repetition: 100 * sum(rows, 'repetition') / rows.length,
    comeback: behind ? 100 * sum(rows, 'comeback') / behind : NaN,
  }
}

const gates = {
  direct: ['直接第五印率', '上端 < 0 百分點', (lo, hi) => hi < 0],
  median: ['手數中位數', '上端 ≤ +3 手', (lo, hi) => hi <= 3],
  p95: ['手數 P95', '上端 ≤ +10 手', (lo, hi) => hi <= 10],
  repetition: ['三次重複率', '上端 ≤ +2 百分點', (lo, hi) => hi <= 2],
  comeback: ['棋術翻盤率', '下端 ≥ −3 百分點', lo => lo >= -3],
}

export function paired(rows, draws = 10_000) {
  const groups = new Map()
  for (const r of rows) {
    if (!groups.has(r.group)) groups.set(r.group, new Map())
    const decks = groups.get(r.group)
    if (!decks.has(r.pair)) decks.set(r.pair, { A: [], B: [] })
    decks.get(r.pair)[r.policy].push(r)
  }
  const strata = [...groups.values()].map(group => [...group.values()])
  const blocks = strata.flat()
  for (const block of blocks) {
    for (const arm of ['A', 'B']) assert.deepEqual(block[arm].map(g => g.first).sort(), [0, 1])
  }
  const random = rng(seed('single5-reroll-v1', 'bootstrap'))
  const distributions = Object.fromEntries(Object.keys(gates).map(k => [k, []]))
  const sampled = []
  for (let i = 0; i < draws; i++) {
    sampled.length = 0
    for (const group of strata) {
      for (let j = 0; j < group.length; j++) sampled.push(group[Math.floor(random() * group.length)])
    }
    const a = metrics(sampled.flatMap(b => b.A))
    const b = metrics(sampled.flatMap(b => b.B))
    for (const k in gates) distributions[k].push(b[k] - a[k])
  }
  const a = metrics(rows.filter(r => r.policy === 'A'))
  const b = metrics(rows.filter(r => r.policy === 'B'))
  const report = {}
  for (const k in gates) {
    const sorted = distributions[k].sort((x, y) => x - y)
    const lo = quantile(sorted, .025), hi = quantile(sorted, .975)
    // With zero repetitions a bootstrap can only return [0, 0]. Also test
    // a two-sided exact zero-event upper bound on whole independent decks.
    const upper = k === 'repetition' && !a[k] && !b[k] ? 100 * (1 - .025 ** (1 / blocks.length)) : hi
    const pass = sorted.every(Number.isFinite) && gates[k][2](lo, upper)
    report[k] = { a: a[k], b: b[k], delta: b[k] - a[k], lo, hi, upper, pass }
  }
  return report
}

const number = n => Number(n.toFixed(2))
const percent = (n, d) => n + '/' + d + (d ? '（' + number(n / d * 100) + '%）' : '（無樣本）')
const arm = (samples, policy) => samples.filter(r => r.policy === policy)
const line = fields => '| ' + fields.join(' | ') + ' |'

export function study(rows, replay) {
  const samples = rows.map(row => measure(row, replay(row)))
  const results = paired(samples)
  const pass = Object.values(results).every(r => r.pass)
  const text = [
    '# 五印決勝重抽實驗 · 引擎配對對照', '',
    'A 沿用 2.0.0。B 只在奪印後換出的印讓下一手已有四印的一方能直接取勝時，排除該格再抽一次。有其他候選格才重抽，第二抽照用。',
    '',
    '共 ' + rows.length + ' 局、' + sum(samples, 'plies') + ' 手。' +
      (pass ? '引擎資料通過五項門檻，仍須另看實玩及防守案例。' : '引擎資料未通過全部門檻，建議保留 A。'),
    '本實驗不調整正式規則、棋力或先手待遇。', '',
    '## B 減 A 的配對差異', '',
    '| 項目 | A | B | 差 | 95% 配對區間 | 預設門檻 | 判定 |',
    '|---|---:|---:|---:|---:|---|---|',
  ]
  for (const [k, r] of Object.entries(results)) {
    const [name, threshold] = gates[k]
    const unit = name.endsWith('率') ? '%' : ''
    text.push(line([name, number(r.a) + unit, number(r.b) + unit, number(r.delta),
      number(r.lo) + ' 至 ' + number(r.hi), threshold, r.pass ? '通過' : '未通過']))
  }
  text.push('', '比率的差與區間單位為百分點。依難度組別分層，每組 100 副獨立牌序。每次在各組內有放回地抽 100 副，每副留齊兩個先手順序及兩套規則。重抽 10,000 次，逐次重算比率與手數分位數，再取差的第 2.5 與 97.5 百分位。所有分位數採線性內插（Type 7）。')
  if (results.repetition.upper !== results.repetition.hi) {
    text.push('', '兩組均未觀察到三次重複，重抽區間也只能得到 0 至 0，無法證明風險為零。另以 300 副獨立牌序中「任一局重複」的零事件上界保守檢查，95% 雙側區間上端 1 − 0.025^(1/300) 約為 ' +
      number(results.repetition.upper) + '%。單局重複率增幅不會超過整副發生率。')
  }
  text.push('', '## 第五印收局', '',
    '主指標計算對手剛奪印、新印出現、下一手立即奪下第五印的局數，占所有完整終局的比率。有效換印指奪印後對局仍在進行，且下一手玩家已四印。可直接奪印依換印後的公開合法走法判定，每次換印至多計一次。', '',
    '| 組別 | 規則 | 直接／所有局 | 直接／第五印終局 | 直接／有效換印 | 有效／全部換印 | 可直接奪印 | 可奪未走 | 重抽 | 重抽後仍可奪 |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|')
  for (const [g, seats] of [...groups, null].entries()) for (const policy of ['A', 'B']) {
    const rows = arm(samples, policy).filter(r => !seats || r.group === g)
    const count = key => sum(rows, key)
    const d = count('direct')
    text.push(line([seats?.map(s => levels[s]).join('對') ?? '合計', policy,
      percent(d, rows.length), percent(d, count('seals')), percent(d, count('eligible')),
      count('eligible') + '/' + count('placements'), count('available'), count('available') - d, count('redraw'), count('still')]))
  }
  text.push('', '| 規則 | 第五印 | 吃光 | 困斃 | 三次重複 | 60 手未翻未吃 | 最大手數 |',
    '|---|---:|---:|---:|---:|---:|---:|')
  for (const policy of ['A', 'B']) {
    const rows = arm(samples, policy)
    text.push(line([policy, ...['seals','elimination','blocked','repetition','quiet'].map(k => sum(rows, k)), Math.max(...rows.map(r => r.plies))]))
  }
  text.push('', '## 棋術翻盤', '',
    '以曾落後至少兩印的方次為分母。該方在首次落後兩印後用過棋術，最後贏得整局才算翻盤。多種棋術合計時每方去重，分項可重疊。棋術與逆轉同局出現，不能推論因果。', '',
    '| 規則 | 棋術翻盤 | 雙照 | 移形 | 踏風 |',
    '|---|---:|---:|---:|---:|')
  for (const policy of ['A', 'B']) {
    const rows = arm(samples, policy)
    text.push(line([policy, percent(sum(rows, 'comeback'), sum(rows, 'behind')),
      ...skillIds.map(id => ['used', 'late', 'won'].map(k => sum(rows.map(r => r.skills[id]), k)).join('／'))]))
  }
  const sample = rows.find(r => r.policy === 'B' && r.placements.some(p => p.first !== p.final))
  text.push('', '各棋術欄依序為全部使用方次／落後兩印後使用方次／使用後翻盤方次。', '',
    '## 重現與限制', '',
    '- 每組固定席次，交換先手，同牌序各跑 A、B。每副的第一枚印、每次換印首抽與備抽、每席每次決策均按獨立鍵取亂數，B 多抽一次不會推移後續首抽。牌序依實際翻開順序發出，未事先綁定格位。AI 只接收公開盤面。',
    '- 初階使用原策略。中階 500 節點、高階 1,000 節點，兩套規則共用原有走法與評估，僅真實落子換印時套用實驗條件。這是固定預算的引擎對照，不經計時的認輸與提和流程。瀏覽器實玩、回歸棋譜、故障測試均分開計數。',
    '- run.json 記錄種子、預算、引擎雜湊與資料摘要。games.jsonl.gz 每行為一局，ID 依序是組別、牌序號、先手席、規則。deckSeed、sealSeed、decisionSeed 分流。initial 是首印，placements 逐筆記錄手數、首抽格及採用格，0 到 31 從 A1 逐列至 H4。steps 的 F、D、M、S、X 分別是翻棋、雙照、一般走吃、移形與踏風。',
    '- 以下依序核驗資料與報告、用已記錄的換印結果逐手回看、重新模擬到新目錄。重播不重抽。', '',
    '```sh',
    'node scripts/seal-study.mjs --verify',
    'node scripts/seal-study.mjs --replay docs/seal-study/engine ' + sample.id,
    'node scripts/seal-study.mjs --run scratch/new-seal-study',
    '```', '')
  return text.join('\n')
}

export function showGame(row, replay) {
  assert.ok(row, '找不到這局棋譜')
  const states = replay(row)
  console.log(row.id, '首印', position(row.initial))
  for (const [ply, state] of states.entries()) {
    if (!ply) continue
    const placement = row.placements.find(p => p.ply === ply)
    const moved = placement ? ' 新印 ' + position(placement.final) : ''
    console.log(ply, formatMove(state.history.at(-1)), state.scores.join('：') + moved)
  }
  console.log(row.result)
}
