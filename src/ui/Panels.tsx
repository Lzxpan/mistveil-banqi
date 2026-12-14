import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Copy, Link2, LoaderCircle, Swords, Users, X } from 'lucide-react'
import { glyph, PATHS, RANKS, type Game, type Result, type Seat, type Side, type Skill } from '../game/rules.ts'
import { formatMove, opposite, position, replay, skillIds, spells, useSaved, type Totals } from '../game/table.ts'
import { type useRoom } from '../useRoom.ts'
import { Board, Jewel } from './Board.tsx'
import { SearchStatus } from './Online.tsx'

type Network = ReturnType<typeof useRoom>

export function Modal({ title, children, close, wide, notice }: {
  title: string, children: ReactNode, close: () => void, wide?: boolean, notice: string,
}) {
  const el = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const current = el.current!
    current.showModal()
    return () => current.close()
  }, [])
  return <dialog ref={el} onCancel={e => { e.preventDefault(); close() }}
    onClick={e => { if (e.target === el.current) close() }}
    aria-label={title} className={wide ? 'wide' : ''}>
    <section className="panel">
      <button className="icon close" aria-label={title === '與對手聊天' ? '關閉聊天' : '關閉'} onClick={close}><X/></button>
      <h2 className="ornament">{title}</h2>
      {children}
      {notice && <div className="toast" role="status">{notice}</div>}
    </section>
  </dialog>
}

export function SpellIcon({ skill }: { skill: Skill }) {
  return <span aria-hidden="true" className={'spell-art ' + skill}/>
}

export function Rules() {
  const [tab, set] = useState(0)
  return <>
    <div className="tabs">{['奪印與棋術', '暗棋規則', '對局方式'].map((t, i) =>
      <button key={t} aria-pressed={tab === i} onClick={() => set(i)}>{t}</button>)}</div>
    <article className="guide">
      {tab === 0 ? <>
        <h3><Jewel lit/> 先奪三印，或吃光對方棋子</h3>
        <p>把明子走進發亮的青色印格，就能取得一枚靈印。吃子、移形、踏風都能奪印。直接翻開印格的棋子不計分。</p>
        <p>奪印後，該枚靈印移到下一格。雙方分別累積，誰先集滿三枚就獲勝。</p>
        <details><summary>查看兩枚靈印的移動路線</summary>
          <p>由左至右為 A–H 欄，由上至下為 1–4 列。兩枚靈印各自循環。</p>
          {PATHS.map(path => <p key={path[0]}>{path.map(position).join(' → ')}</p>)}
        </details>
        <h3>三種棋術，每人每局各一次</h3>
        <p>首翻定色後，點選棋術再選棋子。每次施術算一手，落子前再點一次棋術可以取消。</p>
        {skillIds.map(s => <div className="skill-help" key={s}><SpellIcon skill={s}/><div><b>{spells[s].title}</b>　{spells[s].info}</div></div>)}
      </> : tab === 1 ? <>
        <h3>首翻定色</h3>
        <p>先手翻到哪一色，就代表該方。雙方輪流行動，每手可以翻任一暗子、移動一枚己方明子、吃子，或施展一種棋術。</p>
        <h3>上下左右移動一格</h3>
        <p>一般棋子可走到空格，或吃掉相鄰且同級、較低階的敵方明子。由大至小排列如下。</p>
        {(['red', 'black'] as const).map(side => <div className={'ranks ' + side} key={side}>
          {RANKS.map(rank => <span key={rank}>{glyph({ rank, side })}</span>)}
        </div>)}
        <p><b>兵、卒</b> 可以吃對方的將、帥。將、帥不能吃對方的卒、兵。</p>
        <p><b>炮、砲</b> 平時走一格。吃子必須沿橫或直線，隔著恰好一枚明子或暗子，可跨空格吃掉任何階級的敵方明子。</p>
        <h3>勝負與和局</h3><p>奪得三印、吃光敵子，或令對方無棋可走即獲勝。相同局面且同方行棋出現三次，或連續 60 手未吃子也未翻棋，判為和局。</p>
      </> : <>
        <h3>電腦對戰</h3>
        <p>點「開始擲骰」後，你和電腦各擲兩顆六面骰，總點數較高的一方先手。同點再點「重新擲骰」。行棋不限時間，可在電腦名稱旁調整難度。</p>
        <p>悔棋會撤回你最近一手和電腦的回應，先手不變。棋局自動存在這個瀏覽器。</p>
        <h3>線上對戰</h3>
        <p>快速配對會尋找同版本的對手。要和指定朋友下棋，請建立好友房，分享房號或邀請連結。</p>
        <p>第一局雙方各自點「開始擲骰」，兩顆骰子總點數高的一方先手。同點時雙方都要再擲一次。起手骰可在棋譜查看。原房再戰時改由雙方選先後手，同選則抽籤。</p>
        <p>從擲骰到結算都能聊天，聊天時不會暫停倒數。再戰會清空聊天。</p>
        <p>每手限時 60 秒，逾時判負。暫時離線有 30 秒可接回，行棋倒數仍會繼續。主動離房視為認輸。對方提和時繼續落子即為婉拒。</p>
        <h3>操作提示</h3>
        <p>點己子可查看合法落點。再點同一子或按 Esc 取消。用方向鍵移動焦點，按 Enter 落子。棋譜可查看吃子、棋術與每一手的盤面。</p>
      </>}
    </article>
  </>
}

export const defaults = { sound: true, music: false, hints: true, motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches }
export function Settings({ prefs, update, stats }: {
  prefs: typeof defaults, update: (s: typeof defaults) => void, stats: { ai: Totals, online: Totals }
}) {
  const labels: Record<keyof typeof defaults, string> = { sound: '對局音效', music: '古琴配樂', hints: '標示可走位置', motion: '動態效果' }
  return <>
    {(Object.keys(labels) as (keyof typeof defaults)[]).map(k =>
      <button key={k} className="option" role="switch" aria-checked={prefs[k]} onClick={() => update({ ...prefs, [k]: !prefs[k] })}>
        {labels[k]} <span className="switch"/>
      </button>)}
    <h3>本機戰績</h3>
    {(['ai', 'online'] as const).map(k => <p key={k} className="stats"><span>{k === 'ai' ? '電腦對戰' : '線上對戰'}</span><b>{stats[k].win} 勝</b><span>{stats[k].lose} 敗</span><span>{stats[k].draw} 和</span></p>)}
  </>
}

function Captured({ game, side }: { game: Game, side: Side }) {
  const pieces = game.history.filter(m => m.captured?.side === side).map(m => m.captured!)
  return <div className="captured">{side === 'red' ? '紅方' : '黑方'}陣亡 {pieces.length}
    <span className={side}>{pieces.map(glyph).join(' ')}</span>
  </div>
}
export function HistoryPanel({ game, seat }: { game: Game, seat: Seat }) {
  const n = game.history.length
  const [ply, set] = useState(n)
  const board = replay(game, ply).game
  const current = board.history.at(-1)
  return <>
    <Board game={board} mini/>
    <div className="replay-controls">
      <button aria-label="回到開局" disabled={!ply} onClick={() => set(0)}><ChevronsLeft/></button>
      <button aria-label="上一步" disabled={!ply} onClick={() => set(ply - 1)}><ChevronLeft/></button>
      <span>第 {ply} / {n} 手</span>
      <button aria-label="下一步" disabled={ply >= n} onClick={() => set(ply + 1)}><ChevronRight/></button>
      <button aria-label="最新一步" disabled={ply >= n} onClick={() => set(n)}><ChevronsRight/></button>
    </div>
    <input type="range" aria-label="棋譜進度" min={0} max={n} value={ply} onChange={e => set(Number(e.target.value))} disabled={!n}/>
    <p className="center">{current ? (current.seat === seat ? '我方' : '對手') + ' · ' + formatMove(current) : '開局 · 尚未翻棋'}</p>
    <div className="stats"><span>我方靈印　{board.scores[seat]}</span><span>對手靈印　{board.scores[opposite(seat)]}</span></div>
    <Captured game={board} side="red"/><Captured game={board} side="black"/>
  </>
}

export function Lobby({ net, invite }: { net: Network, invite: string }) {
  const [name, setName] = useSaved('nickname', '')
  const [code, setCode] = useState(invite)
  const [copied, setCopied] = useState('')
  const { room, connecting, send, reconnecting } = net
  async function share(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(value)
    } catch { window.prompt('請複製下方內容', value) }
  }
  const url = location.origin + location.pathname + '?room=' + room?.code
  if (location.protocol === 'file:') return <div className="center">
    <h3>目前使用單機版</h3>
    <p>雙人對戰需要同一台遊戲伺服器。若朋友已經開房，請直接開啟對方提供的邀請連結。</p>
    <a className="primary" href="https://lzxpan.github.io/mistveil-banqi/">前往線上版</a>
  </div>
  if (connecting || reconnecting || room) return <div className="wait center">
    <LoaderCircle className="spinner"/>
    {reconnecting || connecting || !room ? <h3>{reconnecting ? '正在重新連線' : '正在連線'}</h3> : <SearchStatus mode={room.mode}/>}
    {room?.mode === 'private' && <>
      <p>分享房號或邀請連結，棋友加入後即可擲骰。</p>
      <button className="code" onClick={() => share(room.code)}>{room.code}{copied === room.code ? <Check/> : <Copy/>}</button>
      <button className="primary" onClick={() => share(url)}>{copied === url ? <><Check/>已複製連結</> : <><Link2/>複製邀請連結</>}</button>
      {location.hostname.endsWith('.preview.chatgpt.site') && <p className="minor">這是私人預覽，受邀者也需要有此站的存取權。</p>}
    </>}
    <button className="secondary" onClick={net.leave}>{room?.mode === 'match' ? '取消配對' : '取消等候'}</button>
  </div>
  return <div className="lobby">
    <label>你的暱稱<input value={name} maxLength={12} placeholder="棋友（選填）" autoComplete="nickname" onChange={e => setName(e.target.value)}/></label>
    <button className="primary" onClick={() => send({ type: 'match', name })}><Swords/>快速配對</button>
    <div className="divide">或邀請好友</div>
    <button className="secondary" onClick={() => send({ type: 'create', name })}><Users/>建立好友房</button>
    <form onSubmit={e => { e.preventDefault(); send({ type: 'join', name, code }) }}>
      <input aria-label="房號" placeholder="輸入 6 碼房號" maxLength={6} autoComplete="off" value={code} onChange={e => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}/>
      <button className={code.length === 6 ? 'primary' : 'secondary'} disabled={code.length !== 6} type="submit">加入房間</button>
    </form>
    <p className="center minor">第一局擲骰決定先手，每手 60 秒。<br/>配對成功即可與對手聊天。</p>
  </div>
}

export const reasons: Record<Result['reason'], string> = {
  seals: '集齊三枚靈印', blocked: '無棋可走', elimination: '棋子已全數被吃',
  repetition: '三次重複局面', quiet: '連續 60 手未吃子或翻棋', resign: '認輸',
  disconnect: '斷線逾時', agreement: '雙方同意和棋', timeout: '行棋逾時',
}
export function resultText(result: Result, seat: Seat) {
  if (result.winner == null) return reasons[result.reason]
  const active = result.reason === 'seals' ? result.winner : opposite(result.winner)
  return (active === seat ? '我方' : '對手') + reasons[result.reason]
}
