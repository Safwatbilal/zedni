import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { LESSONS } from '@/module/lesson/content'
import { useProgress } from '@/module/lesson/progress'
import { EXAM_DATE } from '../data'
import { daysUntil, todayPlan } from '../plan'
import { useHomeStore, useOwned } from '../store'

// عدّاد أيام الفحص + خطة اليوم: «باقي 171 يوماً، اليوم عليك هالدرس».
// الخطة بس للمشترك بالرياضيات؛ غير المشترك بيشوف العدّاد بس.
export default function ExamPlan() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const sections = useProgress((s) => s.sections)
  const owned = useOwned().includes('math') && grade === 'ninth'
  const days = daysUntil(EXAM_DATE[grade])
  const plan = owned ? todayPlan(sections, days) : null
  const doneCount = plan?.items.filter((i) => i.done).length ?? 0

  return (
    <section className="px-4 pt-6">
      <div className="overflow-hidden rounded-3xl bg-sheet-card shadow-sheet-card">
        {/* العدّاد: أيام · ساعات · دقائق · ثواني */}
        <div className="p-4">
          <p className="text-[15px] font-black">{t('plan.countdown', { grade: t(`grades.${grade}`) })}</p>
          <Countdown to={EXAM_DATE[grade]} />
          <p className="mt-2.5 text-xs leading-snug text-ink-3">
            {plan ? t('plan.pace', { perDay: plan.perDay, remaining: plan.remaining }) : t('plan.examDate')}
          </p>
        </div>

        {/* خطة اليوم */}
        {plan && plan.items.length > 0 && (
          <div className="border-t border-rule/50 px-4 pt-3 pb-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-black">{t('plan.today')}</p>
              <p className="text-xs font-bold text-primary tabular-nums">
                {doneCount}/{plan.items.length}
              </p>
            </div>
            <ul className="mt-2 flex flex-col gap-2">
              {plan.items.map(({ id, done }) => (
                <li key={id}>
                  <Link
                    to={`/lesson/${id}`}
                    className={cn('flex items-center gap-2.5 rounded-xl bg-surface px-3 py-2.5 transition active:scale-[0.98]', done && 'opacity-70')}
                  >
                    <span
                      className={cn(
                        'grid size-6 shrink-0 place-items-center rounded-full border-2',
                        done ? 'border-primary bg-primary text-primary-foreground' : 'border-rule',
                      )}
                    >
                      {done && <IconRenderer name="tick_outlined" width={14} height={14} />}
                    </span>
                    <span className={cn('min-w-0 flex-1 truncate text-sm font-bold', done && 'line-through')}>{LESSONS[id].title}</span>
                    <IconRenderer name="arrow_left_outlined" width={16} height={16} className="shrink-0 text-ink-3" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

// معكوسة (طلب المستخدم): الثواني أول خانة على اليمين، والأيام آخر خانة على اليسار
const UNITS = ['seconds', 'minutes', 'hours', 'days'] as const

// العدّاد لحاله (بيتحدّث كل ثانية بلا ما يعيد رسم الخطة كلها)
function Countdown({ to }: { to: string }) {
  const t = useT()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = Math.max(0, Math.floor((new Date(to).getTime() - now) / 1000))
  const values = { days: Math.floor(left / 86400), hours: Math.floor(left / 3600) % 24, minutes: Math.floor(left / 60) % 60, seconds: left % 60 }
  return (
    <div className="mt-3 grid grid-cols-4 gap-2" role="timer" aria-live="off">
      {UNITS.map((u) => (
        <div key={u} className="rounded-2xl bg-surface py-2.5 text-center">
          <span className="block text-2xl leading-none font-black text-primary tabular-nums">
            {u === 'days' ? values[u] : String(values[u]).padStart(2, '0')}
          </span>
          <span className="mt-1 block text-[11px] font-bold text-ink-3">{t(`plan.units.${u}`)}</span>
        </div>
      ))}
    </div>
  )
}
