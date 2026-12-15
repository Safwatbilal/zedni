import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { gradeRecall, type RecallResult } from '../grade'
import type { Item } from '../types'
import { AnswerBox } from './AnswerInput'
import { joinText, voiceLang, voiceTarget, type Voice } from './voice'
import MathText from './MathText'
import { NeedLine, PointsAnswer, RecallAnswer } from './RecallItem'
import { CorrectCard, SciImage, SciShell, WhyCard, type Graded } from './SciParts'
import { ItemHead, Printed } from './shared'

type Case = Extract<Item, { kind: 'case' }>

// تفكير ناقد / دراسة حالة: نص الحالة (وصورة)، وتحته طلبات تسميع، كل طلب بخانته ودرجته (والصوت من الشريط تحت)
export default function CaseItem({ item, onDone }: { item: Case; onDone: (perfect: boolean) => void }) {
  const t = useT()
  const [texts, setTexts] = useState<string[]>(() => item.parts.map(() => ''))
  const [results, setResults] = useState<RecallResult[] | null>(null)
  const [focus, setFocus] = useState<number | null>(null)
  const [active, setActive] = useState<number | null>(null)
  // الصوت للطلب اللي كبس عليه الطالب، وإلا لأول طلب فاضي
  const voice: Voice = {
    lang: voiceLang(item.q),
    begin: () => {
      const base = texts
      const target = voiceTarget(focus, base)
      setActive(target)
      return {
        apply: (spoken) => setTexts(base.map((x, j) => (j === target ? joinText(x, spoken) : x))),
        note: t('answer.voicePart', { n: target + 1 }),
      }
    },
    end: () => setActive(null),
  }
  const [graded, setGraded] = useState<Graded | null>(null)
  const max = item.parts.reduce((s, p) => s + p.mark, 0)
  const grade = (answers: string[], revealed: boolean) => {
    const rs = item.parts.map((p, i) => gradeRecall(answers[i] ?? '', p.points, p.mark, p.need))
    setResults(rs)
    setGraded({ score: rs.reduce((s, r) => s + r.score, 0), revealed })
  }
  return (
    <SciShell
      item={item}
      max={max}
      graded={graded}
      canSend={texts.some((x) => x.trim())}
      onSend={() => grade(texts, false)}
      onReveal={() => grade([], true)}
      answer={
        <span className="block">
          {item.parts.map((p, i) => (
            <span key={i} className="mb-1 block">
              <span className="block text-ink-3">
                {i + 1}. <MathText text={p.q} />
              </span>
              <PointsAnswer points={p.points} />
            </span>
          ))}
        </span>
      }
      onDone={onDone}
      voice={voice}
    >
      <ItemHead item={item} />
      <Printed>
      <div className="mb-4 rounded-2xl bg-card p-4 text-[17px] leading-[1.9] font-bold shadow-sheet-card">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
      </div>
      </Printed>
      {item.image && <SciImage img={item.image} className="mb-4" />}
      <div className="flex flex-col gap-3">
        {item.parts.map((p, i) => (
          <section key={i} className="rounded-2xl border border-ink/12 bg-surface p-3">
            <p className="mb-1 flex items-center justify-between text-[12px] font-black text-primary">
              <span>{t('answer.part', { n: i + 1 })}</span>
              <span className="text-ink-3">{t('lesson.marks', { n: p.mark })}</span>
            </p>
            {/* مو QText: هاد بيختفي بوضع الورقة، ونص الطلب مو مطبوع بالورقة فلازم يضل ظاهر */}
            <h3 className="mb-2 text-[15px] leading-[1.8] font-bold text-ink">
              <MathText text={p.q} />
            </h3>
            <NeedLine need={p.need} total={p.points.length} />
            {results ? (
              <>
                <RecallAnswer r={results[i]} />
                <CorrectCard lines={p.points.map((x) => x.text)} okAt={results[i].points.map((s) => s === 'ok')} score={results[i].score} max={p.mark} numbered={p.points.length > 1} />
              </>
            ) : (
              <AnswerBox value={texts[i]} onChange={(v) => setTexts((ts) => ts.map((x, j) => (j === i ? v : x)))} onFocus={() => setFocus(i)} active={active === i} rows={2} />
            )}
          </section>
        ))}
      </div>
      {results && <WhyCard why={item.why} page={item.page} />}
    </SciShell>
  )
}
