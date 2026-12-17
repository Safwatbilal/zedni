import { useEffect } from 'react'

/**
 * A sheet that opens while a field has focus (the phone number, an answer) would sit behind the keyboard:
 * blurring the field closes the keyboard, so the sheet shows in full. `active` = the sheet is open.
 */
export function useDismissKeyboard(active = true) {
  useEffect(() => {
    if (!active) return
    const el = document.activeElement
    if (el instanceof HTMLElement && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) el.blur()
  }, [active])
}
