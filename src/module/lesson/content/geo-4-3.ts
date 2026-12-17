import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الرابعة، الدرس 3: مقاطع مجسّمات (ص 70 – 77).
// الأشكال مرسومة بالرسم الفراغي متل الكتاب: الأحرف المخفية متقطّعة،
// والدوائر بتنرسم قطعاً ناقصاً من نقاط مخفية (نصفها الخلفي متقطّع).

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const N = 24

/** دائرة بالرسم الفراغي: قطع ناقص من 24 نقطة مخفية، نصفه الخلفي (فوق) متقطّع أو كامل */
const ring = (id: string, cx: number, cy: number, rx: number, ry: number, back: 'dashed' | 'solid' = 'dashed'): Figure => {
  const points: Pt[] = Array.from({ length: N }, (_, i) => ({
    id: `~${id}${i}`,
    x: r2(cx + rx * Math.cos((2 * Math.PI * i) / N)),
    y: r2(cy + ry * Math.sin((2 * Math.PI * i) / N)),
    hide: true,
  }))
  const segments: Sg[] = points.map((p, i) => ({ from: p.id, to: points[(i + 1) % N].id, ...(back === 'dashed' && i < N / 2 ? { dashed: true } : {}) }))
  return { points, segments }
}
const ringIds = (id: string) => Array.from({ length: N }, (_, i) => `~${id}${i}`)

/** دمج أجزاء شكل */
const fig = (...parts: Figure[]): Figure => ({
  points: parts.flatMap((p) => p.points),
  segments: parts.flatMap((p) => p.segments ?? []),
  circles: parts.flatMap((p) => p.circles ?? []),
  angles: parts.flatMap((p) => p.angles ?? []),
  fills: parts.flatMap((p) => p.fills ?? []),
  texts: parts.flatMap((p) => p.texts ?? []),
})
const h = (id: string, x: number, y: number): Pt => ({ id, x, y, hide: true })

const SEC = '#f3b6a6'

// ── نشاط 1 (ص 70): متوازي مستطيلات ومقطع يمر بـ M ويوازي الوجه ℱ
const boxFace: Figure = {
  points: [
    h('p1', 0, 0), h('p2', 6, 0), h('p3', 6, 2), h('p4', 0, 2),
    h('q1', 1.5, 1), h('q2', 7.5, 1), h('q3', 7.5, 3), h('q4', 1.5, 3),
    h('s1', 4, 0), h('s2', 4, 2), h('s3', 5.5, 3), h('s4', 5.5, 1),
    { id: 'M', x: 4.75, y: 2.5, at: 'n' },
  ],
  segments: [
    { from: 'p1', to: 'p2' }, { from: 'p2', to: 'p3' }, { from: 'p3', to: 'p4' }, { from: 'p4', to: 'p1' },
    { from: 'p4', to: 'q4' }, { from: 'q4', to: 'q3' }, { from: 'q3', to: 'p3' }, { from: 'p2', to: 'q2' }, { from: 'q2', to: 'q3' },
    { from: 'q1', to: 'p1', dashed: true }, { from: 'q1', to: 'q2', dashed: true }, { from: 'q1', to: 'q4', dashed: true },
    { from: 's1', to: 's2', color: '#b8361d' }, { from: 's2', to: 's3', color: '#b8361d' }, { from: 's3', to: 's4', dashed: true, color: '#b8361d' }, { from: 's4', to: 's1', dashed: true, color: '#b8361d' },
  ],
  fills: [{ pts: ['p2', 'q2', 'q3', 'p3'], color: '#cfe3f5' }, { pts: ['s1', 's2', 's3', 's4'], color: SEC }],
  texts: [{ x: 6.75, y: 1.3, text: 'ℱ' }, { x: 4.75, y: 1.2, text: '(P)' }],
}

// ── نشاط 5 (ص 70): مقطع يحوي [CD] ويوازي الحرف [AB]
const boxEdge: Figure = {
  points: [
    h('p1', 0, 0), h('p4', 0, 2), h('q1', 1.5, 1), h('q4', 1.5, 3),
    { id: 'A', x: 6, y: 2, at: 'nw' }, { id: 'B', x: 6, y: 0, at: 's' }, { id: 'D', x: 7.5, y: 3, at: 'ne' }, h('q2', 7.5, 1),
    { id: 'C', x: 4, y: 2, at: 'n' }, h('c0', 4, 0),
  ],
  segments: [
    { from: 'p1', to: 'B' }, { from: 'B', to: 'A' }, { from: 'A', to: 'C' }, { from: 'C', to: 'p4' }, { from: 'p4', to: 'p1' },
    { from: 'p4', to: 'q4' }, { from: 'q4', to: 'D' }, { from: 'D', to: 'A' }, { from: 'B', to: 'q2' }, { from: 'q2', to: 'D' },
    { from: 'q1', to: 'p1', dashed: true }, { from: 'q1', to: 'q2', dashed: true }, { from: 'q1', to: 'q4', dashed: true },
    { from: 'C', to: 'D', color: '#b8361d' }, { from: 'C', to: 'c0', color: '#b8361d' }, { from: 'c0', to: 'q2', dashed: true, color: '#b8361d' },
  ],
  fills: [{ pts: ['C', 'D', 'q2', 'c0'], color: SEC }],
  texts: [{ x: 5.4, y: 1.4, text: '(P)' }],
}

// ── أسطوانة نصف قطرها 4 ومقطع يوازي القاعدة (نشاط 2 ص 70، وتعلّم ص 72)
const cylBase: Figure = fig(
  ring('b', 0, 0, 4, 1.2),
  ring('t', 0, 8, 4, 1.2, 'solid'),
  ring('m', 0, 4, 4, 1.2),
  {
    points: [
      { id: 'O', x: 0, y: 8, at: 'n' }, { id: "O'", label: 'O′', x: 0, y: 0, at: 's' }, { id: 'I', x: 0, y: 4, at: 'w' }, { id: 'J', x: 4, y: 4, at: 'e' },
      h('l0', -4, 0), h('l1', -4, 8), h('r0', 4, 0), h('r1', 4, 8),
    ],
    segments: [{ from: 'l0', to: 'l1' }, { from: 'r0', to: 'r1' }, { from: 'O', to: "O'", dashed: true }, { from: 'I', to: 'J', label: '4 cm' }],
    fills: [{ pts: ringIds('m'), color: SEC }],
  },
)

// ── نشاط 6 (ص 71): أسطوانة r = 3 ، OO′ = 6 ، AB = 4 ، مقطع يوازي المحور
const cylAxis: Figure = fig(ring('b', 0, 0, 3, 1), ring('t', 0, 6, 3, 1, 'solid'), {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' }, { id: "O'", label: 'O′', x: 0, y: 6, at: 'n' },
    { id: 'A', x: -2, y: -0.75, at: 'sw' }, { id: 'B', x: 2, y: -0.75, at: 'se' }, { id: 'C', x: 2, y: 5.25, at: 'e' }, { id: 'D', x: -2, y: 5.25, at: 'w' },
    h('l0', -3, 0), h('l1', -3, 6), h('r0', 3, 0), h('r1', 3, 6),
  ],
  segments: [
    { from: 'l0', to: 'l1' }, { from: 'r0', to: 'r1' }, { from: 'O', to: "O'", dashed: true },
    { from: 'A', to: 'B', label: '4 cm', color: '#b8361d' }, { from: 'B', to: 'C', color: '#b8361d' }, { from: 'C', to: 'D', color: '#b8361d' }, { from: 'D', to: 'A', color: '#b8361d' },
  ],
  fills: [{ pts: ['A', 'B', 'C', 'D'], color: SEC }],
})

// ── كرة تنس (نشاط 7 ص 71): R = 2 ، OI = 1.2
const tennis: Figure = fig(ring('s', 0, 1.2, 1.6, 0.35), {
  points: [{ id: 'O', x: 0, y: 0, at: 's' }, { id: 'I', x: 0, y: 1.2, at: 'n' }, { id: 'A', x: 1.6, y: 1.2, at: 'e' }],
  segments: [{ from: 'O', to: 'I', dashed: true }, { from: 'I', to: 'A' }, { from: 'O', to: 'A' }],
  circles: [{ center: 'O', r: 2 }],
  angles: [{ at: 'I', from: 'O', to: 'A', right: true }],
})

// ── مقطع متوازي المستطيلات يوازي الوجه ABCD (تعلّم ص 71، الشكل ❶)
const boxLearn: Figure = {
  points: [
    { id: 'A', x: 0, y: 2, at: 'nw' }, { id: 'B', x: 0, y: 0, at: 'sw' }, { id: 'C', x: 1.2, y: 1, at: 'ne' }, { id: 'D', x: 1.2, y: 3, at: 'n' },
    { id: 'E', x: 3, y: 2, at: 'nw' }, { id: 'F', x: 3, y: 0, at: 's' }, { id: 'G', x: 4.2, y: 1, at: 'se' }, { id: 'H', x: 4.2, y: 3, at: 'n' },
    h('u1', 8, 0), h('u2', 8, 2), h('u3', 9.2, 1), h('u4', 9.2, 3),
  ],
  segments: [
    { from: 'B', to: 'u1' }, { from: 'u1', to: 'u2' }, { from: 'u2', to: 'A' }, { from: 'A', to: 'B' },
    { from: 'A', to: 'D' }, { from: 'D', to: 'u4' }, { from: 'u4', to: 'u2' }, { from: 'u1', to: 'u3' }, { from: 'u3', to: 'u4' },
    { from: 'C', to: 'B', dashed: true }, { from: 'C', to: 'D', dashed: true }, { from: 'C', to: 'u3', dashed: true },
    { from: 'E', to: 'F' }, { from: 'E', to: 'H' }, { from: 'H', to: 'G', dashed: true }, { from: 'G', to: 'F', dashed: true },
  ],
  fills: [{ pts: ['A', 'B', 'C', 'D'], color: '#cfe3f5' }, { pts: ['E', 'F', 'G', 'H'], color: '#cfe3f5' }],
}

// ── أسطوانة h = 1 ، r = 1 (دورة 2019 القنيطرة)
const cylSmall: Figure = fig(ring('b', 0, 0, 1, 0.3), ring('t', 0, 1, 1, 0.3, 'solid'), {
  points: [
    { id: 'O', x: 0, y: 1, at: 'n' }, h('o2', 0, 0), h('l0', -1, 0), h('l1', -1, 1), { id: 'M', x: 1, y: 0, at: 'e' }, h('r1', 1, 1),
  ],
  segments: [{ from: 'l0', to: 'l1' }, { from: 'M', to: 'r1' }, { from: 'O', to: 'o2', dashed: true, label: 'h' }, { from: 'o2', to: 'M', dashed: true, label: 'r' }],
})

// ── مخروط ومقطع يوازي قاعدته (تعلّم ص 72): IJ/OA = SI/SO = SJ/SA
const coneLearn: Figure = fig(ring('b', 0, 0, 4, 1.1), ring('m', 0, 4, 2, 0.55), {
  points: [
    { id: 'S', x: 0, y: 8, at: 'n' }, { id: 'O', x: 0, y: 0, at: 'w' }, { id: 'A', x: 4, y: 0, at: 'se' },
    { id: 'I', x: 0, y: 4, at: 'w' }, { id: 'J', x: 2, y: 4, at: 'e' }, h('l0', -4, 0),
  ],
  segments: [
    { from: 'S', to: 'l0' }, { from: 'S', to: 'J' }, { from: 'J', to: 'A' },
    { from: 'S', to: 'I', dashed: true }, { from: 'I', to: 'O', dashed: true }, { from: 'I', to: 'J', dashed: true }, { from: 'O', to: 'A', dashed: true },
  ],
  fills: [{ pts: ringIds('m'), color: SEC }],
  angles: [{ at: 'O', from: 'S', to: 'A', right: true }],
})

// ── هرم SABCD ومقطع IJKL يوازي قاعدته (تعلّم ص 72)
const pyrLearn: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' }, { id: 'B', x: 6, y: 0, at: 'se' }, { id: 'C', x: 8, y: 2, at: 'e' }, { id: 'D', x: 2, y: 2, at: 'w' },
    { id: 'S', x: 4, y: 9, at: 'n' }, { id: 'I', x: 2, y: 4.5, at: 'w' }, { id: 'J', x: 5, y: 4.5, at: 'se' }, { id: 'K', x: 6, y: 5.5, at: 'e' }, { id: 'L', x: 3, y: 5.5, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'S', to: 'I' }, { from: 'I', to: 'A' }, { from: 'S', to: 'J' }, { from: 'J', to: 'B' }, { from: 'S', to: 'K' }, { from: 'K', to: 'C' },
    { from: 'S', to: 'L', dashed: true }, { from: 'L', to: 'D', dashed: true }, { from: 'A', to: 'D', dashed: true }, { from: 'D', to: 'C', dashed: true },
    { from: 'I', to: 'J' }, { from: 'J', to: 'K' }, { from: 'K', to: 'L', dashed: true }, { from: 'L', to: 'I', dashed: true },
  ],
  fills: [{ pts: ['I', 'J', 'K', 'L'], color: SEC }],
}

// ── مقطع كرة بمستوٍ (تعلّم ص 73)
const sphereLearn: Figure = fig(ring('s', 0, 2, 2.24, 0.45), {
  points: [{ id: 'O', x: 0, y: 0, at: 's' }, { id: 'I', x: 0, y: 2, at: 'n' }, { id: 'J', x: 2.24, y: 2, at: 'e' }],
  segments: [{ from: 'O', to: 'I', dashed: true }, { from: 'I', to: 'J' }, { from: 'O', to: 'J', label: 'R' }],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'I', from: 'O', to: 'J', right: true }],
})

// ── مثال ص 73 – 74: متوازي المستطيلات EF = 5 ، FG = 2.5 ، GC = 2 ، AI = 1.5 ، FJ = 0.5
const boxExact: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'sw' }, { id: 'F', x: 5, y: 0, at: 's' }, { id: 'B', x: 5, y: 2, at: 'nw' }, { id: 'A', x: 0, y: 2, at: 'w' },
    { id: 'H', x: 2, y: 1.2, at: 'nw' }, { id: 'G', x: 7, y: 1.2, at: 'e' }, { id: 'C', x: 7, y: 3.2, at: 'ne' }, { id: 'D', x: 2, y: 3.2, at: 'nw' },
    { id: 'I', x: 1.5, y: 2, at: 'n' }, { id: 'J', x: 4.5, y: 0, at: 's' }, { id: 'L', x: 3.5, y: 3.2, at: 'n' }, { id: 'K', x: 6.5, y: 1.2, at: 'n' },
    { id: 'M', x: 1.5, y: 0, at: 's' },
  ],
  segments: [
    { from: 'E', to: 'M' }, { from: 'M', to: 'J', label: '3 cm' }, { from: 'J', to: 'F' }, { from: 'F', to: 'B' }, { from: 'B', to: 'I' }, { from: 'I', to: 'A' }, { from: 'A', to: 'E', label: '2 cm' },
    { from: 'A', to: 'D' }, { from: 'D', to: 'L' }, { from: 'L', to: 'C' }, { from: 'C', to: 'B' }, { from: 'F', to: 'G' }, { from: 'G', to: 'C' },
    { from: 'E', to: 'H', dashed: true }, { from: 'H', to: 'G', dashed: true }, { from: 'H', to: 'D', dashed: true },
    { from: 'I', to: 'J', color: '#b8361d' }, { from: 'I', to: 'L', color: '#b8361d' }, { from: 'J', to: 'K', dashed: true, color: '#b8361d' }, { from: 'K', to: 'L', dashed: true, color: '#b8361d' },
    { from: 'I', to: 'M', dashed: true },
  ],
  fills: [{ pts: ['I', 'J', 'K', 'L'], color: '#cfe3f5' }],
  angles: [{ at: 'M', from: 'I', to: 'J', right: true }],
}
// الرسم بالقيم التامة (ص 74): المثلث IMJ ثم المستطيل IJKL
const boxExactFlat: Figure = {
  points: [
    { id: 'M', x: 0, y: 0, at: 'sw' }, { id: 'J', x: 3, y: 0, at: 'se' }, { id: 'I', x: 0, y: 2, at: 'w' },
    { id: 'L', x: 1.39, y: 4.08, at: 'n' }, { id: 'K', x: 4.39, y: 2.08, at: 'e' },
  ],
  segments: [
    { from: 'I', to: 'M', label: '2 cm' }, { from: 'M', to: 'J', label: '3 cm' }, { from: 'I', to: 'J' },
    { from: 'J', to: 'K', label: '2.5 cm' }, { from: 'K', to: 'L' }, { from: 'L', to: 'I' },
  ],
  fills: [{ pts: ['I', 'J', 'K', 'L'], color: '#cfe3f5' }],
  angles: [{ at: 'M', from: 'I', to: 'J', right: true }, { at: 'I', from: 'L', to: 'J', right: true }],
}

// ── مثال ص 74: مخروط SO = 10 ، OM = 4 ، SA = 6
const coneArea: Figure = fig(ring('b', 0, 0, 4, 1.1), ring('m', 0, 4, 2.4, 0.66), {
  points: [
    { id: 'S', x: 0, y: 10, at: 'n' }, { id: 'O', x: 0, y: 0, at: 'w' }, { id: 'M', x: 4, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 4, at: 'w' }, { id: 'N', x: 2.4, y: 4, at: 'e' }, h('l0', -4, 0),
  ],
  segments: [
    { from: 'S', to: 'l0' }, { from: 'S', to: 'N' }, { from: 'N', to: 'M' },
    { from: 'S', to: 'A', dashed: true, label: '6' }, { from: 'A', to: 'O', dashed: true }, { from: 'A', to: 'N', dashed: true }, { from: 'O', to: 'M', dashed: true, label: '4' },
  ],
  fills: [{ pts: ringIds('m'), color: '#f8eaa0' }],
  angles: [{ at: 'O', from: 'S', to: 'M', right: true }],
})

// ── دورة 2025 التمرين الرابع: مخروط SO₁ = 12 ، نصف القطر 6 ، المستوي على بعد 4 من القاعدة
const cone2025: Figure = fig(ring('b', 0, 0, 6, 1.5), ring('m', 0, 4, 4, 1), {
  points: [
    { id: 'S', x: 0, y: 12, at: 'n' }, { id: 'P', label: 'O₁', x: 0, y: 0, at: 'w' }, { id: 'A', x: 6, y: 0, at: 'se' },
    { id: 'Q', label: 'O₂', x: 0, y: 4, at: 'w' }, { id: 'N', x: 4, y: 4, at: 'e' }, h('l0', -6, 0),
  ],
  segments: [
    { from: 'S', to: 'l0' }, { from: 'S', to: 'N' }, { from: 'N', to: 'A' },
    { from: 'S', to: 'Q', dashed: true }, { from: 'Q', to: 'P', dashed: true, label: '4' }, { from: 'Q', to: 'N', dashed: true }, { from: 'P', to: 'A', dashed: true, label: '6' },
  ],
  fills: [{ pts: ringIds('m'), color: SEC }],
  angles: [{ at: 'P', from: 'S', to: 'A', right: true }],
})

// ── مثال ص 75: هرم منتظم SABCD ، ضلع القاعدة 6 ، SO = 12 ، SG = 9 (k = 3/4)
const frustum: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' }, { id: 'B', x: 6, y: 0, at: 'se' }, { id: 'C', x: 8.4, y: 1.8, at: 'e' }, { id: 'D', x: 2.4, y: 1.8, at: 'w' },
    { id: 'S', x: 4.2, y: 12.9, at: 'n' }, { id: 'O', x: 4.2, y: 0.9, at: 's' }, { id: 'G', x: 4.2, y: 3.9, at: 'e' },
    { id: "A'", label: 'A′', x: 1.05, y: 3.23, at: 'w' }, { id: "B'", label: 'B′', x: 5.55, y: 3.23, at: 'se' }, { id: "C'", label: 'C′', x: 7.35, y: 4.58, at: 'e' }, { id: "D'", label: 'D′', x: 2.85, y: 4.58, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'S', to: 'A' }, { from: 'S', to: 'B' }, { from: 'S', to: 'C' },
    { from: 'S', to: 'D', dashed: true }, { from: 'A', to: 'D', dashed: true }, { from: 'D', to: 'C', dashed: true }, { from: 'S', to: 'O', dashed: true },
    { from: "A'", to: "B'" }, { from: "B'", to: "C'" }, { from: "C'", to: "D'", dashed: true }, { from: "D'", to: "A'", dashed: true },
  ],
  fills: [{ pts: ["A'", "B'", "C'", "D'"], color: SEC }],
}

// ── دورة 2024 التمرين الثالث: مخروطان متقابلان بالرأس S ، IA = 3 ، KS = 8 ، KB = 6
const cones2024: Figure = fig(ring('t', 0, 4, 3, 0.8, 'solid'), ring('b', 0, -8, 6, 1.6), {
  points: [
    { id: 'S', x: 0, y: 0, at: 'e' }, { id: 'I', x: 0, y: 4, at: 'n' }, { id: 'A', x: 3, y: 4, at: 'e' },
    { id: 'K', x: 0, y: -8, at: 's' }, { id: 'B', x: -6, y: -8, at: 'w' }, h('t1', -3, 4), h('b1', 6, -8),
  ],
  segments: [
    { from: 'A', to: 'S' }, { from: 'S', to: 'B' }, { from: 't1', to: 'S' }, { from: 'S', to: 'b1' },
    { from: 'I', to: 'A', label: '3' }, { from: 'I', to: 'S', dashed: true }, { from: 'S', to: 'K', dashed: true, label: '8' }, { from: 'K', to: 'B', dashed: true, label: '6' },
  ],
})

// ── دورة 2018 التمرين الخامس: جذع مخروط h = 8 ، r′ = 4 ، r = 6
const coneFrustum: Figure = fig(ring('b', 0, 0, 6, 1.5), ring('t', 0, 8, 4, 1, 'solid'), {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' }, { id: 'A', x: 6, y: 0, at: 'e' }, { id: "O'", label: 'O′', x: 0, y: 8, at: 'n' }, { id: 'B', x: 4, y: 8, at: 'e' },
    h('l0', -6, 0), h('l1', -4, 8),
  ],
  segments: [
    { from: 'l0', to: 'l1' }, { from: 'A', to: 'B' },
    { from: 'O', to: "O'", label: '8' }, { from: 'O', to: 'A', label: '6' }, { from: "O'", to: 'B', label: '4' },
  ],
  fills: [{ pts: ['O', 'A', 'B', "O'"], color: '#f8eaa0' }],
  angles: [{ at: 'O', from: "O'", to: 'A', right: true }, { at: "O'", from: 'O', to: 'B', right: true }],
})

// ── مثال ص 76: R = 3 ، OI = 2 — المثلث OIJ بالقيم التامة
const sphereFlat: Figure = {
  points: [{ id: 'O', x: 0, y: 0, at: 'sw' }, { id: 'I', x: 0, y: 2, at: 'nw' }, { id: 'J', x: 2.24, y: 2, at: 'ne' }],
  segments: [{ from: 'O', to: 'I', label: '2 cm' }, { from: 'I', to: 'J' }, { from: 'O', to: 'J', label: '3 cm' }],
  angles: [{ at: 'I', from: 'O', to: 'J', right: true }],
}

// ── تحقّق من فهمك ① (ص 76): مكعب، الوجه الأزرق أمامي، الأخضر جانبي، CD قطر الوجه العلوي
const cube: Figure = {
  points: [
    h('u1', 0, 0), { id: 'B', x: 4, y: 0, at: 's' }, { id: 'A', x: 4, y: 4, at: 'sw' }, { id: 'C', x: 0, y: 4, at: 'w' },
    { id: 'D', x: 5.6, y: 5.3, at: 'ne' }, h('u2', 1.6, 5.3), h('u3', 5.6, 1.3), h('u4', 1.6, 1.3),
  ],
  segments: [
    { from: 'u1', to: 'B' }, { from: 'B', to: 'A' }, { from: 'A', to: 'C' }, { from: 'C', to: 'u1' },
    { from: 'C', to: 'u2' }, { from: 'u2', to: 'D' }, { from: 'D', to: 'A' }, { from: 'B', to: 'u3' }, { from: 'u3', to: 'D' },
    { from: 'u4', to: 'u1', dashed: true }, { from: 'u4', to: 'u3', dashed: true }, { from: 'u4', to: 'u2', dashed: true },
    { from: 'C', to: 'D', color: '#b8361d' },
  ],
  fills: [
    { pts: ['u1', 'B', 'A', 'C'], color: '#bfe0f5' },
    { pts: ['C', 'A', 'D', 'u2'], color: '#f8eaa0' },
    { pts: ['B', 'u3', 'D', 'A'], color: '#d8ecb0' },
  ],
}
const cubeCut: Figure = {
  ...cube,
  segments: [...(cube.segments ?? []), { from: 'C', to: 'u1', color: '#b8361d' }, { from: 'u1', to: 'u3', dashed: true, color: '#b8361d' }, { from: 'u3', to: 'D', color: '#b8361d' }],
  fills: [...(cube.fills ?? []), { pts: ['C', 'D', 'u3', 'u1'], color: SEC }],
}

// ── تحقّق من فهمك ② (ص 76): مخروط ارتفاعه 20 ونصف قطر قاعدته 16 ، SI = 14
const coneCheck: Figure = fig(ring('b', 0, 0, 8, 2), ring('m', 0, 3, 5.6, 1.4), {
  points: [
    { id: 'S', x: 0, y: 10, at: 'n' }, { id: 'O', x: 0, y: 0, at: 'w' }, { id: 'A', x: 8, y: 0, at: 'se' },
    { id: 'I', x: 0, y: 3, at: 'w' }, { id: 'B', x: 5.6, y: 3, at: 'e' }, h('l0', -8, 0),
  ],
  segments: [
    { from: 'S', to: 'l0' }, { from: 'S', to: 'B' }, { from: 'B', to: 'A' },
    { from: 'S', to: 'I', dashed: true, label: '14' }, { from: 'I', to: 'O', dashed: true }, { from: 'I', to: 'B', dashed: true }, { from: 'O', to: 'A', dashed: true, label: '16' },
  ],
  fills: [{ pts: ringIds('m'), color: '#cfe3f5' }],
})

// ── تدرّب ① (ص 77): أسطوانة R = 4 ، OO′ = 6 ، I منتصف [OO′]
const cylTrain: Figure = fig(ring('b', 0, 0, 4, 1), ring('t', 0, 6, 4, 1, 'solid'), ring('m', 0, 3, 4, 1), {
  points: [
    { id: 'O', x: 0, y: 6, at: 'n' }, { id: "O'", label: 'O′', x: 0, y: 0, at: 's' }, { id: 'I', x: 0, y: 3, at: 'w' },
    h('l0', -4, 0), h('l1', -4, 6), h('r0', 4, 0), h('r1', 4, 6), h('m1', 4, 3),
  ],
  segments: [{ from: 'l0', to: 'l1' }, { from: 'r0', to: 'r1' }, { from: 'O', to: "O'", dashed: true }, { from: 'I', to: 'm1', dashed: true, label: '4 cm' }],
  fills: [{ pts: ringIds('m'), color: SEC }],
})

// ── تدرّب ② (ص 77): R = 5 ، OI = 2
const sphereTrain: Figure = fig(ring('s', 0, 2, 4.58, 0.9), {
  points: [{ id: 'O', x: 0, y: 0, at: 's' }, { id: 'I', x: 0, y: 2, at: 'n' }, { id: 'M', x: -4.58, y: 2, at: 'w' }],
  segments: [{ from: 'O', to: 'I', dashed: true, label: '2' }, { from: 'I', to: 'M' }, { from: 'O', to: 'M', label: '5' }],
  circles: [{ center: 'O', r: 5 }],
  angles: [{ at: 'I', from: 'O', to: 'M', right: true }],
})

export const geo_4_3: LessonContent = {
  id: 'geo-4-3',
  title: 'مقاطع مجسّمات',
  pages: '70 – 77',
  unitKey: 'geometry-4',
  rules: {
    page: '71 – 75',
    lines: [
      'مقطع مجسّم بمستوٍ هو مجموعة النقاط المشتركة بين المجسّم والمستوي',
      'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أوجهه هو مستطيل يطابق ذلك الوجه',
      'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه هو مستطيل أحد بعديه يساوي ذلك الحرف',
      'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها أو يعامد محورها هو دائرة تطابق القاعدة',
      'مقطع أسطوانة دورانية بمستوٍ يوازي محورها هو مستطيل أحد بعديه يساوي ارتفاع الأسطوانة',
      'مقطع مخروط دوراني بمستوٍ يوازي قاعدته هو دائرة مصغّرة عن دائرة القاعدة، ونسبة التصغير $IJ/OA = SI/SO = SJ/SA$',
      'مقطع هرم بمستوٍ يوازي قاعدته هو تصغير للقاعدة، وأضلاع المقطع توازي مقابلاتها في القاعدة: $SI/SA = SJ/SB = IJ/AB$',
      'مقطع كرة بمستوٍ هو دائرة، ومقطع مجسّم كروي بمستوٍ هو قرص دائري، مركزه $I$ المسقط العمودي لمركز الكرة $O$ على المستوي',
      'عندما يمر المستوي القاطع بمركز الكرة يكون المقطع دائرة كبرى، وعندما يمس المستوي الكرة يكون المقطع نقطة',
      'إذا كانت نسبة التصغير $k$ فإن مساحة المقطع $S′ = k² × S$ ، وحجم الهرم (أو المخروط) المصغّر $V₂ = k³ × V₁$ (ص 74 – 75)',
    ],
  },
  sections: [
    // ───────────────────────────── نشاط
    {
      title: 'نشاط «مقاطع مجسّمات شهيرة»',
      page: '70 – 71',
      hint: 'المقطع هو ما يشترك فيه المجسّم والمستوي، ونرسمه جانباً بأبعاده التامة',
      items: [
        {
          kind: 'mcq',
          page: 70,
          q: 'مقطع مجسّم بمستوٍ هو:',
          options: ['مجموعة النقاط المشتركة بين المجسّم والمستوي', 'مجموعة نقاط المجسّم التي لا تقع في المستوي', 'الوجه من المجسّم الذي يوازي المستوي', 'مسقط المجسّم على المستوي'],
          answer: 0,
          why: 'مقطع مجسّم بمستوٍ هو مجموعة النقاط المشتركة بين المجسّم والمستوي.',
          explain: {
            kind: 'figure',
            figure: boxFace,
            steps: [
              { text: 'المستوي $(P)$ يقطع متوازي المستطيلات' },
              { text: 'النقاط التي تنتمي إلى المجسّم وإلى المستوي معاً تشكّل السطح الملوّن' },
            ],
            result: 'المقطع = مجموعة النقاط المشتركة بين المجسّم والمستوي',
          },
        },
        {
          kind: 'mcq',
          page: 71,
          figure: boxFace,
          q: 'يقطع المستوي $(P)$ متوازي المستطيلات ماراً بالنقطة $M$ وموازياً الوجه ℱ الملوّن بالأزرق. المقطع هو:',
          options: ['مستطيل يطابق الوجه ℱ', 'مستطيل أصغر من الوجه ℱ', 'متوازي أضلاع كما يبدو في الرسم', 'مثلث'],
          answer: 0,
          why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أوجهه هو مستطيل يطابق ذلك الوجه.',
          explain: {
            kind: 'figure',
            figure: boxFace,
            steps: [
              { text: 'المستوي $(P)$ يوازي الوجه ℱ' },
              { text: 'في الرسم الفراغي يبدو المقطع متوازي أضلاع، لكن الزوايا في الحقيقة قائمة' },
              { text: 'أبعاد المقطع هي نفسها بعدا الوجه ℱ' },
            ],
            result: 'المقطع مستطيل يطابق الوجه ℱ',
          },
        },
        {
          kind: 'mcq',
          page: 72,
          figure: cylBase,
          q: 'نقطع أسطوانة دورانية نصف قطر قاعدتها $4 cm$ بمستوٍ يوازي قاعدتها. طبيعة المقطع:',
          options: ['دائرة نصف قطرها $4 cm$', 'دائرة نصف قطرها $2 cm$', 'شكل بيضوي كما يظهر في الرسم', 'مستطيل'],
          answer: 0,
          why: 'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها هو دائرة تطابق القاعدة.',
          explain: {
            kind: 'figure',
            figure: cylBase,
            steps: [
              { text: 'المستوي يوازي القاعدة، وهذا المقطع يعامد محور الأسطوانة $(OO′)$', hl: ['O'] },
              { text: 'الدائرة تظهر بيضوية في الرسم الفراغي فقط' },
              { text: 'مركز المقطع $I$ على المحور ونصف قطره $IJ = 4 cm$', hl: ['IJ'] },
            ],
            result: 'المقطع دائرة تطابق القاعدة: نصف قطرها $4 cm$',
          },
        },
        {
          kind: 'complete',
          page: 72,
          q: 'كيف يبدو المقطع؟',
          lines: [
            ['مقطع مخروط دوراني بمستوٍ يوازي قاعدته: ', { blank: 0 }],
            ['مقطع هرم منتظم قاعدته مربع بمستوٍ يوازي قاعدته: ', { blank: 1 }],
          ],
          tiles: ['دائرة أصغر من دائرة القاعدة', 'مربع أصغر من القاعدة', 'دائرة تطابق القاعدة', 'مثلث', 'مستطيل'],
          blanks: [
            {
              answer: 'دائرة أصغر من دائرة القاعدة',
              mark: 5,
              why: 'مقطع مخروط دوراني بمستوٍ يوازي قاعدته هو دائرة مصغّرة عن دائرة القاعدة.',
              explain: {
                kind: 'figure',
                figure: coneLearn,
                steps: [{ text: 'المقطع دائرة مركزها $I$ على الارتفاع $[SO]$', hl: ['I'] }, { text: 'نصف قطرها $IJ$ أصغر من نصف قطر القاعدة $OA$', hl: ['IJ', 'OA'] }],
                result: 'دائرة مصغّرة عن دائرة القاعدة',
              },
            },
            {
              answer: 'مربع أصغر من القاعدة',
              mark: 5,
              why: 'مقطع هرم بمستوٍ يوازي قاعدته هو تصغير للقاعدة.',
              explain: {
                kind: 'figure',
                figure: pyrLearn,
                steps: [{ text: 'أضلاع المقطع توازي مقابلاتها في القاعدة', hl: ['IJ', 'AB'] }, { text: 'المقطع $IJKL$ تصغير للمربع $ABCD$' }],
                result: 'مربع أصغر من القاعدة',
              },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 71,
          figure: boxEdge,
          q: 'يقطع المستوي $(P)$ متوازي المستطيلات، وهو يحوي القطعة المستقيمة $[CD]$ ويوازي الحرف $[AB]$. المقطع هو:',
          options: ['مستطيل أحد بعديه $CD$ والآخر يساوي $AB$', 'مستطيل يطابق أحد الأوجه', 'مربع ضلعه $CD$', 'مثلث أحد أضلاعه $CD$'],
          answer: 0,
          why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه هو مستطيل أحد بعديه يساوي ذلك الحرف.',
          explain: {
            kind: 'figure',
            figure: boxEdge,
            steps: [
              { text: 'المستوي يحوي $[CD]$ من الوجه العلوي', hl: ['CD'] },
              { text: 'ويوازي الحرف $[AB]$ ، فضلعه الآخر يوازي $[AB]$ ويساويه', hl: ['AB'] },
            ],
            result: 'المقطع مستطيل بعداه $CD$ و $AB$',
          },
        },
        {
          kind: 'exercise',
          page: 71,
          figure: cylAxis,
          q: 'قرصا قاعدتي أسطوانة دورانية مركزاهما $O$ و $O′$ ونصف قطر كلٍّ منهما $3 cm$ ، وارتفاعها $OO′ = 6 cm$. $A$ و $B$ نقطتان من القاعدة التي مركزها $O$ حيث $AB = 4 cm$.\nنقطع الأسطوانة بمستوٍ $(P)$ يوازي محورها $(OO′)$. ما طبيعة المقطع وما أبعاده التامة في كلٍّ من الحالتين:',
          parts: [
            {
              q: 'المستوي $(P)$ يمر بالنقطة $O$',
              steps: [
                {
                  q: 'بعدا المقطع:',
                  choices: ['$6 cm$ و $6 cm$', '$3 cm$ و $6 cm$', '$4 cm$ و $6 cm$', '$6 cm$ و $12 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المستوي المار بالمحور يقطع القاعدة في قطر طوله $2 × 3 = 6$ ، والبعد الآخر هو الارتفاع.',
                  explain: { kind: 'lines', lines: ['المستوي يمر بـ $O$ ويوازي $(OO′)$ ، فيحوي المحور', 'يقطع القاعدة في قطر: $2 × 3 = 6 cm$', 'البعد الآخر = الارتفاع $OO′ = 6 cm$'] },
                },
                {
                  q: 'طبيعة المقطع:',
                  choices: ['مربع ضلعه $6 cm$', 'مستطيل بعداه $3 cm$ و $6 cm$', 'دائرة نصف قطرها $3 cm$', 'مستطيل بعداه $4 cm$ و $6 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مستطيل بعداه متساويان فهو مربع.',
                  explain: { kind: 'lines', lines: ['المقطع مستطيل أحد بعديه الارتفاع $6 cm$', 'وبعده الآخر القطر $6 cm$', 'البعدان متساويان: مربع ضلعه $6 cm$'] },
                },
              ],
            },
            {
              q: 'المستوي $(P)$ يمر بالنقطتين $A$ و $B$',
              steps: [
                {
                  q: 'طبيعة المقطع $ABCD$ وبعداه:',
                  choices: ['مستطيل بعداه $4 cm$ و $6 cm$', 'مربع ضلعه $4 cm$', 'مستطيل بعداه $3 cm$ و $6 cm$', 'متوازي أضلاع بعداه $4 cm$ و $6 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'مقطع أسطوانة بمستوٍ يوازي محورها مستطيل أحد بعديه يساوي ارتفاع الأسطوانة.',
                  explain: {
                    kind: 'figure',
                    figure: cylAxis,
                    steps: [
                      { text: 'المستوي يقطع القاعدة في الوتر $AB = 4 cm$', hl: ['AB'] },
                      { text: 'والضلع $BC$ يوازي المحور ويساوي $OO′ = 6 cm$', hl: ['BC'] },
                    ],
                    result: '$ABCD$ مستطيل بعداه $4 cm$ و $6 cm$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 71,
          figure: tennis,
          q: 'كرة تنس نصف قطرها $2 cm$ ، قُطعت بمستوٍ يمر بالنقطة $I$ على بعد $1.2 cm$ عن مركزها $O$ ، و $A$ نقطة من المقطع. اكبس على الشكل:',
          tasks: [
            {
              q: 'القطعة التي طولها يساوي نصف قطر الكرة',
              answer: 'OA',
              mark: 5,
              why: '$A$ نقطة من سطح الكرة، فبعدها عن المركز يساوي نصف القطر.',
              result: '$OA = 2 cm$',
              explain: { kind: 'figure', figure: tennis, steps: [{ text: '$A$ من المقطع، فهي من سطح الكرة', hl: ['A'] }, { text: 'كل نقطة من سطح الكرة تبعد عن $O$ نصف القطر', hl: ['OA'] }], result: '$OA = 2 cm$' },
            },
            {
              q: 'بُعد مركز الكرة عن المستوي',
              answer: 'OI',
              mark: 5,
              why: '$I$ هي المسقط العمودي لـ $O$ على المستوي.',
              result: '$OI = 1.2 cm$',
              explain: { kind: 'figure', figure: tennis, steps: [{ text: '$(OI)$ عمودي على المستوي في $I$', hl: ['OI', '∠I'] }], result: '$OI = 1.2 cm$' },
            },
            {
              q: 'نصف قطر المقطع',
              answer: 'IA',
              mark: 5,
              why: 'المقطع دائرة مركزها $I$ وتمر بـ $A$.',
              result: 'نصف قطر المقطع $IA$',
              explain: { kind: 'figure', figure: tennis, steps: [{ text: 'المقطع دائرة مركزها $I$', hl: ['I'] }, { text: 'و $A$ عليها، فنصف قطرها $IA$', hl: ['IA'] }], result: 'نصف القطر $IA$' },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 71,
          figure: tennis,
          q: 'كرة تنس نصف قطرها $2 cm$ ، قُطعت بمستوٍ يمر بالنقطة $I$ على بعد $1.2 cm$ عن مركزها $O$ ، و $A$ نقطة من المقطع.',
          parts: [
            {
              q: 'استعمل مبرهنة فيثاغورث في المثلث $OIA$ القائم في $I$ لحساب الطول $IA$',
              steps: [
                {
                  q: 'العلاقة:',
                  choices: ['$IA² = OA² − OI²$', '$IA² = OA² + OI²$', '$IA = OA − OI$', '$OI² = OA² + IA²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الوتر في المثلث $OIA$ هو $OA$ لأن القائمة في $I$.',
                  explain: { kind: 'figure', figure: tennis, steps: [{ text: 'القائمة في $I$ ، فالوتر $OA$', hl: ['OA', '∠I'] }, { text: '$OA² = OI² + IA²$' }], result: '$IA² = OA² − OI²$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$IA² = 2² − 1.2² = 4 − 1.44 = 2.56$', '$IA² = 2² + 1.2² = 5.44$', '$IA² = 2² − 1.2² = 4 − 2.4 = 1.6$', '$IA = 2 − 1.2 = 0.8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$1.2² = 1.44$ وليس $2.4$.',
                  explain: { kind: 'lines', lines: ['$OA² = 2² = 4$', '$OI² = 1.2² = 1.44$', '$IA² = 4 − 1.44 = 2.56$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$IA = 1.6 cm$', '$IA = 2.56 cm$', '$IA = 0.8 cm$', '$IA = 1.28 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$1.6² = 2.56$',
                  explain: { kind: 'lines', lines: ['$IA² = 2.56$', '$IA = √2.56$', '$IA = 1.6 cm$'] },
                },
              ],
            },
            {
              q: 'استنتج طبيعة هذا المقطع',
              steps: [
                {
                  q: 'المقطع:',
                  choices: ['دائرة مركزها $I$ ونصف قطرها $1.6 cm$', 'دائرة مركزها $O$ ونصف قطرها $2 cm$', 'دائرة مركزها $I$ ونصف قطرها $1.2 cm$', 'قطعة مستقيمة طولها $3.2 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'كل نقطة $A$ من المقطع تحقق $IA = 1.6 cm$.',
                  explain: { kind: 'figure', figure: tennis, steps: [{ text: 'مهما كانت $A$ من المقطع فإن $IA = 1.6 cm$', hl: ['IA'] }], result: 'المقطع دائرة مركزها $I$ ونصف قطرها $1.6 cm$' },
                },
              ],
            },
          ],
        },
      ],
    },
    // ───────────────────────────── تعلّم: متوازي المستطيلات والأسطوانة
    {
      title: 'تعلّم: مقطع متوازي المستطيلات ومقطع أسطوانة دورانية بمستوٍ',
      page: '71 – 72',
      hint: 'يوازي وجهاً: يطابقه. يوازي حرفاً أو محوراً: مستطيل أحد بعديه ذلك الحرف أو الارتفاع',
      items: [
        {
          kind: 'tf',
          page: 71,
          exam: { year: 2021, q: 'س2' },
          q: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد الأوجه هو مستطيل يطابق ذلك الوجه.',
          answer: true,
          why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أوجهه هو مستطيل يطابق ذلك الوجه.',
          explain: {
            kind: 'figure',
            figure: boxLearn,
            steps: [{ text: 'المستوي يوازي الوجه $ABCD$ ، والمقطع $EFGH$', hl: ['EF', 'EH'] }, { text: '$EF = AB$ و $EH = AD$', hl: ['AB', 'AD', 'EF', 'EH'] }],
            result: 'صح: المقطع مستطيل يطابق الوجه',
          },
        },
        {
          kind: 'tf',
          page: 71,
          exam: { year: 2021, q: 'س2' },
          q: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه هو مستطيل أحد بعديه يساوي ذلك الحرف.',
          answer: true,
          why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه هو مستطيل أحد بعديه يساوي ذلك الحرف.',
          explain: {
            kind: 'figure',
            figure: boxEdge,
            steps: [{ text: 'المستوي يوازي الحرف $[AB]$', hl: ['AB'] }, { text: 'فأحد بعدي المقطع يوازي $[AB]$ ويساويه' }],
            result: 'صح',
          },
        },
        {
          kind: 'tf',
          page: 71,
          exam: { year: 2022, q: 'س2' },
          q: 'مقطع مكعب بمستوٍ يوازي أحد أوجهه هو مربّع.',
          answer: true,
          why: 'المقطع يطابق الوجه، ووجه المكعب مربع.',
          explain: {
            kind: 'figure',
            figure: cube,
            steps: [{ text: 'المكعب متوازي مستطيلات أوجهه مربعات' }, { text: 'المقطع الموازي لوجه يطابق ذلك الوجه' }],
            result: 'صح: المقطع مربع',
          },
        },
        {
          kind: 'complete',
          page: 71,
          figure: boxLearn,
          q: 'في الشكل، مقطع متوازي المستطيلات بالمستوي الموازي للوجه $ABCD$ هو المستطيل $EFGH$. ويكون:',
          lines: [['$EF = $', { blank: 0 }, ' و ', '$EH = $', { blank: 1 }]],
          tiles: ['$AB$', '$AD$', '$AC$', '$BD$'],
          blanks: [
            {
              answer: '$AB$',
              mark: 5,
              why: 'المقطع يطابق الوجه $ABCD$.',
              explain: { kind: 'figure', figure: boxLearn, steps: [{ text: '$[EF]$ يوازي $[AB]$ ويساويه', hl: ['EF', 'AB'] }], result: '$EF = AB$' },
            },
            {
              answer: '$AD$',
              mark: 5,
              why: 'المقطع يطابق الوجه $ABCD$.',
              explain: { kind: 'figure', figure: boxLearn, steps: [{ text: '$[EH]$ يوازي $[AD]$ ويساويه', hl: ['EH', 'AD'] }], result: '$EH = AD$' },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 72,
          exam: { year: 2019, q: 'س1 – دير الزور' },
          mark: 15,
          q: 'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها هو:',
          options: ['قطعة مستقيمة', 'مستطيل', 'دائرة'],
          answer: 2,
          why: 'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها هو دائرة تطابق القاعدة.',
          explain: {
            kind: 'figure',
            figure: cylBase,
            steps: [{ text: 'المستوي يوازي القاعدة فيعامد المحور' }, { text: 'المقطع دائرة مركزها $I$ على المحور ونصف قطرها نصف قطر القاعدة', hl: ['IJ'] }],
            result: 'دائرة',
          },
        },
        {
          kind: 'tf',
          page: 72,
          exam: { year: 2018, q: 'س2' },
          q: 'مقطع أسطوانة دورانية بمستوٍ يوازي محورها هو مستطيل أحد بعديه يساوي ارتفاع الأسطوانة.',
          answer: true,
          why: 'مقطع أسطوانة دورانية بمستوٍ يوازي محورها هو مستطيل أحد بعديه يساوي ارتفاع الأسطوانة: الضلعان الموازيان للمحور يساويان $OO′$',
          explain: {
            kind: 'figure',
            figure: cylAxis,
            steps: [{ text: 'المستوي يوازي المحور $(OO′)$' }, { text: 'الضلعان $BC$ و $DA$ يوازيان المحور ويساويان الارتفاع', hl: ['BC', 'DA'] }],
            result: 'صح',
          },
        },
        {
          kind: 'tf',
          page: 72,
          exam: { year: 2019, q: 'س2 – القنيطرة' },
          figure: cylSmall,
          q: 'تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 1$ ونصف قطر قاعدتها $r = 1$.\nمساحة مقطع الأسطوانة الموازي للقاعدة $S = π$',
          answer: true,
          why: 'المقطع الموازي للقاعدة دائرة تطابق القاعدة.',
          explain: { kind: 'lines', lines: ['المقطع دائرة تطابق القاعدة: نصف قطرها $r = 1$', '$S = π × r² = π × 1² = π$', 'صح'] },
        },
        {
          kind: 'tf',
          page: 72,
          exam: { year: 2019, q: 'س2 – القنيطرة' },
          figure: cylSmall,
          q: 'تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 1$ ونصف قطر قاعدتها $r = 1$.\nإذا قطعت الأسطوانة بمستوٍ يوازي محورها فإن المقطع يكون دائرة.',
          answer: false,
          why: 'مقطع أسطوانة دورانية بمستوٍ يوازي محورها هو مستطيل.',
          explain: {
            kind: 'figure',
            figure: cylAxis,
            steps: [{ text: 'المستوي الموازي للمحور يقطع القاعدة في وتر', hl: ['AB'] }, { text: 'ويقطع السطح الجانبي في قطعتين توازيان المحور', hl: ['BC', 'DA'] }],
            result: 'غلط: المقطع مستطيل',
          },
        },
      ],
    },
    // ───────────────────────────── تعلّم: المخروط والهرم
    {
      title: 'تعلّم: مقطع مخروط دوراني ومقطع هرم بمستوٍ',
      page: '72',
      hint: 'يوازي القاعدة: تصغير للقاعدة، ونسبة التصغير من مبرهنة تالس',
      items: [
        {
          kind: 'tf',
          page: 72,
          exam: { year: 2023, q: 'س2' },
          q: 'مقطع المخروط الدوراني بمستوٍ يوازي قاعدته هو دائرة.',
          answer: true,
          why: 'مقطع مخروط دوراني بمستوٍ يوازي قاعدته هو دائرة مصغّرة عن دائرة القاعدة.',
          explain: {
            kind: 'figure',
            figure: coneLearn,
            steps: [{ text: 'المستوي يوازي القاعدة ويقطع الارتفاع $[SO]$ في $I$', hl: ['I'] }, { text: 'المقطع دائرة مركزها $I$ ونصف قطرها $IJ$', hl: ['IJ'] }],
            result: 'صح',
          },
        },
        {
          kind: 'complete',
          page: 72,
          exam: { year: 2026, q: 'س2' },
          lines: [['مقطع مخروط بمستوٍ عموديّ على محوره هو ', { blank: 0 }]],
          tiles: ['دائرة', 'مستطيل', 'مثلث', 'مربع'],
          blanks: [
            {
              answer: 'دائرة',
              mark: 10,
              why: 'المستوي العمودي على المحور يوازي القاعدة، فالمقطع دائرة مصغّرة عن دائرة القاعدة.',
              explain: {
                kind: 'figure',
                figure: coneLearn,
                steps: [{ text: 'المحور $(SO)$ عمودي على القاعدة', hl: ['∠O'] }, { text: 'فالمستوي العمودي على المحور يوازي القاعدة', hl: ['IJ'] }],
                result: 'دائرة (مصغّرة عن دائرة القاعدة)',
              },
            },
          ],
        },
        {
          kind: 'pick',
          page: 72,
          figure: coneLearn,
          q: 'مخروط دوراني رأسه $S$ وارتفاعه $[SO]$ ، يقطعه مستوٍ يوازي قاعدته في دائرة مركزها $I$. اكتب نسبة التصغير. اكبس على الشكل:',
          tasks: [
            {
              q: 'نصف قطر دائرة المقطع',
              answer: 'IJ',
              mark: 5,
              why: '$J$ نقطة تقاطع المولّد $[SA]$ مع المستوي.',
              result: '$IJ/OA$',
              explain: { kind: 'figure', figure: coneLearn, steps: [{ text: 'المقطع دائرة مركزها $I$ و $J$ عليها', hl: ['IJ'] }], result: 'نصف قطر المقطع $IJ$' },
            },
            {
              q: 'نصف قطر القاعدة الذي يقابله',
              answer: 'OA',
              mark: 5,
              why: '$[IJ]$ يوازي $[OA]$ في المثلث $SOA$.',
              result: '$IJ/OA$',
              explain: { kind: 'figure', figure: coneLearn, steps: [{ text: '$[IJ] ∥ [OA]$', hl: ['IJ', 'OA'] }], result: 'المقام $OA$' },
            },
            {
              q: 'بُعد مركز المقطع عن الرأس',
              answer: 'SI',
              mark: 5,
              why: 'بحسب مبرهنة تالس في المثلث $SOA$: $IJ/OA = SI/SO$',
              result: '$IJ/OA = SI/SO = SJ/SA$',
              explain: {
                kind: 'figure',
                figure: coneLearn,
                steps: [{ text: 'في المثلث $SOA$: $(IJ) ∥ (OA)$', hl: ['IJ', 'OA'] }, { text: 'مبرهنة تالس: النسب الثلاث متساوية', hl: ['SI', 'SJ'] }],
                result: '$IJ/OA = SI/SO = SJ/SA$',
              },
            },
          ],
        },
        {
          kind: 'tf',
          page: 72,
          exam: { year: 2021, q: 'س2' },
          q: 'مقطع الهرم بمستوٍ يوازي قاعدته هو تصغير للقاعدة.',
          answer: true,
          why: 'مقطع هرم بمستوٍ يوازي قاعدته هو تصغير للقاعدة.',
          explain: {
            kind: 'figure',
            figure: pyrLearn,
            steps: [{ text: 'أضلاع المقطع توازي مقابلاتها في القاعدة', hl: ['IJ', 'AB'] }, { text: 'والمقطع $IJKL$ مربع كالقاعدة $ABCD$' }],
            result: 'صح',
          },
        },
        {
          kind: 'pick',
          page: 72,
          figure: pyrLearn,
          q: 'هرم $SABCD$ قاعدته المربع $ABCD$ ، والمستوي $(P)$ يوازي قاعدته ويقطعه في المربع $IJKL$. اكبس على الشكل:',
          tasks: [
            {
              q: 'ضلع المقطع الذي يوازي $[AB]$',
              answer: 'IJ',
              mark: 5,
              why: 'أضلاع المقطع توازي مقابلاتها في القاعدة.',
              result: '$IJ ∥ AB$',
              explain: { kind: 'figure', figure: pyrLearn, steps: [{ text: '$I$ على $[SA]$ و $J$ على $[SB]$', hl: ['I', 'J'] }, { text: 'فالضلع $[IJ]$ يقابل $[AB]$ ويوازيه', hl: ['IJ', 'AB'] }], result: '$IJ ∥ AB$' },
            },
            {
              q: 'القطعة التي نقسمها على $SA$ في نسبة التصغير',
              answer: 'SI',
              mark: 5,
              why: 'نسبة التصغير $SI/SA = SJ/SB = IJ/AB$',
              result: '$SI/SA = SJ/SB = IJ/AB$',
              explain: { kind: 'figure', figure: pyrLearn, steps: [{ text: '$I$ هي صورة $A$ في التصغير', hl: ['SI'] }, { text: 'نسبة التصغير $SI/SA$' }], result: '$SI/SA = SJ/SB = IJ/AB$' },
            },
          ],
        },
      ],
    },
    // ───────────────────────────── تعلّم: الكرة
    {
      title: 'تعلّم: مقطع كرة بمستوٍ وحالات خاصة',
      page: '73',
      hint: 'المقطع دائرة مركزها المسقط العمودي للمركز، والمثلث OIJ قائم في I',
      items: [
        {
          kind: 'tf',
          page: 73,
          exam: { year: 2019, q: 'س2 – الرقة' },
          q: 'مقطع الكرة بمستوٍ هو دائرة.',
          answer: true,
          why: 'مقطع كرة بمستوٍ هو دائرة.',
          explain: { kind: 'figure', figure: sphereLearn, steps: [{ text: 'المستوي يقطع السطح الكروي', hl: ['○O'] }, { text: 'المقطع دائرة مركزها $I$', hl: ['IJ'] }], result: 'صح' },
        },
        {
          kind: 'pick',
          page: 73,
          figure: sphereLearn,
          q: 'المستوي $(P)$ يقطع السطح الكروي الذي مركزه $O$ ، و $I$ مركز دائرة المقطع، و $J$ نقطة منها. اكبس على الشكل:',
          tasks: [
            {
              q: 'بُعد مركز الكرة عن المستوي',
              answer: 'OI',
              mark: 5,
              why: '$I$ نقطة تقاطع المستوي والمستقيم العمودي عليه من $O$.',
              result: 'بُعد المركز عن المستوي $OI$',
              explain: { kind: 'figure', figure: sphereLearn, steps: [{ text: '$(OI)$ عمودي على المستوي', hl: ['OI', '∠I'] }], result: '$OI$' },
            },
            {
              q: 'نصف قطر الكرة',
              answer: 'OJ',
              mark: 5,
              why: '$J$ من السطح الكروي.',
              result: '$R = OJ$',
              explain: { kind: 'figure', figure: sphereLearn, steps: [{ text: '$J$ من المقطع فهي من السطح الكروي', hl: ['J'] }, { text: 'فبعدها عن $O$ هو نصف القطر', hl: ['OJ'] }], result: '$R = OJ$' },
            },
            {
              q: 'نصف قطر دائرة المقطع',
              answer: 'IJ',
              mark: 5,
              why: 'المقطع دائرة مركزها $I$ و $J$ عليها.',
              result: 'المثلث $OIJ$ قائم في $I$',
              explain: { kind: 'figure', figure: sphereLearn, steps: [{ text: 'مركز المقطع $I$ و $J$ عليه', hl: ['IJ'] }], result: 'نصف قطر المقطع $IJ$' },
            },
          ],
        },
        {
          kind: 'complete',
          page: 73,
          q: 'أكمل:',
          lines: [
            ['مقطع مجسّم كروي بمستوٍ هو ', { blank: 0 }],
            ['عندما يمر المستوي القاطع بمركز الكرة، المقطع هو ', { blank: 1 }],
            ['عندما يمس المستوي الكرة، المقطع هو ', { blank: 2 }],
          ],
          tiles: ['قرص دائري', 'دائرة كبرى', 'نقطة', 'قطعة مستقيمة', 'مستطيل'],
          blanks: [
            { answer: 'قرص دائري', mark: 5, why: 'المجسّم الكروي مليء، فمقطعه قرص لا دائرة فقط.', explain: { kind: 'lines', lines: ['السطح الكروي (الكرة) ← مقطعه دائرة', 'المجسّم الكروي (مليء) ← مقطعه قرص دائري'] } },
            {
              answer: 'دائرة كبرى',
              mark: 5,
              why: 'المستوي المار بالمركز: $OI = 0$ فنصف قطر المقطع $R$.',
              explain: { kind: 'lines', lines: ['المستوي يمر بـ $O$ ، فمركز المقطع هو $O$', 'نصف قطر المقطع = نصف قطر الكرة $R$', 'المقطع دائرة كبرى'] },
            },
            { answer: 'نقطة', mark: 5, why: 'المستوي المماس يشترك مع الكرة في نقطة واحدة.', explain: { kind: 'lines', lines: ['المستوي يمس الكرة', 'النقاط المشتركة: نقطة التماس فقط', 'المقطع نقطة'] } },
          ],
        },
      ],
    },
    // ───────────────────────────── اكتساب معارف
    {
      title: 'اكتساب معارف',
      page: '73 – 76',
      hint: 'نرسم المقطع بأبعاده التامة، ونستعمل نسبة التصغير: المساحة × k² والحجم × k³',
      items: [
        {
          kind: 'exercise',
          page: 74,
          figure: boxExact,
          q: 'كيف نرسم بالقيم التامة للأطوال؟\n$ABCDEFGH$ متوازي مستطيلات و $EF = 5 cm$ و $FG = 2.5 cm$ و $GC = 2 cm$. $I$ نقطة من $[AB]$ تحقق $AI = 1.5 cm$ ، $J$ نقطة من $[EF]$ تحقق $FJ = 0.5 cm$.\nقُطع هذا المجسّم بمستوٍ مارّ بالنقطتين $I$ و $J$ ومواز للحرف $[BC]$.',
          parts: [
            {
              q: 'ما طبيعة المقطع؟',
              steps: [
                {
                  q: 'المقطع $IJKL$:',
                  choices: ['مستطيل فيه $IL = BC = 2.5 cm$', 'مستطيل يطابق الوجه $ABFE$', 'مربع ضلعه $2.5 cm$', 'متوازي أضلاع غير مستطيل'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه هو مستطيل أحد بعديه يساوي ذلك الحرف.',
                  explain: {
                    kind: 'figure',
                    figure: boxExact,
                    steps: [{ text: 'المستوي يوازي الحرف $[BC]$', hl: ['BC'] }, { text: '$IL = BC = FG = 2.5 cm$', hl: ['IL', 'BC'] }],
                    result: '$IJKL$ مستطيل و $IL = 2.5 cm$',
                  },
                },
              ],
            },
            {
              q: 'نرمز إلى مسقط $I$ على $[EF]$ بالرمز $M$ ، فيكون $[IJ]$ وتراً في المثلث $IMJ$ القائم في $M$. احسب ضلعي القائمة',
              steps: [
                {
                  q: '$IM = $',
                  choices: ['$AE = 2 cm$', '$AI = 1.5 cm$', '$FG = 2.5 cm$', '$EF = 5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$IM$ عمودي على $[EF]$ في الوجه $ABFE$ فيساوي الارتفاع $AE$.',
                  explain: { kind: 'figure', figure: boxExact, steps: [{ text: '$[IM]$ يوازي $[AE]$', hl: ['IM', 'AE'] }], result: '$IM = AE = GC = 2 cm$' },
                },
                {
                  q: '$MJ = $',
                  choices: ['$EF − (EM + JF) = 5 − (1.5 + 0.5) = 3 cm$', '$EF − EM = 5 − 1.5 = 3.5 cm$', '$EF − JF = 5 − 0.5 = 4.5 cm$', '$EM + JF = 1.5 + 0.5 = 2 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$EM = AI = 1.5$ ، ونطرح $EM$ و $JF$ من $EF$.',
                  explain: { kind: 'figure', figure: boxExact, steps: [{ text: '$EM = AI = 1.5 cm$', hl: ['EM'] }, { text: '$JF = 0.5 cm$', hl: ['JF'] }, { text: '$MJ = 5 − (1.5 + 0.5)$', hl: ['MJ'] }], result: '$MJ = 3 cm$' },
                },
              ],
            },
            {
              q: 'ارسم المقطع بأبعاده التامة',
              steps: [
                {
                  q: 'ترتيب الرسم:',
                  choices: [
                    'نرسم المثلث $IMJ$ القائم في $M$ ، ثم على وتره المستطيل $IJKL$ بحيث $JK = 2.5 cm$',
                    'نرسم المستطيل $IJKL$ بعداه $3 cm$ و $2.5 cm$',
                    'نرسم المستطيل $IJKL$ بعداه $2 cm$ و $2.5 cm$',
                    'نرسم المستطيل $IJKL$ بعداه $5 cm$ و $2.5 cm$',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$IJ$ لا يظهر بطوله الحقيقي في الرسم الفراغي، فنرسمه وتراً في المثلث $IMJ$.',
                  explain: {
                    kind: 'figure',
                    figure: boxExactFlat,
                    steps: [
                      { text: 'نرسم $IM = 2 cm$ و $MJ = 3 cm$ متعامدين', hl: ['IM', 'MJ', '∠M'] },
                      { text: 'الوتر $[IJ]$ هو ضلع المقطع', hl: ['IJ'] },
                      { text: 'نرسم على الوتر خارج المثلث المستطيل $IJKL$ حيث $JK = 2.5 cm$', hl: ['JK', 'KL', 'LI'] },
                    ],
                    result: 'المستطيل $IJKL$ بأبعاده التامة',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 74,
          figure: coneArea,
          q: 'كيف نحسب مساحة مقطع مخروط؟\nمخروط دوراني رأسه $S$ وقاعدته قرص دائري مركزه $O$ ، وارتفاعه $SO = 10 cm$ ونصف قطر قاعدته $OM = 4 cm$. $A$ نقطة من $[SO]$ تحقق $SA = 6 cm$. المستوي $(P)$ المار بالنقطة $A$ موازياً قاعدة المخروط يقطع المولّد $[SM]$ في $N$.\nاحسب مساحة مقطع المخروط بالمستوي $(P)$',
          parts: [
            {
              q: 'نسبة التصغير',
              steps: [
                {
                  q: '$k = $',
                  choices: ['$SA/SO = 6/10 = 0.6$', '$SO/SA = 10/6$', '$AO/SO = 4/10 = 0.4$', '$SA/OM = 6/4 = 1.5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المقطع تصغير لقاعدة المخروط بنسبة $k = SA/SO$',
                  explain: { kind: 'figure', figure: coneArea, steps: [{ text: 'من الرأس إلى المقطع: $SA = 6$', hl: ['SA'] }, { text: 'من الرأس إلى القاعدة: $SO = 10$' }], result: '$k = 6/10 = 0.6$' },
                },
              ],
            },
            {
              q: 'مساحة المقطع',
              steps: [
                {
                  q: 'مساحة القاعدة $S$:',
                  choices: ['$π × 4² = 16π cm²$', '$2π × 4 = 8π cm²$', '$π × 4 = 4π cm²$', '$π × 10² = 100π cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'مساحة القرص $π × نصف القطر²$',
                  explain: { kind: 'lines', lines: ['$S = π × OM²$', '$S = π × 4² = 16π cm²$'] },
                },
                {
                  q: 'مساحة المقطع $S′$:',
                  choices: ['$0.6² × 16π = 5.76π cm²$', '$0.6 × 16π = 9.6π cm²$', '$0.6³ × 16π = 3.456π cm²$', '$0.4² × 16π = 2.56π cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'في التصغير بنسبة $k$ تُضرب المساحات في $k²$',
                  explain: {
                    kind: 'lines',
                    lines: ['$S′ = k² × S$', '$S′ = 0.6² × 16π = 0.36 × 16π$', '$S′ = 5.76π cm²$', 'طريقة ثانية: $R′ = AN = k × OM = 0.6 × 4 = 2.4 cm$ ، $S′ = π × 2.4² = 5.76π cm²$'],
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 74,
          exam: { year: 2025, q: 'التمرين الرابع' },
          figure: cone2025,
          q: 'مخروط دوراني ارتفاعه $SO₁ = 12 cm$ ونصف قطر قاعدته $6 cm$. نقطع المخروط بمستوٍ يوازي قاعدته ويبعد عنها مسافة $4 cm$.',
          parts: [
            {
              q: 'احسب $O₂N$',
              steps: [
                {
                  q: 'نسبة التصغير $k = SO₂/SO₁ = $',
                  choices: ['$8/12 = 2/3$', '$4/12 = 1/3$', '$12/8 = 3/2$', '$4/8 = 1/2$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$SO₂ = SO₁ − O₂O₁ = 12 − 4 = 8$',
                  explain: { kind: 'figure', figure: cone2025, steps: [{ text: 'المستوي يبعد $4$ عن القاعدة', hl: ['QP'] }, { text: '$SO₂ = 12 − 4 = 8$', hl: ['SQ'] }], result: '$k = 8/12 = 2/3$' },
                },
                {
                  q: '$O₂N = $',
                  choices: ['$(2/3) × 6 = 4 cm$', '$(1/3) × 6 = 2 cm$', '$(3/2) × 6 = 9 cm$', '$6 − 4 = 2 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'بحسب تالس: $O₂N/O₁A = SO₂/SO₁$',
                  explain: { kind: 'figure', figure: cone2025, steps: [{ text: '$O₂N/O₁A = SO₂/SO₁$', hl: ['QN', 'PA'] }, { text: '$O₂N = (2/3) × 6$' }], result: '$O₂N = 4 cm$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 75,
          figure: frustum,
          q: 'كيف نحسب حجم جذع هرم؟\n$SABCD$ هرم منتظم رأسه $S$ وقاعدته $ABCD$ مربع طول ضلعه $6 cm$ ، ارتفاع الهرم $SO = 12 cm$. $G$ نقطة من ارتفاعه $[SO]$ تحقق $SG = 9 cm$. مقطع الهرم بالمستوي المار بالنقطة $G$ موازياً مستوي القاعدة هو المربع $A′B′C′D′$.',
          parts: [
            {
              q: 'احسب $V₁$ حجم الهرم $SABCD$',
              steps: [
                {
                  q: '$V₁ = $',
                  choices: ['$(1/3) × 36 × 12 = 144 cm³$', '$36 × 12 = 432 cm³$', '$(1/3) × 6 × 12 = 24 cm³$', '$(1/2) × 36 × 12 = 216 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$V = (1/3) S h$ ، و $S = AB² = 6² = 36$',
                  explain: { kind: 'lines', lines: ['$S = AB² = 6² = 36 cm²$', '$h = SO = 12$', '$V₁ = (1/3) × 36 × 12 = 144 cm³$'] },
                },
              ],
            },
            {
              q: 'احسب $V₂$ حجم الهرم $SA′B′C′D′$ ، ثم استنتج $V$ حجم الجذع $ABCD − A′B′C′D′$',
              steps: [
                {
                  q: 'نسبة التصغير $k = $',
                  choices: ['$SG/SO = 9/12 = 3/4$', '$GO/SO = 3/12 = 1/4$', '$SO/SG = 12/9 = 4/3$', '$SG/AB = 9/6 = 3/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'الهرم $SA′B′C′D′$ تصغير للهرم $SABCD$ بنسبة $SG/SO$',
                  explain: { kind: 'figure', figure: frustum, steps: [{ text: '$SG = 9$ و $SO = 12$', hl: ['G', 'O'] }], result: '$k = 9/12 = 3/4$' },
                },
                {
                  q: '$V₂ = $',
                  choices: ['$(3/4)³ × 144 = 60.75 cm³$', '$(3/4) × 144 = 108 cm³$', '$(3/4)² × 144 = 81 cm³$', '$(1/4)³ × 144 = 2.25 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'في التصغير بنسبة $k$ تُضرب الحجوم في $k³$',
                  explain: { kind: 'lines', lines: ['$V₂ = k³ × V₁$', '$V₂ = (3/4)³ × 144 = 27/64 × 144$', '$V₂ = 60.75 cm³$'] },
                },
                {
                  q: 'حجم الجذع $V = $',
                  choices: ['$144 − 60.75 = 83.25 cm³$', '$144 + 60.75 = 204.75 cm³$', '$60.75 cm³$', '$144 − 108 = 36 cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'حجم جذع الهرم هو الفرق بين حجمي الهرمين.',
                  explain: { kind: 'figure', figure: frustum, steps: [{ text: 'الجذع = الهرم الكبير − الهرم الصغير' }, { text: '$V = V₁ − V₂ = 144 − 60.75$' }], result: '$V = 83.25 cm³$' },
                },
              ],
            },
            {
              q: 'تحقّق من حساباتك باستعمال الدستور $V = (1/3) h (S + S′ + √(S × S′))$ (حيث $h$ ارتفاع الجذع، $S$ و $S′$ مساحتا قاعدتيه)',
              steps: [
                {
                  q: '$h$ و $S′$:',
                  choices: ['$h = 3 cm$ و $S′ = (9/16) × 36 = 20.25 cm²$', '$h = 9 cm$ و $S′ = (9/16) × 36 = 20.25 cm²$', '$h = 3 cm$ و $S′ = (3/4) × 36 = 27 cm²$', '$h = 12 cm$ و $S′ = 36 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$h = GO = SO − SG$ ، و $S′ = k² × S$',
                  explain: { kind: 'lines', lines: ['$h = GO = 12 − 9 = 3 cm$', '$S′ = k² × S = (9/16) × 36 = 20.25 cm²$', 'أو: $A′B′ = (3/4) × 6 = 4.5$ ، $S′ = 4.5² = 20.25$'] },
                },
                {
                  q: 'بالتعويض:',
                  choices: ['$(1/3) × 3 × (36 + 20.25 + 27) = 83.25 cm³$', '$(1/3) × 3 × (36 + 20.25 + 729) = 785.25 cm³$', '$(1/3) × 3 × (36 + 20.25) = 56.25 cm³$', '$(1/3) × 12 × (36 + 20.25 + 27) = 333 cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$√(36 × 20.25) = √729 = 27$',
                  explain: { kind: 'lines', lines: ['$√(36 × 20.25) = 6 × 4.5 = 27$', '$V = (1/3) × 3 × (36 + 20.25 + 27)$', '$= 56.25 + 27 = 83.25 cm³$ ✓'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 75,
          exam: { year: 2024, q: 'التمرين الثالث' },
          figure: cones2024,
          q: 'مخروطان دورانيان متقابلان بالرأس $S$ ، مركزا قاعدتيهما $I$ و $K$ ونصفا قطريهما $IA$ و $KB$ ، المستقيمان $(IA)$ و $(KB)$ متوازيان، $IA = 3$ ، $KS = 8$ ، $KB = 6$.\nالمخروط الذي مركز قاعدته $I$ وحجمه $v₁$ هو تصغير المخروط الذي مركز قاعدته $K$ وحجمه $v₂$.',
          parts: [
            {
              q: 'احسب $v₂$',
              steps: [
                {
                  q: '$v₂ = $',
                  choices: ['$(1/3) × π × 6² × 8 = 96π$', '$π × 6² × 8 = 288π$', '$(1/3) × π × 6 × 8 = 16π$', '$(1/3) × π × 8² × 6 = 128π$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'حجم المخروط $V = (1/3) S h$ ، نصف قطر القاعدة $KB = 6$ والارتفاع $KS = 8$',
                  explain: { kind: 'figure', figure: cones2024, steps: [{ text: 'نصف قطر القاعدة $KB = 6$', hl: ['KB'] }, { text: 'الارتفاع $SK = 8$', hl: ['SK'] }, { text: '$v₂ = (1/3) × π × 36 × 8$' }], result: '$v₂ = 96π$' },
                },
              ],
            },
            {
              q: 'احسب النسبة $v₁/v₂$',
              steps: [
                {
                  q: 'نسبة التصغير $k = $',
                  choices: ['$IA/KB = 3/6 = 1/2$', '$KB/IA = 6/3 = 2$', '$IA/KS = 3/8$', '$KB/KS = 6/8 = 3/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المثلثان $SIA$ و $SKB$ متشابهان، و $IA$ يقابل $KB$.',
                  explain: { kind: 'figure', figure: cones2024, steps: [{ text: '$(IA) ∥ (KB)$', hl: ['IA', 'KB'] }], result: '$k = 3/6 = 1/2$' },
                },
                {
                  q: '$v₁/v₂ = $',
                  choices: ['$k³ = (1/2)³ = 1/8$', '$k² = 1/4$', '$k = 1/2$', '$2k = 1$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'في التصغير بنسبة $k$ تُضرب الحجوم في $k³$',
                  explain: { kind: 'lines', lines: ['$v₁ = k³ × v₂$', '$v₁/v₂ = (1/2)³ = 1/8$', 'تحقق: $v₁ = (1/3) × π × 3² × 4 = 12π$ و $12π/96π = 1/8$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 75,
          exam: { year: 2018, q: 'التمرين الخامس' },
          figure: coneFrustum,
          q: 'في الشكل المرسوم جانباً: جذع مخروط دوراني ارتفاعه $h = OO′ = 8$ ، ونصفا قطري قاعدتيه $r′ = O′B = 4$ ، $r = OA = 6$.',
          parts: [
            {
              q: 'احسب $S′$ و $S$ مساحتي قاعدتي الجذع الصغرى والكبرى',
              steps: [
                {
                  q: '$S′$ و $S$:',
                  choices: ['$S′ = 16π$ و $S = 36π$', '$S′ = 8π$ و $S = 12π$', '$S′ = 4π$ و $S = 6π$', '$S′ = 16π$ و $S = 64π$'],
                  answer: 0,
                  mark: 20,
                  tag: 'result',
                  why: 'مساحة القرص $π r²$',
                  explain: { kind: 'lines', lines: ['$S′ = π × 4² = 16π$', '$S = π × 6² = 36π$'] },
                },
              ],
            },
            {
              q: 'إذا علمت أن حجم جذع المخروط يعطى بالعلاقة $V = (π/3)(r² + r′² + r r′) × h$ ، احسب $V$',
              steps: [
                {
                  q: 'التعويض:',
                  choices: ['$(π/3)(36 + 16 + 24) × 8$', '$(π/3)(36 + 16 + 10) × 8$', '$(π/3)(6 + 4 + 24) × 8$', '$π(36 + 16 + 24) × 8$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$r r′ = 6 × 4 = 24$',
                  explain: { kind: 'lines', lines: ['$r² = 36$ ، $r′² = 16$ ، $r r′ = 24$', '$V = (π/3)(36 + 16 + 24) × 8$'] },
                },
                {
                  q: '$V = $',
                  choices: ['$608π/3$', '$608π$', '$496π/3$', '$76π/3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$76 × 8 = 608$',
                  explain: { kind: 'lines', lines: ['$36 + 16 + 24 = 76$', '$76 × 8 = 608$', '$V = 608π/3$'] },
                },
              ],
            },
            {
              q: 'احسب مساحة شبه المنحرف $OABO′$',
              steps: [
                {
                  q: 'المساحة:',
                  choices: ['$(4 + 6)/2 × 8 = 40$', '$(4 + 6) × 8 = 80$', '$6 × 8 = 48$', '$(6 − 4)/2 × 8 = 8$'],
                  answer: 0,
                  mark: 20,
                  tag: 'result',
                  why: 'مساحة شبه المنحرف = نصف مجموع القاعدتين × الارتفاع، وهو قائم في $O$ و $O′$.',
                  explain: {
                    kind: 'figure',
                    figure: coneFrustum,
                    steps: [{ text: 'القاعدتان $O′B = 4$ و $OA = 6$', hl: ["O'B", 'OA'] }, { text: 'الارتفاع $OO′ = 8$', hl: ["OO'"] }],
                    result: '$(4 + 6)/2 × 8 = 40$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 76,
          figure: sphereLearn,
          q: 'كيف نحسب نصف قطر المقطع في كرة؟\nليكن $W$ سطحاً كروياً مركزه $O$ ونصف قطره $3 cm$. $I$ نقطة تحقق $OI = 2 cm$. وليكن $(P)$ مستوياً يمر بالنقطة $I$ ويعامد المستقيم $(OI)$. ولتكن $J$ نقطة مشتركة بين المستوي $(P)$ والسطح $W$.',
          parts: [
            {
              q: 'ارسم المثلث $OIJ$ بقيم تامة للأطوال',
              steps: [
                {
                  q: 'خطوات الرسم:',
                  choices: [
                    '$[OI]$ بطول $2 cm$ ، نصف مستقيم $[Ix)$ عمودي على $[OI]$ ، قوس مركزه $O$ ونصف قطره $3 cm$ يقطع $[Ix)$ في $J$',
                    '$[OI]$ بطول $3 cm$ ، نصف مستقيم $[Ix)$ عمودي على $[OI]$ ، قوس مركزه $O$ ونصف قطره $2 cm$ يقطع $[Ix)$ في $J$',
                    '$[OI]$ بطول $2 cm$ ، قوس مركزه $I$ ونصف قطره $3 cm$',
                    '$[OI]$ بطول $2 cm$ ، و $[IJ]$ بطول $3 cm$ عمودي عليه',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'المثلث $OIJ$ قائم في $I$ ، ووتره $OJ$ يساوي نصف قطر الكرة.',
                  explain: {
                    kind: 'figure',
                    figure: sphereFlat,
                    steps: [
                      { text: 'القطعة $[OI]$ بطول $2 cm$', hl: ['OI'] },
                      { text: 'نصف مستقيم عمودي على $[OI]$ في $I$', hl: ['∠I'] },
                      { text: 'قوس مركزه $O$ ونصف قطره $3 cm$ يقطعه في $J$', hl: ['OJ'] },
                    ],
                    result: 'المثلث $OIJ$: $OI = 2 cm$ و $OJ = 3 cm$',
                  },
                },
              ],
            },
            {
              q: 'احسب نصف قطر المقطع',
              steps: [
                {
                  q: 'بحسب فيثاغورث في المثلث $OIJ$ القائم في $I$:',
                  choices: ['$IJ² + 2² = 3²$', '$IJ² = 3² + 2²$', '$IJ = 3 − 2$', '$2² + 3² = IJ²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الوتر $OJ$: $IJ² + OI² = OJ²$',
                  explain: { kind: 'figure', figure: sphereFlat, steps: [{ text: 'القائمة في $I$ ، فالوتر $OJ$', hl: ['OJ', '∠I'] }], result: '$IJ² + OI² = OJ²$' },
                },
                {
                  q: 'إذن:',
                  choices: ['$IJ = √5 cm$', '$IJ = √13 cm$', '$IJ = 1 cm$', '$IJ = 5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$IJ² = 9 − 4 = 5$',
                  explain: { kind: 'lines', lines: ['$IJ² + 4 = 9$', '$IJ² = 5$', '$IJ = √5 cm$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    // ───────────────────────────── تحقّق من فهمك وتدرّب
    {
      title: 'تحقّق من فهمك وتدرّب',
      page: '76 – 77',
      hint: 'حدّد ما يوازيه المستوي، ثم طبّق القاعدة ونسبة التصغير',
      items: [
        {
          kind: 'complete',
          page: 76,
          figure: cube,
          q: 'في الشكل المرافق، ما طبيعة مقطع المكعب بمستوٍ:',
          lines: [
            ['يوازي الوجه الملوّن بالأزرق أو الوجه الملوّن بالأخضر: ', { blank: 0 }],
            ['يوازي الحرف $[AB]$ ويحوي القطعة $[CD]$: ', { blank: 1 }],
          ],
          tiles: ['مربع', 'مستطيل', 'مثلث', 'متوازي أضلاع'],
          blanks: [
            {
              answer: 'مربع',
              mark: 5,
              why: 'المقطع الموازي لوجه يطابق ذلك الوجه، وأوجه المكعب مربعات.',
              explain: { kind: 'figure', figure: cube, steps: [{ text: 'المقطع يطابق الوجه الذي يوازيه' }, { text: 'كل وجه من أوجه المكعب مربع' }], result: 'مربع' },
            },
            {
              answer: 'مستطيل',
              mark: 5,
              why: 'يوازي حرفاً: مستطيل أحد بعديه $AB$ والآخر القطر $CD$ وهو أطول من الحرف.',
              explain: {
                kind: 'figure',
                figure: cubeCut,
                steps: [{ text: 'أحد بعدي المقطع يساوي الحرف $AB$', hl: ['AB'] }, { text: 'والبعد الآخر $CD$ قطر الوجه العلوي، وهو أطول من الحرف', hl: ['CD'] }],
                result: 'مستطيل (ليس مربعاً)',
              },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 76,
          figure: coneCheck,
          q: 'مخروط دوراني رأسه $S$ وارتفاعه $20 cm$. مركز قاعدته هو النقطة $O$ ونصف قطرها $16 cm$. $I$ نقطة من محوره $[SO]$ تحقق $SI = 14 cm$. قُطع المخروط بمستوٍ $(P)$ مارّ بالنقطة $I$ ومواز لمستوي قاعدته.\nاحسب، بالسنتيمتر المربع، مساحة مقطع المخروط بالمستوي $(P)$',
          parts: [
            {
              q: 'نسبة التصغير ونصف قطر المقطع',
              steps: [
                {
                  q: '$k = $',
                  choices: ['$14/20 = 0.7$', '$6/20 = 0.3$', '$20/14$', '$14/16 = 0.875$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$k = SI/SO$',
                  explain: { kind: 'figure', figure: coneCheck, steps: [{ text: '$SI = 14$ و $SO = 20$', hl: ['SI'] }], result: '$k = 14/20 = 0.7$' },
                },
                {
                  q: 'نصف قطر المقطع $IB = $',
                  choices: ['$0.7 × 16 = 11.2 cm$', '$0.3 × 16 = 4.8 cm$', '$16 − 6 = 10 cm$', '$0.7 × 20 = 14 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$IB = k × OA$',
                  explain: { kind: 'figure', figure: coneCheck, steps: [{ text: '$IB/OA = SI/SO$', hl: ['IB', 'OA'] }], result: '$IB = 0.7 × 16 = 11.2 cm$' },
                },
              ],
            },
            {
              q: 'مساحة المقطع',
              steps: [
                {
                  q: '$S′ = $',
                  choices: ['$π × 11.2² = 125.44π cm²$', '$0.7 × 256π = 179.2π cm²$', '$2π × 11.2 = 22.4π cm²$', '$π × 14² = 196π cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$S′ = k² × S = 0.49 × 256π$',
                  explain: { kind: 'lines', lines: ['$S = π × 16² = 256π cm²$', '$S′ = k² × S = 0.49 × 256π$', '$S′ = 125.44π cm²$', 'أو: $π × 11.2² = 125.44π$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 77,
          figure: cylTrain,
          q: 'في الشكل المرافق، $O$ و $O′$ هما مركزا قاعدتي الأسطوانة التي نصف قطر قاعدتها $R = 4 cm$ وارتفاعها $OO′ = 6 cm$. النقطة $I$ هي منتصف القطعة $[OO′]$. ارسم بقيم تامة مقطع هذه الأسطوانة:',
          parts: [
            {
              q: 'بمستوٍ يمر بالنقطة $I$ ويوازي قاعدتها',
              steps: [
                {
                  q: 'المقطع:',
                  choices: ['دائرة مركزها $I$ ونصف قطرها $4 cm$', 'دائرة مركزها $I$ ونصف قطرها $2 cm$', 'دائرة مركزها $I$ ونصف قطرها $3 cm$', 'مستطيل بعداه $8 cm$ و $6 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المقطع الموازي للقاعدة دائرة تطابق القاعدة، ومركزها على المحور.',
                  explain: { kind: 'figure', figure: cylTrain, steps: [{ text: 'المستوي يمر بـ $I$ ويوازي القاعدة', hl: ['I'] }], result: 'دائرة مركزها $I$ ونصف قطرها $4 cm$' },
                },
              ],
            },
            {
              q: 'بمستوٍ يحوي محورها $(OO′)$',
              steps: [
                {
                  q: 'المقطع:',
                  choices: ['مستطيل بعداه $8 cm$ و $6 cm$', 'مستطيل بعداه $4 cm$ و $6 cm$', 'مربع ضلعه $6 cm$', 'دائرة نصف قطرها $4 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'يقطع القاعدة في قطر طوله $2R = 8$ ، والبعد الآخر هو الارتفاع $6$.',
                  explain: { kind: 'lines', lines: ['المستوي يحوي المحور، فيقطع كل قاعدة في قطر', 'القطر $= 2 × 4 = 8 cm$', 'البعد الآخر $= OO′ = 6 cm$', 'المقطع مستطيل $8 cm × 6 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 77,
          figure: sphereTrain,
          q: '$W$ سطح كروي مركزه $O$ ونصف قطره $5 cm$. قُطع هذا السطح بمستوٍ على بعد $2 cm$ من $O$. مقطع $W$ بهذا المستوي هو دائرة مركزها $I$. $M$ نقطة مشتركة بين السطح $W$ والدائرة.',
          parts: [
            {
              q: 'احسب نصف قطر الدائرة',
              steps: [
                {
                  q: 'في المثلث $MOI$ القائم في $I$:',
                  choices: ['$MI² = 5² − 2² = 21$', '$MI² = 5² + 2² = 29$', '$MI = 5 − 2 = 3$', '$MI² = 5² − 2 = 23$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'الوتر $OM$ يساوي نصف قطر الكرة: $MI² = OM² − OI²$',
                  explain: { kind: 'figure', figure: sphereTrain, steps: [{ text: 'القائمة في $I$ والوتر $OM = 5$', hl: ['OM', '∠I'] }, { text: '$OI = 2$', hl: ['OI'] }], result: '$MI² = 25 − 4 = 21$' },
                },
                {
                  q: 'نصف القطر:',
                  choices: ['$MI = √21 cm$', '$MI = 21 cm$', '$MI = √29 cm$', '$MI = 3 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$MI² = 21$',
                  explain: { kind: 'lines', lines: ['$MI² = 21$', '$MI = √21 cm$'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
