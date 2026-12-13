import { useState } from 'react'
import { useOnline } from '@/hooks/use-online'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useScrolled } from '@/hooks/use-scrolled'
import { cn } from '@/lib/utils'
import { useHomeStore } from '../store'
import GradeSheet from './GradeSheet'

// الشريط الأبيض فوق (كان أزرق متل BeeOrder؛ البرتقالي ما بيطغى متل student): الصف بمحل العنوان وبينكبس ليتغيّر، والإشعارات بالطرف التاني («حسابي» بالقائمة التحتانية).
// دايماً ظاهر (لازق فوق)، ووقت السكرول بيصير زجاج مغبّش (header-glass).
export default function HomeHeader() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const [sheetOpen, setSheetOpen] = useState(false)
  const online = useOnline()
  const scrolled = useScrolled()
  /** في إشعارات جديدة؟ لسا ما في إشعارات (بتجي من الباك إند بعدين) */
  const unread = false

  return (
    <>
      <header className={cn(
        'app-header justify-between gap-3 text-ink transition-[background-color,box-shadow,backdrop-filter,height] duration-300',
        scrolled ? 'header-glass' : 'bg-card shadow-[0_4px_12px_rgb(0_0_0/0.06)]',
      )}
      // وقت السكرول بيصغر من 68 لـ 56 حتى ياخد مساحة أقل
      style={{ height: `calc(env(safe-area-inset-top) + ${scrolled ? 56 : 68}px)` }}
      >
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="flex min-h-11 items-center gap-2 text-start"
          aria-haspopup="dialog"
        >
          <span className="flex flex-col leading-tight">
            <span className="flex items-center gap-1 text-[17px] font-bold">
              {t(`grades.${grade}`)}
              {/* سهم صغير رفيع بلا دائرة: بيبيّن إنو بينكبس بلا ما ينافس الكلمة، وبيقلب لفوق وقت تكون القائمة مفتوحة */}
              <IconRenderer
                name="caret_down_outlined"
                width={18}
                height={18}
                className={cn('translate-y-[2px] text-ink-2 transition-transform duration-300', sheetOpen && 'translate-y-0 rotate-180')}
              />
            </span>
          </span>
        </button>

        <div className="flex items-center gap-1">
          {/* بلا نت: التدريب شغّال عادي، بس منبيّنلو */}
          {!online && (
            <span className="me-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold">{t('home.offline')}</span>
          )}
          {/* النقطة بس لما في إشعار جديد ما انقرا */}
          <button type="button" aria-label={t('home.notifications')} className="grid size-11 place-items-center">
            <IconRenderer name={unread ? 'notification_new_outlined' : 'notification_outlined'} width={24} height={24} />
          </button>
        </div>

        {/* لوغو زدني بالحبر بنص الهيدر */}
        <img
          src="/brand/zedni-logo-en-black.svg"
          alt={t('meta.title')}
          className="pointer-events-none absolute top-[calc(env(safe-area-inset-top)+(100%-env(safe-area-inset-top))/2)] left-1/2 h-6 w-auto -translate-x-1/2 -translate-y-1/2"
        />

        {/* شريط لاصق على حافة الهيدر التحتانية: بأول الصفحة بس، وبيختفي وقت السكرول حتى ما يقعد فوق المحتوى */}
        <span aria-hidden className={cn('tape absolute -bottom-3 end-10 h-6 w-20 rotate-[3deg] transition-opacity duration-300', scrolled && 'opacity-0')} />
      </header>

      <GradeSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </>
  )
}
