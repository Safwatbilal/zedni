import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة القنيطرة (PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 77 – 80، الحل ص 79 – 80).
// لا سلّم رسمي: درجات الأسئلة من الترويسة (60 + 40 + 5 × 60 + 2 × 100)، ودرجات الخطوات تقديرية.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const N = 24
const SEC = '#f3b6a6'

/** دائرة بالرسم الفراغي (منسوخة من geo-4-3) */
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
const fig = (...parts: Figure[]): Figure => ({
  points: parts.flatMap((p) => p.points),
  segments: parts.flatMap((p) => p.segments ?? []),
  circles: parts.flatMap((p) => p.circles ?? []),
  angles: parts.flatMap((p) => p.angles ?? []),
  fills: parts.flatMap((p) => p.fills ?? []),
  texts: parts.flatMap((p) => p.texts ?? []),
})
const h = (id: string, x: number, y: number): Pt => ({ id, x, y, hide: true })

// ── السؤال الثاني: أسطوانة h = 1 ، r = 1
const cylSmall: Figure = fig(ring('b', 0, 0, 1, 0.3), ring('t', 0, 1, 1, 0.3, 'solid'), {
  points: [{ id: 'O', x: 0, y: 1, at: 'n' }, h('o2', 0, 0), h('l0', -1, 0), h('l1', -1, 1), { id: 'M', x: 1, y: 0, at: 'e' }, h('r1', 1, 1)],
  segments: [{ from: 'l0', to: 'l1' }, { from: 'M', to: 'r1' }, { from: 'O', to: 'o2', dashed: true, label: 'h' }, { from: 'o2', to: 'M', dashed: true, label: 'r' }],
})

// مقطع أسطوانة بمستوٍ يوازي محورها (للشرح)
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

// ── التمرين الثاني: F و A و E على استقامة، F و B و D على استقامة، (ED) ∥ (AB) (مرسوم بـ x = 3)
const THALES: Figure = {
  points: [
    { id: 'F', x: 0, y: 0, at: 'w' },
    { id: 'A', x: 3.75, y: 2.25, at: 'nw' },
    { id: 'E', x: 5, y: 3, at: 'n' },
    { id: 'B', x: 6, y: 0, at: 's' },
    { id: 'D', x: 8, y: 0, at: 'e' },
  ],
  segments: [
    { from: 'F', to: 'A', label: '3' },
    { from: 'A', to: 'E', label: '1' },
    { from: 'F', to: 'B', label: '2x' },
    { from: 'B', to: 'D', label: 'x − 1' },
    { from: 'A', to: 'B' },
    { from: 'E', to: 'D' },
  ],
}

// ── التمرين الثالث: مخمس منتظم ABCDE في دائرة مركزها O ، و [AF] قطر (من geo-3-3 مع الوتر EF)
const PENT: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: 2.85, y: 0.93, at: 'e' },
    { id: 'C', x: 1.76, y: -2.43, at: 'se' },
    { id: 'D', x: -1.76, y: -2.43, at: 'sw' },
    { id: 'E', x: -2.85, y: 0.93, at: 'w' },
    { id: 'F', x: 0, y: -3, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }, { from: 'D', to: 'E' }, { from: 'E', to: 'A' },
    { from: 'A', to: 'F' }, { from: 'E', to: 'F' }, { from: 'O', to: 'E' }, { from: 'O', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'E', to: 'A' },
    { at: 'O', from: 'D', to: 'E' },
    { at: 'O', from: 'F', to: 'D' },
  ],
}
const PENT_X: Figure = {
  ...PENT,
  angles: [
    ...(PENT.angles ?? []),
    { at: 'E', from: 'A', to: 'F' },
    { at: 'F', from: 'E', to: 'A' },
    { at: 'A', from: 'F', to: 'E' },
  ],
}

// ── المسألة الثانية: C(O, r) و C′(O′, r) كل منهما تمر بمركز الأخرى (r = 2)، I منتصف [OO′]، DEB قائم في E
const S3 = 1.73
const TWO: Figure = {
  points: [
    { id: 'D', x: -2, y: 0, at: 'w' },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'I', x: 1, y: 0, at: 's' },
    { id: "O'", label: 'O′', x: 2, y: 0, at: 's' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'A', x: 1, y: S3, at: 'n' },
    { id: 'E', x: -0.5, y: 2.6, at: 'n' },
  ],
  segments: [
    { from: 'D', to: 'O', label: 'r' },
    { from: 'O', to: 'I' },
    { from: 'I', to: "O'" },
    { from: "O'", to: 'B', label: 'r' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'A' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'O' },
    { from: 'A', to: "O'" },
    { from: 'A', to: 'I', dashed: true },
  ],
  circles: [{ center: 'O', r: 2 }, { center: "O'", r: 2 }],
  angles: [{ at: 'E', from: 'D', to: 'A', right: true }],
}
const TWO_X: Figure = {
  ...TWO,
  angles: [...(TWO.angles ?? []), { at: 'A', from: 'O', to: 'B' }, { at: 'I', from: 'A', to: 'O' }],
}

export const paper_2019_quneitra: Paper = {
  id: '2019-quneitra',
  year: 2019,
  label: 'دورة 2019 — القنيطرة',
  minutes: 120,
  total: 600,
  note: 'لا يوجد سلّم رسمي لهذه الورقة: درجات الأسئلة من الترويسة، ودرجات الخطوات تقديرية على نمط السلّم',
  parts: [
    // ───────────────────────────── أولاً — السؤال الأول
    {
      title: 'أولاً — أجب عن السؤالين الآتيين: السؤال الأول (60 درجة): في كلٍّ مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 30,
              mark: 15,
              exam: { year: 2019, q: 'س1 – القنيطرة' },
              q: 'العدد $1/4 × 2⁵$ يساوي:',
              options: ['$8$', '$1$', '$16$'],
              answer: 0,
              why: '$2⁵ = 32$ ، وربعه $8$',
              explain: { kind: 'lines', lines: ['$2⁵ = 2 × 2 × 2 × 2 × 2 = 32$', '$1/4 × 32 = 32 ÷ 4$', '$= 8$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-6-4'],
          items: [
            {
              kind: 'mcq',
              page: 108,
              mark: 15,
              exam: { year: 2019, q: 'س1 – القنيطرة' },
              q: 'وسيط العيّنة $8, 7, 6, 4, 3, 3, 2, 2, 1$ يساوي:',
              options: ['$4$', '$7/2$', '$3$'],
              answer: 2,
              why: 'تسع مفردات مرتّبة، فالوسيط المفردة الخامسة.',
              explain: { kind: 'lines', lines: ['العينة مرتّبة تنازلياً', '$2n + 1 = 9$ ، $n = 4$', 'ترتيب الوسيط $n + 1 = 5$', '$8, 7, 6, 4, 3$', '$M = 3$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['geo-1-3', 'geo-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 11,
              mark: 15,
              exam: { year: 2019, q: 'س1 – القنيطرة' },
              q: 'إذا كانت $x$ زاوية حادة في مثلث قائم، بحيث $sin x = √3/2$ فإن $cos x$ يساوي:',
              options: ['$1/2$', '$√3/2$', '$1/3$'],
              answer: 0,
              why: '$cos² x + sin² x = 1$ ، و $cos x$ موجب لأن $x$ حادة.',
              explain: { kind: 'lines', lines: ['$cos² x + sin² x = 1$', '$cos² x = 1 − (√3/2)² = 1 − 3/4 = 1/4$', '$cos x = 1/2$ (موجب لأن $x$ حادة)'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-1-3'],
          items: [
            {
              kind: 'mcq',
              page: 15,
              mark: 15,
              exam: { year: 2019, q: 'س1 – القنيطرة' },
              q: 'الشكل المختزل للكسر $153/324$ هو:',
              options: ['$102/216$', '$17/36$', '$51/108$'],
              answer: 1,
              why: 'نقسم الحدّين على قاسمهما المشترك الأكبر $9$ ، فلا يبقى قاسم مشترك غير $1$',
              explain: { kind: 'reduce', n: 153, d: 324 },
            },
          ],
        },
      ],
    },
    // ───────────────────────────── أولاً — السؤال الثاني
    {
      title: 'أولاً — السؤال الثاني (40 درجة): تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 1$ ، ونصف قطر قاعدتها $r = 1$ ، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ مما يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              figure: cylSmall,
              exam: { year: 2019, q: 'س2 – القنيطرة' },
              q: 'تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 1$ ونصف قطر قاعدتها $r = 1$.\nالمساحة الجانبية للأسطوانة: $S = 2π$',
              answer: true,
              why: 'المساحة الجانبية = محيط القاعدة × الارتفاع.',
              explain: { kind: 'lines', lines: ['$S = 2πr × h$', '$S = 2π × 1 × 1$', '$S = 2π$ ← صح'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 2',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              exam: { year: 2019, q: 'س2 – القنيطرة' },
              q: 'في الشكل السابق: حجم الأسطوانة: $v = π$',
              answer: true,
              why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع.',
              explain: { kind: 'lines', lines: ['$v = πr² × h$', '$v = π × 1² × 1$', '$v = π$ ← صح'] },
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
              exam: { year: 2019, q: 'س2 – القنيطرة' },
              q: 'في الشكل السابق: مساحة مقطع الأسطوانة الموازي للقاعدة $S = π$',
              answer: true,
              why: 'المقطع الموازي للقاعدة دائرة تطابق القاعدة.',
              explain: { kind: 'lines', lines: ['المقطع دائرة تطابق القاعدة: نصف قطرها $r = 1$', '$S = π × r² = π × 1² = π$', 'صح'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 10,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 72,
              exam: { year: 2019, q: 'س2 – القنيطرة' },
              q: 'في الشكل السابق: إذا قطعت الأسطوانة بمستوٍ يوازي محورها فإن المقطع يكون دائرة.',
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
      ],
    },
    // ───────────────────────────── ثانياً — التمارين
    {
      title: 'ثانياً — حلّ التمارين الخمسة الآتية (لكل تمرين 60 درجة)',
      questions: [
        {
          title: 'التمرين الأول',
          marks: 60,
          lessons: ['alg-3-2', 'alg-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 51,
              exam: { year: 2019, q: 'التمرين الأول – القنيطرة' },
              q: 'لتكن العبارة الآتية: $E = x² − 4 − (x − 2)$ ، والمطلوب:',
              parts: [
                {
                  q: 'حلّل $E$ إلى جداء عاملين من الدرجة الأولى.',
                  steps: [
                    {
                      q: 'نحلّل $x² − 4$ :',
                      choices: ['$E = (x − 2)(x + 2) − (x − 2)$', '$E = (x − 2)² − (x − 2)$', '$E = (x − 4)(x + 4) − (x − 2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$x² − 4 = x² − 2²$ فرق مربعين.',
                      explain: { kind: 'identity', id: 'product', a: '$x$', b: '$2$', terms: ['$x²$', '$4$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$(x − 2)(x + 1)$', '$(x − 2)(x + 2)$', '$(x − 2)(x + 3)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(x − 2)$ عامل مشترك، و $(x − 2) = (x − 2) × 1$',
                      explain: { kind: 'lines', lines: ['$E = (x − 2)[(x + 2) − 1]$', '$E = (x − 2)(x + 1)$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $E = 0$ ، ثم احسب قيمة $E$ من أجل $x = 3$',
                  steps: [
                    {
                      q: 'حلول $E = 0$ :',
                      choices: ['$x = 2$ أو $x = −1$', '$x = −2$ أو $x = 1$', '$x = 2$ أو $x = −2$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'الجداء معدوم إذا انعدم أحد عامليه.',
                      explain: { kind: 'lines', lines: ['$(x − 2)(x + 1) = 0$', '$x − 2 = 0$ أو $x + 1 = 0$', '$x = 2$ أو $x = −1$'] },
                    },
                    {
                      q: '$E$ من أجل $x = 3$ :',
                      choices: ['$4$', '$6$', '$2$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'نعوّض في الشكل المحلّل لأنه أسهل.',
                      explain: { kind: 'lines', lines: ['$E = (3 − 2)(3 + 1)$', '$= 1 × 4$', '$= 4$'] },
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
          lessons: ['geo-2-1', 'alg-3-1', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 23,
              figure: THALES,
              exam: { year: 2019, q: 'التمرين الثاني – القنيطرة' },
              q: 'في الشكل المجاور: $(ED) ∥ (AB)$ ، $FED$ مثلث فيه: $DB = x − 1$ ، $BF = 2x$ ، $AF = 3$ ، $AE = 1$ ، والمطلوب:',
              parts: [
                {
                  q: 'اكتب النسب الثلاث في المثلثين $FAB$ و $FED$',
                  steps: [
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$FA/FE = FB/FD = AB/ED$', '$FA/AE = FB/BD = AB/ED$', '$FA/FE = FD/FB = AB/ED$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مبرهنة النسب الثلاث: كل ضلع من المثلث الصغير على نظيره من الكبير، والرأس المشترك $F$',
                      explain: {
                        kind: 'figure',
                        figure: THALES,
                        steps: [
                          { text: '$(AB) ∥ (ED)$ ، و $A ∈ [FE]$ ، $B ∈ [FD]$', hl: ['AB', 'ED'] },
                          { text: 'أضلاع المثلث $FAB$ على نظائرها في $FED$', hl: ['FA', 'FB', 'AB'] },
                        ],
                        result: '$FA/FE = FB/FD = AB/ED$',
                      },
                    },
                  ],
                },
                {
                  q: 'جد قيمة $x$ ، ثم جد $DB$',
                  steps: [
                    {
                      q: '$FE$ و $FD$ :',
                      choices: ['$FE = 4$ ، $FD = 3x − 1$', '$FE = 4$ ، $FD = x − 1$', '$FE = 3$ ، $FD = 3x − 1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$FE = FA + AE$ و $FD = FB + BD$',
                      explain: { kind: 'lines', lines: ['$FE = 3 + 1 = 4$', '$FD = 2x + x − 1 = 3x − 1$'] },
                    },
                    {
                      q: 'من النسبتين الأولى والثانية:',
                      choices: ['$3/4 = 2x/(3x − 1)$', '$3/1 = 2x/(x − 1)$', '$3/4 = (3x − 1)/2x$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$FA/FE = FB/FD$',
                      explain: { kind: 'lines', lines: ['$FA/FE = FB/FD$', '$3/4 = 2x/(3x − 1)$'] },
                    },
                    {
                      q: 'قيمة $x$ :',
                      choices: ['$x = 3$', '$x = −3$', '$x = 1/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'جداء الطرفين = جداء الوسطين.',
                      explain: { kind: 'lines', lines: ['$3(3x − 1) = 4 × 2x$', '$9x − 3 = 8x$', '$9x − 8x = 3$', '$x = 3$'] },
                    },
                    {
                      q: '$DB =$',
                      choices: ['$2$', '$3$', '$6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نعوّض $x = 3$ في $DB = x − 1$',
                      explain: { kind: 'lines', lines: ['$DB = x − 1$', '$DB = 3 − 1 = 2$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة $x − 1 ≤ 2x$ ، ثم مثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'حلول المتراجحة:',
                      choices: ['$x ≥ −1$', '$x ≤ −1$', '$x ≥ 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القسمة على $−1$ تعكس اتجاه المتراجحة.',
                      explain: { kind: 'numberLine', at: -1, op: '≥', lines: ['$x − 1 ≤ 2x$', '$x − 2x ≤ 1$', '$−x ≤ 1$', '$x ≥ −1$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 54,
              exam: { year: 2019, q: 'التمرين الثاني – القنيطرة' },
              q: 'مثّل حلول المتراجحة $x ≥ −1$ على مستقيم الأعداد.',
              at: -1,
              op: '≥',
              marks: [2, 2, 1],
              lines: ['$x − 1 ≤ 2x$', '$x − 2x ≤ 1$', '$−x ≤ 1$', '$x ≥ −1$'],
              why: '$≥$ متراجحة واسعة، فـ $−1$ من الحلول.',
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['geo-3-3', 'geo-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 53,
              figure: PENT,
              exam: { year: 2019, q: 'التمرين الثالث – القنيطرة' },
              q: 'في الشكل المجاور: $ABCDE$ مخمس منتظم مرسوم في دائرة مركزها $O$ ، وقطرها $[AF]$ ، المطلوب:',
              parts: [
                {
                  q: 'أثبت أن قياس الزاوية $∠EOA = 72°$',
                  steps: [
                    {
                      q: '$[EA]$ ضلع في مخمس منتظم مركزه $O$ ، إذن:',
                      choices: ['$∠EOA = 360°/5$', '$∠EOA = 180°/5$', '$∠EOA = 360°/6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$∠AOB = 360°/n$ في المضلع المنتظم.',
                      explain: { kind: 'figure', figure: PENT, steps: [{ text: 'المخمس له $5$ أضلاع ← $n = 5$', hl: ['AB', 'BC', 'CD', 'DE', 'EA'] }, { text: '$[EA]$ ضلع فيه', hl: ['EA'] }], result: '$∠EOA = 360°/5$', hl: ['∠EOA'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$∠EOA = 72°$', '$∠EOA = 60°$', '$∠EOA = 36°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$360 ÷ 5 = 72$',
                      explain: { kind: 'lines', lines: ['$∠EOA = 360/5$', '$∠EOA = 72°$'] },
                    },
                  ],
                },
                {
                  q: 'احسب قياسات زوايا المثلث $AEF$ واستنتج قياس القوس $EDF$',
                  steps: [
                    {
                      q: '$∠AEF$ :',
                      choices: ['$90°$ لأنها محيطية تقابل القطر $[AF]$', '$72°$ لأنها تساوي الزاوية المركزية', '$108°$ لأنها زاوية المخمس'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية المحيطية المقابلة لقطر قائمة.',
                      explain: { kind: 'figure', figure: PENT_X, steps: [{ text: '$[AF]$ قطر في الدائرة', hl: ['AF'] }, { text: '$∠AEF$ محيطية تقابل نصف الدائرة', hl: ['∠AEF'] }], result: '$∠AEF = 90°$', hl: ['∠AEF'] },
                    },
                    {
                      q: '$∠EFA$ :',
                      choices: ['$36°$', '$72°$', '$54°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المحيطية نصف المركزية المشتركة معها بالقوس $EA$',
                      explain: { kind: 'figure', figure: PENT_X, steps: [{ text: '$∠EFA$ محيطية و $∠EOA$ مركزية تقابلان القوس $EA$', hl: ['∠EFA', '∠EOA'] }, { text: '$∠EFA = 72° ÷ 2$' }], result: '$∠EFA = 36°$', hl: ['∠EFA'] },
                    },
                    {
                      q: '$∠EAF$ :',
                      choices: ['$54°$', '$36°$', '$64°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$∠EAF = 180° − (90° + 36°)$', '$∠EAF = 54°$'] },
                    },
                    {
                      q: 'قياس القوس $EDF$ :',
                      choices: ['$108°$ ضعف المحيطية $∠EAF$', '$54°$ يساوي المحيطية $∠EAF$', '$144°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'قياس القوس ضعف قياس الزاوية المحيطية التي تقابله.',
                      explain: { kind: 'figure', figure: PENT_X, steps: [{ text: '$∠EAF$ محيطية تقابل القوس $EDF$', hl: ['∠EAF'] }, { text: 'القوس $EDF = 2 × 54°$' }], result: 'القوس $EDF = 108°$' },
                    },
                  ],
                },
                {
                  q: 'احسب قياس الزاوية $∠FOD$',
                  steps: [
                    {
                      q: '$∠FOD =$',
                      choices: ['$36°$', '$108°$', '$72°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$∠AOF = 180°$ لأن $[AF]$ قطر، ونطرح زاويتين مركزيتين $72°$',
                      explain: {
                        kind: 'figure',
                        figure: PENT,
                        steps: [
                          { text: '$[AF]$ قطر ← $∠AOF = 180°$', hl: ['AF'] },
                          { text: '$∠EOA = 72°$ و $∠DOE = 72°$', hl: ['∠EOA', '∠DOE'] },
                          { text: '$∠FOD = 180° − (72° + 72°)$' },
                        ],
                        result: '$∠FOD = 36°$',
                        hl: ['∠FOD'],
                      },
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
          lessons: ['alg-6-1'],
          items: [
            {
              kind: 'tree',
              page: 99,
              exam: { year: 2019, q: 'التمرين الرابع – القنيطرة' },
              q: 'يحوي كيس $10$ كرات متماثلة رُقّمت بالأرقام الآتية: $1, 2, 2, 3, 3, 3, 4, 4, 4, 4$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها.\nارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$1$', p: '$1/10$' },
                { label: '$2$', p: '$2/10$' },
                { label: '$3$', p: '$3/10$' },
                { label: '$4$', p: '$4/10$' },
              ],
              tiles: ['$1/10$', '$2/10$', '$3/10$', '$4/10$', '$1/4$', '$5/10$'],
              mark: 20,
              why: 'احتمال كل رقم = عدد الكرات التي تحمله ÷ $10$ ، ومجموع الفروع $1$',
              explain: { kind: 'lines', lines: ['الرقم $1$ على كرة واحدة ← $1/10$', 'الرقم $2$ على كرتين ← $2/10$', 'الرقم $3$ على ثلاث كرات ← $3/10$', 'الرقم $4$ على أربع كرات ← $4/10$', '$1/10 + 2/10 + 3/10 + 4/10 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 99,
              exam: { year: 2019, q: 'التمرين الرابع – القنيطرة' },
              q: 'يحوي كيس $10$ كرات متماثلة رُقّمت بالأرقام الآتية: $1, 2, 2, 3, 3, 3, 4, 4, 4, 4$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. المطلوب:',
              parts: [
                {
                  q: 'إذا كان $A$ حدث سحب كرة تحمل رقماً فردياً، احسب $p(A)$',
                  steps: [
                    {
                      q: 'الحدث $A$ :',
                      choices: ['ظهور $1$ أو $3$', 'ظهور $2$ أو $4$', 'ظهور $3$ فقط'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الأرقام الفردية بين $1$ و $4$ هي $1$ و $3$',
                      explain: { kind: 'lines', lines: ['الأرقام: $1, 2, 3, 4$', 'الفردية: $1, 3$'] },
                    },
                    {
                      q: '$p(A) =$',
                      choices: ['$4/10$', '$2/4$', '$3/10$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نجمع احتمالي الفرعين $1$ و $3$',
                      explain: { kind: 'lines', lines: ['$p(A) = p(1) + p(3)$', '$= 1/10 + 3/10$', '$= 4/10$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كان $B$ حدث سحب كرة تحمل رقماً أكبر تماماً من $2$ ، احسب $p(B)$',
                  steps: [
                    {
                      q: 'الحدث $B$ :',
                      choices: ['ظهور $3$ أو $4$', 'ظهور $2$ أو $3$ أو $4$', 'ظهور $4$ فقط'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '«أكبر تماماً» لا تشمل $2$ نفسه.',
                      explain: { kind: 'lines', lines: ['الأرقام الأكبر تماماً من $2$ : $3, 4$'] },
                    },
                    {
                      q: '$p(B) =$',
                      choices: ['$7/10$', '$9/10$', '$4/10$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نجمع احتمالي الفرعين $3$ و $4$',
                      explain: { kind: 'lines', lines: ['$p(B) = p(3) + p(4)$', '$= 3/10 + 4/10$', '$= 7/10$'] },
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
          lessons: ['alg-1-4', 'geo-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 19,
              exam: { year: 2019, q: 'التمرين الخامس – القنيطرة' },
              q: '$ABCD$ مستطيل فيه $AB = √32 − √18$ ، $BC = 2/√2$ ، المطلوب:',
              parts: [
                {
                  q: 'اكتب كلاً من $AB$ و $BC$ بالشكل $a√2$ ، واستنتج أن الشكل $ABCD$ مربع.',
                  steps: [
                    {
                      q: '$√32 =$',
                      choices: ['$4√2$', '$2√4$', '$16√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$32 = 16 × 2$ و $16$ مربع كامل.',
                      explain: { kind: 'sqrt', c: 32 },
                    },
                    {
                      q: '$√18 =$',
                      choices: ['$3√2$', '$2√3$', '$9√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$18 = 9 × 2$ و $9$ مربع كامل.',
                      explain: { kind: 'sqrt', c: 18 },
                    },
                    {
                      q: '$AB =$',
                      choices: ['$√2$', '$√14$', '$7√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نطرح المعاملين لأن الجذرين متشابهان.',
                      explain: { kind: 'lines', lines: ['$AB = 4√2 − 3√2$', '$= (4 − 3)√2$', '$= √2$'] },
                    },
                    {
                      q: '$BC = 2/√2 =$',
                      choices: ['$√2$', '$2√2$', '$1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب البسط والمقام في $√2$ لنتخلّص من الجذر في المقام.',
                      explain: { kind: 'lines', lines: ['$BC = (2 × √2)/(√2 × √2)$', '$= 2√2/2$', '$= √2$'] },
                    },
                    {
                      q: 'الشكل $ABCD$ مربع لأنه:',
                      choices: ['مستطيل فيه ضلعان متجاوران متساويان $AB = BC$', 'مستطيل قطراه متساويان', 'رباعي فيه أربع زوايا قائمة'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'كل مستطيل قطراه متساويان وزواياه قائمة، أما تساوي ضلعين متجاورين فيجعله مربعاً.',
                      explain: { kind: 'lines', lines: ['$AB = √2$ و $BC = √2$', '$AB = BC$ ضلعان متجاوران', 'المستطيل $ABCD$ مربع'] },
                    },
                  ],
                },
                {
                  q: 'احسب محيط ومساحة المربع $ABCD$',
                  steps: [
                    {
                      q: 'المحيط $P =$',
                      choices: ['$4√2$', '$2√2$', '$8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'محيط المربع = $4 ×$ طول الضلع.',
                      explain: { kind: 'lines', lines: ['$P = 4 × √2$', '$P = 4√2$'] },
                    },
                    {
                      q: 'المساحة $S =$',
                      choices: ['$2$', '$√2$', '$4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مساحة المربع = مربع طول الضلع، و $(√2)² = 2$',
                      explain: { kind: 'lines', lines: ['$S = (√2)²$', '$S = 2$'] },
                    },
                  ],
                },
                {
                  q: 'احسب نصف قطر الدائرة المارّة برؤوسه.',
                  steps: [
                    {
                      q: 'القطر $BD$ (حسب فيثاغورث في المثلث $ABD$):',
                      choices: ['$BD = 2$', '$BD = √2$', '$BD = 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المثلث $ABD$ قائم في $A$',
                      explain: { kind: 'lines', lines: ['$BD² = AB² + AD²$', '$BD² = 2 + 2 = 4$', '$BD = 2$'] },
                    },
                    {
                      q: 'نصف القطر $R =$',
                      choices: ['$1$', '$2$', '$√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مركز الدائرة المارّة برؤوس المربع منتصف قطره، فنصف قطرها نصف القطر.',
                      explain: { kind: 'lines', lines: ['$R = BD ÷ 2$', '$R = 2 ÷ 2 = 1$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // ───────────────────────────── ثالثاً — المسألتان
    {
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكل مسألة)',
      questions: [
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-5-1', 'alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 81,
              exam: { year: 2019, q: 'المسألة الأولى – القنيطرة' },
              q: 'ليكن $f$ التابع المعرّف بالعلاقة: $f(x) = −1/2 x + 3/2$ ، والمطلوب:',
              parts: [
                {
                  q: 'جد $f(1)$ ، ثم حلّ المعادلة $f(x) = 0$',
                  steps: [
                    {
                      q: '$f(1) =$',
                      choices: ['$1$', '$2$', '$−1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 1$',
                      explain: { kind: 'lines', lines: ['$f(1) = −1/2 + 3/2$', '$= 2/2$', '$= 1$'] },
                    },
                    {
                      q: 'حل $f(x) = 0$ :',
                      choices: ['$x = 3$', '$x = −3$', '$x = 3/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'ننقل $3/2$ ثم نقسم على $−1/2$',
                      explain: { kind: 'lines', lines: ['$−1/2 x + 3/2 = 0$', '$−1/2 x = −3/2$', '$x = 3$'] },
                    },
                  ],
                },
                {
                  q: 'ليكن $(d)$ ، $(Δ)$ مستقيمان معادلتاهما على التوالي: $d: y = 2x + 4$ ، $Δ: y − x = 1$ ، والمطلوب:\na- حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'من $Δ$ : $y = x + 1$ ، نعوّض في $d$ :',
                      choices: ['$x + 1 = 2x + 4$', '$x − 1 = 2x + 4$', '$x + 1 = 2x − 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'طريقة التعويض: نعبّر عن $y$ من المعادلة الأبسط.',
                      explain: { kind: 'lines', lines: ['$y − x = 1$ ← $y = x + 1$', 'نعوّض في $y = 2x + 4$', '$x + 1 = 2x + 4$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$−3$', '$3$', '$−5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نجمع الحدود التي فيها $x$ في طرف.',
                      explain: { kind: 'lines', lines: ['$x + 1 = 2x + 4$', '$x − 2x = 4 − 1$', '$−x = 3$', '$x = −3$'] },
                    },
                    {
                      q: 'الحل المشترك:',
                      choices: ['$(−3, −2)$', '$(−3, 2)$', '$(−2, −3)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نعوّض $x = −3$ في $y = x + 1$',
                      explain: { kind: 'lines', lines: ['$y = −3 + 1 = −2$', 'الحل المشترك $(−3, −2)$'] },
                    },
                  ],
                },
                {
                  q: 'b- تحقّق أن $A(0, 4)$ ، $B(−2, 0)$ تنتميان للمستقيم $(d)$',
                  steps: [
                    {
                      q: 'نعوّض $A(0, 4)$ في $y = 2x + 4$ :',
                      choices: ['$4 = 2 × 0 + 4$ محقّقة، فـ $A ∈ (d)$', '$0 = 2 × 4 + 4$ غير محقّقة، فـ $A ∉ (d)$', '$4 = 2 × 4 + 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'النقطة تنتمي إلى المستقيم إذا حقّقت إحداثياتها معادلته: $x$ الفاصلة و $y$ الترتيب.',
                      explain: { kind: 'lines', lines: ['$x = 0$ ، $y = 4$', '$2 × 0 + 4 = 4$', '$4 = 4$ ← $A ∈ (d)$'] },
                    },
                    {
                      q: 'نعوّض $B(−2, 0)$ في $y = 2x + 4$ :',
                      choices: ['$0 = 2 × (−2) + 4$ محقّقة، فـ $B ∈ (d)$', '$0 = 2 × 2 + 4$ غير محقّقة، فـ $B ∉ (d)$', '$−2 = 2 × 0 + 4$ غير محقّقة'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نعوّض الفاصلة $−2$ مكان $x$ والترتيب $0$ مكان $y$',
                      explain: { kind: 'lines', lines: ['$x = −2$ ، $y = 0$', '$2 × (−2) + 4 = −4 + 4 = 0$', '$0 = 0$ ← $B ∈ (d)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              exam: { year: 2019, q: 'المسألة الأولى – القنيطرة' },
              q: 'c- في معلم متجانس ارسم كلاً من المستقيمين $d: y = 2x + 4$ و $Δ: y − x = 1$ ، ثم اكتب إحداثيات نقطة تقاطعهما.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = 2x + 4$',
                  line: { eq: '$y = 2x + 4$', m: 2, c: 4 },
                  mark: 10,
                  tag: 'method',
                  why: 'يكفي نقطتان منه: $A(0, 4)$ و $B(−2, 0)$',
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = x + 1$',
                  line: { eq: '$y = x + 1$', m: 1, c: 1, color: '#b8361d' },
                  mark: 10,
                  tag: 'method',
                  why: 'نقطتان منه: $(0, 1)$ و $(−1, 0)$',
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة تقاطع المستقيمين.',
                  x: -3,
                  y: -2,
                  mark: 5,
                  tag: 'result',
                  why: 'نقطة التقاطع هي الحل المشترك $(−3, −2)$ الذي وجدناه جبرياً.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$y = 2x + 4$', m: 2, c: 4 }, { eq: '$y = x + 1$', m: 1, c: 1 }] },
                    steps: ['نرسم المستقيمين', 'نقرأ نقطة تقاطعهما'],
                    meet: [-3, -2],
                    result: 'نقطة التقاطع $(−3, −2)$',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 8,
              graph: { lines: [{ eq: '$y = 2x + 4$', m: 2, c: 4 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0, y: 4, label: 'A' }, { x: -2, y: 0, label: 'B' }] },
              exam: { year: 2019, q: 'المسألة الأولى – القنيطرة' },
              q: 'في الشكل السابق: $A(0, 4)$ و $B(−2, 0)$',
              parts: [
                {
                  q: 'e- من المثلث $OAB$ احسب $tan OÂB$',
                  steps: [
                    {
                      q: 'المثلث $OAB$ قائم في $O$ ، إذن $tan OÂB =$',
                      choices: ['$OB/OA$', '$OA/OB$', '$OB/AB$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'الظل = المقابل ÷ المجاور، والضلع المقابل لـ $Â$ هو $[OB]$',
                      explain: { kind: 'lines', lines: ['المحوران متعامدان ← $OAB$ قائم في $O$', 'المقابل لـ $Â$ : $OB$ ، المجاور: $OA$', '$tan OÂB = OB/OA$'] },
                    },
                    {
                      q: '$tan OÂB =$',
                      choices: ['$1/2$', '$2$', '$2/√20$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$OB = 2$ و $OA = 4$',
                      explain: { kind: 'lines', lines: ['$OB = 2$ ، $OA = 4$', '$tan OÂB = 2/4$', '$= 1/2$'] },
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
          lessons: ['geo-3-1', 'geo-3-2', 'geo-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 43,
              figure: TWO,
              exam: { year: 2019, q: 'المسألة الثانية – القنيطرة' },
              q: 'في الشكل المجاور: $C(O, r)$ ، $C′(O′, r)$ دائرتان طبوقتان ومتقاطعتان، النقطة $I$ منتصف $[O′O]$ و $DEB$ مثلث قائم في $E$ ، والمطلوب:',
              parts: [
                {
                  q: 'أثبت أن $AB$ مماس للدائرة $C$',
                  steps: [
                    {
                      q: 'المثلث $OAB$ قائم في $A$ لأن:',
                      choices: ['$[OB]$ قطر في الدائرة $C′$ المارّة برؤوسه', '$OA = AB$', '$[OB]$ قطر في الدائرة $C$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'المثلث المرسوم في دائرة وأحد أضلاعه قطر فيها قائم، والزاوية القائمة تقابل القطر.',
                      explain: {
                        kind: 'figure',
                        figure: TWO_X,
                        steps: [
                          { text: '$O$ و $B$ على الدائرة $C′$ و $O′$ منتصف $[OB]$ ← $[OB]$ قطر فيها', hl: ['○O\''] },
                          { text: '$A$ على $C′$ ، فالمحيطية $∠OAB$ تقابل القطر', hl: ['∠OAB'] },
                        ],
                        result: '$∠OAB = 90°$',
                        hl: ['∠OAB'],
                      },
                    },
                    {
                      q: 'إذن $AB$ مماس للدائرة $C$ لأن:',
                      choices: ['$(AB) ⊥ (OA)$ و $[OA]$ نصف قطر في $C$ عند $A$', '$AB = OA$', '$A$ نقطة مشتركة بين الدائرتين'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المستقيم العمودي على نصف القطر في نهايته الواقعة على الدائرة مماس لها.',
                      explain: { kind: 'lines', lines: ['$(AB) ⊥ (OA)$', '$A ∈ C$ و $[OA]$ نصف قطر فيها', '$(AB)$ مماس للدائرة $C$ في $A$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن المثلث $AOO′$ متساوي الأضلاع.',
                  steps: [
                    {
                      q: 'التعليل:',
                      choices: ['$OA = O′A = OO′ = r$', '$OA = O′A$ فقط', '$∠OAO′ = 90°$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: '$A$ على الدائرتين، وكل مركز يقع على الدائرة الأخرى.',
                      explain: {
                        kind: 'figure',
                        figure: TWO,
                        steps: [
                          { text: '$A ∈ C$ ← $OA = r$', hl: ['AO'] },
                          { text: '$A ∈ C′$ ← $O′A = r$', hl: ["AO'"] },
                          { text: '$O ∈ C′$ ← $OO′ = r$', hl: ['OI', "IO'"] },
                        ],
                        result: '$OA = O′A = OO′$ ← $AOO′$ متساوي الأضلاع',
                      },
                    },
                  ],
                },
                {
                  q: 'أثبت أن الرباعي $EDIA$ رباعي دائري، وعيّن مركز الدائرة المارّة برؤوسه.',
                  steps: [
                    {
                      q: '$∠AIO = 90°$ لأن:',
                      choices: ['$[AI]$ متوسط في المثلث المتساوي الأضلاع $AOO′$ فهو ارتفاع', '$I$ منتصف $[OO′]$ فقط', '$[AI]$ نصف قطر'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'في المثلث المتساوي الأضلاع المتوسط هو الارتفاع نفسه.',
                      explain: { kind: 'figure', figure: TWO_X, steps: [{ text: '$I$ منتصف $[OO′]$ ← $[AI]$ متوسط', hl: ['AI'] }, { text: 'المثلث $AOO′$ متساوي الأضلاع ← المتوسط ارتفاع' }], result: '$∠AIO = 90°$', hl: ['∠AIO'] },
                    },
                    {
                      q: '$EDIA$ رباعي دائري لأن:',
                      choices: ['$∠E + ∠I = 90° + 90° = 180°$ زاويتان متقابلتان متكاملتان', '$∠E = ∠I$ زاويتان متجاورتان', '$ED = IA$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الرباعي الذي فيه زاويتان متقابلتان متكاملتان رباعي دائري.',
                      explain: { kind: 'figure', figure: TWO_X, steps: [{ text: '$∠DEA = 90°$ (المثلث $DEB$ قائم في $E$)', hl: ['∠DEA'] }, { text: '$∠AID = 90°$', hl: ['∠AIO'] }, { text: '$90° + 90° = 180°$' }], result: '$EDIA$ رباعي دائري' },
                    },
                    {
                      q: 'مركز الدائرة المارّة برؤوسه:',
                      choices: ['منتصف $[AD]$', 'منتصف $[EI]$', 'النقطة $O$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المثلثان $AED$ و $AID$ قائمان ووترهما المشترك $[AD]$ ، فهو قطر الدائرة.',
                      explain: { kind: 'lines', lines: ['$∠AED = 90°$ ← $E$ على الدائرة التي قطرها $[AD]$', '$∠AID = 90°$ ← $I$ على الدائرة نفسها', 'المركز منتصف $[AD]$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $DE ∥ OA$ ثم اكتب النسب الثلاث للمثلثين $ABO$ ، $EBD$ واستنتج أن $BA = 2/3 EB$',
                  steps: [
                    {
                      q: '$(DE) ∥ (OA)$ لأن:',
                      choices: ['$(OA) ⊥ (EB)$ و $(DE) ⊥ (EB)$', '$DE = OA$', '$(OA) ⊥ (DB)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                      explain: { kind: 'lines', lines: ['$(OA) ⊥ (AB)$ من الطلب 1 ، أي $(OA) ⊥ (EB)$', '$(DE) ⊥ (EB)$ لأن $DEB$ قائم في $E$', '$(DE) ∥ (OA)$'] },
                    },
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$BO/BD = BA/BE = OA/DE$', '$BO/OD = BA/AE = OA/DE$', '$BD/BO = BA/BE = OA/DE$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مبرهنة النسب الثلاث في المثلث $EBD$ و $(OA) ∥ (DE)$',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: '$O ∈ [BD]$ و $A ∈ [BE]$ و $(OA) ∥ (DE)$', hl: ['AO', 'DE'] }], result: '$BO/BD = BA/BE = OA/DE$' },
                    },
                    {
                      q: 'نعوّض $BO = 2r$ و $BD = 3r$ :',
                      choices: ['$BA/BE = 2/3$ ← $BA = 2/3 EB$', '$BA/BE = 1/2$', '$BA/BE = 3/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$BO = OO′ + O′B = 2r$ و $BD = DO + OB = 3r$',
                      explain: { kind: 'lines', lines: ['$BO = r + r = 2r$', '$BD = r + 2r = 3r$', '$BA/BE = 2r/3r = 2/3$', '$BA = 2/3 EB$'] },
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
