import { memo } from 'react'
import { glyph, type MoveRecord, type Side } from '../game/rules.ts'

// Only public captures belong in the tray. Rebuilding from history makes undo,
// reconnect, colour assignment and a resumed game follow exactly the same order.
export const Losses = memo(function Losses({ history, side, self }: {
  history: MoveRecord[], side: Side | null, self: boolean
}) {
  const lost = history.flatMap(({ captured }, ply) =>
    captured && captured.side === side ? [{ piece: captured, ply }] : [])
  return <div className="losses" role="group"
    aria-label={(self ? '我方' : '對手') + '被吃掉 ' + lost.length + ' 枚' + (lost.length ? '，' + lost.map(({piece}) => glyph(piece)).join('、') : '')}>
    {lost.map(({piece, ply}) => <span className={'lost-stone ' + side} key={ply} aria-hidden="true">{glyph(piece)}</span>)}
  </div>
})

export function FloatNote({ text }: { text: string }) {
  return <div className="float-note" role="status"><span>{text}</span></div>
}
