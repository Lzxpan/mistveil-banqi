import type { Action, Game, Seat } from './game/rules.ts'

export const TURN_MS = 60_000
export const RECONNECT_MS = 30_000
export const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export type ClientMessage =
  | { type: 'create' | 'match'; name?: string }
  | { type: 'join'; code: string; name?: string }
  | { type: 'resume'; code: string; token: string }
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
  seat: Seat
  /** 只傳給自己。暫存於 sessionStorage，重新整理後用 resume 接回。 */
  token: string
  players: [RoomPlayer, RoomPlayer | null]
  /** 等待第二人時為 null。對局結束時保留盤面。 */
  game: Game | null
  /** 第一局為 1。play 須附上此值及 ply = game.history.length。 */
  round: number
  drawOffer: Seat | null
  /** 伺服器時間，皆為 Unix 毫秒。對局進行時才有 deadline。 */
  now: number
  deadline: number | null
}

export type ServerMessage =
  | RoomState
  | { type: 'error'; message: string }
  | { type: 'left' }
