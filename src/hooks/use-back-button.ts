import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'

// زر الرجوع بأندرويد (متل سيريوس): إذا في لوحة مفتوحة بيسكّرها، وإلا بيرجع للصفحة اللي قبل،
// وبس بأول شاشة (ما في شي نرجعله) بيطلع من التطبيق.

// اللوحات المفتوحة، آخر وحدة انفتحت بالآخر
const sheets: { id: number; close: () => void }[] = []
let nextId = 0

/** في لوحة مفتوحة هلّق؟ (السحب للتحديث بيسكت وقتها) */
export const anySheetOpen = () => sheets.length > 0

/** خلّي زر الرجوع يسكّر اللوحة وهي مفتوحة بدل ما يطلع من الصفحة. */
export function useBackClose(open: boolean, close: () => void) {
  const closeRef = useRef(close)
  closeRef.current = close

  useEffect(() => {
    if (!open) return
    const id = nextId++
    sheets.push({ id, close: () => closeRef.current() })
    return () => {
      const i = sheets.findIndex((s) => s.id === id)
      if (i !== -1) sheets.splice(i, 1)
    }
  }, [open])
}

/** بيتركّب مرة وحدة فوق كل الصفحات (main.tsx جوّا الراوتر). */
export function useHardwareBack() {
  const navigate = useNavigate()

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    const sub = App.addListener('backButton', () => {
      const top = sheets[sheets.length - 1]
      if (top) return top.close()
      // react-router بيحط ترتيب الصفحة بـ history.state.idx: 0 = أول شاشة
      const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
      if (idx > 0) navigate(-1)
      else App.exitApp()
    })
    return () => {
      sub.then((s) => s.remove())
    }
  }, [navigate])
}
