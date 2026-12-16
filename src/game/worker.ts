import { chooseAction, type Difficulty } from './ai.ts'
import type { Action, Game } from './rules.ts'

export type SearchRequest = { id: number, game: Game, level: Difficulty }
export type SearchResult = { id: number, action: Action }

self.onmessage = ({ data }: MessageEvent<SearchRequest>) => {
  self.postMessage({ id: data.id, action: chooseAction(data.game, data.level) } satisfies SearchResult)
}
