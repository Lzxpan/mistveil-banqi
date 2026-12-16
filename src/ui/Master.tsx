import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle, History, Volume2, X } from 'lucide-react'
import { advance, newConversation, repliesFor, responses, say, type Conversation, type Frequency, type Remark, type Reply } from '../game/conversation.ts'
import { sayings } from '../game/sayings.ts'
import type { Game } from '../game/rules.ts'
import { sampleText, sampleUrl, type Character } from '../appearance.ts'
import { playVoice, stopVoice } from '../audio.ts'

// Standalone embeds each clip separately. On Pages, request just the spoken line.
type Played = Remark & { speaker?: Character }
export function voiceUrl({ cue, index, speaker }: Played) {
  if (speaker && speaker !== 'xuan') return sampleUrl(speaker,index)
  const key = cue + index
  return document.getElementById('voice-' + key)?.textContent || import.meta.env.BASE_URL + 'voice/a3/' + key + '.mp3'
}
export const quote = ({cue,index,speaker}: Played) => speaker && speaker !== 'xuan' ? sampleText(speaker,index) : sayings[cue][index]
type Prefs = { dialogue: boolean, frequency: Frequency, voice: boolean, voiceLevel: number }
const shortReply = { retort: '別得意', thanks: '好棋！', challenge: '接招吧', mercy: '讓我吧' }
const storageKey = 'mist-conversations-v1'
function readLogs(): Conversation[] {
  try {
    const logs = JSON.parse(sessionStorage.getItem(storageKey) || '[]')
    return Array.isArray(logs) ? logs.filter(l => l && Array.isArray(l.seen) && Array.isArray(l.recent)
      && l.recent.every((r: Remark) => r && Object.hasOwn(sayings, r.cue) && Number.isInteger(r.index) && typeof quote(r) === 'string')) : []
  } catch { return [] }
}
function storeLog(log: Conversation) {
  try { sessionStorage.setItem(storageKey, JSON.stringify([log,...readLogs().filter(l => l.id !== log.id).slice(0,2)])) }
  catch { /* A tab with storage disabled keeps the in-memory log. */ }
}

type View = 'closed' | 'line' | 'choices' | 'log'
export function useMaster(gameId: string, game: Game, opening: boolean, enabled: boolean, prefs: Prefs, speaker: Character) {
  const id = speaker === 'xuan' ? gameId : gameId + '/' + speaker
  const memo = useRef<Conversation | null>(null)
  const [view, setView] = useState<View>('closed')
  const [latest, setLatest] = useState<Played>()
  const [offset, setOffset] = useState(0)
  const timer = useRef(0)
  // Moving needs the board prompt back, but let the spoken line finish.
  const hide = useCallback(() => {
    window.clearTimeout(timer.current)
    setView('closed')
  }, [])
  const close = useCallback(() => {
    stopVoice()
    hide()
  }, [hide])
  const show = useCallback((line: Played) => {
    setLatest(line)
    setView('line')
    // The four-second visual hint and the audio clip have independent lifetimes.
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setView('closed'), 4000)
    if (prefs.voice && prefs.voiceLevel > 0) playVoice(voiceUrl(line), prefs.voiceLevel / 100)
  }, [prefs.voice, prefs.voiceLevel])

  useEffect(() => {
    if (!enabled || !prefs.dialogue) close()
  }, [enabled, prefs.dialogue, close])
  useEffect(() => {
    if (!enabled || !prefs.dialogue) return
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
    // During casting, use only the recorded takes, never substitute the master's voice.
    if (speaker !== 'xuan') {
      const move = game.history.at(-1)
      const lost = !log.ended && game.result?.winner === 0
      const proud = !game.result && move?.seat === 1 && (move.claimed != null ||
        (speaker !== 'tuan' && move.captured)) && game.history.length > log.highWater && !log.count
      log.highWater = Math.max(log.highWater,game.history.length)
      log.ended = !!game.result
      if (lost || proud) {
        const take: Played = { cue: lost ? 'lose' : 'cpuSeal', index: lost ? 1 : 0, speaker }
        log.count++
        log.recent.push(take)
        if (!document.hidden) show(take)
      }
      storeLog(log)
      return
    }
    const line = advance(log, game, opening, prefs.frequency, Date.now())
    storeLog(log)
    if (line && !document.hidden) show(line)
  }, [id, game, opening, enabled, prefs.dialogue, prefs.frequency, close, show, speaker])
  useEffect(() => {
    const onVisibilityChange = () => { if (document.hidden) close() }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && view !== 'closed') { e.preventDefault(); close() }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      document.removeEventListener('keydown', esc)
    }
  }, [close, view])
  useEffect(() => () => { window.clearTimeout(timer.current); stopVoice() }, [])
  const log = memo.current
  const choose = () => {
    window.clearTimeout(timer.current)
    stopVoice()
    setView('choices')
  }
  const browse = (index: number) => {
    stopVoice()
    setOffset(index)
    setView('log')
  }
  const answer = (key: Reply) => {
    if (!log || log.id !== id) return
    const line = say(log, key)
    if (line) { log.lastAt = Date.now(); storeLog(log); show(line) }
  }
  const recent = log?.recent ?? []
  const visible = enabled && prefs.dialogue && log?.id === id && view !== 'closed'
  const current = view === 'log' ? recent.at(-1 - offset) : latest
  const line = visible && view === 'line' && current && <aside className="float-note master-talk line" role="status" key={current.cue + current.index}>
    <div className="quotation"><MessageCircle aria-hidden="true"/><span>{quote(current)}</span></div>
  </aside>
  const strip = visible && view !== 'line' && <aside className={'master-talk ' + view} aria-label="棋間對話">
    {view === 'choices' ? <>
      {repliesFor(latest?.cue).map(key => <button key={key} className="answer" aria-label={responses[key]} title={responses[key]} onClick={() => answer(key)}>
        <span>{responses[key]}</span><b>{shortReply[key]}</b>
      </button>)}
      <button className="history" disabled={!recent.length} aria-label="最近對話" onClick={() => browse(0)}><History/></button>
    </> : current && <>
      {view === 'log' && <button disabled={offset >= recent.length-1} aria-label="上一句" onClick={() => browse(offset+1)}><ChevronLeft/></button>}
      <button className="quotation" onClick={choose} title="點一下回話">
        <MessageCircle/><span aria-live="polite">{quote(current)}</span>
      </button>
      {view === 'log' && <>
        <button disabled={!offset} aria-label="下一句" onClick={() => browse(offset-1)}><ChevronRight/></button>
        {prefs.voice && prefs.voiceLevel > 0 && <button className="replay-voice" aria-label="重播這句" title="重播這句"
          onClick={() => playVoice(voiceUrl(current), prefs.voiceLevel / 100)}><Volume2/></button>}
      </>}
    </>}
    <button className="end-talk" aria-label="收起對話" onClick={close}><X/></button>
  </aside>
  return { strip, line, choose, hide, close, latest: prefs.dialogue && log?.id === id ? latest : undefined }
}
