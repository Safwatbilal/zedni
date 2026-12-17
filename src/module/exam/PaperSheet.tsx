import { isLatin } from '@/module/lesson/components/shared'
import type { ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ItemFigure } from '@/module/lesson/components/explain/Figure'
import { GraphSvg, ItemGraph } from '@/module/lesson/components/explain/Graph'
import MathText from '@/module/lesson/components/MathText'
import type { Item } from '@/module/lesson/types'
import { subjectOfLesson } from '@/module/home/data'
import { questionScore, type Paper, type PaperPart, type PaperQ } from './paper'

// الورقة كلها متل ورقة الفحص المطبوعة بالضبط (research/math-grade9: دورة 2025 والنموذج الاسترشادي 2026):
// ورقة بيضا وحبر أسود، رأس الوزارة مرة وحدة، وكل الأجزاء ورا بعض: «السؤال الأول:» تحته خط ودرجته بين قوسين.
//   «اختر» و«صح/غلط»: الجواب عالورقة نفسها (جدول A B C D / خانتين)، والطالب بيدوّر بالبرتقالي.
//   «أكمل» والتمارين والمسائل (خطوات): النص مطبوع متل الورقة، وتحته «حلّ» بيفتح الحل لهالسؤال بس وبيرجع لنفس المحل.
// بأجزاء «اختر N من M»: أول ما يجاوب/يحل N سؤال الباقي بيبهت.

/** سؤال بينجاوب عالورقة مباشرة: بند واحد «اختر» أو «صح/غلط» */
export const isInline = (q: PaperQ) => q.items.length === 1 && (q.items[0].kind === 'mcq' || q.items[0].kind === 'tf')

export const qKey = (pi: number, qi: number) => `${pi}:${qi}`

/** رأس الورقة الرسمي */
export type SheetHead = { subject: string; label: string; minutes: number; total: number }

/** كم سؤال من الجزء جاوب عنه (عالورقة أو حلّه) */
export const answeredIn = (part: PaperPart, pi: number, picks: Record<string, number>, solved: Record<string, boolean>) =>
  part.questions.filter((_, qi) => picks[qKey(pi, qi)] !== undefined || solved[qKey(pi, qi)]).length

const LATIN = ['A', 'B', 'C', 'D']
const ARABIC = ['أ', 'ب', 'ج', 'د']
/** حروف الخيارات حسب مادة السؤال: A B C D بالرياضيات، أ ب ج د بالباقي */
export const lettersOf = (lessonId?: string) => (!lessonId || subjectOfLesson(lessonId) === 'math' ? LATIN : ['english', 'french'].includes(subjectOfLesson(lessonId)) ? ['a', 'b', 'c', 'd'] : ARABIC)
const PEN = 'var(--pen, #1d4ed8)' // جواب الطالب: أزرق متل القلم
const ACTION = 'var(--primary)' // زر «حُلَّ السؤال»: برتقالي التطبيق

/** نص البند متل ما مطبوع بالورقة (الفراغات نقاط). n = رقم أول طلب بالتمرين */
export function printLines(item: Item, n = 1): string[] {
  if (item.kind === 'complete') {
    // الفراغ بين قطعتين رياضيات بيصير جوّا نفس المعادلة («$(3y − $» فراغ «$)² = $» ← «$(3y − ……)² = $»)،
    // وإلا المعادلة بتتقطّع وبتنقلب قطعها بالسطر العربي
    const lines = item.lines.map((l) => l.map((s) => (typeof s === 'string' ? s : '$……$')).join('').replaceAll('$$', ''))
    return item.q ? [...item.q.split('\n'), ...lines] : lines
  }
  if (item.kind === 'exercise') return [...item.q.split('\n'), ...item.parts.map((p, i) => `${n + i}) ${p.q}`)]
  return 'q' in item && typeof item.q === 'string' ? item.q.split('\n') : []
}

/**
 * نص السؤال كله مرة وحدة متل الورقة: بنود التمرين الواحد بتكرر نص المسألة («نضع في كيس…»، «المطلوب:»)
 * لأن كل بند بينحل لحاله، فهون كل سطر بينطبع مرة، والطلبات مرقّمة ورا بعض.
 */
function printQuestion(q: PaperQ): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  let n = 1
  for (const item of q.items) {
    for (const line of printLines(item, n)) {
      const k = line.trim()
      if (!k || seen.has(k)) continue
      seen.add(k)
      out.push(line)
    }
    if (item.kind === 'exercise') n += item.parts.length
  }
  return out
}

/** طول الخيار المرئي: بيحدد إذا الخيارات بسطر واحد (4)، أو 2×2، أو كل خيار بسطر */
const optLen = (o: string) => o.replace(/\$/g, '').length

/** لون الخانة بعد التصحيح (التدريب فوراً، أو الورقة المصحّحة بعد التسليم): الصح أخضر، واختيار الطالب الغلط أحمر */
const mark = (right: boolean, wrong: boolean) => cn(right && 'bg-good-soft text-good', wrong && 'bg-bad-soft text-bad')
const ring = (on: boolean, right: boolean, wrong: boolean, fb: boolean) =>
  on || right ? { borderColor: fb ? (right ? 'var(--good)' : wrong ? 'var(--bad)' : PEN) : PEN, color: fb ? undefined : PEN } : undefined

/** خيارات «اختر» بجدول متل الورقة (A B C D). answer = تصحيح: بيبيّن الصح والغلط بعد ما يختار */
export function OptionsTable({ item, picked, onPick, disabled, answer, letters = LATIN }: { item: Extract<Item, { kind: 'mcq' }>; picked?: number; onPick: (i: number) => void; disabled: boolean; answer?: number; /** حروف الخيارات: A B C D بورقة الرياضيات، أ ب ج د بالعلوم والديانة */ letters?: string[] }) {
  const longest = Math.max(...item.options.map(optLen))
  const cols = item.optionGraphs?.some(Boolean) || longest > 22 ? 1 : longest > 7 ? 2 : 4
  const rows: number[][] = []
  for (let i = 0; i < item.options.length; i += cols) rows.push(item.options.slice(i, i + cols).map((_, j) => i + j))
  const fb = answer !== undefined && picked !== undefined
  return (
    <table className="mt-2 w-full table-fixed border-collapse text-[15px]">
      <tbody>
        {rows.map((r, ri) => (
          <tr key={ri}>
            {r.map((i) => {
              const on = picked === i
              const right = fb && i === answer
              const wrong = fb && on && i !== answer
              const circled = on || right
              return [
                <td key={`l${i}`} className={cn('w-7 border border-black p-0 text-center align-middle', mark(right, wrong))}>
                  <button type="button" disabled={disabled} onClick={() => onPick(i)} className="grid h-full min-h-10 w-full place-items-center font-black">
                    <span className={cn('grid size-6 place-items-center rounded-full', circled && 'border-2')} style={ring(on, right, wrong, fb)}>
                      {letters[i]}
                    </span>
                  </button>
                </td>,
                <td key={`o${i}`} className={cn('border border-black p-0 align-middle', mark(right, wrong))}>
                  <button type="button" disabled={disabled} aria-pressed={on} onClick={() => onPick(i)} className="flex min-h-10 w-full items-center justify-center px-1.5 py-1 text-center font-bold">
                    {/* No pen ring around the text: it cut through long answers. The circled letter and the cell colour mark it */}
                    <span className="px-2 py-0.5">
                      <MathText text={item.options[i]} />
                    </span>
                    {item.optionGraphs?.[i] && <GraphSvg graph={item.optionGraphs[i]} small className="ms-2 w-24 shrink-0" />}
                  </button>
                </td>,
              ]
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** «صح/غلط» بخانتين متل الورقة (1 = صح، 0 = غلط). answer = تصحيح */
export function TfTable({ picked, onPick, disabled, answer }: { picked?: number; onPick: (v: number) => void; disabled: boolean; answer?: boolean }) {
  const t = useT()
  const fb = answer !== undefined && picked !== undefined
  return (
    <table className="mt-2 ms-auto w-44 table-fixed border-collapse text-[15px]">
      <tbody>
        <tr>
          {[1, 0].map((v) => {
            const on = picked === v
            const right = fb && (v === 1) === answer
            const wrong = fb && on && !right
            return (
              <td key={v} className={cn('border border-black p-0', mark(right, wrong))}>
                <button type="button" disabled={disabled} aria-pressed={on} onClick={() => onPick(v)} className="grid min-h-10 w-full place-items-center font-black">
                  <span className={cn('rounded-[50%] px-2.5 py-0.5', (on || right) && 'border-2')} style={ring(on, right, wrong, fb)}>
                    {t(v ? 'lesson.true' : 'lesson.false')}
                  </span>
                </button>
              </td>
            )
          })}
        </tr>
      </tbody>
    </table>
  )
}

type Props = {
  /** جواب «اختر» (رقم الخيار) و«صح/غلط» (1/0) لكل سؤال، بمفتاح qKey */
  picks: Record<string, number>
  /** الأسئلة اللي حلّها (أكمل، تمارين، مسائل) */
  solved: Record<string, boolean>
  onPick: (k: string, v: number | undefined) => void
  onSolve: (pi: number, qi: number) => void
  /** السؤال اللي عم ينحل هلق: حلّو بينفتح تحتو بنفس الورقة (بلا شاشة جديدة) */
  solving?: { pi: number; qi: number; node: ReactNode } | null
  /**
   * الورقة المصحّحة بعد «سلّم الورقة»: نفس الورقة، وكل سؤال محسوب عليه ✓ أو ✗ ودرجته، والصح بالأخضر واختياره الغلط بالأحمر،
   * وتحته «الشرح» («اختر/صح-غلط») أو «راجع الحل» (الخطوات). الأسئلة اللي ما انحسبت (اختار غيرها) باهتة.
   */
  review?: {
    earned: Record<string, number>
    chosen: Record<number, number[]>
    parts: { score: number; max: number }[]
    onExplain: (pi: number, qi: number) => void
    onReview: (pi: number, qi: number) => void
  }
}

/** الورقة كاملة: بلا تصحيح هون (وضع الامتحان)، الدرجة بالنتيجة */
export default function PaperSheet({ paper, head, ...rest }: Props & { paper: Paper; head: SheetHead }) {
  const t = useT()
  return (
    // الورقة: بيضا بحبر أسود بالوضعين، متل الورقة الحقيقية
    <div className="bg-white px-4 pt-4 pb-6 text-[#111]">
      <header className="mb-4 border-b border-black pb-2.5 text-[11px] leading-[1.7] font-bold">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p>{t('exam.paperHead.republic')}</p>
            <p>{t('exam.paperHead.ministry')}</p>
          </div>
          <div className="text-center">
            <p>{t('exam.paperHead.cert')}</p>
            <p>{head.label}</p>
            <p className="text-[13px] font-black">{head.subject}</p>
          </div>
          <div className="text-end">
            <p>{head.minutes % 60 === 0 ? t('exam.paperHead.hours', { h: head.minutes / 60 }) : t('exam.paperHead.minutes', { m: head.minutes })}</p>
            <p>{t('exam.paperHead.total', { n: head.total })}</p>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {paper.parts.map((part, pi) => (
          <PartBlock key={pi} part={part} pi={pi} {...rest} />
        ))}
      </div>
      <p className="mt-8 text-center text-[15px] font-black">{t('exam.paperHead.end')}</p>
    </div>
  )
}

function PartBlock({ part, pi, picks, solved, onPick, onSolve, solving, review }: Props & { part: PaperPart; pi: number }) {
  const t = useT()
  const n = part.choose ?? part.questions.length
  const count = answeredIn(part, pi, picks, solved)
  const full = !review && part.choose !== undefined && count >= n
  const partMarks = part.choose !== undefined ? part.questions[0].marks * part.choose : part.questions.reduce((s, q) => s + q.marks, 0)
  // «أولاً — السؤال الأول: اختر …» ← «أولاً — السؤال الأول» تحته خط، والباقي عادي
  const colon = part.title.indexOf(':')
  const [label, rest] = colon > 0 ? [part.title.slice(0, colon), part.title.slice(colon + 1).trim()] : [part.title, '']
  // أسئلة قصيرة (اختر، صح/غلط، أكمل) مرقّمة 1) 2) … ، والتمارين والمسائل بعناوينها («التمرين الأول:»)
  const numbered = part.questions.every((q) => q.items.length === 1 && ['mcq', 'tf', 'complete'].includes(q.items[0].kind))

  const pick = (qi: number, v: number) => {
    const k = qKey(pi, qi)
    if (picks[k] === v) return onPick(k, undefined) // الكبس عالجواب نفسه بيلغيه
    if (picks[k] === undefined && full) return
    onPick(k, v)
  }

  return (
    <section>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[15px] leading-7 font-black">
          <span className="underline underline-offset-4">{label}</span>
          {rest && <>: {rest}</>}
        </p>
        {/* الدرجة بين قوسين عاليسار، إلا إذا مكتوبة أصلاً بعنوان الورقة («… (40 درجة)») */}
        {review ? (
          // بالتصحيح: درجة الجزء «30 / 40»
          <span className={cn('shrink-0 pt-0.5 text-[14px] font-black whitespace-nowrap tabular-nums', review.parts[pi].score >= review.parts[pi].max ? 'text-good' : 'text-bad')} dir="ltr">
            {review.parts[pi].score} / {review.parts[pi].max}
          </span>
        ) : (
          !/درج/.test(part.title) && <span className="shrink-0 pt-0.5 text-[13px] font-black whitespace-nowrap">( {t('exam.marks', { n: partMarks })} )</span>
        )}
      </div>
      {part.choose !== undefined && !review && (
        <p className="mt-1 text-xs text-[#555]">
          {t('exam.sheetHint', { n, m: part.questions.length })} · <span className="font-bold">{t('exam.answered', { k: count, n })}</span>
        </p>
      )}

      <ol className="mt-3 flex flex-col gap-5">
        {part.questions.map((q, qi) => {
          const k = qKey(pi, qi)
          const done = picks[k] !== undefined || !!solved[k]
          // بالتصحيح: السؤال محسوب؟ (بـ «اختر N من M» المحسوبة هي اللي جاوبها)
          const counted = !review || part.choose === undefined || (review.chosen[pi] ?? []).includes(qi)
          const off = (full && !done) || !counted
          const inline = isInline(q)
          const first = q.items[0]
          // عم ينحل: السؤال المطبوع بيضل متل ما هو. «أكمل» (سؤال ببند واحد) بينحل بنفس السطر، والباقي تحتو
          const here = !inline && !review && solving?.pi === pi && solving.qi === qi
          const inLine = here && numbered && first.kind === 'complete'
          const hideFig = here && q.items.some((it) => it.kind === 'pick' || it.kind === 'plot')
          return (
            <li key={qi} className={cn('transition-opacity', off && 'opacity-40')}>
              <div className="text-[14.5px] leading-[1.9] font-bold">
                {numbered ? (
                  <div dir={'q' in first && typeof first.q === 'string' && isLatin(first.q) ? 'ltr' : undefined} className="flex items-start gap-1.5">
                    <span className="shrink-0 font-black">{qi + 1})</span>
                    <div className="min-w-0 flex-1">
                      {inLine ? solving!.node : printLines(first).map((line, i) => <MathText key={i} text={line} className="block" />)}
                    </div>
                  </div>
                ) : (
                  <>
                    {/^\d+$/.test(q.title) ? <p className="font-black">{q.title})</p> : <p className="font-black underline underline-offset-4">{q.title}:</p>}
                    {printQuestion(q).map((line, i) => <MathText key={i} text={line} className="block" />)}
                  </>
                )}
              </div>
              {!hideFig && q.items.map((item, ii) => (
                <div key={ii}>
                  {item.graph && (
                    <div className="pt-1">
                      <ItemGraph graph={item.graph} />
                    </div>
                  )}
                  {item.figure && (
                    <div className="pt-1">
                      <ItemFigure fig={item.figure} />
                    </div>
                  )}
                </div>
              ))}

              {inline && first.kind === 'mcq' && <OptionsTable item={first} picked={picks[k]} onPick={(i) => pick(qi, i)} disabled={off || !!review} answer={review && counted ? first.answer : undefined} letters={lettersOf(q.lessons[0])} />}

              {inline && first.kind === 'tf' && <TfTable picked={picks[k]} onPick={(v) => pick(qi, v)} disabled={off || !!review} answer={review && counted ? first.answer : undefined} />}

              {review && counted && <Verdict q={q} raw={review.earned[k] ?? 0} done={done} inline={inline} onExplain={() => review.onExplain(pi, qi)} onReview={() => review.onReview(pi, qi)} />}

              {/* أكمل / تمرين / مسألة: الحل بينفتح تحت السؤال بنفس الورقة */}
              {here && !inLine && solving!.node}
              {!inline && !review && !here && (
                <div className="mt-2 flex items-center justify-end gap-3">
                  {solved[k] && (
                    <span className="flex items-center gap-1 text-[13px] font-black" style={{ color: PEN }}>
                      <IconRenderer name="tick_outlined" width={16} height={16} />
                      {t('exam.solved')}
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={off}
                    onClick={() => onSolve(pi, qi)}
                    className="flex h-9 items-center gap-1.5 rounded-lg border-2 px-3 text-[14px] font-black transition active:scale-[0.97]"
                    style={{ borderColor: ACTION, color: ACTION }}
                  >
                    <IconRenderer name="edit_outlined" width={16} height={16} />
                    {t(solved[k] ? 'exam.solveAgain' : 'exam.solve')}
                  </button>
                </div>
              )}
              {off && !review && <p className="mt-1 text-[11px] font-bold text-[#666]">{t('exam.fullChoose', { n })}</p>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/** سطر التصحيح تحت السؤال: ✓/✗ والدرجة، و«الشرح» أو «راجع الحل» */
function Verdict({ q, raw, done, inline, onExplain, onReview }: { q: PaperQ; raw: number; done: boolean; inline: boolean; onExplain: () => void; onReview: () => void }) {
  const t = useT()
  const got = questionScore(q, raw)
  const full = got >= q.marks
  return (
    <div className="mt-2 flex min-h-9 items-center justify-end gap-2">
      <span className={cn('me-auto flex items-center gap-1 text-[13px] font-black', full ? 'text-good' : 'text-bad')}>
        <IconRenderer name={full ? 'tick_outlined' : 'close_outlined'} width={15} height={15} />
        {t(!done ? 'exam.notAnswered' : full ? 'lesson.sheetRight' : 'lesson.sheetWrong')}
        <span className="tabular-nums">· {got}/{q.marks}</span>
      </span>
      <button
        type="button"
        onClick={inline ? onExplain : onReview}
        className="flex h-9 items-center gap-1 rounded-full border border-black/30 ps-3.5 pe-2.5 text-[13px] font-bold active:bg-black/5"
      >
        {t(inline ? 'lesson.explainTitle' : 'exam.reviewSolution')}
        <IconRenderer name="caret_down_outlined" className="size-4 text-[#555]" />
      </button>
    </div>
  )
}
