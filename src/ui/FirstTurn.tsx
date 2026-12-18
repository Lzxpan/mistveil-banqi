import { useLayoutEffect, useRef, useState } from 'react'
import { HEIGHT, WIDTH, type Game, type Seat, type Action } from '../game/rules.ts'
import { travelTime } from '../game/motion.ts'
import { turnIndex } from '../protocol.ts'
import './first-turn.css'

type Opening = {
  id: string
  online: boolean
  seat: Seat
  game: Game
  preparing: boolean
  active: boolean
  portrait: boolean
  motion: boolean
  onComputerShown: () => void
  onTracing?: (active: boolean) => void
}

type Move = Extract<Action, { type: 'move' }>

// A static vector trace works with both the WebGL and 2D boards.
function MoveArrow({ from, to }: Move) {
  const x = from % WIDTH, y = Math.floor(from / WIDTH)
  const dx = to % WIDTH - x, dy = Math.floor(to / WIDTH) - y
  // Leave both inscriptions clear, even on a single-square move.
  const tip = 100 * Math.hypot(dx, dy) - 26
  const angle = Math.atan2(dy, dx) * 180 / Math.PI
  return <svg className="rival-path" aria-hidden="true" viewBox={`0 0 ${100 * WIDTH} ${100 * HEIGHT}`} preserveAspectRatio="none">
    <g transform={`translate(${100 * x + 50} ${100 * y + 50}) rotate(${angle})`}>
      <path d={`M26 -4 H${tip - 18} v-9 L${tip} 0 l-18 13 v-9 H26 Z`}/>
    </g>
  </svg>
}

const labelMs = 1000
const handoffMs = 500
const fullTraceMs = 1500 // Online arrows and the final computer move have no handoff delay.

type Flight = {
  self: boolean
  move: Move | null
  computerTravel: number | null
  terminal: boolean
  onShown?: () => void
  onTracing?: (active: boolean) => void
}

// Keep the online arrow and label simultaneous. In solo play the player can
// reply while watching the trace, cancelling this entire keyed sequence.
function TurnFlight({ self, move, computerTravel, terminal, onShown, onTracing }: Flight) {
  const [phase, setPhase] = useState(computerTravel === null ? 'label' : computerTravel ? 'moving' : 'trace')
  const [onlineArrow, showOnlineArrow] = useState(!!move && computerTravel === null)
  const tracing = phase === 'moving' || phase === 'trace'
  useLayoutEffect(() => {
    if (!tracing || !onTracing) return
    onTracing(true)
    return () => onTracing(false)
  }, [tracing, onTracing])
  useLayoutEffect(() => {
    if (!onlineArrow) return
    const timer = window.setTimeout(() => showOnlineArrow(false), fullTraceMs)
    return () => window.clearTimeout(timer)
  }, [onlineArrow])
  useLayoutEffect(() => {
    if (phase === 'done') {
      // React has removed the plaque. Prefer the next frame, but WebKit
      // can stop sending frames for seconds on a visible, static board.
      if (!onShown) return
      const cancel = () => {
        cancelAnimationFrame(frame)
        window.clearTimeout(fallback)
      }
      const release = () => { cancel(); onShown() }
      const frame = requestAnimationFrame(release)
      const fallback = window.setTimeout(release, 80)
      return cancel
    }
    // Measure the pause from when the trace is mounted, so a late frame
    // during the preceding animation cannot eat into the reading time.
    const timer = phase === 'moving'
      ? window.setTimeout(() => setPhase('trace'), computerTravel ?? 0)
      : phase === 'trace'
        ? window.setTimeout(() => setPhase(terminal ? 'done' : 'label'), terminal ? fullTraceMs : handoffMs)
        : window.setTimeout(() => setPhase('done'), labelMs)
    return () => window.clearTimeout(timer)
  }, [phase, computerTravel, terminal, onShown])
  if (phase === 'done' && !onlineArrow) return null
  // Shift the plaque down a row so it doesn't cover the centre of a crossing.
  const middle = WIDTH * HEIGHT / 2
  const crossing = computerTravel === null && move && (move.from < middle) !== (move.to < middle)
  return <div className="turn-flight" data-tracing={tracing}>
    {move && (onlineArrow || phase === 'trace') && <MoveArrow {...move}/>}
    {phase === 'label' && <div className="first-turn" role="status"
      style={{ animationDuration: `${labelMs}ms` }} data-self={self} data-crossing={crossing}>
      {self ? '我方回合' : '對方回合'}
    </div>}
  </div>
}

export function useFirstTurn({ id, seat, game, preparing, active, portrait, online, motion, onComputerShown, onTracing }: Opening) {
  const previous = useRef<{ id: string, ply: number } | null>(null)
  const [live, setLive] = useState(false)
  const visible = active && !portrait
  // Dice / rematch selection precedes move zero. A reconnect or restored
  // snapshot seeds the baseline. Passes change the turn without moving a piece.
  const ply = preparing ? -1 : turnIndex(game)
  useLayoutEffect(() => {
    const last = previous.current
    previous.current = visible ? { id, ply } : null
    setLive(visible && ply >= 0 && last?.id === id && ply === last.ply + 1)
  }, [id, ply, visible])

  if (!visible || preparing) return null
  // An interrupted or restored computer turn still needs a full *visible*
  // cue before the pending move. Never replay a previously completed move.
  const computer = !online && game.turn !== seat && !game.result
  if (!live && !computer) return null
  const last = game.skips?.at(-1)?.ply === game.history.length ? undefined : game.history.at(-1)
  const reply = last?.seat !== seat ? last : undefined
  if (game.result && (online || !reply || ['resign', 'agreement'].includes(game.result.reason))) return null
  return <TurnFlight key={id + '/' + ply} self={game.turn === seat}
    move={reply?.action.type === 'move' ? reply.action : null} terminal={!!game.result}
    computerTravel={!online && reply ? travelTime(reply, motion) : null}
    onShown={computer ? onComputerShown : undefined} onTracing={onTracing}/>
}
