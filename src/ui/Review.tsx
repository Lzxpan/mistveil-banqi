import { ChevronRight } from 'lucide-react'
import type { Game } from '../game/rules.ts'
import { instantFinish, repetitionPlies } from '../game/review.ts'
import { formatMove, position } from '../game/table.ts'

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
  if (!plies.length) return null
  return <section className="turning-points" aria-label="三次重複位置">
    <strong>相同盤面，相同一方行棋</strong>
    <div>{plies.map((ply,i) =>
      <button key={ply} aria-label={'第 ' + (i + 1) + ' 次出現，第 ' + ply + ' 手'}
        aria-current={current === ply ? 'step' : undefined} onClick={() => jump(ply)}>
        {ply ? '第 ' + ply + ' 手' : '開局'}
      </button>)}</div>
  </section>
}
