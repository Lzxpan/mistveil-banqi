import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { HEIGHT, WIDTH, glyph, isLegacy, isPiece, nextSeal, type Game, type Seat } from '../game/rules.ts'
import { turnIndex } from '../protocol.ts'
import { position, sideName } from '../game/table.ts'
import type { Threat } from './Variants.tsx'
import { playSound } from '../audio.ts'
import { JadeLayer, type Quality } from './JadeLayer.tsx'
import { travelTime } from '../game/motion.ts'
import { useBoardPress } from './useBoardPress.ts'
import './seals.css'

export type { Quality }

const files = Array.from({ length: WIDTH }, (_, i) => position(i)[0])
const ranks = Array.from({ length: HEIGHT }, (_, i) => position(i * WIDTH).slice(1))

function Corner() {
  return <svg viewBox="0 0 80 80" className="corner" fill="none" aria-hidden="true">
    <path d="M2 79V6Q2 2 7 2H79M7 48V28H17V18H28V7H48M10 10V6H22V13H13V22H6V10Z" stroke="currentColor" strokeWidth="2"/>
    <path d="M11 61V35L16 30V45ZM61 11H35L30 16H45Z" fill="currentColor"/>
    <path d="M5 67L9 62L12 67L9 72ZM67 5L62 9L67 12L72 9Z" fill="currentColor"/>
  </svg>
}
export function Jewel({ lit = false }: { lit?: boolean }) {
  return <svg viewBox="0 0 30 32" width="22" height="23" aria-hidden="true" className={'jewel' + (lit ? ' lit' : '')}>
    <path d="M15 1.5 28 16 15 30.5 2 16Z" fill={lit ? '#568b85' : '#09202b'} stroke="currentColor" strokeWidth="1.8"/>
    <path d="M15 6 24 16 15 26 6 16Z" fill={lit ? '#8cffe3' : '#536467'}/>
    <path d="M15 6 24 16H15L6 16 15 26Z" fill={lit ? '#22c6bb' : '#243a42'}/>
    <path d="M15 9 16.8 14 21 16 16.8 18 15 23 13.2 18 9 16 13.2 14Z" fill={lit ? 'white' : '#94a8a3'}/>
  </svg>
}
interface Props {
  game: Game
  seat?: Seat
  chosen?: number | null
  options?: number[]
  sources?: number[]
  onCell?: (at: number) => void
  mini?: boolean
  quality?: Quality
  motion?: boolean
  threat?: Threat
  onPreview?: () => void
  overlay?: ReactNode
  children?: ReactNode
}
const empty: number[] = []
export function Board({ game, seat, chosen, options = empty, sources = empty, onCell, mini, children, overlay, threat, onPreview, quality = 'auto', motion = true }: Props) {
  const [preview, setPreview] = useState<number | null>(null)
  const rolling = !!children
  const legacy = isLegacy(game)
  const destinations = useMemo(() => legacy ? game.seals.map((at, path) => nextSeal(path, at)) : empty, [game.seals, legacy])
  // Chat, audio and HUD timers can update without reconciling 32 squares.
  const dispatch = useRef(onCell)
  useLayoutEffect(() => { dispatch.current = onCell }, [onCell])
  const disabled = !onCell
  const turn = turnIndex(game)
  const press = useBoardPress(!disabled && !rolling, turn)
  useEffect(() => { if (threat) setPreview(null) }, [threat])
  // Replay follows the selected route through time. On the live board a move ends the preview.
  useEffect(() => {
    if (!mini) setPreview(null)
  }, [turn, rolling, mini])
  useEffect(() => {
    if (preview == null || rolling) return
    const closePreview = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !!mini !== !!document.querySelector('dialog[open]')) return
      e.preventDefault()
      setPreview(null)
    }
    window.addEventListener('keydown', closePreview, true)
    return () => window.removeEventListener('keydown', closePreview, true)
  }, [mini, preview, rolling])
  const grid = useMemo(() => {
    const passed = !mini && game.skips?.at(-1)?.ply === game.history.length
    const last = passed ? undefined : game.history.at(-1)
    const rival = !mini && !rolling && seat != null && last && last.seat !== seat
    const a = last?.action
    const from = a?.type === 'move' ? a.from : -1
    const to = a?.type === 'move' ? a.to : a?.at
    const second = a?.type === 'flip' ? a.second : undefined
    const magic = a?.type === 'move' ? a.skill : second != null ? 'double' : null
    const travel = travelTime(last, motion)
    return <div className="grid" inert={rolling}>
      {game.board.map((cell, i) => {
        const seal = !rolling && game.seals.includes(i)
        const currentSeal = legacy && preview != null && game.seals[preview] === i
        const nextSpot = preview != null && destinations[preview] === i
        const moved = i === to || i === second
        const target = options.includes(i)
        const active = i === chosen
        const mark = game.history.length > 0 && moved
        const trace = rival && (mark || i === from)
        const step = a?.type === 'flip' ? '翻開' : mark ? '終點' : '起點'
        const swapped = i === from && magic === 'swap'
        const description = isPiece(cell) ? sideName(cell) : cell === null ? '空格' : '暗子'
        const marker = threat?.from === i ? '來源' : threat?.to === i ? '奪印' : ''
        const classes = ['square', threat?.from === i && 'threat-from', threat?.to === i && 'threat-to', seal && 'sealed', currentSeal && 'route-current', nextSpot && 'route-next',
          mark && 'latest', i === from && 'origin', trace && (mark ? 'rival-target' : 'rival-origin'),
          active && 'chosen', target && 'available', sources.includes(i) && 'source', isPiece(cell) && 'open'].filter(Boolean).join(' ')
        const motion = mini ? '' : swapped ? 'moving' : !mark ? '' : a?.type === 'flip' ? 'flipping' : 'moving'
        const origin = swapped ? to! : from
        // Stationary counters never consume travel variables. Inheriting a
        // new origin on every token would invalidate the entire board.
        const style = !motion ? undefined : {
          '--travel': travel + 'ms',
          '--dx': motion === 'moving' ? origin % 8 - i % 8 : undefined,
          '--dy': motion === 'moving' ? Math.floor(origin / 8) - Math.floor(i / 8) : undefined,
        } as CSSProperties
        return <button type="button" className={classes} key={i} aria-label={position(i) + ' ' + description + (seal ? ' 靈印' : '') + (target ? ' 可選' : '') + (nextSpot ? ' 下一印，尚未生效' : '') + (marker ? ' 對手威脅' + marker : '')}
          aria-description={trace ? '對方上一手' + step : undefined}
          data-at={i} disabled={mini} aria-disabled={disabled} aria-pressed={active}
          onPointerDown={press.down} onPointerMove={press.move} onPointerCancel={press.cancel} onContextMenu={press.cancel}
          onPointerUp={e => { if (press.release(e)) dispatch.current?.(i) }}
          onClick={e => { if (press.click(e)) dispatch.current?.(i) }}
          tabIndex={!mini && i === 0 ? 0 : -1} onFocus={e => {
            // Roving focus without a separate React render of all 32 cells on every touch.
            const previous = e.currentTarget.parentElement?.querySelector<HTMLElement>('.square[tabindex="0"]')
            if (previous) previous.tabIndex = -1
            e.currentTarget.tabIndex = 0
          }}
          onKeyDown={e => {
            const delta: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: 8, ArrowUp: -8 }
            if (delta[e.key]) {
              e.preventDefault()
              if ((i % 8 === 0 && delta[e.key] === -1) || (i % 8 === 7 && delta[e.key] === 1)) return
              const next = e.currentTarget.parentElement?.children[i + delta[e.key]] as HTMLElement | undefined
              next?.focus()
            }
          }}>
          {seal && <span className="seal-frame"><i/><i/><i/><i/></span>}
          {mark && last?.captured && !mini && <span className="depart" key={'lost' + game.history.length}>
            <span className={'token face ' + last.captured.side}>{glyph(last.captured)}</span>
          </span>}
          {cell && <span className={'stone ' + motion} key={mark ? game.history.length : 'still'} style={style}>
            {isPiece(cell) ? <span className={'token face ' + cell.side}>{glyph(cell)}</span> : <span className="token back"/>}
            {active && <span className="sheen" aria-hidden="true"/>}
          </span>}
          {mark && last?.claimed != null && !mini && <span key={'fx' + game.history.length} className="claim">奪印</span>}
          {mark && !mini && (magic || last?.captured || last?.claimed != null) &&
            <span key={'pulse' + game.history.length} className={'pulse ' + (last?.claimed != null ? 'seal' : magic ?? 'take')} aria-hidden="true">
              {Array.from({length:12}, (_, n) => <i key={n} style={{transform:'rotate(' + n * 30 + 'deg)'}}/>)}
            </span>}
          {trace && <span aria-hidden="true" className={'rival-frame' + (a?.type === 'flip' ? ' flipped' : '')}/>}
          {seal && <span className="seal-sign"><Jewel lit/></span>}
          {nextSpot && <><span className="next-seal" aria-hidden="true"/><span className="future-label">尚未生效</span></>}
          {marker && <span className="threat-marker" aria-hidden="true">{marker}</span>}
          {target && <span className="target"/>}
        </button>
      })}
      {!mini && quality !== 'low' && <JadeLayer key={quality} quality={quality} game={game} chosen={chosen} motion={motion}/>}
    </div>
  }, [game, seat, legacy, rolling, preview, destinations, chosen, options, sources, threat, mini, disabled, quality, motion])
  const board = <div className={'wood with-axes' + (mini ? ' mini' : '') + (motion ? '' : ' still')} aria-label="暗棋棋盤">
    <div className="filigree"><Corner/><Corner/><Corner/><Corner/></div>
    <div className="board-files" aria-hidden="true">{files.map(f => <span key={f}>{f}</span>)}</div>
    <div className="board-ranks" aria-hidden="true">{ranks.map(r => <span key={r}>{r}</span>)}</div>
    {grid}
    {overlay}
    {children}
  </div>
  return <>
    {board}
    {!rolling && !legacy && game.seals.length > 0 && <div className="seal-routes current-seal">
      <strong><Jewel lit/>靈印 {position(game.seals[0])}</strong>
    </div>}
    {!rolling && legacy && game.variant !== 'classic' && <div className="seal-routes" role="group" aria-label="靈印移動路線">
      <span>看下一印</span>
      {game.seals.map((at, path) =>
        <button key={path} type="button" aria-pressed={preview === path}
          onClick={() => {
            onPreview?.()
            if (preview !== path) playSound('preview')
            setPreview(preview === path ? null : path)
          }}>
          {position(at)} → {position(destinations[path])}
        </button>)}
    </div>}
  </>
}
