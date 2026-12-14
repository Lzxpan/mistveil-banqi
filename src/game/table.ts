import { useEffect, useState } from 'react'
import { applyAction, createMatch, glyph, legalActions, type Action, type Game, type Match, type MoveRecord, type Piece, type Seat, type Skill } from './rules.ts'
import type { Difficulty } from './ai.ts'
import type { DiceState } from '../protocol.ts'
import { diceLeader, endOfRoll, rollAgainstComputer } from './dice.ts'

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
  const match = createMatch(game.history[0]?.seat ?? game.turn, () => 0)
  const draws = game.history.flatMap(m => m.action.type !== 'flip' ? [] : m.secondPiece ? [m.piece, m.secondPiece] : [m.piece])
  for (const piece of draws) {
    const i = match.deck.findIndex(p => p.rank === piece.rank && p.side === piece.side)
    match.deck.splice(i, 1)
  }
  match.deck.push(...draws.reverse())
  return game.history.slice(0, ply).reduce((prev, record) => applyAction(prev, record.action), match)
}

type Local = { match: Match, id: number, dice: DiceState | null, opening: boolean }
const start = (): Local => ({
  match: createMatch(), id: Date.now(), dice: { attempt: 1, rolls: [null, null] }, opening: true,
})
function resumeOrStart(): Local {
  const saved = readValue<Local | null>('game-v1', null)
  if (!saved) return start()
  if (saved.opening !== undefined) return saved
  // Older saves with a move or result already have a first player.
  if (saved.match.game.history.length || saved.match.game.result) return { ...saved, dice: null, opening: false }
  return start()
}
export function useComputer(enabled: boolean, level: Difficulty) {
  const [local, setLocal] = useState(resumeOrStart)
  const { match, dice, opening } = local
  const { game } = match
  useEffect(() => saveValue('game-v1', local), [local])
  const roll = () => {
    if (!opening || !dice || !enabled) return
    const next = rollAgainstComputer(dice, Date.now())
    if (next !== dice) setLocal({ ...local, dice: next })
  }
  useEffect(() => {
    if (!opening || !dice) return
    const first = diceLeader(dice)
    if (first == null) return
    // Keep the result across reloads. CSS animation and audio never advance play.
    const timer = window.setTimeout(() => {
      setLocal(current => current.dice === dice && current.opening
        ? { ...current, opening: false, match: createMatch(first) } : current)
    }, Math.max(0, endOfRoll(dice) - Date.now()))
    return () => window.clearTimeout(timer)
  }, [opening, dice])
  const play = (action: Action) => setLocal({ ...local, match: applyAction(match, action) })
  const undo = () => {
    const ply = game.history.findLastIndex(move => move.seat === 0)
    if (ply < 0 || game.result) return
    const prev = replay(game, ply)
    // Keep the real order of unrevealed pieces on a local undo.
    const revealed = game.history.slice(ply).flatMap(m => m.action.type !== 'flip' ? [] : m.secondPiece ? [m.piece, m.secondPiece] : [m.piece])
    prev.deck = [...match.deck, ...revealed.reverse()]
    setLocal({ ...local, match: prev })
  }
  const resign = () => setLocal({
    ...local, match: { ...match, game: { ...game, result: { reason: 'resign', winner: 1 } } },
  })
  useEffect(() => {
    if (opening || !enabled || game.turn !== 1 || game.result) return
    let done = false
    const fallback = () => legalActions(game)[0]
    let worker: Worker | undefined
    let timer = 0
    const earliest = performance.now() + 1050
    function receive(action: Action) {
      if (done) return
      done = true
      window.clearTimeout(timer)
      timer = window.setTimeout(() => play(action), Math.max(0, earliest - performance.now()))
    }
    try {
      worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
      worker.onmessage = e => receive(e.data)
      worker.onerror = () => receive(fallback())
      worker.postMessage({ game, level })
      timer = window.setTimeout(() => receive(fallback()), 7000)
    } catch { receive(fallback()) }
    return () => { done = true; worker?.terminate(); window.clearTimeout(timer) }
  }, [game, enabled, level, opening])
  return { game, id: local.id, dice, opening, roll, play, undo, resign, restart: () => setLocal(start()) }
}

export type Totals = { win: number, draw: number, lose: number }
const empty = { win: 0, draw: 0, lose: 0 }
export function useStats(game: Game, seat: Seat, id: string, online: boolean) {
  const [stats, setStats] = useSaved('scores-v1', { ai: empty, online: empty, ids: [] as string[] })
  function record(key: keyof Totals) {
    const current = readValue('scores-v1', stats)
    if (current.ids.includes(id)) return
    const kind = online ? 'online' : 'ai'
    const updated = { ...current, [kind]: { ...current[kind], [key]: current[kind][key] + 1 }, ids: [...current.ids.slice(-30), id] }
    setStats(updated)
  }
  useEffect(() => {
    if (!game.result) return
    record(game.result.winner == null ? 'draw' : game.result.winner === seat ? 'win' : 'lose')
  }, [game.result, id, online, seat])
  return { stats, record }
}
