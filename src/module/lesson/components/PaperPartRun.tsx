import { useState } from 'react'
import { useT } from '@/lib/i18n'
import type { Paper } from '@/module/exam/paper'
import { ExamRunner } from '@/pages/ExamRun'
import type { PaperQuestion } from '../paper-subjects'
import { shuffleOptions, type Entry } from '../practice'
import ModePick from './ModePick'
import SheetRun from './SheetRun'

// سؤال من ورقة الفحص (العلوم، الديانة، الفيزياء والكيمياء)، من درس أو من «تدرّب»: نفس اختيار الرياضيات
//   «تدرّب»: كل البنود على الورقة، 10 بكل ورقة، والصح والشرح فوراً
//   «امتحن نفسك»: بنود عشوائية بالوقت وبلا شرح، وبالآخر الورقة مصحّحة

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

const inline = (e: Entry) => e.item.kind === 'mcq' || e.item.kind === 'tf'

/** شكل «امتحن نفسك»: «اختر/صح-غلط» لحد 10 بدقيقة لكل واحد، والباقي لحد 4 بثلاث دقائق */
function shapeOf(q: PaperQuestion, entries: Entry[]) {
  const quick = entries.filter(inline).length * 2 >= entries.length
  const count = Math.min(entries.length, quick ? 10 : 4)
  const marks = Math.max(1, Math.round(q.marks / count))
  return { count, marks, minutes: count * (quick ? 1 : 3) }
}

function partPaper(q: PaperQuestion, label: string, entries: Entry[], kicker: string): Paper {
  const shape = shapeOf(q, entries)
  return {
    id: `part-${q.n}`,
    year: 2026,
    label,
    minutes: shape.minutes,
    total: shape.count * shape.marks,
    parts: [
      {
        title: `${kicker}: ${q.title}`,
        questions: shuffle(entries)
          .slice(0, shape.count)
          .map((e, i) => ({ title: `${i + 1}`, marks: shape.marks, lessons: [e.ref.lessonId], items: [shuffleOptions(e.item)] })),
      },
    ],
  }
}

export default function PaperPartRun({
  q,
  kicker,
  entries,
  label,
  closeTo,
  onFinish,
  record,
  next,
}: {
  q: PaperQuestion
  /** «السؤال الأول» */
  kicker: string
  entries: Entry[]
  /** اسم النطاق بالورقة (اسم الدرس أو الوحدات) */
  label: string
  closeTo: string
  /** خلص «تدرّب» على كل البنود (للدرس: القسم بينحسب منتهي) */
  onFinish?: (score: number, max: number) => void
  next?: { label: string; go: () => void }
  /** «امتحن نفسك» of downloaded content: sent to the backend as an exam paper (subject + units it came from) */
  record?: { subjectId: string; units: number[] }
}) {
  const t = useT()
  const [mode, setMode] = useState<'pick' | 'exam' | 'practice'>('pick')
  const [run, setRun] = useState(0)
  const [paper, setPaper] = useState<Paper | null>(null)
  const shape = shapeOf(q, entries)

  const startExam = () => {
    setPaper(partPaper(q, label, entries, kicker))
    setRun((r) => r + 1)
    setMode('exam')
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
        record={record && { ...record, partNs: [q.n] }}
      />
    )

  if (mode === 'practice')
    return <SheetRun entries={entries} title={kicker} extra={q.title} closeTo={closeTo} onFinish={onFinish} next={next} onBack={() => setMode('pick')} />

  return (
    <ModePick
      kicker={kicker}
      title={q.title}
      closeTo={closeTo}
      practice={{ shape: t('mode.count', { n: entries.length }), go: () => setMode('practice') }}
      exam={{ shape: t('mode.examShape', { n: shape.count, min: shape.minutes }), go: startExam }}
    />
  )
}
