import { chooseAction, type Difficulty } from './ai.ts'
import type { Game } from './rules.ts'

self.onmessage = ({ data }: MessageEvent<{ game: Game, level: Difficulty }>) => {
  self.postMessage(chooseAction(data.game, data.level))
}
