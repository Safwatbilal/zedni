import { useMemo, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { gradeOrder, share, voiceOrder, type Status } from '../grade'
import type { Item } from '../types'
import type { Voice } from './voice'
import MathText from './MathText'
import { CorrectCard, NumBadge, QText, SciShell, type Graded } from './SciParts'
import { PointsAnswer } from './RecallItem'
import { statusClass } from './sci-style'
import { ItemHead } from './shared'

type Order = Extract<Item, { kind: 'order' }>

/** خلط الخطوات (وما بيطلع بالترتيب الصح بالصدفة) */
function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i)
  if (n < 2) return a
  do {
    for (let k = n - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1))
      ;[a[k], a[r]] = [a[r], a[k]]
    }
  } while (a.every((v, i) => v === i))
  return a
}

// رتّب بدقّة: الخطوات مخلوطة، والطالب بيكبسها بالترتيب (أو بيحكيها بالترتيب بزر الصوت تحت).
// كل مكان صح بينحسب، والدرجة على قد الأماكن الصح.
export default function OrderItem({ item, onDone }: { item: Order; onDone: (perfect: boolean) => void }) {
  const t = useT()
  const pool = useMemo(() => shuffled(item.steps.length), [item])
  const [seq, setSeq] = useState<number[]>([])
  // بالصوت: «أول شي كذا، بعدين كذا…» ← الخطوات بالترتيب اللي انقالت
  const voice: Voice = {
    begin: () => ({ apply: (spoken) => setSeq(voiceOrder(spoken, item.steps)), note: t('answer.voiceOrder') }),
  }
  const [statuses, setStatuses] = useState<Status[] | null>(null)
  const [graded, setGraded] = useState<Graded | null>(null)
  const n = item.steps.length
  const grade = (s: number[], revealed: boolean) => {
    const st = gradeOrder(s, n)
    setStatuses(st)
    setGraded({ score: share(item.mark, st.filter((x) => x === 'ok').length, n), revealed })
  }
  return (
    <SciShell
      item={item}
      max={item.mark}
      graded={graded}
      canSend={seq.length > 0}
      onSend={() => grade(seq, false)}
      onReveal={() => grade([], true)}
      answer={<PointsAnswer points={item.steps} />}
      onDone={onDone}
      voice={voice}
    >
      <ItemHead item={item} />
      <QText text={item.q} />

      {/* ترتيب الطالب: خانات مرقّمة بتتعبّى بالكبس */}
      <ol className="flex flex-col gap-2">
        {Array.from({ length: n }, (_, i) => {
          const j = seq[i]
          const s = statuses?.[i]
          return (
            <li key={i}>
              <button
                type="button"
                disabled={!!statuses || j === undefined}
                // كبس خطوة محطوطة بيرجّعها هي واللي بعدها
                onClick={() => setSeq(seq.slice(0, i))}
                className={cn('flex min-h-13 w-full items-center gap-2.5 rounded-2xl border-2 px-2.5 py-2 text-start text-[16px] leading-[1.6] font-bold', j === undefined && !s ? 'border-dashed border-ink/20 bg-surface' : statusClass(s ?? 'idle'))}
              >
                <NumBadge n={i + 1} status={s ?? 'idle'} />
                {j !== undefined ? <MathText text={item.steps[j].text} className="flex-1" /> : <span className="flex-1 text-ink-3/60">…</span>}
              </button>
            </li>
          )
        })}
      </ol>

      {statuses ? (
        <CorrectCard lines={item.steps.map((s) => s.text)} why={item.why} score={graded?.score} max={item.mark} okAt={statuses.map((s) => s === 'ok')} />
      ) : (
        <>
          <div className="mt-4 mb-2 flex items-center gap-2">
            <p className="flex-1 text-[13px] font-bold text-ink-3">{t('answer.tapToOrder')}</p>
            <button type="button" disabled={!seq.length} onClick={() => setSeq(seq.slice(0, -1))} className="flex items-center gap-1 rounded-full bg-sheet-card px-3 py-1.5 text-[13px] font-bold text-primary disabled:opacity-40">
              <IconRenderer name="undo_outlined" width={16} height={16} />
              {t('answer.undo')}
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {pool
              .filter((j) => !seq.includes(j))
              .map((j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => setSeq([...seq, j])}
                  className="min-h-13 w-full rounded-2xl border-2 border-b-[5px] border-ink/15 bg-surface px-3 py-2 text-start text-[16px] leading-[1.6] font-bold transition-transform active:translate-y-1 active:border-b-2"
                >
                  <MathText text={item.steps[j].text} />
                </button>
              ))}
          </div>
        </>
      )}
    </SciShell>
  )
}
