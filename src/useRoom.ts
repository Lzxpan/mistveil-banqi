import { useCallback, useEffect, useRef, useState } from 'react'
import { readAppearance } from './appearance.ts'
import { announcePresence, getBrowserId, presenceChanged, publishQueueStats, roomUrl, watchPresence } from './presence.ts'
import { PROTOCOL, isAvatarId, turnIndex, type AvatarId, type ChatMessage, type ClientMessage, type RoomState, type ServerMessage } from './protocol.ts'

export { useQueueStats } from './presence.ts'

type Entry = Extract<ClientMessage, { type: 'create' | 'match' | 'join' | 'resume' }>
type Resume = Extract<Entry, { type: 'resume' }>
type Commands = { send: (message: ClientMessage) => void; leave: () => void }

const SESSION_KEY = 'mist-banqi.room.v1'
import { base, consent, identity } from './account'
const idle = { liveChat: null as ChatMessage | null, room: null as RoomState | null, connecting: false, reconnecting: false, clockOffset: 0 }

function selectedAvatar(): AvatarId {
  const { avatarId } = readAppearance()
  return isAvatarId(avatarId) ? avatarId : 'player'
}

function readSession(): Resume | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null')
    if (typeof saved?.code === 'string' && saved.code.length === 6 &&
        typeof saved.token === 'string' && saved.token.length > 0) {
      return { type: 'resume', code: saved.code, token: saved.token }
    }
  } catch { /* Session storage may be unavailable in private browsing. */ }
  return null
}

function saveSession(session: Resume | null) {
  try {
    if (session) sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else sessionStorage.removeItem(SESSION_KEY)
  } catch { /* The open tab can still reconnect using its in-memory token. */ }
}

export function useRoom(notify: (text: string) => void) {
  const remote = base || import.meta.env.VITE_GAME_ORIGIN
  const [view, setView] = useState(() =>
    readSession() ? { ...idle, connecting: true, reconnecting: true } : idle,
  )
  const commands = useRef<Commands | null>(null)
  const showNotice = useRef(notify)
  useEffect(() => { showNotice.current = notify }, [notify])
  const send = useCallback((message: ClientMessage) => commands.current?.send(message), [])
  const leave = useCallback(() => commands.current?.leave(), [])
  const passive = !view.room && !view.connecting
  useEffect(() => {
    if (passive) return watchPresence(remote)
  }, [passive])

  useEffect(() => {
    const alertPlayer = (message: string) => showNotice.current(message)
    let session = readSession()
    let socket: WebSocket | null = null
    let timer: number | undefined
    let retries = 0
    let pending: { round: number, ply: number } | undefined
    let ready = false
    let active = true
    let sentAvatar: AvatarId | undefined

    function syncAvatar() {
      if (!ready || socket?.readyState !== WebSocket.OPEN) return
      const avatarId = selectedAvatar()
      if (sentAvatar === avatarId) return
      socket.send(JSON.stringify({ type: 'avatar', avatarId } satisfies ClientMessage))
      sentAvatar = avatarId
    }

    function appearanceChanged(event: StorageEvent) {
      if (event.key === 'mist-appearance-v1') syncAvatar()
      if (socket && ready && presenceChanged(event)) announcePresence(socket)
    }

    // Disarm callbacks first. A late close from the previous socket must not
    // overwrite a newer seat or start another reconnect loop.
    function disconnect(voluntary = false) {
      window.clearTimeout(timer)
      publishQueueStats(null)
      const ws = socket
      socket = null
      ready = false
      pending = undefined
      if (voluntary && ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'leave' }))
      }
      ws?.close()
    }

    function reset(voluntary = false) {
      disconnect(voluntary)
      session = null
      saveSession(null)
      retries = 0
      setView(idle)
    }

    function retry() {
      disconnect()
      if (!session) {
        reset()
        alertPlayer('無法連上對戰伺服器，請稍後再試。')
        return
      }
      if (retries === 0) alertPlayer('連線中斷，正在重新連線。')
      setView(prev => ({ ...prev, connecting: !prev.room, reconnecting: true }))
      const delay = Math.min(500 * 2 ** retries++, 5000)
      timer = window.setTimeout(resume, delay)
    }

    function resume() {
      if (active && session && !socket) connect(session)
    }

    function connect(entry: Entry, started = performance.now()) {
      window.clearTimeout(timer)
      if (window.location.protocol === 'file:') {
        reset()
        alertPlayer('請從遊戲網站開啟線上對戰。')
        return
      }
      setView(prev => ({ ...prev, connecting: !prev.room, reconnecting: entry.type === 'resume' }))
      let ws: WebSocket
      try {
        ws = new WebSocket(roomUrl(remote))
      } catch {
        reset()
        alertPlayer('無法建立連線，請確認網站支援線上對戰。')
        return
      }
      socket = ws
      let opened = false
      function lost() {
        if (socket !== ws) return
        // An idle server may respond to the first upgrade with a wake-up
        // page. Retry only before an entry request could have been delivered.
        if (!opened && !session && remote && performance.now() - started < 30_000) {
          disconnect()
          void fetch(remote, { method: 'HEAD', mode: 'no-cors', credentials: 'omit', cache: 'no-store' }).catch(() => {})
          timer = window.setTimeout(() => connect(entry, started), 2000)
        } else retry()
      }
      timer = window.setTimeout(() => {
        if (!ready) lost()
      }, 8000)
      ws.onopen = () => {
        opened = true
        if (socket !== ws) return
        sentAvatar = selectedAvatar()
        ws.send(JSON.stringify({ ...entry, ...identity(), avatarId: sentAvatar, version: PROTOCOL, browserId: getBrowserId() }))
      }
      ws.onclose = ws.onerror = lost
      ws.onmessage = event => {
        if (socket !== ws) return
        let msg: ServerMessage
        try {
          msg = JSON.parse(event.data)
          if (!msg || !['left', 'error', 'state', 'chat', 'queueStats'].includes(msg.type)) throw new Error('Unknown message')
        } catch {
          reset()
          alertPlayer('對戰伺服器回應異常，請重新連線。')
          return
        }
        if (msg.type === 'left') {
          reset()
          alertPlayer(msg.message || '房間已到期，或此座位已在其他分頁接回。')
        } else if (msg.type === 'error') {
          pending = undefined
          if (!ready) reset()
          alertPlayer(msg.message)
        } else if (msg.type === 'queueStats') {
          if (ready && session?.code === msg.code) publishQueueStats(msg)
        } else if (msg.type === 'chat') {
          setView(prev => {
            const room = prev.room
            if (!room || room.round !== msg.round || (room.chat?.at(-1)?.id ?? -1) >= msg.message.id) return prev
            return { ...prev, liveChat: msg.message, room: { ...room, chat: [...(room.chat ?? []), msg.message].slice(-100) } }
          })
        } else if (msg.type === 'state') {
          window.clearTimeout(timer)
          if (msg.queueStartedAt == null) publishQueueStats(null)
          if (pending && (!msg.game || pending.round !== msg.round || pending.ply !== turnIndex(msg.game) || msg.game.result)) pending = undefined
          if (!ready) {
            ready = true
            syncAvatar() // The selection can change while the room is opening.
          }
          retries = 0
          if (session?.token !== msg.token || session.code !== msg.code) {
            session = { type: 'resume', code: msg.code, token: msg.token }
            saveSession(session)
          }
          const clockOffset = msg.now - Date.now()
          setView(prev => {
            const sameRound = prev.room?.code === msg.code && prev.room.round === msg.round
            const chat = msg.chat ?? (sameRound ? prev.room?.chat : []) ?? []
            return { liveChat: null, room: { ...msg, chat }, connecting: false, reconnecting: false, clockOffset }
          })
        }
      }
    }

    commands.current = {
      leave: () => reset(true),
      send(message) {
        if (message.type === 'leave') return reset(true)
        if (message.type === 'create' || message.type === 'match' ||
            message.type === 'join' || message.type === 'resume') {
          if (!socket && !session) {
            if (message.type!=='resume' && message.name?.trim()) consent()
            connect(message)
          }
          return
        }
        // Never replay a pending move after resuming. The server returns the
        // authoritative board with the current round and ply.
        if (ready && socket?.readyState === WebSocket.OPEN) {
          if (message.type === 'play') {
            if (pending) return
            pending = message
          }
          socket.send(JSON.stringify(message))
        } else alertPlayer('尚未連上房間，請稍候再試。')
      },
    }

    function hide() {
      disconnect()
      if (!session) setView(idle)
    }
    // Reload and back/forward navigation release the transport, not the seat.
    window.addEventListener('pagehide', hide)
    window.addEventListener('pageshow', resume)
    window.addEventListener('online', resume)
    window.addEventListener('mist-appearance', syncAvatar)
    window.addEventListener('storage', appearanceChanged)
    queueMicrotask(resume)
    return () => {
      active = false
      commands.current = null
      window.removeEventListener('pagehide', hide)
      window.removeEventListener('pageshow', resume)
      window.removeEventListener('online', resume)
      window.removeEventListener('mist-appearance', syncAvatar)
      window.removeEventListener('storage', appearanceChanged)
      disconnect()
    }
  }, [])

  return { ...view, send, leave }
}
