import { type Game, winScore, isLegacy } from './rules.ts'
import type { Cue } from './sayings.ts'
import type { Character } from '../appearance.ts'
import { cast, type Remark } from './cast.ts'
export type { Remark } from './cast.ts'

export type Frequency = 'quiet' | 'normal' | 'chatty'
export const responses = {
  retort: '別高興得太早。', thanks: '前輩好棋！', challenge: '敢不敢再接我一招？', mercy: '前輩，這回就讓我吧。',
}
export type Reply = keyof typeof responses
export type Conversation = {
  id: string
  speaker: Character
  seen: string[]
  recent: Remark[]
  highWater: number
  nextPly: number
  lastAt: number
  greeted: boolean
  started: boolean
  ended: boolean
  count: number
}

export function newConversation(id: string, speaker: Character = 'xuan'): Conversation {
  return { id, speaker, seen: [], recent: [], highWater: 0, nextPly: 0, lastAt: 0, greeted: false, started: false, ended: false, count: 0 }
}

export function repliesFor(cue?: Cue): Reply[] {
  if (cue && ['cpuTake','cpuRun','cpuSeal','cpuTwo','cpuFirst','cpuSkill','win'].includes(cue))
    return ['retort','thanks','mercy']
  if (cue && ['humanRun','humanTwo','plead','surprise','lose'].includes(cue))
    return ['challenge','retort','thanks']
  return ['challenge','thanks','mercy']
}

// Use only events both players can see. Never ask the search engine what will happen.
export function reaction(game: Game, rng = Math.random): Cue {
  const { history, scores, variant } = game
  const critical = winScore(game) - 1
  const last = history.at(-1)!
  const before = history.at(-2)
  const human = last.seat === 0
  const skill = last.action.type === 'flip' ? last.secondPiece : last.action.skill
  if (last.claimed != null && variant !== 'classic') {
    if (human && before?.claimed != null) return 'surprise'
    if (scores[last.seat] === critical) {
      if (!human) return 'cpuTwo'
      return scores[1] < critical && rng() < .5 ? 'plead' : 'humanTwo'
    }
    return human ? 'humanSeal' : 'cpuSeal'
  }
  if (last.captured) {
    if (human && before?.captured) return 'surprise'
    if (history.at(-3)?.captured) return human ? 'humanRun' : 'cpuRun'
    if (!human) return 'cpuTake'
    if (['king','guard','rook','cannon'].includes(last.captured.rank)) return 'praise'
    return 'humanTake'
  }
  if (skill && variant !== 'classic') return human ? 'humanSkill' : 'cpuSkill'
  if (variant === 'classic') {
    const lead = history.reduce((n, m) => n + (m.captured ? (m.seat === 0 ? 1 : -1) : 0), 0)
    if (lead >= 3) return 'plead'
  } else if (scores[0] === critical && scores[1] < critical) return 'plead'
  return 'quiet'
}

// A3 includes several literal references to the old count. Never mismatch a
// subtitle with its recording or announce the first seal on a later claim.
function fitsScore(cue: Cue, index: number, game?: Game) {
  if (!game || isLegacy(game)) return true
  if (cue === 'humanTwo') return index === 1
  if (cue === 'cpuTwo') return index === 2
  if (cue === 'humanSeal') return game.scores[0] === 1 || [0,1,4].includes(index)
  if (cue === 'cpuSeal') return index !== 5 && (game.scores[1] === 1 || index >= 2)
  if (cue === 'lose' && game.result?.reason === 'resign') return [1,5].includes(index)
  return true
}

export function say(log: Conversation, cue: Cue, rng = Math.random, game?: Game) {
  const indices = cast[log.speaker][cue].map((_, i) => i)
  const pool = indices.filter(i => (log.speaker !== 'xuan' || fitsScore(cue, i, game)) && !log.seen.includes(cue + i))
  // User-initiated conversations may exhaust a reply category. Never repeat
  // an unsolicited remark, even when undoing and trying a different line.
  if (!pool.length) {
    if (!(cue in responses)) return
    log.seen = log.seen.filter(key => !key.startsWith(cue))
    const previous = log.recent.findLast(l => l.cue === cue)
    pool.push(...indices.filter(i => i !== previous?.index))
  }
  const index = pool[Math.floor(rng() * pool.length)]!
  log.seen.push(cue + index)
  const remark = { cue, index, speaker: log.speaker }
  log.recent = [...log.recent.slice(-9), remark]
  return remark
}

// Mutates only the per-tab dialogue log. Above the high-water mark a completed
// move has exactly one chance to trigger a line, independent of React rerenders.
export function advance(log: Conversation, game: Game, opening: boolean, frequency: Frequency,
  now: number, rng = Math.random): Remark | undefined {
  const n = game.history.length
  const moved = n > log.highWater
  log.highWater = Math.max(n, log.highWater)
  const [min, span, cap] = frequency === 'quiet' ? [8, 5, 4] : frequency === 'chatty' ? [3, 3, 8] : [4, 5, 8]
  let cue: Cue
  if (game.result) {
    if (log.ended) return
    log.ended = true
    cue = game.result.winner == null ? 'draw' : game.result.winner === 1 ? 'win' : 'lose'
  } else if (opening) {
    if (log.greeted) return
    log.greeted = true
    cue = 'open'
  } else if (!log.started) {
    log.started = true
    log.nextPly = n + min + Math.floor(rng() * span)
    if (n > 0 || log.greeted && now - log.lastAt < 20_000) return
    cue = game.turn === 0 ? 'humanFirst' : 'cpuFirst'
  } else {
    if (!moved || log.count >= cap - 1 || n < log.nextPly || now - log.lastAt < 20_000) return
    cue = reaction(game, rng)
    log.nextPly = n + min + Math.floor(rng() * span)
  }
  const line = say(log, cue, rng, game)
  if (line) { log.count++; log.lastAt = now }
  return line
}
