import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { EXAM_TOTAL } from '@/module/exam/build'
import { useMathLevel, WEAK } from '@/module/exam/level'
import { READY_SUBJECTS, SUBJECTS_BY_GRADE } from '@/module/home/data'
import { useHomeStore, useOwned } from '@/module/home/store'
import { LESSONS } from '@/module/lesson/content'

// /level — تبويب «مستواي» لكل المواد سوا:
//   كرت لكل مادة جاهزة: الدرجة المتوقعة (أو «حلّ نموذجاً») ← تفاصيلها جوّا المادة
//   الدروس الضعيفة من كل المواد، و«صحّح أخطاءك»
export default function LevelAll() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const owned = useOwned()
  const math = useMathLevel()
  // كل مواد الصف متل الرئيسية: الجاهزة أول، وبعدها اللي لسا «قريباً»
  const isReady = (id: string) => !!READY_SUBJECTS[grade]?.some((r) => r === id)
  const subjects = [...SUBJECTS_BY_GRADE[grade]].sort((a, b) => Number(isReady(b.id)) - Number(isReady(a.id)))
  const weak = math.weak.slice(0, 5).map((id) => ({ id, subject: 'math' as const, pct: math.pctOf(id) ?? 0 }))
  const mathUnits = math.units.filter((u) => u.pct !== undefined)
  const mastery = mathUnits.length ? mathUnits.reduce((s, u) => s + u.pct!, 0) / mathUnits.length : undefined

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('nav.level')} back={false} />

      <section className="px-4 pt-5">
        <h3 className="mb-3 text-[17px] font-black">{t('level.bySubject')}</h3>
        <ul className="flex flex-col gap-3">
          {subjects.map((s) => {
            const isMath = s.id === 'math'
            const mine = owned.includes(s.id)
            if (!isReady(s.id))
              return (
                <li key={s.id} className="flex items-center gap-3 rounded-2xl bg-sheet-card p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-muted text-ink-3">
                    <IconRenderer name={s.icon} width={26} height={26} />
                  </span>
                  <span className="min-w-0 flex-1 text-[16px] font-black text-ink-2">{t(`subjects.${s.id}`)}</span>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-bold text-ink-3">{t('home.soonChip')}</span>
                </li>
              )
            // الرياضيات بلا درجة لسا: ما منطلّع «— / 600»، بس الجملة اللي بتقول كيف تطلع
            const score = isMath && mine && math.predicted !== undefined && math.predicted !== null
            return (
              <li key={s.id}>
                <Link
                  to={isMath && mine ? '/subject/math/level' : `/subject/${s.id}`}
                  className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-sheet-card active:scale-[0.99]"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-soft ring-1 ring-soft-edge text-primary">
                    <IconRenderer name={s.icon} width={26} height={26} />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[16px] font-black">{t(`subjects.${s.id}`)}</span>
                    <span className="mt-1 block text-[13px] text-ink-3">
                      {!mine
                        ? t('level.notSubscribed')
                        : isMath && mastery !== undefined
                          ? t('level.mastery', { pct: Math.round(mastery * 100) })
                          : isMath
                            ? t('level.noData')
                            : t('level.soonSubject')}
                    </span>
                  </span>
                  {score && (
                    <span className="shrink-0 text-end leading-none">
                      <span className="block text-2xl font-black tabular-nums" dir="ltr">
                        {math.predicted}
                      </span>
                      <span className="mt-1 block text-[11px] font-bold text-ink-3" dir="ltr">
                        / {EXAM_TOTAL}
                      </span>
                    </span>
                  )}
                  <IconRenderer name="arrow_left_outlined" width={18} height={18} className="shrink-0 text-ink-3" />
                </Link>
              </li>
            )
          })}
        </ul>
        <p className="px-1 pt-2 text-xs text-ink-3">{t('level.predictedNote')}</p>
      </section>

      <section className="px-4 pt-6">
        <h3 className="mb-3 text-[17px] font-black">{t('level.weak')}</h3>
        {weak.length === 0 ? (
          <p className="rounded-2xl bg-sheet-card p-4 text-sm text-ink-3">{math.hasData ? t('level.noWeak') : t('level.noData')}</p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {weak.map((w) => (
              <li key={w.id} className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sheet-card">
                <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl text-sm font-black tabular-nums', w.pct < WEAK && 'bg-bad-soft text-bad')}>
                  {Math.round(w.pct * 100)}%
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate font-black">{LESSONS[w.id].title}</span>
                  <span className="mt-0.5 block text-xs text-ink-3">{t(`subjects.${w.subject}`)}</span>
                </span>
                <Link to={`/lesson/${w.id}`} className="shrink-0 rounded-xl bg-primary px-3 py-2 text-sm font-black text-white active:scale-95">
                  {t('level.practice')}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {math.mistakesCount > 0 && (
          <Link to="/mistakes" className="mt-3 flex h-12 items-center justify-center rounded-2xl border-2 border-primary text-[15px] font-black text-primary active:scale-[0.98]">
            {t('level.fixMistakes', { n: math.mistakesCount })}
          </Link>
        )}
      </section>
    </main>
  )
}
