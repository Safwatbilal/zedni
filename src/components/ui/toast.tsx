import type { ReactNode } from 'react'
import { Toast as ToastPrimitive } from '@base-ui/react/toast'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { cn } from '@/lib/utils'

// Same toast as student (components/ui/toast.tsx, Base UI): a rounded card that slides up from the bottom and
// stacks; icons from IconRenderer instead of lucide. `toast.success(title, { description })` from anywhere.

const toastManager = ToastPrimitive.createToastManager()

type ToastOptions = Omit<Parameters<typeof toastManager.add>[0], 'title' | 'type'>

export const toast = Object.assign(toastManager, {
  success: (title: ReactNode, options?: ToastOptions) => toastManager.add({ ...options, title, type: 'success' }),
  error: (title: ReactNode, options?: ToastOptions) => toastManager.add({ ...options, title, type: 'error' }),
  info: (title: ReactNode, options?: ToastOptions) => toastManager.add({ ...options, title, type: 'info' }),
})

function ToastIcon({ type }: { type: string | undefined }) {
  if (type === 'success') return <IconRenderer name="tick_outlined" width={18} height={18} className="shrink-0 text-good" />
  if (type === 'error') return <IconRenderer name="warning_outlined" width={18} height={18} className="shrink-0 text-bad" />
  if (type === 'info') return <IconRenderer name="info_outlined" width={18} height={18} className="shrink-0 text-primary" />
  return null
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return toasts.map((item) => (
    <ToastPrimitive.Root
      key={item.id}
      toast={item}
      className={cn(
        'group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-2xl border border-rule bg-card text-ink shadow-lg will-change-transform outline-none select-none',
        '[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]',
        'h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]',
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        'data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]',
        'data-limited:opacity-0 data-starting-style:[transform:translateY(150%)]',
        '[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]',
        'data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]',
        'data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]',
        'data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]',
      )}
    >
      <ToastPrimitive.Content className="flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 data-behind:opacity-0 data-expanded:opacity-100">
        <ToastIcon type={item.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastPrimitive.Title className="text-sm font-black" />
          <ToastPrimitive.Description className="text-[13px] font-bold text-ink-3" />
        </div>
        <ToastPrimitive.Close aria-label="إغلاق" className="grid size-7 shrink-0 place-items-center rounded-full text-ink-3">
          <IconRenderer name="close_outlined" width={14} height={14} />
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  ))
}

/** Mounted once around the app (main.tsx) */
export function Toaster({ children }: { children: ReactNode }) {
  return (
    <ToastPrimitive.Provider toastManager={toast}>
      {children}
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport className="pointer-events-none fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+16px)] z-5000 mx-auto w-auto max-w-sm outline-none">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  )
}
