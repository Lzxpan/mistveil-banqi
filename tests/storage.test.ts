import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { applyAction, createMatch, isLegacy, positionKey, winScore, type Match, type Seat } from '../src/game/rules.ts'
import { blankStats, freshGame, getPractice, savePractice, upgradeProgress, type Local } from '../src/game/storage.ts'
import { advanceLocal, computerReply, decideDraw, drawCooldown, replay, rollLocal } from '../src/game/table.ts'

function mockStorage(t: TestContext, name: 'sessionStorage' | 'localStorage') {
  const original = Object.getOwnPropertyDescriptor(globalThis, name)
  const values = new Map<string, string>()
  const value = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, data: string) => values.set(key, data),
    removeItem: (key: string) => values.delete(key),
  }
  Object.defineProperty(globalThis, name, { configurable: true, value })
  t.after(() => {
    if (original) Object.defineProperty(globalThis, name, original)
    else Reflect.deleteProperty(globalThis, name)
  })
  return value
}

function oldLobby(): Local {
  const current = freshGame('hard')
  current.match = createMatch(0, () => .1, 'seals', 'dual3')
  delete current.match.game.ruleset
  return current
}

test('舊檔只升級未擲骰的大廳，三印和經典戰績保留，五印從零開始，重讀不重複搬移', () => {
  const current = oldLobby()
  const stats = blankStats()
  stats.legacy.draw = 2
  stats.normal.win = 6
  stats.online.lose = 4
  const classicStats = blankStats()
  classicStats.hard.win = 5
  const previous = { game: current.match.game, id: 'before', level: current.level, dice: null }
  const old = { current, previous, stats, classicStats, serial: 12 }
  const next = upgradeProgress(old)
  assert.equal(next.current.id, current.id)
  assert.equal(next.current.revision, current.revision + 1)
  assert.equal(next.current.level, 'hard')
  assert.equal(winScore(next.current.match.game), 5)
  assert.equal(next.current.match.game.seals.length, 1)
  assert.deepEqual(next.previous, previous)
  assert.ok(isLegacy(next.previous!.game))
  assert.deepEqual(next.classicStats, classicStats)
  assert.deepEqual(next.dualStats, stats)
  assert.deepEqual(next.stats, blankStats())
  assert.equal(next.serial, 13)
  next.stats.easy.win++
  assert.equal(upgradeProgress(next), next)
  assert.equal(next.dualStats.easy.win, 0)
})

test('三個舊戰績分區各自新增宗師欄，不重置舊局、難度、戰績或棋譜', () => {
  const current = freshGame('hard')
  const previous = { game: current.match.game, id: 'old', level: current.level, dice: null }
  const { master, ...stats } = blankStats()
  stats.hard.win = 5
  const old = { current, previous, stats, dualStats: structuredClone(stats), classicStats: structuredClone(stats), serial: 7 }
  const next = upgradeProgress(old)
  assert.equal(next.serial, 8)
  assert.equal(next.current, current)
  assert.equal(next.previous, previous)
  for (const key of ['stats', 'dualStats', 'classicStats'] as const) {
    assert.deepEqual(next[key], { ...stats, master })
  }
  next.classicStats.master.win++
  assert.equal(next.stats.master.win, 0)
  assert.equal(next.dualStats.master.win, 0)
  assert.equal(upgradeProgress(next), next)
  assert.equal(next.classicStats.master.win, 1)
})

test('宗師練習局可保留本局和下局難度', t => {
  mockStorage(t, 'sessionStorage')
  const local = freshGame('master')
  assert.equal(savePractice(local), '')
  assert.deepEqual(getPractice(), local)
})

test('首擲同點、進行中舊局及經典對戰不更換牌局或版本', () => {
  const tied = oldLobby()
  tied.dice = { attempt: 1, rolls: [{ faces: [1, 6], at: 0 }, { faces: [3, 4], at: 0 }] }
  const played = oldLobby()
  played.opening = false
  played.dice = null
  played.match = applyAction(played.match, { type: 'flip', at: 9 })
  for (const current of [tied, played, freshGame('normal', 'classic')]) {
    const upgraded = upgradeProgress({ current, previous: null, stats: blankStats(), serial: 1 })
    assert.deepEqual(upgraded.current, current)
    assert.deepEqual(upgraded.classicStats, blankStats())
  }
})

test('首擲鎖定對手和我方角色，改偏好後同點重擲仍維持原角色', t => {
  const storage = mockStorage(t, 'localStorage')
  storage.setItem('mist-appearance-v1', JSON.stringify({ avatarId: 'hu', opponentId: 'ling' }))
  const initial = freshGame()
  const rolled = rollLocal(initial, 1000)
  assert.equal(rolled.avatarId, 'hu')
  assert.equal(rolled.opponentId, 'ling')
  storage.setItem('mist-appearance-v1', JSON.stringify({ avatarId: 'che', opponentId: 'yan' }))
  rolled.dice = { attempt: 1, rolls: [{ faces: [2, 2], at: 1000 }, { faces: [3, 1], at: 1000 }] }
  const again = rollLocal(rolled, 10000)
  assert.equal(again.dice?.attempt, 2)
  assert.equal(again.avatarId, 'hu')
  assert.equal(again.opponentId, 'ling')
  assert.equal(rollLocal(initial, 10000).opponentId, 'yan')
})

test('剛奪印即投降與正常奪印終局，練習存檔和重播各自保留原本亮印數目', t => {
  mockStorage(t, 'sessionStorage')
  const local: Local = { ...freshGame(), opening: false, dice: null, opponentId: 'ling', avatarId: 'hu' }
  const load = (match: Match) => {
    assert.equal(savePractice({ ...local, match }), '')
    const saved = getPractice()
    assert.deepEqual(saved, { ...local, match })
    return saved!.match.game
  }
  let start = createMatch(0, () => 0)
  start = applyAction(start, { type: 'flip', at: 1 })
  start = applyAction(start, { type: 'flip', at: 2 })
  const move = { type: 'move', from: 1, to: 0, skill: 'swap' } as const
  const taken = applyAction(start, move, () => .83)
  const end = load(computerReply(taken, undefined, true))
  assert.equal(end.seals.length, 1)
  assert.deepEqual(replay(end, end.history.length).game, end)
  start.game.scores[0] = 4
  assert.deepEqual(load(applyAction(start, move)).seals, [])
})

function deadlock(turn: Seat): Local {
  const local = freshGame('normal', 'classic')
  local.opening = false
  local.dice = null
  local.match.deck = []
  const { game } = local.match
  game.turn = turn
  game.board.fill(null)
  game.board[0] = { side: 'red', rank: 'guard' }
  game.board[31] = { side: 'black', rank: 'guard' }
  game.sides = ['red', 'black']
  game.quiet = 24
  game.repetitions = { [positionKey(game)]: 1 }
  return local
}

test('我方主動提和時，電腦同意不多走一步，拒絕不換手，未輪到或擲骰中不得送出', () => {
  const opening = freshGame()
  const cpu = deadlock(1)
  assert.equal(decideDraw(opening, 'offer'), opening)
  assert.equal(decideDraw(cpu, 'offer'), cpu)
  const fresh = { ...opening, opening: false, dice: null }
  const rejected = decideDraw(fresh, 'offer')
  assert.equal(rejected.match, fresh.match)
  assert.equal(drawCooldown(rejected), 12)
  assert.equal(rejected.lastDrawPly, 0)
  assert.equal(decideDraw(rejected, 'offer'), rejected)
  assert.equal(decideDraw(rejected, 'accept'), rejected)
  const human = deadlock(0)
  const result = decideDraw(human, 'offer')
  assert.deepEqual(result.match.game.result, { winner: null, reason: 'agreement' })
  assert.equal(result.match.game.history, human.match.game.history)
  assert.equal(result.match.game.turn, 0)
  assert.equal(result.drawOffer, false)
  assert.equal(decideDraw(result, 'offer'), result)
})

test('電腦先走才提和，練習重整可回覆，接受不增手數，拒絕或直接走棋撤掉提示', t => {
  mockStorage(t, 'sessionStorage')
  const local = deadlock(1)
  const next = computerReply(local.match, { type: 'move', from: 31, to: 30 })
  const offered = advanceLocal(local, next, true)
  assert.equal(offered.drawOffer, true)
  assert.equal(offered.lastDrawPly, 1)
  assert.equal(offered.match.game.turn, 0)
  assert.equal(advanceLocal(local, next).drawOffer, false)
  assert.equal(decideDraw(offered, 'offer'), offered)
  assert.equal(savePractice(offered), '')
  const restored = getPractice()!
  assert.deepEqual(restored, offered)
  const accepted = decideDraw(restored, 'accept')
  assert.equal(accepted.match.game.history.length, 1)
  assert.deepEqual(accepted.match.game.result, { winner: null, reason: 'agreement' })
  assert.equal(accepted.drawOffer, false)
  assert.equal(decideDraw(accepted, 'accept'), accepted)
  const declined = decideDraw(restored, 'decline')
  assert.equal(declined.drawOffer, false)
  assert.equal(declined.match, restored.match)
  assert.equal(drawCooldown(declined), 12)
  assert.equal(decideDraw(declined, 'accept'), declined)
  const played = advanceLocal(restored, applyAction(restored.match, { type: 'move', from: 0, to: 1 }))
  assert.equal(played.drawOffer, false)
  assert.equal(drawCooldown(played), 11)
  assert.equal(played.match.game.result, null)
})

test('共用提和間隔含第十二手，電腦落子使局面改變或終局不提示', () => {
  let ongoing: Local = { ...deadlock(0), lastDrawPly: 0 }
  for (let i = 0; i < 6; i++) {
    assert.equal(decideDraw(ongoing, 'offer'), ongoing)
    ongoing = advanceLocal(ongoing, applyAction(ongoing.match, { type: 'move', from: i, to: i + 1 }))
    assert.equal(drawCooldown(ongoing), 11 - 2 * i)
    const reply = computerReply(ongoing.match, { type: 'move', from: 31 - i, to: 30 - i })
    ongoing = advanceLocal(ongoing, reply, true)
    assert.equal(ongoing.drawOffer, i === 5)
  }
  assert.equal(drawCooldown(ongoing), 12)
  const fresh = freshGame('normal', 'classic')
  const once = applyAction(fresh.match, { type: 'flip', at: 0 })
  const twice = applyAction(once, { type: 'flip', at: 1 })
  assert.equal(advanceLocal({ ...fresh, opening: false, match: once }, twice, true).drawOffer, false)
  const local = deadlock(1)
  local.match.game.quiet = 59
  const ended = advanceLocal(local, computerReply(local.match, { type: 'move', from: 31, to: 30 }), true)
  assert.deepEqual(ended.match.game.result, { winner: null, reason: 'quiet' })
  assert.equal(ended.drawOffer, false)
})
