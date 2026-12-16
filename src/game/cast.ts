import type { Character } from '../appearance.ts'
import { sayings, type Cue } from './sayings.ts'
import ling from './lines/ling.ts'
import yan from './lines/yan.ts'
import tao from './lines/tao.ts'
import mo from './lines/mo.ts'
import yun from './lines/yun.ts'
import zero from './lines/zero.ts'
import xing from './lines/xing.ts'
import tuan from './lines/tuan.ts'
import hu from './lines/hu.ts'
import che from './lines/che.ts'

type Script = Record<Cue, readonly [string, string]>
export const cast = { xuan: sayings, ling, yan, tao, mo, yun, zero, xing, tuan, hu, che } as const satisfies
  { xuan: typeof sayings } & Record<Exclude<Character, 'xuan'>, Script>

// Only the original A3 dialogue logs omit the speaker.
export type Remark = { cue: Cue, index: number, speaker?: Character }
export const quote = ({ speaker = 'xuan', cue, index }: Remark) => cast[speaker][cue][index]

export function voicePath({ speaker = 'xuan', cue, index }: Remark) {
  const file = cue + index + '.mp3'
  if (speaker === 'xuan') return 'voice/a3/' + file
  // The first claim and concession use the approved takes, without a second copy.
  if (index === 0 && (cue === 'cpuSeal' || cue === 'lose')) {
    return 'voice/samples/' + speaker + (cue === 'cpuSeal' ? '-0.mp3' : '-1.mp3')
  }
  return 'voice/cast/' + speaker + '/' + file
}

export type Mood = 'happy' | 'sad' | 'neutral'
export function expression(cue?: Cue): Mood {
  switch (cue) {
    case 'cpuFirst': case 'cpuTake': case 'cpuRun': case 'cpuSeal': case 'cpuTwo':
    case 'cpuSkill': case 'praise': case 'thanks': case 'challenge': case 'win':
      return 'happy'
    case 'humanTake': case 'humanRun': case 'humanSeal': case 'humanTwo':
    case 'plead': case 'surprise': case 'lose':
      return 'sad'
    default:
      return 'neutral'
  }
}
