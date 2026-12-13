import { useContext, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import type { Blank, Item, Seg } from '../types'
import Feedback from './Feedback'
import MathText, { Frac } from './MathText'
import { AnswerContext, InlineContext } from './rules-context'
import { ItemHead, ItemShell } from './shared'

type Complete = Extract<Item, { kind: 'complete' }>
type Filled = { tile: string; ok: boolean; gave?: boolean }

const isMath = (s: string) => s.split('$').every((c, i) => i % 2 === 1 || !c.trim())
/** سطر كله رياضيات (بلا كلام عربي، ولا بفراغاته) بينعرض من اليسار لليمين */
const isMathLine = (segs: Seg[], blanks: Blank[]) => segs.every((s) => (typeof s === 'string' ? isMath(s) : isMath(blanks[s.blank].answer)))

/** بسطر فيه كلام عربي: المعادلة مع فراغاتها (اللي جوابها رقم) بتنلم بوحدة LTR وحدة،
 *  وإلا بينقلب ترتيبها بالسطر العربي (متل «= 27/4 [6.75]» بدل «27/4 = [6.75]») */
const segMath = (s: Seg, blanks: Blank[]) => (typeof s === 'string' ? s.trim() !== '' && isMath(s) : isMath(blanks[s.blank].answer))
const mathRuns = (segs: Seg[], blanks: Blank[]) => {
  const runs: { math: boolean; segs: [Seg, number][] }[] = []
  segs.forEach((s, i) => {
    const m = segMath(s, blanks)
    const last = runs[runs.length - 1]
    if (last && last.math === m) last.segs.push([s, i])
    else runs.push({ math: m, segs: [[s, i]] })
  })
  return runs
}

// أكمل الفراغات: الفراغات بتتعبّى بالترتيب، كل فراغ بينفحص أول ما يكبس قطعة، وإله درجته متل السلّم
export default function CompleteItem({ item, onDone, onProgress }: { item: Complete; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  // القطع بترتيب عشوائي (بالمحتوى أول قطعة غالباً جواب أول فراغ)
  const tiles = useMemo(() => {
    const a = [...item.tiles]
    for (let k = a.length - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1))
      ;[a[k], a[r]] = [a[r], a[k]]
    }
    return a
  }, [item])
  // جوّا الورقة: السطر نفسو متل المطبوع (نفس الخط)، والنقط «……» هي الفراغات وبتنملى بمحلها
  const inline = useContext(InlineContext)
  const exam = !!useContext(AnswerContext).exam
  const [filled, setFilled] = useState<Filled[]>([])
  const [feedback, setFeedback] = useState<null | boolean>(null)
  const index = filled.length - (feedback === null ? 0 : 1)
  const blank = item.blanks[index]

  // بالورقة: حتى لو نتيجة الفراغ (أو شرحو) لسا ظاهرة، الكبس على خيار بيعبّي الفراغ اللي بعدو على طول
  const pick = (tile: string) => {
    const at = filled.length
    const b = item.blanks[at]
    if (!b) return
    if (feedback !== null) onProgress?.(at / item.blanks.length)
    const ok = tile === b.answer
    setFilled((f) => [...f, { tile, ok }])
    setFeedback(ok)
  }
  // «لا أعرف»: الفراغ بيتعبّى بالصح بس بينحسب غلط
  const reveal = () => {
    setFilled((f) => [...f, { tile: blank.answer, ok: false, gave: true }])
    setFeedback(false)
  }
  const next = () => {
    setFeedback(null)
    onProgress?.(filled.length / item.blanks.length)
    if (filled.length >= item.blanks.length) onDone(filled.every((f) => f.ok))
  }

  const box = (i: number) => {
    const f = filled[i]
    const live = i === index && feedback !== null
    const active = i === index && feedback === null
    // الغلط: وقت النتيجة بيبيّن شو اختار، وبعدها بيبيّن الصح
    // بالامتحان: بيضل مكتوب اللي اختارو (بلا ما ينكشف الصح)
    const text = f ? (f.ok || live || exam ? f.tile : item.blanks[i].answer) : ''
    if (inline)
      return (
        <span
          className={cn(
            'mx-0.5 inline-block min-w-10 border-b-2 border-dotted px-0.5 text-center align-baseline leading-tight',
            !f && 'border-ink/45',
            active && 'border-solid border-[var(--pen,#1d4ed8)] bg-[var(--pen,#1d4ed8)]/6',
            f && 'border-solid text-[var(--pen,#1d4ed8)]',
            f && (exam || f.ok) && 'border-[var(--pen,#1d4ed8)]',
            f && !f.ok && !exam && 'border-bad',
            f && !f.ok && live && 'animate-[shake_0.3s]',
          )}
        >
          {text ? <MathText text={text} /> : '\u00a0'}
        </span>
      )
    return (
      <span
        className={cn(
          'mx-1 inline-flex h-11 min-w-14 items-center justify-center rounded-xl border-2 px-2 align-middle text-[17px] font-bold',
          !f && 'border-dashed border-ink/25 bg-surface',
          active && 'animate-pulse border-primary bg-soft',
          f?.ok && 'border-good-strong bg-good-soft text-good',
          f && !f.ok && 'border-bad bg-bad-soft text-bad',
          f && !f.ok && live && 'animate-[shake_0.3s]',
        )}
      >
        <MathText text={text} />
      </span>
    )
  }

  return (
    <ItemShell
      onReveal={blank ? reveal : undefined}
      bottom={
        feedback !== null &&
        blank && (
          <Feedback
            key={index}
            ok={feedback}
            page={item.page}
            mark={blank.mark}
            why={blank.why ?? item.why}
            explain={blank.explain ?? item.explain}
            answer={<MathText text={blank.answer} />}
            revealed={!!filled[index]?.gave}
            onNext={next}
          />
        )
      }
    >
      <ItemHead item={item} />
      {item.q && inline && item.q.split('\n').map((line, i) => <MathText key={i} text={line} className="block text-[14.5px] leading-[1.9] font-bold" />)}
      {item.q && !inline && (
        <h2 className="mb-3 text-[17px] font-bold">
          {item.q.split('\n').map((line, i) => (
            <MathText key={i} text={line} className="block" />
          ))}
        </h2>
      )}
      <div className={inline ? 'mb-4 flex flex-col' : 'mb-8 flex flex-col gap-4 rounded-2xl bg-card p-4 shadow-sheet-card'}>
        {item.lines.map((segs, li) => {
          const mathLine = isMathLine(segs, item.blanks)
          const piece = (s: Seg, si: number) =>
            typeof s === 'string' ? (
              <MathText key={si} text={s} />
            ) : s.den ? (
              <Frac key={si} n={box(s.blank)} d={<span className="text-[18px]">{s.den}</span>} className="text-[1em]" />
            ) : (
              <span key={si}>{box(s.blank)}</span>
            )
          return (
            <p key={li} dir={mathLine ? 'ltr' : undefined} className={cn(inline ? 'text-[14.5px] leading-[2.1] font-bold' : 'text-[18px] leading-[2.3] font-bold', mathLine && (inline ? 'text-end' : 'text-center'))}>
              {mathLine ? segs.map(piece) : mathRuns(segs, item.blanks).map((run, ri) => (run.math ? <bdi key={ri} dir="ltr">{run.segs.map(([s, si]) => piece(s, si))}</bdi> : run.segs.map(([s, si]) => piece(s, si))))}
            </p>
          )
        })}
      </div>

      <div className={cn('flex flex-wrap', inline ? 'gap-2' : 'justify-center gap-2.5')}>
        {tiles.map((tile) => (
          <button
            key={tile}
            type="button"
            disabled={inline ? !item.blanks[filled.length] : feedback !== null || !blank}
            onClick={() => pick(tile)}
            className={cn(
              'rounded-xl border-[1.5px] border-rule bg-card font-bold transition-colors active:bg-sheet-card disabled:opacity-50',
              inline ? 'min-h-10 min-w-14 px-3 text-[14.5px]' : 'min-h-12 min-w-16 px-4 text-[18px]',
            )}
          >
            <MathText text={tile} />
          </button>
        ))}
      </div>
    </ItemShell>
  )
}
