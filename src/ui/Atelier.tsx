import { useEffect, useRef, useState } from 'react'
import { Check, RotateCcw, Volume2, Square, AudioLines } from 'lucide-react'
import { avatarUrl, defaults, people, sampleText, sampleUrl, sceneUrl, themes, pieceName, pieceStyles,
  type Appearance, type Avatar, type Character, type PieceId, type ThemeId } from '../appearance.ts'
import { createMatch } from '../game/rules.ts'
import { sayings } from '../game/sayings.ts'
import { playVoice, stopVoice, unlockAudio } from '../audio.ts'
import { SpeakingPortrait } from './Master.tsx'
import { Board } from './Board.tsx'

const parts = ['整套主題', '背景', '棋盤', '棋子', '電腦對手', '我的頭像']
const keys = ['background','board','pieces'] as const
const styles = Object.keys(themes) as ThemeId[]
const cast = Object.keys(people) as Character[]
const display = createMatch(0, () => 0).game
display.seals = [13]
for (const index of [0,3,6,7,9,12,14,17,18,20,23,25,27,30]) {
  display.board[index] = { side: index%3 === 0 ? 'red':'black', rank: (['rook','king','pawn','horse','cannon','guard','elephant'] as const)[index%7] }
}
for (const i of [4,10,19,22,28]) display.board[i] = null

function Audition({ id, volume, online }: { id: Avatar, volume:number, online:boolean }) {
  const [active, setActive] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const timer = useRef(0)
  function stop() {
    window.clearTimeout(timer.current)
    stopVoice()
    setActive(null)
  }
  useEffect(() => () => { clearTimeout(timer.current); stopVoice() }, [])
  function play(n:number) {
    if (id === 'player' || online || !volume) return
    stop()
    setFailed(false)
    if (active === n) return
    unlockAudio()
    setActive(n)
    timer.current = window.setTimeout(() => { setFailed(true); setActive(null) }, 3400)
    playVoice(sampleUrl(id,n), volume / 100, seconds => {
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setActive(null), seconds * 1000 + 60)
    })
  }
  const [name, title, description] = id === 'player' ? ['弈者', '預設頭像', '沿用原本的弈者頭像。'] : people[id]
  const mood = active == null || id === 'xuan' ? 'neutral' : active === 0 ? 'happy' : 'sad'
  return <div className="voice-stage">
    <div className="speaker">
      <SpeakingPortrait id={id} mood={mood} alt={name}/>
      <div><small>{title}</small><strong>{name}</strong><p>{description}</p></div>
    </div>
    {id !== 'player' && !online && <div className="takes">
      {['得意','認輸'].map((label,n) => <button type="button" key={label} aria-pressed={active === n}
        aria-label={(active === n ? '停止' : '試聽') + name + '的' + label + '語音'} disabled={!volume} onClick={() => play(n)}>
        <b>{active === n ? <Square fill="currentColor"/> : <Volume2/>}{label}</b>
        <span>{id === 'xuan' ? n ? sayings.lose[1] : sayings.cpuTake[0] : sampleText(id,n)}</span>
        {active === n && <AudioLines/>}
      </button>)}
      {failed && <small role="alert">語音暫時無法播放，請再試一次。</small>}
    </div>}
  </div>
}

export function Atelier({value, locked, online, volume, apply}: {
  value:Appearance, locked:boolean, online:boolean, volume:number, apply:(a:Appearance)=>void
}) {
  const [tab, focus] = useState(0)
  const [draft, change] = useState<Appearance>(() =>
    document.documentElement.dataset.preview === 'atelier' && value === defaults
      ? { ...value, background:'neon', board:'neon', pieces:'neon', opponentId:'zero' } : value)
  const [hideBoard, setHide] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const revision = useRef(0)
  const selected = tab === 5 ? draft.avatarId : draft.opponentId
  const characterTab = tab >= 4
  const ids: Avatar[] = tab === 5 ? ['player',...cast] : cast
  const setId = styles.find(k => keys.every(key => draft[key] === k))
  const title = [setId ? themes[setId][0] : '自由混搭', themes[draft.background][1], themes[draft.board][2], pieceName(draft.pieces)][tab]
  const pick = (id: PieceId) => {
    if (id === 'plain') change({ ...draft, pieces:id })
    else if (tab) change({ ...draft, [keys[tab-1]]:id })
    else change({ ...draft, background:id, board:id, pieces:id, opponentId:online ? draft.opponentId : themes[id][4] })
    setHide(tab === 1)
    setError('')
  }
  useEffect(() => () => { revision.current++ }, [])
  async function confirm() {
    setLoading(true)
    setError('')
    const token = ++revision.current
    try {
      await Promise.all([sceneUrl(draft.background),avatarUrl(draft.avatarId), avatarUrl(draft.opponentId)].map(url => {
        const img = new Image()
        img.src = url
        return img.decode()
      }))
      if (token === revision.current) apply(draft)
    } catch {
      if (token === revision.current) { setLoading(false); setError('圖像載入失敗，請重試') }
    }
  }
  return <div className="atelier">
    <nav aria-label="造型分類">
      {parts.map((name,i) => i === 4 && online ? null : <button key={name} aria-pressed={tab === i}
        disabled={loading} onClick={() => { focus(i); setHide(i === 1); setError('') }}>{name}</button>)}
    </nav>
    <div className="fit-content" inert={loading}>
      <div className="showcase" data-board={draft.board} data-pieces={draft.pieces}>
        <img className="scene" src={sceneUrl(draft.background)} alt=""/>
        {characterTab ? <Audition id={selected} key={selected} volume={volume} online={online}/> : <>
          <div className="scene-name"><strong>{title}</strong>
            <button aria-pressed={hideBoard} onClick={() => setHide(!hideBoard)}>{hideBoard ? '顯示棋盤' : '只看背景'}</button>
          </div>
          {!hideBoard && <div className="tableau" aria-hidden="true" inert><Board game={display} quality="low" motion={false}/></div>}
          {!hideBoard && <div className="sample-names">
            {!online && <span><img src={avatarUrl(draft.opponentId)} alt=""/>{people[draft.opponentId][0]}</span>}
            <span>{themes[draft.board][2]} · {pieceName(draft.pieces)}</span>
            <span>我方<img src={avatarUrl(draft.avatarId)} alt=""/></span>
          </div>}
        </>}
      </div>
      <div className={'catalogue' + (characterTab ? ' roster' : '')} key={tab} role="group" aria-label={parts[tab]}>
        {characterTab ? ids.map(id => <button key={id} aria-pressed={selected===id} onClick={() =>
          change({...draft, [tab === 4 ? 'opponentId':'avatarId']:id})}>
          <img alt="" src={avatarUrl(id)}/><span>{id === 'player' ? '弈者' : people[id][0]}</span>
          {selected === id && <Check/>}
        </button>) : (tab === 3 ? pieceStyles : styles).map(id => {
          const yes = tab ? draft[keys[tab-1]] === id : setId === id
          return <button key={id} aria-pressed={yes} onClick={() => pick(id)} data-pieces={id} data-board={id === 'plain' ? undefined : id}>
            {tab < 2 && id !== 'plain' ? <img alt="" src={sceneUrl(id,true)}/> : tab === 2 ?
              <div className="board-swatch" aria-hidden="true"><div className="wood"><div className="grid">{Array.from({length:8},(_,i)=><i className="square" key={i}/>)}</div></div></div>
              : <div className="stone-swatch" aria-hidden="true"><i><span className="token back"/></i><i><span className="token face red">帥</span></i></div>}
            <span>{id === 'plain' ? pieceName(id) : themes[id][tab]}</span>{yes && <Check/>}
          </button>
        })}
      </div>
    </div>
    <footer>
      <button className="reset-outfit" aria-describedby="reset-scope" disabled={loading} onClick={() => {change(online ? {...defaults,opponentId:draft.opponentId} : defaults);setError('')}}><RotateCcw/>還原預設</button>
      <small>
        <span id="reset-scope">還原背景、棋盤、棋子和我的頭像（弈者）{online ? '，保留電腦對手' : '，對手回到玄機子'}</span>
        <span role="status">{error || (characterTab && !online && !volume ? '請在對局設定開啟電腦發言' : locked ? '套用後棋桌立即更新，角色與頭像下局生效' :
          online ? '按「套用造型」儲存，對手只會看到你的頭像' : characterTab ? '點選得意或認輸，試聽角色語音' : '按「套用造型」儲存，整套主題也會變更電腦對手')}</span>
      </small>
      <button className="save-outfit" disabled={loading} onClick={confirm}><Check/>{loading ? '載入中' : '套用造型'}</button>
    </footer>
  </div>
}
