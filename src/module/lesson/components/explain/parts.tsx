import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** قطعة بتطلع بإطارها */
export const Reveal = ({ show, children, className }: { show: boolean; children: ReactNode; className?: string }) =>
  show ? <div className={cn('animate-[pop_0.25s_ease-out]', className)}>{children}</div> : null

export const Card = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('rounded-2xl bg-card p-4 shadow-sheet-card', className)}>{children}</div>
)

/** خلاصة الشرح بآخر إطار */
export const Conclusion = ({ show, children, ok }: { show: boolean; children: ReactNode; ok?: boolean }) => (
  <Reveal show={show}>
    <Card className={cn('text-center text-[17px] font-black', ok ? 'bg-good-soft' : 'bg-soft ring-1 ring-soft-edge')}>{children}</Card>
  </Reveal>
)
