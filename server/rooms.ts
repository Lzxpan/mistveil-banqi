import { randomBytes, randomInt } from 'node:crypto'
import { WebSocket, type WebSocketServer } from 'ws'
import { applyAction, createMatch, type Match, type Result, type Seat } from '../src/game/rules.ts'
import {
  RECONNECT_MS, ROOM_ALPHABET, TURN_MS,
  type ClientMessage, type RoomPlayer, type RoomState, type ServerMessage,
} from '../src/protocol.ts'

const IDLE_MS = 15 * 60_000
const SEATS = [0, 1] as const
const other = (seat: Seat): Seat => seat === 0 ? 1 : 0

interface Player {
  socket: WebSocket | null
  name: string
  token: string
  reconnectUntil: number | null
  left: boolean
  rematch: boolean
  lastDraw: number
}

interface Room {
  code: string
  mode: RoomState['mode']
  players: [Player, Player | null]
  match: Match | null
  round: number
  first: Seat
  drawOffer: Seat | null
  deadline: number | null
  expires: number
}

function newPlayer(socket: WebSocket, name: unknown, seat: Seat): Player {
  const clean = typeof name === 'string'
    ? name.replace(/[\p{Cc}\p{Cf}]/gu, '').trim().replace(/\s+/gu, ' ')
    : ''
  return {
    socket, name: Array.from(clean).slice(0, 12).join('') || (seat === 0 ? '棋友一' : '棋友二'),
    token: randomBytes(24).toString('base64url'), reconnectUntil: null,
    left: false, rematch: false, lastDraw: -Infinity,
  }
}

function publicPlayer(p: Player): RoomPlayer {
  return {
    name: p.name, online: !!p.socket, reconnectUntil: p.reconnectUntil,
    left: p.left, rematch: p.rematch,
  }
}

function send(socket: WebSocket, data: ServerMessage) {
  if (socket.readyState !== WebSocket.OPEN) return
  if (socket.bufferedAmount > 512 * 1024) return socket.terminate()
  socket.send(JSON.stringify(data))
}

function error(socket: WebSocket, message: string) {
  send(socket, { type: 'error', message })
}

function broadcast(room: Room, now: number) {
  const [host, guest] = room.players
  for (const seat of SEATS) {
    const player = room.players[seat]
    if (!player?.socket) continue
    // Keep the draw pile and both sockets private. Only the recipient gets a resume token.
    send(player.socket, {
      type: 'state', code: room.code, seat, token: player.token, mode: room.mode,
      players: [publicPlayer(host), guest ? publicPlayer(guest) : null],
      game: room.match?.game ?? null, round: room.round, drawOffer: room.drawOffer,
      deadline: room.deadline, now,
    })
  }
}

function start(room: Room, now: number) {
  if (room.round > 0) room.first = other(room.first)
  room.round++
  room.match = createMatch(room.first, () => randomInt(2 ** 32) / 2 ** 32)
  room.deadline = now + TURN_MS
  room.expires = Infinity
  room.drawOffer = null
  for (const player of room.players) {
    if (!player) continue
    player.rematch = false
    player.lastDraw = -Infinity
  }
  broadcast(room, now)
}

function finish(room: Room, result: Result, now: number) {
  if (!room.match) return
  room.match.game.result = result
  room.deadline = room.drawOffer = null
  room.expires = now + IDLE_MS
  for (const p of room.players) if (p) p.reconnectUntil = null
}

export function attachRooms(wss: WebSocketServer, clock: () => number = Date.now) {
  const rooms = new Map<string, Room>()
  const connections = new WeakMap<WebSocket, { room: Room; seat: Seat }>()
  const waitingForPong = new WeakSet<WebSocket>()

  function dispose(room: Room) {
    rooms.delete(room.code)
    for (const player of room.players) {
      if (!player?.socket) continue
      connections.delete(player.socket)
      send(player.socket, { type: 'left' })
    }
  }

  // Check against absolute deadlines before commands as well as on the timer.
  // If both clocks expired between ticks, the earlier event decides the result.
  function checkTime(room: Room, now: number) {
    if (now >= room.expires) {
      dispose(room)
      return false
    }
    if (!room.match || room.deadline === null) return true
    let cutoff = room.deadline
    let loser = room.match.game.turn
    let reason: Result['reason'] = 'timeout'
    for (const seat of SEATS) {
      const reconnect = room.players[seat]?.reconnectUntil
      if (reconnect != null && reconnect < cutoff) {
        cutoff = reconnect
        loser = seat
        reason = 'disconnect'
      }
    }
    if (now >= cutoff) {
      finish(room, { winner: other(loser), reason }, now)
      broadcast(room, now)
    }
    return true
  }

  function detach(socket: WebSocket, leave: boolean) {
    const connection = connections.get(socket)
    connections.delete(socket)
    if (leave) send(socket, { type: 'left' })
    if (!connection) return
    const { room, seat } = connection
    const player = room.players[seat]!
    const now = clock()
    player.socket = null
    player.left = leave
    if (!checkTime(room, now)) return
    if (leave && room.players.every(p => !p || p.left)) return dispose(room)
    if (!room.match) {
      room.expires = now + RECONNECT_MS
    } else if (!room.match.game.result) {
      if (leave) finish(room, { winner: other(seat), reason: 'resign' }, now)
      else player.reconnectUntil = now + RECONNECT_MS
    }
    broadcast(room, now)
  }

  function enter(socket: WebSocket, msg: ClientMessage, now: number) {
    let room: Room | undefined
    if (msg.type === 'join' || msg.type === 'resume') {
      if (typeof msg.code === 'string') room = rooms.get(msg.code.trim().toUpperCase())
      if (!room || !checkTime(room, now)) return error(socket, '找不到房間，請確認房號或重新開房。')
      if (msg.type === 'resume') {
        const seat = SEATS.find(s => room!.players[s]?.token === msg.token)
        const player = seat != null ? room.players[seat] : null
        if (seat == null || !player || player.left) return error(socket, '無法恢復此座位，請重新加入房間。')
        if (player.socket) {
          connections.delete(player.socket)
          send(player.socket, { type: 'left' })
        }
        player.socket = socket
        player.reconnectUntil = null
        if (!room.match) room.expires = now + IDLE_MS
        connections.set(socket, { room, seat })
        if (room.players.every(p => p?.socket && p.rematch)) return start(room, now)
        return broadcast(room, now)
      }
      if (room.mode !== 'private') return error(socket, '這不是好友房間。')
      if (room.players[1]) return error(socket, '房間已滿。')
      if (!room.players[0].socket) return error(socket, '房主暫時離線，請稍後再試。')
    } else if (msg.type === 'match') {
      for (const candidate of rooms.values()) {
        if (candidate.mode === 'match' && candidate.players[0].socket &&
            !candidate.players[1] && checkTime(candidate, now)) {
          room = candidate
          break
        }
      }
    } else if (msg.type !== 'create') {
      return error(socket, '請先建立或加入房間。')
    }
    if (room) {
      room.players[1] = newPlayer(socket, msg.name, 1)
      connections.set(socket, { room, seat: 1 })
      return start(room, now)
    }
    if (rooms.size >= 2000) return error(socket, '目前房間已滿，請稍後再試。')
    let code: string
    do {
      code = Array.from({ length: 6 }, () => ROOM_ALPHABET[randomInt(ROOM_ALPHABET.length)]).join('')
    } while (rooms.has(code))
    room = {
      code, mode: msg.type === 'match' ? 'match' : 'private',
      players: [newPlayer(socket, msg.name, 0), null], match: null,
      first: msg.type === 'match' && randomInt(2) === 1 ? 1 : 0,
      round: 0, deadline: null, drawOffer: null, expires: now + IDLE_MS,
    }
    rooms.set(code, room)
    connections.set(socket, { room, seat: 0 })
    broadcast(room, now)
  }

  function handle(socket: WebSocket, msg: ClientMessage, now: number) {
    if (msg.type === 'leave') return detach(socket, true)
    const connection = connections.get(socket)
    if (!connection) return enter(socket, msg, now)
    const { room, seat } = connection
    if (!checkTime(room, now)) return
    const player = room.players[seat]!
    const opponent = room.players[other(seat)]
    if (!room.match || !opponent) return error(socket, '正在等待對手加入。')
    const { game } = room.match
    if (game.result) {
      if (msg.type !== 'rematch') return error(socket, '本局已結束。')
      if (opponent.left) return error(socket, '對手已離開房間。')
      if (player.rematch) return
      player.rematch = true
      if (opponent.rematch && opponent.socket) return start(room, now)
      return broadcast(room, now)
    }
    switch (msg.type) {
      case 'play': {
        if (game.turn !== seat) return error(socket, '請等候對手落子。')
        if (msg.round !== room.round || msg.ply !== game.history.length) {
          return error(socket, '盤面已更新，請重新選擇。')
        }
        try {
          room.match = applyAction(room.match, msg.action)
        } catch {
          return error(socket, '這一步不符合規則。')
        }
        if (room.drawOffer === other(seat)) room.drawOffer = null
        if (room.match.game.result) finish(room, room.match.game.result, now)
        else room.deadline = now + TURN_MS
        break
      }
      case 'resign':
        finish(room, { winner: other(seat), reason: 'resign' }, now)
        break
      case 'draw':
        if (room.drawOffer !== null) return error(socket, '已有待回覆的和棋邀請。')
        if (game.history.length - player.lastDraw < 6) return error(socket, '請間隔六手再提出和棋。')
        room.drawOffer = seat
        player.lastDraw = game.history.length
        break
      case 'accept':
      case 'decline':
        if (room.drawOffer !== other(seat)) return error(socket, '沒有對手的和棋邀請。')
        room.drawOffer = null
        if (msg.type === 'accept') finish(room, { winner: null, reason: 'agreement' }, now)
        break
      default:
        return error(socket, '目前無法進行這項操作。')
    }
    broadcast(room, now)
  }

  wss.on('connection', socket => {
    let windowStart = clock()
    let count = 0
    socket.on('pong', () => waitingForPong.delete(socket))
    socket.on('error', () => socket.terminate())
    socket.on('close', () => detach(socket, false))
    socket.on('message', (data, binary) => {
      const now = clock()
      if (now - windowStart >= 1_000) {
        count = 0
        windowStart = now
      }
      if (++count > 30) return socket.close(1008, 'Too many messages')
      if (binary || !Buffer.isBuffer(data) || data.length > 4096) return error(socket, '訊息格式錯誤。')
      let msg: unknown
      try {
        msg = JSON.parse(data.toString())
      } catch {
        return error(socket, '訊息格式錯誤。')
      }
      if (!msg || typeof msg !== 'object' || !('type' in msg) || typeof msg.type !== 'string') {
        return error(socket, '訊息格式錯誤。')
      }
      handle(socket, msg as ClientMessage, now)
    })
  })

  const sweep = setInterval(() => {
    const now = clock()
    for (const room of rooms.values()) checkTime(room, now)
  }, 250).unref()
  const heartbeat = setInterval(() => {
    for (const socket of wss.clients) {
      if (socket.readyState !== WebSocket.OPEN) continue
      if (waitingForPong.has(socket)) socket.terminate()
      else {
        waitingForPong.add(socket)
        socket.ping()
      }
    }
  }, 10_000).unref()
  wss.once('close', () => {
    clearInterval(sweep)
    clearInterval(heartbeat)
    rooms.clear()
  })
}
