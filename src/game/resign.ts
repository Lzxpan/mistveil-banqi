import { applyAction, legalActions, winScore, type Action, type Game, type Match } from './rules.ts'
import { moveOutcomes, unseen } from './search.ts'

const PLAYER = 0
const CPU = 1

// Unlike the playing search, this proof cannot prune an escape, sample a
// reveal or assume a favourable seal roll. The player must have one winning
// reply BEFORE any chance event on that reply. Later choices may, of course,
// depend on what was revealed.
export function shouldResign(game: Game, budgetMs = 30): boolean {
  if (game.result || game.turn !== CPU || !game.sides[PLAYER] || !game.sides[CPU]) return false
  const deadline = performance.now() + budgetMs
  const deck = unseen(game)
  if (deck.length !== game.board.filter(c => c === 'hidden').length) return false

  // With many covered pieces, concentrate on the final seal. Otherwise the
  // full tree of reveals alone could exceed the budget before the first move.
  const finalSeal = game.variant !== 'classic' && game.scores[PLAYER] === winScore(game) - 1
  if (deck.length > 4 && !finalSeal) return false
  const timeout = Symbol()
  function checkTime() {
    if (performance.now() >= deadline) throw timeout
  }

  function winsAfter(match: Match, action: Action, remaining: number): boolean {
    if (action.type === 'move') {
      return moveOutcomes(match, action).every(child => forced(child, remaining))
    }

    // Draw without replacement. Since we test both orders, a legal double
    // reveal is covered even if the squares were selected in reverse order.
    const { game, deck } = match
    for (let i = 0; i < deck.length; i++) {
      const rest = deck.slice()
      rest.splice(i, 1)
      if (action.second == null) {
        if (!forced(applyAction({ game, deck: [...rest, deck[i]!] }, action), remaining)) return false
      } else {
        for (let j = 0; j < rest.length; j++) {
          const draw = rest.slice()
          draw.splice(j, 1)
          draw.push(rest[j]!, deck[i]!)
          if (!forced(applyAction({ game, deck: draw }, action), remaining)) return false
        }
      }
    }
    return deck.length >= (action.second == null ? 1 : 2)
  }

  function forced(match: Match, remaining: number): boolean {
    checkTime()
    const { game: g } = match
    if (g.result) return g.result.winner === PLAYER
    if (!remaining) return false
    const actions = legalActions(g)
    if (!actions.length) return false
    const canFinish = g.variant !== 'classic' && g.scores[PLAYER] === winScore(g) - 1
    if (g.turn === PLAYER) {
      // A final claim wins ahead of the draw checks and has no random successor.
      if (canFinish && actions.some(a => a.type === 'move' && g.seals.includes(a.to))) return true
      return actions.some(a => winsAfter(match, a, remaining - 1))
    }

    // A flip resets both draw counters and changes no occupied square, so an
    // existing walk/capture (even over a cannon screen) or diagonal still wins.
    // A swap threat *can* be stopped by revealing its target.
    const flipCannotDefend = canFinish && match.deck.length > 0 &&
      legalActions({ ...g, turn: PLAYER }).some(a =>
        a.type === 'move' && a.skill !== 'swap' && g.seals.includes(a.to))
    return actions.every(a => (a.type === 'flip' && flipCannotDefend) || winsAfter(match, a, remaining - 1))
  }

  try {
    const root = { game: { ...game, history: [] }, deck }
    // On an open board, try short mates first. A draw, any unresolved
    // continuation or a missed deadline means keep playing.
    for (let depth = 2; depth <= (deck.length ? 2 : 6); depth += 2) {
      if (forced(root, depth)) {
        checkTime()
        return true
      }
    }
  } catch (error) {
    if (error !== timeout) throw error
  }
  return false
}
