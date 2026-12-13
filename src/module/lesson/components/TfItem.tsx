import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Item } from '../types'
import Feedback from './Feedback'
import MathText from './MathText'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { ItemHead, ItemShell, stateOf, tileClass } from './shared'

type Tf = Extract<Item, { kind: 'tf' }>

// ضع صح أو غلط: بينفحص أول ما يكبس، أو بالكتابة/الصوت («صح»، «خطأ»، «مو صحيحة»)
export default function TfItem({ item, onDone }: { item: Tf; onDone: (perfect: boolean) => void }) {
  const t = useT()
  const [picked, setPicked] = useState<number | null>(null)
  // -1 = «لا أعرف»: ما اختار شي، والصح بينكشف
  const answer = item.answer ? 0 : 1
  const ok = picked === answer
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
            answer={t(item.answer ? 'lesson.true' : 'lesson.false')}
            revealed={picked === -1}
            onNext={() => onDone(ok)}
          />
        )
      }
    >
      <ItemHead item={item} />
      <h2 className="mb-5 text-[17px] leading-[1.9] font-bold">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {(['lesson.true', 'lesson.false'] as const).map((k, i) => {
          const s = stateOf(i, picked, answer)
          return (
            <button key={k} type="button" disabled={picked !== null} onClick={() => setPicked(i)} className={tileClass(s)}>
              <span className={cn('grid size-14 place-items-center rounded-full text-white', i === 0 ? 'bg-[#3f9a30]' : 'bg-[#b8361d]', s === 'dim' && 'opacity-60')}>
                <IconRenderer name={i === 0 ? 'tick_outlined' : 'close_outlined'} width={30} height={30} />
              </span>
              {t(k)}
            </button>
          )
        })}
      </div>
    </ItemShell>
  )
}
