import { IconRenderer } from '@/assets/icons/iconRenderer'
import type { iconName } from '@/assets/icons/iconRenderer/types'
import { useT } from '@/lib/i18n'

const CONFETTI = ['#dd451d', '#2f6fb5', '#3f9a30', '#c9851a', '#0b0e12']

// آخر القسم: إيبو مع قصاصات ملوّنة، كلمة حسب الدرجة، والدرجة متل الامتحان (X من Y) + الإجابات الصحيحة + الوقت
export default function SectionDone({
  heading,
  title,
  scoreLabel,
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
  const pct = max ? (score / max) * 100 : 100
  const cheer = pct >= 90 ? 'lesson.cheerTop' : pct >= 70 ? 'lesson.cheerGood' : 'lesson.cheerKeep'
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

  const stats: { icon: iconName; value: string; label: string; color: string }[] = [
    { icon: 'tick_outlined', value: String(right), label: t('lesson.rightAnswers'), color: '#3f9a30' },
    {
      icon: 'time_outlined',
      value: time,
      label: limit ? t('lesson.timeOf', { min: Math.round(limit / 60) }) : t('lesson.time'),
      color: limit ? (seconds <= limit ? '#3f9a30' : '#b8361d') : '#2f6fb5',
    },
  ]

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden px-5 pb-[calc(env(safe-area-inset-bottom)+16px)]">
      {/* قصاصات بتنزل */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={i}
            className="absolute top-0 block h-3 w-2 rounded-sm"
            style={{
              left: `${(i * 37) % 100}%`,
              background: CONFETTI[i % CONFETTI.length],
              animation: `confetti ${2.2 + (i % 5) * 0.35}s ${(i % 7) * 0.15}s ease-in both`,
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center text-center">
        <div className="relative">
          <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-2xl bg-sheet-card px-4 py-2 text-[16px] font-black whitespace-nowrap shadow-sheet-card">
            {t(cheer)}
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-sheet-card" />
          </span>
          <span className="mt-12 grid size-32 animate-[pop_0.4s_ease-out] place-items-center rounded-full bg-primary/10 text-primary">
            <IconRenderer name="star_filled" width={64} height={64} />
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-black">{heading ?? t('lesson.sectionDone')}</h2>
        <p className="mt-0.5 text-ink-3">{title}</p>

        {/* الدرجة متل ورقة الامتحان */}
        <div className="mt-5 w-full rounded-2xl border-2 border-primary bg-sheet-card px-4 py-3 shadow-sheet-card" style={{ animation: 'pop 0.3s 0.1s ease-out both' }}>
          <p className="text-sm font-bold text-ink-3">{scoreLabel ?? t('lesson.yourScore')}</p>
          <p className="mt-0.5 text-[34px] leading-tight font-black text-primary">
            {score} <span className="text-xl text-ink-3">{t('lesson.outOf', { max })}</span>
          </p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-locked">
            <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="mt-2.5 grid w-full grid-cols-2 gap-2.5">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 rounded-2xl border-2 bg-sheet-card px-2 py-3 shadow-sheet-card"
              style={{ borderColor: s.color, animation: `pop 0.3s ${0.15 + i * 0.12}s ease-out both` }}
            >
              <IconRenderer name={s.icon} width={22} height={22} style={{ color: s.color }} />
              <span dir="ltr" className="text-2xl font-black" style={{ color: s.color }}>
                {s.value}
              </span>
              <span className="text-xs font-bold text-ink-3">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex flex-col gap-2.5">
        {next && (
          <button
            type="button"
            onClick={next.go}
            className="h-14 w-full rounded-2xl bg-primary text-lg font-black text-white shadow-[0_4px_0_#b8361d] active:translate-y-0.5"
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
