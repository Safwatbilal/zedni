import { useGoBack } from '@/hooks/use-go-back'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { RunShell } from './ItemView'

// نفس الاختيار بكل المواد وبكل محل (قسم درس، سؤال من «تدرّب»):
//   «تدرّب»: بلا وقت، الصح والشرح فور كل جواب
//   «امتحن نفسك»: بالوقت وبلا شرح، وبالآخر الورقة مصحّحة

type Mode = {
  /** سطر الشكل: «24 سؤالاً على 3 جولات» ، «10 أسئلة · 12 دقيقة» */
  shape: string
  go: () => void
}

export default function ModePick({
  kicker,
  title,
  intro,
  closeTo,
  practice,
  exam,
  progress,
}: {
  /** فوق العنوان: «السؤال الأول» */
  kicker: string
  title: string
  intro?: string
  closeTo: string
  practice: Mode
  exam: Mode
  /** تقدّم التدريب بالجولات (الرياضيات) */
  progress?: { pct: number; label: string }
}) {
  const t = useT()
  const goBack = useGoBack()
  return (
    <RunShell closeTo={closeTo}>
      <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+16px)]">
        <p className="text-sm font-black text-primary">{kicker}</p>
        <h2 className="mt-1 text-[24px] leading-tight font-black">{title}</h2>
        {intro && <p className="mt-2 text-[14px] leading-6 text-ink-2">{intro}</p>}

        <h3 className="mt-6 text-[17px] font-black">{t('mode.pickTitle')}</h3>
        <div className="mt-3 flex flex-col gap-3">
          <button type="button" onClick={practice.go} className="flex items-start gap-3 rounded-2xl bg-card p-4 text-start shadow-sheet-card active:scale-[0.98]">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-primary ring-1 ring-soft-edge">
              <IconRenderer name="edit_outlined" width={24} height={24} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[17px] font-black">{t('mode.practice')}</span>
              <span className="mt-1 block text-[13.5px] font-bold text-primary">{practice.shape}</span>
              <span className="mt-1 block text-[13px] leading-snug text-ink-3">{t('mode.practiceText')}</span>
              {progress && (
                <>
                  <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-ink/8">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max(progress.pct * 100, 3)}%` }} />
                  </span>
                  <span className="mt-1.5 block text-[12.5px] font-bold text-ink-2">{progress.label}</span>
                </>
              )}
            </span>
          </button>

          <button type="button" onClick={exam.go} className="flex items-start gap-3 rounded-2xl bg-soft p-4 text-start ring-1 ring-soft-edge active:scale-[0.98]">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-primary ring-1 ring-soft-edge">
              <IconRenderer name="time_outlined" width={24} height={24} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[17px] font-black">{t('mode.exam')}</span>
              <span className="mt-1 block text-[13.5px] font-bold text-primary">{exam.shape}</span>
              <span className="mt-1 block text-[13px] leading-snug text-ink-3">{t('mode.examText')}</span>
            </span>
          </button>
        </div>
        <button type="button" onClick={() => goBack(closeTo)} className="mt-auto pt-6 text-center text-sm font-bold text-ink-3">
          {t('mode.back')}
        </button>
      </div>
    </RunShell>
  )
}
