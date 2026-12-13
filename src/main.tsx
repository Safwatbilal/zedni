import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { QueryProvider } from './components/provider/QueryClientProvider'
import { LocaleProvider } from './lib/i18n'

// الثيم: فاتح افتراضياً، والطالب بيغيّره من «حسابي» (lib/theme.ts). الاستيراد بيرجّع الثيم المحفوظ.
import './lib/theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryProvider>
        <LocaleProvider>
          <App />
        </LocaleProvider>
      </QueryProvider>
    </BrowserRouter>
  </StrictMode>,
)
