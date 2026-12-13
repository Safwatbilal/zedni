import { useState } from 'react'
import { useT } from '@/lib/i18n'
import type { Paper } from '@/module/exam/paper'
import { ExamRunner } from '@/pages/ExamRun'
import { MATH_QUESTIONS, partShape, type MathQuestion } from '../content/math-exam'
import { shuffleOptions, type Entry } from '../practice'
import { ROUND, useRounds } from '../rounds'
import ModePick from './ModePick'
import SheetRun from './SheetRun'

// قسم رياضيات (اختر، أكمل، التمرينات، المسائل) من درس أو من «تدرّب»: أول شي الطالب بيختار
//   «امتحن نفسك»: أسئلة بعدد الورقة (9 يختار 7 …) عشوائية كل مرة، بوقت القسم بالامتحان وبلا شرح، وبالآخر مراجعة
//   «تدرّب»: كل أسئلة القسم بترتيب الكتاب، جولات من 10، بلا وقت ومع الشرح، والتقدّم محفوظ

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
        backLabel={t('mode.back')}
        again={{ label: t('mode.again'), go: startExam }}
      />
    )

  if (mode === 'practice') {
    const at = useRounds.getState().by[roundKey]?.at ?? 0
    const r = Math.floor(at / ROUND) + 1
    return (
      <SheetRun
        key={run}
        entries={round}
        title={q.label}
        extra={`${t('mathExam.mode.roundOf', { r, n: rounds })} · ${q.title}`}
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

  // اختيار الطريقة: «تدرّب» أو «امتحن نفسك»
  const r = Math.floor(pass.at / ROUND) + 1
  return (
    <ModePick
      kicker={q.label}
      title={q.title}
      intro={t(`mathExam.intro.exam${n}`)}
      closeTo={closeTo}
      practice={{ shape: rounds > 1 ? t('mathExam.mode.practiceShape', { total, rounds }) : t('mathExam.mode.practiceShapeOne', { total }), go: () => startRound(pass.at) }}
      exam={{
        shape:
          shape.choose < shape.count
            ? t('mathExam.mode.examShape', { count: shape.count, choose: shape.choose, min: shape.minutes })
            : t('mathExam.mode.examShapeAll', { count: shape.count, min: shape.minutes }),
        go: startExam,
      }}
      progress={rounds > 1 ? { pct: pass.at / total, label: pass.at ? t('mathExam.mode.continueRound', { r, n: rounds, done: pass.at, total }) : t('mathExam.mode.startRound', { r, n: rounds }) } : undefined}
    />
  )
}
