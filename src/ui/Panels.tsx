import { resultText, resultTitle } from '../game/review.ts'
import { TurningPoints } from './Review.tsx'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Copy, Link2, LoaderCircle, Swords, Users, Volume2, X } from 'lucide-react'
import { glyph, isLegacy, PATHS, RANKS, winScore, type Game, type Seat, type Side, type Skill, type Variant } from '../game/rules.ts'
import { formatMove, openingSeat, opposite, position, replay, skillIds, spells, levelIds, levels, useSaved } from '../game/table.ts'
import type { Stats } from '../game/storage.ts'
import { PROTOCOL, RECONNECT_MS, TURN_MS, type DiceState } from '../protocol.ts'
import { version } from '../../package.json'
import { DiceSummary } from './Dice.tsx'
import { type useRoom } from '../useRoom.ts'
import type { Frequency } from '../game/conversation.ts'
import { canSpeak, voiceUrl } from './Master.tsx'
import { people, type Character } from '../appearance.ts'
import type { Quality } from './JadeLayer.tsx'
import { Board, Jewel } from './Board.tsx'
import { playVoice, setVoiceVolume, stopVoice, tracks, type Track } from '../audio.ts'
import { VariantPicker, variants } from './Variants.tsx'
import { SearchStatus } from './Online.tsx'
import { canFullscreen, handheld, isStandalone, usePortrait } from './screen.ts'

type Network = ReturnType<typeof useRoom>

function useCopy() {
  const [copied, setCopied] = useState('')
  async function share(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(value)
    } catch {
      setCopied('')
      window.prompt('請複製下方內容', value)
    }
  }
  return { copied, share }
}

export function Modal({ title, children, close, wide, notice, outcome, mode, backToResult }: {
  title: string, children: ReactNode, close?: () => void, wide?: boolean, notice: string,
  outcome?: 'win' | 'loss' | 'draw', mode?: string, backToResult?: boolean,
}) {
  const el = useRef<HTMLDialogElement>(null)
  const portrait = usePortrait()
  useEffect(() => {
    // Keep drafts and local panel state mounted. New dialogs must not enter
    // the top layer over the portrait guide, even on reconnect or timeout.
    if (portrait) return
    const current = el.current!
    const viewport = window.visualViewport
    // A software keyboard can pan and shrink the visual viewport without
    // resizing the layout viewport. Keep the same dialog and focused field.
    function syncViewport() {
      if (!viewport || viewport.scale > 1.01) return // Allow pinch zoom without chasing the viewport.
      current.style.setProperty('--view-height', viewport.height + 'px')
      current.style.setProperty('--view-top', viewport.offsetTop + 'px')
      const field = document.activeElement
      if (field instanceof HTMLInputElement && field.closest('.lobby, .profile') && current.contains(field)) {
        const rect = field.getBoundingClientRect()
        const box = current.getBoundingClientRect()
        if (rect.bottom > box.bottom - 10) current.scrollTop += rect.bottom - box.bottom + 10
        else if (rect.top < box.top + 56) current.scrollTop -= box.top + 56 - rect.top
      }
    }
    syncViewport()
    current.showModal()
    // Keep the result over the board even when the loss tray is tall.
    const board = outcome && current.closest('.app')?.querySelector('.match .wood')
    const position = () => {
      if (!board) return
      const box = board.getBoundingClientRect()
      current.style.setProperty('--result-top', box.top + (box.height - current.offsetHeight) / 2 + 'px')
    }
    const resize = board && new ResizeObserver(position)
    if (board && resize) {
      resize.observe(board)
      resize.observe(current)
      position()
      current.querySelector('h2')?.focus({ preventScroll: true })
    }
    viewport?.addEventListener('resize', syncViewport)
    viewport?.addEventListener('scroll', syncViewport)
    return () => {
      viewport?.removeEventListener('resize', syncViewport)
      viewport?.removeEventListener('scroll', syncViewport)
      if (resize) resize.disconnect()
      current.close()
    }
  }, [portrait, outcome])
  useEffect(() => { el.current!.scrollTop = 0 }, [title])
  return <dialog ref={el} onCancel={e => { e.preventDefault(); close?.() }}
    onClick={e => { if (e.target === el.current) close?.() }}
    aria-label={title} className={wide ? 'wide' : ''} data-outcome={outcome}>
    <section className="panel">
      <div className="panel-heading">
        {backToResult ? <button className="return-result" onClick={close}><ChevronLeft/>返回結果</button> :
          close && <button className="icon close" aria-label={title === '與對手聊天' ? '關閉聊天' : '關閉'} onClick={close}><X/></button>}
        {mode && <span className="result-mode">{mode}</span>}
        <h2 className="ornament" tabIndex={outcome ? -1 : undefined}>{title}</h2>
      </div>
      {children}
      {notice && <div className="toast" role="status">{notice}</div>}
    </section>
  </dialog>
}

export function SpellIcon({ skill }: { skill: Skill }) {
  return <span aria-hidden="true" className={'spell-art ' + skill}/>
}

export function Rules({ variant, online, legacy }: { variant: Variant, online: boolean, legacy: boolean }) {
  const [tab, set] = useState(variant === 'classic' ? 1 : 0)
  const target = legacy ? '三印' : '五印'
  return <>
    <div className="tabs">{['奪印與棋術', '暗棋規則', '對局方式'].map((t, i) =>
      <button key={t} aria-pressed={tab === i} onClick={() => set(i)}>{t}</button>)}</div>
    <article className="guide">
      {tab === 0 ? <>
        <h3><Jewel lit/> 先奪{target}，或吃光對方棋子</h3>
        <p>把己方明子從別格走進發亮的印格，就能取得一枚靈印。吃子、移形、踏風都能奪印。直接翻開印格的棋子不計分。</p>
        {legacy ? <>
          <p>這局沿用舊版三印規則。點盤邊的路線可查看印格。例如 B2 → E3 表示奪下 B2 後，這枚印會移到虛線框出的 E3。再點一次或按 Esc 收起預覽。</p>
          <details><summary>查看兩枚靈印的移動路線</summary>
            <p>由左至右為 A–H 欄，由上至下為 1–4 列。兩枚靈印各自循環。</p>
            {PATHS.map(path => <p key={path[0]}>{path.map(position).join(' → ')}</p>)}
          </details>
        </> : <>
          <p><b>每次只亮一格。</b>開局隨機亮起第一格，奪印後才抽出下一格。盤邊顯示目前的位置，欄位由左至右是 A–H，列數由上至下是 1–4。</p>
          <p>新印會避開剛奪印的位置，從暗子和空格中等機率抽出。沒有暗子和空格時才會落在明子腳下，原本佔住該格的棋子不會自動得分。</p>
        </>}
        <h3>三種棋術，每人每局各一次</h3>
        <p>首翻定色後，點棋術再選棋子。移形與踏風也能先選己方明子。落子前再點一次棋術可取消，完成施術才算一手。</p>
        {skillIds.map(s => <div className="skill-help" key={s}><SpellIcon skill={s}/><div><b>{spells[s].title}</b>　{spells[s].info}</div></div>)}
        <p>雙照能探明印格，但翻棋不奪印。移形奪印後，留心敵方明子可能用踏風斜吃。點對手名牌下的棋術可查看說明。對手已有{legacy ? '兩' : '四'}印時，展開警示可查看依目前公開盤面能直接奪印的走法。</p>
      </> : tab === 1 ? <>
        <h3>經典暗棋</h3>
        <p>經典局只靠翻棋、移動和吃子取勝，沒有靈印與棋術。下列走吃規則適用於兩種玩法。</p>
        <h3>首翻定色</h3>
        <p>先手翻到哪一色，就代表該方。雙方輪流行動，每手可以翻任一暗子、移動一枚己方明子或吃子。奪印局還能施展棋術。</p>
        <h3>上下左右移動一格</h3>
        <p>一般棋子可走到空格，或吃掉相鄰且同級、較低階的敵方明子。由大至小排列如下。</p>
        {(['red', 'black'] as const).map(side => <div className={'ranks ' + side} key={side}>
          {RANKS.map(rank => <span key={rank}>{glyph({ rank, side })}</span>)}
        </div>)}
        <p><b>兵、卒</b> 可以吃對方的將、帥。將、帥不能吃對方的卒、兵。</p>
        <p><b>炮、砲</b> 平時走一格。吃子必須沿橫或直線，隔著恰好一枚明子或暗子，可跨空格吃掉任何階級的敵方明子。</p>
        <h3>勝負與和局</h3><p>吃光敵子或令對方無棋可走即獲勝。奪印局也可先集滿{target}獲勝。相同局面且同方行棋出現三次，或連續 60 手未吃子也未翻棋，判為和局。</p>
      </> : <>
        {!online && <>
          <h3>電腦對戰</h3>
          <p>點「開始擲骰」後，你和電腦各擲兩顆六面骰，總點數較高的一方先手。同點再點「重新擲骰」。行棋不限時間。第一次擲骰即鎖定難度，此後調整將於下一局生效。</p>
          <p>落子後即確定，可隨時回看棋譜。棋局自動存在這個瀏覽器。若其他分頁已更新進度，可載入最新對局或保留本頁練習。練習局可隨時調整難度，不計戰績。</p>
          <p>輪到你時可從「更多 → 提和」提議和棋。雙方僵持時電腦也可能主動提和，選「繼續對局」即可婉拒。提和不算一手，每次婉拒後需再走 12 手才能再提。</p>
          <p>電腦確定無法避開敗局時會主動認輸，算你獲勝。若還有和棋的機會，就會繼續下。</p>
          <p>「上一局」保留最近一次結束的正式電腦對戰，包含認輸。中途重開、練習及線上對戰都不會取代它。</p>
        </>}
        <h3>線上對戰</h3>
        <p>快速配對只會找相同玩法的對手。每分鐘詢問一次，未回覆仍保留排隊。全站人數含封面和單機玩家，依匿名瀏覽器識別碼統計。好友房由房主選擇玩法。要和指定朋友下棋，請建立好友房，分享房號或邀請連結。</p>
        <p>第一局雙方各自點「開始擲骰」，兩顆骰子總點數高的一方先手。同點時雙方都要再擲一次。起手骰可在棋譜查看。原房再戰時改由雙方選先後手，同選則抽籤。</p>
        <p>從擲骰到結算都能聊天，聊天時不會暫停倒數。再戰會清空聊天。</p>
        <p>真人對戰每手 {TURN_MS / 1000} 秒，前兩次逾時讓過一手，自己連續 3 次逾時判負。雙方分開計算，自己成功落子才歸零。讓手不計入棋步。</p>
        <p>離線 {RECONNECT_MS / 1000} 秒未重連判負，期間行棋照常計時，先達判負條件者生效。主動離房視為認輸。對方提和時繼續落子即為婉拒。</p>
        <h3>操作提示</h3>
        <p>點己子可查看合法落點。再點同一子或按 Esc 取消。用方向鍵移動焦點，按 Enter 落子。棋譜可查看吃子、棋術與每一手的盤面。</p>
      </>}
    </article>
  </>
}

export const defaults = {
  sound: true, music: true, hints: true, autoFullscreen: true, motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  quality: 'auto' as Quality, dialogue: true, frequency: 'normal' as Frequency, voice: true, voiceConfigured: true, voiceLevel: 70,
  track: 'bamboo' as Track, sfxLevel: 80, musicLevel: 50,
}
export function Settings({ editProfile, prefs, update, stats, dualStats, classicStats, variant, online, legacy, opponentId }: {
  editProfile: () => void
  prefs: typeof defaults, update: (s: typeof defaults) => void, stats: Stats, classicStats: Stats, variant: Variant, online: boolean,
  dualStats: Stats, legacy: boolean, opponentId: Character,
}) {
  const [group, setGroup] = useState(variant)
  const [oldRules, setOldRules] = useState(legacy)
  const { copied, share } = useCopy()
  const device = handheld()
  const rules = variant === 'classic' ? 'classic' : legacy ? 'dual3' : 'single5'
  const release = '霧隱暗棋 ' + version + ' · ' + variants[variant]
  const revisions = '規則版 ' + rules + ' · 連線協議 v' + PROTOCOL
  const details = release + ' · ' + revisions
  const record = group === 'classic' ? classicStats : oldRules ? dualStats : stats
  const opponentName = people[opponentId][0]
  const speaking = canSpeak(prefs)
  const previewLevel = !online && speaking ? prefs.voiceLevel / 100 : 0
  useEffect(() => setVoiceVolume(previewLevel), [previewLevel])
  useEffect(() => stopVoice, [])
  const labels = { sound: '對局音效', music: '背景配樂', hints: '標示可走位置', motion: '動態效果', autoFullscreen: device + '自動全螢幕' }
  const toggle = (key: keyof typeof labels) =>
    <button className="option" role="switch" aria-checked={prefs[key]} onClick={() => update({ ...prefs, [key]: !prefs[key] })}>
      {labels[key]} <span className="switch"/>
    </button>
  const volume = (key: 'sfxLevel' | 'musicLevel' | 'voiceLevel', title: string) =>
    <label className="volume">{title}
      <input type="range" aria-label={title} min="0" max="100" value={prefs[key]}
        onChange={e => update({ ...prefs, [key]: Number(e.target.value) })}/>
      <span>{prefs[key]}%</span>
    </label>
  return <div className="settings">
    <div className="version-info">
      <div><b>{release}</b><br/>{revisions}</div>
      <button aria-label="複製版本資訊" onClick={() => share(details)}>
        {copied === details ? <><Check/>已複製</> : <><Copy/>複製</>}
      </button>
    </div>
    <div>
      <button className="option" aria-label="棋手身分" onClick={editProfile}>棋手身分 <span>暱稱與頭像 ›</span></button>
      {toggle('sound')}
      {volume('sfxLevel', '音效音量')}
      {toggle('music')}
      <label className="track">配樂曲目
        <select aria-label="配樂曲目" value={prefs.track} onChange={e => update({ ...prefs, track: e.target.value as Track, music: true })}>
          {Object.entries(tracks).map(([key, title]) => <option key={key} value={key}>{title}</option>)}
        </select>
      </label>
      {volume('musicLevel', '配樂音量')}
      <p className="ensemble">古琴、古箏、琵琶、揚琴、洞簫、笛子、二胡、笙、堂鼓與木魚合奏</p>
      {toggle('hints')}
      {toggle('motion')}
      {device && !isStandalone() && (canFullscreen() ?
        toggle('autoFullscreen') :
        <p className="ensemble">瀏覽器不支援全螢幕。使用 iPhone 時，可在 Safari 點「分享」→「加入主畫面」，以網頁 App 開啟。</p>)}
      <label>棋子畫質
        <select aria-label="棋子畫質" value={prefs.quality} onChange={e => update({ ...prefs, quality: e.target.value as Quality })}>
          <option value="auto">自動</option><option value="high">高畫質 3D</option>
          <option value="standard">標準 3D</option><option value="low">省電</option>
        </select>
      </label>
      <p className="ensemble">裝置無法顯示 3D 時，自動使用省電棋子。</p>
    </div>
    <div>
      {!online && <>
        <div className="voice-setting">
          <button className="option" role="switch" aria-checked={speaking} onClick={() => update({
            ...prefs, dialogue: !speaking, voice: !speaking, voiceConfigured: true,
            voiceLevel: prefs.voiceLevel || defaults.voiceLevel,
          })}>電腦發言 <span className="switch"/></button>
          <button className="voice-sample" aria-label={'試聽' + opponentName} disabled={!previewLevel}
            onClick={() => playVoice(voiceUrl({ cue: 'open', index: 0, speaker: opponentId }), previewLevel)}><Volume2/>試聽</button>
        </div>
        {volume('voiceLevel', '語音音量')}
        <label>主動發言
          <select aria-label="主動發言" disabled={!speaking} value={prefs.frequency} onChange={e => update({ ...prefs, frequency: e.target.value as Frequency })}>
            <option value="quiet">安靜</option><option value="normal">一般</option><option value="chatty">健談</option>
          </select>
        </label>
        <p className="ensemble">{speaking ? '點' + opponentName + '的頭像或名字就能接話。' : '已關閉電腦語音、對話浮窗、回話入口與結算台詞。'}</p>
      </>}
      <h3>本機戰績</h3>
      <VariantPicker value={group} change={setGroup} label="戰績玩法"/>
      {group === 'seals' && <div className="seal-stats" role="group" aria-label="奪印戰績">
        <button aria-pressed={!oldRules} onClick={() => setOldRules(false)}>五印制</button>
        <button aria-pressed={oldRules} onClick={() => setOldRules(true)}>舊版三印</button>
      </div>}
      {([...levelIds, 'legacy', 'online'] as const).map(k => {
        if ((online && k !== 'online') || (k === 'legacy' && (group === 'classic' || !oldRules))) return null
        const { win, lose, draw } = record[k]
        const total = win + lose + draw
        const label = k === 'online' ? '線上對戰' : k === 'legacy' ? '未分級' : levels[k]
        return <p key={k} className="stats" data-category={k}>
          <span>{label}</span><b>{win} 勝</b><span>{lose} 敗</span><span>{draw} 和</span>
          <span>{total ? Math.round(win / total * 100) + '%' : '—'}</span>
        </p>
      })}
      <p className="minor">勝率以勝局除以總局數，包含和局。{!online && '練習局不列入。'}{!online && group === 'seals' && oldRules && '早期未記錄難度的對局列為未分級。'}</p>
    </div>
  </div>
}

function Captured({ game, side }: { game: Game, side: Side }) {
  const pieces = game.history.filter(m => m.captured?.side === side).map(m => m.captured!)
  return <div className="captured">{side === 'red' ? '紅方' : '黑方'}陣亡 {pieces.length}
    <span className={side}>{pieces.map(glyph).join(' ')}</span>
  </div>
}
export function HistoryPanel({ game, seat, dice, label, start }: {
  start?: number
  game: Game, seat: Seat, dice: DiceState | null, label: string,
}) {
  const classic = game.variant === 'classic'
  const n = game.history.length
  const finalMove = game.result && ['seals', 'elimination', 'blocked'].includes(game.result.reason)
  const [ply, set] = useState(start ?? n)
  let board: Game
  try { board = replay(game, ply).game }
  catch { return <p role="alert">棋譜資料不完整，無法還原這一手。</p> }
  const current = board.history.at(-1)
  const passes = board.skips?.filter(s => s.ply === ply)
  return <>
    <div className="replay-title">
      <span>{variants[game.variant ?? 'seals']}{isLegacy(game) && '（舊版三印）'} · {label}</span>
      {game.result && <>
        <b>{resultTitle(game.result, seat)} · {resultText(game.result, seat, game)}</b>
        {!classic && <span className="final-score">終局印分　我方 {game.scores[seat]} 比 {game.scores[opposite(seat)]} 對手</span>}
      </>}
    </div>
    {dice ? <DiceSummary dice={dice} seat={seat}/> :
      <p className="center">{openingSeat(game) === seat ? '我方先手' : '對手先手'}</p>}
    <div className="replay-board"><Board game={board} mini/></div>
    <div className="replay-controls">
      <button aria-label="回到開局" disabled={!ply} onClick={() => set(0)}><ChevronsLeft/></button>
      <button aria-label="上一步" disabled={!ply} onClick={() => set(ply - 1)}><ChevronLeft/></button>
      <span>第 {ply} / {n} 手</span>
      <button aria-label="下一步" disabled={ply >= n} onClick={() => set(ply + 1)}><ChevronRight/></button>
      <button aria-label="最新一步" disabled={ply >= n} onClick={() => set(n)}><ChevronsRight/></button>
    </div>
    <input type="range" aria-label="棋譜進度" min={0} max={n} value={ply} onChange={e => set(Number(e.target.value))} disabled={!n}/>
    {game.result && n > 0 && <button className="jump" onClick={() => set(n)}>{finalMove ? '跳到決勝手' : '跳到最後一手'}</button>}
    {game.result && <TurningPoints game={game} jump={set} current={ply}/>}
    <p className="center">{current ? (current.seat === seat ? '我方' : '對手') + ' · ' + formatMove(current) : '開局 · 尚未翻棋'}</p>
    {passes && passes.length > 0 && <p className="center replay-passes" aria-live="polite">
      {ply ? '第 ' + ply + ' 手後' : '首翻前'} · {passes.map(s => (s.seat === seat ? '我方' : '對手') + '逾時讓手').join(' → ')}
    </p>}
    {!classic && ([seat, opposite(seat)]).map(s => <div key={s} className="replay-skills">
      <b>{s === seat ? '我方' : '對手'}靈印　{board.scores[s]} / {winScore(board)}</b>
      <span>已用　{board.used[s].map(spell => spells[spell].title).join('、') || '無'}</span>
    </div>)}
    <Captured game={board} side="red"/><Captured game={board} side="black"/>
  </>
}

import { inviteUrl } from '../account'
export function Lobby({ net, invite, initial, resume, playSolo, name, setName }: {
  net: Network, invite: string, initial: Variant, resume: boolean, playSolo?: (variant: Variant) => void,
  name: string, setName: (name: string) => void,
}) {
  const [preferred, setVariant] = useSaved<Variant | null>('online-variant', null)
  const variant = preferred === 'classic' || preferred === 'seals' ? preferred : initial
  const [code, setCode] = useState(invite)
  const { copied, share } = useCopy()
  const { room, connecting, send, reconnecting } = net
  // Playing as a guest follows the host without replacing our own default.
  function start(type: 'match' | 'create') {
    setVariant(variant)
    send({ type, name, variant })
  }
  const url = inviteUrl() + '?room=' + room?.code
  if (location.protocol === 'file:') return <div className="center">
    <h3>目前使用單機版</h3>
    <p>雙人對戰需要同一台遊戲伺服器。若朋友已經開房，請直接開啟對方提供的邀請連結。</p>
    <a className="primary" href="https://lzxpan.github.io/mistveil-banqi/">前往線上版</a>
  </div>
  const searching = room?.mode === 'match' && room.round === 0 && !connecting && !reconnecting
  if (connecting || reconnecting || room) return <div className={'wait center' + (searching ? ' searching' : '')}>
    <LoaderCircle className="spinner"/>
    {room && <p className="room-variant">{variants[room.variant]}</p>}
    {reconnecting || connecting || !room ? <h3>{reconnecting ? '正在重新連線' : '正在連線'}</h3> :
      <SearchStatus key={room.code} room={room} clockOffset={net.clockOffset}/>}
    {searching && <>
      <div className="switch-match">
        <button className="secondary" onClick={() => {
          net.leave()
          send({ type: 'create', name, variant: room.variant })
        }}><Users/>改邀好友</button>
        <button className="secondary" disabled={!playSolo} onClick={() => {
          net.leave()
          playSolo?.(room.variant)
        }}><Swords/>先和電腦下</button>
      </div>
      <p className="minor">切換後會停止配對。{resume && '電腦對戰將接續未完的' + variants[initial] + '。'}</p>
    </>}
    {room?.mode === 'private' && <>
      <p>分享房號或邀請連結，棋友加入後即可擲骰。</p>
      <button className="code" onClick={() => share(room.code)}>{room.code}{copied === room.code ? <Check/> : <Copy/>}</button>
      <button className="primary" onClick={() => share(url)}>{copied === url ? <><Check/>已複製連結</> : <><Link2/>複製邀請連結</>}</button>
      {location.hostname.endsWith('.preview.chatgpt.site') && <p className="minor">這是私人預覽，受邀者也需要有此站的存取權。</p>}
    </>}
    <button className="secondary" onClick={net.leave}>{room?.mode === 'match' ? '取消配對' : '取消等候'}</button>
  </div>
  return <div className="lobby">
    <VariantPicker value={variant} change={setVariant}/>
    <label>你的暱稱<input value={name} maxLength={12} placeholder="棋友（選填）" autoComplete="nickname" onChange={e => setName(e.target.value)}/></label>
    <button className="primary" onClick={() => start('match')}><Swords/>快速配對</button>
    <div className="divide">或邀請好友</div>
    <button className="secondary" onClick={() => start('create')}><Users/>建立好友房</button>
    <form onSubmit={e => { e.preventDefault(); send({ type: 'join', name, code }) }}>
      <input aria-label="房號" placeholder="輸入 6 碼房號" maxLength={6} autoComplete="off" value={code} onChange={e => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}/>
      <button className={code.length === 6 ? 'primary' : 'secondary'} disabled={code.length !== 6} type="submit">加入房間</button>
    </form>
    <p className="center minor">快速配對限相同玩法，加入好友房依房主設定。<br/>首局擲骰定先手，每手 {TURN_MS / 1000} 秒，連續 3 次逾時判負。<br/>離線 {RECONNECT_MS / 1000} 秒未重連判負。</p>
  </div>
}
