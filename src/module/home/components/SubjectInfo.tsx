import { useEffect } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useBackClose } from '@/hooks/use-back-button'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { paperSubject } from '@/module/lesson/paper-subjects'
import { MATH_BOOKS, READY_SUBJECTS, SUBJECTS_BY_GRADE, type SubjectId } from '../data'
import { useSubjectInfo } from '../info-store'
import { useHomeStore } from '../store'
import { MATH_FEATURES, STEPS } from './SubjectIntro'

/**
 * زر ⓘ: بيفتح معلومات المادة. tone="light" = بهيدر الصفحة (بيبيّن «اكبس هون» بأول دخلة)؛ اللون برتقالي بالحالتين.
 * لحد ما يفتحه الطالب أول مرة: بينبض بحلقة، وجنبه (بالهيدر) كلمة صغيرة «ما هي المادة؟» كرمال يحس إنه لازم يكبسه.
 */
export function InfoButton({ id, tone = 'dark', className }: { id: SubjectId; tone?: 'dark' | 'light'; className?: string }) {
  const t = useT()
  const show = useSubjectInfo((s) => s.show)
  const grade = useHomeStore((s) => s.grade)
  // النبض لزر واحد بس: أول مادة جاهزة، لحد ما يفتح الطالب أي لوحة (بعدها بيعرف شو هالزر). كانوا 3 عم ينبضوا سوا
  const seenAny = useSubjectInfo((s) => s.seen.length > 0)
  // Pulses only inside the subject page (tone light); on the home lists the button stays still (2026-12-16)
  const fresh = tone === 'light' && !seenAny && READY_SUBJECTS[grade]?.[0] === id
  return (
    <button
      type="button"
      aria-label={t('home.intro.info')}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        show(id)
      }}
      className={cn(
        'relative flex h-10 shrink-0 items-center gap-1 rounded-full transition active:scale-90',
        fresh && tone === 'light' ? 'bg-soft ring-1 ring-soft-edge ps-3 pe-1.5' : 'w-10 justify-center',
        'text-primary active:bg-soft',
        className,
      )}
    >
      {fresh && tone === 'light' && <span className="text-[13px] font-black">{t('home.intro.tapHint')}</span>}
      <span className="relative grid size-7 place-items-center">
        {fresh && <span aria-hidden className={cn('absolute inset-0 animate-ping rounded-full', 'bg-primary/40')} />}
        <IconRenderer name="info_outlined" width={22} height={22} className="relative" />
      </span>
    </button>
  )
}

/** أول دخلة على أول مادة جاهزة بس: اللوحة بتنفتح لحالها مرة وحدة بالتطبيق كله (مو بكل مادة) */
export function useAutoSubjectInfo(id: SubjectId, ready: boolean) {
  const seen = useSubjectInfo((s) => s.seen.length > 0)
  const show = useSubjectInfo((s) => s.show)
  useEffect(() => {
    if (ready && !seen) {
      const tm = setTimeout(() => show(id), 450)
      return () => clearTimeout(tm)
    }
  }, [id, ready, seen, show])
}

// لوحة من تحت بلا سكرول قدر الإمكان: المادة بجملة، ميزاتها (شبكة 2×3 مضغوطة)، وكيف تدرس فيها (4 خطوات بصف واحد)، وزر «فهمت».
export default function SubjectInfoSheet() {
  const t = useT()
  const { id, close } = useSubjectInfo()
  useBackClose(!!id, close)
  const grade = useHomeStore((s) => s.grade)

  useEffect(() => {
    if (!id) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [id, close])

  const subject = id ? SUBJECTS_BY_GRADE[grade].find((s) => s.id === id) : undefined
  if (!subject) return null
  const ready = !!READY_SUBJECTS[grade]?.includes(subject.id)
  const isMath = ready && subject.id === 'math'
  const units = MATH_BOOKS.reduce((n, b) => n + b.units.length, 0)
  const lessons = MATH_BOOKS.reduce((n, b) => n + b.units.reduce((m, u) => m + u.lessons, 0), 0)

  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('home.intro.info')}>
      <button type="button" aria-label={t('home.close')} onClick={close} className="absolute inset-0 animate-[fade-in_0.2s_ease-out] bg-black/40" />
      <div className="relative max-h-[92dvh] w-full sheet-panel animate-[sheet-up_0.4s_cubic-bezier(0.2,0.9,0.3,1)] overflow-y-auto rounded-t-3xl bg-card px-4 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+14px)] text-ink">
        <span className="mx-auto mb-3 block h-1.5 w-12 rounded-full bg-rule" />

        {/* المادة */}
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-soft ring-1 ring-soft-edge text-primary">
            <IconRenderer name={subject.icon} width={26} height={26} />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <h2 className="text-xl font-black">{t(`subjects.${subject.id}`)}</h2>
            <p className="mt-0.5 text-[13px] text-ink-3">{isMath ? t('home.intro.mathStats', { units, lessons }) : ready ? t('home.intro.unitsStats', { units: paperSubject(subject.id)?.units.length ?? 0 }) : t('home.intro.soonText')}</p>
          </div>
          <button type="button" aria-label={t('home.close')} onClick={close} className="grid size-9 shrink-0 place-items-center rounded-full bg-sheet-card text-ink-2">
            <IconRenderer name="close_outlined" width={18} height={18} />
          </button>
        </div>
        <p className="mt-3 rounded-2xl bg-soft ring-1 ring-soft-edge px-3 py-2.5 text-[14px] leading-6 font-bold text-ink-2">{t('home.intro.lead')}</p>

        {/* ماذا تجد فيها؟ */}
        {isMath && (
          <>
            <h3 className="mt-4 mb-2 text-[15px] font-black">{t('home.intro.whatTitle')}</h3>
            <ul className="grid grid-cols-2 gap-2">
              {MATH_FEATURES.map((f) => (
                <li key={f.key} className="flex gap-2 rounded-xl bg-sheet-card p-2.5">
                  <IconRenderer name={f.icon} width={20} height={20} className="mt-0.5 shrink-0 text-primary" />
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13px] font-black">{t(`home.intro.features.${f.key}.title`)}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-ink-3">{t(`home.intro.features.${f.key}.text`)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* كيف تدرس فيها؟ أربع خطوات بصف واحد مع خط بينها */}
        <h3 className="mt-4 mb-2 text-[15px] font-black">{t('home.intro.howTitle')}</h3>
        <ol className="relative grid grid-cols-4 gap-1.5">
          <span aria-hidden className="absolute inset-x-[12%] top-4 h-0.5 bg-primary/20" />
          {STEPS.map((s, i) => (
            <li key={s} className="relative flex flex-col items-center text-center">
              <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-black text-primary-foreground ring-4 ring-card">{i + 1}</span>
              {/* العنوان بس: الشرح الصغير تحت كل خطوة كان خط 10px وما حدا بيقراه */}
              <span className="mt-1.5 text-[12px] leading-tight font-black">{t(`home.intro.steps.${s}.title`)}</span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={close}
          className="mt-4 h-12 w-full rounded-2xl bg-primary text-[16px] font-black text-white shadow-[0_3px_0_rgb(0_0_0/0.15)] active:translate-y-0.5"
        >
          {t('home.intro.gotIt')}
        </button>
      </div>
    </div>
  )
}
