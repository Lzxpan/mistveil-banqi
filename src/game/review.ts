import { isLegacy, isPiece, positionKey, type Game, type Result, type Seat } from './rules.ts'

const reasons: Record<Result['reason'], string> = {
  seals: '集齊五枚靈印', blocked: '無棋可走', elimination: '棋子已全數被吃',
  repetition: '三次重複', quiet: '連續 60 手未翻棋也未吃子', resign: '認輸',
  disconnect: '離線 60 秒未重連', agreement: '雙方同意和棋', timeout: '連續 3 次行棋逾時',
}

export function resultTitle(result: Result, seat: Seat) {
  return result.winner == null ? '和棋' : result.winner === seat ? '勝利' : '落敗'
}

export function resultText(result: Result, seat: Seat, game: Game) {
  if (result.winner == null) {
    return reasons[result.reason] + (game.variant === 'classic' ? '' : '，印分不作裁決')
  }
  const actor = result.reason === 'seals' ? result.winner : 1 - result.winner
  const reason = result.reason === 'seals' && isLegacy(game) ? '集齊三枚靈印' : reasons[result.reason]
  return (actor === seat ? '我方' : '對手') + reason
}

// A claim followed immediately by a rival's fifth. A fourth followed by a
// defensive turn, or a resignation without another move, is not this event.
export function instantFinish(game: Game) {
  if (game.ruleset !== 'single5' || game.result?.reason !== 'seals') return
  if (game.skips?.some(skip => skip.ply === game.history.length - 1)) return
  const prior = game.history.at(-2)
  const last = game.history.at(-1)
  if (prior?.claimed == null || last?.claimed == null || prior.seat === last.seat ||
    last.seat !== game.result.winner || game.scores[last.seat] !== 5) return
  return { prior, last }
}

// Rewind only reversible moves. The first frame after an irreversible event
// counts, but the engine starts a new repetition table on that event.
export function repetitionPlies(game: Game): number[] {
  if (game.result?.reason !== 'repetition') return []
  const key = positionKey(game)
  const board = game.board.slice()
  let turn = game.turn
  const skips = game.skips ?? []
  let pass = skips.length - 1
  const matches = [game.history.length]
  for (let i = game.history.length - 1; i >= 0; i--) {
    const { action, piece, seat, captured, claimed } = game.history[i]!
    if (action.type !== 'move' || action.skill || captured || claimed != null) break
    const at = board[action.to]
    if (turn === seat || board[action.from] !== null || !isPiece(at) ||
      at.rank !== piece.rank || at.side !== piece.side) break
    board[action.from] = at
    board[action.to] = null
    turn = seat
    // The engine counted the previous move before any timeout passes.
    while (skips[pass]?.ply === i) {
      if (turn === skips[pass].seat) return []
      turn = skips[pass].seat
      pass--
    }
    if (positionKey({ board, turn }) === key) matches.unshift(i)
    if (matches.length === 3) return matches
  }
  return []
}
