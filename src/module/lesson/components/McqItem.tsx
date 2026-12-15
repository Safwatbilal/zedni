import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { Item } from '../types'
import { GraphSvg } from './explain/Graph'
import Feedback from './Feedback'
import MathText from './MathText'
import { isLatin, ItemHead, ItemShell, LATIN_LETTERS, LETTERS, optionClass, stateOf } from './shared'

type Mcq = Extract<Item, { kind: 'mcq' }>

// اختر الإجابة الصحيحة: خيارات أ/ب/ج/د متل الورقة، وبينفحص أول ما يكبس
// (بلا كتابة/صوت: في خيارات، فالكبس بيكفي)
export default function McqItem({ item, onDone }: { item: Mcq; onDone: (perfect: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null)
  // -1 = «لا أعرف»: ما اختار شي، والصح بينكشف
  const ok = picked === item.answer
  // سؤال إنكليزي: خيارات a b c d ومن اليسار لليمين متل ورقة الإنكليزي
  const en = isLatin(item.q)
  const letters = en ? LATIN_LETTERS : LETTERS
  return (
    <ItemShell
      onReveal={() => setPicked(-1)}
      bottom={
        picked !== null && (
          <Feedback
            ok={ok}
            page={item.page}
            mark={item.mark ?? 10}
            why={item.why}
            explain={item.explain}
            answer={
              <>
                {letters[item.answer]}) <MathText text={item.options[item.answer]} />
              </>
            }
            revealed={picked === -1}
            onNext={() => onDone(ok)}
          />
        )
      }
    >
      <ItemHead item={item} />
      <h2 dir={en ? 'ltr' : undefined} className="mb-5 text-[17px] leading-[1.9] font-bold">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
      </h2>
      <div dir={en ? 'ltr' : undefined} className="flex flex-col gap-2.5">
        {item.options.map((o, i) => {
          const s = stateOf(i, picked, item.answer)
          return (
            <button key={i} type="button" disabled={picked !== null} onClick={() => setPicked(i)} className={optionClass(s)}>
              <span
                className={cn(
                  'grid size-9 shrink-0 place-items-center rounded-full border-2 text-[17px] font-black',
                  s === 'idle' ? 'border-primary/40 text-primary' : 'border-current',
                )}
              >
                {letters[i]}
              </span>
              <MathText text={o} />
              {item.optionGraphs?.[i] && <GraphSvg graph={item.optionGraphs[i]} small className="ms-auto w-28 shrink-0 rounded-lg bg-surface" />}
            </button>
          )
        })}
      </div>
    </ItemShell>
  )
}
