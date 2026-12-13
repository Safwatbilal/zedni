import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useScrolled } from '@/hooks/use-scrolled'
import { cn } from '@/lib/utils'

// شريط أبيض لازق فوق بصفحات جوّا التطبيق (نفس هيدر الرئيسية ولاصقه): رجوع + عنوان
// back={false}: لصفحات التبويبات (ما في رجوع)
// action: زر بآخر الهيدر (متل ⓘ معلومات المادة)
export default function PageHeader({ title, icon, back = true, action }: { title: ReactNode; icon?: ReactNode; back?: boolean; action?: ReactNode }) {
  const t = useT()
  const navigate = useNavigate()
  const scrolled = useScrolled()
  return (
    <header className={cn(
        'app-header gap-2 text-ink transition-[background-color,box-shadow,backdrop-filter,height] duration-300',
        scrolled ? 'header-glass' : 'bg-card shadow-[0_4px_12px_rgb(0_0_0/0.06)]',
      )}
      // وقت السكرول بيصغر من 68 لـ 56 حتى ياخد مساحة أقل
      style={{ height: `calc(env(safe-area-inset-top) + ${scrolled ? 56 : 68}px)` }}
      >
      {back && (
      <button type="button" onClick={() => navigate(-1)} aria-label={t('common.back')} className="-ms-2 grid size-11 shrink-0 place-items-center rounded-full">
        <IconRenderer name="arrow2_right_outlined" width={24} height={24} />
      </button>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <h1 className={`min-w-0 truncate text-xl font-black ${back ? '' : 'px-2 py-1.5'}`}>{title}</h1>
      {action && <span className="ms-auto shrink-0">{action}</span>}

      {/* شريط لاصق على حافة الهيدر التحتانية: بأول الصفحة بس، وبيختفي وقت السكرول */}
      <span aria-hidden className={cn('tape absolute -bottom-3 end-10 h-6 w-20 rotate-[3deg] transition-opacity duration-300', scrolled && 'opacity-0')} />
    </header>
  )
}
