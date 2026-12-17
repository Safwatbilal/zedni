import type { ReactNode } from 'react'
import { useKeyboardOpen } from '@/hooks/use-keyboard-open'
import { cn } from '@/lib/utils'
import ZedniLogo from '@/components/zedni/ZedniLogo'
import AuthFeatures from './AuthFeatures'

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
        {/* Keyboard open: the header stays visible, the logo just shrinks to leave room for the fields */}
        <header
          className={cn(
            'relative flex items-end justify-center px-6 transition-[padding] duration-500 ease-out motion-reduce:transition-none',
            keyboardOpen
              ? 'pt-[calc(env(safe-area-inset-top)+10px)]'
              : 'pt-[calc(env(safe-area-inset-top)+20px)] short:pt-[calc(env(safe-area-inset-top)+10px)]',
            'md:px-0 md:pt-0',
          )}
        >
          {/* Cream ZEDNi logo straight on the orange (the i's dot gets a ring, orange on orange wouldn't show), large and centred; smaller with the keyboard, never hidden */}
          <div
            className={cn(
              'grid w-full place-items-center transition-[height] duration-500 ease-out motion-reduce:transition-none',
              keyboardOpen ? 'h-20' : 'h-48 short:h-32',
            )}
          >
            <ZedniLogo
              color="#F4F0E6"
              dot="#FE5D2B"
              dotRing="#F4F0E6"
              dropDot
              delay={350}
              className={cn(
                'max-w-80 overflow-visible transition-[width] duration-500 ease-out motion-reduce:transition-none',
                keyboardOpen ? 'w-36' : 'w-[64%]',
              )}
            />
          </div>
        </header>

        {/* overflow-y-auto is only a fallback for the keyboard; normally everything fits without scrolling */}
        <div
          className={cn(
            'relative flex min-h-0 flex-1 flex-col transition-[margin] duration-500 ease-out motion-reduce:transition-none',
            // Tablets: the paper is a card sized to its content, scrolling only if the screen is too short
            '-mt-4 md:flex-initial',
          )}
        >
          {/* Tape on the paper's top edge, on the logo side */}
          <span className="tape absolute -top-3 end-12 z-10 h-7 w-24 -rotate-[4deg]" />
          <div
            className={cn(
              'flex min-h-0 flex-1 flex-col overflow-y-auto bg-paper px-6 pt-7 pb-[calc(env(safe-area-inset-bottom)+20px)] text-ink transition-[border-radius] duration-500 ease-out motion-reduce:transition-none short:pt-5 short:pb-[calc(env(safe-area-inset-bottom)+14px)]',
              'rounded-t-3xl shadow-[0_-6px_18px_rgb(0_0_0/0.15)]',
              'md:flex-initial md:rounded-3xl md:pb-7 md:shadow-[0_8px_24px_rgb(0_0_0/0.18)]',
            )}
          >
            {children}
          </div>
        </div>
      </div>

      {/* Tablets only: the features list in the second column */}
      <aside className="relative hidden md:block md:max-w-sm md:min-w-0 md:flex-[2]">
        <AuthFeatures />
      </aside>
    </div>
  )
}
