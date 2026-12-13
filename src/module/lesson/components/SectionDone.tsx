import { useT } from '@/lib/i18n'

// آخر القسم، بسيط: رسمة ولون حسب النسبة، والنسبة كبيرة، وتحتها الإجابات الصحيحة والوقت
//   تحت 50 زعلانين ✗ (أحمر) · 50–70 علامة استفهام (برتقالي) · 70–80 علامة استفهام (أصفر، والرقم أغمق شوي ليتقرا عالأبيض) · 80–90 ✓ (أخضر فاتح) · 90+ حفلة (أخضر)
const TIERS = [
  { from: 90, art: 'r5', color: '#2E9E44' },
  { from: 80, art: 'r4', color: '#4CB963' },
  { from: 70, art: 'r3', color: '#D9A000' },
  { from: 50, art: 'r2', color: '#EF7A1A' },
  { from: 0, art: 'r1', color: '#D92D20' },
]

export default function SectionDone({
  heading,
  title,
  score,
  max,
  right,
  seconds,
  limit,
  next,
  onBack,
  backLabel,
}: {
  /** العنوان الكبير (الافتراضي «أنهيت القسم») */
  heading?: string
  title: string
  /** فوق الرقم (الافتراضي «درجتك») */
  scoreLabel?: string
  score: number
  max: number
  right: number
  seconds: number
  /** وقت الامتحان لهالقسم (ثواني): الوقت بيتلوّن أخضر ضمنه وأحمر لو تجاوزه */
  limit?: number
  next?: { label: string; go: () => void }
  onBack: () => void
  backLabel?: string
}) {
  const t = useT()
  const pct = Math.round(max ? (score / max) * 100 : 100)
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  const tier = TIERS.find((x) => pct >= x.from)!
  const late = limit !== undefined && seconds > limit

  return (
    <div className="flex flex-1 flex-col px-5 pb-[calc(env(safe-area-inset-bottom)+16px)]">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <img src={`/result/${tier.art}.svg`} alt="" width={153} height={156} className="h-44 w-auto animate-[pop_0.4s_ease-out]" />
        <p dir="ltr" className="mt-3 text-[56px] leading-none font-black tabular-nums" style={{ color: tier.color }}>
          {pct}%
        </p>
        <h2 className="mt-3 text-[20px] font-black">{heading ?? t('lesson.sectionDone')}</h2>
        <p className="mt-0.5 text-[14px] text-ink-3">{title}</p>
        <p className="mt-4 flex items-center gap-2 text-[13px] font-bold text-ink-2">
          <span className="rounded-full border border-border px-3 py-1">{t('lesson.rightOf', { n: right })}</span>
          <span className={late ? 'rounded-full border border-bad px-3 py-1 text-bad' : 'rounded-full border border-border px-3 py-1'}>
            {t('lesson.time')} <span dir="ltr" className="tabular-nums">{time}</span>
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {next && (
          <button
            type="button"
            onClick={next.go}
            className="h-14 w-full rounded-2xl bg-primary text-lg font-black text-white active:scale-[0.98]"
          >
            {next.label}
          </button>
        )}
        <button type="button" onClick={onBack} className="h-14 w-full rounded-2xl border-2 border-ink/15 text-lg font-black text-ink">
          {backLabel ?? t('lesson.backToLesson')}
        </button>
      </div>
    </div>
  )
}
