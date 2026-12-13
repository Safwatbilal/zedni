import { useEffect, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/** شو بيطلع قبل القسم: رأسه متل الورقة، وشرح سطرين (كيف بيجي بالامتحان، وكيف بتجاوب) */
export type IntroInfo = { label: string; title: string; exam: string; how: string }

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** شاشة قبل البدء: شو هالقسم بالامتحان، كم بند ودرجة فيه، والوقت متل الامتحان. المؤقت بيبلش بـ «ابدأ» */
export function SectionIntro({ info, count, marks, limit, onStart }: { info: IntroInfo; count: number; marks: number; limit?: number; onStart: () => void }) {
  const t = useT()
  const rows: { icon: Parameters<typeof IconRenderer>[0]['name']; text: string }[] = [
    { icon: 'certificate_outlined', text: info.exam },
    { icon: 'edit_outlined', text: info.how },
    { icon: 'test_outlined', text: t('mathExam.intro.count', { n: count, marks }) },
    ...(limit ? [{ icon: 'time_outlined' as const, text: t('mathExam.intro.time', { min: Math.round(limit / 60) }) }] : []),
  ]
  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+16px)]">
      <div className="flex-1">
        <p className="text-sm font-black text-primary">{info.label}</p>
        <h2 className="mt-1 text-[24px] leading-tight font-black">{info.title}</h2>
        <ul className="mt-5 flex flex-col gap-2.5">
          {rows.map((r) => (
            <li key={r.text} className="flex items-start gap-3 rounded-2xl bg-accent p-3.5 ring-1 ring-primary/12">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-primary ring-1 ring-primary/15">
                <IconRenderer name={r.icon} width={20} height={20} />
              </span>
              <span className="pt-1.5 text-[15px] leading-6 font-bold text-ink-2">{r.text}</span>
            </li>
          ))}
        </ul>
        {limit ? <p className="mt-3 text-[13px] text-ink-3">{t('mathExam.intro.overtime')}</p> : null}
      </div>
      <button
        type="button"
        onClick={onStart}
        className="mt-5 h-14 w-full shrink-0 rounded-2xl bg-primary text-lg font-black text-white shadow-[0_4px_0_#b8361d] active:translate-y-0.5"
      >
        {t(limit ? 'mathExam.intro.startTimed' : 'mathExam.intro.start')}
      </button>
    </div>
  )
}

/** مؤقت تنازلي بالهيدر: أحمر بآخر دقيقة، وبعد ما يخلص بيصير «+» (تجاوزت الوقت) */
export function Countdown({ startedAt, limit }: { startedAt: number; limit: number }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = limit - Math.floor((now - startedAt) / 1000)
  const over = left < 0
  return (
    <span
      dir="ltr"
      className={cn(
        'flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-sm font-black tabular-nums',
        over ? 'bg-[#b8361d] text-white' : left <= 60 ? 'bg-bad-soft text-bad' : 'bg-accent text-primary ring-1 ring-primary/15',
      )}
    >
      <IconRenderer name="time_outlined" width={15} height={15} />
      {over ? `+${mmss(-left)}` : mmss(left)}
    </span>
  )
}

/** وقت الامتحان لهالدرجات: الرياضيات 120 دقيقة لـ 600 درجة (12 ثانية للدرجة)، مقرّب لدقيقة */
export const mathTimeFor = (marks: number) => Math.max(60, Math.ceil((marks * 12) / 60) * 60)
