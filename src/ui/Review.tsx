import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Game, Seat } from '../game/rules.ts'
import { instantFinish, repetitionPlies, resultText } from '../game/review.ts'
import { formatMove, opposite, position } from '../game/table.ts'

export function ResultSummary({ game, seat, jump, children }: {
  game: Game, seat: Seat, jump: (ply: number) => void, children: ReactNode
}) {
  if (!game.result) return null
  const rival = opposite(seat)
  const captures = (s: Seat) => game.history.filter(m => m.captured && m.seat === s).length
  const n = game.history.length
  return <>
    <div className="end-summary">
      <p className="end-reason">{resultText(game.result, seat, game)}</p>
      <div className="end-count">
        {game.variant !== 'classic' && <strong>我方靈印 <b>{game.scores[seat]} 比 {game.scores[rival]}</b> 對手靈印</strong>}
        <div><span>我方吃子 {captures(seat)} 枚</span><span>對手吃子 {captures(rival)} 枚</span><span>共 {n} 手</span></div>
      </div>
    </div>
    <div className="result-details">
      <TurningPoints game={game} jump={jump}/>
      {children}
    </div>
  </>
}

export function TurningPoints({ game, jump, current }: {
  game: Game, jump: (ply: number) => void, current?: number
}) {
  const n = game.history.length
  const finish = instantFinish(game)
  if (finish) return <section className="turning-points" aria-label="換印後直接決勝">
    <strong>換印後直接決勝</strong>
    <button aria-current={current === n - 1 ? 'step' : undefined} onClick={() => jump(n - 1)}>
      <span>第 {n - 1} 手</span><span>{formatMove(finish.prior)}<br/>新印落在 {position(finish.last.claimed!)}</span><ChevronRight/>
    </button>
    <button aria-current={current === n ? 'step' : undefined} onClick={() => jump(n)}>
      <span>第 {n} 手</span><span>{formatMove(finish.last)}</span><ChevronRight/>
    </button>
  </section>
  const plies = repetitionPlies(game)
  if (!plies.length) {
    const last = game.history.at(-1)
    if (!last || current != null) return null
    return <button className="final-move" onClick={() => jump(n)}>
      <span>第 {n} 手</span>{formatMove(last)}<ChevronRight/>
    </button>
  }
  return <section className="turning-points" aria-label="三次重複位置">
    <strong>相同盤面，相同一方行棋</strong>
    <div>{plies.map((ply,i) =>
      <button key={ply} aria-label={'第 ' + (i + 1) + ' 次出現，第 ' + ply + ' 手'}
        aria-current={current === ply ? 'step' : undefined} onClick={() => jump(ply)}>
        {ply ? '第 ' + ply + ' 手' : '開局'}
      </button>)}</div>
  </section>
}
