import type { Paper } from '../paper'
import type { Figure, PickTask } from '@/module/lesson/types'

// دورة 2018 (ورقة واحدة بلا اسم محافظة)، PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 89 – 94.
// لا يوجد سلّم رسمي: درجات الخطوات تقديرية على نمط السلّم، ودرجات الأسئلة من ترويسة الورقة.

// ---------- أدوات رسم المجسمات (من geo-4-3) ----------
type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const RN = 24
/** دائرة بالرسم الفراغي: قطع ناقص من 24 نقطة مخفية، نصفه الخلفي متقطّع أو كامل */
const ring = (id: string, cx: number, cy: number, rx: number, ry: number, back: 'dashed' | 'solid' = 'dashed'): Figure => {
  const points: Pt[] = Array.from({ length: RN }, (_, i) => ({
    id: `~${id}${i}`,
    x: r2(cx + rx * Math.cos((2 * Math.PI * i) / RN)),
    y: r2(cy + ry * Math.sin((2 * Math.PI * i) / RN)),
    hide: true,
  }))
  const segments: Sg[] = points.map((p, i) => ({ from: p.id, to: points[(i + 1) % RN].id, ...(back === 'dashed' && i < RN / 2 ? { dashed: true } : {}) }))
  return { points, segments }
}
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

// ---------- الأشكال ----------

/** س2 – 3: أسطوانة ومقطع يوازي المحور (من geo-4-3) */
const cylAxis: Figure = fig(ring('b', 0, 0, 3, 1), ring('t', 0, 6, 3, 1, 'solid'), {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' }, { id: "O'", label: 'O′', x: 0, y: 6, at: 'n' },
    { id: 'A', x: -2, y: -0.75, at: 'sw' }, { id: 'B', x: 2, y: -0.75, at: 'se' }, { id: 'C', x: 2, y: 5.25, at: 'e' }, { id: 'D', x: -2, y: 5.25, at: 'w' },
    h('l0', -3, 0), h('l1', -3, 6), h('r0', 3, 0), h('r1', 3, 6),
  ],
  segments: [
    { from: 'l0', to: 'l1' }, { from: 'r0', to: 'r1' }, { from: 'O', to: "O'", dashed: true },
    { from: 'A', to: 'B', color: '#b8361d' }, { from: 'B', to: 'C', color: '#b8361d' }, { from: 'C', to: 'D', color: '#b8361d' }, { from: 'D', to: 'A', color: '#b8361d' },
  ],
  fills: [{ pts: ['A', 'B', 'C', 'D'], color: SEC }],
})

/** س2 – 4: مثمن منتظم مركزه O (من geo-3-3) */
const OCT: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -1.15, y: 2.77, at: 'nw' },
    { id: 'B', x: 1.15, y: 2.77, at: 'ne' },
    { id: 'C', x: 2.77, y: 1.15, at: 'e' },
    { id: 'D', x: 2.77, y: -1.15, at: 'e' },
    { id: 'E', x: 1.15, y: -2.77, at: 'se' },
    { id: 'F', x: -1.15, y: -2.77, at: 'sw' },
    { id: 'G', x: -2.77, y: -1.15, at: 'w' },
    { id: 'H', x: -2.77, y: 1.15, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }, { from: 'D', to: 'E' },
    { from: 'E', to: 'F' }, { from: 'F', to: 'G' }, { from: 'G', to: 'H' }, { from: 'H', to: 'A' },
    { from: 'O', to: 'A' }, { from: 'O', to: 'B' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'A', to: 'B' }],
}

/** التمرين الثالث: دولاب من خمسة أقسام متساوية 1 ، 1 ، 2 ، 3 ، 4 والمؤشر في الأعلى */
const at = (deg: number, r = 3) => ({ x: r2(r * Math.cos((deg * Math.PI) / 180)), y: r2(r * Math.sin((deg * Math.PI) / 180)) })
const WHEEL: Figure = {
  points: [
    { id: 'c', x: 0, y: 0, hide: true },
    { id: 'w1', ...at(90), hide: true },
    { id: 'w2', ...at(162), hide: true },
    { id: 'w3', ...at(234), hide: true },
    { id: 'w4', ...at(306), hide: true },
    { id: 'w5', ...at(18), hide: true },
  ],
  segments: [{ from: 'c', to: 'w1' }, { from: 'c', to: 'w2' }, { from: 'c', to: 'w3' }, { from: 'c', to: 'w4' }, { from: 'c', to: 'w5' }],
  circles: [{ center: 'c', r: 3 }],
  texts: [
    { ...at(126, 1.8), text: '2' },
    { ...at(198, 1.8), text: '3' },
    { ...at(270, 1.8), text: '4' },
    { ...at(342, 1.8), text: '1' },
    { ...at(54, 1.8), text: '1' },
    { x: 0, y: 3.5, text: '▼' },
  ],
}

/** التمرين الرابع: N من [AB] و M من [AC] ، (MN) ∥ (BC) (من geo-2-1) */
const F18: Figure = {
  points: [
    { id: 'A', x: 2, y: 5, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 6, y: 0, at: 'se' },
    { id: 'N', x: 0.67, y: 1.67, at: 'w' },
    { id: 'M', x: 4.67, y: 1.67, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'N', label: 'x + 1' },
    { from: 'N', to: 'B' },
    { from: 'A', to: 'M', label: 'y' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'N', to: 'M', label: '2x', color: '#c0392b' },
    { from: 'B', to: 'C', label: '5' },
  ],
}
/** الشكل نفسه للكبس: الأضلاع كاملة [AB] و [AC] مرسومة لتُكبس */
const F18P: Figure = {
  points: F18.points,
  segments: [
    { from: 'A', to: 'B', label: '4' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', label: '5', color: '#c0392b' },
    { from: 'A', to: 'N', label: 'x + 1' },
    { from: 'A', to: 'M', label: 'y' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'N', to: 'M', label: '2x', color: '#2b4fb8' },
  ],
}

/** «اكتب النسب الثلاث» بالكبس على الشكل (من geo-2-1) */
type Pair = { n: string; d: string; line?: string }
const ratioTasks = (f: Figure, first: string, second: string, apex: string, pairs: Pair[], mark = 5): PickTask[] => {
  const tasks: PickTask[] = []
  let chain = ''
  for (const p of pairs) {
    const whyN = p.line ? `$${p.n}$ ضلع المثلث $${first}$ الواقع على المستقيم $${p.line}$` : `$${p.n}$ هو الضلع الذي لا يمر بـ $${apex}$ في المثلث $${first}$`
    const whyD = p.line ? `يقابله في المثلث $${second}$ الضلع $${p.d}$ على المستقيم نفسه` : `$(${p.n}) ∥ (${p.d})$ ، فالضلع $${p.d}$ يقابل $${p.n}$`
    chain = chain ? `${chain} = ${p.n}/${p.d}` : `${p.n}/${p.d}`
    tasks.push({
      q: p.line ? `البسط: ضلع المثلث $${first}$ على المستقيم $${p.line}$` : `البسط: ضلع المثلث $${first}$ الذي لا يمر بـ $${apex}$`,
      answer: p.n,
      mark,
      why: whyN,
      explain: {
        kind: 'figure',
        figure: f,
        steps: [
          { text: `المثلثان $${first}$ و $${second}$ رأسهما المشترك $${apex}$`, hl: [apex] },
          { text: whyN, hl: [p.n] },
        ],
        result: `البسط: $${p.n}$`,
      },
    })
    tasks.push({
      q: p.line ? `المقام: ضلع المثلث $${second}$ على المستقيم نفسه` : `المقام: الضلع الموازي له في المثلث $${second}$`,
      answer: p.d,
      mark,
      why: whyD,
      result: `$${chain}$`,
      explain: {
        kind: 'figure',
        figure: f,
        steps: [
          { text: whyN, hl: [p.n] },
          { text: whyD, hl: [p.n, p.d] },
        ],
        result: `$${p.n}/${p.d}$`,
      },
    })
  }
  return tasks
}

/** التمرين الخامس: جذع مخروط h = 8 ، r′ = 4 ، r = 6 (من geo-4-3) */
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

/** المسألة الثانية: دائرة مركزها O وقطرها [MN] = 8 ، ∠KNM = 30° ، ∠LMN = 45° ، (HO) ⊥ (MN) */
const CIRC: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'M', x: -4, y: 0, at: 'w' },
    { id: 'N', x: 4, y: 0, at: 'e' },
    { id: 'L', x: 0, y: 4, at: 'n' },
    { id: 'K', x: -2, y: -3.46, at: 'sw' },
    { id: 'H', x: 0, y: -2.31, at: 's' },
  ],
  segments: [
    { from: 'M', to: 'O' }, { from: 'O', to: 'N' }, { from: 'L', to: 'M' }, { from: 'L', to: 'N' },
    { from: 'M', to: 'K' }, { from: 'K', to: 'H' }, { from: 'H', to: 'N' }, { from: 'O', to: 'H' },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [
    { at: 'M', from: 'N', to: 'L', label: '45°' },
    { at: 'N', from: 'K', to: 'M', label: '30°' },
    { at: 'O', from: 'H', to: 'N', right: true },
  ],
}
/** الشكل نفسه للشرح: مع الزوايا التي نحسبها */
const CIRCX: Figure = {
  ...CIRC,
  segments: [...(CIRC.segments ?? []), { from: 'M', to: 'N' }, { from: 'K', to: 'N' }, { from: 'M', to: 'H', dashed: true }],
  angles: [
    ...(CIRC.angles ?? []),
    { at: 'L', from: 'M', to: 'N', right: true },
    { at: 'K', from: 'M', to: 'N', right: true },
    { at: 'M', from: 'K', to: 'N' },
    { at: 'M', from: 'K', to: 'L' },
    { at: 'N', from: 'L', to: 'M' },
    { at: 'O', from: 'M', to: 'H' },
    { at: 'K', from: 'M', to: 'H' },
  ],
}

// ---------- المستقيمان في المسألة الأولى ----------
const LD = { eq: '$d: y = x$', m: 1, c: 0 }
const LDelta = { eq: '$Δ: y = −x + 4$', m: -1, c: 4 }

export const paper_2018: Paper = {
  id: '2018',
  year: 2018,
  label: 'دورة 2018',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة، ودرجات البنود تقديرية على نمط السلّم (لا يوجد سلّم تصحيح رسمي لهذه الدورة).',
  parts: [
    // ================= أولاً — السؤال الأول =================
    {
      title: 'أولاً — السؤال الأول: في كل مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها (60 درجة)',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-1-4', 'alg-1-1'],
          items: [
            {
              kind: 'mcq',
              page: 17,
              mark: 15,
              exam: { year: 2018, q: 'س1' },
              q: 'العدد $(√(√3))²$ هو عدد:',
              options: ['صحيح', 'عادي', 'غير عادي'],
              answer: 2,
              why: '$(√(√3))² = √3$ ليس عدداً عادياً.',
              explain: { kind: 'lines', lines: ['$(√a)² = a$', '$(√(√3))² = √3$', '$√3 ≈ 1.732051…$ غير عادي'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'mcq',
              page: 63,
              mark: 15,
              exam: { year: 2018, q: 'س1' },
              q: 'هرم ارتفاعه $9 cm$ وقاعدته مربع طول ضلعه $3 cm$ فإن حجم الهرم يساوي:',
              options: ['$81 cm³$', '$27 cm³$', '$36 cm³$'],
              answer: 1,
              why: 'حجم الهرم $V = 1/3 S h$ ، ومن ينسى $1/3$ يحصل على $81$',
              explain: { kind: 'lines', lines: ['$S = 3² = 9 cm²$', '$V = 1/3 × S × h = 1/3 × 9 × 9$', '$V = 27 cm³$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-1-3'],
          items: [
            {
              kind: 'mcq',
              page: 15,
              mark: 15,
              exam: { year: 2018, q: 'س1' },
              q: 'الكسر المختزل للكسر $121/77$ هو:',
              options: ['$11/3$', '$11/7$', '$22/7$'],
              answer: 1,
              why: '$121 = 11 × 11$ و $77 = 11 × 7$ ، فنقسم الحدّين على $11$',
              explain: { kind: 'reduce', n: 121, d: 77 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-5-1'],
          items: [
            {
              kind: 'mcq',
              page: 80,
              mark: 15,
              exam: { year: 2018, q: 'س1' },
              q: 'إذا كان $f$ تابعاً معرّفاً وفق الصيغة $f(x) = 3x² + 2x + 8$ فإن $f(1)$ تساوي:',
              options: ['$11$', '$12$', '$13$'],
              answer: 2,
              why: 'نعوّض $x = 1$ في الصيغة: $3 + 2 + 8$',
              explain: { kind: 'lines', lines: ['$f(1) = 3 × 1² + 2 × 1 + 8$', '$= 3 + 2 + 8$', '$f(1) = 13$'] },
            },
          ],
        },
      ],
    },

    // ================= أولاً — السؤال الثاني =================
    {
      title: 'أولاً — السؤال الثاني: في كل مما يأتي أجب بكلمة صح أو خطأ (40 درجة)',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['alg-6-4'],
          items: [
            {
              kind: 'tf',
              page: 110,
              exam: { year: 2018, q: 'س2' },
              q: 'الرُّبيع الأول $Q₁$ للعيّنة $14, 12, 11, 10, 8, 7, 6, 5$ هو $6.5$',
              answer: true,
              why: '$Q₁$ وسيط النصف الأصغر $5, 6, 7, 8$',
              explain: { kind: 'lines', lines: ['نرتّب: $5, 6, 7, 8, 10, 11, 12, 14$', 'النصف الأصغر $(5, 6, 7, 8)$', '$Q₁ = (6 + 7) ÷ 2 = 6.5$ ← صح'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 2',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 67,
              exam: { year: 2018, q: 'س2' },
              q: 'سطح كروي مركزه $O$ ونصف قطره $R$ هو مجموعة نقاط الفراغ $M$ التي تحقق $OM < R$',
              answer: false,
              why: 'السطح الكروي: $OM = R$ ، أما $OM ≤ R$ فهي المجسم الكروي.',
              explain: { kind: 'lines', lines: ['السطح الكروي: $OM = R$', 'المجسم الكروي: $OM ≤ R$', '$OM < R$ نقاط داخل الكرة فقط ← خطأ'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 10,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 72,
              exam: { year: 2018, q: 'س2' },
              q: 'مقطع أسطوانة دورانية بمستوٍ يوازي محورها هو مستطيل أحد بعديه يساوي ارتفاع الأسطوانة.',
              answer: true,
              why: 'هذا نص القاعدة في الكتاب: $AB = CD = OO′$',
              explain: {
                kind: 'figure',
                figure: cylAxis,
                steps: [{ text: 'المستوي يوازي المحور $(OO′)$' }, { text: 'الضلعان $BC$ و $DA$ يوازيان المحور ويساويان الارتفاع', hl: ['BC', 'DA'] }],
                result: 'صح',
              },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 10,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'tf',
              page: 52,
              exam: { year: 2018, q: 'س2' },
              q: 'النقطة $O$ هي مركز مثمن منتظم أحد أضلاعه $[AB]$ ، قياس الزاوية $∠AOB$ تساوي $40°$',
              answer: false,
              why: 'للمثمن $8$ أضلاع: $∠AOB = 360°/8 = 45°$',
              explain: {
                kind: 'figure',
                figure: OCT,
                steps: [{ text: 'المثمن له $8$ أضلاع ← $n = 8$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FG', 'GH', 'HA'] }, { text: '$∠AOB = 360°/n = 360°/8$', hl: ['∠AOB'] }],
                result: '$∠AOB = 45°$ وليس $40°$ ← خطأ',
                hl: ['∠AOB'],
              },
            },
          ],
        },
      ],
    },

    // ================= ثانياً — التمارين =================
    {
      title: 'ثانياً — حلّ التمارين الخمس الآتية (لكل تمرين 60 درجة)',
      questions: [
        // ---------- التمرين الأول ----------
        {
          title: 'التمرين الأول',
          marks: 60,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 55,
              exam: { year: 2018, q: 'التمرين الأول' },
              q: 'لدينا المتراجحة $4x + 5 ≤ x − 4$',
              parts: [
                {
                  q: 'تحقّق أي الأعداد $−1$ ، $0$ ، $−5$ حلٌّ لهذه المتراجحة وأيها ليس حلاً لها.',
                  steps: [
                    {
                      q: 'من أجل $x = −1$ :',
                      choices: ['$1 ≤ −5$ خطأ ، فالعدد $−1$ ليس حلاً', '$1 ≤ −5$ ، فالعدد $−1$ حلّ', '$9 ≤ −5$ خطأ ، فالعدد $−1$ ليس حلاً'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$4(−1) + 5 = 1$ و $−1 − 4 = −5$ ، والعدد $1$ ليس أصغر من $−5$',
                      explain: { kind: 'lines', lines: ['$4(−1) + 5 ≤ −1 − 4$', '$−4 + 5 ≤ −5$', '$1 ≤ −5$ خطأ', 'العدد $−1$ ليس حلاً'] },
                    },
                    {
                      q: 'من أجل $x = 0$ :',
                      choices: ['$5 ≤ −4$ خطأ ، فالعدد $0$ ليس حلاً', '$0 ≤ −4$ ، فالعدد $0$ حلّ', '$5 ≤ 4$ خطأ ، فالعدد $0$ ليس حلاً'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$4 × 0 + 5 = 5$ و $0 − 4 = −4$',
                      explain: { kind: 'lines', lines: ['$4 × 0 + 5 ≤ 0 − 4$', '$5 ≤ −4$ خطأ', 'العدد $0$ ليس حلاً'] },
                    },
                    {
                      q: 'من أجل $x = −5$ :',
                      choices: ['$−15 ≤ −9$ صحيحة ، فالعدد $−5$ حلّ', '$−15 ≤ −9$ ، فالعدد $−5$ ليس حلاً', '$−25 ≤ −9$ صحيحة ، فالعدد $−5$ حلّ'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$4(−5) + 5 = −15$ و $−5 − 4 = −9$ ، و $−15$ أصغر من $−9$',
                      explain: { kind: 'lines', lines: ['$4(−5) + 5 ≤ −5 − 4$', '$−20 + 5 ≤ −9$', '$−15 ≤ −9$ صحيحة', 'العدد $−5$ حلّ للمتراجحة'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة $4x + 5 ≤ x − 4$',
                  steps: [
                    {
                      q: 'نجمع الحدود التي فيها $x$ في طرف والأعداد في الطرف الآخر:',
                      choices: ['$3x ≤ −9$', '$5x ≤ −9$', '$3x ≤ 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نطرح $x$ و $5$ من الطرفين، فلا يتغير اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$4x − x ≤ −4 − 5$', '$3x ≤ −9$'] },
                    },
                    {
                      q: '$3x ≤ −9$ ومنه:',
                      choices: ['$x ≤ −3$', '$x ≥ −3$', '$x ≤ −6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نقسم على $3$ وهو موجب تماماً فلا يتغير الاتجاه.',
                      explain: { kind: 'numberLine', at: -3, op: '≤', lines: ['$3x ≤ −9$', '$x ≤ −9/3$', '$x ≤ −3$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 55,
              exam: { year: 2018, q: 'التمرين الأول' },
              q: 'مثّل حلول المتراجحة $x ≤ −3$ على مستقيم الأعداد.',
              at: -3,
              op: '≤',
              marks: [4, 3, 3],
              why: '$≤$ متراجحة واسعة، فـ $−3$ من الحلول، والحلول أصغر منه.',
              lines: ['$4x + 5 ≤ x − 4$', '$3x ≤ −9$', '$x ≤ −3$'],
            },
          ],
        },

        // ---------- التمرين الثاني ----------
        {
          title: 'التمرين الثاني',
          marks: 60,
          lessons: ['alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 37,
              exam: { year: 2018, q: 'التمرين الثاني' },
              q: 'لدينا المقداران:\n$A = (x + 1/√2)² + 1/2$ ، $B = x² + √2x + 1$',
              parts: [
                {
                  q: 'انشر المقدار $A$ واستنتج أن $A = B$',
                  steps: [
                    {
                      q: '$(x + 1/√2)² =$',
                      choices: ['$x² + √2x + 1/2$', '$x² + 1/2$', '$x² + √2x + 1/√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$2 × x × 1/√2 = √2x$ و $(1/√2)² = 1/2$',
                      explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$1/√2$', terms: ['$x²$', '$√2x$', '$1/2$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$x² + √2x + 1$', '$x² + √2x + 1/4$', '$x² + √2x$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$1/2 + 1/2 = 1$ ، فيكون $A = B$',
                      explain: { kind: 'lines', lines: ['$A = x² + √2x + 1/2 + 1/2$', '$= x² + √2x + 1$', '$A = B$'] },
                    },
                  ],
                },
                {
                  q: 'أوجد قيمة $A$ من أجل $x = √2$',
                  steps: [
                    {
                      q: 'نعوّض $x = √2$ في $A = x² + √2x + 1$ :',
                      choices: ['$(√2)² + √2 × √2 + 1$', '$√2 + √2 × √2 + 1$', '$(√2)² + √2 + 1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'بعد إثبات $A = B$ نعوّض في الصيغة المنشورة لأنها أسهل.',
                      explain: { kind: 'lines', lines: ['$A = x² + √2x + 1$', '$A = (√2)² + √2 × √2 + 1$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$5$', '$3$', '$3 + √2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(√2)² = 2$ و $√2 × √2 = 2$',
                      explain: { kind: 'lines', lines: ['$A = (√2)² + √2 × √2 + 1$', '$= 2 + 2 + 1$', '$= 5$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $B = 1/2$',
                  steps: [
                    {
                      q: 'نستعمل الصيغة المناسبة:',
                      choices: ['$(x + 1/√2)² + 1/2 = 1/2$', '$x² + √2x + 1 = 0$', '$x² = 1/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'بما أن $B = A$ فصيغة المربع تعطي المعادلة مباشرة.',
                      explain: { kind: 'lines', lines: ['$B = 1/2$', '$(x + 1/√2)² + 1/2 = 1/2$'] },
                    },
                    {
                      q: 'بطرح $1/2$ من الطرفين:',
                      choices: ['$(x + 1/√2)² = 0$', '$(x + 1/√2)² = 1$', '$x + 1/√2 = 1/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$1/2 − 1/2 = 0$',
                      explain: { kind: 'lines', lines: ['$(x + 1/√2)² = 1/2 − 1/2$', '$(x + 1/√2)² = 0$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x = −1/√2$', '$x = 1/√2$ أو $x = −1/√2$', '$x = 1/√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مربع يساوي صفراً ← حل وحيد.',
                      explain: { kind: 'lines', lines: ['$x + 1/√2 = 0$', '$x = −1/√2$', '$x = −√2/2$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ---------- التمرين الثالث ----------
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['alg-6-1', 'alg-6-2'],
          items: [
            {
              kind: 'tree',
              page: 103,
              exam: { year: 2018, q: 'التمرين الثالث' },
              figure: WHEEL,
              q: 'في الشكل المجاور دولاب متجانس مقسّم إلى خمسة أقسام متساوية، ندوّر هذا الدولاب وبعد أن يستقر نقرأ العدد المكتوب الذي يستقر عليه المعلم.\nارسم شجرة الإمكانات مزوّداً فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$1$', p: '$2/5$' },
                { label: '$2$', p: '$1/5$' },
                { label: '$3$', p: '$1/5$' },
                { label: '$4$', p: '$1/5$' },
              ],
              tiles: ['$1/5$', '$2/5$', '$1/4$', '$3/5$'],
              mark: 30,
              why: 'النتائج المختلفة $1$ ، $2$ ، $3$ ، $4$ ، والعدد $1$ مكتوب على قسمين من خمسة فاحتماله أكبر.',
              explain: { kind: 'lines', lines: ['الأعداد المكتوبة: $1, 1, 2, 3, 4$', 'العدد $1$ على قسمين من $5$ ⇒ $2/5$', 'كل من $2$ ، $3$ ، $4$ على قسم واحد ⇒ $1/5$', 'تحقق: $2/5 + 1/5 + 1/5 + 1/5 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 103,
              exam: { year: 2018, q: 'التمرين الثالث' },
              figure: WHEEL,
              q: 'في الشكل المجاور دولاب متجانس مقسّم إلى خمسة أقسام متساوية، ندوّر هذا الدولاب وبعد أن يستقر نقرأ العدد المكتوب الذي يستقر عليه المعلم.\n$A$ حدث ظهور العدد $1$ ، $B$ حدث ظهور عدد زوجي.',
              parts: [
                {
                  q: 'احسب احتمال الحدث $A$ ثم احتمال الحدث $B$',
                  steps: [
                    {
                      q: '$P(A) = $',
                      choices: ['$2/5$', '$1/5$', '$1/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'العدد $1$ مكتوب على قسمين من خمسة أقسام متساوية.',
                      explain: { kind: 'lines', lines: ['$A$ : العدد $1$ على قسمين', 'العدد $1$ على قسمين', '$P(A) = 2/5$'] },
                    },
                    {
                      q: '$P(B) = $',
                      choices: ['$1/5$', '$2/5$', '$3/5$'],
                      answer: 1,
                      mark: 10,
                      tag: 'result',
                      why: 'الأعداد الزوجية على الدولاب هي $2$ و $4$',
                      explain: { kind: 'lines', lines: ['$B$ : العددان $2$ و $4$', '$P(B) = P(2) + P(4) = 1/5 + 1/5$', '$P(B) = 2/5$'] },
                    },
                  ],
                },
                {
                  q: 'هل الحدثان $A$ و $B$ متنافيان؟ برّر إجابتك.',
                  steps: [
                    {
                      q: 'الحدثان $A$ و $B$ :',
                      choices: ['متنافيان لأنه يستحيل تحققهما معاً', 'غير متنافيين لأن $P(A) = P(B)$', 'متنافيان لأن $P(A) = P(B)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'العدد $1$ ليس زوجياً، فلا توجد نتيجة يتحقق عندها الحدثان معاً.',
                      explain: { kind: 'lines', lines: ['$A$ : العدد $1$', '$B$ : العددان $2$ و $4$', 'لا يوجد عدد مشترك', 'إذن $A$ و $B$ متنافيان'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ---------- التمرين الرابع ----------
        {
          title: 'التمرين الرابع',
          marks: 60,
          lessons: ['geo-2-1', 'alg-3-1'],
          items: [
            {
              kind: 'pick',
              page: 24,
              exam: { year: 2018, q: 'التمرين الرابع' },
              figure: F18P,
              q: '$ABC$ مثلث فيه النقطة $N$ من $[AB]$ والنقطة $M$ من $[AC]$. إذا علمت أن $MN ∥ BC$ و $AM = y$ ، $MC = 2$ ، $AB = 4$ ، $AN = x + 1$ ، $BC = 5$ ، $NM = 2x$\nالمطلوب: 1) اكتب النسب الثلاث (اكبس على الضلع كاملاً).',
              tasks: ratioTasks(F18P, 'ANM', 'ABC', 'A', [
                { n: 'AN', d: 'AB', line: '(AB)' },
                { n: 'AM', d: 'AC', line: '(AC)' },
                { n: 'NM', d: 'BC' },
              ]),
            },
            {
              kind: 'exercise',
              page: 24,
              exam: { year: 2018, q: 'التمرين الرابع' },
              figure: F18,
              q: 'في الشكل السابق: $AN/AB = AM/AC = NM/BC$',
              parts: [
                {
                  q: 'احسب قيمة كلٍّ من $x$ و $y$',
                  steps: [
                    {
                      q: 'من $AN/AB = NM/BC$ :',
                      choices: ['$(x + 1)/4 = 2x/5$', '$(x + 1)/4 = 5/2x$', '$(x + 1)/5 = 2x/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نعوّض الأطوال المعطاة في النسبتين اللتين فيهما $x$ فقط.',
                      explain: { kind: 'lines', lines: ['$AN = x + 1$ ، $AB = 4$', '$NM = 2x$ ، $BC = 5$', '$(x + 1)/4 = 2x/5$'] },
                    },
                    {
                      q: '$5(x + 1) = 8x$ ، إذن:',
                      choices: ['$x = 5/3$', '$x = 5/13$', '$x = 3/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'جداء الطرفين يساوي جداء الوسطين.',
                      explain: { kind: 'lines', lines: ['$5x + 5 = 8x$', '$3x = 5$', '$x = 5/3$'] },
                    },
                    {
                      q: 'عندئذ $NM/BC = 2x/5 = 2/3$ ، ومن $AM/AC = 2/3$ حيث $AC = y + 2$ :',
                      choices: ['$y = 4$', '$y = 2$', '$y = 4/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$AC = AM + MC = y + 2$',
                      explain: { kind: 'lines', lines: ['$2x/5 = (2 × 5/3)/5 = 2/3$', '$y/(y + 2) = 2/3$', '$3y = 2y + 4$', '$y = 4$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ---------- التمرين الخامس ----------
        {
          title: 'التمرين الخامس',
          marks: 60,
          lessons: ['geo-4-3', 'geo-4-1'],
          items: [
            {
              kind: 'exercise',
              page: 75,
              exam: { year: 2018, q: 'التمرين الخامس' },
              figure: coneFrustum,
              q: 'في الشكل المرسوم جانباً: جذع مخروط دوراني ارتفاعه $h = OO′ = 8$ ، ونصفا قطري قاعدتيه $r′ = O′B = 4$ ، $r = OA = 6$',
              parts: [
                {
                  q: 'احسب $S′$ ، $S$ مساحة كلٍّ من قاعدتي الجذع الصغرى والكبرى على الترتيب.',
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
          ],
        },
      ],
    },

    // ================= ثالثاً — المسائل =================
    {
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكل مسألة)',
      questions: [
        // ---------- المسألة الأولى ----------
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-4-2', 'alg-4-3', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 69,
              exam: { year: 2018, q: 'المسألة الأولى' },
              q: 'ليكن $(d)$ ، $(Δ)$ مستقيمين معادلتاهما على التوالي:\n$d: y = x$\n$Δ: x + y = 4$',
              parts: [
                {
                  q: 'تحقّق أن النقطة $N(2, 2)$ تنتمي لكلٍّ من المستقيمين $(d)$ ، $(Δ)$',
                  steps: [
                    {
                      q: 'نعوّض $N(2, 2)$ في معادلة $(d)$ :',
                      choices: ['$2 = 2$ محققة ، فـ $N ∈ (d)$', '$2 = 4$ غير محققة ، فـ $N ∉ (d)$', '$2 + 2 = 2$ ، فـ $N ∉ (d)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'تنتمي النقطة إلى المستقيم إذا حقق إحداثياها معادلته.',
                      explain: { kind: 'lines', lines: ['$d: y = x$', '$x = 2$ و $y = 2$', '$2 = 2$ محققة ← $N ∈ (d)$'] },
                    },
                    {
                      q: 'نعوّض $N(2, 2)$ في معادلة $(Δ)$ :',
                      choices: ['$2 + 2 = 4$ محققة ، فـ $N ∈ (Δ)$', '$2 − 2 = 4$ غير محققة ، فـ $N ∉ (Δ)$', '$2 × 2 = 4$ ، فـ $N ∈ (Δ)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في معادلة $Δ$ نجمع الإحداثيين: $x + y$',
                      explain: { kind: 'lines', lines: ['$Δ: x + y = 4$', '$2 + 2 = 4$ محققة', '$N ∈ (Δ)$ ، فهي نقطة تقاطع المستقيمين'] },
                    },
                  ],
                },
                {
                  q: 'إذا كانت $A$ نقطة تقاطع المستقيم $Δ$ مع محور الفواصل، جد إحداثيي النقطة $A$',
                  steps: [
                    {
                      q: 'على محور الفواصل:',
                      choices: ['نعوّض $y = 0$ في معادلة $Δ$', 'نعوّض $x = 0$ في معادلة $Δ$', 'نعوّض $y = x$ في معادلة $Δ$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'ترتيب كل نقطة من محور الفواصل يساوي $0$',
                      explain: { kind: 'lines', lines: ['النقطة $A$ من محور الفواصل ← $y = 0$', 'نعوّض في $x + y = 4$'] },
                    },
                    {
                      q: '$A$ :',
                      choices: ['$A(4, 0)$', '$A(0, 4)$', '$A(2, 2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الفاصلة أولاً ثم الترتيب.',
                      explain: { kind: 'lines', lines: ['$x + 0 = 4$', '$x = 4$', '$A(4, 0)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2018, q: 'المسألة الأولى' },
              q: 'في معلم متجانس عيّن كلاً من النقطتين $A$ و $N$ ، ثم ارسم كلاً من المستقيمين $(d)$ ، $(Δ)$',
              tasks: [
                {
                  do: 'point',
                  q: 'عيّن النقطة $A(4, 0)$',
                  x: 4,
                  y: 0,
                  label: 'A',
                  mark: 5,
                  why: 'الفاصلة $4$ على المحور الأفقي، والترتيب $0$',
                },
                {
                  do: 'point',
                  q: 'عيّن النقطة $N(2, 2)$',
                  x: 2,
                  y: 2,
                  label: 'N',
                  mark: 5,
                  why: 'نتحرك $2$ أفقياً ثم $2$ رأسياً.',
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d): y = x$',
                  line: LD,
                  mark: 15,
                  why: 'المستقيم $d$ يمر بالمبدأ $O$ وبالنقطة $N$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 2$ ⇒ $y = 2$'], graph: { lines: [LD], points: [{ x: 0, y: 0, label: 'O' }, { x: 2, y: 2, label: 'N' }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(Δ): x + y = 4$',
                  line: LDelta,
                  mark: 15,
                  why: 'المستقيم $Δ$ يمر بالنقطتين $A$ و $N$',
                  explain: { kind: 'graph', steps: ['$x + y = 4$ ⇒ $y = −x + 4$', '$A(4, 0)$ و $N(2, 2)$ تنتميان إليه'], graph: { lines: [LDelta], points: [{ x: 4, y: 0, label: 'A' }, { x: 2, y: 2, label: 'N' }] } },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 8,
              exam: { year: 2018, q: 'المسألة الأولى' },
              graph: { lines: [LD, LDelta], points: [{ x: 0, y: 0, label: 'O' }, { x: 4, y: 0, label: 'A' }, { x: 2, y: 2, label: 'N' }] },
              q: 'في الشكل السابق:',
              parts: [
                {
                  q: 'احسب $tan AÔN$',
                  steps: [
                    {
                      q: 'لتكن $B(2, 0)$ المسقط القائم لـ $N$ على محور الفواصل، في المثلث $OBN$ القائم في $B$ :',
                      choices: ['$tan AÔN = NB/OB$', '$tan AÔN = OB/NB$', '$tan AÔN = NB/ON$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الظل = المقابل ÷ المجاور.',
                      explain: {
                        kind: 'graph',
                        graph: { lines: [LD, LDelta], points: [{ x: 0, y: 0, label: 'O' }, { x: 4, y: 0, label: 'A' }, { x: 2, y: 2, label: 'N' }, { x: 2, y: 0, label: 'B' }] },
                        guides: [{ x: 2, y: 2 }],
                        steps: ['$B(2, 0)$ مسقط $N$ ، فالمثلث $OBN$ قائم في $B$', 'المقابل للزاوية $Ô$ : $NB$', 'المجاور: $OB$'],
                        result: '$tan AÔN = NB/OB$',
                      },
                    },
                    {
                      q: '$tan AÔN = $',
                      choices: ['$1$', '$2$', '$1/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$NB = 2$ و $OB = 2$',
                      explain: { kind: 'lines', lines: ['$NB = 2$ ، $OB = 2$', '$tan AÔN = 2/2$', '$tan AÔN = 1$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ---------- المسألة الثانية ----------
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-3-2', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              exam: { year: 2018, q: 'المسألة الثانية' },
              figure: CIRC,
              q: '$K$ ، $M$ ، $L$ ، $N$ نقاط من دائرة مركزها $O$ حيث $[MN]$ قطر في الدائرة طوله $8 cm$ ، $∠KNM = 30°$ ، $∠LMN = 45°$',
              parts: [
                {
                  q: 'ما نوع المثلث $LMN$ بالنسبة لأضلاعه؟ واستنتج قياس الزاوية $∠MNL$',
                  steps: [
                    {
                      q: 'الزاوية $∠MLN$ :',
                      choices: ['قائمة لأنها محيطية تقابل القطر $[MN]$', 'قياسها $45°$ لأن $∠LMN = 45°$', 'قياسها $60°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحيطية نصف المركزية المشتركة معها بالقوس، والمركزية هنا $180°$',
                      explain: {
                        kind: 'figure',
                        figure: CIRCX,
                        steps: [{ text: '$[MN]$ قطر ، فالزاوية المركزية $∠MON = 180°$', hl: ['MN'] }, { text: '$∠MLN = 180° ÷ 2$', hl: ['∠MLN'] }],
                        result: '$∠MLN = 90°$',
                      },
                    },
                    {
                      q: 'نوع المثلث $LMN$ :',
                      choices: ['قائم في $L$ ومتساوي الساقين', 'متساوي الأضلاع', 'قائم في $M$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مثلث قائم فيه زاوية حادة $45°$ ، فالحادة الأخرى $45°$ أيضاً.',
                      explain: {
                        kind: 'figure',
                        figure: CIRCX,
                        steps: [{ text: '$∠MLN = 90°$', hl: ['∠MLN'] }, { text: '$∠LMN = 45°$', hl: ['∠LMN'] }],
                        result: '$LMN$ قائم في $L$ ومتساوي الساقين: $LM = LN$',
                      },
                    },
                    {
                      q: '$∠MNL = $',
                      choices: ['$45°$', '$90°$', '$30°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$∠MNL = 180° − (90° + 45°)$', '$∠MNL = 45°$'] },
                    },
                  ],
                },
                {
                  q: 'احسب قياس كلٍّ من $∠MKN$ ، $∠LMK$',
                  steps: [
                    {
                      q: '$∠MKN = $',
                      choices: ['$90°$', '$60°$', '$30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'محيطية تقابل نصف الدائرة.',
                      explain: {
                        kind: 'figure',
                        figure: CIRCX,
                        steps: [{ text: '$∠MKN$ محيطية تقابل القطر $[MN]$', hl: ['∠MKN', 'MN'] }],
                        result: '$∠MKN = 90°$',
                      },
                    },
                    {
                      q: '$∠NMK = $',
                      choices: ['$60°$', '$30°$', '$45°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'مجموع زوايا المثلث $MKN$ يساوي $180°$',
                      explain: { kind: 'lines', lines: ['$∠NMK = 180° − (90° + 30°)$', '$∠NMK = 60°$'] },
                    },
                    {
                      q: '$∠LMK = $',
                      choices: ['$105°$', '$15°$', '$75°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$L$ و $K$ في جهتين مختلفتين من القطر $[MN]$ ، فنجمع الزاويتين.',
                      explain: {
                        kind: 'figure',
                        figure: CIRCX,
                        steps: [{ text: '$∠LMN = 45°$', hl: ['∠LMN'] }, { text: '$∠NMK = 60°$', hl: ['∠KMN'] }, { text: '$∠LMK = 45° + 60°$', hl: ['∠KML'] }],
                        result: '$∠LMK = 105°$',
                      },
                    },
                  ],
                },
                {
                  q: 'احسب طول كلٍّ من $KN$ ، $MK$ ، $ML$',
                  steps: [
                    {
                      q: '$ML = $',
                      choices: ['$4√2 cm$', '$4 cm$', '$8√2 cm$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في المثلث القائم $MLN$ : $ML = LN$ و $ML² + LN² = MN²$',
                      explain: { kind: 'lines', lines: ['$ML² + LN² = MN²$ و $ML = LN$', '$2ML² = 8² = 64$', '$ML² = 32$', '$ML = √32 = 4√2 cm$'] },
                    },
                    {
                      q: '$MK = $',
                      choices: ['$4 cm$', '$4√3 cm$', '$8 cm$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الضلع المقابل للزاوية $30°$ في المثلث القائم يساوي نصف الوتر.',
                      explain: { kind: 'lines', lines: ['$MK$ يقابل $∠KNM = 30°$ في المثلث $MKN$ القائم في $K$', '$MK = 1/2 MN = 1/2 × 8$', '$MK = 4 cm$'] },
                    },
                    {
                      q: '$KN = $',
                      choices: ['$4√3 cm$', '$4√5 cm$', '$48 cm$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'فيثاغورث في المثلث $MKN$ القائم في $K$',
                      explain: { kind: 'lines', lines: ['$MK² + KN² = MN²$', '$16 + KN² = 64$', '$KN² = 48$', '$KN = √48 = 4√3 cm$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كان $HO ⊥ MN$ ($H$ على $[KN]$) أثبت أن الرباعي $OHKM$ دائري، عيّن مركز الدائرة المارة برؤوسه.',
                  steps: [
                    {
                      q: 'الرباعي $OHKM$ دائري لأن:',
                      choices: ['$∠MOH = 90°$ و $∠MKH = 90°$ متقابلتان متكاملتان', '$∠MOH = 90°$ و $∠MKH = 90°$ متساويتان', '$OH = OM$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                      explain: {
                        kind: 'figure',
                        figure: CIRCX,
                        steps: [{ text: '$HO ⊥ MN$ ← $∠MOH = 90°$', hl: ['∠MOH'] }, { text: '$∠MKH = ∠MKN = 90°$', hl: ['∠MKH'] }, { text: '$90° + 90° = 180°$ وهما متقابلتان' }],
                        result: '$OHKM$ رباعي دائري',
                      },
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[MH]$', 'النقطة $O$', 'منتصف $[OK]$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية $∠MOH$ قائمة وتقابل $[MH]$ ، فـ $[MH]$ قطر في الدائرة المارة بالرؤوس.',
                      explain: {
                        kind: 'figure',
                        figure: CIRCX,
                        steps: [{ text: '$∠MOH = 90°$ و $∠MKH = 90°$ تقابلان $[MH]$', hl: ['∠MOH', '∠MKH'] }, { text: '$[MH]$ قطر في الدائرة المارة بالرؤوس', hl: ['MH'] }],
                        result: 'المركز منتصف $[MH]$',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
