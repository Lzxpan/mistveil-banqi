import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronRight, LockKeyhole, MessageCircle, Send, Swords } from 'lucide-react'
import { opposite } from '../game/table.ts'
import type { Preference, RoomState } from '../protocol.ts'
import type { useRoom } from '../useRoom.ts'

type Network = ReturnType<typeof useRoom>
type Connected = Network & { room: RoomState }

export function SearchStatus({ mode }: { mode: RoomState['mode'] }) {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const timer = window.setInterval(() => setSeconds(Math.floor((performance.now() - start) / 1000)), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const elapsed = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
  return <>
    <h3>{mode === 'match' ? '搜尋對手中' : '等待棋友加入'} <time>{elapsed}</time></h3>
    {mode === 'match' && <p>{seconds < 90 ? '正在尋找相同玩法的玩家，請保持本頁開啟。' : '還沒有找到對手，搜尋會繼續。也可以取消配對，改開好友房。'}</p>}
  </>
}

export function Opening({ net, chat, exit }: { net: Connected, chat: ReactNode, exit: () => void }) {
  const { room, send, reconnecting } = net
  const opponent = room.players[opposite(room.seat)]!
  const [choice, select] = useState<Preference>('first')
  const selected = room.preference ?? choice
  const locked = room.preference != null
  const offline = !opponent.online || reconnecting
  return <div className="opening center">
    <div className="steps"><span><Check/>找到對手</span><ChevronRight/><span><Check/>規則相符</span><ChevronRight/><b>選序</b></div>
    <h3><Swords/>{opponent.name}</h3>
    <p>雙方確認後開局。若選擇相同，<br/>由伺服器隨機抽籤決定先手。</p>
    <div className="preferences">
      {(['first','second'] as const).map(value =>
        <button key={value} className="secondary" disabled={locked || offline} aria-pressed={selected === value}
          onClick={() => select(value)}>{value === 'first' ? '我要先手' : '我要後手'}</button>)}
    </div>
    <p role="status" className="minor">{reconnecting ? '正在重新連線…' : !opponent.online ? '等待對手重新連線…' :
      locked ? '已確認選序，等待對手確認' : room.opponentReady ? '對手已確認，輪到你選擇' : '請在 15 分鐘內確認，確認後無法修改。'}</p>
    <button className="primary" disabled={locked || offline} onClick={() => send({type:'order', round:room.round, preference:choice})}>
      {locked && <LockKeyhole/>}{locked ? '已確認選序' : '確認選序'}
    </button>
    <div className="buttons">{chat}<button className="secondary" onClick={exit}>離開並回大廳</button></div>
  </div>
}

export function ChatButton({ unread, open }: { unread: number, open: () => void }) {
  return <button className="secondary chat-control" aria-label="聊天" onClick={open}>
    <MessageCircle/>聊天{unread > 0 && <b aria-label={unread + ' 則未讀'}>{unread > 99 ? '99+' : unread}</b>}
  </button>
}

export function Chat({ net, timer }: { net: Connected, timer: ReactNode }) {
  const { room, send, reconnecting } = net
  const opponent = room.players[opposite(room.seat)]!
  const messages = room.chat ?? []
  const log = useRef<HTMLOListElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const sent = useRef<number[]>([])
  const [draft, setDraft] = useState('')
  const [warning, setWarning] = useState('')
  const length = Array.from(draft).length
  const blocked = reconnecting || !opponent.online
  const newest = messages.at(-1)
  const follow = useRef(true)
  useEffect(() => {
    const el = log.current!
    if (follow.current || newest?.seat === room.seat) el.scrollTop = el.scrollHeight
  }, [newest?.id, room.seat])
  useEffect(() => {
    const el = log.current!
    const observer = new ResizeObserver(() => {
      if (follow.current) el.scrollTop = el.scrollHeight
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function submit() {
    const text = draft.trim()
    if (blocked || !text || length > 300) return
    const now = performance.now()
    sent.current = sent.current.filter(time => now - time < 1000)
    if (sent.current.length >= 2) { setWarning('每秒最多兩則，請稍後再送出。'); return }
    sent.current.push(now)
    send({ type: 'chat', round: room.round, text })
    setDraft('')
    setWarning('')
    input.current?.focus()
  }
  return <div className="chat">
    <div className="chat-meta">
      <strong>{opponent.name}</strong>
      <span>{!room.game ? (room.dice ? '擲骰中' : '選序中') : room.game.result ? '本局結束' : room.game.turn === room.seat ? '你的回合' : '對手回合'} {timer}</span>
    </div>
    <ol ref={log} role="log" aria-label="本局聊天紀錄" aria-live="polite"
      onScroll={e => { const el = e.currentTarget; follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 36 }}>
      {!messages.length && <li className="empty-chat"><MessageCircle/>和對手打個招呼吧！</li>}
      {messages.map(m => <li className={m.seat === room.seat ? 'mine' : 'theirs'} key={m.id}>
        <small>{m.seat === room.seat ? '你' : opponent.name}　<time>{new Date(m.at).toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false})}</time></small>
        <span dir="auto">{m.text}</span>
      </li>)}
    </ol>
    <form onSubmit={e => { e.preventDefault(); submit() }}>
      <textarea aria-label="訊息" value={draft} maxLength={600} rows={2} disabled={blocked}
        placeholder="輸入訊息…" onChange={e => {setDraft(e.target.value); setWarning('')}}
        onKeyDown={e => {
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
            e.preventDefault()
            submit()
          }
        }}/>
      <button className="primary" aria-label="送出訊息" disabled={blocked || !draft.trim() || length > 300} type="submit"><Send/>送出</button>
    </form>
    <div className="chat-counter"><span role="status">{reconnecting ? '正在重新連線…' : opponent.left ? '對手已離房' :
      blocked ? '等待對手重新連線…' : warning || (length > 300 ? '超過字數限制' : '僅限本局雙方，最多保留 100 則。')}</span>
      <span className={length > 300 ? 'excess' : ''}>{length} / 300</span>
    </div>
  </div>
}
