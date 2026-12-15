import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { gradeRecall, type RecallResult } from '../grade'
import type { Item, Point } from '../types'
import { AnswerBox } from './AnswerInput'
import { joinText, voiceLang, type Voice } from './voice'
import MathText from './MathText'
import { CorrectCard, NumBadge, QText, SciImage, SciShell, type Graded } from './SciParts'
import { statusClass } from './sci-style'
import { ItemHead } from './shared'

type Recall = Extract<Item, { kind: 'recall' }>

/** جواب الطالب بعد التصحيح بنفس شكله (قائمة بنود): كل بند أخضر أو أحمر، والناقص رمادي */
export function RecallAnswer({ r }: { r: RecallResult }) {
  const t = useT()
  return (
    <ol className="flex flex-col gap-2">
      {r.segs.map((s, i) => (
        <li key={i} className={cn('flex items-start gap-2 rounded-2xl border-2 p-2.5 text-[16px] leading-[1.7] font-bold', statusClass(s.status))}>
          <NumBadge n={i + 1} status={s.status} />
          <span className={cn('flex-1', s.status === 'wrong' && 'line-through decoration-2')}>{s.text}</span>
        </li>
      ))}
      {Array.from({ length: r.missing }, (_, i) => (
        <li key={`m${i}`} className={cn('flex items-center gap-2 rounded-2xl border-2 border-dashed p-2.5 text-[15px] font-bold', statusClass('missing'))}>
          <NumBadge n={r.segs.length + i + 1} status="missing" />
          {t('answer.empty')}
        </li>
      ))}
    </ol>
  )
}

/** سطر «المطلوب n» إذا السؤال بيطلب بعض البنود */
export function NeedLine({ need, total }: { need?: number; total: number }) {
  const t = useT()
  if (!need || need >= total) return null
  return <p className="-mt-2 mb-3 text-[13px] font-bold text-ink-3">{t('answer.need', { n: need })}</p>
}

/** الجواب الرسمي للوحة الشرح */
export function PointsAnswer({ points }: { points: Point[] }) {
  return (
  <span className="block">
    {points.map((p, i) => (
      <span key={i} className="block">
        {points.length > 1 && `${i + 1}. `}
        <MathText text={p.text} />
      </span>
    ))}
  </span>
  )
}

// تسميع: عدّد / اذكر وظيفة / حدّد الموقع / ماذا ينتج / علّل / عرّف…
// الطالب بيكتب أو بيحكي، والتصحيح بند بند (الترتيب ما بيفرق)، والدرجة على قد البنود الصح.
export default function RecallItem({ item, onDone }: { item: Recall; onDone: (perfect: boolean) => void }) {
  const [text, setText] = useState('')
  const [result, setResult] = useState<RecallResult | null>(null)
  const [active, setActive] = useState(false)
  // الصوت بينضاف بعد اللي مكتوب
  const voice: Voice = {
    lang: voiceLang(item.q),
    begin: () => {
      const base = text
      setActive(true)
      return { apply: (spoken) => setText(joinText(base, spoken)) }
    },
    end: () => setActive(false),
  }
  const [graded, setGraded] = useState<Graded | null>(null)
  const grade = (answer: string, revealed: boolean) => {
    const r = gradeRecall(answer, item.points, item.mark, item.need)
    setResult(r)
    setGraded({ score: r.score, revealed })
  }
  return (
    <SciShell
      item={item}
      max={item.mark}
      graded={graded}
      canSend={!!text.trim()}
      onSend={() => grade(text, false)}
      onReveal={() => grade('', true)}
      answer={<PointsAnswer points={item.points} />}
      onDone={onDone}
      voice={voice}
    >
      <ItemHead item={item} />
      <QText text={item.q} />
      <NeedLine need={item.need} total={item.points.length} />
      {item.image && <SciImage img={item.image} className="mb-4" />}
      {result ? (
        <>
          <RecallAnswer r={result} />
          <CorrectCard lines={item.points.map((p) => p.text)} okAt={result.points.map((s) => s === 'ok')} why={item.why} score={graded?.score} max={item.mark} numbered={item.points.length > 1} page={item.page} />
        </>
      ) : (
        <AnswerBox value={text} onChange={setText} active={active} />
      )}
    </SciShell>
  )
}
