import type { Action, Game, Seat, Variant } from './game/rules.ts'

export const PROTOCOL = 6
export const DICE_MS = 2600
export const TURN_MS = 25_000
export const RECONNECT_MS = 60_000
export const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** 連線指令的手次包含讓過，防止雙方都逾時後誤收前一回合的指令。 */
export function turnIndex(game: Game) {
  return game.history.length + (game.skips?.length ?? 0)
}

/** Anonymous, origin-scoped presence only. Never a seat credential. */
export function isBrowserId(id: unknown): id is string {
  return typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)
}

/** The only appearance data shared online is a built-in portrait ID. */
export const AVATAR_IDS = ['player', 'xuan', 'ling', 'yan', 'tao', 'mo', 'yun', 'zero', 'xing', 'tuan', 'hu', 'che'] as const
export type AvatarId = typeof AVATAR_IDS[number]
export function isAvatarId(id: unknown): id is AvatarId {
  return typeof id === 'string' && AVATAR_IDS.some(avatar => avatar === id)
}

export type Preference = 'first' | 'second'
export type DiceRoll = { faces: [number, number]; at: number }
export type DiceState = { attempt: number; rolls: [DiceRoll | null, DiceRoll | null] }

export interface ChatMessage {
  id: number
  seat: Seat
  text: string
  at: number
}

export type ClientMessage =
  | { type:'moderate'; action:'block'|'unblock'|'report'; id?:number; kind?:'name'|'player'; round:number }
  | { type: 'presence'; browserId: string; version: number }
  | { type: 'create' | 'match'; rules?:boolean; name?: string; version?: number; variant?: Variant; avatarId?: AvatarId; browserId?: string }
  | { type: 'join'; code: string; rules?:boolean; name?: string; version?: number; avatarId?: AvatarId; browserId?: string }
  | { type: 'resume'; code: string; token: string; version?: number; avatarId?: AvatarId; browserId?: string }
  | { type: 'avatar'; avatarId: AvatarId }
  | { type: 'roll'; round: number; attempt: number }
  | { type: 'order'; round: number; preference: Preference }
  | { type: 'chat'; round: number; text: string; rules?:boolean }
  | { type: 'play'; round: number; ply: number; action: Action }
  | { type: 'draw' | 'accept' | 'decline' | 'resign' | 'rematch' | 'leave' }

export interface RoomPlayer {
  name: string
  /** 第一局首擲後或再戰開局後鎖定，後續更換於下一局生效。 */
  avatarId: AvatarId
  online: boolean
  /** 斷線寬限的截止時間，毫秒。主動離房時為 null。 */
  reconnectUntil: number | null
  left: boolean
  rematch: boolean
}

export interface RoomState {
  type: 'state'
  code: string
  mode: 'private' | 'match'
  /** 快配首次進入隊伍的伺服器時間，斷線接回不重算。配對成功或好友房為 null。 */
  queueStartedAt: number | null
  /** 開房或開始搜尋時決定，加入、重連與再戰都沿用。 */
  variant: Variant
  seat: Seat
  /** 只傳給自己。暫存於 sessionStorage，重新整理後用 resume 接回。 */
  token: string
  players: [RoomPlayer, RoomPlayer | null]
  /** 等待第二人、比骰及選序時為 null。對局結束時保留盤面。 */
  game: Game | null
  /** 等待配對為 0，從第一局比骰起為 1。play 須附上此值及 ply = turnIndex(game)。 */
  round: number
  /** 只有第一局保留骰子。平手時等最後一擲經過 DICE_MS，再送 attempt + 1。 */
  dice: DiceState | null
  /** 僅本人可見鎖定的偏好。對手只會收到是否已確認。 */
  preference: Preference | null
  opponentReady: boolean
  /** 首次加入或重連時回傳本局最近 100 則，後續以 chat 事件增量更新。 */
  chat?: ChatMessage[]
  blocked?: boolean
  drawOffer: Seat | null
  /** 每局各自累計的連續逾時次數，該玩家成功行棋才歸零。 */
  timeouts: [number, number]
  /** 伺服器時間，皆為 Unix 毫秒。對局進行時才有 deadline。 */
  now: number
  deadline: number | null
}

/** 只傳送給仍在等待的快配者，統計包含本人。 */
export interface QueueStats {
  type: 'queueStats'
  code: string
  online: number
  queued: number
  matching: number
}

export type ServerMessage =
  | RoomState
  | QueueStats
  | { type: 'chat'; round: number; message: ChatMessage }
  | { type: 'error'; message: string }
  | { type: 'left'; message?: string }
