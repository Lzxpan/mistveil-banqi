export const WIDTH = 8
export const HEIGHT = 4
export const WIN_SCORE = 5
// These paths only apply to games started before the single-seal rules.
export const PATHS: [number[], number[]] = [[9, 20, 14, 2, 25, 12], [22, 11, 17, 29, 6, 19]]
export const RANKS = ['king', 'guard', 'elephant', 'rook', 'horse', 'cannon', 'pawn'] as const

export function nextSeal(path: number, at: number): number {
  const route = PATHS[path]!
  return route[(route.indexOf(at) + 1) % route.length]!
}

export type Seat = 0 | 1
export type Variant = 'seals' | 'classic'
/** Only the authority conducting an experiment can opt in, never a player action. */
export type SealPolicy = 'A' | 'B'
export type Side = 'red' | 'black'
export type Rank = typeof RANKS[number]
export type Piece = { side: Side, rank: Rank }
export type Cell = Piece | 'hidden' | null
export type Skill = 'double' | 'swap' | 'diagonal'
export type Action =
  | { type: 'flip', at: number, second?: number }
  | { type: 'move', from: number, to: number, skill?: 'swap' | 'diagonal' }
export type MoveRecord = {
  seat: Seat
  action: Action
  piece: Piece
  secondPiece?: Piece
  captured?: Piece
  claimed?: number
}
export type Result = {
  winner: Seat | null
  reason: 'elimination' | 'blocked' | 'seals' | 'repetition' | 'quiet' | 'resign' | 'timeout' | 'disconnect' | 'agreement'
}
export type Game = {
  variant?: Variant // Saves from before classic mode use the seals rules.
  ruleset?: 'single5' | 'dual3' // Missing on historical dual-seal and classic games.
  board: Cell[]
  turn: Seat
  sides: [Side | null, Side | null]
  used: [Skill[], Skill[]]
  seals: number[] // One active square, two on legacy paths, none in classic games.
  scores: [number, number]
  history: MoveRecord[]
  // Online clock forfeitures are separate from actual moves and their draw counters.
  skips?: { ply: number, seat: Seat }[]
  result: Result | null
  quiet: number
  repetitions?: Record<string, number>
}

// Only the host keeps the deck and any seal placements rolled back by undo.
export type Match = { game: Game, deck: Piece[], pendingSeals?: number[] }

export function isLegacy(game: Pick<Game, 'variant' | 'ruleset'>) {
  return game.variant !== 'classic' && game.ruleset !== 'single5'
}

export function winScore(game: Pick<Game, 'variant' | 'ruleset'>) {
  return isLegacy(game) ? 3 : WIN_SCORE
}

/** Draw uniformly across empty and covered squares together, never the one just taken. */
export function sealCandidates(board: readonly Cell[], oldIndex: number): number[] {
  const preferred: number[] = []
  const revealed: number[] = []
  for (let at = 0; at < board.length; at++) {
    if (at === oldIndex) continue
    if (isPiece(board[at])) revealed.push(at)
    else preferred.push(at)
  }
  return preferred.length ? preferred : revealed
}

export const COUNTS: Record<Rank, number> = {
  king: 1, guard: 2, elephant: 2, rook: 2, horse: 2, cannon: 2, pawn: 5,
}

const GLYPHS: Record<Side, Record<Rank, string>> = {
  red: { king: '帥', guard: '仕', elephant: '相', rook: '俥', horse: '傌', cannon: '炮', pawn: '兵' },
  black: { king: '將', guard: '士', elephant: '象', rook: '車', horse: '馬', cannon: '砲', pawn: '卒' },
}

export function glyph(piece: Piece): string {
  return GLYPHS[piece.side][piece.rank]
}

export function isPiece(cell: Cell | undefined): cell is Piece {
  return cell != null && cell !== 'hidden'
}

export function positionKey(game: Pick<Game, 'board' | 'turn'>): string {
  return game.turn + game.board.map(cell => isPiece(cell) ? glyph(cell) : cell === null ? '.' : '?').join('')
}

function randomFraction(): number {
  return globalThis.crypto.getRandomValues(new Uint32Array(1))[0]! / 2 ** 32
}

function drawIndex(length: number, rng: () => number) {
  const n = rng()
  if (!(n >= 0 && n < 1)) throw new RangeError('亂數必須介於 0（含）與 1（不含）之間')
  return Math.floor(n * length)
}

export function createMatch(first: Seat = 0, rng: () => number = randomFraction, variant: Variant = 'seals',
  ruleset: Game['ruleset'] = 'single5', firstSealRng: () => number = rng): Match {
  const deck: Piece[] = []
  for (const side of ['red', 'black'] as const) {
    for (const rank of RANKS) {
      for (let i = 0; i < COUNTS[rank]; i++) deck.push({ side, rank })
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = drawIndex(i + 1, rng)
    const tmp = deck[i]!
    deck[i] = deck[j]!
    deck[j] = tmp
  }
  const game: Game = {
    variant, ...(variant === 'seals' && { ruleset }), board: Array<Cell>(WIDTH * HEIGHT).fill('hidden'),
    turn: first, sides: [null, null], history: [], result: null, quiet: 0,
    used: [[], []], scores: [0, 0],
    seals: variant === 'classic' ? [] : ruleset === 'dual3' ? PATHS.map(path => path[0]!) : [drawIndex(WIDTH * HEIGHT, firstSealRng)],
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return { game, deck }
}

// Orthogonal rays start at the adjacent square and never wrap between rows.
const rays = Array.from({ length: WIDTH * HEIGHT }, (_, index) => {
  const row = Math.floor(index / WIDTH)
  const col = index % WIDTH
  const line = (step: number, count: number) =>
    Array.from({ length: count }, (_, i) => index + (i + 1) * step)
  return [line(-WIDTH, row), line(WIDTH, HEIGHT - row - 1), line(-1, col), line(1, WIDTH - col - 1)]
})

/** Adjacent capture. Cannons always need a screen, regardless of rank. */
export function canCapture(attacker: Piece, defender: Piece): boolean {
  if (attacker.side === defender.side || attacker.rank === 'cannon') return false
  if (attacker.rank === 'king' && defender.rank === 'pawn') return false
  if (attacker.rank === 'pawn' && defender.rank === 'king') return true
  return RANKS.indexOf(attacker.rank) <= RANKS.indexOf(defender.rank)
}

function validSquare(index: number): boolean {
  return Number.isInteger(index) && index >= 0 && index < WIDTH * HEIGHT
}

export function targets(board: Cell[], from: number): number[] {
  if (!validSquare(from)) return []
  const piece = board[from]
  if (!isPiece(piece)) return []
  const result: number[] = []
  for (const line of rays[from]!) {
    if (!line.length) continue
    const near = line[0]!
    const adjacent = board[near]
    if (adjacent === null || (isPiece(adjacent) && canCapture(piece, adjacent))) result.push(near)
    if (piece.rank !== 'cannon') continue

    // The first occupied square (even a hidden piece) is the screen.
    // The second one ends this ray, even when it cannot be captured.
    let screened = false
    for (const at of line) {
      const cell = board[at]
      if (cell === null) continue
      if (screened) {
        if (isPiece(cell) && cell.side !== piece.side) result.push(at)
        break
      }
      screened = true
    }
  }
  return result
}

function canUse(game: Game, skill: Skill): boolean {
  return game.variant !== 'classic' && !game.result && game.sides[game.turn] !== null && !game.used[game.turn].includes(skill)
}

export function skillTargets(game: Game, from: number, skill: 'swap' | 'diagonal'): number[] {
  if (!validSquare(from) || !canUse(game, skill)) return []
  const piece = game.board[from]
  if (!isPiece(piece) || piece.side !== game.sides[game.turn]) return []
  const result: number[] = []
  if (skill === 'swap') {
    game.board.forEach((cell, at) => {
      if (cell === 'hidden') result.push(at)
    })
  } else if (skill === 'diagonal') {
    const x = from % WIDTH
    for (const dx of [-1, 1]) {
      if (x + dx < 0 || x + dx >= WIDTH) continue
      for (const dy of [-WIDTH, WIDTH]) {
        const at = from + dx + dy
        const cell = game.board[at]
        if (cell === null || (isPiece(cell) && canCapture(piece, cell))) result.push(at)
      }
    }
  }
  return result
}

export function legalActions(game: Game, includeSkills = true): Action[] {
  if (game.result) return []
  const actions: Action[] = []
  const hidden: number[] = []
  const own: number[] = []
  game.board.forEach((cell, from) => {
    if (cell === 'hidden') {
      hidden.push(from)
      actions.push({ type: 'flip', at: from })
    }
    if (isPiece(cell) && cell.side === game.sides[game.turn]) {
      own.push(from)
      for (const to of targets(game.board, from)) actions.push({ type: 'move', from, to })
    }
  })
  if (!includeSkills || game.variant === 'classic') return actions
  if (canUse(game, 'double')) {
    for (let i = 0; i < hidden.length; i++) {
      for (let j = i + 1; j < hidden.length; j++) {
        actions.push({ type: 'flip', at: hidden[i]!, second: hidden[j]! })
      }
    }
  }
  if (canUse(game, 'swap')) {
    for (const from of own) {
      for (const to of hidden) actions.push({ type: 'move', from, to, skill: 'swap' })
    }
  }
  for (const from of own) {
    for (const to of skillTargets(game, from, 'diagonal')) {
      actions.push({ type: 'move', from, to, skill: 'diagonal' })
    }
  }
  return actions
}

type Move = Extract<Action, { type: 'move' }>

/** Immediate wins from the current public position if this seat could move now. */
export function winningSealThreats(game: Game, rival: Seat): Move[] {
  if (game.variant === 'classic' || game.result || !game.sides[rival] || game.scores[rival] !== winScore(game) - 1) return []
  return legalActions({ ...game, turn: rival })
    .filter((action): action is Move => action.type === 'move' && game.seals.includes(action.to))
}

function outcome(game: Game, deck: Piece[], last: Seat, occurrences: number): Result | null {
  if (game.variant !== 'classic' && game.scores[last] >= winScore(game)) return { winner: last, reason: 'seals' }
  const side = game.sides[game.turn]
  if (!deck.some(p => p.side === side) && !game.board.some(p => isPiece(p) && p.side === side)) {
    return { winner: last, reason: 'elimination' }
  }
  if (!deck.length && !legalActions(game).length) return { winner: last, reason: 'blocked' }
  if (occurrences >= 3) return { winner: null, reason: 'repetition' }
  if (game.quiet >= 60) return { winner: null, reason: 'quiet' }
  return null
}

export function applyAction(match: Match, action: Action, rng: () => number = randomFraction,
  policy: SealPolicy = 'A'): Match {
  const previous = match.game
  if (previous.result) throw new Error('對局已結束')
  if (!action || typeof action !== 'object' || Array.isArray(action)) throw new Error('無效的操作')

  const variant = previous.variant ?? 'seals'
  if (variant === 'classic' && (
    ('second' in action && action.second !== undefined) || ('skill' in action && action.skill !== undefined)
  )) {
    throw new Error('經典模式無法使用棋術')
  }
  const seat = previous.turn
  const turn = seat === 0 ? 1 : 0
  const board = previous.board.slice()
  const sides: Game['sides'] = [...previous.sides]
  const used: Game['used'] = [...previous.used]
  const seals = variant === 'classic' ? [] : [...previous.seals]
  const scores: Game['scores'] = [...previous.scores]
  let deck = match.deck
  let move: MoveRecord
  // Rebuild the action from validated scalars before it reaches the public log.
  if (action.type === 'flip') {
    const { at, second } = action
    if (!validSquare(at) || board[at] !== 'hidden' || !deck.length) throw new Error('這格無法翻棋')
    deck = deck.slice()
    const piece = deck.pop()!
    board[at] = piece
    if (sides[seat] === null) {
      sides[seat] = piece.side
      sides[turn] = piece.side === 'red' ? 'black' : 'red'
    }
    move = { seat, action: { type: 'flip', at }, piece }
    if (second !== undefined) {
      if (!canUse(previous, 'double') || !validSquare(second) || board[second] !== 'hidden' || !deck.length) {
        throw new Error('雙照需在定色後翻開兩枚不同的暗子')
      }
      const secondPiece = deck.pop()!
      board[second] = secondPiece
      move.action = { type: 'flip', at, second }
      move.secondPiece = secondPiece
      used[seat] = [...used[seat], 'double']
    }
  } else if (action.type === 'move') {
    const { from, to, skill } = action
    if (!validSquare(from) || !validSquare(to)) throw new Error('格位超出棋盤範圍')
    const piece = board[from]
    if (!isPiece(piece) || piece.side !== sides[seat]) throw new Error('請選擇己方棋子')
    if (skill !== undefined && skill !== 'swap' && skill !== 'diagonal') throw new Error('無效的棋術')
    const options = skill ? skillTargets(previous, from, skill) : targets(board, from)
    if (!options.includes(to)) throw new Error('無法移到該位置')
    const captured = board[to]
    move = { seat, action: { type: 'move', from, to, ...(skill ? { skill } : {}) }, piece }
    if (skill) used[seat] = [...used[seat], skill]
    if (isPiece(captured)) move.captured = captured
    board[from] = skill === 'swap' ? 'hidden' : null
    board[to] = piece
    // Only the moving, revealed piece can claim a seal, never the swapped hidden piece.
    const seal = seals.indexOf(to)
    if (seal !== -1) {
      if (isLegacy(previous)) seals[seal] = nextSeal(seal, to)
      else seals.length = 0
      scores[seat]++
      move.claimed = to
    }
  } else {
    throw new Error('無效的操作')
  }

  // Skills and seals also change irreversibly. Even an identical board can no longer repeat.
  const quiet = move.action.type === 'flip' || move.captured ? 0 : previous.quiet + 1
  const reset = quiet === 0 || move.claimed !== undefined || move.action.type === 'move' && move.action.skill
  const key = positionKey({ board, turn })
  const counts: Record<string, number> = reset ? {} : previous.repetitions ?? { [positionKey(previous)]: 1 }
  const occurrences = (counts[key] ?? 0) + 1
  const game: Game = {
    variant, ...(previous.ruleset && { ruleset: previous.ruleset }),
    ...(previous.skips && { skips: previous.skips }),
    board, sides, turn, used, seals, scores, quiet, history: [...previous.history, move], result: null,
    repetitions: { ...counts, [key]: occurrences },
  }
  game.result = outcome(game, deck, seat, occurrences)
  let pending = match.pendingSeals
  if (move.claimed != null && !game.result && game.ruleset === 'single5') {
    const choices = sealCandidates(board, move.claimed)
    const saved = pending?.[0]
    // An alternative line after undo can make a prior destination ineligible.
    if (saved != null && choices.includes(saved)) {
      // Replay and undo restore the final placement, even if it still permits a win.
      seals.push(saved)
    } else {
      const first = choices[drawIndex(choices.length, rng)]!
      seals.push(first)
      // The same public position as the UI, after moving and passing the turn.
      if (policy === 'B' && choices.length > 1 && winningSealThreats(game, turn).length) {
        const alternatives = choices.filter(at => at !== first)
        seals[0] = alternatives[drawIndex(alternatives.length, rng)]!
      }
    }
    pending = pending?.slice(1)
  }
  return pending?.length ? { game, deck, pendingSeals: pending } : { game, deck }
}
