import { create } from 'zustand'
import type { SubjectId } from '@/module/home/data'
import { useHomeStore } from '@/module/home/store'
import { isForSale } from './pricing'

// لوحة الاشتراك: بتنفتح من أي محل («اشترك» بصفحة المادة، إعلان، «عندي كود» بالحساب). No bundle: subjects one by one.
// step: 'how' = كيف تشترك (واتساب)، 'code' = إدخال كود التفعيل، 'done' = وصل الاشتراك بعد التفعيل
type SubscribeSheet = {
  open: boolean
  subjects: SubjectId[]
  step: 'how' | 'code' | 'done'
  /** المواد اللي انفتحت بآخر تفعيل (لشاشة 'done') */
  activated: SubjectId[]
  /** Opened by itself on entering a locked subject: offers "try the first lesson free" for it */
  trial?: SubjectId
  show: (opts: { subjects?: SubjectId[]; step?: 'how' | 'code'; trial?: SubjectId }) => void
  setStep: (step: 'how' | 'code' | 'done') => void
  setActivated: (ids: SubjectId[]) => void
  close: () => void
}

export const useSubscribeSheet = create<SubscribeSheet>()((set) => ({
  open: false,
  subjects: [],
  step: 'how',
  activated: [],
  show: ({ subjects = [], step = 'how', trial }) => set({ open: true, subjects, step, trial }),
  setStep: (step) => set({ step }),
  setActivated: (activated) => set({ activated, step: 'done' }),
  close: () => set({ open: false }),
}))

/**
 * Locked subjects the subscribe page already opened by itself for, in this run of the app.
 * Kept in memory only: after the app is fully closed and opened again it shows once more (2026-12-16).
 */
const autoShown = new Set<SubjectId>()
export function autoShowSubscribe(id: SubjectId) {
  // Its paper started: no longer sold, so nothing to offer
  if (autoShown.has(id) || !isForSale(useHomeStore.getState().grade, id)) return
  autoShown.add(id)
  useSubscribeSheet.getState().show({ subjects: [id], trial: id })
}
