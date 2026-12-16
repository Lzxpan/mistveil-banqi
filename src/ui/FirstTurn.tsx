import { useLayoutEffect, useRef, useState } from 'react'
import type { Game, Seat } from '../game/rules.ts'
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

export function useFirstTurn({ id, online, seat, game, preparing, active, portrait }: Opening) {
  const pending = useRef<string | null>(null)
  const [show, setShow] = useState(false)
  const visible = active && !portrait && !game.result
  useLayoutEffect(() => {
    // Only announce a live transition from dice or rematch order selection.
    // A restored game can also have an empty move log.
    const starting = visible && !preparing && pending.current === id
    pending.current = visible && preparing ? id : null
    setShow(starting)
    if (!starting) return
    const timer = window.setTimeout(() => setShow(false), 2000)
    return () => window.clearTimeout(timer)
  }, [id, preparing, visible])

  if (!show) return null
  // The opener may already have moved while the notice is still visible.
  const self = (game.history[0]?.seat ?? game.turn) === seat
  const label = online ? (self ? '本人開局' : '對家開局') : (self ? '玩家開局' : 'PC開局')
  return <div className="first-turn" role="status" data-self={self}>{label}</div>
}
