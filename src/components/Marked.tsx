import type { ReactNode } from 'react'

// كلمة تحتها خط الماركر الأزرق (نفس Marked بـ website-next)
export default function Marked({ children }: { children: ReactNode }) {
  return (
    <span className="relative z-0 inline-block whitespace-nowrap">
      {children}
      <svg
        className="absolute -inset-x-[4%] -bottom-[0.12em] -z-10 h-[0.34em] w-[108%] overflow-visible"
        viewBox="0 0 300 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          pathLength={100}
          d="M4 12C80 7 190 6 296 9"
          className="fill-none stroke-brand [stroke-dasharray:100] [stroke-linecap:round] [stroke-width:9] [animation:pen-draw_.9s_cubic-bezier(.2,.8,.2,1)_both_.35s]"
        />
        <path
          pathLength={100}
          d="M40 19c70-3 140-4 210-2"
          className="fill-none stroke-brand opacity-85 [stroke-dasharray:100] [stroke-linecap:round] [stroke-width:5] [animation:pen-draw_.9s_cubic-bezier(.2,.8,.2,1)_both_.6s]"
        />
      </svg>
    </span>
  )
}
