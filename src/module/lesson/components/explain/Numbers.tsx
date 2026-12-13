import { cn } from '@/lib/utils'
import { divisors, euclidChain, gcd, sqrtSplit, subtractChain } from '../../arith'
import type { Explain } from '../../types'
import MathText, { Frac } from '../MathText'
import { FigureView, figureFrames } from './Figure'
import { GraphView, graphFrames } from './Graph'
import { IdentityView, identityFrames } from './Identity'
import { Card, Conclusion, Reveal } from './parts'

// شروح الوحدة الأولى بعد طبيعة الأعداد: القواسم، الطرح المتتالي، إقليدس، الاختزال، الجذور.
// كل إطار بيضيف سطر أو بيضوّي شي، متل جداول الكتاب الملوّنة (ص 10 – 12).

type Of<K extends Explain['kind']> = Extract<Explain, { kind: K }>

export function numbersFrames(e: Explain): number | null {
  switch (e.kind) {
    case 'divisors':
      return e.b ? 3 : 2
    case 'subtract':
      return subtractChain(e.a, e.b).length + 1
    case 'euclid':
      return euclidChain(e.a, e.b).length + 1
    case 'reduce':
      return 3
    case 'sqrt':
      return 3
    case 'sqrtIn':
      return 2
    case 'lines':
      return e.lines.length
    case 'identity':
      return identityFrames()
    case 'numberLine':
      return (e.lines?.length ?? 0) + 1
    case 'graph':
      return graphFrames(e)
    case 'figure':
      return figureFrames(e)
    default:
      return null
  }
}

export function NumbersView({ e, f }: { e: Explain; f: number }) {
  switch (e.kind) {
    case 'divisors':
      return <Divisors e={e} f={f} />
    case 'subtract':
      return <Subtract e={e} f={f} />
    case 'euclid':
      return <Euclid e={e} f={f} />
    case 'reduce':
      return <Reduce e={e} f={f} />
    case 'sqrt':
      return <Sqrt e={e} f={f} />
    case 'sqrtIn':
      return <SqrtIn e={e} f={f} />
    case 'lines':
      return <Lines e={e} f={f} />
    case 'identity':
      return <IdentityView e={e} f={f} />
    case 'numberLine':
      return <NumberLine e={e} f={f} />
    case 'graph':
      return <GraphView e={e} f={f} />
    case 'figure':
      return <FigureView e={e} f={f} />
    default:
      return null
  }
}

/* ───────── قواسم عدد / عددين ───────── */

function Divisors({ e, f }: { e: Of<'divisors'>; f: number }) {
  const da = divisors(e.a)
  const db = e.b ? divisors(e.b) : []
  const g = e.b ? gcd(e.a, e.b) : 0
  const end = e.b ? f >= 2 : f >= 1
  const chip = (x: number, common: boolean) => (
    <span
      key={x}
      className={cn(
        'rounded-lg px-2.5 py-1 text-lg font-bold transition-colors',
        common ? 'bg-primary text-white' : 'bg-cream',
        common && x === g && 'ring-4 ring-primary/30',
      )}
    >
      {x}
    </span>
  )
  const row = (n: number, ds: number[], other: number[]) => (
    <div className="animate-[pop_0.25s_ease-out]">
      <p className="mb-1.5 text-sm font-bold text-ink-3">قواسم {n}:</p>
      <div dir="ltr" className="flex flex-wrap gap-1.5">
        {ds.map((x) => chip(x, end && !!e.b && other.includes(x)))}
      </div>
    </div>
  )
  return (
    <div className="flex flex-col gap-3">
      <Card className="flex flex-col gap-3">
        {row(e.a, da, db)}
        {e.b && f >= 1 && row(e.b, db, da)}
      </Card>
      {e.b ? (
        <Conclusion show={end}>
          القواسم المشتركة: <bdi dir="ltr">{da.filter((x) => db.includes(x)).join(' , ')}</bdi>
          <br />
          {g === 1 ? 'القاسم المشترك الوحيد 1 ← العددان أوليان فيما بينهما' : `أكبرها GCD(${e.a}, ${e.b}) = ${g}`}
        </Conclusion>
      ) : (
        <Reveal show={end}>
          <Card>
            <p className="mb-2 text-sm font-bold text-ink-3">كل قاسم k معه قاسم آخر هو {e.a} ÷ k:</p>
            <div dir="ltr" className="flex flex-wrap justify-center gap-2 text-lg font-bold">
              {da.filter((k) => k * k <= e.a).map((k) => (
                <span key={k} className="rounded-lg bg-cream px-2.5 py-1">
                  {k} × {e.a / k}
                </span>
              ))}
            </div>
          </Card>
        </Reveal>
      )}
    </div>
  )
}

/* ───────── خوارزمية الطرح المتتالي ───────── */

function Subtract({ e, f }: { e: Of<'subtract'>; f: number }) {
  const rows = subtractChain(e.a, e.b)
  const shown = Math.min(f + 1, rows.length)
  const end = f >= rows.length
  // آخر سطر ناتجه غير معدوم (هو الـ GCD)
  const lastAt = rows.map((r) => r.r > 0).lastIndexOf(true)
  const last = lastAt >= 0 ? rows[lastAt].r : rows[rows.length - 1]?.b
  return (
    <div className="flex flex-col gap-3">
      <Card className="p-2">
        <div dir="ltr" className="grid grid-cols-3 gap-1 text-center text-sm font-bold text-ink-3">
          <span>a</span>
          <span>b</span>
          <span>a − b</span>
        </div>
        {rows.slice(0, shown).map((r, i) => (
          <div key={i} dir="ltr" className="grid animate-[pop_0.2s_ease-out] grid-cols-3 gap-1 border-t border-rule py-1.5 text-center text-lg font-bold">
            <span>{r.a}</span>
            <span>{r.b}</span>
            <span className={cn(end && i === lastAt && 'rounded-md bg-soft ring-1 ring-soft-edge text-primary', end && r.r === 0 && 'rounded-md bg-good-soft text-good')}>{r.r}</span>
          </div>
        ))}
      </Card>
      {!end && <p className="text-center text-sm text-ink-3">نطرح الأصغر من الأكبر، ونكمل بالأصغر والناتج</p>}
      <Conclusion show={end} ok>
        آخر ناتج طرح غير معدوم هو {last}
        <br />
        <bdi dir="ltr">
          GCD({e.a}, {e.b}) = {last}
        </bdi>
      </Conclusion>
    </div>
  )
}

/* ───────── خوارزمية إقليدس ───────── */

function Euclid({ e, f }: { e: Of<'euclid'>; f: number }) {
  const rows = euclidChain(e.a, e.b)
  const shown = Math.min(f + 1, rows.length)
  const end = f >= rows.length
  const g = gcd(e.a, e.b)
  return (
    <div className="flex flex-col gap-3">
      <Card className="flex flex-col gap-1.5">
        {rows.slice(0, shown).map((r, i) => (
          <p key={i} dir="ltr" className="animate-[pop_0.2s_ease-out] text-center text-[20px] font-bold">
            {r.a} = {r.k} × {r.b} +{' '}
            <span className={cn('rounded-md px-1', r.r === 0 ? 'bg-good-soft text-good' : end && r.r === g ? 'bg-soft ring-1 ring-soft-edge text-primary' : 'bg-cream')}>{r.r}</span>
          </p>
        ))}
      </Card>
      {!end && <p className="text-center text-sm text-ink-3">نقسم، ثم نكمل بالمقسوم عليه والباقي</p>}
      <Conclusion show={end} ok>
        آخر باقٍ غير معدوم هو {g}
        <br />
        <bdi dir="ltr">
          GCD({e.a}, {e.b}) = {g}
        </bdi>
      </Conclusion>
    </div>
  )
}

/* ───────── اختزال كسر بالـ GCD ───────── */

function Reduce({ e, f }: { e: Of<'reduce'>; f: number }) {
  const g = gcd(e.n, e.d)
  const sign = e.n < 0 ? '−' : ''
  const n = Math.abs(e.n)
  const big = 'text-3xl font-bold'
  return (
    <div className="flex flex-col gap-3">
      <div dir="ltr" className="py-2 text-center text-4xl font-bold">
        {sign}
        <Frac n={n} d={e.d} />
      </div>
      <Card className="text-center text-[18px] font-bold">
        <bdi dir="ltr">
          GCD({n}, {e.d}) = {g}
        </bdi>
      </Card>
      <Reveal show={f >= 1}>
        <Card className={cn('text-center', big)}>
          <bdi dir="ltr">
          {sign}
          <Frac
            n={
              <>
                {n / g} × <span className="text-primary">{g}</span>
              </>
            }
            d={
              <>
                {e.d / g} × <span className="text-primary">{g}</span>
              </>
            }
          />
          {f >= 2 && (
            <>
              {' '}
              = {sign}
              <Frac n={n / g} d={e.d / g} />
            </>
          )}
          </bdi>
        </Card>
      </Reveal>
      <Conclusion show={f >= 2} ok>
        قسمنا البسط والمقام على {g} ← كسر مختزل بخطوة واحدة
      </Conclusion>
    </div>
  )
}

/* ───────── √c = k√m ───────── */

function Sqrt({ e, f }: { e: Of<'sqrt'>; f: number }) {
  const { k, m } = sqrtSplit(e.c)
  const a = e.a ?? 1
  const pre = a === 1 ? '' : String(a)
  const squares = Array.from({ length: Math.floor(Math.sqrt(e.c)) }, (_, i) => (i + 1) ** 2).filter((s) => s > 1)
  const res = m === 1 ? String(a * k) : `${a * k === 1 ? '' : a * k}√${m}`
  return (
    <div className="flex flex-col gap-3">
      <div className="py-1 text-center text-4xl font-bold">
        <MathText text={`$${pre}√${e.c}$`} />
      </div>
      <Card>
        <p className="mb-2 text-sm font-bold text-ink-3">المربعات الأصغر من {e.c}، وأيّها يقسمه؟</p>
        <div dir="ltr" className="flex flex-wrap gap-1.5">
          {squares.map((s) => {
            const divides = e.c % s === 0
            return (
              <span
                key={s}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-lg font-bold',
                  f >= 1 && divides ? 'bg-primary text-white' : 'bg-cream',
                  f >= 1 && !divides && 'opacity-40',
                  f >= 1 && s === k * k && 'ring-4 ring-primary/30',
                )}
              >
                {s}
              </span>
            )
          })}
        </div>
      </Card>
      <Reveal show={f >= 1}>
        <p className="text-center text-sm font-bold text-ink-3">{k > 1 ? `نختار أكبرها: ${k * k} = ${k}²` : 'لا يقسمه أي مربع ← لا يبسّط'}</p>
      </Reveal>
      <Conclusion show={f >= 2} ok>
        <MathText text={k > 1 ? `$${pre}√${e.c} = ${pre}√(${k}² × ${m}) = ${pre ? `${pre} × ${k}√${m} = ` : ''}${res}$` : `$${pre}√${e.c}$`} />
      </Conclusion>
    </div>
  )
}

/* ───────── a√b = √c ───────── */

function SqrtIn({ e, f }: { e: Of<'sqrtIn'>; f: number }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="py-1 text-center text-4xl font-bold">
        <MathText text={`$${e.a}√${e.b}$`} />
      </div>
      <Card className="text-center text-2xl font-bold">
        <MathText text={`$${e.a} = √${e.a}² = √${e.a * e.a}$`} />
      </Card>
      <Conclusion show={f >= 1} ok>
        <MathText text={`$${e.a}√${e.b} = √${e.a * e.a} × √${e.b} = √(${e.a * e.a} × ${e.b}) = √${e.a * e.a * e.b}$`} />
      </Conclusion>
    </div>
  )
}

/* ───────── خطوات حساب، سطر ورا سطر ───────── */

function Lines({ e, f }: { e: Of<'lines'>; f: number }) {
  return (
    <div className="flex flex-col gap-2.5">
      {e.lines.slice(0, f + 1).map((l, i) => (
        <Card key={i} className={cn('animate-[pop_0.25s_ease-out] text-center text-[20px] leading-[2] font-bold', i === e.lines.length - 1 && f >= i && 'bg-good-soft')}>
          <MathText text={l} />
        </Card>
      ))}
    </div>
  )
}

/* ───────── متراجحة: خطوات الحل ثم مستقيم الأعداد (ص 54 – 55) ───────── */

function NumberLine({ e, f }: { e: Of<'numberLine'>; f: number }) {
  const steps = e.lines ?? []
  const drawn = f >= steps.length
  const right = e.op === '>' || e.op === '≥'
  const wide = e.op === '≤' || e.op === '≥'
  const atText = e.atText ?? String(e.at).replace('-', '−')
  return (
    <div className="flex flex-col gap-2.5">
      {steps.slice(0, f + 1).map((l, i) => (
        <Card key={i} className="animate-[pop_0.25s_ease-out] text-center text-[20px] leading-[2] font-bold">
          <MathText text={l} />
        </Card>
      ))}
      <Reveal show={drawn}>
        <Card>
          <AxisSvg at={e.at} right={right} wide={wide} atText={Number.isInteger(e.at) ? null : atText} />
          <p className="mt-1 text-center text-[13px] font-bold text-ink-3">
            {wide ? 'القوس مغلق: العدد ' : 'القوس مفتوح: العدد '}
            <MathText text={`$${atText}$`} />
            {wide ? ' من الحلول' : ' ليس من الحلول'}
          </p>
        </Card>
      </Reveal>
      <Conclusion show={drawn} ok>
        <MathText text={`$x ${e.op} ${atText}$`} />
      </Conclusion>
    </div>
  )
}

function AxisSvg({ at, right, wide, atText }: { at: number; right: boolean; wide: boolean; atText: string | null }) {
  const lo = Math.floor(at) - 4
  const hi = Math.ceil(at) + 4
  const X = (v: number) => 18 + ((v - lo) / (hi - lo)) * 284
  const y = 40
  const ax = X(at)
  const ticks = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  // القوس بيفتح لبرّا الحلول إذا كانت تامة، ولجوّاتها إذا كانت واسعة
  const opensRight = right === wide
  const bx = opensRight ? 7 : -7
  return (
    <svg viewBox="0 0 320 78" className="w-full" direction="ltr">
      <line x1={8} y1={y} x2={312} y2={y} stroke="var(--fig-axis)" strokeWidth={2} />
      <path d={`M306 ${y - 5} L313 ${y} L306 ${y + 5}`} fill="none" stroke="var(--fig-axis)" strokeWidth={2} />
      <line
        x1={ax}
        y1={y}
        x2={right ? 310 : 10}
        y2={y}
        stroke="var(--color-primary)"
        strokeWidth={6}
        strokeLinecap="round"
        className="animate-[pop_0.4s_ease-out]"
      />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={y - 5} x2={X(t)} y2={y + 5} stroke="var(--fig-axis)" strokeWidth={1.5} />
          <text
            x={X(t)}
            y={y + 24}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill={t === at ? 'var(--color-primary)' : 'var(--fig-mute)'}
          >
            {String(t).replace('-', '−')}
          </text>
        </g>
      ))}
      <path
        d={`M${ax + bx} ${y - 14} L${ax} ${y - 14} L${ax} ${y + 14} L${ax + bx} ${y + 14}`}
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {atText && (
        <text x={ax} y={y - 20} textAnchor="middle" fontSize={14} fontWeight={800} fill="var(--color-primary)">
          {atText.replace(/\$/g, '')}
        </text>
      )}
    </svg>
  )
}
