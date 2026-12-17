import { useEffect, useRef } from 'react'
import { App } from '@capacitor/app'
import { Clipboard } from '@capacitor/clipboard'
import { Capacitor } from '@capacitor/core'
import { toLatinDigits } from '@/lib/phone'

/** The last code taken from the clipboard (kept on the device), so an old copied message is never sent twice. */
const USED_KEY = 'zedni:clipboard-otp'

/** A standalone 6-digit number in any text, e.g. the whole WhatsApp message "رمز التحقق في زدني: 123456 …". */
export function extractCode(text: string): string | null {
  return toLatinDigits(text).match(/(?<!\d)\d{6}(?!\d)/)?.[0] ?? null
}

/**
 * App only: when the student comes back from WhatsApp (resume), read the clipboard and hand over a code found in it.
 * Not on the first open: the clipboard may still hold an old message, and a wrong code costs an attempt.
 * Not on the web: reading the clipboard there asks for a permission; the student pastes instead.
 */
export function useClipboardCode(onCode: (code: string) => void) {
  const latest = useRef(onCode)
  latest.current = onCode

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const check = async () => {
      try {
        const { value } = await Clipboard.read()
        const code = extractCode(value ?? '')
        if (!code || localStorage.getItem(USED_KEY) === code) return
        localStorage.setItem(USED_KEY, code)
        latest.current(code)
      } catch {
        // Empty clipboard, not text, or no access: the student types or pastes the code.
      }
    }
    const sub = App.addListener('resume', () => {
      // Android only lets the focused app read the clipboard: give the window a moment to get focus.
      clearTimeout(timer)
      timer = setTimeout(check, 300)
    })
    return () => {
      clearTimeout(timer)
      void sub.then((s) => s.remove())
    }
  }, [])
}
