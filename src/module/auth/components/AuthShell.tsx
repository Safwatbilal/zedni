import type { ReactNode } from 'react'
import { useKeyboardOpen } from '@/hooks/use-keyboard-open'
import { cn } from '@/lib/utils'
import ZedniLogo from '@/components/zedni/ZedniLogo'
import AuthFeatures from './AuthFeatures'
import ConfirmLogoutSheet from './ConfirmLogoutSheet'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useAuthStore } from '../store/auth-store'

// Shared frame: our orange with the cream ZEDNi logo centred on top, the cream paper below.
// Tablets (md+): positions follow the shalash-erp login: logo + paper card in one column, the features list in the other, both centred
export default function AuthShell({ children }: { children: ReactNode }) {
  const keyboardOpen = useKeyboardOpen()

  return (
    <div data-keyboard={keyboardOpen} className="group/shell relative flex h-dvh flex-col overflow-hidden bg-primary md:flex-row md:items-center md:justify-center md:gap-12 md:px-8 lg:gap-20">
      {/* Study-desk photo behind the orange, under a translucent orange layer: still orange, lighter, and the logo reads */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top)+16rem)] bg-[url(/auth/study-desk.webp)] bg-cover bg-center',
          // Tablets: the photo fills the whole screen behind both columns
          'md:h-full',
        )}
      >
        <div className="absolute inset-0 bg-primary/55 md:bg-primary/70" />
      </div>

      {/* Phones: a pass-through wrapper (contents). Tablets: the logo + paper column */}
      <div className="contents md:relative md:flex md:max-h-full md:w-full md:max-w-md md:min-w-0 md:flex-[3] md:flex-col md:py-6">
        {/* Keyboard open (phones): the header goes away entirely and the paper takes the whole screen; it comes back when the keyboard closes */}
        <header
          aria-hidden={keyboardOpen || undefined}
          className={cn(
            'relative flex items-end justify-center px-6 transition-[padding,opacity] duration-300 ease-out motion-reduce:transition-none',
            keyboardOpen
              ? 'bg-paper pt-[env(safe-area-inset-top)] md:bg-transparent'
              : 'pt-[calc(env(safe-area-inset-top)+20px)] short:pt-[calc(env(safe-area-inset-top)+10px)]',
            'md:px-0 md:pt-0',
          )}
        >
          {/* Cream ZEDNi logo straight on the orange (the i's dot gets a ring, orange on orange wouldn't show), large and centred */}
          <div
            className={cn(
              'grid w-full place-items-center overflow-hidden transition-[height] duration-300 ease-out motion-reduce:transition-none',
              keyboardOpen ? 'h-0 md:h-48' : 'h-48 short:h-32',
            )}
          >
            <ZedniLogo
              color="#F4F0E6"
              dot="#FE5D2B"
              dotRing="#F4F0E6"
              dropDot
              delay={350}
              className="w-[64%] max-w-80 overflow-visible"
            />
          </div>
        </header>

        {/* overflow-y-auto is only a fallback for the keyboard; normally everything fits without scrolling */}
        <div
          className={cn(
            'relative flex min-h-0 flex-1 flex-col transition-[margin] duration-500 ease-out motion-reduce:transition-none',
            // Tablets: the paper is a card sized to its content, scrolling only if the screen is too short
            keyboardOpen ? 'mt-0 md:-mt-4' : '-mt-4',
            'md:flex-initial',
          )}
        >
          {/* Tape on the paper's top edge, on the logo side (not with the keyboard: the paper's edge is the screen's top then) */}
          {!keyboardOpen && <span className="tape absolute -top-3 end-12 z-10 h-7 w-24 -rotate-[4deg]" />}
          <div
            className={cn(
              'flex min-h-0 flex-1 flex-col overflow-y-auto bg-paper px-6 pt-7 pb-[calc(env(safe-area-inset-bottom)+20px)] text-ink transition-[border-radius] duration-500 ease-out motion-reduce:transition-none short:pt-5 short:pb-[calc(env(safe-area-inset-bottom)+14px)]',
              // Keyboard open: the paper is the whole screen, flat top edge (no rounded corners showing orange)
              keyboardOpen ? 'rounded-none md:rounded-t-3xl' : 'rounded-t-3xl shadow-[0_-6px_18px_rgb(0_0_0/0.15)]',
              'md:flex-initial md:rounded-3xl md:pb-7 md:shadow-[0_8px_24px_rgb(0_0_0/0.18)]',
            )}
          >
            <AuthNoticeBox />
            {children}
          </div>
        </div>
      </div>

      <ConfirmLogoutSheet />

      {/* Tablets only: the features list in the second column */}
      <aside className="relative hidden md:block md:max-w-sm md:min-w-0 md:flex-[2]">
        <AuthFeatures />
      </aside>
    </div>
  )
}

/** Why the student is here, said once: logged out by another device, the confirm question expired, … */
function AuthNoticeBox() {
  const t = useT()
  const notice = useAuthStore((s) => s.notice)
  const clear = useAuthStore((s) => s.clearNotice)
  if (!notice) return null
  return (
    <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-2xl bg-soft px-3 py-2.5 ring-1 ring-soft-edge">
      <IconRenderer name="info_outlined" width={20} height={20} className="mt-0.5 shrink-0 text-primary" />
      <p className="flex-1 text-[13.5px] leading-6 font-bold text-ink-2">{t(`auth.notice.${notice}`)}</p>
      <button type="button" onClick={clear} aria-label={t('home.close')} className="grid size-7 shrink-0 place-items-center rounded-full text-ink-3">
        <IconRenderer name="close_outlined" width={16} height={16} />
      </button>
    </div>
  )
}
