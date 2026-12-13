import { useEffect, useRef, useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Explain, Item, PickTask } from '../types'
import { FigureSvg, sameKey } from './explain/Figure'
import { Card } from './explain/parts'
import Feedback from './Feedback'
import MathText from './MathText'
import { ItemHead, Printed, ItemShell } from './shared'

type Pick = Extract<Item, { kind: 'pick' }>
type Done = { key: string; ok: boolean }

const TAG_LABEL = { method: 'lesson.tagMethod', sub: 'lesson.tagSub', result: 'lesson.tagResult' } as const

// «اكبس على الشكل»: خطوة الفحص نفسها على الشكل (الضلع المقابل، الوتر، الزاوية المحيطية…).
// كل مهمة إلها درجتها، والصح بيضوّي العنصر وبيضيف نتيجتها (متل sin B = AC/BC) تحت الشكل.
export default function PickItem({ item, onDone, onProgress }: { item: Pick; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  const t = useT()
  const [done, setDone] = useState<Done[]>([])
  const [feedback, setFeedback] = useState<null | boolean>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const index = done.length - (feedback === null ? 0 : 1)
  const task = item.tasks[index]
  const ids = new Set(item.figure.points.map((p) => p.id))
  const kindOf = (key: string) => (key.startsWith('∠') ? 'angle' : ids.has(key) ? 'point' : 'segment')

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [done.length])

  const pick = (key: string) => {
    if (!task || feedback !== null) return
    const ok = sameKey(key, task.answer)
    setDone((d) => [...d, { key, ok }])
    setFeedback(ok)
  }
  // «لا أعرف»: المهمة غلط (مفتاح فاضي)، والصح بيضوّي
  const reveal = () => {
    setDone((d) => [...d, { key: '', ok: false }])
    setFeedback(false)
  }
  const advance = () => {
    setFeedback(null)
    onProgress?.(done.length / item.tasks.length)
    if (done.length >= item.tasks.length) onDone(done.every((d) => d.ok))
  }

  // المضوّي: أجوبة المهمات يلي خلصت، والغلط الأخير بالأحمر
  const finished = item.tasks.slice(0, done.length).map((tk) => tk.answer)
  const last = done[done.length - 1]
  const bad = feedback === false && last?.key ? [last.key] : []
  const results = item.tasks.slice(0, done.length).flatMap((tk) => (tk.result ? [tk.result] : []))
  const label = (key: string) => {
    const k = kindOf(key)
    return `${t(k === 'angle' ? 'lesson.pickAngle' : k === 'point' ? 'lesson.pickPoint' : 'lesson.pickSegment')} $${k === 'segment' ? `[${key}]` : key}$`
  }

  return (
    <ItemShell
      onReveal={task ? reveal : undefined}
      bottom={
        feedback !== null &&
        task && (
          <Feedback
            ok={feedback}
            page={item.page}
            mark={task.mark}
            why={task.why ?? item.why}
            explain={task.explain ?? autoExplain(task, item)}
            answer={<MathText text={label(task.answer)} />}
            revealed={feedback === false && done[index]?.key === ''}
            onNext={advance}
          />
        )
      }
    >
      <ItemHead item={item} />
      <Printed>
      <p className="mb-4 rounded-2xl bg-card p-4 text-[17px] leading-[1.95] font-bold shadow-sheet-card">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
        <span className="mt-1 block text-[15px] text-ink-3">{t('lesson.required')}</span>
      </p>
      </Printed>

      <ol className="mb-3 flex flex-col gap-2">
        {item.tasks.map((tk, i) => {
          if (i > index) return null
          const d = done[i]
          const active = i === index && feedback === null
          const kind = kindOf(tk.answer)
          return (
            <li key={i} className={cn('flex items-start gap-2 rounded-xl px-3 py-2', active && 'bg-soft ring-2 ring-primary/30')}>
              <span className="text-[17px] font-black text-primary">{i + 1})</span>
              <div className="flex-1">
                <p className="text-[17px] leading-[1.8] font-bold">
                  <MathText text={tk.q} />
                </p>
                {active && (
                  <p className="text-[13px] font-bold text-ink-3">
                    {t(kind === 'angle' ? 'lesson.tapAngle' : kind === 'point' ? 'lesson.tapPoint' : 'lesson.tapSegment')}
                  </p>
                )}
              </div>
              <span className="flex shrink-0 items-center gap-1 pt-1 text-xs font-bold text-ink-3">
                {tk.tag && <span className="rounded-full bg-ink/6 px-2 py-0.5">{t(TAG_LABEL[tk.tag])}</span>}
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5',
                    d?.ok && 'bg-good-soft text-good',
                    d && !d.ok && 'bg-bad-soft text-bad line-through',
                    !d && 'border border-ink/15',
                  )}
                >
                  {tk.mark}
                </span>
              </span>
            </li>
          )
        })}
      </ol>

      <Card className="px-2 py-2">
        <FigureSvg
          fig={item.figure}
          good={finished}
          bad={bad}
          onPick={feedback === null && task ? pick : undefined}
          pickable={task ? kindOf(task.answer) : undefined}
          className="mx-auto w-full max-w-[340px]"
        />
        {results.length > 0 && (
          <div className="mt-2 flex flex-col items-center gap-1">
            {results.map((r, i) => (
              <p key={i} className="animate-[pop_0.25s_ease-out] text-[19px] font-black text-good">
                <MathText text={r} />
              </p>
            ))}
          </div>
        )}
      </Card>
      <div ref={endRef} />
    </ItemShell>
  )
}

/** شرح تلقائي: الشكل مع العنصر الصح مضوّي وسبب اختياره */
function autoExplain(task: PickTask, item: Pick): Explain {
  return { kind: 'figure', figure: item.figure, steps: [{ text: task.why ?? task.q, hl: [task.answer] }], ...(task.result ? { result: task.result } : {}) }
}
