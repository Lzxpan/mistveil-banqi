import { useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { Copy, Download, EllipsisVertical, Share, SquarePlus } from 'lucide-react'
import { Modal } from './Panels.tsx'
import { isStandalone } from './screen.ts'

type InstallEvent = Event & { prompt: () => Promise<unknown> }

// The event is one-use and can arrive while the cover is unmounted.
let prompt: InstallEvent | undefined
let installed = false
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault()
  prompt = e as InstallEvent
})
window.addEventListener('appinstalled', () => {
  installed = true
  prompt = undefined
})
function subscribe(change: () => void) {
  window.addEventListener('appinstalled', change)
  return () => window.removeEventListener('appinstalled', change)
}

function Instructions() {
  const ua = navigator.userAgent
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
    return <ol>
      <li>在 Safari 開啟遊戲，點 <Share/>「分享」。</li>
      <li>往下找 <SquarePlus/>「加入主畫面」。</li>
      <li>若有「打開為網頁 App」，請開啟，再點「加入」。</li>
    </ol>
  if (/Android/i.test(ua))
    return <ol>
      <li>在 Chrome 開啟遊戲，點右上角 <EllipsisVertical/>。</li>
      <li>選「加入主畫面」，再點「安裝」或「建立捷徑」。</li>
    </ol>
  if (/Macintosh/i.test(ua) && /Version\/.+Safari\//i.test(ua))
    return <p>在 Safari 的「檔案」選單選擇「加入 Dock」，再按「加入」。</p>
  if (/Edg\//i.test(ua))
    return <p>在 Edge 右上角的「⋯」選單中，選「應用程式」→「將此網站安裝為應用程式」。</p>
  if (/Chrome\//i.test(ua))
    return <p>開啟 Chrome 右上角的 <EllipsisVertical/> 選單，選「投放、儲存及分享」→「建立捷徑」。</p>
  return <p>把網址列左側的網站圖示拖到桌面，或複製遊戲網址到 Chrome 建立捷徑。</p>
}

export function InstallButton() {
  const done = useSyncExternalStore(subscribe, () => installed || isStandalone())
  const [help, show] = useState(false)
  const [copied, mark] = useState(false)
  const [busy, setBusy] = useState(false)
  if (done || location.protocol === 'file:') return null

  async function add() {
    const event = prompt
    prompt = undefined
    const browser = navigator as Navigator & { install?: () => Promise<unknown> }
    setBusy(true)
    try {
      if (event) await event.prompt()
      else if (browser.install) await browser.install()
      else show(true)
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) show(true)
    } finally {
      setBusy(false)
    }
  }
  async function copy() {
    const url = new URL('./', location.href).href
    try {
      await navigator.clipboard.writeText(url)
      mark(true)
    } catch { window.prompt('請複製遊戲網址',url) }
  }
  return <>
    <button onClick={add} disabled={busy}><Download/>加到桌面</button>
    {help && createPortal(<Modal title="加到桌面" notice="" close={() => { show(false); mark(false) }}>
      <div className="install-help">
        <Instructions/>
        <p>從捷徑開啟遊戲仍需網路連線。</p>
        <button className="secondary" onClick={copy}><Copy/>{copied ? '已複製遊戲網址' : '複製遊戲網址'}</button>
      </div>
    </Modal>,document.body)}
  </>
}
