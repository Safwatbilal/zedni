import type { Explain } from '../../types'
import MathText from '../MathText'
import { Card, Conclusion, Reveal } from './parts'

// المطابقات الشهيرة (ص 34 – 37): القاعدة بألوان، وبعدين التعويض، وبعدين الناتج بنفس الألوان.
// لـ (a + b)² في كمان نموذج المساحة: مربع ضلعه a + b مقسوم لـ a² و ab و ab و b².

type Id = Extract<Explain, { kind: 'identity' }>

const C = ['#2f6fb5', '#3f9a30', '#c9851a']
const bare = (s: string) => s.replace(/\$/g, '')

const RULE: Record<Id['id'], { lhs: string; terms: string[]; ops: string[] }> = {
  sum: { lhs: '(a + b)²', terms: ['a²', '2ab', 'b²'], ops: ['+', '+'] },
  diff: { lhs: '(a − b)²', terms: ['a²', '2ab', 'b²'], ops: ['−', '+'] },
  product: { lhs: '(a + b)(a − b)', terms: ['a²', 'b²'], ops: ['−'] },
}

/** طرف المطابقة: حدود ملوّنة بينها إشارات */
function Terms({ terms, ops }: { terms: string[]; ops: string[] }) {
  return (
    <>
      {terms.map((t, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-1.5">{ops[i - 1]}</span>}
          <span className="rounded-md px-1" style={{ color: C[i], background: `${C[i]}1a` }}>
            <MathText text={`$${bare(t)}$`} />
          </span>
        </span>
      ))}
    </>
  )
}

export const identityFrames = () => 3

export function IdentityView({ e, f }: { e: Id; f: number }) {
  const rule = RULE[e.id]
  const a = bare(e.a)
  const b = bare(e.b)
  const lhs = e.id === 'product' ? `(${a} + ${b})(${a} − ${b})` : `(${a} ${e.id === 'sum' ? '+' : '−'} ${b})²`
  return (
    <div className="flex flex-col gap-3">
      <Card>
        <p className="mb-2 text-sm font-bold text-ink-3">المطابقة:</p>
        <p dir="ltr" className="text-center text-2xl font-bold">
          {rule.lhs} = <Terms terms={rule.terms} ops={rule.ops} />
        </p>
      </Card>

      <Reveal show={f >= 1}>
        <Card>
          {(a !== 'a' || b !== 'b') && (
            <p className="mb-2 text-center text-[17px] font-bold">
              هنا <MathText text={`$a = ${a}$`} /> و <MathText text={`$b = ${b}$`} />
            </p>
          )}
          {e.id === 'sum' ? (
            <AreaSquare a={a} b={b} terms={e.terms.map(bare)} />
          ) : (
            <div dir="ltr" className="flex flex-col gap-1.5 text-center text-xl font-bold">
              {rule.terms.map((t, i) => (
                <p key={t}>
                  <span style={{ color: C[i] }}>{t}</span> → {sub(t, a, b)} = <span style={{ color: C[i] }}>{bare(e.terms[i])}</span>
                </p>
              ))}
            </div>
          )}
        </Card>
      </Reveal>

      <Conclusion show={f >= 2} ok>
        <span dir="ltr" className="inline-block text-xl">
          <MathText text={`$${lhs}$`} /> = <Terms terms={e.terms} ops={rule.ops} />
        </span>
      </Conclusion>
    </div>
  )
}

/** الحد بعد التعويض، متل 2 × x × 5 */
const sub = (t: string, a: string, b: string) => {
  const wrap = (s: string) => (/^[\w√.]+$/.test(s) ? s : `(${s})`)
  if (t === 'a²') return `${wrap(a)}²`
  if (t === 'b²') return `${wrap(b)}²`
  return `2 × ${wrap(a)} × ${wrap(b)}`
}

/** مربع ضلعه a + b مقسوم لأربع قطع */
function AreaSquare({ a, b, terms }: { a: string; b: string; terms: string[] }) {
  const cell = (t: string, color: string, big?: boolean) => (
    <div className="grid place-items-center rounded-md border-2 text-lg font-bold" style={{ borderColor: color, background: `${color}22`, color, minHeight: big ? 92 : 56 }}>
      <MathText text={`$${t}$`} />
    </div>
  )
  return (
    <div dir="ltr" className="mx-auto w-fit">
      <div className="grid grid-cols-[1.6fr_1fr] gap-1 ps-7 pb-1 text-center text-sm font-bold text-ink-3">
        <MathText text={`$${a}$`} />
        <MathText text={`$${b}$`} />
      </div>
      <div className="flex gap-1">
        <div className="grid w-6 grid-rows-[1.6fr_1fr] gap-1 text-center text-sm font-bold text-ink-3">
          <span className="grid place-items-center">
            <MathText text={`$${a}$`} />
          </span>
          <span className="grid place-items-center">
            <MathText text={`$${b}$`} />
          </span>
        </div>
        <div className="grid w-56 grid-cols-[1.6fr_1fr] grid-rows-[1.6fr_1fr] gap-1">
          {cell(terms[0], C[0], true)}
          {cell(`${a} × ${b}`, C[1])}
          {cell(`${a} × ${b}`, C[1])}
          {cell(terms[2], C[2])}
        </div>
      </div>
      <p className="mt-2 text-center text-sm font-bold" style={{ color: C[1] }}>
        <MathText text={`$2 × ${a} × ${b} = ${terms[1]}$`} />
      </p>
    </div>
  )
}
