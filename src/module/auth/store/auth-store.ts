import { Capacitor } from '@capacitor/core'
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin'
import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import type { SessionTokens } from '../types'

// Same as student's auth-store. Writes run one after another, so an older pair can never land after a newer one.
let pendingWrite: Promise<unknown> = Promise.resolve()
const queueWrite = (write: () => Promise<unknown>) => {
  pendingWrite = pendingWrite.then(write).catch(() => undefined)
  return pendingWrite.then(() => undefined)
}

/**
 * In the app the session lives in Keychain (iOS) / Keystore (Android), never in plain storage.
 * The web keeps localStorage. Either way it is one JSON value.
 */
const secureStorage: StateStorage = {
  async getItem(name) {
    try {
      return (await SecureStoragePlugin.get({ key: name })).value
    } catch {
      // Not saved yet. A session kept in localStorage (a web build in the same WebView) moves over once,
      // so nobody is signed out. The plain copy goes only after the secure one is written.
      const legacy = localStorage.getItem(name)
      if (legacy !== null) {
        await SecureStoragePlugin.set({ key: name, value: legacy })
        localStorage.removeItem(name)
      }
      return legacy
    }
  },
  setItem: (name, value) => queueWrite(() => SecureStoragePlugin.set({ key: name, value })),
  removeItem: (name) => queueWrite(() => SecureStoragePlugin.remove({ key: name })),
}

const IS_APP = Capacitor.isNativePlatform()

/** Set once the store exists: hydration can fail before `useAuthStore` is assigned. */
let markHydrated = () => {}

type AuthStore = {
  userId: number | null
  accessToken: string | null
  refreshToken: string | null
  phone: string | null
  /** The student's name (for the greeting in the home header) */
  fullName: string | null
  /** Profile photo URL (GET /me/ and the photo upload); null = the default avatar */
  avatar: string | null
  hasHydrated: boolean
  setHasHydrated: (state: boolean) => void
  setSession: (session: SessionTokens & { fullName?: string }) => void
  /** Refresh tokens rotate: always keep the newest pair. */
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void
  /** Ends the session on this phone. `notice` = why, shown once on the login page (not saved). */
  logout: (notice?: AuthNotice) => void
  /** Why the student is on the login page, if it needs saying («تم تسجيل الدخول من جهاز آخر» …). */
  notice: AuthNotice | null
  clearNotice: () => void
}

/**
 * replaced: another device signed in to this account (401 auth.errors.sessionReplaced).
 * confirmExpired: the «جهاز آخر» question waited more than 5 minutes. accountExists: two devices registered one number.
 */
export type AuthNotice = 'replaced' | 'confirmExpired' | 'accountExists'

/** What is saved: the one JSON value (tokens together, never one without the other). */
type SavedSession = Pick<AuthStore, 'userId' | 'accessToken' | 'refreshToken' | 'phone' | 'fullName' | 'avatar'>

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      userId: null,
      accessToken: null,
      refreshToken: null,
      phone: null,
      fullName: null,
      avatar: null,
      hasHydrated: false,
      setHasHydrated: (state) => set({ hasHydrated: state }),
      notice: null,
      clearNotice: () => set({ notice: null }),
      setSession: ({ userId, accessToken, refreshToken, phone, fullName }) => set({ userId, accessToken, refreshToken, phone, fullName: fullName ?? null, notice: null }),
      setTokens: ({ accessToken, refreshToken }) => set({ accessToken, refreshToken }),
      logout: (notice) => set({ userId: null, accessToken: null, refreshToken: null, phone: null, fullName: null, avatar: null, notice: notice ?? null }),
    }),
    {
      name: 'zedni-auth',
      version: 1,
      storage: createJSONStorage<SavedSession>(() => (IS_APP ? secureStorage : localStorage)),
      partialize: ({ userId, accessToken, refreshToken, phone, fullName, avatar }) => ({ userId, accessToken, refreshToken, phone, fullName, avatar }),
      // Also when reading failed (state undefined): signed out then, but never stuck on "loading".
      onRehydrateStorage: () => (state) => (state ? state.setHasHydrated(true) : queueMicrotask(() => markHydrated())),
    },
  ),
)
markHydrated = () => useAuthStore.setState({ hasHydrated: true })

/**
 * Resolves once the saved session is loaded. In the app that read is async (Keychain / Keystore),
 * so API calls wait for it instead of going out as a guest.
 */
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

/** Resolves once the last session change is on disk (instant on the web), so a new pair is saved before it is used. */
export const sessionSaved = (): Promise<void> => pendingWrite.then(() => undefined)

// Web only: another tab rotated the tokens or signed out. Take its saved session, so this tab never sends a dead refresh token.
if (!IS_APP) {
  window.addEventListener('storage', (e) => {
    if (e.key === useAuthStore.persist.getOptions().name) void useAuthStore.persist.rehydrate()
  })
}

export const useIsAuthenticated = () => useAuthStore((s) => !!s.accessToken)

/** "loading" until the saved session is read. */
export const useSessionStatus = (): 'loading' | 'guest' | 'authed' => {
  const hydrated = useAuthStore((s) => s.hasHydrated)
  const isAuthed = useIsAuthenticated()
  if (!hydrated) return 'loading'
  return isAuthed ? 'authed' : 'guest'
}
