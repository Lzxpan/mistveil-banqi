import { createContext } from 'react'
import { samples } from './samples.ts'

export const themes = {
  jade:   ['晨曦翠玉', '松亭碧湖', '金絲楠木', '雲紋翡翠', 'xuan'],
  neon:   ['霓虹機城', '電光雨港', '電路鈦板', '脈衝晶核', 'zero'],
  forest: ['森丘茶會', '林間茶屋', '蜜色楓木', '貓掌陶瓷', 'tuan'],
  sky:    ['九霄仙闕', '雲海天宮', '白玉鎏金', '蓮華琉璃', 'ling'],
  sea:    ['滄海龍宮', '珊瑚龍宮', '螺鈿貝母', '珍珠扇貝', 'che'],
  sand:   ['赤沙星殿', '星河古城', '黃銅曜石', '琥珀日輪', 'yan'],
  snow:   ['雪庭燈影', '梅雪燈庭', '朱漆描金', '冰雪琺瑯', 'hu'],
} as const
export const people = {
  xuan: ['玄機子', '山中宗師', '沉穩蒼老，勝負之間總有幾分禪意。'],
  ling: ['凌霜', '白髮劍仙', '清冷從容，出招乾淨，惜敗也有風度。'],
  yan:  ['赤焰', '赤甲武將', '直爽豪邁，最愛棋逢對手的痛快。'],
  tao:  ['小桃', '桃花精靈', '笑聲輕快，最擅長佯裝無辜。'],
  mo:   ['墨爺', '江湖棋聖', '一把沙啞老嗓，滿肚子古靈精怪。'],
  yun:  ['雲婆婆', '仙界長者', '親切溫暖，一句提醒就能點破棋局。'],
  zero: ['零號', '戰術機器人', '精準沉著，說起冷笑話也毫無波動。'],
  xing: ['星璃', '情報專家', '伶俐自信，從不放過一絲破綻。'],
  tuan: ['團團', '熊貓棋手', '憨厚貪吃，輸了也惦記著竹筍。'],
  hu:   ['狐九', '九尾靈狐', '狡黠含笑，語帶雙關，教人難以猜透。'],
  che:  ['阿澈', '龍宮少年', '聲音清亮，越是落後越想挑戰。'],
} as const
export type ThemeId = keyof typeof themes
export type PieceId = ThemeId | 'plain'
export const pieceStyles: PieceId[] = ['jade', 'plain', ...(Object.keys(themes) as ThemeId[]).filter(id => id !== 'jade')]
export const pieceName = (id: PieceId) => id === 'plain' ? '傳統素色' : themes[id][3]
export type Character = keyof typeof people
export type Avatar = Character | 'player'
export interface Appearance {
  background: ThemeId
  board: ThemeId
  pieces: PieceId
  avatarId: Avatar
  opponentId: Character
}
export const PieceTheme = createContext<PieceId>('jade')
export const defaults: Appearance = { background:'jade', board:'jade', pieces:'jade', avatarId:'player', opponentId:'xuan' }
const key = 'mist-appearance-v1'
export function character(id?:string): Character {
  return id && Object.hasOwn(people,id) ? id as Character : 'xuan'
}
export function avatar(id?:string): Avatar {
  return id && Object.hasOwn(people,id) ? id as Character : 'player'
}
function theme(id:unknown): ThemeId {
  return typeof id === 'string' && Object.hasOwn(themes,id) ? id as ThemeId : 'jade'
}
let temporary: Appearance | undefined
export function readAppearance(): Appearance {
  if (temporary) return temporary
  try {
    const stored = localStorage.getItem(key)
    if (!stored) return defaults
    const value = JSON.parse(stored)
    return { background:theme(value.background), board:theme(value.board), pieces:value.pieces === 'plain' ? 'plain' : theme(value.pieces),
      avatarId:avatar(value.avatarId), opponentId:character(value.opponentId) }
  } catch { return defaults }
}
export function saveAppearance(value: Appearance) {
  try { localStorage.setItem(key, JSON.stringify(value)); temporary = undefined }
  catch { temporary = value }
  window.dispatchEvent(new Event('mist-appearance'))
  return !temporary
}

// Standalone keeps each binary in its own inert data block. Pages fetches only selected assets.
export function asset(path: string) {
  return document.getElementById('asset-' + path)?.textContent || import.meta.env.BASE_URL + path
}
export const sceneUrl = (id:ThemeId, thumb = false) => asset(
  id === 'jade' && !thumb ? 'art/valley.webp' : 'art/realms/' + id + (thumb ? '-thumb' : '') + '.webp')
export const avatarUrl = (id:Avatar) => asset('art/players/' + id + '.webp')
export function sampleUrl(id:Character, n:number) {
  if (id === 'xuan') {
    const clip = n ? 'lose1' : 'cpuTake0'
    return document.getElementById('voice-' + clip)?.textContent || import.meta.env.BASE_URL + 'voice/a3/' + clip + '.mp3'
  }
  return asset('voice/samples/' + id + '-' + n + '.mp3')
}
export function sampleText(id:Character, n:number) {
  return samples[id]?.[n]
}
