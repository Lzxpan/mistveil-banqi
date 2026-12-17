import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle, History, Volume2, X } from 'lucide-react'
import { advance, newConversation, repliesFor, responses, say, type Conversation, type Frequency, type Remark, type Reply } from '../game/conversation.ts'
import { cast, expression, quote, voicePath, type Mood } from '../game/cast.ts'
import type { Game } from '../game/rules.ts'
import { asset, avatarUrl, character, people, type Character, type Avatar } from '../appearance.ts'
import { playVoice, stopVoice } from '../audio.ts'

// Standalone A3 clips predate the shared asset data blocks.
export function voiceUrl(line: Remark) {
  if (!line.speaker || line.speaker === 'xuan') {
    const embedded = document.getElementById('voice-' + line.cue + line.index)?.textContent
    if (embedded) return embedded
  }
  return asset(voicePath(line))
}

export function portraitUrl(id: Avatar, mood: Mood) {
  return mood === 'neutral' || id === 'player' || id === 'xuan'
    ? avatarUrl(id) : asset('art/expressions/' + id + '-' + mood + '.webp')
}

export function SpeakingPortrait({ id, mood, alt = '' }: { id: Avatar, mood: Mood, alt?: string }) {
  return <img src={portraitUrl(id, mood)} alt={alt} data-mood={mood} onError={({ currentTarget }) => {
    const base = avatarUrl(id)
    if (currentTarget.getAttribute('src') !== base) currentTarget.src = base
  }}/>
}

type Prefs = { dialogue: boolean, frequency: Frequency, voice: boolean, voiceLevel: number }
// Older builds saved separate switches. Honour either kind of opt-out.
export function canSpeak(prefs: Prefs) {
  return prefs.dialogue && prefs.voice && prefs.voiceLevel > 0
}

const shortReply = { retort: '別得意', thanks: '好棋！', challenge: '接招吧', mercy: '讓我吧' }
const storageKey = 'mist-conversations-v1'
function readLogs(): Conversation[] {
  try {
    const logs = JSON.parse(sessionStorage.getItem(storageKey) || '[]')
    if (!Array.isArray(logs)) return []
    return logs.filter((log: Conversation) => {
      if (!log || typeof log.id !== 'string' || !Array.isArray(log.seen) || !Array.isArray(log.recent)) return false
      if (!log.speaker) {
        // The two-take preview used lose[1] for its second sample. In the
        // complete script that same recording is the first concession.
        log.speaker = character(log.id.split('/').at(-1))
        if (log.speaker !== 'xuan') {
          log.recent.forEach(r => { if (r?.cue === 'lose' && r.index === 1) r.index = 0 })
          log.seen = log.recent.map(r => r.cue + r.index)
        }
      }
      return Object.hasOwn(cast, log.speaker) && log.recent.every(r =>
        r && (r.speaker ?? 'xuan') === log.speaker && Object.hasOwn(cast[log.speaker], r.cue)
        && Number.isInteger(r.index) && typeof quote(r) === 'string')
    })
  } catch { return [] }
}
function storeLog(log: Conversation) {
  try { sessionStorage.setItem(storageKey, JSON.stringify([log,...readLogs().filter(l => l.id !== log.id).slice(0,2)])) }
  catch { /* A tab with storage disabled keeps the in-memory log. */ }
}

type View = 'closed' | 'line' | 'choices' | 'log'
export function useMaster(gameId: string, game: Game, opening: boolean, enabled: boolean, prefs: Prefs, speaker: Character) {
  const id = speaker === 'xuan' ? gameId : gameId + '/' + speaker
  const speaking = canSpeak(prefs)
  const memo = useRef<Conversation | null>(null)
  const [view, setView] = useState<View>('closed')
  const [latest, setLatest] = useState<Remark>()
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
  const show = useCallback((line: Remark) => {
    if (!speaking) return
    setLatest(line)
    setView('line')
    // The four-second visual hint and the audio clip have independent lifetimes.
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setView('closed'), 4000)
    playVoice(voiceUrl(line), prefs.voiceLevel / 100)
  }, [speaking, prefs.voiceLevel])

  useEffect(() => {
    if (!enabled || !speaking) close()
  }, [enabled, speaking, close])
  useEffect(() => {
    if (!enabled) return
    const restored = memo.current?.id !== id
    if (restored) {
      close()
      const previous = readLogs().find(l => l.id === id && l.speaker === speaker)
      const log = previous ?? newConversation(id, speaker)
      memo.current = log
      setLatest(log.recent.at(-1))
    }
    const log = memo.current
    if (!log) return
    // Mark missed events without generating lines or adding them to recent
    // dialogue. Unmuting or reloading must never replay a skipped turn.
    if (!speaking || (restored && (game.history.length || game.result))) {
      log.greeted ||= opening
      log.started ||= !opening
      log.highWater = Math.max(log.highWater, game.history.length)
      log.nextPly = Math.max(log.nextPly, log.highWater + 4)
      log.ended = !!game.result
      storeLog(log)
      return
    }
    const line = advance(log, game, opening, prefs.frequency, Date.now())
    storeLog(log)
    if (line && !document.hidden) show(line)
  }, [id, game, opening, enabled, speaking, prefs.frequency, close, show, speaker])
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
  const visible = enabled && speaking && log?.id === id && view !== 'closed'
  const current = view === 'log' ? recent.at(-1 - offset) : latest
  const mood: Mood = speaker === 'xuan' ? 'neutral'
    : game.result ? game.result.winner === 1 ? 'happy' : game.result.winner === 0 ? 'sad' : 'neutral'
    : visible && view !== 'choices' ? expression(current?.cue) : 'neutral'
  const choices = speaker === 'xuan' ? responses : {
    ...responses, thanks: people[speaker][0] + '，好棋！', mercy: '這回就讓我吧。',
  }
  const line = visible && view === 'line' && current && <aside className="float-note master-talk line" role="status" key={current.cue + current.index}>
    <div className="quotation"><MessageCircle aria-hidden="true"/><span>{quote(current)}</span></div>
  </aside>
  const strip = visible && view !== 'line' && <aside className={'master-talk ' + view} aria-label="棋間對話">
    {view === 'choices' ? <>
      {repliesFor(latest?.cue).map(key => <button key={key} className="answer" aria-label={choices[key]} title={choices[key]} onClick={() => answer(key)}>
        <span>{choices[key]}</span><b>{shortReply[key]}</b>
      </button>)}
      <button className="history" disabled={!recent.length} aria-label="最近對話" onClick={() => browse(0)}><History/></button>
    </> : current && <>
      {view === 'log' && <button disabled={offset >= recent.length-1} aria-label="上一句" onClick={() => browse(offset+1)}><ChevronLeft/></button>}
      <button className="quotation" onClick={choose} title="點一下回話">
        <MessageCircle/><span aria-live="polite">{quote(current)}</span>
      </button>
      {view === 'log' && <>
        <button disabled={!offset} aria-label="下一句" onClick={() => browse(offset-1)}><ChevronRight/></button>
        <button className="replay-voice" aria-label="重播這句" title="重播這句"
          onClick={() => playVoice(voiceUrl(current), prefs.voiceLevel / 100)}><Volume2/></button>
      </>}
    </>}
    <button className="end-talk" aria-label="收起對話" onClick={close}><X/></button>
  </aside>
  // A follow-up reply after the final move must not replace the farewell in the result dialog.
  const parting = game.result && speaking && log?.id === id
    ? recent.findLast(r => r.cue === 'win' || r.cue === 'lose' || r.cue === 'draw') : undefined
  return { strip, line, choose, hide, close, mood, parting }
}
