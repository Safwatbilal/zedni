import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import type { Paper } from '@/module/exam/paper'
import { ExamRunner } from '@/pages/ExamRun'
import { MATH_QUESTIONS, partShape, type MathQuestion } from '../content/math-exam'
import { shuffleOptions, type Entry } from '../practice'
import { ROUND, useRounds } from '../rounds'
import { RunShell } from './ItemView'
import SectionRun from './SectionRun'

// قسم رياضيات (اختر، أكمل، التمرينات، المسائل) من درس أو من «تدرّب»: أول شي الطالب بيختار
//   «نموذج امتحاني»: أسئلة بعدد الورقة (9 يختار 7 …) عشوائية كل مرة، بوقت القسم بالامتحان وبلا شرح، وبالآخر مراجعة
//   «تدريب»: كل أسئلة القسم بترتيب الكتاب، جولات من 10، بلا وقت ومع الشرح، والتقدّم محفوظ

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

/** ورقة بجزء واحد من أسئلة عشوائية من القسم، بشكل الورقة الرسمية */
function partPaper(q: MathQuestion, entries: Entry[], label: string): Paper {
  const shape = partShape(q.n, entries.length)
  const picked = shuffle(entries).slice(0, shape.count)
  return {
    id: `part-${q.n}`,
    year: 2026,
    label,
    minutes: shape.minutes,
    total: shape.choose * shape.marks,
    parts: [
      {
        title: `${q.label}: ${q.title}`,
        choose: shape.choose < shape.count ? shape.choose : undefined,
        questions: picked.map((e, i) => ({ title: `السؤال ${i + 1}`, marks: shape.marks, lessons: [e.ref.lessonId], items: [shuffleOptions(e.item)] })),
      },
    ],
  }
}

export default function PartRun({
  n,
  entries,
  roundKey,
  closeTo,
  label,
  onPass,
}: {
  /** رقم قسم الورقة 1–4 */
  n: number
  /** كل أسئلة القسم بترتيب الكتاب */
  entries: Entry[]
  /** مفتاح حفظ الجولات */
  roundKey: string
  closeTo: string
  /** اسم النطاق للنموذج (اسم الدرس أو الوحدات) */
  label: string
  /** خلص مرور كامل على كل الأسئلة بالتدريب (للدرس: القسم بينحسب منتهي) */
  onPass?: (score: number, max: number) => void
}) {
  const t = useT()
  const navigate = useNavigate()
  const q = MATH_QUESTIONS.find((x) => x.n === n)!
  const pass = useRounds((s) => s.by[roundKey]) ?? { at: 0, score: 0, max: 0 }
  const advance = useRounds((s) => s.advance)
  const [mode, setMode] = useState<'pick' | 'exam' | 'practice'>('pick')
  const [run, setRun] = useState(0) // بيتغيّر = نموذج/جولة جديدة
  const [paper, setPaper] = useState<Paper | null>(null)
  const [round, setRound] = useState<Entry[]>([])

  const total = entries.length
  const rounds = Math.ceil(total / ROUND)
  const shape = partShape(n, total)

  const startExam = () => {
    setPaper(partPaper(q, entries, label))
    setRun((r) => r + 1)
    setMode('exam')
  }
  const startRound = (at: number) => {
    const slice = entries.slice(at, at + ROUND)
    // «اختر» جوّا الجولة مخلوط، والباقي بترتيب الكتاب
    setRound(n === 1 ? shuffle(slice).map((e) => ({ ...e, item: shuffleOptions(e.item) })) : slice)
    setRun((r) => r + 1)
    setMode('practice')
  }

  if (mode === 'exam' && paper)
    return (
      <ExamRunner
        key={run}
        paper={paper}
        back={closeTo}
        onSave={() => {}}
        backLabel={t('mathExam.mode.back')}
        again={{ label: t('mathExam.mode.again'), go: startExam }}
      />
    )

  if (mode === 'practice') {
    const at = useRounds.getState().by[roundKey]?.at ?? 0
    const r = Math.floor(at / ROUND) + 1
    return (
      <SectionRun
        key={run}
        entries={round}
        title={q.label}
        extra={() => <p className="truncate text-xs font-bold text-ink-3">{t('mathExam.mode.roundOf', { r, n: rounds })} · {q.title}</p>}
        closeTo={closeTo}
        onFinish={(score, max) => {
          const done = advance(roundKey, total, score, max)
          if (done) onPass?.(done.score, done.max)
        }}
        next={{ label: t('mathExam.mode.nextRound'), go: () => startRound(useRounds.getState().by[roundKey]?.at ?? 0) }}
        onBack={() => setMode('pick')}
      />
    )
  }

  // اختيار الطريقة
  const r = Math.floor(pass.at / ROUND) + 1
  return (
    <RunShell progress={0} closeTo={closeTo}>
      <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+16px)]">
        <p className="text-sm font-black text-primary">{q.label}</p>
        <h2 className="mt-1 text-[24px] leading-tight font-black">{q.title}</h2>
        <p className="mt-2 text-[14px] leading-6 text-ink-2">{t(`mathExam.intro.exam${n}`)}</p>

        <h3 className="mt-6 text-[17px] font-black">{t('mathExam.mode.pickTitle')}</h3>
        <div className="mt-3 flex flex-col gap-3">
          <button type="button" onClick={startExam} className="flex items-start gap-3 rounded-2xl bg-accent p-4 text-start ring-1 ring-primary/20 active:scale-[0.98]">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-primary ring-1 ring-primary/20">
              <IconRenderer name="time_outlined" width={24} height={24} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[17px] font-black">{t('mathExam.mode.examTitle')}</span>
              <span className="mt-1 block text-[13.5px] font-bold text-primary">
                {shape.choose < shape.count
                  ? t('mathExam.mode.examShape', { count: shape.count, choose: shape.choose, min: shape.minutes })
                  : t('mathExam.mode.examShapeAll', { count: shape.count, min: shape.minutes })}
              </span>
              <span className="mt-1 block text-[13px] leading-snug text-ink-3">{t('mathExam.mode.examText')}</span>
            </span>
          </button>

          <button type="button" onClick={() => startRound(pass.at)} className="flex items-start gap-3 rounded-2xl bg-sheet-card p-4 text-start shadow-sheet-card active:scale-[0.98]">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-primary ring-1 ring-primary/20">
              <IconRenderer name="edit_outlined" width={24} height={24} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[17px] font-black">{t('mathExam.mode.practiceTitle')}</span>
              <span className="mt-1 block text-[13.5px] font-bold text-primary">
                {rounds > 1 ? t('mathExam.mode.practiceShape', { total, rounds }) : t('mathExam.mode.practiceShapeOne', { total })}
              </span>
              <span className="mt-1 block text-[13px] leading-snug text-ink-3">{t(rounds > 1 ? 'mathExam.mode.practiceText' : 'mathExam.mode.practiceTextOne')}</span>
              {rounds > 1 && (
                <>
                  <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-ink/8">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max((pass.at / total) * 100, 3)}%` }} />
                  </span>
                  <span className="mt-1.5 block text-[12.5px] font-bold text-ink-2">
                    {pass.at ? t('mathExam.mode.continueRound', { r, n: rounds, done: pass.at, total }) : t('mathExam.mode.startRound', { r, n: rounds })}
                  </span>
                </>
              )}
            </span>
          </button>
        </div>
        <button type="button" onClick={() => navigate(closeTo, { replace: true })} className="mt-auto pt-6 text-center text-sm font-bold text-ink-3">
          {t('mathExam.mode.back')}
        </button>
      </div>
    </RunShell>
  )
}
