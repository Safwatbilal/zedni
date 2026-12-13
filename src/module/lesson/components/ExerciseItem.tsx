import { useEffect, useMemo, useRef, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Item, Step } from '../types'
import Feedback from './Feedback'
import MathText from './MathText'
import { ItemHead, ItemShell, keycapClass, pillClass, stateOf } from './shared'

type Exercise = Extract<Item, { kind: 'exercise' }>
type Done = { picked: number; ok: boolean }

const TAG_LABEL = { method: 'lesson.tagMethod', sub: 'lesson.tagSub', result: 'lesson.tagResult' } as const
/** خيارات طويلة (متل كتابة الطريقة) بتنعرض كل واحد بسطر */
const isLong = (c: string[]) => c.some((x) => x.replace(/[$\s]/g, '').length > 8)
const isYesNo = (c: string[]) => c.length === 2 && c[0] === 'نعم' && c[1] === 'لا'
/** الخيارات بترتيب عشوائي (بالمحتوى الصح غالباً أول خيار، فمنخلطها كل مرة) — «نعم / لا» بتضل بترتيبها */
function shuffleStep(s: Step): Step {
  if (isYesNo(s.choices)) return s
  const order = s.choices.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { ...s, choices: order.map((i) => s.choices[i]), answer: order.indexOf(s.answer) }
}

// تمرين متل الورقة: نص، وطلبات مرقّمة 1) 2)، وكل طلب خطوات (طريقة + تعويض + نتيجة) لكل خطوة درجتها.
// كل خطوة بتنفحص أول ما يكبس، والغلط بيخسّر درجة هالخطوة بس.
export default function ExerciseItem({ item, onDone, onProgress }: { item: Exercise; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  const t = useT()
  // كل الخطوات بصف واحد، ومع كل خطوة رقم طلبها
  const flat = useMemo(() => item.parts.flatMap((p, pi) => p.steps.map((s) => ({ ...shuffleStep(s), part: pi }) as Step & { part: number })), [item])
  const [done, setDone] = useState<Done[]>([])
  const [feedback, setFeedback] = useState<null | boolean>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const index = done.length - (feedback === null ? 0 : 1)
  const current = flat[index]

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [done.length])

  const pick = (i: number) => {
    const ok = i === current.answer
    setDone((d) => [...d, { picked: i, ok }])
    setFeedback(ok)
  }
  // «لا أعرف»: الخطوة غلط (-1 = ما اختار)، والصح بينكشف
  const reveal = () => {
    setDone((d) => [...d, { picked: -1, ok: false }])
    setFeedback(false)
  }
  const next = () => {
    setFeedback(null)
    onProgress?.(done.length / flat.length)
    if (done.length >= flat.length) onDone(done.every((d) => d.ok))
  }

  return (
    <ItemShell
      onReveal={current ? reveal : undefined}
      bottom={
        feedback !== null &&
        current && (
          <Feedback
            ok={feedback}
            page={item.page}
            mark={current.mark}
            why={current.why ?? item.why}
            explain={current.explain ?? item.explain}
            answer={<MathText text={current.choices[current.answer]} />}
            revealed={done[index]?.picked === -1}
            onNext={next}
          />
        )
      }
    >
      <ItemHead item={item} />
      <p className="mb-5 rounded-2xl bg-sheet-card p-4 text-[19px] leading-[2] font-bold shadow-sheet-card">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
        <span className="mt-1 block text-[15px] text-ink-3">{t('lesson.required')}</span>
      </p>

      <div className="flex flex-col gap-6">
        {item.parts.map((p, pi) => {
          const steps = flat.map((s, i) => ({ s, i })).filter((x) => x.s.part === pi && x.i <= index)
          if (!steps.length) return null
          return (
            <section key={pi} className="animate-[pop_0.25s_ease-out]">
              <h3 className="mb-3 flex gap-2 text-[18px] leading-[1.8] font-black">
                <span className="text-primary">{pi + 1})</span>
                <span>{p.q.split('\n').map((line, i) => <MathText key={i} text={line} className="block" />)}</span>
              </h3>
              <ol className="flex flex-col gap-4 border-s-2 border-primary/20 ps-3">
                {steps.map(({ s, i }) => {
                  const d = done[i]
                  const active = i === index && feedback === null
                  const yesNo = isYesNo(s.choices)
                  return (
                    <li key={i} className="animate-[pop_0.25s_ease-out]">
                      <div className="mb-2 flex items-center gap-2">
                        <p className="text-[18px] font-bold">
                          <MathText text={s.q} />
                        </p>
                        <span className="ms-auto flex shrink-0 items-center gap-1 text-xs font-bold text-ink-3">
                          {s.tag && <span className="rounded-full bg-ink/6 px-2 py-0.5">{t(TAG_LABEL[s.tag])}</span>}
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5',
                              d?.ok && 'bg-good-soft text-good',
                              d && !d.ok && 'bg-bad-soft text-bad line-through',
                              !d && 'border border-ink/15',
                            )}
                          >
                            {s.mark}
                          </span>
                        </span>
                      </div>
                      <div className={cn('grid gap-2.5', isLong(s.choices) ? 'grid-cols-1' : s.choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3')}>
                        {s.choices.map((c, ci) => {
                          const st = stateOf(ci, d ? d.picked : null, s.answer)
                          return (
                            <button key={ci} type="button" disabled={!active} onClick={() => pick(ci)} className={yesNo || !c.includes('$') ? pillClass(st) : keycapClass(st)}>
                              {yesNo && <IconRenderer name={ci === 0 ? 'tick_outlined' : 'close_outlined'} width={20} height={20} />}
                              <MathText text={c} />
                            </button>
                          )
                        })}
                      </div>
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
      </div>
      <div ref={endRef} />
    </ItemShell>
  )
}
