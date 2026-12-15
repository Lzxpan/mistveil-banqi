import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle, History, X } from 'lucide-react'
import { advance, newConversation, repliesFor, responses, say, type Conversation, type Frequency, type Remark, type Reply } from '../game/conversation.ts'
import { sayings } from '../game/sayings.ts'
import type { Game } from '../game/rules.ts'
import { playVoice, stopVoice } from '../audio.ts'

// Only approved recordings go in this map. No system TTS or remote synthesizer.
const recordings: Readonly<Record<string, string>> = {}
export const hasVoice = Object.keys(recordings).length > 0
export const quote = ({cue,index}: Remark) => sayings[cue][index]
type Prefs = { dialogue: boolean, frequency: Frequency, voice: boolean, voiceLevel: number }
const shortReply = { retort: '別得意', thanks: '好棋！', challenge: '接招吧', mercy: '讓我吧' }
const storageKey = 'mist-conversations-v1'
function readLogs(): Conversation[] {
  try {
    const logs = JSON.parse(sessionStorage.getItem(storageKey) || '[]')
    return Array.isArray(logs) ? logs.filter(l => l && Array.isArray(l.seen) && Array.isArray(l.recent)
      && l.recent.every((r: Remark) => r && Object.hasOwn(sayings, r.cue) && typeof quote(r) === 'string')) : []
  } catch { return [] }
}
function storeLog(log: Conversation) {
  try { sessionStorage.setItem(storageKey, JSON.stringify([log,...readLogs().filter(l => l.id !== log.id).slice(0,2)])) }
  catch { /* A tab with storage disabled keeps the in-memory log. */ }
}

type View = 'closed' | 'line' | 'choices' | 'log'
export function useMaster(id: string, game: Game, opening: boolean, enabled: boolean, prefs: Prefs) {
  const memo = useRef<Conversation | null>(null)
  const [view, setView] = useState<View>('closed')
  const [latest, setLatest] = useState<Remark>()
  const [offset, setOffset] = useState(0)
  const timer = useRef(0)
  const close = useCallback(() => {
    window.clearTimeout(timer.current)
    stopVoice()
    setView('closed')
  }, [])
  const show = useCallback((line: Remark) => {
    window.clearTimeout(timer.current)
    setLatest(line)
    setView('line')
    const url = recordings[line.cue + line.index]
    if (url && prefs.voice) playVoice(url, prefs.voiceLevel / 100)
    timer.current = window.setTimeout(close, 5000)
  }, [close, prefs.voice, prefs.voiceLevel])

  useEffect(() => {
    if (!enabled || !prefs.dialogue) { close(); return }
    if (memo.current?.id !== id) {
      close()
      const previous = readLogs().find(l => l.id === id)
      const log = previous ?? newConversation(id)
      memo.current = log
      setLatest(log.recent.at(-1))
      // A restored game is not a new move or an invitation to repeat the greeting.
      if (game.history.length || game.result) {
        log.started = true
        log.highWater = Math.max(log.highWater, game.history.length)
        log.nextPly = Math.max(log.nextPly, log.highWater + 4)
        log.ended = !!game.result
        storeLog(log)
        return
      }
    }
    const log = memo.current
    const line = advance(log, game, opening, prefs.frequency, Date.now())
    storeLog(log)
    if (line && !document.hidden) show(line)
  }, [id, game, opening, enabled, prefs.dialogue, prefs.frequency, close, show])
  useEffect(() => {
    const hide = () => { if (document.hidden) close() }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && view !== 'closed') { e.preventDefault(); close() }
    }
    document.addEventListener('visibilitychange', hide)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      document.removeEventListener('keydown', esc)
    }
  }, [close, view])
  useEffect(() => () => { window.clearTimeout(timer.current); stopVoice() }, [])
  const log = memo.current
  const choose = () => {
    window.clearTimeout(timer.current)
    setView('choices')
  }
  const answer = (key: Reply) => {
    if (!log || log.id !== id) return
    const line = say(log, key)
    if (line) { log.lastAt = Date.now(); storeLog(log); show(line) }
  }
  const recent = log?.recent ?? []
  const visible = enabled && prefs.dialogue && log?.id === id && view !== 'closed'
  const current = view === 'log' ? recent.at(-1 - offset) : latest
  const strip = visible && <aside className={'master-talk ' + view} aria-label="棋間對話">
    {view === 'choices' ? <>
      {repliesFor(latest?.cue).map(key => <button key={key} className="answer" aria-label={responses[key]} title={responses[key]} onClick={() => answer(key)}>
        <span>{responses[key]}</span><b>{shortReply[key]}</b>
      </button>)}
      <button className="history" disabled={!recent.length} aria-label="最近對話" onClick={() => { setOffset(0); setView('log') }}><History/></button>
    </> : current && <>
      {view === 'log' && <button disabled={offset >= recent.length-1} aria-label="上一句" onClick={() => setOffset(offset+1)}><ChevronLeft/></button>}
      <button className="quotation" onClick={choose} title="點一下回話">
        <MessageCircle/><span aria-live="polite">{quote(current)}</span>
      </button>
      {view === 'log' && <button disabled={!offset} aria-label="下一句" onClick={() => setOffset(offset-1)}><ChevronRight/></button>}
    </>}
    <button className="end-talk" aria-label="收起對話" onClick={close}><X/></button>
  </aside>
  return { strip, choose, close, latest: prefs.dialogue && log?.id === id ? latest : undefined }
}
