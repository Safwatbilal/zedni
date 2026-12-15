import type { ReactNode } from 'react'
import { useKeyboardOpen } from '@/hooks/use-keyboard-open'
import { cn } from '@/lib/utils'
import ZedniLogo from '@/components/zedni/ZedniLogo'

// Shared frame: our orange with the cream ZEDNi logo centred on top, the cream paper below
export default function AuthShell({ children }: { children: ReactNode }) {
  const keyboardOpen = useKeyboardOpen()

  return (
    <div data-keyboard={keyboardOpen} className="group/shell relative flex h-dvh flex-col overflow-hidden bg-primary">
      {/* Study-desk photo behind the orange, under a translucent orange layer: still orange, lighter, and the logo reads */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top)+16rem)] bg-[url(/auth/study-desk.webp)] bg-cover bg-center',
        )}
      >
        <div className="absolute inset-0 bg-primary/55" />
      </div>

      {/* Keyboard open: the header stays visible, the logo just shrinks to leave room for the fields */}
      <header
        className={cn(
          'relative flex items-end justify-center px-6 transition-[padding] duration-500 ease-out motion-reduce:transition-none',
          keyboardOpen
            ? 'pt-[calc(env(safe-area-inset-top)+10px)]'
            : 'pt-[calc(env(safe-area-inset-top)+20px)] short:pt-[calc(env(safe-area-inset-top)+10px)]',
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
          // Tablets and up: the paper is a centred column, not edge to edge
          '-mt-4 md:mx-auto md:w-full md:max-w-md',
        )}
      >
        {/* Tape on the paper's top edge, on the logo side */}
        <span
          className={cn(
            'tape absolute -top-3 end-12 z-10 h-7 w-24 -rotate-[4deg]',
          )}
        />
        <div
          className={cn(
            'flex min-h-0 flex-1 flex-col overflow-y-auto bg-paper px-6 pt-7 pb-[calc(env(safe-area-inset-bottom)+20px)] text-ink transition-[border-radius] duration-500 ease-out motion-reduce:transition-none short:pt-5 short:pb-[calc(env(safe-area-inset-bottom)+14px)]',
            'rounded-t-3xl shadow-[0_-6px_18px_rgb(0_0_0/0.15)]',
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

