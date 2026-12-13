import type { ReactNode } from 'react'
import { useKeyboardOpen } from '@/hooks/use-keyboard-open'
import { cn } from '@/lib/utils'
import ZedniLogo from '@/components/zedni/ZedniLogo'

// الإطار المشترك: فوق برتقالينا ولوغو ZEDNI بالكريمي بالنص، وتحت الورقة الكريمية
export default function AuthShell({ children }: { children: ReactNode }) {
  const keyboardOpen = useKeyboardOpen()

  return (
    <div data-keyboard={keyboardOpen} className="group/shell relative flex h-dvh flex-col overflow-hidden bg-primary">
      {/* صورة طاولة الدراسة ورا البرتقالي، وفوقها طبقة برتقالي شفافة حتى يضل البرتقالي بس أخف ويبيّن اللوغو */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top)+16rem)] bg-[url(/auth/study-desk.webp)] bg-cover bg-center transition-opacity duration-500 motion-reduce:transition-none',
          keyboardOpen && 'opacity-0',
        )}
      >
        <div className="absolute inset-0 bg-primary/55" />
      </div>

      {/* الكيبورد مفتوح: اللوغو والبرتقالي بيختفوا بهدوء، والورقة بتاخد الشاشة */}
      <header
        className={cn(
          'relative flex items-end justify-center px-6 transition-[padding] duration-500 ease-out motion-reduce:transition-none',
          keyboardOpen
            ? 'pt-[env(safe-area-inset-top)]'
            : 'pt-[calc(env(safe-area-inset-top)+20px)] short:pt-[calc(env(safe-area-inset-top)+10px)]',
        )}
      >
        {/* لوغو ZEDNi بالكريمي مباشرة عالبرتقالي (نقطة الـ i حبر لأن البرتقالي ما بيبيّن عالبرتقالي)، كبير وبالنص (بلا ورقة ولا لزيقات)؛ مع الكيبورد بيختفي والمساحة بتنطوي */}
        <div
          aria-hidden={keyboardOpen}
          className={cn(
            'grid w-full place-items-center transition-[height,opacity] duration-500 ease-out motion-reduce:transition-none',
            keyboardOpen ? 'h-0 opacity-0' : 'h-48 short:h-32',
          )}
        >
          <ZedniLogo color="#F4F0E6" dot="#FE5D2B" dotRing="#F4F0E6" dropDot delay={350} className="w-[64%] max-w-80 overflow-visible" />
        </div>
      </header>

      {/* overflow-y-auto احتياط بس لما يفتح الكيبورد؛ بالوضع العادي كل شي بيساع بلا سكرول */}
      <div
        className={cn(
          'relative flex min-h-0 flex-1 flex-col transition-[margin] duration-500 ease-out motion-reduce:transition-none',
          keyboardOpen ? 'mt-0' : '-mt-4',
        )}
      >
        {/* شريط لاصق أعلى الورقة من طرف اللوغو */}
        <span
          className={cn(
            'tape absolute -top-3 end-12 z-10 h-7 w-24 -rotate-[4deg] transition-opacity duration-300 motion-reduce:transition-none',
            keyboardOpen && 'opacity-0',
          )}
        />
        <div
          className={cn(
            'flex min-h-0 flex-1 flex-col overflow-y-auto bg-paper px-6 pt-7 pb-[calc(env(safe-area-inset-bottom)+20px)] text-ink transition-[border-radius] duration-500 ease-out motion-reduce:transition-none short:pt-5 short:pb-[calc(env(safe-area-inset-bottom)+14px)]',
            keyboardOpen ? 'rounded-t-none' : 'rounded-t-3xl shadow-[0_-6px_18px_rgb(0_0_0/0.15)]',
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

