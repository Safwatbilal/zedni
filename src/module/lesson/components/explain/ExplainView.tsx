import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { longDivision, natureOf } from '../../decimal'
import type { Explain, Num } from '../../types'
import MathText, { Frac } from '../MathText'
import { NumbersView, numbersFrames } from './Numbers'
import { Card, Reveal } from './parts'

// الشرح التفاعلي: كل نوع شرح عبارة عن «إطارات» بيمشي فيها الطالب بـ «التالي»،
// وكل إطار بيضيف شي عالرسمة (ما في فقرات نص).

export const NATURES = ['عدد صحيح', 'عشري غير صحيح', 'عادي غير عشري', 'غير عادي']
export const NATURE_COLOR = ['#2f6fb5', '#3f9a30', '#c9851a', '#b8361d']

const IRRATIONAL_DIGITS: Record<string, string> = { π: '3.14159265358979…', '√2': '1.41421356237309…' }

export function framesOf(e: Explain): number {
  switch (e.kind) {
    case 'nature':
      return e.n === undefined ? 4 : 5
    case 'division':
      return longDivision(e.n, e.d).steps.length + 2
    case 'bars':
      return e.b ? 3 : 2
    case 'sameDen':
      return 3
    case 'multiples':
      return 2
    case 'list':
      return e.items.length + 1
    default:
      return numbersFrames(e) ?? 1
  }
}

export default function ExplainView({ e, f }: { e: Explain; f: number }) {
  switch (e.kind) {
    case 'nature':
      return <Nature num={e} f={f} />
    case 'division':
      return <Division n={e.n} d={e.d} f={f} />
    case 'bars':
      return <Bars e={e} f={f} />
    case 'sameDen':
      return <SameDen e={e} f={f} />
    case 'multiples':
      return <Multiples a={e.a} b={e.b} f={f} />
    case 'list':
      return <List e={e} f={f} />
    default:
      return <NumbersView e={e} f={f} />
  }
}

const Badge = ({ k }: { k: number }) => (
  <span className="inline-block rounded-full px-3 py-1 text-sm font-black text-white" style={{ background: NATURE_COLOR[k] }}>
    {NATURES[k]}
  </span>
)

const frac = (n: number, d: number) => `$${n < 0 ? '−' + -n : n}/${d}$`
/** بلا علامات $ (لدمج عدة قطع رياضيات بسطر واحد من اليسار لليمين) */
const bare = (s: string) => s.replace(/\$/g, '')

/* ───────── طبيعة عدد: شجرة قرار ───────── */

function Nature({ num, f }: { num: Num; f: number }) {
  const k = natureOf(num.n, num.d)
  const rational = num.n !== undefined && num.d !== undefined
  const div = rational ? longDivision(num.n!, num.d!) : null
  const treeAt = rational ? 3 : 2
  return (
    <div className="flex flex-col gap-3">
      <div className="py-2 text-center text-5xl font-bold">
        <MathText text={num.t} />
      </div>

      <Card>
        <p className="font-bold">هل يكتب العدد بالصيغة a/b؟</p>
        <Reveal show={f >= 1} className="mt-2 text-[17px] font-bold">
          {rational ? (
            <p className="text-good-strong">
              نعم: <MathText text={`$${bare(num.t)} = ${bare(frac(num.n!, num.d!))}$`} /> ← عدد عادي
            </p>
          ) : (
            <div className="text-bad">
              <p>لا، كتابته العشرية غير منتهية وغير دورية:</p>
              <p dir="ltr" className="mt-1 text-center text-xl tracking-wide">
                {IRRATIONAL_DIGITS[num.t.replace(/\$/g, '')] ?? '…'}
              </p>
            </div>
          )}
        </Reveal>
      </Card>

      {rational && (
        <Reveal show={f >= 2}>
          <Card>
            <p className="font-bold">نقسم البسط على المقام:</p>
            <p dir="ltr" className="mt-2 text-center text-2xl font-bold">
              {div!.sign}
              {Math.abs(num.n!)} ÷ {num.d} = {div!.sign}
              {div!.int}
              {(div!.pre || div!.cycle) && '.'}
              {div!.pre}
              {div!.cycle && <span className="text-primary underline decoration-2 underline-offset-4">{div!.cycle + div!.cycle}</span>}
              {div!.cycle && '…'}
            </p>
          </Card>
        </Reveal>
      )}

      <Reveal show={f >= treeAt}>
        <Tree k={k} />
      </Reveal>

      <Reveal show={f >= treeAt + 1}>
        <SetsMap level={k === 0 && num.n! / num.d! >= 0 ? -1 : k} t={num.t} />
      </Reveal>
    </div>
  )
}

/**
 * خريطة مجموعات الأعداد متل الكتاب: الطبيعية ⊂ الصحيحة ⊂ العشرية ⊂ العادية، والأعداد غير العادية لحالها.
 * العدد بيقعد بأصغر مجموعة بينتمي إلها، وكل المجموعات اللي بتحويه بتضوي.
 * level: −1 طبيعي، 0 صحيح، 1 عشري، 2 عادي، 3 غير عادي
 */
function SetsMap({ level, t }: { level: number; t: string }) {
  const sets = [
    { name: 'الأعداد العادية', at: 2 },
    { name: 'الأعداد العشرية', at: 1 },
    { name: 'الأعداد الصحيحة', at: 0 },
    { name: 'الأعداد الطبيعية', at: -1 },
  ]
  const chip = (
    <span className="mx-auto mt-1 block w-fit rounded-lg bg-primary px-2.5 py-0.5 text-[17px] font-black text-white shadow-sm">
      <MathText text={t} />
    </span>
  )
  const box = (i: number): ReactNode => {
    const st = sets[i]
    const inside = level <= st.at && level !== 3
    return (
      <div className={cn('rounded-2xl border-2 p-2', inside ? 'border-primary bg-soft' : 'border-ink/15')}>
        <p className={cn('text-center text-[13px] font-black', inside ? 'text-primary' : 'text-ink-3')}>{st.name}</p>
        {level === st.at && chip}
        {i + 1 < sets.length && <div className="mt-1.5">{box(i + 1)}</div>}
      </div>
    )
  }
  return (
    <Card>
      <p className="mb-2 text-center text-[15px] font-bold">أين يقع العدد في مجموعات الأعداد؟</p>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        {box(0)}
        <div className={cn('flex w-24 flex-col justify-center rounded-2xl border-2 p-2', level === 3 ? 'border-bad bg-bad-soft' : 'border-ink/15')}>
          <p className={cn('text-center text-[13px] font-black', level === 3 ? 'text-bad' : 'text-ink-3')}>الأعداد غير العادية</p>
          {level === 3 && chip}
        </div>
      </div>
    </Card>
  )
}

/** شجرة القرار: المسار اللي مشي فيه العدد بيضوي */
function Tree({ k }: { k: number }) {
  const nodes = [
    { q: 'هل يكتب a/b؟', yes: k < 3, no: 3 },
    { q: 'هل كتابته العشرية منتهية؟', yes: k < 2, no: 2, skip: k === 3 },
    { q: 'هل هو عدد صحيح؟', yes: k === 0, no: 1, skip: k >= 2 },
  ]
  return (
    <Card>
      <div className="flex flex-col items-center gap-1.5">
        {nodes.map((n, i) =>
          n.skip ? null : (
            <div key={i} className="flex w-full items-center gap-2">
              <span className="flex-1 rounded-xl border-2 border-ink/15 px-3 py-2 text-center text-[15px] font-bold">{n.q}</span>
              <span className={cn('w-12 text-center text-sm font-black', n.yes ? 'text-good-strong' : 'text-bad')}>{n.yes ? 'نعم' : 'لا'}</span>
              {!n.yes && <span className="text-ink-3">←</span>}
              {!n.yes && <Badge k={n.no} />}
            </div>
          ),
        )}
        {k === 0 && (
          <div className="mt-1">
            <Badge k={0} />
          </div>
        )}
      </div>
    </Card>
  )
}

/* ───────── القسمة الطويلة: باقي ورا باقي ───────── */

function Division({ n, d, f }: { n: number; d: number; f: number }) {
  const div = longDivision(n, d)
  const rows = Math.min(f, div.steps.length)
  const end = f >= div.steps.length + 1
  const repeatRem = div.cycleAt >= 0 ? div.steps[div.cycleAt].rem : null
  const digits = div.steps.slice(0, rows).map((s) => s.digit).join('')
  return (
    <div className="flex flex-col gap-3">
      <Card>
        <p dir="ltr" className="text-center text-[22px] font-bold break-all">
          {div.sign}
          {Math.abs(n)} ÷ {d} = {div.sign}
          {div.int}
          {div.steps.length > 0 && '.'}
          {digits}
          {end && !div.finite && '…'}
        </p>
        <p className="mt-1 text-center text-sm text-ink-3">
          الجزء الصحيح {div.int}، والباقي {div.firstRem}
        </p>
      </Card>

      <Card className="p-2">
        <div className="grid grid-cols-3 gap-1 text-center text-sm font-bold text-ink-3">
          <span>الباقي × 10</span>
          <span>الخانة</span>
          <span>الباقي الجديد</span>
        </div>
        {div.steps.slice(0, rows).map((s, i) => {
          const hit = end && repeatRem !== null && (s.rem === repeatRem || (i === div.steps.length - 1 && s.next === repeatRem))
          return (
            <div key={i} className="grid animate-[pop_0.2s_ease-out] grid-cols-3 gap-1 border-t border-rule py-1.5 text-center text-lg font-bold">
              <span className={cn(hit && s.rem === repeatRem && 'rounded-md bg-soft ring-1 ring-soft-edge text-primary')}>{s.rem * 10}</span>
              <span>{s.digit}</span>
              <span className={cn(hit && s.next === repeatRem && 'rounded-md bg-soft ring-1 ring-soft-edge text-primary', s.next === 0 && end && 'rounded-md bg-good-soft text-good')}>
                {s.next}
              </span>
            </div>
          )
        })}
      </Card>

      <Reveal show={end}>
        <Card className={div.finite ? 'bg-good-soft' : 'bg-soft ring-1 ring-soft-edge'}>
          <p className="text-center text-[17px] font-black">
            {div.finite ? 'وصلنا لباقٍ معدوم ← الكتابة منتهية' : `الباقي ${repeatRem} رجع ← الخانات ${div.cycle} تتكرر ← دورية غير منتهية`}
          </p>
        </Card>
      </Reveal>
    </div>
  )
}

/* ───────── أشرطة الكسور ───────── */

function Bar({ n, d, color, crossFrom }: { n: number; d: number; color: string; crossFrom?: number }) {
  const units = Math.max(1, Math.ceil(n / d))
  return (
    <div className="flex flex-col gap-1" dir="ltr">
      {Array.from({ length: units }, (_, u) => (
        <div key={u} className="flex h-8 overflow-hidden rounded-lg border-2 border-ink/70">
          {Array.from({ length: d }, (_, c) => {
            const idx = u * d + c
            const on = idx < n
            const crossed = crossFrom !== undefined && on && idx >= crossFrom
            return (
              <span
                key={c}
                className={cn('flex-1 border-ink/40 transition-colors duration-300', c > 0 && 'border-l')}
                style={{
                  background: on ? (crossed ? 'repeating-linear-gradient(45deg,#fbe0d8 0 4px,#b8361d 4px 6px)' : color) : 'transparent',
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

function Bars({ e, f }: { e: Extract<Explain, { kind: 'bars' }>; f: number }) {
  const ka = e.den / e.a[1]
  const kb = e.b ? e.den / e.b[1] : 1
  const A = e.a[0] * ka
  const B = e.b ? e.b[0] * kb : 0
  const result = e.op === '−' ? A - B : A + B
  const ColorA = '#dd451d'
  const ColorB = '#2f6fb5'
  const row = (label: ReactNode, bar: ReactNode) => (
    <div className="flex items-center gap-3">
      <span className="w-20 shrink-0 text-center text-xl font-bold">{label}</span>
      <div className="flex-1">{bar}</div>
    </div>
  )
  return (
    <div className="flex flex-col gap-3">
      <Card className="flex flex-col gap-3">
        <p className="font-bold">{f === 0 ? 'كل كسر شريط:' : `نقسم كل شريط إلى ${e.den} أجزاء متساوية:`}</p>
        {row(
          <MathText text={f === 0 ? frac(e.a[0], e.a[1]) : frac(A, e.den)} />,
          <Bar n={f === 0 ? e.a[0] : A} d={f === 0 ? e.a[1] : e.den} color={ColorA} />,
        )}
        {e.b &&
          row(
            <MathText text={f === 0 ? frac(e.b[0], e.b[1]) : frac(B, e.den)} />,
            <Bar n={f === 0 ? e.b[0] : B} d={f === 0 ? e.b[1] : e.den} color={ColorB} />,
          )}
      </Card>
      <Reveal show={f >= 1}>
        <Card className="bg-soft ring-1 ring-soft-edge text-center text-[17px] font-bold">
          <MathText
            text={`$${bare(frac(e.a[0], e.a[1]))} = ${bare(frac(A, e.den))}${e.b ? `     ,     ${bare(frac(e.b[0], e.b[1]))} = ${bare(frac(B, e.den))}` : ''}$`}
          />
        </Card>
      </Reveal>
      {e.b && (
        <Reveal show={f >= 2}>
          <Card className="flex flex-col gap-3">
            <p className="font-bold">{e.op === '−' ? 'نشطب أجزاء الكسر الثاني:' : 'نضع الأجزاء معاً:'}</p>
            {e.op === '−'
              ? row(<MathText text={frac(result, e.den)} />, <Bar n={A} d={e.den} color={ColorA} crossFrom={result} />)
              : row(<MathText text={frac(result, e.den)} />, <MixedBar a={A} b={B} d={e.den} ca={ColorA} cb={ColorB} />)}
          </Card>
        </Reveal>
      )}
    </div>
  )
}

function MixedBar({ a, b, d, ca, cb }: { a: number; b: number; d: number; ca: string; cb: string }) {
  const units = Math.max(1, Math.ceil((a + b) / d))
  return (
    <div className="flex flex-col gap-1" dir="ltr">
      {Array.from({ length: units }, (_, u) => (
        <div key={u} className="flex h-8 overflow-hidden rounded-lg border-2 border-ink/70">
          {Array.from({ length: d }, (_, c) => {
            const idx = u * d + c
            return <span key={c} className={cn('flex-1 border-ink/40', c > 0 && 'border-l')} style={{ background: idx < a ? ca : idx < a + b ? cb : 'transparent' }} />
          })}
        </div>
      ))}
    </div>
  )
}

/* ───────── نفس المقام ───────── */

function SameDen({ e, f }: { e: Extract<Explain, { kind: 'sameDen' }>; f: number }) {
  const r = e.op === '+' ? e.a[0] + e.b[0] : e.a[0] - e.b[0]
  const d = e.a[1]
  const sg = (x: number) => (x < 0 ? '−' + -x : String(x))
  const big = 'text-3xl font-bold'
  return (
    <div className="flex flex-col gap-3">
      <Card className="text-center">
        <p dir="ltr" className={big}>
          <Frac n={<span className={cn(f >= 1 && 'text-primary')}>{sg(e.a[0])}</span>} d={<span className="rounded bg-ink-blue/15 px-1">{d}</span>} /> {e.op}{' '}
          <Frac n={<span className={cn(f >= 1 && 'text-primary')}>{sg(e.b[0])}</span>} d={<span className="rounded bg-ink-blue/15 px-1">{d}</span>} />
        </p>
        <p className="mt-2 text-sm font-bold text-ink-blue">المقامان متساويان: {d}</p>
      </Card>
      <Reveal show={f >= 1}>
        <Card className="text-center">
          <p className="mb-1 text-sm font-bold text-ink-3">نحسب البسطين فقط:</p>
          <p dir="ltr" className="text-2xl font-bold text-primary">
            {sg(e.a[0])} {e.op} {e.b[0]} = {sg(r)}
          </p>
        </Card>
      </Reveal>
      <Reveal show={f >= 2}>
        <Card className="bg-good-soft text-center">
          <p className={big}>
            <MathText text={frac(r, d)} />
            {r % d === 0 && <MathText text={`$= ${sg(r / d)}$`} />}
          </p>
        </Card>
      </Reveal>
    </div>
  )
}

/* ───────── المضاعفات ───────── */

function Multiples({ a, b, f }: { a: number; b: number; f: number }) {
  const limit = a * b
  const ma = Array.from({ length: limit / a }, (_, i) => a * (i + 1))
  const mb = Array.from({ length: limit / b }, (_, i) => b * (i + 1))
  const common = (x: number) => f >= 1 && ma.includes(x) && mb.includes(x)
  const row = (n: number, ms: number[]) => (
    <div>
      <p className="mb-1.5 text-sm font-bold text-ink-3">مضاعفات {n}:</p>
      <div dir="ltr" className="flex flex-wrap gap-1.5">
        {ms.map((x) => (
          <span key={x} className={cn('rounded-lg px-2.5 py-1 text-lg font-bold transition-colors', common(x) ? 'bg-primary text-white' : 'bg-cream')}>
            {x}
          </span>
        ))}
      </div>
    </div>
  )
  return (
    <div className="flex flex-col gap-3">
      <Card className="flex flex-col gap-3">
        {row(a, ma)}
        {row(b, mb)}
      </Card>
      <Reveal show={f >= 1}>
        <Card className="bg-soft ring-1 ring-soft-edge text-center text-[17px] font-black">المضاعفات المشتركة تظهر في الصفّين معاً</Card>
      </Reveal>
    </div>
  )
}

/* ───────── قائمة أعداد ───────── */

const PICK: Record<Extract<Explain, { kind: 'list' }>['pick'], (k: number) => boolean> = {
  integer: (k) => k === 0,
  decimal: (k) => k <= 1,
  rational: (k) => k <= 2,
  irrational: (k) => k === 3,
}
const PICK_NAME = { integer: 'الأعداد الصحيحة', decimal: 'الأعداد العشرية', rational: 'الأعداد العادية', irrational: 'الأعداد غير العادية' }

function List({ e, f }: { e: Extract<Explain, { kind: 'list' }>; f: number }) {
  const end = f >= e.items.length
  const picked = e.items.filter((x) => PICK[e.pick](natureOf(x.n, x.d)))
  return (
    <div className="flex flex-col gap-3">
      <Card className="grid grid-cols-2 gap-2">
        {e.items.map((x, i) => {
          const k = natureOf(x.n, x.d)
          const shown = i < f
          const dim = end && !PICK[e.pick](k)
          return (
            <div
              key={i}
              className={cn('flex flex-col items-center gap-1 rounded-xl border-2 p-2 transition-opacity', dim && 'opacity-35')}
              style={{ borderColor: shown ? NATURE_COLOR[k] : 'var(--color-rule)' }}
            >
              <span className="text-2xl font-bold">
                <MathText text={x.t} />
              </span>
              {shown ? (
                <span className="animate-[pop_0.2s_ease-out] text-xs font-black" style={{ color: NATURE_COLOR[k] }}>
                  {NATURES[k]}
                </span>
              ) : (
                <span className="text-xs text-ink-3">؟</span>
              )}
            </div>
          )
        })}
      </Card>
      <Reveal show={end}>
        <Card className="bg-soft ring-1 ring-soft-edge text-center text-[17px] font-black">
          {PICK_NAME[e.pick]}: {picked.length}
        </Card>
      </Reveal>
    </div>
  )
}
