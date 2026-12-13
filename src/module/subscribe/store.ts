import { create } from 'zustand'
import type { SubjectId } from '@/module/home/data'

// لوحة الاشتراك: بتنفتح من أي محل («اشترك» بصفحة المادة، بنر الباقة، «عندي كود» بالحساب).
// step: 'how' = كيف تشترك (واتساب)، 'code' = إدخال كود التفعيل، 'done' = وصل الاشتراك بعد التفعيل
type SubscribeSheet = {
  open: boolean
  subjects: SubjectId[]
  /** باقة كل المواد؟ */
  bundle: boolean
  step: 'how' | 'code' | 'done'
  /** المواد اللي انفتحت بآخر تفعيل (لشاشة 'done') */
  activated: SubjectId[]
  show: (opts: { subjects?: SubjectId[]; bundle?: boolean; step?: 'how' | 'code' }) => void
  setStep: (step: 'how' | 'code' | 'done') => void
  setActivated: (ids: SubjectId[]) => void
  close: () => void
}

export const useSubscribeSheet = create<SubscribeSheet>()((set) => ({
  open: false,
  subjects: [],
  bundle: false,
  step: 'how',
  activated: [],
  show: ({ subjects = [], bundle = false, step = 'how' }) => set({ open: true, subjects, bundle, step }),
  setStep: (step) => set({ step }),
  setActivated: (activated) => set({ activated, step: 'done' }),
  close: () => set({ open: false }),
}))
