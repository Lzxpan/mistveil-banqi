import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { applyAction, createMatch, glyph, legalActions, nextSeal, PATHS, type Action, type Game, type Match, type MoveRecord, type Piece, type Seat, type Skill, type Variant } from './rules.ts'
import type { Difficulty } from './ai.ts'
import type { SearchRequest, SearchResult } from './worker.ts'
import { diceLeader, endOfRoll, rollAgainstComputer } from './dice.ts'
import {
  CHANNEL, asPractice, beforeFirstRoll, blankStats, freshGame, getPractice, progress, sameVersion,
  savePractice, unavailable, type Local, type Previous, type Stats, type Totals,
} from './storage.ts'
export type { Previous, Stats, Totals } from './storage.ts'

export const levels: Record<Difficulty, string> = { easy: '初階', normal: '中階', hard: '高階' }
export const spells: Record<Skill, { title: string, sub: string, info: string }> = {
  double: { title: '雙照', sub: '翻開兩子', info: '選兩枚不同的暗子，一次翻開。兩枚棋子的陣營都不受限制。' },
  swap: { title: '移形', sub: '明暗換位', info: '選己方明子，再選任意暗子交換位置。暗子維持蓋住，明子可藉此奪印。' },
  diagonal: { title: '踏風', sub: '斜行一步', info: '己方明子可斜走一格，依照階級吃子。炮、砲只能斜移至空格。' },
}
export const skillIds = Object.keys(spells) as Skill[]
export const position = (at: number) => 'ABCDEFGH'[at % 8] + String(Math.floor(at / 8) + 1)
export const sideName = (piece: Piece) => (piece.side === 'red' ? '紅' : '黑') + glyph(piece)
export const opposite = (seat: Seat): Seat => seat === 0 ? 1 : 0
export function formatMove(record: MoveRecord) {
  const { action: a, piece, secondPiece, captured, claimed } = record
  if (a.type === 'flip') {
    const first = position(a.at) + ' ' + sideName(piece)
    return a.second == null || !secondPiece ? '翻開 ' + first : '雙照 ' + first + '、' + position(a.second) + ' ' + sideName(secondPiece)
  }
  const part = a.skill ? spells[a.skill].title + ' ' : ''
  return part + sideName(piece) + ' ' + position(a.from) + ' → ' + position(a.to)
    + (captured ? ' 吃' + sideName(captured) : '') + (claimed != null ? ' 奪印' : '')
}

// Reconstruct the active squares from the public log, including after undo
// or reconnect. A double flip is one opportunity to explain the rule.
export function firstSealFlip(game: Game, seat: Seat): number[] {
  const last = game.history.at(-1)
  if (game.variant === 'classic' || last?.seat !== seat || last.action.type !== 'flip') return []
  const seals = PATHS.map(path => path[0])
  for (const move of game.history) {
    const a = move.action
    if (move.claimed != null) {
      const index = seals.indexOf(move.claimed)
      if (index >= 0) seals[index] = nextSeal(index, move.claimed)
    } else if (move.seat === seat && a.type === 'flip') {
      const flipped = seals.filter(at => at === a.at || at === a.second)
      if (flipped.length) return move === last ? flipped : []
    }
  }
  return []
}

export function readValue<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem('mist-' + key) ?? 'null') ?? fallback }
  catch { return fallback }
}
export function saveValue(key: string, value: unknown) {
  try { localStorage.setItem('mist-' + key, JSON.stringify(value)) }
  catch { /* Private browsing can disable storage. Play can continue in memory. */ }
}
export function useSaved<T>(key: string, initial: T) {
  const [state, set] = useState<T>(() => readValue(key, initial))
  useEffect(() => saveValue(key, state), [key, state])
  return [state, set] as const
}

// Replay using the public log only. Fill in the unknown multiset to preserve
// legal end states, then append actual draws in reverse chronological order.
export function replay(game: Game, ply: number): Match {
  const match = createMatch(game.history[0]?.seat ?? game.turn, () => 0, game.variant)
  const draws = game.history.flatMap(m => m.action.type !== 'flip' ? [] : m.secondPiece ? [m.piece, m.secondPiece] : [m.piece])
  for (const piece of draws) {
    const i = match.deck.findIndex(p => p.rank === piece.rank && p.side === piece.side)
    match.deck.splice(i, 1)
  }
  match.deck.push(...draws.reverse())
  return game.history.slice(0, ply).reduce((prev, record) => applyAction(prev, record.action), match)
}

// Reuse the compiled engine between turns. A search is synchronous inside
// the worker, so stopping an unfinished search requires terminating it.
export function createComputerSearch() {
  let worker: Worker | undefined
  let id = 0
  let pending: ((action?: Action) => void) | undefined
  function stop() {
    pending = undefined
    worker?.terminate()
    worker = undefined
  }
  function fail() {
    const reply = pending
    stop()
    reply?.()
  }
  function prepare() {
    if (worker) return
    try {
      const engine = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
      worker = engine
      engine.onmessage = ({ data }: MessageEvent<SearchResult>) => {
        if (engine !== worker || data.id !== id) return
        const reply = pending
        pending = undefined
        reply?.(data.action)
      }
      engine.onerror = engine.onmessageerror = () => { if (engine === worker) fail() }
    } catch { stop() }
  }
  function search(game: Game, level: Difficulty, reply: (action?: Action) => void) {
    if (pending) stop()
    prepare()
    const request = ++id
    pending = reply
    try {
      if (!worker) fail()
      else worker.postMessage({ id: request, game, level } satisfies SearchRequest)
    } catch { fail() }
    return () => { if (request === id && pending) stop() }
  }
  return { prepare, search, stop }
}

type SoloView = {
  local: Local
  previous: Previous | null
  stats: Stats
  classicStats: Stats
  ready: boolean
  busy: boolean
  practice: boolean
  conflict: boolean
  warning: string
}

export function useComputer(enabled: boolean) {
  const [view, setView] = useState<SoloView>(() => ({
    local: freshGame(), previous: null, stats: blankStats(), classicStats: blankStats(),
    ready: false, busy: false, practice: false, conflict: false, warning: '',
  }))
  // This ref also guards two commands dispatched before React can paint.
  const latest = useRef(view)
  const active = useRef(enabled)
  const channel = useRef<BroadcastChannel | null>(null)
  const mounted = useRef(false)
  const refreshPending = useRef(false)
  const serial = useRef(-1)
  const branch = useRef<Local | null>(null)
  useLayoutEffect(() => { active.current = enabled }, [enabled])
  const update = useCallback((patch: Partial<SoloView>) => {
    if (!mounted.current) return
    latest.current = { ...latest.current, ...patch }
    setView(latest.current)
  }, [])
  const notifyTabs = useCallback(() => {
    // The transaction has already committed even if messaging is unavailable.
    try { channel.current?.postMessage('changed') } catch { /* Refresh on focus. */ }
  }, [])

  const refresh = useCallback(async () => {
    if (!latest.current.ready || latest.current.busy) {
      refreshPending.current = true
      return
    }
    try {
      const { data } = await progress()
      if (!mounted.current || data.serial < serial.current) return
      const page = latest.current
      if (page.busy) {
        refreshPending.current = true
        return
      }
      serial.current = data.serial
      const metadata = { stats: data.stats, classicStats: data.classicStats, previous: data.previous }
      if (page.practice || page.conflict || sameVersion(data.current, page.local)) {
        update(metadata)
      } else {
        // Never replay a stale action against a different position.
        update({ ...metadata, conflict: true })
      }
    } catch {
      if (!latest.current.practice) update({ warning: '無法確認最新存檔，請檢查瀏覽器儲存權限。' })
    }
  }, [update])

  const afterWrite = useCallback(() => {
    if (!refreshPending.current) return
    refreshPending.current = false
    void refresh()
  }, [refresh])

  const practiceFrom = useCallback((local: Local, warning = '') => {
    const practice = asPractice(local)
    branch.current = null
    update({
      local: practice, practice: true, ready: true, busy: false, conflict: false,
      warning: warning + savePractice(practice),
    })
  }, [update])

  useEffect(() => {
    let cancelled = false
    mounted.current = true
    const session = getPractice()
    try {
      channel.current = new BroadcastChannel(CHANNEL)
      channel.current.onmessage = refresh
    } catch { /* Focus and pageshow still refresh the current revision. */ }
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    void progress().then(({ data }) => {
      if (cancelled) return
      serial.current = data.serial
      update({
        local: session ?? data.current, practice: !!session, ready: true,
        previous: data.previous, stats: data.stats, classicStats: data.classicStats,
      })
    }).catch(() => {
      if (cancelled) return
      if (session) update({ local: session, practice: true, ready: true, warning: unavailable })
      else practiceFrom(latest.current.local, unavailable)
    }).finally(() => { if (!cancelled) afterWrite() })
    return () => {
      cancelled = true
      mounted.current = false
      channel.current?.close()
      channel.current = null
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [refresh, update, afterWrite, practiceFrom])

  const loadLatest = useCallback(async () => {
    if (latest.current.busy || !latest.current.ready) return
    update({ busy: true })
    try {
      const { data } = await progress()
      if (!mounted.current) return
      serial.current = data.serial
      branch.current = null
      update({
        local: data.current, previous: data.previous, stats: data.stats, classicStats: data.classicStats,
        busy: false, practice: false, conflict: false,
        warning: latest.current.practice ? savePractice(null) : '',
      })
    } catch {
      update({ busy: false, warning: '無法載入正式進度，已保留目前棋局。' })
    } finally { afterWrite() }
  }, [update, afterWrite])

  const keepPractice = useCallback(() => {
    const current = latest.current
    if (!current.conflict || current.busy) return
    practiceFrom(branch.current ?? current.local)
  }, [practiceFrom])

  const recordOnline = useCallback((id: string, key: keyof Totals, variant: Variant) => {
    void progress({ type: 'online', id, key, variant }).then(({ changed }) => {
      if (changed) notifyTabs()
      return refresh()
    }).catch(() => update({ warning: '無法儲存線上戰績，請確認瀏覽器允許儲存資料。' }))
  }, [refresh, update, notifyTabs])

  const commit = useCallback(async (expected: Local, change: (s: Local) => Local) => {
    const current = latest.current
    if (!current.ready || current.busy || current.conflict || current.local !== expected) return
    const next = change(expected)
    if (next === expected) return
    if (current.practice) {
      const local = { ...next, revision: expected.revision + 1 }
      const problem = savePractice(local)
      update({ local, warning: problem || current.warning })
      return
    }
    update({ busy: true })
    try {
      const { data, conflict } = await progress({ type: 'save', expected, next })
      if (!mounted.current) return
      serial.current = data.serial
      if (conflict) {
        // Offer the attempted position as a private branch only if chosen.
        branch.current = next
        update({ busy: false, conflict: true, previous: data.previous, stats: data.stats, classicStats: data.classicStats })
      } else {
        update({ local: data.current, busy: false, warning: '', previous: data.previous, stats: data.stats, classicStats: data.classicStats })
        notifyTabs()
      }
    } catch {
      if (mounted.current) practiceFrom(next, unavailable)
    } finally { afterWrite() }
  }, [update, practiceFrom, afterWrite, notifyTabs])

  const { local, ready, busy, conflict } = view
  const { match, dice, opening, level, nextLevel } = local
  const { game } = match
  const playing = enabled && ready && !busy && !conflict
  const roll = () => {
    if (!playing || !opening || !dice) return
    void commit(local, current => {
      const next = rollAgainstComputer(dice, Date.now())
      return next === dice ? current : { ...current, dice: next }
    })
  }
  useEffect(() => {
    if (!playing || !opening || !dice) return
    const first = diceLeader(dice)
    if (first == null) return
    const timer = window.setTimeout(() => {
      if (active.current) void commit(local, current => ({ ...current, opening: false, match: createMatch(first, undefined, current.match.game.variant) }))
    }, Math.max(0, endOfRoll(dice) - Date.now()))
    return () => window.clearTimeout(timer)
  }, [local, playing, opening, dice, commit])

  const play = (action: Action) => {
    if (!playing || opening || game.turn !== 0 || game.result) return
    void commit(local, current => ({ ...current, match: applyAction(current.match, action) }))
  }
  const undo = () => {
    const ply = game.history.findLastIndex(move => move.seat === 0)
    if (ply < 0 || game.result) return
    void commit(local, current => {
      const prev = replay(game, ply)
      const revealed = game.history.slice(ply).flatMap(m =>
        m.action.type === 'flip' ? m.secondPiece ? [m.piece, m.secondPiece] : [m.piece] : [])
      prev.deck = [...match.deck, ...revealed.reverse()]
      return { ...current, match: prev }
    })
  }
  const resign = () => {
    if (opening || game.result) return
    void commit(local, current => ({
      ...current, match: { ...match, game: { ...game, result: { reason: 'resign', winner: 1 } } },
    }))
  }
  const setLevel = (difficulty: Difficulty) => {
    if (difficulty === (view.practice ? level : nextLevel)) return
    void commit(local, current => ({
      ...current, nextLevel: difficulty, level: view.practice || beforeFirstRoll(current) ? difficulty : current.level,
    }))
  }
  const restart = (variant: Variant = game.variant ?? 'seals') => {
    void commit(local, () => freshGame(nextLevel, variant))
  }

  const [engine] = useState(createComputerSearch)
  const canPrepare = enabled && ready && !conflict && !game.result
  useEffect(() => {
    if (canPrepare) engine.prepare()
    return engine.stop
  }, [engine, canPrepare])
  useEffect(() => {
    if (opening || !playing || game.turn !== 1 || game.result) return
    const earliest = performance.now() + 1050
    let timer = window.setTimeout(() => {
      engine.stop()
      receive()
    }, 7000)
    function receive(action = legalActions(game)[0]) {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (active.current) void commit(local, current => ({ ...current, match: applyAction(current.match, action) }))
      }, Math.max(0, earliest - performance.now()))
    }
    const cancel = engine.search(game, level, receive)
    return () => { cancel(); window.clearTimeout(timer) }
  }, [local, game, playing, level, opening, commit, engine])

  return {
    game, id: local.id, dice, opening, level, nextLevel, legacy: local.legacy,
    ready, busy, conflict, practice: view.practice, previous: view.previous, warning: view.warning,
    stats: view.stats, classicStats: view.classicStats, roll, play, undo, resign, restart, setLevel, keepPractice, loadLatest, recordOnline,
  }
}
