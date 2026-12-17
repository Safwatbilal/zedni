import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { gradeCells, type CellResult } from '../grade'
import type { Item } from '../types'
import { CellList, QText, SciImage, SciShell, WhyCard, type Graded } from './SciParts'
import { useCellVoice } from './voice'
import { ItemHead } from './shared'
import { PointsAnswer } from './RecallItem'

type Label = Extract<Item, { kind: 'label' }>

// رسمة مفرغة: صورة الكتاب، وكل مسمّى عليها مغطّى بمربع أبيض برقم.
// الطالب بيكتب بكل خانة، أو بيحكي بزر الصوت تحت (بالخانة المختارة، أو «واحد كذا، اتنين كذا»). بعد التصحيح كل رقم بيتلوّن بمكانه.
export default function LabelItem({ item, onDone }: { item: Label; onDone: (perfect: boolean) => void }) {
  const t = useT()
  const [cells, setCells] = useState<string[]>(() => item.labels.map(() => ''))
  const { voice, setFocus, active } = useCellVoice(cells, setCells)
  const [results, setResults] = useState<CellResult[] | null>(null)
  const [graded, setGraded] = useState<Graded | null>(null)
  const answers = item.labels.map((l) => l.answer)
  const max = item.labels.length * item.markEach
  const grade = (cs: string[], revealed: boolean) => {
    const rs = gradeCells(cs, answers)
    setResults(rs)
    setGraded({ score: rs.filter((r) => r.status === 'ok').length * item.markEach, revealed })
  }
  return (
    <SciShell
      item={item}
      max={max}
      graded={graded}
      canSend={cells.some((c) => c.trim())}
      onSend={() => grade(cells, false)}
      onReveal={() => grade([], true)}
      answer={<PointsAnswer points={answers} />}
      onDone={onDone}
      voice={voice}
    >
      <ItemHead item={item} />
      {/* A big drawing split into parts (content/split-labels.ts): which part this is */}
      {item.part && (
        <span className="mb-2 inline-flex rounded-full bg-soft px-3 py-1 text-[13px] font-black text-primary ring-1 ring-soft-edge">
          {t('answer.labelPart', { n: item.part.n, of: item.part.of })}
        </span>
      )}
      <QText text={item.q} />
      <SciImage img={item.image} className="mb-4">
        {/* The other parts' labels: still covered, without a number */}
        {item.cover?.map((c, i) => (
          <span
            key={`c${i}`}
            aria-hidden
            className="absolute rounded-md border border-ink/15 bg-surface"
            style={{ left: `${c.x}%`, top: `${c.y}%`, width: `${c.w}%`, height: `${c.h}%`, minWidth: 22, minHeight: 20 }}
          />
        ))}
        {item.labels.map((l, i) => {
          const s = results?.[i].status
          return (
            <span
              key={i}
              className={cn(
                'absolute grid place-items-center rounded-md border-2 text-[13px] font-black shadow-sm',
                !s && 'border-primary bg-surface text-primary',
                s === 'ok' && 'border-good-strong bg-good-soft text-good',
                s === 'wrong' && 'border-bad bg-bad-soft text-bad',
                s === 'missing' && 'border-ink/25 bg-missing text-ink-3',
              )}
              style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%`, minWidth: 22, minHeight: 20 }}
            >
              {i + 1}
            </span>
          )
        })}
      </SciImage>
      <CellList cells={cells} setCells={setCells} onFocus={setFocus} active={active} results={results} answers={answers} />
      {results && <WhyCard why={item.why} page={item.page} />}
    </SciShell>
  )
}
