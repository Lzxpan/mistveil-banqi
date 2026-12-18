import { memo, useLayoutEffect, useMemo, useRef, type CSSProperties, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import type { Difficulty } from '../game/ai.ts'
import { formatMove, levels, position, sideName, spells } from '../game/table.ts'
import { glyph, isLegacy, isPiece, winScore, type Game, type MoveRecord, type Piece, type Seat, type Side } from '../game/rules.ts'
import type { Threat } from './Variants.tsx'
import { Jewel } from './Board.tsx'

export function SealScore({ game, seat, explain }: { game: Game, seat: Seat, explain: () => void }) {
  const limit = winScore(game)
  const count = game.scores[seat]
  return <button className="scores seal-meter" onClick={explain} aria-label={`靈印 ${count} / ${limit}，查看規則`}>
    <b>{count}<small>/{limit}</small></b>
    <span>{Array.from({ length: limit }, (_, i) => <Jewel key={i} lit={i < count}/>)}</span>
  </button>
}

export function LastMove({ move, seat }: { move: MoveRecord, seat: Seat }) {
  const { action, piece, secondPiece, captured, claimed } = move
  const player = move.seat === seat ? '我方' : '對手'
  const effects = action.type === 'move' && [
    action.skill && spells[action.skill].title,
    captured && '吃' + sideName(captured),
    claimed != null && '奪印',
  ].filter(Boolean).join(' ')
  return <div className="last-move" role="group" aria-label={'上一手，' + player + formatMove(move)}>
    <span>上一手 · {player}</span>
    {action.type === 'move' ? <>
      <strong>{sideName(piece)} {position(action.from)} → {position(action.to)}</strong>
      {effects && <em>{effects}</em>}
    </> : <>
      <strong>{secondPiece ? '雙照' : '翻開'} {position(action.at)} {sideName(piece)}</strong>
      {action.second != null && secondPiece && <strong>{position(action.second)} {sideName(secondPiece)}</strong>}
    </>}
  </div>
}

export function ThreatButton({ game, lines, expanded, selected, toggle }: {
  game: Game, lines: Threat[], expanded: boolean, selected?: Threat, toggle: () => void,
}) {
  if (!isLegacy(game)) {
    const line = selected ?? lines[0]
    const piece = line && game.board[line.from]
    if (!line || !isPiece(piece)) return <div className="four-seals">對手四印</div>
    const route = sideName(piece) + ' ' + position(line.from) + ' → ' + position(line.to)
    return <button className="threat winning-route" aria-label="對手已有四枚靈印，再奪一印即勝"
      aria-describedby="winning-line" aria-expanded={expanded} aria-controls={expanded ? 'threat-list' : undefined} onClick={toggle}>
      <span id="winning-line">
        <strong>第五印{lines.length > 1 && ' 另' + (lines.length - 1) + '路'}<ChevronDown aria-hidden="true"/></strong>
        {route}
      </span>
    </button>
  }
  return <button className="threat" aria-label="對手已有兩枚靈印，再奪一印即勝" aria-expanded={expanded}
    aria-controls={expanded ? 'threat-list' : undefined} onClick={toggle}>
    <span>對手已有兩印<br/>再奪一印即勝</span>
    <b aria-hidden="true">第三印</b><ChevronDown aria-hidden="true"/>
  </button>
}

type Loss = { piece: Piece, ply: number }

export function LossTray({ history, sides, seat, timer }: {
  history: MoveRecord[], sides: Game['sides'], seat: Seat, timer: ReactNode
}) {
  // Both sides share the diameter that fits the fuller tray. Reconstruct the
  // lists in capture order from public history, including after a reconnect.
  const losses = useMemo(() => {
    const lists: Record<Side, Loss[]> = { red: [], black: [] }
    history.forEach(({ captured }, ply) => {
      if (captured) lists[captured.side].push({ piece: captured, ply })
    })
    return lists
  }, [history])
  const count = Math.max(1, losses.red.length, losses.black.length)
  const previous = useRef(history.length)
  const newest = history.length === previous.current + 1 ? history.length - 1 : -1
  useLayoutEffect(() => { previous.current = history.length }, [history])
  return <div className="loss-tray" style={{
    '--count': count, '--columns': Math.ceil(count / 2),
  } as CSSProperties}>
    <Losses losses={losses} newest={newest} side={sides[1 - seat]} self={false}/>
    {timer}
    <Losses losses={losses} newest={newest} side={sides[seat]} self/>
  </div>
}

const Losses = memo(function Losses({ losses, newest, side, self }: {
  losses: Record<Side, Loss[]>, newest: number, side: Side | null, self: boolean
}) {
  const lost = side ? losses[side] : []
  // Keep both halves intact when the available width calls for two rows.
  const columns = Math.ceil(lost.length / 2)
  return <div className={'losses' + (self ? ' self' : '')} role="group"
    aria-label={(self ? '我方' : '對手') + '被吃掉 ' + lost.length + ' 枚' + (lost.length ? '，' + lost.map(({piece}) => glyph(piece)).join('、') : '')}>
    <div className="loss-title" aria-hidden="true">
      {side && <span className={'camp ' + side}>{side === 'red' ? '紅方' : '黑方'}</span>}
      {self ? '我方' : '對手'}損子 <b>{lost.length}/16</b>
    </div>
    <div className="lost-slots" aria-hidden="true">
      {[lost.slice(0, columns), lost.slice(columns)].map((row, index) => row.length > 0 &&
        <span className="lost-row" key={index}>{row.map(({ piece, ply }) =>
          <span key={ply} className={'lost-stone ' + side + (ply === newest ? ' recent' : '')}>{glyph(piece)}</span>)}
        </span>)}
    </div>
  </div>
})

export function FloatNote({ text }: { text: string }) {
  return <div className="float-note" role="status"><span>{text}</span></div>
}

export function DifficultyPicker({ level, locked, disabled, change }: {
  level: Difficulty, locked: boolean, disabled: boolean, change: (value: Difficulty) => void
}) {
  return <div className="difficulty-picker" role="group" aria-label="電腦難度">
    <strong>{locked ? '本局難度已鎖定' : '電腦難度'}</strong>
    {(Object.keys(levels) as Difficulty[]).map((value, i) =>
      <button key={value} className={value} aria-pressed={level === value} disabled={locked || disabled}
        onClick={() => change(value)}>
        <i aria-hidden="true">{'◆'.repeat(i + 1)}</i>{levels[value]}
        {level === value && <Check aria-hidden="true"/>}
      </button>)}
  </div>
}
