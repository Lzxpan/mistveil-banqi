import { useLayoutEffect, useRef, type MouseEvent, type PointerEvent } from 'react'

type Button = HTMLButtonElement
type Contact = { button: Button, id: number, x: number, y: number }

// Touch releases and compatibility clicks are separate browser events. In
// WebKit the latter can even identify itself as a mouse click. Only a new
// pointerdown starts a new physical press; keyboard/AT activation has detail 0.
export function useBoardPress(enabled: boolean, ply: number) {
  const rim = useRef<{ button: Button, timer: number } | null>(null)
  const contact = useRef<Contact | null>(null)
  const suppressUntil = useRef(-1)

  function clearRim() {
    if (!rim.current) return
    clearTimeout(rim.current.timer)
    delete rim.current.button.dataset.press
    rim.current = null
  }
  function cancel() {
    contact.current = null
    clearRim()
  }
  useLayoutEffect(() => {
    if (!enabled) return
    // Catch a second finger even when it lands outside the grid.
    const interrupt = (e: globalThis.PointerEvent) => {
      if (contact.current && !e.isPrimary) cancel()
    }
    document.addEventListener('pointerdown', interrupt, true)
    window.addEventListener('blur', cancel)
    return () => {
      document.removeEventListener('pointerdown', interrupt, true)
      window.removeEventListener('blur', cancel)
      if (contact.current) cancel()
    }
  }, [enabled, ply])
  useLayoutEffect(() => cancel, [])

  function down(e: PointerEvent<Button>) {
    if (!e.isPrimary || e.button !== 0 || !enabled) return
    cancel()
    const button = e.currentTarget
    button.dataset.press = 'true'
    rim.current = { button, timer: window.setTimeout(clearRim, 140) }
    suppressUntil.current = -1
    if (e.pointerType === 'touch') contact.current = {button, id: e.pointerId, x: e.clientX, y: e.clientY}
  }

  function move(e: PointerEvent<Button>) {
    const start = contact.current
    if (!start || start.id !== e.pointerId) return
    // Touch implicitly captures the pointer. The event target can still
    // be the original button even after the finger has left its bounds.
    if ((e.clientX - start.x) ** 2 + (e.clientY - start.y) ** 2 > 100) cancel()
  }

  function release(e: PointerEvent<Button>) {
    // Bound the guard even if an accessibility tool sends a later click
    // without first emitting a pointerdown. A fresh press always clears it.
    if (e.pointerType === 'touch') suppressUntil.current = e.timeStamp + 750
    move(e)
    const start = contact.current
    if (!start || start.id !== e.pointerId) return false
    contact.current = null
    if (enabled && e.currentTarget === start.button &&
        start.button.contains(document.elementFromPoint(e.clientX, e.clientY))) return true
    clearRim()
    return false
  }

  function click(e: MouseEvent<Button>) {
    return e.detail === 0 || e.timeStamp > suppressUntil.current
  }

  return { down, move, cancel, release, click }
}
