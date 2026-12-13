import type { Paper } from '../paper'
import type { Figure, GLine } from '@/module/lesson/types'

// دورة 2019 — محافظة دير الزور (أسئلة دورات 18–21 «مكتبتي»، PDF ص 85–88).
// لا يوجد سلّم رسمي بدرجات الخطوات: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const N24 = 24

/** دائرة بالرسم الفراغي (من geo-4-3): قطع ناقص من 24 نقطة مخفية، نصفه الخلفي متقطّع أو كامل */
const ring = (id: string, cx: number, cy: number, rx: number, ry: number, back: 'dashed' | 'solid' = 'dashed'): Figure => {
  const points: Pt[] = Array.from({ length: N24 }, (_, i) => ({
    id: `~${id}${i}`,
    x: r2(cx + rx * Math.cos((2 * Math.PI * i) / N24)),
    y: r2(cy + ry * Math.sin((2 * Math.PI * i) / N24)),
    hide: true,
  }))
  const segments: Sg[] = points.map((p, i) => ({ from: p.id, to: points[(i + 1) % N24].id, ...(back === 'dashed' && i < N24 / 2 ? { dashed: true } : {}) }))
  return { points, segments }
}
const ringIds = (id: string) => Array.from({ length: N24 }, (_, i) => `~${id}${i}`)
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

/** أسطوانة نصف قطرها 4 ومقطع يوازي القاعدة (من geo-4-3) */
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

/** السؤال الثاني: مسدس منتظم ENMDKH في دائرة مركزها O (من geo-3-3) */
const HEX_DZ: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'E', x: -1.5, y: 2.6, at: 'nw' },
    { id: 'N', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'M', x: 3, y: 0, at: 'e' },
    { id: 'D', x: 1.5, y: -2.6, at: 'se' },
    { id: 'K', x: -1.5, y: -2.6, at: 'sw' },
    { id: 'H', x: -3, y: 0, at: 'w' },
  ],
  segments: [
    { from: 'E', to: 'N' },
    { from: 'N', to: 'M' },
    { from: 'M', to: 'D' },
    { from: 'D', to: 'K' },
    { from: 'K', to: 'H' },
    { from: 'H', to: 'E' },
    { from: 'E', to: 'M' },
    { from: 'M', to: 'K' },
    { from: 'K', to: 'E' },
    { from: 'O', to: 'E' },
    { from: 'O', to: 'N' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'N', to: 'E' }],
}
/** الشكل نفسه مع القطر [NK] والزاوية ∠NEK للشرح */
const HEX_NK: Figure = {
  ...HEX_DZ,
  segments: [...(HEX_DZ.segments ?? []), { from: 'N', to: 'K', dashed: true, color: '#b8361d' }],
  angles: [{ at: 'E', from: 'N', to: 'K' }],
}

/** التمرين الثاني: جذع مخروط، القاعدة الكبرى مركزها O′ (المعرّف Q) ونصف قطرها 2 ، الصغرى مركزها O ونصف قطرها 1 ، O′M = 3 */
const FRUSTUM: Figure = fig(ring('b', 0, 0, 2, 0.5), ring('t', 0, 4.5, 1, 0.25, 'solid'), {
  points: [
    { id: 'Q', label: 'O′', x: 0, y: 0, at: 's' },
    { id: 'O', x: 0, y: 4.5, at: 'n' },
    { id: 'A', x: 2, y: 0, at: 'e' },
    { id: 'N', x: -2, y: 0, at: 'w' },
    { id: 'B', x: 1, y: 4.5, at: 'ne' },
    { id: 'M', x: 0, y: 3, at: 'w' },
    h('l1', -1, 4.5),
  ],
  segments: [
    { from: 'N', to: 'l1' },
    { from: 'A', to: 'B' },
    { from: 'Q', to: 'M', dashed: true, label: '3' },
    { from: 'M', to: 'O', dashed: true },
    { from: 'Q', to: 'A', label: '2' },
    { from: 'Q', to: 'N', dashed: true },
    { from: 'O', to: 'B' },
    { from: 'N', to: 'M' },
    { from: 'M', to: 'B' },
  ],
})

/** التمرين الرابع: ABC فيه AB = 5 ، BC = 12 ، AC = 13 ، و [BN] يعامد [CA] */
const TRI: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 5, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 12, at: 'n' },
    { id: 'N', x: 4.26, y: 1.78, at: 'ne' },
  ],
  segments: [
    { from: 'B', to: 'A', label: '5' },
    { from: 'B', to: 'C', label: '12' },
    { from: 'C', to: 'N' },
    { from: 'N', to: 'A' },
    { from: 'B', to: 'N' },
  ],
  angles: [
    { at: 'N', from: 'B', to: 'A', right: true },
    { at: 'C', from: 'B', to: 'A' },
    { at: 'A', from: 'B', to: 'C' },
    { at: 'B', from: 'A', to: 'C' },
  ],
  texts: [{ x: 3.2, y: 7, text: '13' }],
}

/** التمرين الخامس: قرص مقسوم إلى خمسة أقسام متساوية 8 ، 6 ، 4 ، 3 ، 3 */
const DISC: Figure = {
  points: [
    h('o', 0, 0),
    h('p0', 0, 3),
    h('p1', 2.85, 0.93),
    h('p2', 1.76, -2.43),
    h('p3', -1.76, -2.43),
    h('p4', -2.85, 0.93),
  ],
  segments: [
    { from: 'o', to: 'p0' },
    { from: 'o', to: 'p1' },
    { from: 'o', to: 'p2' },
    { from: 'o', to: 'p3' },
    { from: 'o', to: 'p4' },
  ],
  circles: [{ center: 'o', r: 3 }],
  texts: [
    { x: 1.06, y: 1.46, text: '6' },
    { x: 1.71, y: -0.56, text: '4' },
    { x: 0, y: -1.8, text: '3' },
    { x: -1.71, y: -0.56, text: '3' },
    { x: -1.06, y: 1.46, text: '8' },
  ],
}

/** المسألة الثانية: نصف دائرة مركزها O قطرها [AB] = 8 ، القوس AN = 2 × القوس NB ، AM = 8 و (AM) ⊥ (AB) ، I منتصف [MB] */
const ARC: Pt[] = Array.from({ length: 13 }, (_, i) => h(`~a${i}`, r2(4 * Math.cos((Math.PI * i) / 12)), r2(4 * Math.sin((Math.PI * i) / 12))))
const SEMI: Figure = {
  points: [
    ...ARC,
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'N', x: 2, y: 3.46, at: 'ne' },
    { id: 'M', x: -4, y: -8, at: 'sw' },
    { id: 'I', x: 0, y: -4, at: 'se' },
  ],
  segments: [
    ...ARC.slice(0, 12).map((p, i): Sg => ({ from: p.id, to: ARC[i + 1].id })),
    { from: 'A', to: 'O' },
    { from: 'O', to: 'B' },
    { from: 'A', to: 'N' },
    { from: 'N', to: 'B' },
    { from: 'A', to: 'M', label: '8' },
    { from: 'M', to: 'I' },
    { from: 'I', to: 'B' },
    { from: 'A', to: 'I', dashed: true },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'M', right: true },
    { at: 'A', from: 'B', to: 'N' },
    { at: 'N', from: 'A', to: 'B' },
    { at: 'I', from: 'A', to: 'B' },
  ],
}

const dLine: GLine = { eq: '$d: y = 2x − 3$', m: 2, c: -3 }
const deltaLine: GLine = { eq: '$Δ: y = x$', m: 1, c: 0 }

const HEX_Q = 'في الشكل المرسوم جانباً: دائرة مركزها $(O)$ بداخلها مسدس منتظم (رؤوسه $E$ ، $N$ ، $M$ ، $D$ ، $K$ ، $H$ بالترتيب).\n'

export const paper_2019_deir_ezzor: Paper = {
  id: '2019-deir-ezzor',
  year: 2019,
  label: 'دورة 2019 — دير الزور',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات داخل كل سؤال تقديرية على نمط السلّم (لا يوجد سلّم رسمي منشور لهذه الدورة)',
  parts: [
    {
      title: 'أولاً — السؤال الأول (60 درجة): في كلٍّ مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 11,
              exam: { year: 2019, q: 'س1 – دير الزور' },
              q: 'القاسم المشترك الأكبر للعددين $48$ , $64$ هو:',
              options: ['$16$', '$8$', '$12$'],
              answer: 0,
              why: '$8$ قاسم مشترك لكنه ليس الأكبر، و $12$ لا يقسم $64$',
              explain: { kind: 'euclid', a: 64, b: 48 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-2-1', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 30,
              exam: { year: 2019, q: 'س1 – دير الزور' },
              q: 'العدد $(1/√2)⁻²$ هو العدد:',
              options: ['$2$', '$1/2$', '$2√2$'],
              answer: 0,
              why: 'الأس السالب يقلب الكسر.',
              explain: { kind: 'lines', lines: ['$(1/√2)⁻² = 1 / (1/√2)²$', '$(1/√2)² = 1/2$', '$1 ÷ (1/2) = 2$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-6-4'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 108,
              exam: { year: 2019, q: 'س1 – دير الزور' },
              q: 'وسيط العيّنة الإحصائية $7, 9, 12, 14, 16, 20$ هو العدد:',
              options: ['$14$', '$13$', '$2$'],
              answer: 1,
              why: 'عدد المفردات زوجي، فالوسيط متوسط المفردتين الثالثة والرابعة.',
              explain: { kind: 'lines', lines: ['$2n = 6$ ، $n = 3$', 'المفردتان اللتان ترتيبهما $3$ و $4$ هما $12$ و $14$', '$M = (12 + 14) ÷ 2$', '$M = 26/2 = 13$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 72,
              exam: { year: 2019, q: 'س1 – دير الزور' },
              q: 'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها هو:',
              options: ['قطعة مستقيمة', 'مستطيل', 'دائرة'],
              answer: 2,
              why: 'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها هو دائرة تطابق القاعدة. (المستطيل مقطعها بمستوٍ يوازي محورها)',
              explain: {
                kind: 'figure',
                figure: cylBase,
                steps: [{ text: 'المستوي يوازي القاعدة فيعامد المحور' }, { text: 'المقطع دائرة مركزها $I$ على المحور ونصف قطرها نصف قطر القاعدة', hl: ['IJ'] }],
                result: 'دائرة',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني (40 درجة): ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ مما يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'tf',
              page: 52,
              exam: { year: 2019, q: 'س2 – دير الزور' },
              figure: HEX_DZ,
              q: HEX_Q + 'كل مضلع منتظم قابل للارتسام في دائرة.',
              answer: true,
              why: 'خاصة: كل مضلع منتظم قابل للارتسام في دائرة، ومركزها مركز المضلع.',
              explain: { kind: 'figure', figure: HEX_DZ, steps: [{ text: 'رؤوس المسدس المنتظم كلها على الدائرة.', hl: ['○O'] }], result: 'كل مضلع منتظم قابل للارتسام في دائرة ← صح' },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 2',
          marks: 10,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'tf',
              page: 52,
              exam: { year: 2019, q: 'س2 – دير الزور' },
              figure: HEX_DZ,
              q: HEX_Q + 'المثلث $EMK$ مثلث متساوي الأضلاع.',
              answer: true,
              why: 'كل ضلع منه يقابل زاوية مركزية $120°$ ، فأضلاعه متساوية.',
              explain: {
                kind: 'figure',
                figure: HEX_DZ,
                steps: [
                  { text: 'بين $E$ و $M$ ضلعان من المسدس، فالزاوية المركزية $∠EOM = 2 × 60° = 120°$', hl: ['EM'] },
                  { text: 'وكذلك $∠MOK = 120°$ و $∠KOE = 120°$', hl: ['MK', 'KE'] },
                  { text: 'زوايا مركزية متساوية ← أوتار متساوية: $EM = MK = KE$', hl: ['EM', 'MK', 'KE'] },
                ],
                result: '$EMK$ متساوي الأضلاع ← صح',
                hl: ['EM', 'MK', 'KE'],
              },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 10,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'tf',
              page: 52,
              exam: { year: 2019, q: 'س2 – دير الزور' },
              figure: HEX_DZ,
              q: HEX_Q + 'قياس $∠NOE = 45°$',
              answer: false,
              why: 'للمسدس $6$ أضلاع: $∠NOE = 360°/6 = 60°$',
              explain: { kind: 'figure', figure: HEX_DZ, steps: [{ text: '$[EN]$ ضلع في المسدس المنتظم.', hl: ['EN'] }, { text: '$∠NOE = 360°/6$', hl: ['∠NOE'] }], result: '$∠NOE = 60°$ ← غلط', hl: ['∠NOE'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 10,
          lessons: ['geo-3-3', 'geo-3-1'],
          items: [
            {
              kind: 'tf',
              page: 44,
              exam: { year: 2019, q: 'س2 – دير الزور' },
              figure: HEX_DZ,
              q: HEX_Q + 'المثلث $NEK$ قائم.',
              answer: true,
              why: '$N$ و $K$ رأسان متقابلان في المسدس، فـ $[NK]$ قطر، والزاوية المحيطية $∠NEK$ التي تقابل قطراً قائمة.',
              explain: {
                kind: 'figure',
                figure: HEX_NK,
                steps: [
                  { text: 'بين $N$ و $K$ ثلاثة أضلاع: $∠NOK = 3 × 60° = 180°$ ، فـ $[NK]$ قطر.', hl: ['NK'] },
                  { text: '$∠NEK$ محيطية تقابل القطر $[NK]$', hl: ['∠NEK'] },
                ],
                result: '$∠NEK = 90°$ ← المثلث $NEK$ قائم في $E$ ← صح',
                hl: ['∠NEK'],
              },
            },
          ],
        },
      ],
    },
    {
      title: 'ثانياً — حلّ التمارين الخمسة الآتية (لكل تمرين 60 درجة)',
      questions: [
        {
          title: 'التمرين الأول',
          marks: 60,
          lessons: ['alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 51,
              exam: { year: 2019, q: 'التمرين الأول – دير الزور' },
              q: 'ليكن التركيب الجبري: $A = (3x − 1)² − 4$ ، والمطلوب:\n1) انشر $A$ واختزله.\n2) حلّل $A$ إلى جداء عاملين من الدرجة الأولى، ثم حلّ المعادلة $A = 0$',
              parts: [
                {
                  q: 'انشر $A$ واختزله.',
                  steps: [
                    {
                      q: '$A =$',
                      choices: ['$9x² − 6x + 1 − 4$', '$9x² + 1 − 4$', '$3x² − 6x + 1 − 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(a − b)² = a² − 2ab + b²$ مع $a = 3x$ و $b = 1$',
                      explain: { kind: 'identity', id: 'diff', a: '$3x$', b: '$1$', terms: ['$9x²$', '$6x$', '$1$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$9x² − 6x − 3$', '$9x² − 6x − 5$', '$9x² − 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$1 − 4 = −3$', '$A = 9x² − 6x − 3$'] },
                    },
                  ],
                },
                {
                  q: 'حلّل $A$ إلى جداء عاملين من الدرجة الأولى، ثم حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: '$A =$',
                      choices: ['$(3x − 1 − 2)(3x − 1 + 2)$', '$(3x − 1 − 4)(3x − 1 + 4)$', '$(3x − 1 − 2)²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$4 = 2²$ ، فهو فرق مربعين.',
                      explain: { kind: 'lines', lines: ['$A = (3x − 1)² − 2²$', '$= (3x − 1 − 2)(3x − 1 + 2)$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$(3x − 3)(3x + 1)$', '$(3x − 3)(3x − 1)$', '$(3x + 3)(3x − 1)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$3x − 1 − 2 = 3x − 3$', '$3x − 1 + 2 = 3x + 1$', '$A = (3x − 3)(3x + 1)$'] },
                    },
                    {
                      q: 'حلول $A = 0$ :',
                      choices: ['$x = 1$ أو $x = −1/3$', '$x = 3$ أو $x = −1$', '$x = −1$ أو $x = 1/3$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3x − 3 = 0$ أو $3x + 1 = 0$', '$x = 1$ أو $x = −1/3$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الثاني',
          marks: 60,
          lessons: ['geo-2-1', 'geo-4-1'],
          items: [
            {
              kind: 'exercise',
              page: 23,
              exam: { year: 2019, q: 'التمرين الثاني – دير الزور' },
              figure: FRUSTUM,
              q: 'في الشكل المرسوم جانباً: جذع مخروط دوراني ارتفاعه $h = OO′$ ونصفا قطري قاعدتيه $r = O′A = 2$ ، $r′ = OB = 1$ و $O′M = 3$ ، والمطلوب:\n1) اكتب النسب الثلاث في المثلثين $MOB$ و $MO′N$\n2) احسب $OM$\n3) إذا علمت أن حجم جذع المخروط يعطى بالعلاقة: $V = π/3 (r² + r′² + r r′) × h$ ، احسب $V$',
              parts: [
                {
                  q: 'اكتب النسب الثلاث في المثلثين $MOB$ و $MO′N$',
                  steps: [
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$MO/MO′ = OB/O′N = MB/MN$', '$MO/OO′ = OB/O′N = MB/BN$', '$MO′/MO = OB/O′N = MB/MN$'],
                      answer: 0,
                      mark: 20,
                      tag: 'method',
                      why: '$(OO′)$ و $(BN)$ متقاطعان في $M$ ، و $(OB) ∥ (O′N)$ لأن القاعدتين متوازيتان.',
                      explain: {
                        kind: 'figure',
                        figure: FRUSTUM,
                        steps: [
                          { text: '$(OB) ∥ (O′N)$ : نصفا قطرين في قاعدتين متوازيتين', hl: ['OB', 'QN'] },
                          { text: '$MO/MO′$ على المحور', hl: ['MO', 'QM'] },
                          { text: '$MB/MN$ على القطعة $[BN]$', hl: ['MB', 'NM'] },
                        ],
                        result: '$MO/MO′ = OB/O′N = MB/MN$',
                      },
                    },
                  ],
                },
                {
                  q: 'احسب $OM$',
                  steps: [
                    {
                      q: 'نعوّض ($O′N = r = 2$):',
                      choices: ['$OM/3 = 1/2$', '$OM/3 = 2/1$', '$OM/2 = 1/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$O′N$ نصف قطر القاعدة الكبرى، فهو يساوي $O′A = 2$',
                      explain: { kind: 'lines', lines: ['$MO/MO′ = OB/O′N$', '$OM/3 = 1/2$'] },
                    },
                    {
                      q: '$OM =$',
                      choices: ['$3/2$', '$6$', '$2/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$OM = 3 × 1 ÷ 2$', '$OM = 3/2 = 1.5$'] },
                    },
                  ],
                },
                {
                  q: 'احسب حجم الجذع $V$',
                  steps: [
                    {
                      q: 'الارتفاع $h = OO′ =$',
                      choices: ['$9/2$', '$3$', '$3/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$M$ بين $O$ و $O′$',
                      explain: { kind: 'lines', lines: ['$h = OM + MO′$', '$h = 3/2 + 3$', '$h = 9/2$'] },
                    },
                    {
                      q: '$V =$',
                      choices: ['$21π/2$', '$7π$', '$63π/2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'لا ننسى القسمة على $3$',
                      explain: { kind: 'lines', lines: ['$r² + r′² + r r′ = 4 + 1 + 2 = 7$', '$V = π/3 × 7 × 9/2$', '$V = 63π/6 = 21π/2$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['alg-1-4', 'alg-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 20,
              exam: { year: 2019, q: 'التمرين الثالث – دير الزور' },
              q: 'لتكن $A = √75 − √48$ ، $B = 3/√3$ ، المطلوب:\n1) اكتب $A$ بالشكل $a√3$ ثم قارن بين $A$ و $B$\n2) أوجد $(A + B)²$',
              parts: [
                {
                  q: 'اكتب $A$ بالشكل $a√3$ ثم قارن بين $A$ و $B$',
                  steps: [
                    {
                      q: '$√75 =$',
                      choices: ['$5√3$', '$3√5$', '$25√3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'sqrt', c: 75 },
                    },
                    {
                      q: '$√48 =$',
                      choices: ['$4√3$', '$3√4$', '$16√3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'sqrt', c: 48 },
                    },
                    {
                      q: '$A =$',
                      choices: ['$√3$', '$√27$', '$9√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نطرح أمثال $√3$ ولا نطرح ما تحت الجذر.',
                      explain: { kind: 'lines', lines: ['$√75 = √(25 × 3) = 5√3$', '$√48 = √(16 × 3) = 4√3$', '$5√3 − 4√3 = √3$'] },
                    },
                    {
                      q: '$B = 3/√3 =$',
                      choices: ['$√3$', '$1$', '$3√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب البسط والمقام بـ $√3$',
                      explain: { kind: 'lines', lines: ['$B = (3 × √3)/(√3 × √3)$', '$= 3√3/3$', '$B = √3$'] },
                    },
                    {
                      q: 'المقارنة:',
                      choices: ['$A = B$', '$A > B$', '$A < B$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$A = √3$ و $B = √3$', '$A = B$'] },
                    },
                  ],
                },
                {
                  q: 'أوجد $(A + B)²$',
                  steps: [
                    {
                      q: '$A + B =$',
                      choices: ['$2√3$', '$√6$', '$3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$A + B = √3 + √3$', '$= 2√3$'] },
                    },
                    {
                      q: '$(A + B)² =$',
                      choices: ['$12$', '$6$', '$4√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نربّع العدد $2$ والجذر معاً.',
                      explain: { kind: 'lines', lines: ['$(2√3)² = 2² × (√3)²$', '$= 4 × 3$', '$= 12$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الرابع',
          marks: 60,
          lessons: ['geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 8,
              exam: { year: 2019, q: 'التمرين الرابع – دير الزور' },
              figure: TRI,
              q: 'تأمّل الشكل المجاور: $ABC$ مثلث فيه $AB = 5$ ، $AC = 13$ ، $BC = 12$ و $BN$ يعامد $CA$\n1) أثبت أن المثلث $ABC$ قائم.\n2) احسب $sin C$ و $tan A$\n3) بالاستفادة من $sin C$ احسب $BN$',
              parts: [
                {
                  q: 'أثبت أن المثلث $ABC$ قائم.',
                  steps: [
                    {
                      q: 'نقارن مربع أطول ضلع بمجموع مربعي الضلعين الآخرين:',
                      choices: ['$AC² = 169$ و $AB² + BC² = 25 + 144 = 169$', '$AC = 13$ و $AB + BC = 17$', '$BC² = 144$ و $AB² + AC² = 194$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'عكس مبرهنة فيثاغورث: نقارن بالمربعات لا بالأطوال.',
                      explain: { kind: 'lines', lines: ['أطول ضلع $AC = 13$ ، $AC² = 169$', '$AB² + BC² = 25 + 144 = 169$', '$AC² = AB² + BC²$'] },
                    },
                    {
                      q: 'إذن المثلث $ABC$ :',
                      choices: ['قائم في $B$', 'قائم في $A$', 'قائم في $C$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية القائمة تقابل الوتر $[AC]$',
                      explain: { kind: 'figure', figure: TRI, steps: [{ text: '$[AC]$ هو الوتر', hl: ['CN', 'NA'] }, { text: 'الزاوية المقابلة له رأسها $B$', hl: ['∠ABC'] }], result: '$ABC$ قائم في $B$', hl: ['∠ABC'] },
                    },
                  ],
                },
                {
                  q: 'احسب $sin C$ و $tan A$',
                  steps: [
                    {
                      q: '$sin C =$',
                      choices: ['$5/13$', '$12/13$', '$5/12$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المقابل للزاوية $C$ ÷ الوتر',
                      explain: { kind: 'figure', figure: TRI, steps: [{ text: 'المقابل للزاوية $C$ : $AB = 5$', hl: ['BA', '∠BCA'] }, { text: 'الوتر: $AC = 13$', hl: ['CN', 'NA'] }], result: '$sin C = 5/13$' },
                    },
                    {
                      q: '$tan A =$',
                      choices: ['$12/5$', '$5/12$', '$12/13$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المقابل للزاوية $A$ ÷ المجاور لها',
                      explain: { kind: 'figure', figure: TRI, steps: [{ text: 'المقابل للزاوية $A$ : $BC = 12$', hl: ['BC', '∠BAC'] }, { text: 'المجاور لها: $AB = 5$', hl: ['BA'] }], result: '$tan A = 12/5$' },
                    },
                  ],
                },
                {
                  q: 'بالاستفادة من $sin C$ احسب $BN$',
                  steps: [
                    {
                      q: 'في المثلث $BNC$ القائم في $N$ :',
                      choices: ['$sin C = BN/BC$', '$sin C = BN/AC$', '$sin C = BC/BN$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$[BN]$ مقابل للزاوية $C$ و $[BC]$ وتر المثلث $BNC$',
                      explain: { kind: 'figure', figure: TRI, steps: [{ text: 'المثلث $BNC$ قائم في $N$', hl: ['BN', 'CN', 'BC'] }, { text: 'المقابل للزاوية $C$ : $[BN]$ ، والوتر $[BC]$', hl: ['BN', 'BC'] }], result: '$sin C = BN/BC$' },
                    },
                    {
                      q: '$BN =$',
                      choices: ['$60/13$', '$65/12$', '$156/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$5/13 = BN/12$', '$BN = 12 × 5/13$', '$BN = 60/13$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الخامس',
          marks: 60,
          lessons: ['alg-6-1', 'alg-1-2'],
          items: [
            {
              kind: 'tree',
              page: 99,
              exam: { year: 2019, q: 'التمرين الخامس – دير الزور' },
              figure: DISC,
              q: 'في الشكل المجاور قرص متجانس مقسّم إلى خمسة أقسام متساوية، ومرقّمة بالأرقام $3$ ، $3$ ، $4$ ، $6$ ، $8$. ندوّر هذا القرص ونقرأ الرقم الذي يستقر عنده السهم.\n1) ارسم شجرة الإمكانات مزوّداً فروعها بالاحتمالات الموافقة.',
              tree: [
                { label: '$3$', p: '$2/5$' },
                { label: '$4$', p: '$1/5$' },
                { label: '$6$', p: '$1/5$' },
                { label: '$8$', p: '$1/5$' },
              ],
              tiles: ['$2/5$', '$1/5$', '$1/4$', '$3/5$'],
              mark: 20,
              why: 'الأقسام متساوية، و $3$ مكتوب على قسمين، فنقسم على $5$ لا على عدد الأرقام المختلفة.',
              explain: { kind: 'lines', lines: ['الأقسام كلها: $5$', '$P(3) = 2/5$ ، $P(4) = P(6) = P(8) = 1/5$', 'تحقق: $2/5 + 1/5 + 1/5 + 1/5 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 99,
              exam: { year: 2019, q: 'التمرين الخامس – دير الزور' },
              figure: DISC,
              q: 'في الشكل المجاور قرص متجانس مقسّم إلى خمسة أقسام متساوية، ومرقّمة بالأرقام $3$ ، $3$ ، $4$ ، $6$ ، $8$. ندوّر هذا القرص ونقرأ الرقم الذي يستقر عنده السهم.\n2) نفترض الحدث $A$ أن يستقر القرص عند عدد زوجي، احسب $P(A)$\n3) نفترض الحدث $C$ أن يستقر القرص عند عدد من قواسم العدد $12$ ، احسب $P(C)$',
              parts: [
                {
                  q: 'نفترض الحدث $A$ أن يستقر القرص عند عدد زوجي، احسب $P(A)$',
                  steps: [
                    {
                      q: 'نكتب $P(A)$ :',
                      choices: ['$P(A) = P(4) + P(6) + P(8)$', '$P(A) = P(4) × P(6) × P(8)$', '$P(A) = P(3) + P(4)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['الأعداد الزوجية: $4$ ، $6$ ، $8$', '$P(A) = P(4) + P(6) + P(8)$'] },
                    },
                    {
                      q: '$P(A) =$',
                      choices: ['$3/5$', '$3/4$', '$1/125$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$P(A) = 1/5 + 1/5 + 1/5$', '$P(A) = 3/5$'] },
                    },
                  ],
                },
                {
                  q: 'نفترض الحدث $C$ أن يستقر القرص عند عدد من قواسم العدد $12$ ، احسب $P(C)$',
                  steps: [
                    {
                      q: 'نتائج الحدث $C$ :',
                      choices: ['$3$ ، $4$ ، $6$', '$4$ ، $6$ ، $8$', '$3$ ، $4$ ، $6$ ، $8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$8$ لا يقسم $12$',
                      explain: { kind: 'lines', lines: ['قواسم $12$ : $1$ ، $2$ ، $3$ ، $4$ ، $6$ ، $12$', 'على القرص منها: $3$ ، $4$ ، $6$', '$12 ÷ 8$ ليس عدداً صحيحاً'] },
                    },
                    {
                      q: '$P(C) =$',
                      choices: ['$4/5$', '$3/5$', '$3/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الرقم $3$ على قسمين، فاحتماله $2/5$',
                      explain: { kind: 'lines', lines: ['$P(C) = P(3) + P(4) + P(6)$', '$= 2/5 + 1/5 + 1/5$', '$P(C) = 4/5$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكل مسألة)',
      questions: [
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-5-2', 'alg-4-3', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 85,
              exam: { year: 2019, q: 'المسألة الأولى – دير الزور' },
              q: 'ليكن $f$ التابع المعرّف بالعلاقة: $f(x) = 2x − 3$ ، والمطلوب:\n1) جد $f(0)$ ، $f(4)$ ، ثم احسب قيمة $x$ إذا كانت $f(x) = −2$\n2) حلّ جملة المعادلتين جبرياً:\n$d: y = 2x − 3$\n$Δ: y = x$\n3) في معلم متجانس ارسم المستقيمين $d$ و $Δ$ ، ثم أوجد إحداثيات نقطة تقاطعهما.\n4) حلّ المتراجحة: $2x − 3 ≥ x$',
              parts: [
                {
                  q: 'جد $f(0)$ ، $f(4)$ ، ثم احسب قيمة $x$ إذا كانت $f(x) = −2$',
                  steps: [
                    {
                      q: '$f(0) =$',
                      choices: ['$−3$', '$3$', '$−1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$f(0) = 2 × 0 − 3$', '$= 0 − 3 = −3$'] },
                    },
                    {
                      q: '$f(4) =$',
                      choices: ['$5$', '$11$', '$−5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$f(4) = 2 × 4 − 3$', '$= 8 − 3 = 5$'] },
                    },
                    {
                      q: '$f(x) = −2$ تعني:',
                      choices: ['$2x − 3 = −2$', '$f(−2) = 2 × (−2) − 3$', '$2x − 3 = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'نبحث عن $x$ الذي صورته $−2$',
                      explain: { kind: 'lines', lines: ['$f(x) = −2$', '$2x − 3 = −2$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x = 1/2$', '$x = −5/2$', '$x = −7$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$2x − 3 = −2$', '$2x = −2 + 3 = 1$', '$x = 1/2$', 'نتحقق: $f(1/2) = 1 − 3 = −2$ ✓'] },
                    },
                  ],
                },
                {
                  q: 'حلّ جملة المعادلتين جبرياً: $d: y = 2x − 3$ ، $Δ: y = x$',
                  steps: [
                    {
                      q: 'نعوّض $y = x$ في معادلة $d$ :',
                      choices: ['$x = 2x − 3$', '$x = 2x$', '$2x − 3 = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الطرفان الأيمنان يساويان $y$ نفسه، فنساويهما.',
                      explain: { kind: 'lines', lines: ['$y = 2x − 3$ و $y = x$', '$x = 2x − 3$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$(3, 3)$', '$(−3, −3)$', '$(1, 1)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$x − 2x = −3$ ، $−x = −3$', '$x = 3$ ، $y = 3$', 'تحقق $d$ : $2 × 3 − 3 = 3$ ✓'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              q: 'في معلم متجانس ارسم المستقيمين $d: y = 2x − 3$ و $Δ: y = x$ ، ثم أوجد إحداثيات نقطة تقاطعهما.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = 2x − 3$',
                  line: { eq: '$d$', m: 2, c: -3 },
                  mark: 15,
                  why: 'نعوّض قيمتين لـ $x$ في $y = 2x − 3$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = −3$', '$x = 2$ ⇒ $y = 1$'], graph: { lines: [dLine], points: [{ x: 0, y: -3 }, { x: 2, y: 1 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = x$',
                  line: { eq: '$Δ$', m: 1, c: 0 },
                  mark: 15,
                  why: 'يمر بالمبدأ وبالنقطة $(1, 1)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 1$'], graph: { lines: [deltaLine], points: [{ x: 0, y: 0 }, { x: 1, y: 1 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة تقاطع المستقيمين',
                  x: 3,
                  y: 3,
                  mark: 10,
                  why: 'نقطة التقاطع هي حل الجملة في الطلب 2',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [dLine, deltaLine] },
                    meet: [3, 3],
                    result: 'نقطة التقاطع $(3, 3)$ — ونتحقق: $2 × 3 − 3 = 3$',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 54,
              q: 'حلّ المتراجحة: $2x − 3 ≥ x$',
              parts: [
                {
                  q: 'حلّ المتراجحة: $2x − 3 ≥ x$',
                  steps: [
                    {
                      q: 'ننقل الحدود:',
                      choices: ['$2x − x ≥ 3$', '$2x + x ≥ 3$', '$2x − x ≤ 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'ننقل الحد بإشارة معاكسة، ولا يتغير اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x − 3 ≥ x$', '$2x − x ≥ 3$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x ≥ 3$', '$x ≤ 3$', '$x ≥ 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'وبيانياً: $d$ فوق $Δ$ أو عليه على يمين نقطة التقاطع $(3, 3)$',
                      explain: { kind: 'numberLine', at: 3, op: '≥', lines: ['$2x − x ≥ 3$', '$x ≥ 3$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-1-4', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              exam: { year: 2019, q: 'المسألة الثانية – دير الزور' },
              figure: SEMI,
              q: 'في الشكل المجاور: نصف دائرة مركزها $(O)$ طول قطرها $(8)$ وفيها: القوس $AN = 2 ×$ القوس $NB$ ، $AB = AM = 8$ ، $AM$ يعامد $AB$ ، $I$ منتصف $[MB]$ ، والمطلوب:\n1) احسب قياس القوس $NB$ ، ثم أثبت أن قياس الزاوية $∠NAB = 30°$\n2) احسب طول كلٍّ من $NA$ ، $NB$\n3) أثبت أن الرباعي $BNAI$ رباعي دائري.\n4) احسب مساحة الشكل $BNAM$',
              parts: [
                {
                  q: 'احسب قياس القوس $NB$ ، ثم أثبت أن قياس الزاوية $∠NAB = 30°$',
                  steps: [
                    {
                      q: 'قياس نصف الدائرة $180°$ ، إذن:',
                      choices: ['$2x + x = 180°$ حيث $x$ = القوس $NB$', '$2x + x = 360°$ حيث $x$ = القوس $NB$', '$2x = 180°$ حيث $x$ = القوس $NB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'القوسان $AN$ و $NB$ يكوّنان نصف الدائرة.',
                      explain: { kind: 'lines', lines: ['القوس $AN$ + القوس $NB = 180°$', '$2x + x = 180°$', '$3x = 180°$'] },
                    },
                    {
                      q: 'القوس $NB =$',
                      choices: ['$60°$', '$90°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3x = 180°$', '$x = 60°$', 'القوس $NB = 60°$'] },
                    },
                    {
                      q: '$∠NAB =$',
                      choices: ['$30°$ لأنها محيطية تقابل القوس $NB$', '$60°$ لأنها مركزية تقابل القوس $NB$', '$30°$ لأنها نصف $∠MAB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                      explain: { kind: 'figure', figure: SEMI, steps: [{ text: '$∠NAB$ محيطية تقابل القوس $NB$', hl: ['∠BAN', 'NB'] }, { text: '$∠NAB = 1/2 × 60°$' }], result: '$∠NAB = 30°$', hl: ['∠BAN'] },
                    },
                  ],
                },
                {
                  q: 'احسب طول كلٍّ من $NA$ ، $NB$',
                  steps: [
                    {
                      q: '$∠ANB = 90°$ (تقابل قطراً)، و $[NB]$ يقابل الزاوية $30°$ ، إذن $NB =$',
                      choices: ['$4$', '$8$', '$4√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الضلع المقابل للزاوية $30°$ في مثلث قائم يساوي نصف الوتر $AB$',
                      explain: { kind: 'figure', figure: SEMI, steps: [{ text: '$∠ANB$ محيطية تقابل القطر: $90°$', hl: ['∠ANB'] }, { text: '$[NB]$ يقابل $∠NAB = 30°$', hl: ['NB', '∠BAN'] }, { text: '$NB = 1/2 AB = 1/2 × 8$' }], result: '$NB = 4$' },
                    },
                    {
                      q: '$NA =$',
                      choices: ['$4√3$', '$√48 − 4$', '$4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'فيثاغورث في المثلث $ANB$ القائم في $N$',
                      explain: { kind: 'lines', lines: ['$NA² = AB² − NB²$', '$NA² = 64 − 16 = 48$', '$NA = √48 = 4√3$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن الرباعي $BNAI$ رباعي دائري.',
                  steps: [
                    {
                      q: '$∠ANB =$',
                      choices: ['$90°$ لأنها محيطية تقابل قطراً', '$60°$ لأنها تقابل القوس $NB$', '$90°$ لأن $AM ⊥ AB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      explain: { kind: 'figure', figure: SEMI, steps: [{ text: '$∠ANB$ محيطية تحصر نصف الدائرة', hl: ['∠ANB'] }], result: '$∠ANB = 90°$' },
                    },
                    {
                      q: '$∠AIB =$',
                      choices: ['$90°$ لأن $ABM$ متساوي الساقين و $[AI]$ متوسط فهو ارتفاع', '$45°$ لأن $ABM$ قائم ومتساوي الساقين', '$90°$ لأن $I$ منتصف $[AB]$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'في المثلث المتساوي الساقين المتوسط النازل من الرأس ارتفاع أيضاً.',
                      explain: {
                        kind: 'figure',
                        figure: SEMI,
                        steps: [{ text: '$AB = AM = 8$ : المثلث $ABM$ متساوي الساقين رأسه $A$', hl: ['AM', 'AO', 'OB'] }, { text: '$I$ منتصف $[MB]$ ، فـ $[AI]$ متوسط وارتفاع', hl: ['AI'] }],
                        result: '$∠AIB = 90°$',
                        hl: ['∠AIB'],
                      },
                    },
                    {
                      q: 'نستنتج أن $BNAI$ دائري لأن:',
                      choices: ['الزاويتين المتقابلتين $∠N$ و $∠I$ متكاملتان', 'الزاويتين $∠N$ و $∠I$ متساويتان ومتجاورتان', '$NA = NB$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                      explain: { kind: 'lines', lines: ['في الرباعي $BNAI$ : $N$ و $I$ رأسان متقابلان', '$∠ANB + ∠AIB = 90° + 90° = 180°$', 'زاويتان متقابلتان متكاملتان ← $BNAI$ دائري'] },
                    },
                  ],
                },
                {
                  q: 'احسب مساحة الشكل $BNAM$',
                  steps: [
                    {
                      q: 'القطر $[AB]$ يقسم الشكل إلى مثلثين قائمين:',
                      choices: ['$S = S(ABN) + S(ABM)$', '$S = S(ABN) × S(ABM)$', '$S = S(ABM) − S(ABN)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'figure', figure: SEMI, steps: [{ text: 'المثلث $ABN$ قائم في $N$', hl: ['AN', 'NB'] }, { text: 'المثلث $ABM$ قائم في $A$', hl: ['AM', 'MI', 'IB'] }], result: '$S = S(ABN) + S(ABM)$' },
                    },
                    {
                      q: '$S =$',
                      choices: ['$8√3 + 32$', '$16√3 + 64$', '$8√3 + 64$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مساحة المثلث القائم = نصف جداء الضلعين القائمين.',
                      explain: { kind: 'lines', lines: ['$S(ABN) = (4 × 4√3)/2 = 8√3$', '$S(ABM) = (8 × 8)/2 = 32$', '$S = 8√3 + 32$'] },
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
