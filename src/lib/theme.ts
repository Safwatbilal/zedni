import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Capacitor } from '@capacitor/core'
import { StatusBar, Style } from '@capacitor/status-bar'

// الثيم فاتح/غامق متل student (store/use-theme-store.tsx): كلاس .dark على <html>، محفوظ بالجهاز،
// والتبديل بموجة دائرية (view transition بـ index.css). index.html بيحط الكلاس قبل الرسم حتى ما يومض.

export type Theme = 'light' | 'dark'

/**
 * Dark mode is off for now (2026-12-17): the app is always light and «حسابي» has no theme switch. A student who
 * chose dark before gets light. Set to true to bring it back (also the script in index.html).
 */
export const DARK_ENABLED = false

export const applyThemeClass = (theme: Theme) => {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  // لون شريط الحالة/المتصفح بيمشي مع ثيم التطبيق
  const bg = getComputedStyle(root).getPropertyValue('--background').trim()
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg)
  // Native status-bar icons follow the app theme, not the phone's dark mode:
  // Style.Light = dark icons for a light background.
  if (Capacitor.isNativePlatform()) {
    StatusBar.setStyle({ style: theme === 'dark' ? Style.Dark : Style.Light }).catch(() => {})
  }
}

const applyWithWave = (theme: Theme, apply: () => void) => {
  const root = document.documentElement
  // الغامق بيطلع من الزاوية الفوق، الفاتح من التحت
  root.style.setProperty('--vt-origin-x', theme === 'dark' ? '0%' : '100%')
  root.style.setProperty('--vt-origin-y', theme === 'dark' ? '0%' : '100%')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || typeof document.startViewTransition !== 'function') return apply()
  try {
    document.startViewTransition(apply)
  } catch {
    apply()
  }
}

export const useThemeStore = create<{ theme: Theme; setTheme: (t: Theme) => void; toggleTheme: () => void }>()(
  persist(
    (set, get) => ({
      theme: 'light',
      setTheme: (theme) => {
        if (!DARK_ENABLED) theme = 'light'
        if (theme === get().theme) return
        applyWithWave(theme, () => {
          applyThemeClass(theme)
          set({ theme })
        })
      },
      toggleTheme: () => get().setTheme(get().theme === 'light' ? 'dark' : 'light'),
    }),
    {
      name: 'zedni:theme',
      onRehydrateStorage: () => (state) => {
        if (!state) return
        if (!DARK_ENABLED) state.theme = 'light'
        applyThemeClass(state.theme)
      },
    },
  ),
)
