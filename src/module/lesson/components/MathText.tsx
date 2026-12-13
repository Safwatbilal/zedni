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

/** رياضيات من اليسار لليمين: كل a/b بيصير كسر */
function MathRun({ src }: { src: string }) {
  const parts: ReactNode[] = []
  let last = 0
  for (const m of src.matchAll(FRACTION)) {
    parts.push(src.slice(last, m.index))
    parts.push(<Frac key={m.index} n={m[1]} d={m[2]} />)
    last = m.index + m[0].length
  }
  parts.push(src.slice(last))
  return (
    <bdi dir="ltr" className="whitespace-pre-wrap">
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </bdi>
  )
}

/** نص عربي فيه رياضيات بين $...$ */
export default function MathText({ text, className }: { text: string; className?: string }) {
  const chunks = text.split('$')
  return (
    <span className={className}>
      {/* المسافة قبل «:» و«؛» و«؟» ما بتنكسر، كرمال ما تنزل العلامة لحالها عسطر جديد */}
      {chunks.map((c, i) => (i % 2 ? <MathRun key={i} src={c} /> : <Fragment key={i}>{c.replace(/ ([:؛؟])/g, ' $1')}</Fragment>))}
    </span>
  )
}
