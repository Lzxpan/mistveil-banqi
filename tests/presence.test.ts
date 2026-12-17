import assert from 'node:assert/strict'
import test from 'node:test'
import { getBrowserId, watchPresence } from '../src/presence.ts'
import { PROTOCOL } from '../src/protocol.ts'

test('封面與單機只送匿名識別，跨分頁共用，離頁釋放、回頁接回，file 不連線', async t => {
  class MockSocket {
    static OPEN = 1
    readyState = 1
    onopen?: () => void
    onclose?: () => void
    constructor(readonly url: URL) {
      sockets.push(this)
      queueMicrotask(() => this.onopen?.())
    }
    send(s: string) { messages.push(JSON.parse(s)) }
    close() { this.readyState = 3; this.onclose?.() }
  }
  const sockets: MockSocket[] = []
  const messages: unknown[] = []
  const tab = new EventTarget()
  const storage = new Map<string, string>()
  const location = new URL('https://example.org/game/?room=ABC123')
  let blocked = false
  const original = globalThis.WebSocket
  Object.assign(tab, {
    location, clearTimeout, setTimeout,
    get localStorage() { return {
      getItem(key: string) { if (blocked) throw new Error('disabled'); return storage.get(key) ?? null },
      setItem(key: string, value: string) { storage.set(key, value) },
    } },
  })
  Object.assign(globalThis, { window: tab, WebSocket: MockSocket })
  t.after(() => {
    Reflect.deleteProperty(globalThis, 'window')
    Object.assign(globalThis, { WebSocket: original })
  })
  const flush = () => new Promise<void>(resolve => setImmediate(resolve))
  const stop = watchPresence('https://server.example.org')
  await flush()
  assert.equal(sockets[0]?.url.href, 'wss://server.example.org/ws')
  const browserId = getBrowserId()
  assert.match(browserId, /^[a-f0-9]{32}$/)
  assert.deepEqual([...storage.values()], [browserId])
  assert.deepEqual(messages, [{ type: 'presence', version: PROTOCOL, browserId }])
  tab.dispatchEvent(new Event('pagehide'))
  assert.equal(sockets[0].readyState, 3)
  tab.dispatchEvent(new Event('pageshow'))
  await flush()
  assert.deepEqual(messages[1], messages[0])
  stop?.()
  assert.equal(sockets[1].readyState, 3)
  tab.dispatchEvent(new Event('online'))
  await flush()
  assert.equal(sockets.length, 2)
  blocked = true
  assert.equal(getBrowserId(), getBrowserId())
  location.href = 'file:///tmp/game.html'
  const offline = watchPresence('https://server.example.org')
  await flush()
  assert.equal(sockets.length, 2)
  offline?.()
})
