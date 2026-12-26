import type { DiceState } from '../protocol.ts'
import type { Difficulty } from './ai.ts'
import { createMatch, isLegacy, RANKS, type Game, type Match, type Piece, type Variant } from './rules.ts'

export type Totals = { win: number, draw: number, lose: number }
export type Stats = Record<Difficulty | 'legacy' | 'online', Totals>
type Players = { opponentId?: string, avatarId?: string }
export type Previous = Players & { game: Game, dice: DiceState | null, level: Difficulty | null, id: string }
export type Local = Players & {
  id: string
  revision: number
  match: Match
  dice: DiceState | null
  opening: boolean
  level: Difficulty
  nextLevel: Difficulty
  legacy: boolean
  drawOffer?: boolean
  lastDrawPly?: number
}
export type Progress = {
  current: Local
  previous: Previous | null
  stats: Stats
  dualStats: Stats
  classicStats: Stats
  // Also changes on online results, which do not invalidate a solo move.
  serial: number
}

import { account, native } from '../account.ts'
const PRACTICE = 'mist-practice-v2'
export const CHANNEL = 'mist-banqi-v2'
export const unavailable = '無法儲存正式進度，已切換為練習局。'
const temporary = '目前只能在此頁遊玩，重新整理將失去練習進度。'
const blankTotals = (): Totals => ({ win: 0, draw: 0, lose: 0 })
export const blankStats = (): Stats => ({
  easy: blankTotals(), normal: blankTotals(), hard: blankTotals(), master: blankTotals(),
  legacy: blankTotals(), online: blankTotals(),
})

function uniqueId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, n => n.toString(16).padStart(2, '0')).join('')
}

export function freshGame(level: Difficulty = 'normal', variant: Variant = 'seals'): Local {
  return {
    id: uniqueId(), revision: 0, match: createMatch(0, undefined, variant), opening: true,
    dice: { attempt: 1, rolls: [null, null] }, level, nextLevel: level, legacy: false,
  }
}

export function beforeFirstRoll(local: Local) {
  return local.opening && !local.dice?.rolls[0] && !local.match.game.history.length
}

export function sameVersion(a: Local, b: Local) {
  return a.id === b.id && a.revision === b.revision
}

function previousOf(local: Local): Previous {
  return {
    id: local.id, game: local.match.game, dice: local.dice, level: local.legacy ? null : local.level,
    opponentId: local.opponentId, avatarId: local.avatarId,
  }
}

function validLevel(value: unknown): value is Difficulty {
  return value === 'easy' || value === 'normal' || value === 'hard' || value === 'master'
}

function validPiece(p: Piece) {
  return p && (p.side === 'red' || p.side === 'black') && RANKS.includes(p.rank)
}

function sealCount(game: Game) {
  if (game.variant === 'classic') return 0
  if (isLegacy(game)) return 2
  // A resignation after a claim still has the square drawn on that move.
  if (game.history.at(-1)?.claimed == null || !game.result) return 1
  return ['seals', 'elimination', 'blocked', 'repetition', 'quiet'].includes(game.result.reason) ? 0 : 1
}

function validMatch(match: Match) {
  const game = match?.game
  const square = (at: number) => Number.isInteger(at) && at >= 0 && at < 32
  return game && (game.turn === 0 || game.turn === 1) &&
    Array.isArray(game.board) && game.board.length === 32 &&
    game.board.every(c => c === null || c === 'hidden' || validPiece(c)) &&
    Array.isArray(match.deck) && match.deck.length === game.board.filter(c => c === 'hidden').length &&
    match.deck.every(validPiece) && Array.isArray(game.history) &&
    game.history.every(m => m?.action && (m.action.type === 'flip' || m.action.type === 'move') && validPiece(m.piece)) &&
    (game.variant === undefined || game.variant === 'seals' || game.variant === 'classic') &&
    (game.ruleset === undefined || game.ruleset === 'dual3' || game.ruleset === 'single5') &&
    Array.isArray(game.seals) && game.seals.every(square) && game.seals.length === sealCount(game) &&
    (match.pendingSeals === undefined || (Array.isArray(match.pendingSeals) && match.pendingSeals.every(square))) &&
    [game.scores, game.used, game.sides].every(a => Array.isArray(a) && a.length === 2) &&
    game.used.every(Array.isArray)
}

function validDice(dice: DiceState) {
  return Number.isSafeInteger(dice?.attempt) && dice.attempt > 0 &&
    Array.isArray(dice.rolls) && dice.rolls.length === 2 &&
    dice.rolls.every(r => r === null || (Array.isArray(r?.faces) && r.faces.length === 2 &&
      r.faces.every(n => Number.isInteger(n) && n >= 1 && n <= 6) && Number.isFinite(r.at))) &&
    (dice.rolls[0] === null) === (dice.rolls[1] === null)
}

function validLocal(s: Local) {
  return typeof s?.id === 'string' && Number.isSafeInteger(s.revision) && validMatch(s.match) &&
    typeof s.opening === 'boolean' && (s.dice ? validDice(s.dice) : !s.opening) &&
    validLevel(s.level) && validLevel(s.nextLevel) && typeof s.legacy === 'boolean' &&
    (s.drawOffer === undefined || typeof s.drawOffer === 'boolean') &&
    (s.lastDrawPly === undefined || (Number.isSafeInteger(s.lastDrawPly) && s.lastDrawPly >= 0)) &&
    (s.opponentId === undefined || typeof s.opponentId === 'string') &&
    (s.avatarId === undefined || typeof s.avatarId === 'string')
}

// A first throw (even a tie) locks the old game. Unplayed lobbies can adopt
// the new rules without changing the selected difficulty or losing a move.
function upgradeLobby(local: Local): Local {
  return beforeFirstRoll(local) && !local.match.game.result && isLegacy(local.match.game)
    ? { ...local, revision: local.revision + 1, match: createMatch() } : local
}

export function getPractice(): Local | null {
  try {
    const local = JSON.parse(sessionStorage.getItem(PRACTICE+account) ?? 'null')
    if (!validLocal(local)) return null
    const current = upgradeLobby(local)
    if (current !== local) savePractice(current)
    return current
  } catch { return null }
}

export function asPractice(local: Local): Local {
  return { ...local, id: uniqueId(), revision: 0, legacy: false, nextLevel: local.level }
}

export function savePractice(local: Local | null): string {
  try {
    if (local) sessionStorage.setItem(PRACTICE+account, JSON.stringify(local))
    else sessionStorage.removeItem(PRACTICE+account)
    return ''
  } catch {
    return local ? temporary : '無法清除練習存檔，重整後可能再次載入練習局。'
  }
}

type LegacyScores = { ai?: Totals, online?: Totals, ids?: string[] }
type StoredStats = Omit<Stats, 'master'> & { master?: Totals }
type Stored = Pick<Progress, 'current' | 'previous' | 'serial'> & {
  stats: StoredStats, dualStats?: StoredStats, classicStats?: StoredStats
}

function upgradeStats(stats: StoredStats): Stats {
  return { ...stats, master: stats.master ?? blankTotals() }
}

/** Move pre-five-seal totals once; the all-time results ledger stays intact. */
export function upgradeProgress(data: Stored): Progress {
  if (data.stats.master && data.dualStats?.master && data.classicStats?.master) return data as Progress
  return {
    ...data, current: upgradeLobby(data.current), serial: data.serial + 1,
    stats: data.dualStats ? upgradeStats(data.stats) : blankStats(),
    dualStats: upgradeStats(data.dualStats ?? data.stats),
    classicStats: data.classicStats ? upgradeStats(data.classicStats) : blankStats(),
  }
}

// Import once, inside the same transaction that claims the empty slot. Never
// write back to v1: a tab still running an older build can only modify v1.
function migrate(results: IDBObjectStore): Stored {
  function read(key: string) {
    try { return JSON.parse(localStorage.getItem('mist-' + key) ?? 'null') }
    catch { return null }
  }
  const level = read('level')
  const current = freshGame(validLevel(level) ? level : 'normal')
  const old = read('game-v1')
  if (old && validMatch(old.match) && (typeof old.id === 'string' || Number.isFinite(old.id))) {
    current.id = String(old.id)
    current.match = old.match
    const started = old.match.game.history.length > 0 || !!old.match.game.result
    if (validDice(old.dice)) current.dice = old.dice
    else if (started || old.opening === false) current.dice = null
    current.opening = !started && old.opening !== false
    // The old preference was mutable mid-game. It can still drive the AI, but
    // no longer proves the level at which an existing game was played.
    current.legacy = !beforeFirstRoll(current)
  }
  const oldScores: LegacyScores = read('scores-v1') ?? {}
  const stats = blankStats()
  for (const kind of ['ai', 'online'] as const) {
    for (const key of ['win', 'draw', 'lose'] as const) {
      const n = oldScores[kind]?.[key]
      if (typeof n === 'number' && Number.isSafeInteger(n) && n >= 0) {
        stats[kind === 'ai' ? 'legacy' : kind][key] = n
      }
    }
  }
  const ids = Array.isArray(oldScores.ids) ? oldScores.ids : []
  for (const id of ids) if (typeof id === 'string') results.put(true, id)
  const previous = current.match.game.result ? previousOf(current) : null
  if (previous) results.put(true, current.id)
  return { current, previous, stats, classicStats: blankStats(), serial: 0 }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    // Version 1 tabs must not write a five-seal game using three-seal rules.
    const req = indexedDB.open(account ? CHANNEL+'-'+account : CHANNEL, 2)
    let blocked = false
    req.onupgradeneeded = () => {
      for (const name of ['saves', 'results']) {
        if (!req.result.objectStoreNames.contains(name)) req.result.createObjectStore(name)
      }
    }
    req.onerror = () => reject(req.error)
    req.onblocked = () => { blocked = true; reject(new Error('存檔資料庫正由其他分頁使用')) }
    req.onsuccess = () => {
      if (blocked) req.result.close()
      else resolve(req.result)
    }
  })
}

type Command =
  | { type: 'save', expected: Local, next: Local }
  | { type: 'online', id: string, key: keyof Totals, variant: Variant, dual?: boolean }

export type Snapshot = { data: Progress, conflict: boolean, changed: boolean }

// IndexedDB serializes these transactions across tabs. Compare both the game
// and revision before touching the position, final replay or result ledger.
// Resolve only after commit, including the final deduplication request.
let owner=''
let lastBoard: Progress | undefined
export async function progress(command?: Command): Promise<Snapshot> {
  if (account && account!==owner) {
    const {state}=await native('board',{account})
    const restored=state ? JSON.parse(state) as Progress : undefined
    lastBoard=restored && validLocal(restored.current) ? restored : undefined
    owner=account
  }
  const db = await openDatabase()
  try {
    return await new Promise<Snapshot>((resolve, reject) => {
      const tx = db.transaction(['saves', 'results'], 'readwrite',account ? {durability:'strict'} : undefined)
      const saves = tx.objectStore('saves')
      const results = tx.objectStore('results')
      const read = saves.get('main')
      let snapshot: Snapshot
      tx.onabort = () => reject(tx.error ?? new Error('存檔交易取消'))
      tx.oncomplete = () => {
        if(account && (!lastBoard || snapshot.data.serial > lastBoard.serial)){
          lastBoard=snapshot.data
          void native('board',{account,save:JSON.stringify(lastBoard)}).catch(()=>{})
        }
        resolve(snapshot)
      }
      read.onsuccess = () => {
        try {
          // 2026-12-26 Steve Peng。WebView 回報 LevelDB 損毀後會重建空庫，從同帳號已完成的存檔恢復。
          const recover=account && lastBoard && (!read.result || lastBoard.serial>read.result.serial) ? lastBoard : undefined
          if(recover?.previous)results.put(true,recover.previous.id)
          const stored: Stored = recover ?? read.result ?? migrate(results)
          if (!validLocal(stored.current)) throw new Error('無法讀取正式存檔')
          const data = upgradeProgress(stored)
          if (data !== read.result) saves.put(data, 'main')
          snapshot = { data, conflict: false, changed: false }
          if (!command) return
          const persist = () => {
            data.serial++
            saves.put(data, 'main')
            snapshot.changed = true
          }
          let id: string, category: keyof Stats, key: keyof Totals
          if (command.type === 'save') {
            if (!sameVersion(command.expected, data.current)) {
              snapshot.conflict = true
              return
            }
            data.current = { ...command.next, revision: data.current.revision + 1 }
            const result = data.current.match.game.result
            if (!result) return persist()
            // Changing the next difficulty on an already settled game must
            // not replace the last replay or count that game a second time.
            if (command.expected.match.game.result) return persist()
            data.previous = previousOf(data.current)
            id = data.current.id
            category = data.current.legacy ? 'legacy' : data.current.level
            key = result.winner == null ? 'draw' : result.winner === 0 ? 'win' : 'lose'
          } else {
            id = command.id
            category = 'online'
            key = command.key
          }
          const counted = results.getKey(id)
          counted.onsuccess = () => {
            try {
              if (counted.result === undefined) {
                results.add(true, id)
                const variant = command.type === 'online' ? command.variant : data.current.match.game.variant
                const dual = command.type === 'online' ? command.dual : isLegacy(data.current.match.game)
                const stats = variant === 'classic' ? data.classicStats : dual ? data.dualStats : data.stats
                stats[category][key]++
              } else if (command.type === 'online') return
              persist()
            } catch { tx.abort() }
          }
        } catch { tx.abort() }
      }
    })
  } finally {
    db.close()
  }
}
