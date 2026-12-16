import { legalActions, winScore, type Action, type Game, type Seat } from './rules.ts'

type Move = Extract<Action, { type: 'move' }>

/** Immediate wins from the current public position if this seat could move now. */
export function winningSealThreats(game: Game, rival: Seat): Move[] {
  if (game.variant === 'classic' || game.result || !game.sides[rival] || game.scores[rival] !== winScore(game) - 1) return []
  return legalActions({ ...game, turn: rival })
    .filter((action): action is Move => action.type === 'move' && game.seals.includes(action.to))
}

export const thirdSealThreats = winningSealThreats
