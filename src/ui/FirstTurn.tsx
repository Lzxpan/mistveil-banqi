import { useLayoutEffect, useRef, useState } from 'react'
import { HEIGHT, WIDTH, type Game, type Seat, type Action } from '../game/rules.ts'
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

// Only this overlay updates on timeout. A fast reply unmounts its predecessor,
// including both timers, without waiting for either animation to finish.
function TurnFlight({ self, move }: { self: boolean, move: Move | null }) {
  const [phase, setPhase] = useState(move ? 'arrow' : 'label')
  const arrow = !!move
  useLayoutEffect(() => {
    const timer = window.setTimeout(() => setPhase('done'), 2000)
    const path = arrow ? window.setTimeout(() => setPhase('label'), 1500) : undefined
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(path)
    }
  }, [arrow])
  if (phase === 'done') return null
  // Shift the plaque down a row so it doesn't cover the centre of a crossing.
  const middle = WIDTH * HEIGHT / 2
  const crossing = move && (move.from < middle) !== (move.to < middle)
  return <div className="turn-flight">
    {move && phase === 'arrow' && <MoveArrow {...move}/>}
    <div className="first-turn" role="status" data-self={self} data-crossing={crossing}>
      {self ? '我方回合' : '對方回合'}
    </div>
  </div>
}

export function useFirstTurn({ id, seat, game, preparing, active, portrait }: Opening) {
  const previous = useRef<{ id: string, ply: number } | null>(null)
  const [live, setLive] = useState(false)
  const visible = active && !portrait && !game.result
  // Dice / rematch selection precedes move zero. A reconnect or restored
  // snapshot seeds the baseline. Passes change the turn without moving a piece.
  const ply = preparing ? -1 : turnIndex(game)
  useLayoutEffect(() => {
    const last = previous.current
    previous.current = visible ? { id, ply } : null
    setLive(visible && ply >= 0 && last?.id === id && ply === last.ply + 1)
  }, [id, ply, visible])

  if (!live || !visible || preparing) return null
  const last = game.skips?.at(-1)?.ply === game.history.length ? undefined : game.history.at(-1)
  const move = last && last.seat !== seat && last.action.type === 'move' ? last.action : null
  return <TurnFlight key={id + '/' + ply} self={game.turn === seat} move={move}/>
}
