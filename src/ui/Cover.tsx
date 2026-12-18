import { Palette, BookOpen, Maximize, Minimize, MoreHorizontal, RotateCw, Smartphone, Music2, Music4, Play, Settings, Swords, Users } from 'lucide-react'
import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import type { usePhoneScreen } from './screen.ts'
import { InstallButton } from './InstallButton.tsx'
import './orientation.css'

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
  atelier: () => void, resume: boolean, ready: boolean, music: boolean,
  enter: () => void, start: () => void, online: () => void,
  rules: () => void, settings: () => void, toggleMusic: () => void,
}

export function Cover({ atelier, resume, ready, music, enter, start, online, rules, settings, toggleMusic }: Props) {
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
      <button onClick={atelier}><Palette/>造型與角色</button>
      <button onClick={rules}><BookOpen/>玩法說明</button>
      <InstallButton/>
      <button aria-label={music ? '關閉配樂' : '開啟配樂'} aria-pressed={music} onClick={toggleMusic}>
        {music ? <Music4/> : <Music2/>}{music ? '配樂' : '配樂關'}
      </button>
      <button aria-label="對局設定" onClick={settings}><Settings/>設定</button>
    </div>
  </main>
}

export function PhoneTools({ more, screen }: {
  more: () => void, screen: ReturnType<typeof usePhoneScreen>,
}) {
  const { supported, full, toggle } = screen
  return <div className="phone-tools">
    {screen.phone && supported && <button aria-label={full ? '退出全螢幕' : '全螢幕'} aria-pressed={full} onClick={toggle}>
      {full ? <Minimize/> : <Maximize/>}
    </button>}
    <button aria-label="更多" onClick={more}><MoreHorizontal/><span>更多</span></button>
  </div>
}

export function RotationHint({ online, display }: { online: boolean, display: ReturnType<typeof usePhoneScreen> }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog className="rotation-gate" aria-labelledby="rotate-heading" ref={ref}
    onCancel={e => e.preventDefault()} onKeyDown={e => e.stopPropagation()}>
    <div className="cover-title"><h1><Wordmark/></h1></div>
    <div className="rotate-symbol" aria-hidden="true"><RotateCw/><Smartphone/></div>
    <section>
      <h2 id="rotate-heading">請將{display.device}橫放</h2>
      <p>{online ? <strong>線上對局仍在計時，請立即橫放。</strong> : '限橫向遊玩，轉向後會自動顯示棋桌。'}</p>
      <p>畫面沒轉動？請解除螢幕旋轉鎖定。</p>
      {display.supported && !display.full && display.canLock &&
        <button onClick={display.toggle}><Maximize/>嘗試全螢幕轉向</button>}
    </section>
  </dialog>
}
