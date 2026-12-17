// First: hides the native splash and starts the animated one as soon as the JS loads
import { splashDone } from './lib/splash'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { QueryProvider } from './components/provider/QueryClientProvider'
import { Toaster } from './components/ui/toast'
import { LocaleProvider } from './lib/i18n'
import { startClearOnSignOut } from './module/account/clear-student'
import { startMeSync } from './module/account/me'
import { initContent } from './module/content/store'
import { startSync } from './module/progress/sync'
import { startSubscriptionsSync } from './module/subscribe/subscriptions'
import { startSubscribeLinks } from './module/subscribe/link'

// الثيم: فاتح افتراضياً، والطالب بيغيّره من «حسابي» (lib/theme.ts). الاستيراد بيرجّع الثيم المحفوظ.
import './lib/theme'

// Downloaded lessons (SQLite) go into LESSONS before the first render, so pages read them with no loading state.
// Never blocks for long: storage that does not answer in 3 s is skipped.
void Promise.race([initContent(), new Promise((r) => setTimeout(r, 3000))]).then(() => {
startSync()
startSubscriptionsSync()
startMeSync()
startClearOnSignOut()
startSubscribeLinks()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryProvider>
        <LocaleProvider>
          <Toaster>
            <App />
          </Toaster>
        </LocaleProvider>
      </QueryProvider>
    </BrowserRouter>
  </StrictMode>,
)
// Splash in index.html: fades out once its animation is done and the first frame of the app is painted.
requestAnimationFrame(() => splashDone())
})
