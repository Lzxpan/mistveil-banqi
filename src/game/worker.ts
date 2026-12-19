import { chooseAction, type Difficulty } from './ai.ts'
import { acceptsDraw, shouldOfferDraw } from './draw.ts'
import { shouldResign } from './resign.ts'
import { applyAction, type Action, type Game } from './rules.ts'

export type SearchRequest = { id: number, game: Game, level: Difficulty }
export type SearchResult =
  | { id: number, action: Action, resign?: false, offerDraw?: boolean }
  | { id: number, action?: undefined, resign: true, offerDraw?: undefined }

function decide({ id, game, level }: SearchRequest): SearchResult {
  if (shouldResign(game)) return { id, resign: true }
  const action = chooseAction(game, level)
  // An eligible position has no hidden squares, captures or live claims.
  // The chosen move is deterministic and may end the game or open a threat.
  if (shouldOfferDraw(game, level) && acceptsDraw(applyAction({ game, deck: [] }, action).game, level)) {
    return { id, action, offerDraw: true }
  }
  return { id, action }
}

self.onmessage = ({ data }: MessageEvent<SearchRequest>) => {
  self.postMessage(decide(data))
}
