import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronRight, LockKeyhole, MessageCircle, Send, Swords } from 'lucide-react'
import { consent } from '../account'
import { opposite, readValue, saveValue } from '../game/table.ts'
import type { Preference, RoomState } from '../protocol.ts'
import { useQueueStats, type useRoom } from '../useRoom.ts'

type Network = ReturnType<typeof useRoom>
type Connected = Network & { room: RoomState }

const reminderKey = 'mist-banqi.queue-reminder.v1'

function QueueReminder({ room, seconds }: { room: RoomState, seconds: number }) {
  const stats = useQueueStats(room.code)
  const [seen, setSeen] = useState(() => {
    try { return sessionStorage.getItem(reminderKey) } catch { return null }
  })
  const minute = Math.floor(seconds / 60)
  const reminder = room.code + '/' + room.queueStartedAt + '/' + minute
  const ask = minute > 0 && seen !== reminder
  function acknowledge() {
    // Acknowledging a reminder never sends a leave/rejoin or changes queue priority.
    setSeen(reminder)
    try { sessionStorage.setItem(reminderKey, reminder) } catch { /* Keep this tab's in-memory acknowledgment. */ }
  }
  return <>
    <div className="queue-population">
      {stats ? <>
        <span>全站在線 <b>{stats.online}</b> 人</span>
        <span>快配中 <b>{stats.queued}</b> 人</span>
        <span>同玩法 <b>{stats.matching}</b> 人</span>
        <span>（含自己）</span>
      </> : '暫時無法取得線上與配對人數'}
    </div>
    <div className="queue-reminder">
      <span role="timer">下次提醒 <b>{60 - seconds % 60}</b> 秒</span>
      <span role="status">{ask ? <strong key={minute}>繼續配對嗎？</strong> : '未回覆仍會繼續配對'}</span>
      {ask && <button className="primary" onClick={acknowledge}>繼續等待</button>}
    </div>
  </>
}

export function SearchStatus({ room, clockOffset }: { room: RoomState, clockOffset: number }) {
  const quick = room.mode === 'match'
  // Server time survives a backgrounded tab, a dropped connection and a reload.
  const start = quick && room.queueStartedAt != null ? room.queueStartedAt - clockOffset : null
  const [seconds, setSeconds] = useState(() => start === null ? 0 : Math.max(0, Math.floor((Date.now() - start) / 1000)))
  useEffect(() => {
    const localStart = performance.now()
    let timer: number
    function tick() {
      window.clearTimeout(timer)
      const ms = start === null ? performance.now() - localStart : Math.max(0, Date.now() - start)
      setSeconds(Math.floor(ms / 1000))
      timer = window.setTimeout(tick, 1000 - ms % 1000)
    }
    tick()
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [start])
  const elapsed = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
  return <>
    <h3>{quick ? '搜尋對手中' : '等待棋友加入'} <time>已等候 {elapsed}</time></h3>
    {quick && <QueueReminder room={room} seconds={seconds}/>}
  </>
}

export function Opening({ net, chat, exit }: { net: Connected, chat: ReactNode, exit: () => void }) {
  const { room, send, reconnecting } = net
  const opponent = room.players[opposite(room.seat)]!
  const [choice, select] = useState<Preference>(() =>
    readValue<Preference>('rematch-order', 'first') === 'second' ? 'second' : 'first')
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
    <button className="primary" disabled={locked || offline} onClick={() => {
      saveValue('rematch-order', choice)
      send({type:'order', round:room.round, preference:choice})
    }}>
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
    if(!consent()){setWarning('同意聊天規範後才可發言。');return}
    send({ type: 'chat', round: room.round, text, rules:true })
    setDraft('')
    setWarning('')
    input.current?.focus()
  }
  return <div className="chat">
    <div className="chat-meta">
      <strong>{opponent.name}</strong>
      <details className="player-tools"><summary>玩家管理</summary>
        <div><button onClick={()=>send({type:'moderate',round:room.round,action:room.blocked?'unblock':'block'})}>{room.blocked?'解除封鎖':'封鎖訊息'}</button>
        <button onClick={()=>send({type:'moderate',round:room.round,action:'report',kind:'name'})}>檢舉暱稱</button>
        <button onClick={()=>send({type:'moderate',round:room.round,action:'report',kind:'player'})}>檢舉玩家</button></div>
      </details>
      <span>{!room.game ? (room.dice ? '擲骰中' : '選序中') : room.game.result ? '本局結束' : room.game.turn === room.seat ? '你的回合' : '對手回合'} {timer}</span>
    </div>
    <ol ref={log} role="log" aria-label="本局聊天紀錄" aria-live="polite"
      onScroll={e => { const el = e.currentTarget; follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 36 }}>
      {!messages.length && <li className="empty-chat"><MessageCircle/>和對手打個招呼吧！</li>}
      {messages.map(m => <li className={m.seat === room.seat ? 'mine' : 'theirs'} key={m.id}>
        <small>{m.seat === room.seat ? '你' : opponent.name}　<time>{new Date(m.at).toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false})}</time></small>
        <span dir="auto">{m.text}</span>
        {m.seat!==room.seat && <button className="report-chat" aria-label="檢舉這則訊息" onClick={()=>send({type:'moderate',round:room.round,action:'report',id:m.id})}>檢舉</button>}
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
