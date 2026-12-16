import assert from 'node:assert/strict'
import { join } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import { applyAction, createMatch, glyph } from '../src/game/rules.ts'
import { actionOf, digest, engine, groups, json, jsonl, pairCount, parallel, rng, rootSeed, seed } from './benchmark.mjs'

const load = (out, name) => readFileSync(join(out, name), 'utf8')
const key = row => row.id + '/' + row.ply
const signature = game => digest(JSON.stringify(game))

function readRows(out, name, hash) {
  const raw = load(out, name)
  assert.equal(digest(raw), hash, '紀錄雜湊不符 ' + name)
  return raw.trim().split('\n').map(line => JSON.parse(line))
}

export function verifyStep(match, step) {
  assert.equal(step.length, 4)
  assert.ok(step.slice(1).every(Number.isSafeInteger) && step[3] >= 0)
  if (step[0] === 'F') assert.equal(step[2], -1)
  return applyAction(match, actionOf(step))
}

// Rebuild every pre-move position from the recorded seed and verify the full
// public history, including actual reveals, captures and moving seals.
export function replay(out) {
  const raw = load(out, 'run.json')
  const manifest = JSON.parse(raw)
  // Pin the archived 1.2 manifests, including all data hashes. New experiments
  // still have to use the current engine. Replay never calls chooseAction.
  if (digest(raw) !== '3184883e3e4bfcec84022599b7e8dc9016601e63f25b40ce08db39f69b2e98f6') {
    assert.equal(manifest.engine['ai.ts'], engine()['ai.ts'])
  }
  if (manifest.engine['rules.ts'] !== engine()['rules.ts']) console.warn('規則檔已變動，將按原始種子逐手核對全部棋譜與終局雜湊。')
  assert.deepEqual(manifest.groups, groups)
  assert.equal(manifest.pairCount, pairCount)
  assert.equal(manifest.rootSeed, rootSeed)
  const games = [], unique = new Map()
  const decks = new Map()
  for (const [group, seats] of groups.entries()) {
    const name = seats.join('-') + '.jsonl'
    const rows = readRows(out, name, manifest.hashes[name])
    assert.equal(rows.length, 2 * pairCount)
    for (const [i, row] of rows.entries()) {
      const pair = Math.floor(i / 2) + 1
      const first = i % 2
      assert.deepEqual(row.seats, seats)
      assert.equal(row.id, [group, pair, first].join('-'))
      assert.equal(row.pair, pair)
      assert.equal(row.first, first)
      assert.equal(row.deckSeed, seed('deck', pair))
      let match = createMatch(first, rng(row.deckSeed), 'seals', 'dual3')
      assert.equal(row.deck, match.deck.map(glyph).reverse().join(''))
      if (!decks.has(pair)) decks.set(pair, row.deck)
      assert.equal(decks.get(pair), row.deck)
      const positions = []
      for (const [ply, step] of row.steps.entries()) {
        const hash = signature(match.game)
        if (!unique.has(hash)) unique.set(hash, { id: row.id, ply, match })
        const next = verifyStep(match, step)
        positions.push({ match, next, step, source: unique.get(hash) })
        match = next
      }
      assert.ok(match.game.result)
      assert.deepEqual(match.game.result, row.result)
      assert.deepEqual(match.game.scores, row.scores)
      assert.equal(digest(JSON.stringify(match.game.history)), row.historyHash)
      games.push({ ...row, group, positions })
    }
  }
  assert.equal(new Set(decks.values()).size, pairCount)
  return { manifest, games, unique: [...unique.values()] }
}

export async function probe(out) {
  const { unique, manifest } = replay(out)
  assert.equal(manifest.engine['ai.ts'], engine()['ai.ts'])
  console.log('去重後可達局面', unique.length)
  const started = new Date().toISOString()
  // The workers never receive an actual draw pile. All three policies act
  // independently on the same legal public state under the same decision seed.
  const jobs = unique.map(({ id, ply, match }) => ({ id, ply, game: match.game }))
  const { results, workers } = await parallel(jobs, true)
  const decisions = new Map(results.map(row => [key(row), row]))
  const hashes = {}
  for (let g = 0; g < groups.length; g++) {
    const name = 'probe-' + groups[g].join('-') + '.jsonl'
    const content = jsonl(jobs.filter(j => j.id.startsWith(g + '-')).map(j => decisions.get(key(j))))
    hashes[name] = digest(content)
    writeFileSync(join(out, name), content, { flag: 'wx' })
  }
  writeFileSync(join(out, 'probe.json'), json({ engine: engine(), started, workers, finished: new Date().toISOString(),
    hashes, count: unique.length }), { flag: 'wx' })
}

export function readProbes(out, unique) {
  const raw = load(out, 'probe.json')
  const meta = JSON.parse(raw)
  if (digest(raw) !== '43706079e69422765e1e768c93d599cac1adca989c0b24376469662a5ad1d365') {
    assert.deepEqual(meta.engine, engine())
  }
  const rows = groups.flatMap(group => {
    const filename = 'probe-' + group.join('-') + '.jsonl'
    return readRows(out, filename, meta.hashes[filename])
  })
  assert.equal(rows.length, unique.length)
  assert.equal(rows.length, meta.count)
  for (const [i, row] of rows.entries()) {
    assert.equal(key(row), key(unique[i]))
    assert.equal(row.decisions.length, 3)
    for (const step of row.decisions) verifyStep(unique[i].match, step)
    unique[i].decisions = row.decisions
  }
  return meta
}

const square = i => 'ABCDEFGH'[i % 8] + (1 + Math.floor(i / 8))
export function notation([kind, from, to]) {
  if (kind === 'F') return '翻 ' + square(from)
  if (kind === 'D') return '雙照 ' + square(from) + '、' + square(to)
  return ({ M: '走', S: '移形', X: '踏風' })[kind] + ' ' + square(from) + '→' + square(to)
}

export function showGame(out, id) {
  const { games, unique } = replay(out)
  const row = games.find(g => g.id === id)
  assert.ok(row, '請指定一個有效的對局 ID，如 0-13-0')
  readProbes(out, unique)
  console.log(row.id, row.seats.join(' / '), '先手', row.seats[row.first], '牌序', row.deck)
  for (const [ply, { step, next, source }] of row.positions.entries()) {
    const move = next.game.history.at(-1)
    const pieces = glyph(move.piece) + (move.secondPiece ? glyph(move.secondPiece) : '')
    const taken = move.captured ? '吃' + glyph(move.captured) : ''
    const scored = move.claimed != null ? '奪印 ' + square(move.claimed) : ''
    console.log('已下', ply, '手，共同局面候選（初／中／高）', source.decisions.map(notation).join('／'))
    console.log('實戰第', ply + 1, '手', row.seats[move.seat], notation(step), pieces, taken, scored, next.game.scores.join('−'))
  }
  console.log('終局', row.result.reason, row.result.winner == null ? '和棋' : row.seats[row.result.winner] + ' 勝')
}
