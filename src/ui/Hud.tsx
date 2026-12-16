import { memo, useLayoutEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import type { Difficulty } from '../game/ai.ts'
import { levels } from '../game/table.ts'
import { glyph, type MoveRecord, type Side } from '../game/rules.ts'

// Only public captures belong in the tray. Rebuilding from history makes undo,
// reconnect, colour assignment and a resumed game follow exactly the same order.
export const Losses = memo(function Losses({ history, side, self }: {
  history: MoveRecord[], side: Side | null, self: boolean
}) {
  const previous = useRef(history.length)
  const newest = history.length === previous.current + 1 ? history.length - 1 : -1
  useLayoutEffect(() => { previous.current = history.length }, [history])
  const lost = history.flatMap(({ captured }, ply) =>
    captured && captured.side === side ? [{ piece: captured, ply }] : [])
  return <div className={'losses' + (self ? ' self' : '')} role="group"
    aria-label={(self ? '我方' : '對手') + '被吃掉 ' + lost.length + ' 枚' + (lost.length ? '，' + lost.map(({piece}) => glyph(piece)).join('、') : '')}>
    <div className="loss-title" aria-hidden="true">
      {side && <span className={'camp ' + side}>{side === 'red' ? '紅方' : '黑方'}</span>}
      {self ? '我方' : '對手'}損子 <b>{lost.length}/16</b>
    </div>
    <div className="lost-slots" aria-hidden="true">
      {Array.from({length: 16}, (_, i) => {
        const item = lost[i]
        return <span key={i}>{item &&
          <span key={item.ply} className={'lost-stone ' + side + (item.ply === newest ? ' recent' : '')}>{glyph(item.piece)}</span>}
        </span>
      })}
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
