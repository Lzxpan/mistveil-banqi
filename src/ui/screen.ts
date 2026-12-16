import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const upright = matchMedia('(orientation: portrait)')
const touch = matchMedia('(pointer: coarse)')
const standalone = matchMedia('(display-mode: standalone)')

// Safari on an iPad can report a desktop Mac UA. Use the physical screen
// for the fallback so a resized desktop window doesn't turn into a tablet.
export function handheld() {
  const hints = navigator as Navigator & { userAgentData?: { mobile?: boolean } }
  const ua = navigator.userAgent
  if (hints.userAgentData?.mobile || /iPhone|iPod|Android.*Mobile/i.test(ua)) return '手機'
  if (/iPad|Android|Tablet/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return '平板'
  if (!touch.matches || !navigator.maxTouchPoints || /Windows|CrOS|Macintosh/i.test(ua)) return null
  const edge = Math.min(screen.width, screen.height)
  return edge <= 600 ? '手機' : edge <= 1152 ? '平板' : null
}

function listen(change: () => void) {
  upright.addEventListener('change', change)
  touch.addEventListener('change', change)
  standalone.addEventListener('change', change)
  return () => {
    upright.removeEventListener('change', change)
    touch.removeEventListener('change', change)
    standalone.removeEventListener('change', change)
  }
}

export function usePortrait() {
  return useSyncExternalStore(listen, () => !!handheld() && upright.matches)
}

const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void }
const doc = document as Document & {
  webkitFullscreenEnabled?: boolean
  webkitFullscreenElement?: Element
  webkitExitFullscreen?: () => void
}

export const isStandalone = () => standalone.matches || !!(navigator as Navigator & { standalone?: boolean }).standalone
export const canFullscreen = () => !!(
  (doc.fullscreenEnabled && typeof root.requestFullscreen === 'function' && typeof doc.exitFullscreen === 'function')
  || (doc.webkitFullscreenEnabled && root.webkitRequestFullscreen && doc.webkitExitFullscreen)
)
const fullscreen = () => !!(doc.fullscreenElement || doc.webkitFullscreenElement)

function enter() {
  return doc.fullscreenEnabled && typeof root.requestFullscreen === 'function' ? root.requestFullscreen() : root.webkitRequestFullscreen?.()
}

function exit() {
  return doc.fullscreenElement ? doc.exitFullscreen() : doc.webkitExitFullscreen?.()
}

export function usePhoneScreen(auto: boolean, notify: (message: string) => void) {
  const device = useSyncExternalStore(listen, handheld)
  const phone = !!device
  const installed = useSyncExternalStore(listen, isStandalone)
  const portrait = usePortrait()
  const [full, setFull] = useState(fullscreen)
  const attempted = useRef(full)
  const supported = canFullscreen() && !installed
  const orientation = screen.orientation as ScreenOrientation & { lock?: (direction: 'landscape') => Promise<void> }

  useEffect(() => {
    const sync = () => {
      if (fullscreen()) attempted.current = true
      setFull(fullscreen())
    }
    doc.addEventListener('fullscreenchange', sync)
    doc.addEventListener('webkitfullscreenchange', sync)
    return () => {
      doc.removeEventListener('fullscreenchange', sync)
      doc.removeEventListener('webkitfullscreenchange', sync)
    }
  }, [])

  useEffect(() => {
    if (!phone || (!full && !(installed && auto))) return
    if (!orientation?.lock) return
    // Fullscreen and orientation permissions are independent. The rotation
    // guide remains available on platforms that disallow a direction lock.
    try { void orientation.lock('landscape').catch(() => {}) } catch { /* Unsupported in this tab. */ }
    return () => { try { orientation.unlock() } catch { /* Already released. */ } }
  }, [phone, full, installed, auto, orientation])

  useEffect(() => {
    if (!phone || portrait || !auto || !supported || attempted.current) return
    // The request must run inside the original tap, before any await. The
    // board selectors cover direct refresh/reconnection without the cover.
    const onEntry = async (event: MouseEvent) => {
      if (attempted.current || !(event.target instanceof Element)) return
      if (!event.target.closest('.entrances button,.lobby > button,.lobby button[type=submit],.opening .primary,.dice-action button,button.square,button.spell')) return
      attempted.current = true
      doc.removeEventListener('click', onEntry, true)
      try { await enter() } catch { /* Keep the fitted layout and the manual control. */ }
    }
    doc.addEventListener('click', onEntry, true)
    return () => doc.removeEventListener('click', onEntry, true)
  }, [auto, phone, portrait, supported])

  async function toggle() {
    attempted.current = true
    try {
      if (fullscreen()) await exit()
      else await enter()
    } catch { notify('瀏覽器未允許全螢幕，已保留目前版面') }
  }
  return { phone, device, portrait, supported, full, toggle, canLock: typeof orientation?.lock === 'function' }
}
