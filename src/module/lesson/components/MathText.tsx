import { Fragment, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** كسر بشكل الكتاب: البسط فوق الخط والمقام تحته */
export function Frac({ n, d, className }: { n: ReactNode; d: ReactNode; className?: string }) {
  return (
    <span dir="ltr" className={cn('mx-0.5 inline-flex flex-col items-center align-middle text-[0.9em] leading-tight', className)}>
      <span className="px-0.5">{n}</span>
      <span className="w-full border-t-[1.5px] border-current px-0.5">{d}</span>
    </span>
  )
}

// البسط والمقام: أرقام، π، √، وأسس مرفوعة (2³/4³)
const FRACTION = /(−?[0-9.π√⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)\/([0-9.π√⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g

/** a/b بيصير كسر */
function withFractions(src: string): ReactNode[] {
  const parts: ReactNode[] = []
  let last = 0
  for (const m of src.matchAll(FRACTION)) {
    parts.push(src.slice(last, m.index))
    parts.push(<Frac key={m.index} n={m[1]} d={m[2]} />)
    last = m.index + m[0].length
  }
  parts.push(src.slice(last))
  return parts
}

/** المعادلة القصيرة ما بتنكسر أبداً */
const SHORT = 24

/**
 * القطع اللي بتنكسر المعادلة الطويلة بيناتها: قبل « = » أو بعد «،» برّا الأقواس.
 * المعادلة اللي بتنكسر من نصها جوّا سطر عربي بتنقلب قطعها (A = 2x² بآخر السطر و+ 3x بأول اللي بعده)،
 * فما منسمح بالكسر إلا هون، متل ما بتنكتب بالورقة: السطر الجديد بيبلّش بـ «= ...».
 */
function pieces(src: string): string[] {
  if (src.length <= SHORT) return [src]
  return split(src, '=', true).flatMap((p) => (p.length > LONG_PIECE ? split(p, '+−×/', false) : [p]))
}

/** القطعة اللي لسا أطول من هيك بتنكسر كمان قبل + − × / برّا الأقواس (ما بتطلع برّا الشاشة) */
const LONG_PIECE = 30

function split(src: string, ops: string, commas: boolean): string[] {
  const out: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < src.length; i++) {
    const c = src[i]
    if ('([{'.includes(c)) depth++
    else if (')]}'.includes(c)) depth = Math.max(0, depth - 1)
    if (depth) continue
    // قبل العملية: «A » | «= ...»
    if (ops.includes(c) && src[i - 1] === ' ' && src[i + 1] === ' ' && i - 1 > start) {
      out.push(src.slice(start, i - 1))
      start = i
    }
    // بعد «,»: «a ,» | «b»
    if (commas && c === ',' && src[i + 1] === ' ') {
      let j = i + 1
      while (src[j] === ' ') j++
      out.push(src.slice(start, i + 1))
      start = j
    }
  }
  out.push(src.slice(start))
  return out.filter(Boolean)
}

/** رياضيات من اليسار لليمين جوّا النص العربي: كتلة وحدة معزولة (bdi ltr)، وكل قطعة منها ما بتنكسر */
function MathRun({ src }: { src: string }) {
  const list = pieces(src)
  return (
    <bdi dir="ltr">
      {list.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="whitespace-pre">{withFractions(p)}</span>
        </Fragment>
      ))}
    </bdi>
  )
}

/** نص عربي فيه رياضيات بين $...$ */
export default function MathText({ text, className }: { text: string; className?: string }) {
  const chunks = text.split('$')
  // نص إنكليزي كامل (أسئلة مادة الإنكليزي): من اليسار لليمين، ولو كان بلوك بيبلّش من اليسار
  const latin = /[A-Za-z]/.test(text) && !/[\u0600-\u06FF]/.test(text) && !text.includes('$')
  return (
    // نص عربي بلا معادلات: dir=auto، كرمال الشرح العربي جوّا سؤال إنكليزي (حاوية ltr) يضل من اليمين
    <span className={cn(className, latin && 'text-start')} dir={latin ? 'ltr' : text.includes('$') ? undefined : 'auto'}>
      {/* المسافة قبل «:» و«؛» و«؟» و«،» ما بتنكسر، كرمال ما تنزل العلامة لحالها عسطر جديد (بعد المعادلة: «$2x + 3$ ، مساحته») */}
      {chunks.map((c, i) => (i % 2 ? <MathRun key={i} src={c} /> : <Fragment key={i}>{c.replace(/ ([:؛؟،])/g, ' $1')}</Fragment>))}
    </span>
  )
}
