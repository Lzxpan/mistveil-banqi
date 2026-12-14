import type { Action, Game, Seat, Variant } from './game/rules.ts'

export const PROTOCOL = 4
export const DICE_MS = 2600
export const TURN_MS = 60_000
export const RECONNECT_MS = 30_000
export const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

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
  | { type: 'create' | 'match'; name?: string; version?: number; variant?: Variant }
  | { type: 'join'; code: string; name?: string; version?: number }
  | { type: 'resume'; code: string; token: string; version?: number }
  | { type: 'roll'; round: number; attempt: number }
  | { type: 'order'; round: number; preference: Preference }
  | { type: 'chat'; round: number; text: string }
  | { type: 'play'; round: number; ply: number; action: Action }
  | { type: 'draw' | 'accept' | 'decline' | 'resign' | 'rematch' | 'leave' }

export interface RoomPlayer {
  name: string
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
  /** 開房或開始搜尋時決定，加入、重連與再戰都沿用。 */
  variant: Variant
  seat: Seat
  /** 只傳給自己。暫存於 sessionStorage，重新整理後用 resume 接回。 */
  token: string
  players: [RoomPlayer, RoomPlayer | null]
  /** 等待第二人、比骰及選序時為 null。對局結束時保留盤面。 */
  game: Game | null
  /** 等待配對為 0，從第一局比骰起為 1。play 須附上此值及 ply = game.history.length。 */
  round: number
  /** 只有第一局保留骰子。平手時等最後一擲經過 DICE_MS，再送 attempt + 1。 */
  dice: DiceState | null
  /** 僅本人可見鎖定的偏好。對手只會收到是否已確認。 */
  preference: Preference | null
  opponentReady: boolean
  /** 首次加入或重連時回傳本局最近 100 則，後續以 chat 事件增量更新。 */
  chat?: ChatMessage[]
  drawOffer: Seat | null
  /** 伺服器時間，皆為 Unix 毫秒。對局進行時才有 deadline。 */
  now: number
  deadline: number | null
}

export type ServerMessage =
  | RoomState
  | { type: 'chat'; round: number; message: ChatMessage }
  | { type: 'error'; message: string }
  | { type: 'left'; message?: string }
