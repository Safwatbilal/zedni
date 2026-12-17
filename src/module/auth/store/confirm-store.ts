import { create } from 'zustand'
import type { OtherDevice } from '../types'

/**
 * Single-device login (backend: docs/backend-ready-step1-2.md §3).
 * `pending`: the login answered `confirmLogout`, so the «جهاز آخر» sheet is open until متابعة / إلغاء.
 * `next`: where to go once signed in. Not saved: the confirm token lives 5 minutes.
 */
export const useConfirmLogout = create<{
  pending: { confirmToken: string; otherDevice: OtherDevice; next: string } | null
  ask: (p: { confirmToken: string; otherDevice: OtherDevice; next: string }) => void
  close: () => void
}>()((set) => ({
  pending: null,
  ask: (pending) => set({ pending }),
  close: () => set({ pending: null }),
}))
