import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { gradeRecite, type ReciteResult } from '../grade'
import type { Item } from '../types'
import { AnswerBox } from './AnswerInput'
import { joinText, type Voice } from './voice'
import { QText, SciShell, type Graded } from './SciParts'
import { ItemHead } from './shared'

type Recite = Extract<Item, { kind: 'recite' }>

/** النص الأصلي سطر سطر بعد التصحيح: الكلمة اللي انقالت عادية، والناقصة أو الغلط بالأحمر */
function ReciteLines({ r }: { r: ReciteResult }) {
  const t = useT()
  return (
    <div className="rounded-2xl bg-sheet-card p-4 shadow-sheet-card">
      <p className="mb-2 flex items-center gap-2 text-[15px] font-black text-primary">
        {t('answer.correct')}
        <span className="ms-auto text-xs font-bold text-ink-3">{t('recite.got', { got: r.got, total: r.total })}</span>
      </p>
      <div className="flex flex-col gap-2">
        {r.lines.map((ws, i) => (
          <p key={i} className="text-[19px] leading-[2.1] font-bold">
            {ws.map((w, j) => (
              <span key={j}>
                <span className={cn(!w.ok && 'rounded-md bg-bad-soft px-0.5 text-bad underline decoration-2 underline-offset-[6px]')}>{w.word}</span>{' '}
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  )
}

// تسميع المحفوظ (أتمم الآيات / اكتب الحديث): الطالب بيكتب أو بيقرأ من حفظه،
// وبعد «تحقّق» بيطلع النص الأصلي والكلمات اللي نسيها أو غلط فيها بالأحمر.
export default function ReciteItem({ item, onDone }: { item: Recite; onDone: (perfect: boolean) => void }) {
  const t = useT()
  const [text, setText] = useState('')
  const [active, setActive] = useState(false)
  const [result, setResult] = useState<ReciteResult | null>(null)
  const [graded, setGraded] = useState<Graded | null>(null)
  const voice: Voice = {
    begin: () => {
      const base = text
      setActive(true)
      return { apply: (spoken) => setText(joinText(base, spoken)) }
    },
    end: () => setActive(false),
  }
  const grade = (answer: string, revealed: boolean) => {
    const r = gradeRecite(answer, item.lines, item.mark)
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
      answer={
        <span className="block">
          {item.lines.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </span>
      }
      onDone={onDone}
      voice={voice}
    >
      <ItemHead item={item} />
      <QText text={item.q} />
      {result ? (
        <>
          {text.trim() && (
            <div className="mb-3 rounded-2xl border-2 border-ink/15 bg-surface p-3">
              <p className="mb-1 text-xs font-black text-ink-3">{t('answer.yourAnswer')}</p>
              <p className="text-[16px] leading-[1.9] whitespace-pre-wrap">{text}</p>
            </div>
          )}
          <ReciteLines r={result} />
        </>
      ) : (
        <AnswerBox value={text} onChange={setText} active={active} />
      )}
    </SciShell>
  )
}
