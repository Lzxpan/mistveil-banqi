import * as points from './wallet.ts'
import { record } from './history.ts'
import { randomBytes, randomInt } from 'node:crypto'
import { WebSocket, type WebSocketServer } from 'ws'
import { diceLeader, endOfRoll } from '../src/game/dice.ts'
import { applyAction, createMatch, legalActions, type Match, type Result, type SealPolicy, type Seat, type Variant } from '../src/game/rules.ts'
import {
  DICE_MS, PROTOCOL, RECONNECT_MS, ROOM_ALPHABET, TURN_MS, isAvatarId, isBrowserId, turnIndex, type AvatarId, type QueueStats,
  type ChatMessage, type ClientMessage, type DiceState, type Preference, type RoomPlayer, type RoomState, type ServerMessage,
} from '../src/protocol.ts'

const IDLE_MS = 15 * 60_000
const SEATS = [0, 1] as const
const other = (seat: Seat): Seat => seat === 0 ? 1 : 0

interface Player extends Identity {
  socket: WebSocket | null
  name: string
  avatarId: AvatarId
  nextAvatarId: AvatarId
  token: string
  reconnectUntil: number | null
  left: boolean
  rematch: boolean
  preference: Preference | null
  recentChats: number[]
  lastDraw: number
}

interface Room {
  matchId: string
  code: string
  mode: RoomState['mode']
  queueStartedAt: number | null
  variant: Variant
  players: [Player, Player | null]
  match: Match | null
  round: number
  dice: DiceState | null
  chat: ChatMessage[]
  drawOffer: Seat | null
  deadline: number | null
  timeouts: RoomState['timeouts']
  expires: number
}

type Identity = {account?:string,identity:string,rules?:boolean}
function newPlayer(socket: WebSocket, name: unknown, avatarId: AvatarId = 'player', identity:Identity): Player {
  const clean = typeof name === 'string'
    ? name.replace(/[\p{Cc}\p{Cf}]/gu, '').trim().replace(/\s+/gu, ' ')
    : ''
  return {
    ...identity, socket, name: identity.rules === false || points.sensitive(clean) || points.muted(identity.identity)
      ? '' : Array.from(clean).slice(0, 12).join(''), avatarId, nextAvatarId: avatarId,
    token: randomBytes(24).toString('base64url'), reconnectUntil: null,
    left: false, rematch: false, preference: null, recentChats: [], lastDraw: -Infinity,
  }
}

// A tie never reopens the first-roll lock. Keep the queued portrait private
// until both players agree to start a new round.
function chooseAvatar(room: Room, player: Player, avatarId: AvatarId) {
  player.nextAvatarId = avatarId
  if (room.match || room.dice?.rolls.some(Boolean) || avatarId === player.avatarId) return false
  player.avatarId = avatarId
  return true
}

function publicPlayer(p: Player, seat: Seat): RoomPlayer {
  return {
    name: p.name || (seat === 0 ? '棋友一' : '棋友二'), online: !!p.socket, reconnectUntil: p.reconnectUntil,
    left: p.left, rematch: p.rematch, avatarId: p.avatarId,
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

function broadcast(room: Room, now: number, historyFor?: Seat) {
  const [host, guest] = room.players
  for (const seat of SEATS) {
    const player = room.players[seat]
    if (!player?.socket) continue
    const rival = room.players[other(seat)]
    const hidden = rival && points.blocked(player.identity,rival.identity)
    // Keep the draw pile and both sockets private. Only the recipient gets a resume token.
    send(player.socket, {
      type: 'state', code: room.code, seat, token: player.token, mode: room.mode, variant: room.variant,
      players: [publicPlayer(host, 0), guest ? publicPlayer(guest, 1) : null],
      preference: player.preference, opponentReady: room.players[other(seat)]?.preference != null,
      ...(hidden ? {blocked:true} : {}),
      ...(historyFor === seat ? { chat: hidden ? room.chat.filter(c=>c.seat===seat) : room.chat } : {}),
      game: room.match?.game ?? null, round: room.round, dice: room.dice, drawOffer: room.drawOffer,
      deadline: room.deadline, timeouts: room.timeouts, queueStartedAt: room.queueStartedAt, now,
    })
  }
}

function beginSelection(room: Room, now: number) {
  room.round++
  room.queueStartedAt = null
  room.dice = room.round === 1 ? { attempt: 1, rolls: [null, null] } : null
  room.chat = []
  room.match = null
  room.deadline = null
  room.timeouts = [0, 0]
  room.expires = now + IDLE_MS
  room.drawOffer = null
  for (const player of room.players) {
    if (!player) continue
    player.avatarId = player.nextAvatarId
    player.rematch = false
    player.preference = null
    player.lastDraw = -Infinity
  }
}

// Local comparison servers inject these at startup. No client can choose
// a policy or seed, and rerolling cannot shift the next event's draw.
interface RoomOptions {
  policy?: SealPolicy
  deckRng?: () => number
  sealRng?: (event: number, draw: 1 | 2) => number
}

function sealDraw({ sealRng }: RoomOptions, event: number) {
  let first = true
  return sealRng && (() => {
    const draw = first ? 1 : 2
    first = false
    return sealRng(event, draw)
  })
}

// 只取伺服器已接受的動作，對局代號與扣點使用同一個局次，不保存房號、暱稱或重連憑證。
function trace(room: Room, seat: Seat, phase: string|null, detail: string) {
  const player=room.players[seat]
  if (!player || !room.match) return
  const mode=(room.mode==='private'?'好友房':'快速配對')+' · '+(room.variant==='classic'?'經典暗棋':'奪印之戰')
  record(player.identity,room.matchId+'/'+room.round,phase,mode,detail)
}

function startIfReady(room: Room, now: number, options: RoomOptions): boolean {
  const [a, b] = room.players
  if (room.match || a.socket?.readyState !== WebSocket.OPEN || b?.socket?.readyState !== WebSocket.OPEN) return false
  let first: Seat
  if (room.dice) {
    const winner = diceLeader(room.dice)
    if (winner === null || now < endOfRoll(room.dice)) return false
    first = winner
  } else {
    if (!a.preference || !b.preference) return false
    first = a.preference === b.preference ? randomInt(2) as Seat : a.preference === 'first' ? 0 : 1
  }
  try {
    points.beginBanqi([a,b].flatMap(p=>p.account?[p.account]:[]),room.matchId+'/'+room.round)
  } catch (e) {
    for (const p of [a,b]) if (p.socket) send(p.socket,{type:'left',message:points.reason(e)})
    room.expires=now
    return false
  }
  room.match = createMatch(first, options.deckRng ?? (() => randomInt(2 ** 32) / 2 ** 32),
    room.variant, 'single5', sealDraw(options, 0))
  room.deadline = now + TURN_MS
  room.expires = Infinity
  for(const seat of SEATS) trace(room,seat,'start','第 '+room.round+' 局開局，'+(seat===first?'先手':'後手'))
  return true
}

function chat(room: Room, seat: Seat, text: unknown, now: number) {
  const player = room.players[seat]!
  if(!player.rules || points.muted(player.identity)) return error(player.socket!,'請更新遊戲並同意聊天規範，或確認發言是否受限。')
  const content = typeof text === 'string' ? text.trim().replace(/\r\n?/g, '\n') : ''
  if (!/[^\s\p{C}\p{M}]/u.test(content) ||
      /[\p{Cc}\p{Cs}\u202a-\u202e\u2066-\u2069]/u.test(content.replace(/[\n\t]/g, ''))) {
    return error(player.socket!, '請輸入有效的文字訊息。')
  }
  if (Array.from(content).length > 300) return error(player.socket!, '每則訊息最多 300 字。')
  // The sliding window belongs to the seat, so reconnecting cannot reset it.
  player.recentChats = player.recentChats.filter(at => now - at < 1000)
  if (player.recentChats.length >= 2) return error(player.socket!, '每秒最多傳送兩則訊息。')
  player.recentChats.push(now)
  if(points.sensitive(content)) return error(player.socket!,'訊息含敏感字，請修改後再送出。')
  const message = { id: (room.chat.at(-1)?.id ?? 0) + 1, seat, text: content, at: now }
  room.chat.push(message)
  if (room.chat.length > 100) room.chat.shift()
  for (const p of room.players) {
    if (p?.socket && !points.blocked(p.identity,player.identity)) send(p.socket, { type: 'chat', round: room.round, message })
  }
}

function finish(room: Room, result: Result, now: number) {
  if (!room.match) return
  room.match.game.result = result
  const reason={elimination:'全數吃完',blocked:'無棋可走',seals:'奪印',repetition:'重複局面',quiet:'久未吃子',resign:'認輸或離席',timeout:'逾時',disconnect:'斷線逾期',agreement:'雙方同意和棋'}
  for(const seat of SEATS) trace(room,seat,'end',(result.winner===null?'和棋':result.winner===seat?'勝':'負')+'，'+reason[result.reason]+'，共 '+room.match.game.history.length+' 手')
  room.deadline = room.drawOffer = null
  room.expires = now + IDLE_MS
  for (const p of room.players) if (p) p.reconnectUntil = null
}

export function attachRooms(wss: WebSocketServer, clock = Date.now, rollDie = () => randomInt(1, 7),
  options: RoomOptions = {}) {
  const rooms = new Map<string, Room>()
  const appSockets=new WeakSet<WebSocket>()
  const connections = new WeakMap<WebSocket, { room: Room; seat: Seat }>()
  const waitingForPong = new WeakSet<WebSocket>()
  // Presence is scoped to live transports. No identifier in a room, a replay
  // or any outgoing message, and no presence check in the matchmaking path.
  const browserIds = new WeakMap<WebSocket, string>()
  const lastStats = new WeakMap<WebSocket, QueueStats>()
  let statsDirty = false

  function unregister(socket: WebSocket) {
    connections.delete(socket)
    browserIds.delete(socket)
    lastStats.delete(socket)
    statsDirty = true
  }

  function publishStats(refresh = false) {
    if (!statsDirty && !refresh) return
    statsDirty = false
    const waiting = new Map<WebSocket, Room>()
    for (const room of rooms.values()) {
      const socket = room.players[0].socket
      if (room.queueStartedAt !== null && socket?.readyState === WebSocket.OPEN && browserIds.has(socket)) {
        waiting.set(socket, room)
      }
    }
    if (!waiting.size) return
    const online = new Set<string | WebSocket>()
    const queued = new Set<string | WebSocket>()
    const matching = { classic: new Set<string | WebSocket>(), seals: new Set<string | WebSocket>() }
    for (const socket of wss.clients) {
      if (socket.readyState !== WebSocket.OPEN) continue
      const room = connections.get(socket)?.room
      const browser = browserIds.get(socket)
      if (!browser && !room) continue
      // A client without a browser ID may still play, one count per socket.
      const key = browser ?? socket
      online.add(key)
      if (room && room.queueStartedAt !== null) {
        queued.add(key)
        matching[room.variant].add(key)
      }
    }
    for (const [socket, room] of waiting) {
      const stats: QueueStats = { type: 'queueStats', code: room.code, online: online.size,
        queued: queued.size, matching: matching[room.variant].size }
      const last = lastStats.get(socket)
      if (!refresh && last?.code === stats.code && last.online === stats.online &&
          last.queued === stats.queued && last.matching === stats.matching) continue
      lastStats.set(socket, stats)
      send(socket, stats)
    }
  }

  function dispose(room: Room, message = '房間已到期。') {
    rooms.delete(room.code)
    for (const player of room.players) {
      if (!player?.socket) continue
      unregister(player.socket)
      send(player.socket, { type: 'left', message })
    }
  }

  // Check against absolute deadlines before commands as well as on the timer.
  // If both clocks expired between ticks, the earlier event decides the result.
  function checkTime(room: Room, now: number) {
    if (now >= room.expires) {
      dispose(room)
      return false
    }
    if (!room.match) {
      if (room.players.some(p => p?.reconnectUntil != null && now >= p.reconnectUntil)) {
        dispose(room, '對手未能在期限內重新連線，配對已取消。')
        return false
      }
      if (room.dice && startIfReady(room, now, options)) broadcast(room, now)
      return now < room.expires
    }
    // A delayed tick can span more than one pass. Advance from the prior
    // deadline, never from the tick, and publish only the resulting state.
    const { game } = room.match
    let changed = false
    while (room.deadline !== null) {
      let cutoff: number = room.deadline
      let disconnected: Seat | null = null
      for (const seat of SEATS) {
        const reconnect = room.players[seat]?.reconnectUntil
        if (reconnect != null && reconnect < cutoff) {
          cutoff = reconnect
          disconnected = seat
        }
      }
      if (now < cutoff) break
      changed = true
      if (disconnected !== null) {
        finish(room, { winner: other(disconnected), reason: 'disconnect' }, now)
        break
      }
      const seat = game.turn
      if (++room.timeouts[seat] >= 3) {
        finish(room, { winner: other(seat), reason: 'timeout' }, now)
        break
      }
      // A pass changes neither board history nor the repetition/quiet counters.
      game.skips ??= []
      game.skips.push({ ply: game.history.length, seat })
      trace(room,seat,null,'逾時，跳過本回合')
      game.turn = other(seat)
      room.drawOffer = null
      if (!room.match.deck.length && !legalActions(game).length) {
        finish(room, { winner: seat, reason: 'blocked' }, now)
        break
      }
      room.deadline = cutoff + TURN_MS
    }
    if (changed) broadcast(room, now)
    return true
  }

  function detach(socket: WebSocket, leave: boolean) {
    const connection = connections.get(socket)
    unregister(socket)
    if (leave) send(socket, { type: 'left' })
    if (!connection) return
    const { room, seat } = connection
    const player = room.players[seat]!
    const now = clock()
    player.socket = null
    player.left = leave
    if (!checkTime(room, now)) return
    if(room.match && !room.match.game.result)trace(room,seat,null,leave?'主動離席':'連線中斷')
    if (leave) {
      if (!room.match) return dispose(room, '對手已離開，配對已取消。')
      if (room.players.every(p => !p || p.left)) return dispose(room)
      if (!room.match.game.result) finish(room, { winner: other(seat), reason: 'resign' }, now)
    } else if (!room.match?.game.result) {
      player.reconnectUntil = now + RECONNECT_MS
    }
    broadcast(room, now)
  }

  function queuedRoom(now: number, variant: Variant, exclude?: Room) {
    for (const candidate of rooms.values()) {
      if (candidate !== exclude && candidate.mode === 'match' && candidate.variant === variant &&
          candidate.players[0].socket?.readyState === WebSocket.OPEN && !candidate.players[1] &&
          checkTime(candidate, now)) return candidate
    }
  }

  function pair(room: Room, guest: Player, now: number) {
    room.players[1] = guest
    connections.set(guest.socket!, { room, seat: 1 })
    beginSelection(room, now)
    broadcast(room, now, 1)
  }

  function enter(socket: WebSocket, msg: ClientMessage, now: number) {
    if (msg.type !== 'join' && msg.type !== 'resume' && msg.type !== 'create' && msg.type !== 'match') {
      return error(socket, '請先建立或加入房間。')
    }
    // Older clients assume a longer deadline or different seal rules.
    if (msg.version !== PROTOCOL) return error(socket, '遊戲版本已更新，請重新整理頁面再連線。')
    if (msg.avatarId !== undefined && !isAvatarId(msg.avatarId)) return error(socket, '請選擇有效的頭像。')
    const meta=msg as {appSession?:string,visitor?:string,rules?:boolean}
    let account:string|undefined
    try {
      if(appSockets.has(socket) || meta.appSession!==undefined) account=points.identify(meta.appSession)
      if(account && msg.type!=='resume') points.requireValid(points.wallet(account).available>=100,'暗棋至少需要 100 點，請先補點。')
    } catch(e) {return error(socket,points.reason(e))}
    const visitor=typeof meta.visitor==='string' && /^[a-f0-9-]{36}$/.test(meta.visitor)?meta.visitor:points.uid()
    const identity:Identity={account,identity:account??points.digest('web/'+visitor),rules:meta.rules===true}
    let variant: Variant = 'seals'
    if (msg.type === 'create' || msg.type === 'match') {
      if (msg.variant !== undefined && msg.variant !== 'classic' && msg.variant !== 'seals') {
        return error(socket, '請選擇有效的對戰玩法。')
      }
      variant = msg.variant ?? 'seals'
    }
    let room: Room | undefined
    if (msg.type === 'join' || msg.type === 'resume') {
      if (typeof msg.code === 'string') room = rooms.get(msg.code.trim().toUpperCase())
      if (!room || !checkTime(room, now)) return error(socket, '找不到房間，請確認房號或重新開房。')
      if (msg.type === 'resume') {
        const seat = SEATS.find(s => room!.players[s]?.token === msg.token)
        const player = seat != null ? room.players[seat] : null
        if (seat == null || !player || player.left) return error(socket, '無法恢復此座位，請重新加入房間。')
        if (player.account!==account) return error(socket,'請使用原帳號回房。')
        if (player.socket) {
          unregister(player.socket)
          send(player.socket, { type: 'left', message: '此座位已在其他分頁接回。' })
        }
        player.socket = socket
        player.reconnectUntil = null
        if(room.match && !room.match.game.result) trace(room,seat,null,'重新連線')
        if (msg.avatarId !== undefined) chooseAvatar(room, player, msg.avatarId)
        // A new search might have started while this unpaired player was offline.
        const waiting = room.mode === 'match' && !room.players[1] ? queuedRoom(now, room.variant, room) : undefined
        if (waiting) {
          rooms.delete(room.code)
          return pair(waiting, player, now)
        }
        connections.set(socket, { room, seat })
        if (room.players.every(p => p?.socket && p.rematch)) beginSelection(room, now)
        startIfReady(room, now, options)
        if(now<room.expires) broadcast(room,now,seat)
        return
      }
      if (room.mode !== 'private') return error(socket, '這不是好友房間。')
      if (room.players[1]) return error(socket, '房間已滿。')
      if (room.players[0].socket?.readyState !== WebSocket.OPEN) return error(socket, '房主暫時離線，請稍後再試。')
    } else if (msg.type === 'match') {
      room = queuedRoom(now, variant)
    }
    if (room && account && room.players[0].account===account) return error(socket,'同一帳號不能同時坐兩個位置。')
    if (room) return pair(room, newPlayer(socket, msg.name, msg.avatarId,identity), now)
    if (rooms.size >= 2000) return error(socket, '目前房間已滿，請稍後再試。')
    let code: string
    do {
      code = Array.from({ length: 6 }, () => ROOM_ALPHABET[randomInt(ROOM_ALPHABET.length)]).join('')
    } while (rooms.has(code))
    room = {
      matchId: points.uid(), code, mode: msg.type === 'match' ? 'match' : 'private', variant,
      queueStartedAt: msg.type === 'match' ? now : null,
      players: [newPlayer(socket, msg.name, msg.avatarId,identity), null], match: null,
      chat: [], round: 0, dice: null, deadline: null, drawOffer: null, timeouts: [0, 0],
      expires: msg.type === 'match' ? Infinity : now + IDLE_MS,
    }
    rooms.set(code, room)
    connections.set(socket, { room, seat: 0 })
    broadcast(room, now, 0)
  }

  function handle(socket: WebSocket, msg: ClientMessage, now: number) {
    if (msg.type === 'leave') return detach(socket, true)
    if (msg.type === 'presence') {
      if (msg.version !== PROTOCOL || !isBrowserId(msg.browserId)) return error(socket, '無效的上線訊息。')
      browserIds.set(socket, msg.browserId)
      statsDirty = true
      return
    }
    const connection = connections.get(socket)
    if (!connection) {
      enter(socket, msg, now)
      if (connections.has(socket)) {
        if ('browserId' in msg && isBrowserId(msg.browserId)) browserIds.set(socket, msg.browserId)
        statsDirty = true
      }
      return
    }
    const { room, seat } = connection
    if (!checkTime(room, now)) return
    const player = room.players[seat]!
    if (msg.type === 'avatar') {
      if (!isAvatarId(msg.avatarId)) return error(socket, '請選擇有效的頭像。')
      if (chooseAvatar(room, player, msg.avatarId)) broadcast(room, now)
      return
    }
    const opponent = room.players[other(seat)]
    if (!opponent) return error(socket, '正在等待對手加入。')
    if(msg.type==='moderate'){
      if(msg.round!==room.round) return error(socket,'本局已結束。')
      const line=room.chat.find(c=>c.id===msg.id && c.seat!==seat)
      if(msg.id!==undefined && !line) return error(socket,'查無此訊息。')
      try{
        points.moderate(player.identity,opponent.identity,msg.action,line?'chat':msg.kind==='name'?'name':'player',line?.text??opponent.name)
        if(msg.action==='report') return error(socket,'已受理檢舉。')
        broadcast(room,now,seat)
      }catch(e){error(socket,points.reason(e))}
      return
    }
    if (msg.type === 'chat' || msg.type === 'order' || msg.type === 'roll') {
      if (msg.round !== room.round) return error(socket, '局次已變更，請重新確認。')
      if (opponent.left) return error(socket, '對手已離開房間。')
      if (msg.type === 'chat') {
        if(msg.rules===true) player.rules=true
        return chat(room,seat,msg.text,now)
      }
      if (msg.type === 'roll') {
        if (!room.dice || room.match) return error(socket, '現在無法擲骰。')
        if (Object.keys(msg).length !== 3) return error(socket, '擲骰點數由伺服器決定。')
        // Keep a tie visible until someone explicitly rolls the next attempt.
        const tie = room.dice.rolls.every(Boolean) && diceLeader(room.dice) === null && now >= endOfRoll(room.dice)
        if (msg.attempt !== room.dice.attempt + (tie ? 1 : 0)) return error(socket, '請確認目前的擲骰輪次。')
        if (tie) room.dice = { attempt: msg.attempt, rolls: [null, null] }
        if (room.dice.rolls[seat]) return error(socket, '你已擲過本輪的骰子。')
        room.dice.rolls[seat] = { faces: [rollDie(), rollDie()], at: now }
        broadcast(room, now)
        if (diceLeader(room.dice) !== null) {
          // The periodic sweep also checks this deadline if the timer fires a millisecond early.
          setTimeout(() => {
            if (rooms.get(room.code) === room && !room.match) checkTime(room, clock())
          }, DICE_MS).unref()
        }
        return
      }
      if (room.dice) return error(socket, '第一局須擲骰決定先手。')
      if (room.match || player.preference) return error(socket, '本局的先後手選擇已鎖定。')
      if (msg.preference !== 'first' && msg.preference !== 'second') return error(socket, '請選擇先手或後手。')
      player.preference = msg.preference
      startIfReady(room, now, options)
      if(now<room.expires) broadcast(room,now)
      return
    }
    if (!room.match) return error(socket, room.dice ? '請等候擲骰結果。' : '請等候雙方確認先後手。')
    const { game } = room.match
    if (game.result) {
      if (msg.type !== 'rematch') return error(socket, '本局已結束。')
      if (opponent.left) return error(socket, '對手已離開房間。')
      if (player.rematch) return
      player.rematch = true
      if (opponent.rematch && opponent.socket) beginSelection(room, now)
      return broadcast(room, now)
    }
    switch (msg.type) {
      case 'play': {
        if (game.turn !== seat) return error(socket, '請等候對手落子。')
        if (msg.round !== room.round || msg.ply !== turnIndex(game)) {
          return error(socket, '盤面已更新，請重新選擇。')
        }
        try {
          const event = game.scores[0] + game.scores[1] + 1
          room.match = applyAction(room.match, msg.action, sealDraw(options, event), options.policy)
        } catch {
          return error(socket, '這一步不符合規則。')
        }
        room.timeouts[seat] = 0
        const moves=room.match.game.history
        const action=moves.at(-1)!.action
        const step=action.type==='flip'?'翻開第 '+(action.at+1)+' 格'+(action.second===undefined?'':'及第 '+(action.second+1)+' 格'):
          '從第 '+(action.from+1)+' 格移到第 '+(action.to+1)+' 格'
        trace(room,seat,'move/'+moves.length,'第 '+moves.length+' 手，'+step)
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

  wss.on('connection', (socket,request) => {
    if(request?.headers.origin===points.appOrigin) appSockets.add(socket)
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
    publishStats()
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
    publishStats(true)
  }, 10_000).unref()
  wss.once('close', () => {
    clearInterval(sweep)
    clearInterval(heartbeat)
    rooms.clear()
  })

  // For server operators only. Include dice, selection and reconnect grace
  // in "playing" so a rollout doesn't interrupt a room between turns.
  return function activity() {
    const counts = { waiting: 0, playing: 0, finished: 0 }
    for (const room of rooms.values()) {
      if (!room.players[1]) counts.waiting++
      else if (room.match?.game.result) counts.finished++
      else counts.playing++
    }
    return counts
  }
}
