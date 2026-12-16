import { useEffect, useReducer, useRef, useState, type CSSProperties } from 'react'
import { Dices, RotateCcw, Swords } from 'lucide-react'
import { playSound } from '../audio.ts'
import { diceLeader, endOfRoll, total } from '../game/dice.ts'
import type { Seat } from '../game/rules.ts'
import { opposite } from '../game/table.ts'
import type { DiceRoll, DiceState } from '../protocol.ts'
import './dice.css'

const pips = [[5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]]
// Opposite faces add up to seven. These are the inverse rotations of each face.
const angles = [[0, 0], [-90, 0], [0, -90], [0, 90], [90, 0], [0, 180]]
const spinTime = 1200

function Die({ value, age }: { value: number, age: number }) {
  // A chat message or a second player's roll must not reset the CSS timeline.
  const [elapsed] = useState(age)
  const [x, y] = angles[value - 1]
  return <div className="die" style={{ '--rx': x + 'deg', '--ry': y + 'deg', '--elapsed': -elapsed + 'ms' } as CSSProperties}>
    <div className="die-hop">
      <div className="die-cube">
        {pips.map((face, i) => <div key={i} className={'die-face f' + (i + 1) + (i + 1 === value ? ' upper' : '')}>
          {face.map(n => <i key={n} style={{ gridArea: Math.ceil(n / 3) + ' / ' + ((n - 1) % 3 + 1) }}/>)}
        </div>)}
      </div>
    </div>
  </div>
}

function equation(roll: DiceRoll) {
  return roll.faces.join(' ＋ ') + ' ＝ ' + total(roll)
}

export function DiceSummary({ dice, seat }: { dice: DiceState | null, seat: Seat }) {
  if (!dice) return null
  const mine = dice.rolls[seat], theirs = dice.rolls[opposite(seat)]
  if (!mine || !theirs) return null
  return <div className="dice-summary">
    <b><Dices/>{diceLeader(dice) === seat ? '我方先手' : '對手先手'}</b>
    <span>我方　{equation(mine)}</span><span>對手　{equation(theirs)}</span>
  </div>
}

type Props = {
  opponentName: string, dice: DiceState, seat: Seat, online: boolean, motion: boolean, blocked: boolean, disabled: boolean, offset: number,
  roll: (attempt: number) => void,
}

export function DiceStage({ opponentName, dice, seat, online, motion, blocked, disabled, offset, roll }: Props) {
  const rival = opposite(seat)
  const mine = dice.rolls[seat], theirs = dice.rolls[rival]
  const [skipThrough, skip] = useState(-1)
  const [, tick] = useReducer(n => n + 1, 0)
  const now = Date.now() + offset
  const lastAt = Math.max(mine?.at ?? 0, theirs?.at ?? 0)
  const doneAt = endOfRoll(dice)
  const delay = online ? 0 : 180
  const meAt = mine?.at
  const otherAt = theirs && theirs.at + delay
  const rolling = (at: number | null | undefined) =>
    at != null && motion && !document.hidden && skipThrough < at && now < at + spinTime
  const spinning = rolling(meAt) || rolling(otherAt)
  const revealed = !!mine && !!theirs && !spinning
  const winner = diceLeader(dice)
  const tie = revealed && winner === null
  const canRetry = tie && now >= doneAt
  const canRoll = !mine || canRetry
  const reroll = canRetry || dice.attempt > 1
  const sounded = useRef(0)

  // Only repaint at a reveal or retry boundary. The match clock and turn are
  // owned by the game, even when the tab is hidden or motion is turned off.
  useEffect(() => {
    const current = Date.now() + offset
    const boundaries = [meAt != null && meAt + spinTime, otherAt != null && otherAt + spinTime, doneAt]
    const next = Math.min(...boundaries.filter((n): n is number => typeof n === 'number' && n > now))
    if (Number.isFinite(next)) {
      const handle = window.setTimeout(tick, next - current + 10)
      return () => window.clearTimeout(handle)
    }
  })
  useEffect(() => {
    if (lastAt <= sounded.current) return
    const justRolled = Date.now() + offset - lastAt < 240
    if (justRolled && lastAt - sounded.current > 260) playSound(motion ? 'dice' : 'select')
    sounded.current = lastAt
  }, [lastAt, offset, motion])
  useEffect(() => {
    if (!spinning) return
    const finish = () => skip(lastAt + delay)
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) finish() }
    const hide = () => { if (document.hidden) finish() }
    document.addEventListener('keydown', key)
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [spinning, lastAt, delay])

  function side(s: Seat) {
    const self = s === seat
    const r = dice.rolls[s]
    const at = self ? meAt : otherAt
    const active = rolling(at)
    const shown = r && !active
    const label = self ? '我方' : online ? '對手' : opponentName
    const state = !r ? 'ready' : active ? 'rolling' : 'settled'
    return <div className={'dice-side ' + (self ? 'ivory ' : 'jade ') + state + (revealed && winner === s ? ' leads' : '')}
      data-seat={s} data-total={shown ? total(r) : undefined}>
      <strong>{label}</strong>
      <div className="dice-tray" aria-hidden="true" key={r?.at ?? 'waiting'}>
        {(r?.faces ?? [1, 5]).map((n, i) => <Die key={i} value={n} age={at ? now - at : 0}/>)}
      </div>
      <div className="dice-count" aria-live="polite" aria-atomic="true">
        {shown ? <>{r.faces[0]} ＋ {r.faces[1]} ＝ <b>{total(r)}</b></> : active ? '擲骰中…' : '尚未擲骰'}
      </div>
    </div>
  }

  return <section className="dice-stage" aria-label="擲骰決定先手">
    <div className="dice-duel">
      {side(rival)}<div className="dice-divider" aria-hidden="true"><Swords/></div>{side(seat)}
    </div>
    <div className="dice-action">
      {blocked ? <p role="status">等待重新連線…</p> :
        canRoll ? <button className="primary" disabled={disabled} onClick={() => roll(dice.attempt + Number(canRetry))}>
          {reroll ? <><RotateCcw/>重新擲骰</> : <><Dices/>開始擲骰</>}</button> :
        spinning ? <button className="secondary" onClick={() => skip(lastAt + delay)}>略過動畫</button> :
        <p role="status">{!theirs ? '等待對手擲骰…' : tie ? '同點，雙方重擲' : winner === seat ? '你先手' : online ? '對手先手' : opponentName + '先手'}</p>}
    </div>
    {canRetry && <span className="dice-tie">同點</span>}
  </section>
}
