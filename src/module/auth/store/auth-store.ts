import { Capacitor } from '@capacitor/core'
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin'
import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import type { SessionTokens } from '../types'

// نفس auth-store تبع student: بالتطبيق الجلسة بـ Keystore / Keychain، وبالويب localStorage.

// الكتابات بالدور، فما بتنزل جلسة قديمة فوق جديدة.
let pendingWrite: Promise<unknown> = Promise.resolve()
const queueWrite = (write: () => Promise<unknown>) => {
  pendingWrite = pendingWrite.then(write).catch(() => undefined)
  return pendingWrite.then(() => undefined)
}

const secureStorage: StateStorage = {
  async getItem(name) {
    try {
      return (await SecureStoragePlugin.get({ key: name })).value
    } catch {
      return null // ما في جلسة محفوظة
    }
  },
  setItem: (name, value) => queueWrite(() => SecureStoragePlugin.set({ key: name, value })),
  removeItem: (name) => queueWrite(() => SecureStoragePlugin.remove({ key: name })),
}

const IS_APP = Capacitor.isNativePlatform()

/** بتنعيّن بعد ما ينعمل الـ store: القراءة ممكن تفشل قبل. */
let markHydrated = () => {}

type AuthStore = {
  userId: number | null
  accessToken: string | null
  refreshToken: string | null
  phone: string | null
  /** اسم الطالب (للتحية بهيدر الرئيسية) */
  fullName: string | null
  hasHydrated: boolean
  setHasHydrated: (state: boolean) => void
  setSession: (session: SessionTokens & { fullName?: string }) => void
  /** الـ refresh token بيتبدّل: دايماً منحفظ آخر زوج. */
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void
  logout: () => void
}

type SavedSession = Pick<AuthStore, 'userId' | 'accessToken' | 'refreshToken' | 'phone' | 'fullName'>

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      userId: null,
      accessToken: null,
      refreshToken: null,
      phone: null,
      fullName: null,
      hasHydrated: false,
      setHasHydrated: (state) => set({ hasHydrated: state }),
      setSession: ({ userId, accessToken, refreshToken, phone, fullName }) => set({ userId, accessToken, refreshToken, phone, fullName: fullName ?? null }),
      setTokens: ({ accessToken, refreshToken }) => set({ accessToken, refreshToken }),
      logout: () => set({ userId: null, accessToken: null, refreshToken: null, phone: null, fullName: null }),
    }),
    {
      name: 'miras-auth',
      version: 1,
      storage: createJSONStorage<SavedSession>(() => (IS_APP ? secureStorage : localStorage)),
      partialize: ({ userId, accessToken, refreshToken, phone, fullName }) => ({ userId, accessToken, refreshToken, phone, fullName }),
      // حتى لو فشلت القراءة: بيصير ضيف، بس ما بيعلق على "loading".
      onRehydrateStorage: () => (state) => (state ? state.setHasHydrated(true) : queueMicrotask(() => markHydrated())),
    },
  ),
)
markHydrated = () => useAuthStore.setState({ hasHydrated: true })

/** بيخلص لما تنقرا الجلسة المحفوظة، فطلبات الـ API بتستنى بدل ما تطلع كضيف. */
export const sessionReady = (): Promise<void> => {
  if (useAuthStore.getState().hasHydrated) return Promise.resolve()
  return new Promise((resolve) => {
    const off = useAuthStore.subscribe((s) => {
      if (!s.hasHydrated) return
      off()
      resolve()
    })
  })
}

/** بيخلص لما يتسجّل آخر تغيير بالجلسة عالقرص. */
export const sessionSaved = (): Promise<void> => pendingWrite.then(() => undefined)

// web بس: تاب تاني جدّد أو طلع → منقرا جلسته
if (!IS_APP) {
  window.addEventListener('storage', (e) => {
    if (e.key === useAuthStore.persist.getOptions().name) void useAuthStore.persist.rehydrate()
  })
}

export const useIsAuthenticated = () => useAuthStore((s) => !!s.accessToken)

/** "loading" لحد ما تنقرا الجلسة. */
export const useSessionStatus = (): 'loading' | 'guest' | 'authed' => {
  const hydrated = useAuthStore((s) => s.hasHydrated)
  const isAuthed = useIsAuthenticated()
  if (!hydrated) return 'loading'
  return isAuthed ? 'authed' : 'guest'
}
