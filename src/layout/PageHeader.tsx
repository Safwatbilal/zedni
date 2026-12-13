import { useGoBack } from '@/hooks/use-go-back'
import type { ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useScrolled } from '@/hooks/use-scrolled'
import { cn } from '@/lib/utils'

// شريط لازق فوق بصفحات جوّا التطبيق: زر رجوع مدوّر عالطرف، والعنوان بالنص، وعالطرف التاني action (أو فراغ بنفس العرض كرمال يضل العنوان بالنص).
// العنوان 3 كلمات أو أقل دايماً («الوحدة 1»، «مستواي»)؛ العنوان الطويل (اسم الوحدة/الدرس) بيروح لـ heading: سطر كبير تحت الهيدر جوّا الصفحة.
// back={false}: لصفحات التبويبات (ما في رجوع)
// action: زر بآخر الهيدر (متل ⓘ معلومات المادة)
export default function PageHeader({
  title,
  icon,
  back = true,
  action,
  heading,
}: {
  title: ReactNode
  icon?: ReactNode
  back?: boolean
  action?: ReactNode
  /** عنوان طويل جوّا الصفحة تحت الهيدر */
  heading?: ReactNode
}) {
  const t = useT()
  const goBack = useGoBack()
  const scrolled = useScrolled()
  return (
    <>
      <header className={cn('app-header items-center gap-2 text-ink', scrolled && 'header-glass')}>
        <span className="flex w-10 shrink-0 justify-start">
          {back && (
            <button
              type="button"
              onClick={() => goBack()}
              aria-label={t('common.back')}
              className="grid size-10 place-items-center rounded-full border border-border bg-card transition active:scale-95"
            >
              <IconRenderer name="arrow2_right_outlined" width={20} height={20} />
            </button>
          )}
        </span>
        <h1 className="flex min-w-0 flex-1 items-center justify-center gap-1.5 text-[17px] font-black">
          {icon && <span className="shrink-0">{icon}</span>}
          <span className="truncate">{title}</span>
        </h1>
        <span className="flex w-10 shrink-0 justify-end">{action}</span>
      </header>
      {heading && <h2 className="px-4 pt-4 text-[22px] leading-snug font-black text-ink">{heading}</h2>}
    </>
  )
}
