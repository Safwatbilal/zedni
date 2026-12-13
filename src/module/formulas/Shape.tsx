// رسومات صغيرة للأشكال والمجسّمات بأسلوب الكتاب: خط أسود، والمخفي متقطّع، والارتفاع/نصف القطر بالأزرق.
export type ShapeId =
  | 'square'
  | 'rect'
  | 'triangle'
  | 'rightTri'
  | 'equi'
  | 'circle'
  | 'para'
  | 'rhombus'
  | 'trapezoid'
  | 'cube'
  | 'box'
  | 'prism'
  | 'cylinder'
  | 'pyramid'
  | 'cone'
  | 'sphere'

const INK = 'var(--fig-ink)'
const BLUE = 'var(--ink-blue)'
const FILL = 'var(--fig-fill)'

export default function Shape({ id, section, className }: { id: ShapeId; section?: boolean; className?: string }) {
  const solid = { fill: FILL, stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' as const }
  const line = { fill: 'none', stroke: INK, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const hidden = { ...line, strokeWidth: 1.5, strokeDasharray: '4 4' }
  const h = { fill: 'none', stroke: BLUE, strokeWidth: 2, strokeLinecap: 'round' as const }
  // مستوٍ قاطع (للمقاطع): شريط أزرق شفاف
  const plane = { fill: BLUE, opacity: 0.22 }

  let body: React.ReactNode = null
  switch (id) {
    case 'square':
      body = <rect x={22} y={10} width={44} height={44} {...solid} />
      break
    case 'rect':
      body = <rect x={10} y={16} width={68} height={36} {...solid} />
      break
    case 'triangle':
      body = (
        <>
          <path d="M8 54h64L30 10z" {...solid} />
          <path d="M30 10v44" {...h} strokeDasharray="4 3" />
        </>
      )
      break
    case 'rightTri':
      body = (
        <>
          <path d="M14 54h56L14 12z" {...solid} />
          <path d="M14 46h8v8" {...line} strokeWidth={1.5} />
        </>
      )
      break
    case 'equi':
      body = (
        <>
          <path d="M14 56h52L40 11z" {...solid} />
          <path d="M40 11v45" {...h} strokeDasharray="4 3" />
        </>
      )
      break
    case 'circle':
      body = (
        <>
          <circle cx={44} cy={32} r={24} {...solid} />
          <path d="M44 32h24" {...h} />
          <circle cx={44} cy={32} r={2} fill={INK} />
        </>
      )
      break
    case 'para':
      body = (
        <>
          <path d="M22 14h56l-14 40H8z" {...solid} />
          <path d="M22 14v40" {...h} strokeDasharray="4 3" />
        </>
      )
      break
    case 'rhombus':
      body = (
        <>
          <path d="M44 6l26 26-26 26-26-26z" {...solid} />
          <path d="M18 32h52M44 6v52" {...h} strokeDasharray="4 3" />
        </>
      )
      break
    case 'trapezoid':
      body = (
        <>
          <path d="M24 14h36l16 40H8z" {...solid} />
          <path d="M24 14v40" {...h} strokeDasharray="4 3" />
        </>
      )
      break
    case 'cube':
      body = (
        <>
          <path d="M14 22h32v32H14zM14 22l12-12h32v32l-12 12M46 22l12-12" {...solid} />
          <path d="M26 10v32h32M26 42l-12 12" {...hidden} />
          {section && <path d="M6 40h44l14-14H20z" {...plane} />}
        </>
      )
      break
    case 'box':
      body = (
        <>
          <path d="M8 26h50v26H8zM8 26l14-12h50v26L58 52M58 26l14-12" {...solid} />
          <path d="M22 14v26h50M22 40 8 52" {...hidden} />
          {section && <path d="M2 42h60l14-14H16z" {...plane} />}
        </>
      )
      break
    case 'prism':
      // موشور قائم قاعدته مثلث: القاعدة التحتانية بمخفيّها، والارتفاع أزرق
      body = (
        <>
          <path d="M14 14 50 8 34 20zM14 52l20 6 16-6" {...solid} />
          <path d="M14 14v38M34 20v38" {...line} />
          <path d="M50 8v44M14 52h36" {...hidden} />
          <path d="M64 8v44" {...h} />
          <path d="M60 8h8M60 52h8" {...h} strokeWidth={1.5} />
        </>
      )
      break
    case 'cylinder':
      body = (
        <>
          <path d="M18 14v38M70 14v38" {...line} />
          <ellipse cx={44} cy={14} rx={26} ry={7} {...solid} />
          <path d="M18 52a26 7 0 0 0 52 0" {...line} />
          <path d="M18 52a26 7 0 0 1 52 0" {...hidden} />
          {!section && <path d="M44 14v38M44 52h26" {...h} />}
          {section && <path d="M4 36h66l14-8H18z" {...plane} />}
          {section && <ellipse cx={44} cy={32} rx={26} ry={7} fill="none" stroke="#d9441e" strokeWidth={2} />}
        </>
      )
      break
    case 'pyramid':
      body = (
        <>
          <path d="M40 6 10 50l26 8 34-10z" {...solid} />
          <path d="M40 6l-4 52" {...line} />
          <path d="M10 50l26-12 34 10M40 6v42" {...hidden} />
          <path d="M40 6v42" {...h} strokeDasharray="4 3" />
          {section && <path d="M8 30h50l14-8H22z" {...plane} />}
        </>
      )
      break
    case 'cone':
      body = (
        <>
          <path d="M44 6 18 50M44 6l26 44" {...line} />
          <path d="M18 50a26 7 0 0 0 52 0" {...solid} />
          <path d="M18 50a26 7 0 0 1 52 0" {...hidden} />
          <path d="M44 6v44h26" {...h} />
          {section && <ellipse cx={44} cy={28} rx={13} ry={3.5} fill="none" stroke="#d9441e" strokeWidth={2} />}
          {section && <path d="M8 32h56l14-8H22z" {...plane} />}
        </>
      )
      break
    case 'sphere':
      body = (
        <>
          <circle cx={44} cy={32} r={25} {...solid} />
          <path d="M19 32a25 7 0 0 0 50 0" {...line} />
          <path d="M19 32a25 7 0 0 1 50 0" {...hidden} />
          <path d="M44 32h25" {...h} />
          <circle cx={44} cy={32} r={2} fill={INK} />
          {section && <path d="M6 22h66l12-8H18z" {...plane} />}
        </>
      )
      break
  }
  return (
    <svg viewBox="0 0 88 64" className={className} aria-hidden>
      {body}
    </svg>
  )
}
