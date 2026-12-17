import { api } from '@/lib/api'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { useHomeStore, type Subscription } from '@/module/home/store'

// The student's subjects come from the server: GET /subscriptions/ (running ones only).
// Pulled at launch, at sign-in and when the app comes back to the front; the last list stays on the device
// (home store), so subjects open at once and offline.

export async function pullSubscriptions() {
  if (!useAuthStore.getState().accessToken) return
  try {
    const { data } = await api.get<Subscription[]>('/subscriptions/')
    useHomeStore.getState().setSubscriptions(data)
  } catch {
    // Offline or server down: keep the saved list
  }
}

let started = false

/** Called once at launch (main.tsx). */
export function startSubscriptionsSync() {
  if (started) return
  started = true
  void pullSubscriptions()
  useAuthStore.subscribe((s, prev) => {
    if (s.accessToken && !prev.accessToken) void pullSubscriptions()
    // Signed out: nothing stays open for the next account on this phone
    if (!s.accessToken && prev.accessToken) useHomeStore.getState().setSubscriptions([])
  })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) void pullSubscriptions()
  })
}
