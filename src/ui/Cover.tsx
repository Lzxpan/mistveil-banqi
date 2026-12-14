import { BookOpen, Maximize, Minimize, MoreHorizontal, RotateCw, Music2, Music4, Play, Settings, Swords, Users } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'

export function tabFlag(key: string) {
  try { return sessionStorage.getItem('mist-' + key) === '1' } catch { return false }
}
export function flagTab(key: string) {
  try { sessionStorage.setItem('mist-' + key, '1') } catch { /* Private tabs still work in memory. */ }
}

export function Wordmark() {
  return <><img src={import.meta.env.BASE_URL + 'art/title.webp'} alt="霧隱暗棋"/><span aria-hidden="true">弈</span></>
}

function Wing() {
  return <svg viewBox="0 0 114 18" fill="none" aria-hidden="true">
    <path d="M0 9h68l6-6 6 6-6 6-6-6m12 0h14l7-7 7 7-7 7-7-7M41 6h19l3 3-3 3H41" stroke="currentColor"/>
    <path d="m101 6 3 3-3 3-3-3Z" fill="currentColor"/>
  </svg>
}

type Props = {
  resume: boolean, ready: boolean, music: boolean,
  enter: () => void, start: () => void, online: () => void,
  rules: () => void, settings: () => void, toggleMusic: () => void,
}

export function Cover({ resume, ready, music, enter, start, online, rules, settings, toggleMusic }: Props) {
  return <main className="cover">
    <div className="morning" aria-hidden="true">
      <div className="mist"/><div className="glints"/>
      {Array.from({length:8}, (_, i) => <i key={i} style={{
        left: (i % 2 ? 71 : 2) + (i * 7 % 24) + '%', animationDelay: -i * 3.8 + 's', animationDuration: (16 + i % 5 * 3) + 's',
      } as CSSProperties}/>)}
    </div>
    <div className="cover-title">
      <h1><Wordmark/></h1>
      <div className="english" lang="en"><Wing/>Mistveil Banqi<Wing/></div>
    </div>
    <div className="entrances">
      {resume && <button className="continue" disabled={!ready} onClick={enter}><Play/>繼續對局</button>}
      <button disabled={!ready} onClick={start}><Swords/>電腦對戰</button>
      <button onClick={online}><Users/>線上對戰</button>
    </div>
    <div className="cover-tools">
      <button onClick={rules}><BookOpen/>玩法說明</button>
      <button aria-label={music ? '關閉配樂' : '開啟配樂'} aria-pressed={music} onClick={toggleMusic}>
        {music ? <Music4/> : <Music2/>}{music ? '配樂' : '配樂關'}
      </button>
      <button aria-label="對局設定" onClick={settings}><Settings/>設定</button>
    </div>
  </main>
}

export function PhoneTools({ more, notify }: {
  more: () => void, notify: (message: string) => void,
}) {
  const [full, setFull] = useState(!!document.fullscreenElement)
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])
  async function toggle() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { notify('瀏覽器未允許全螢幕，已保留目前版面') }
  }
  return <div className="phone-tools">
    {document.fullscreenEnabled && <button aria-label={full ? '退出全螢幕' : '全螢幕'} aria-pressed={full} onClick={toggle}>
      {full ? <Minimize/> : <Maximize/>}
    </button>}
    <button aria-label="更多" onClick={more}><MoreHorizontal/></button>
  </div>
}

export function RotationHint() {
  const [done, dismiss] = useState(() => tabFlag('portrait-ok'))
  if (done) return null
  return <div className="rotate-tip">
    <span><RotateCw aria-hidden="true"/>橫拿手機，棋盤更大</span>
    <button onClick={() => { flagTab('portrait-ok'); dismiss(true) }}>繼續直向遊玩</button>
  </div>
}
