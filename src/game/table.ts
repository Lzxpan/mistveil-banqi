import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { applyAction, createMatch, glyph, isLegacy, legalActions, nextSeal, PATHS, positionKey, type Action, type Game, type Match, type MoveRecord, type Piece, type Seat, type Skill, type Variant } from './rules.ts'
import { readAppearance } from '../appearance.ts'
import type { Difficulty } from './ai.ts'
import type { SearchRequest, SearchResult } from './worker.ts'
import { inApp,solo,accountProblem } from '../account'
import { reportSolo } from '../personal'
import { diceLeader, endOfRoll, rollAgainstComputer } from './dice.ts'
import { acceptsDraw } from './draw.ts'
import {
  CHANNEL, asPractice, beforeFirstRoll, blankStats, freshGame, getPractice, progress, sameVersion,
  savePractice, unavailable, type Local, type Progress, type Totals,
} from './storage.ts'
export type { Previous, Stats, Totals } from './storage.ts'

export const levels: Record<Difficulty, string> = { easy: '初階', normal: '中階', hard: '高階', master: '宗師' }
export const levelIds = Object.keys(levels) as Difficulty[]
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

// In a single-seal game the previous squares are exactly the recorded claims.
// An ongoing game's last square is public too. No seed or future draw is sent.
function sealTrail(game: Game) {
  const trail: number[] = []
  for (const move of game.history) if (move.claimed != null) trail.push(move.claimed)
  return trail.concat(game.seals)
}

// Reconstruct the active squares from the public log, including after a
// reconnect. A double flip is one opportunity to explain the rule.
export function firstSealFlip(game: Game, seat: Seat): number[] {
  const last = game.history.at(-1)
  if (game.variant === 'classic' || last?.seat !== seat || last.action.type !== 'flip') return []
  const single = !isLegacy(game)
  const trail = single ? sealTrail(game) : []
  const seals = single ? [trail.shift()!] : PATHS.map(path => path[0])
  for (const move of game.history) {
    const a = move.action
    if (move.claimed != null) {
      const index = seals.indexOf(move.claimed)
      if (index >= 0) seals[index] = single ? trail.shift()! : nextSeal(index, move.claimed)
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
  // Write only explicit edits. Loading a default or receiving another tab's
  // edit must not write a stale copy of the entire settings object back.
  const update = useCallback((value: T) => {
    saveValue(key, value)
    set(value)
  }, [key])
  useEffect(() => {
    function refresh(event: StorageEvent) {
      if (event.key === 'mist-' + key) set(readValue(key, initial))
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [key, initial])
  return [state, update] as const
}

export function openingSeat(game: Game): Seat {
  const firstSkip = game.skips?.[0]
  return firstSkip?.ply === 0 ? firstSkip.seat : game.history[0]?.seat ?? game.turn
}

// Replay using the public log only. Fill in the unknown multiset to preserve
// legal end states, then append actual draws in reverse chronological order.
export function replay(game: Game, ply: number): Match {
  const match = createMatch(openingSeat(game), () => 0, game.variant, isLegacy(game) ? 'dual3' : 'single5')
  if (!game.ruleset) delete match.game.ruleset
  if (game.ruleset === 'single5') {
    const [initial, ...rest] = sealTrail(game)
    match.game.seals = [initial]
    if (rest.length) match.pendingSeals = rest
  }
  const draws = game.history.flatMap(m => m.action.type !== 'flip' ? [] : m.secondPiece ? [m.piece, m.secondPiece] : [m.piece])
  for (const piece of draws) {
    const i = match.deck.findIndex(p => p.rank === piece.rank && p.side === piece.side)
    match.deck.splice(i, 1)
  }
  match.deck.push(...draws.reverse())
  // A missing or inconsistent old placement must never produce a new draw.
  const missing = (): never => { throw new Error('找不到這一步的換印紀錄') }
  // A frame includes all passes after its move and before the next one.
  // These change only the active seat, even before the very first flip.
  const skips = game.skips ?? []
  const end = Math.min(ply, game.history.length)
  let frame = match
  let passed = 0
  for (let i = 0; i <= end; i++) {
    while (skips[passed]?.ply === i) {
      if (frame.game.turn !== skips[passed].seat || frame.game.result) throw new Error('逾時讓手紀錄不符')
      frame.game.turn = opposite(frame.game.turn)
      passed++
    }
    if (i === end) break
    const record = game.history[i]
    if (record.seat !== frame.game.turn) throw new Error('行棋順序不符')
    frame = applyAction(frame, record.action, missing)
  }
  if (passed) frame.game.skips = skips.slice(0, passed)
  // Resignation and other external results do not add a move.
  if (ply >= game.history.length) frame.game.result = game.result
  return frame
}

type Reply = (action?: Action, resign?: boolean, offerDraw?: boolean) => void

export function computerReply(match: Match, action?: Action, resign = false): Match {
  const { game } = match
  if (game.result || game.turn !== 1) return match
  if (resign) return { ...match, game: { ...game, result: { reason: 'resign', winner: 0 } } }
  return applyAction(match, action ?? legalActions(game)[0])
}

const DRAW_INTERVAL = 12

export function drawCooldown(local: Local) {
  if (local.lastDrawPly == null) return 0
  return Math.max(0, DRAW_INTERVAL - (local.match.game.history.length - local.lastDrawPly))
}

// A move or resignation ends any pending offer. Both sides share a cooldown.
export function advanceLocal(local: Local, match: Match, offerDraw = false): Local {
  const { game } = match
  const ply = game.history.length
  const next = { ...local, match, drawOffer: false }
  if (offerDraw && !local.opening && local.match.game.turn === 1 && game.turn === 0 && !game.result &&
      ply === local.match.game.history.length + 1 && !drawCooldown(next) && acceptsDraw(game, local.level)) {
    next.drawOffer = true
    next.lastDrawPly = ply
  }
  return next
}

type DrawChoice = 'offer' | 'accept' | 'decline'

export function decideDraw(local: Local, choice: DrawChoice): Local {
  const { match, opening, drawOffer } = local
  const { game } = match
  if (opening || game.result || game.turn !== 0) return local
  if (choice === 'offer' ? drawOffer || drawCooldown(local) : !drawOffer) return local
  const accepted = choice === 'accept' || (choice === 'offer' && acceptsDraw(game, local.level))
  const next = { ...local, drawOffer: false, lastDrawPly: game.history.length }
  if (accepted) next.match = { ...match, game: { ...game, result: { reason: 'agreement', winner: null } } }
  return next
}

export function rollLocal(current: Local, now: number): Local {
  if (!current.opening || !current.dice) return current
  const dice = rollAgainstComputer(current.dice, now)
  if (dice === current.dice) return current
  if (!beforeFirstRoll(current)) return { ...current, dice }
  const { opponentId, avatarId } = readAppearance()
  return { ...current, dice, opponentId, avatarId }
}

// Reuse the compiled engine between turns. A search is synchronous inside
// the worker, so stopping an unfinished search requires terminating it.
export function createComputerSearch() {
  let worker: Worker | undefined
  let id = 0
  let pending: Reply | undefined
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
        reply?.(data.action, data.resign, data.offerDraw)
      }
      engine.onerror = engine.onmessageerror = () => { if (engine === worker) fail() }
    } catch { stop() }
  }
  function search(game: Game, level: Difficulty, reply: Reply) {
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

function savedDetails({ previous, stats, dualStats, classicStats }: Progress) {
  return { previous, stats, dualStats, classicStats }
}

type SoloView = ReturnType<typeof savedDetails> & {
  local: Local
  ready: boolean
  busy: boolean
  practice: boolean
  conflict: boolean
  warning: string
}

// The worker and the visible turn cue run concurrently. Whichever finishes
// first waits for the other, scoped to this position and uninterrupted view.
function createTurnCue() {
  let shown = false
  let waiting: (() => void) | undefined
  return {
    finish() {
      shown = true
      waiting?.()
      waiting = undefined
    },
    after(fn: () => void) {
      if (shown) fn()
      else waiting = fn
    },
    cancel() { waiting = undefined },
  }
}

export function useComputer(enabled: boolean) {
  const [view, setView] = useState<SoloView>(() => ({
    local: freshGame(), previous: null, stats: blankStats(), dualStats: blankStats(), classicStats: blankStats(),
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
      const metadata = savedDetails(data)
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
        ...savedDetails(data),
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
        local: data.current, ...savedDetails(data),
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

  const recordOnline = useCallback((id: string, key: keyof Totals, variant: Variant, dual = false) => {
    void progress({ type: 'online', id, key, variant, dual }).then(({ changed }) => {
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
        const result = next.match.game.result
        const staleResponse = next.drawOffer || result?.reason === 'agreement' ||
          (result?.reason === 'resign' && result.winner === 0)
        branch.current = staleResponse ? null : next
        update({ busy: false, conflict: true, ...savedDetails(data) })
      } else {
        update({ local: data.current, busy: false, warning: '', ...savedDetails(data) })
        // 只回報成功寫入正式存檔的轉折。練習局、衝突分頁及已結算的舊局不重送。
        const prior=expected.match.game,game=next.match.game
        const info={id:expected.id,variant:prior.variant??'seals'}
        if(expected.opening && !next.opening && !inApp) reportSolo({...info,phase:'start'})
        if(!expected.opening && !prior.result){
          if(next.id!==expected.id)reportSolo({...info,phase:'leave'})
          else if(game.result)reportSolo({...info,phase:'end',moves:game.history.length,
            outcome:game.result.winner===null?'和棋':game.result.winner===0?'勝':'負'})
        }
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
    void commit(local, current => rollLocal(current, Date.now()))
  }
  useEffect(() => {
    if (!playing || !opening || !dice) return
    const first = diceLeader(dice)
    if (first == null) return
    const timer = window.setTimeout(() => {
      const startGame = () => {
        if (active.current && latest.current.local===local) void commit(local, current => {
        // Keep the initial seal and the ruleset across a tie or reload.
        const start = { ...current.match.game, turn: first }
        start.repetitions = { [positionKey(start)]: 1 }
        return { ...current, opening: false, match: { ...current.match, game: start } }
        })
      }
      const charge=()=>{
        if(!active.current || latest.current.local!==local)return
        void solo(local.id).then(startGame).catch(e=>accountProblem(e,charge))
      }
      if(inApp)charge()
      else startGame()
    }, Math.max(0, endOfRoll(dice) - Date.now()))
    return () => window.clearTimeout(timer)
  }, [local, playing, opening, dice, commit])

  const play = (action: Action) => {
    if (!playing || opening || game.turn !== 0 || game.result) return
    void commit(local, current => advanceLocal(current, applyAction(current.match, action)))
  }
  const resign = () => {
    if (opening || game.result) return
    void commit(local, current => advanceLocal(current, {
      ...match, game: { ...game, result: { reason: 'resign', winner: 1 } },
    }))
  }
  const draw = (choice: DrawChoice) => {
    // The modal intentionally pauses the board. commit still checks the
    // currently loaded revision and takes the decision before any async write.
    let accepted = false
    void commit(local, current => {
      const next = decideDraw(current, choice)
      accepted = next !== current && next.match.game.result?.reason === 'agreement'
      return next
    })
    return accepted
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
  const [visible, setVisible] = useState(() => !document.hidden)
  useLayoutEffect(() => {
    const refresh = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', refresh)
    refresh()
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [])
  const cue = useMemo(createTurnCue, [game, enabled, visible, conflict])
  const canPrepare = enabled && ready && !conflict && !game.result
  useEffect(() => {
    if (canPrepare) engine.prepare()
    return engine.stop
  }, [engine, canPrepare])
  useEffect(() => {
    if (opening || !playing || !visible || game.turn !== 1 || game.result) return
    const timer = window.setTimeout(() => {
      engine.stop()
      receive()
    }, 7000)
    function receive(action?: Action, resign?: boolean, offerDraw?: boolean) {
      window.clearTimeout(timer)
      // commit also checks the captured local object and its persisted revision.
      cue.after(() => {
        if (active.current && !document.hidden) void commit(local, current =>
          advanceLocal(current, computerReply(current.match, action, resign), offerDraw))
      })
    }
    const cancel = engine.search(game, level, receive)
    return () => { cancel(); cue.cancel(); window.clearTimeout(timer) }
  }, [local, game, playing, level, opening, commit, engine, visible, cue])

  return {
    game, id: local.id, dice, opening, level, nextLevel, legacy: local.legacy,
    visible, onTurnShown: cue.finish,
    opponentId: local.opponentId, avatarId: local.avatarId,
    drawOffer: !!local.drawOffer && !opening && game.turn === 0 && !game.result,
    drawCooldown: drawCooldown(local),
    offerDraw: () => draw('offer'), acceptDraw: () => draw('accept'), declineDraw: () => draw('decline'),
    ready, busy, conflict, practice: view.practice, previous: view.previous, warning: view.warning,
    stats: view.stats, dualStats: view.dualStats, classicStats: view.classicStats,
    roll, play, resign, restart, setLevel, keepPractice, loadLatest, recordOnline,
  }
}
