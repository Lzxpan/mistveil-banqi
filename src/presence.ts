import { useSyncExternalStore } from 'react'
import { PROTOCOL, isBrowserId, type ClientMessage, type QueueStats } from './protocol.ts'

const KEY = 'mist-banqi.presence.v1'
let tabId: string | undefined

// No nickname, seat token or device data. Without storage the fallback is
// scoped to this tab and remains stable across reconnects.
export function getBrowserId(): string {
  try {
    const saved = window.localStorage.getItem(KEY)
    if (isBrowserId(saved)) return saved
  } catch { /* Private browsing can disable storage. */ }
  tabId ??= Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('')
  try { window.localStorage.setItem(KEY, tabId) } catch { /* Tab only. */ }
  return tabId
}

export function roomUrl(remote?: string) {
  const url = new URL('/ws', remote || window.location.href)
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'
  return url
}

export function announcePresence(socket: WebSocket) {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: 'presence', version: PROTOCOL, browserId: getBrowserId() } satisfies ClientMessage))
  }
}

export function presenceChanged(event: StorageEvent) {
  return event.key === KEY && isBrowserId(event.newValue)
}

// Cover and local play only. Room sockets register on entry instead. Failure
// here must never cause a game notice, a room retry or a solo UI update.
export function watchPresence(remote?: string) {
  if (window.location.protocol === 'file:' || typeof WebSocket === 'undefined') return
  let socket: WebSocket | null = null
  let timer: number | undefined
  let retries = 0
  let active = true

  function release() {
    window.clearTimeout(timer)
    const current = socket
    socket = null
    current?.close()
  }

  function connect() {
    if (!active || socket || navigator.onLine === false) return
    window.clearTimeout(timer)
    let ws: WebSocket
    try { ws = new WebSocket(roomUrl(remote)) } catch { return }
    socket = ws
    ws.onopen = () => {
      if (socket !== ws) return
      retries = 0
      announcePresence(ws)
    }
    ws.onclose = () => {
      if (socket !== ws) return
      socket = null
      timer = window.setTimeout(connect, Math.min(2000 * 2 ** retries++, 30_000))
    }
  }

  function sync(event: StorageEvent) {
    // Two simultaneous first visits may have generated different IDs.
    if (socket && presenceChanged(event)) announcePresence(socket)
  }
  window.addEventListener('pagehide', release)
  window.addEventListener('offline', release)
  window.addEventListener('pageshow', connect)
  window.addEventListener('online', connect)
  window.addEventListener('storage', sync)
  queueMicrotask(connect)
  return () => {
    active = false
    release()
    window.removeEventListener('pagehide', release)
    window.removeEventListener('offline', release)
    window.removeEventListener('pageshow', connect)
    window.removeEventListener('online', connect)
    window.removeEventListener('storage', sync)
  }
}

// Only the matchmaking panel subscribes. Statistics never update RoomState.
const listeners = new Set<() => void>()
let latest: QueueStats | null = null
let expiry: number | undefined

export function publishQueueStats(stats: QueueStats | null) {
  window.clearTimeout(expiry)
  if (stats) {
    // Heartbeats refresh every ten seconds. Drop stale values after two misses.
    expiry = window.setTimeout(() => publishQueueStats(null), 25_000)
    if (latest?.code === stats.code && latest.online === stats.online &&
        latest.queued === stats.queued && latest.matching === stats.matching) return
  }
  if (latest === stats) return
  latest = stats
  for (const update of listeners) update()
}

function subscribe(update: () => void) {
  listeners.add(update)
  return () => { listeners.delete(update) }
}

export function useQueueStats(code: string) {
  return useSyncExternalStore(subscribe, () => latest?.code === code ? latest : null)
}
