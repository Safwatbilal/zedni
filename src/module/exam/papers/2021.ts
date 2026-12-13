import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2021 كاملة متل ما انطرحت (أسئلة_دورات_تاسع_حديث_18_حتى_21 ص 24 – 25).
// الترويسة: السؤالان الأولان 60 لكل سؤال، أربعة تمارين من خمسة × 70، مسألتان × 100 = 600.
// ما في سلّم رسمي لهالدورة: درجات الخطوات تقديرية. البنود الموجودة بالدروس (exam: 2021) منسوخة منها،
// والجديد هون: التمرين الثاني كله، التمرين الخامس — 1، المسألة الأولى — 2 كتمرين، المسألة الثانية (الطلبات 1، 2، 4)، صح/غلط مساحة الدائرة.

type Pt = Figure['points'][number]
const h = (id: string, x: number, y: number): Pt => ({ id, x, y, hide: true })
const SEC = '#f3b6a6'

// ── س2: مقطع متوازي المستطيلات يوازي الوجه ABCD (geo-4-3 ص 71)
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

// ── س2: مقطع يحوي [CD] ويوازي الحرف [AB] (geo-4-3 ص 70)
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

// ── س2: هرم SABCD ومقطع IJKL يوازي قاعدته (geo-4-3 ص 72)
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

// ── س2 — 4: دائرة نصف قطرها 3
const DISC: Figure = {
  points: [{ id: 'O', x: 0, y: 0, at: 'sw' }, { id: 'R', x: 3, y: 0, at: 'e' }],
  segments: [{ from: 'O', to: 'R', label: '3 cm' }],
  circles: [{ center: 'O', r: 3 }],
  fills: [],
}

// ── التمرين الثالث: شبه منحرف قطراه متعامدان في O (geo-2-3)
const TRAP: Figure = {
  points: [
    { id: 'A', x: -1.8, y: -2.4, at: 'sw' },
    { id: 'B', x: 3.2, y: -2.4, at: 'se' },
    { id: 'C', x: 3.6, y: 4.8, at: 'ne' },
    { id: 'D', x: -6.4, y: 4.8, at: 'nw' },
    { id: 'O', x: 0, y: 0, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'O', to: 'A', label: '3' },
    { from: 'O', to: 'B', label: '4' },
    { from: 'O', to: 'D', label: '8' },
    { from: 'O', to: 'C' },
  ],
  angles: [{ at: 'O', from: 'A', to: 'B', right: true }],
}

// ── التمرين الرابع: الدولاب (8 أقسام: 1 ، 1 ، 2 ، 3 ، 3 ، 4 ، 4 ، 4) والمؤشر فوق
const WHEEL: Figure = {
  points: [
    { id: 'W', x: 0, y: 0, hide: true },
    h('w0', 2.77, 1.15), h('w1', 1.15, 2.77), h('w2', -1.15, 2.77), h('w3', -2.77, 1.15),
    h('w4', -2.77, -1.15), h('w5', -1.15, -2.77), h('w6', 1.15, -2.77), h('w7', 2.77, -1.15),
  ],
  segments: [
    { from: 'w0', to: 'w4' }, { from: 'w1', to: 'w5' }, { from: 'w2', to: 'w6' }, { from: 'w3', to: 'w7' },
  ],
  circles: [{ center: 'W', r: 3 }],
  texts: [
    { x: 0, y: 2, text: '1' }, { x: 1.41, y: 1.41, text: '1' }, { x: 2, y: 0, text: '2' }, { x: 1.41, y: -1.41, text: '3' },
    { x: 0, y: -2, text: '3' }, { x: -1.41, y: -1.41, text: '4' }, { x: -2, y: 0, text: '4' }, { x: -1.41, y: 1.41, text: '4' },
    { x: 0, y: 3.6, text: '↓' },
  ],
}

// ── التمرين الخامس: (DA) و (CB) يتقاطعان في O ، القائمتان في C وفي A (geo-1-2)
const E21: Figure = {
  points: [
    { id: 'D', x: -13, y: 0, at: 'w' },
    { id: 'O', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 2.5, y: 0, at: 'se' },
    { id: 'C', x: -1.92, y: -4.62, at: 's' },
    { id: 'B', x: 2.5, y: 6, at: 'n' },
  ],
  segments: [
    { from: 'D', to: 'O', label: '13' },
    { from: 'O', to: 'A' },
    { from: 'C', to: 'O', label: '5' },
    { from: 'O', to: 'B' },
    { from: 'D', to: 'C', label: '12' },
    { from: 'A', to: 'B', label: '6' },
  ],
  angles: [
    { at: 'C', from: 'D', to: 'O', right: true },
    { at: 'A', from: 'O', to: 'B', right: true },
    { at: 'O', from: 'C', to: 'D' },
    { at: 'O', from: 'B', to: 'A' },
  ],
}

// نفس الشكل مع القطعة [BD] وزاويتي الرباعي الدائري (للشرح)
const E21C: Figure = {
  points: E21.points,
  segments: [...(E21.segments ?? []), { from: 'B', to: 'D', dashed: true }],
  angles: [
    { at: 'A', from: 'B', to: 'D', right: true },
    { at: 'C', from: 'D', to: 'B', right: true },
  ],
}

/** شرح على الشكل: كل إطار [نص، عناصر مضوّاة] */
const ex = (figure: Figure, steps: [string, string[]?][], result?: string) => ({
  kind: 'figure' as const,
  figure,
  steps: steps.map(([text, hl]) => (hl ? { text, hl } : { text })),
  ...(result ? { result } : {}),
})

// ── المسألة الثانية: C₁ (I ، x = 15) و C₂ (K ، 5) متماستان في N ، المماس المشترك (AD) يمس C₂ في B و C₁ في D
const P2: Figure = {
  points: [
    { id: 'I', x: 0, y: 0, at: 'w' },
    { id: 'N', x: 15, y: 0, at: 'sw' },
    { id: 'K', x: 20, y: 0, at: 's' },
    { id: 'M', x: 25, y: 0, at: 'se' },
    { id: 'A', x: 30, y: 0, at: 'e' },
    { id: 'B', x: 22.5, y: 4.33, at: 'n' },
    { id: 'D', x: 7.5, y: 12.99, at: 'n' },
  ],
  segments: [
    { from: 'I', to: 'N', label: 'x' },
    { from: 'N', to: 'K' },
    { from: 'K', to: 'M' },
    { from: 'M', to: 'A' },
    { from: 'I', to: 'D', label: 'x' },
    { from: 'D', to: 'B' },
    { from: 'B', to: 'A' },
    { from: 'K', to: 'B' },
    { from: 'D', to: 'N', dashed: true },
  ],
  circles: [{ center: 'I', r: 15 }, { center: 'K', r: 5 }],
  angles: [{ at: 'K', from: 'A', to: 'B', label: '60°' }],
  texts: [{ x: -11, y: -12.5, text: 'C₁' }, { x: 20, y: -6.5, text: 'C₂' }],
}

// نفس الشكل مع الزوايا اللي منحسبها (للشرح)
const P2X: Figure = {
  ...P2,
  segments: [...(P2.segments ?? []), { from: 'A', to: 'K' }, { from: 'A', to: 'N' }, { from: 'A', to: 'D' }],
  angles: [
    { at: 'K', from: 'A', to: 'B', label: '60°' },
    { at: 'B', from: 'A', to: 'K', right: true },
    { at: 'D', from: 'A', to: 'I', right: true },
    { at: 'I', from: 'D', to: 'A' },
    { at: 'D', from: 'A', to: 'N' },
    { at: 'A', from: 'B', to: 'K' },
  ],
}

// ── المسألة الثانية — 3: المثلث KBA قائم في B ، AK = 10 ، AKB = 60° (geo-1-4)
const KBA: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'K', x: 0, y: 5, at: 'nw' },
    { id: 'A', x: 8.66, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'B', to: 'K' },
    { from: 'B', to: 'A' },
    { from: 'A', to: 'K', label: '10' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'K', right: true },
    { at: 'K', from: 'B', to: 'A', label: '60°' },
    { at: 'A', from: 'K', to: 'B' },
  ],
}

const D1 = { m: -1 / 3, c: -4 / 3 }
const D2 = { m: 1, c: -4 }

export const paper_2021: Paper = {
  id: '2021',
  year: 2021,
  label: 'دورة 2021',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة (60 لكلّ من السؤالين الأوّلين، 70 لكلّ تمرين، 100 لكلّ مسألة)، أمّا درجات الخطوات فتقديرية على نمط السلّم لعدم توفّر سلّم رسمي لهذه الدورة.',
  parts: [
    {
      title: 'أولاً — أجب عن السؤالين الآتيين (60 درجة لكلّ سؤال) — السؤال الأول: اختر الإجابة الصحيحة وانقلها إلى ورقة إجابتك في كلّ بند ممّا يأتي',
      questions: [
        {
          title: 'السؤال 1',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 12,
              q: 'القاسم المشترك الأكبر للعددين $70$ و $84$ يساوي:',
              options: ['$2$', '$5$', '$14$'],
              answer: 2,
              mark: 15,
              why: 'بخوارزمية إقليدس: $84 = 1 × 70 + 14$ ثمّ $70 = 5 × 14 + 0$ ، فآخر باقٍ غير معدوم $14$.',
              explain: { kind: 'euclid', a: 84, b: 70 },
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 15,
          lessons: ['alg-1-3'],
          items: [
            {
              kind: 'mcq',
              page: 14,
              q: 'الكسر المختزل فيما يأتي هو:',
              options: ['$3/101$', '$6/111$', '$3/102$'],
              answer: 0,
              mark: 15,
              why: '$GCD(3, 101) = 1$ ، أمّا $6/111$ و $3/102$ فحدّا كلٍّ منهما يقبلان القسمة على $3$.',
              explain: { kind: 'divisors', a: 3, b: 101 },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 15,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'mcq',
              page: 54,
              q: 'العدد الذي يمثّل أحد حلول المتراجحة: $−2x ≥ 3x + 5$ هو',
              options: ['$−1$', '$+1$', '$−1/5$'],
              answer: 0,
              mark: 15,
              why: 'القسمة على $−5$ تعكس الاتجاه فتكون الحلول $x ≤ −1$ ، و $−1$ منها.',
              explain: { kind: 'numberLine', at: -1, op: '≤', lines: ['$−2x ≥ 3x + 5$', '$−2x − 3x ≥ 5$', '$−5x ≥ 5$', '$x ≤ −1$'] },
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 15,
          lessons: ['alg-1-1', 'alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 6,
              q: 'العدد $10³$',
              options: ['غير عادي', 'غير صحيح', 'صحيح'],
              answer: 2,
              mark: 15,
              why: '$10³ = 1000$ عدد صحيح.',
              explain: { kind: 'nature', t: '$10³$', n: 1000, d: 1 },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني: ضع في ورقة إجابتك كلمة «صح» أمام العبارة الصحيحة، وكلمة «غلط» أمام العبارة المغلوطة في كلٍّ ممّا يأتي',
      questions: [
        {
          title: 'السؤال 1',
          marks: 15,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 71,
              q: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد الأوجه هو مستطيل يطابق ذلك الوجه.',
              answer: true,
              mark: 15,
              why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أوجهه هو مستطيل يطابق ذلك الوجه.',
              explain: {
                kind: 'figure',
                figure: boxLearn,
                steps: [{ text: 'المستوي يوازي الوجه $ABCD$ ، والمقطع $EFGH$', hl: ['EF', 'EH'] }, { text: '$EF = AB$ و $EH = AD$', hl: ['AB', 'AD', 'EF', 'EH'] }],
                result: 'صح: المقطع مستطيل يطابق الوجه',
              },
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 15,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 71,
              q: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه هو مستطيل أحد بُعديه يساوي ذلك الحرف.',
              answer: true,
              mark: 15,
              why: 'هذا نصّ القاعدة في الكتاب.',
              explain: {
                kind: 'figure',
                figure: boxEdge,
                steps: [{ text: 'المستوي يوازي الحرف $[AB]$', hl: ['AB'] }, { text: 'فأحد بُعدي المقطع يوازي $[AB]$ ويساويه' }],
                result: 'صح',
              },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 15,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 72,
              q: 'مقطع الهرم بمستوٍ يوازي قاعدته هو تصغير للقاعدة.',
              answer: true,
              mark: 15,
              why: 'مقطع هرم بمستوٍ يوازي قاعدته هو تصغير للقاعدة.',
              explain: {
                kind: 'figure',
                figure: pyrLearn,
                steps: [{ text: 'أضلاع المقطع توازي مقابلاتها في القاعدة', hl: ['IJ', 'AB'] }, { text: 'والمقطع $IJKL$ مربع كالقاعدة $ABCD$' }],
                result: 'صح',
              },
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 15,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 64,
              q: 'مساحة دائرة نصف قطرها $3cm$ يساوي $6π cm²$ .',
              answer: false,
              mark: 15,
              why: 'المساحة $πr² = π × 3² = 9π cm²$ ، أمّا $6π$ فهو المحيط $2πr$.',
              explain: {
                kind: 'figure',
                figure: DISC,
                steps: [
                  { text: 'نصف القطر $r = 3 cm$', hl: ['OR'] },
                  { text: 'المساحة $S = πr² = π × 3²$', hl: ['○O'] },
                  { text: '$S = 9π cm²$ ، و $6π$ هو المحيط $2π × 3$' },
                ],
                result: 'غلط: المساحة $9π cm²$',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'ثانياً — حلّ أربعةً فقط من التمارين الخمسة الآتية (70 درجة لكلّ تمرين)',
      choose: 4,
      questions: [
        // ───────────── التمرين الأول
        {
          title: 'التمرين الأول',
          marks: 70,
          lessons: ['alg-2-2', 'alg-3-1', 'alg-5-1'],
          items: [
            {
              kind: 'exercise',
              page: 33,
              q: '1) لدينا المقدار: $E = (x − 2)(2x + 5) − 3(x − 2)$ . والمطلوب:',
              parts: [
                {
                  q: 'a) انشر ثمّ اختزل $E$',
                  steps: [
                    {
                      q: '$(x − 2)(2x + 5) =$',
                      choices: ['$2x² + x − 10$', '$2x² − 10$', '$2x² + 9x − 10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نضرب كلّ حدّ من القوس الأول بكلّ حدّ من الثاني.',
                      explain: { kind: 'lines', lines: ['$x × 2x + x × 5 − 2 × 2x − 2 × 5$', '$= 2x² + 5x − 4x − 10$', '$= 2x² + x − 10$'] },
                    },
                    {
                      q: '$−3(x − 2) =$',
                      choices: ['$−3x + 6$', '$−3x − 6$', '$−3x − 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$(−3) × (−2) = +6$',
                      explain: { kind: 'lines', lines: ['$−3 × x = −3x$', '$(−3) × (−2) = +6$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$2x² − 2x − 4$', '$2x² − 2x − 16$', '$2x² + 4x − 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نجمع الحدود المتشابهة: $x − 3x = −2x$ و $−10 + 6 = −4$',
                      explain: { kind: 'lines', lines: ['$E = 2x² + x − 10 − 3x + 6$', '$= 2x² − 2x − 4$'] },
                    },
                  ],
                },
                {
                  q: 'b) حلّل $E$ إلى جداء عوامل.',
                  steps: [
                    {
                      q: 'إخراج العامل المشترك:',
                      choices: ['$E = (x − 2)[(2x + 5) − 3]$', '$E = (x − 2)[(2x + 5) + 3]$', '$E = (x − 2)(2x + 5)(−3)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(x − 2)$ عامل مشترك بين الحدّين.',
                      explain: { kind: 'lines', lines: ['$E = (x − 2)(2x + 5) − 3(x − 2)$', '$= (x − 2)[(2x + 5) − 3]$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$(x − 2)(2x + 2)$', '$(x − 2)(2x + 8)$', '$(x − 2)(2x − 3)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(2x + 5) − 3 = 2x + 2$',
                      explain: { kind: 'lines', lines: ['$(2x + 5) − 3 = 2x + 2$', '$E = (x − 2)(2x + 2)$', 'تحقق بالنشر: $2x² + 2x − 4x − 4 = 2x² − 2x − 4$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 45,
              q: '2) ليكن $f$ التابع المعطى بالصيغة $f(x) = (1/√3)x − √3$ ، احسب $f(√3)$ ، ثمّ حلّ المعادلة $f(x) = 0$.',
              parts: [
                {
                  q: 'احسب $f(√3)$',
                  steps: [
                    {
                      q: '$f(√3) =$',
                      choices: ['$1 − √3$', '$0$', '$3 − √3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(1/√3) × √3 = 1$',
                      explain: { kind: 'lines', lines: ['$f(√3) = (1/√3) × √3 − √3$', '$= 1 − √3$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $f(x) = 0$',
                  steps: [
                    {
                      q: 'المعادلة البسيطة:',
                      choices: ['$(1/√3)x = √3$', '$(1/√3)x = −√3$', '$x = √3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'نضيف $√3$ إلى الطرفين.',
                      explain: { kind: 'lines', lines: ['$(1/√3)x − √3 = 0$', '$(1/√3)x = √3$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$3$', '$1$', '$√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب الطرفين بـ $√3$',
                      explain: { kind: 'lines', lines: ['$(1/√3)x = √3$', '$x = √3 × √3$', '$x = 3$', 'التحقق: $(1/√3) × 3 − √3 = √3 − √3 = 0$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        // ───────────── التمرين الثاني
        {
          title: 'التمرين الثاني',
          marks: 70,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 19,
              q: 'المستطيل $ABCD$ بعداه: $AB = √27 + 2√3$ و $AD = √12$ ، والمطلوب:',
              parts: [
                {
                  q: '1) اكتب كلاً من بُعدي المستطيل بالصيغة $a√3$ حيث $a$ عدد صحيح موجب.',
                  steps: [
                    {
                      q: '$√27 =$',
                      choices: ['$3√3$', '$9√3$', '$3√9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$27 = 9 × 3$ و $√9 = 3$',
                      explain: { kind: 'sqrt', c: 27 },
                    },
                    {
                      q: '$AB = 3√3 + 2√3 =$',
                      choices: ['$5√3$', '$5√6$', '$6√3$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نجمع معاملي الجذر المتشابه: $3 + 2 = 5$',
                      explain: { kind: 'lines', lines: ['$AB = √27 + 2√3$', '$= 3√3 + 2√3$', '$= (3 + 2)√3$', '$AB = 5√3$'] },
                    },
                    {
                      q: '$AD = √12 =$',
                      choices: ['$2√3$', '$4√3$', '$3√2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$12 = 4 × 3$ و $√4 = 2$',
                      explain: { kind: 'sqrt', c: 12 },
                    },
                  ],
                },
                {
                  q: '2) احسب محيط المستطيل ومساحته.',
                  steps: [
                    {
                      q: 'المحيط $P = 2(AB + AD) = 2(5√3 + 2√3) =$',
                      choices: ['$14√3$', '$7√3$', '$14√6$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$5√3 + 2√3 = 7√3$ ثمّ نضرب بـ $2$',
                      explain: { kind: 'lines', lines: ['$P = 2(AB + AD)$', '$AB + AD = 5√3 + 2√3 = 7√3$', '$P = 2 × 7√3$', '$P = 14√3$'] },
                    },
                    {
                      q: 'المساحة $S = AB × AD = 5√3 × 2√3 =$',
                      choices: ['$30$', '$10√3$', '$10$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$√3 × √3 = 3$ ، فـ $5 × 2 × 3 = 30$',
                      explain: { kind: 'lines', lines: ['$S = AB × AD$', '$= 5√3 × 2√3$', '$= (5 × 2) × (√3 × √3)$', '$= 10 × 3$', '$S = 30$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        // ───────────── التمرين الثالث
        {
          title: 'التمرين الثالث',
          marks: 70,
          lessons: ['geo-2-1', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              figure: TRAP,
              q: 'في الشكل جانباً $ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، $O$ نقطة تقاطع قطريه المتعامدين، فيه $OA = 3$ ، $OB = 4$ ، $OD = 8$ .\nوالمطلوب:',
              parts: [
                {
                  q: '1) احسب الطول $AB$ ، ثمّ اكتب النسب الثلاث المتساوية المتعلّقة بالمثلثين المتشابهين $AOB$ و $COD$ .',
                  steps: [
                    {
                      q: 'المثلث $AOB$ قائم في $O$ ، فحسب فيثاغورث:',
                      choices: ['$AB = 5$', '$AB = 7$', '$AB = √7$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'القطران متعامدان، فالمثلث $AOB$ قائم في $O$',
                      explain: { kind: 'lines', lines: ['$AB² = OA² + OB²$', '$AB² = 9 + 16 = 25$', '$AB = 5$'] },
                    },
                    {
                      q: 'النسب الثلاث المتساوية:',
                      choices: ['$OA/OC = OB/OD = AB/CD$', '$OA/OD = OB/OC = AB/CD$', '$OA/OB = OC/OD = AB/CD$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: '$(AC)$ و $(BD)$ متقاطعان في $O$ و $(AB) ∥ (DC)$',
                      explain: {
                        kind: 'figure',
                        figure: TRAP,
                        steps: [
                          { text: '$OA/OC$ على $(AC)$', hl: ['OA', 'OC'] },
                          { text: '$OB/OD$ على $(BD)$', hl: ['OB', 'OD'] },
                          { text: '$AB/CD$ : القاعدتان المتوازيتان', hl: ['AB', 'DC'] },
                        ],
                        result: '$OA/OC = OB/OD = AB/CD$',
                      },
                    },
                  ],
                },
                {
                  q: '2) احسب الطولين $OC$ و $CD$',
                  steps: [
                    {
                      q: 'نعوّض في $OA/OC = OB/OD$ :',
                      choices: ['$3/OC = 4/8$', '$3/OC = 8/4$', '$OC/3 = 4/8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'كلّ ضلع من $AOB$ فوق نظيره من $COD$',
                      explain: { kind: 'lines', lines: ['$OA = 3$ ، $OB = 4$ ، $OD = 8$', '$3/OC = 4/8$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$OC = 6$', '$OC = 1.5$', '$OC = 10.67$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الضرب التبادلي: $4 × OC = 3 × 8$',
                      explain: { kind: 'lines', lines: ['$4 × OC = 3 × 8$', '$OC = 24/4$', '$OC = 6$'] },
                    },
                    {
                      q: 'نعوّض في $OB/OD = AB/CD$ :',
                      choices: ['$4/8 = 5/CD$', '$4/8 = CD/5$', '$8/4 = 5/CD$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$AB = 5$ من الطلب الأول.',
                      explain: { kind: 'lines', lines: ['$OB = 4$ ، $OD = 8$ ، $AB = 5$', '$4/8 = 5/CD$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$CD = 10$', '$CD = 2.5$', '$CD = 9$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الضرب التبادلي: $4 × CD = 5 × 8$',
                      explain: { kind: 'lines', lines: ['$4 × CD = 5 × 8$', '$CD = 40/4$', '$CD = 10$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 33,
              q: 'في الشكل السابق: احسب النسبة: مساحة $AOB$ ÷ مساحة $COD$',
              parts: [
                {
                  q: 'احسب النسبة بين مساحتي المثلثين المتشابهين $AOB$ و $COD$',
                  steps: [
                    {
                      q: 'نسبة التشابه $k$ :',
                      choices: ['$k = 1/2$', '$k = 2$', '$k = 3/8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$k$ هي النسبة المشتركة $OB/OD$',
                      explain: { kind: 'lines', lines: ['$k = OB/OD = 4/8 = 1/2$'] },
                    },
                    {
                      q: 'النسبة بين المساحتين:',
                      choices: ['$1/2$', '$1/4$', '$1/8$'],
                      answer: 1,
                      mark: 15,
                      tag: 'result',
                      why: 'نسبة المساحتين = $k²$',
                      explain: { kind: 'lines', lines: ['$S(AOB)/S(COD) = k²$', '$= (1/2)² = 1/4$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        // ───────────── التمرين الرابع
        {
          title: 'التمرين الرابع',
          marks: 70,
          lessons: ['alg-6-1', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 99,
              figure: WHEEL,
              q: 'في الشكل المجاور دولاب دوّار مقسّم إلى ثمانية أقسام متساوية كُتب عليها الأرقام $4 , 4 , 4 , 3 , 3 , 2 , 1 , 1$ ندوّر الدولاب مرة واحدة ونقرأ الرقم الذي يستقرّ عنده المؤشّر.\n1) ارسم شجرة الإمكانات مزوّداً فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$1$', p: '$2/8$' },
                { label: '$2$', p: '$1/8$' },
                { label: '$3$', p: '$2/8$' },
                { label: '$4$', p: '$3/8$' },
              ],
              tiles: ['$1/8$', '$2/8$', '$3/8$', '$4/8$', '$5/8$'],
              mark: 30,
              why: 'احتمال الفرع = عدد الأقسام التي تحمل الرقم ÷ عدد الأقسام كلها $8$',
              explain: { kind: 'lines', lines: ['الرقم $1$ على قسمين ⇒ $2/8$', 'الرقم $2$ على قسم واحد ⇒ $1/8$', 'الرقم $3$ على قسمين ⇒ $2/8$', 'الرقم $4$ على ثلاثة أقسام ⇒ $3/8$', 'تحقق: $2/8 + 1/8 + 2/8 + 3/8 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 99,
              figure: WHEEL,
              q: 'في الشكل المجاور دولاب دوّار مقسّم إلى ثمانية أقسام متساوية كُتب عليها الأرقام $4 , 4 , 4 , 3 , 3 , 2 , 1 , 1$ ندوّر الدولاب مرة واحدة ونقرأ الرقم الذي يستقرّ عنده المؤشّر، نُعرّف الحدثين الآتيين:\nالحدث $A$ : «أن يستقرّ المؤشّر عند العدد $1$».\nالحدث $B$ : «أن يستقرّ المؤشّر عند عدد أكبر تماماً من $2$». والمطلوب:',
              parts: [
                {
                  q: '2) احسب احتمال الحدث $A$ ، واحسب احتمال الحدث $B$ .',
                  steps: [
                    {
                      q: 'احتمال الحدث $A$ :',
                      choices: ['$P(A) = 2/8$', '$P(A) = 1/8$', '$P(A) = 1/4 × 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$A$ يتحقق بالفرع $1$ وحده.',
                      explain: { kind: 'lines', lines: ['$A$ : ظهور العدد $1$', '$P(A) = P(1) = 2/8$', '$= 1/4$'] },
                    },
                    {
                      q: 'الحدث $B$ يتحقق عند:',
                      choices: ['$3$ أو $4$ ، فـ $P(B) = P(3) + P(4)$', '$2$ أو $3$ أو $4$ ، فـ $P(B) = P(2) + P(3) + P(4)$', '$3$ و $4$ ، فـ $P(B) = P(3) × P(4)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '«أكبر تماماً من $2$» لا يشمل $2$ ، ونجمع احتمالات الفروع.',
                      explain: { kind: 'lines', lines: ['الأعداد الأكبر تماماً من $2$ : $3$ ، $4$', '$P(B) = P(3) + P(4)$'] },
                    },
                    {
                      q: '$P(B) = 2/8 + 3/8 = $',
                      choices: ['$5/8$', '$6/8$', '$6/64$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المقام نفسه: نجمع البسطين.',
                      explain: { kind: 'lines', lines: ['$P(B) = 2/8 + 3/8$', '$P(B) = 5/8$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 109,
              q: '3) احسب مدى العيّنة $4 , 4 , 4 , 3 , 3 , 2 , 1 , 1$ .',
              parts: [
                {
                  q: 'احسب مدى العيّنة.',
                  steps: [
                    {
                      q: 'المدى = أكبر مفردة − أصغر مفردة:',
                      choices: ['$E = 4 − 1$', '$E = 4 − 2$', '$E = 8 − 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'أكبر مفردة $4$ وأصغرها $1$',
                      explain: { kind: 'lines', lines: ['$1, 1, 2, 3, 3, 4, 4, 4$', 'أكبر مفردة $4$', 'أصغر مفردة $1$', '$E = 4 − 1$'] },
                    },
                    {
                      q: 'المدى:',
                      choices: ['$E = 3$', '$E = 4$', '$E = 7$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$4 − 1 = 3$',
                      explain: { kind: 'lines', lines: ['$E = 4 − 1$', '$E = 3$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        // ───────────── التمرين الخامس
        {
          title: 'التمرين الخامس',
          marks: 70,
          lessons: ['geo-3-2', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 49,
              figure: E21,
              q: 'تأمّل الشكل المرسوم جانباً: $OAB$ مثلث قائم ، و $OC = 5$ و $DC = 12$ و $DO = 13$ و $AB = 6$ . المطلوب:',
              parts: [
                {
                  q: '1) أثبت أنّ $DOC$ مثلث قائم.',
                  steps: [
                    {
                      q: '$DO² = 169$ ، و $DC² + OC² =$',
                      choices: ['$144 + 25 = 169$', '$12 + 5 = 17$', '$144 − 25 = 119$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نقارن مربع أطول ضلع بمجموع مربعي الضلعين الآخرين.',
                      explain: { kind: 'lines', lines: ['أطول ضلع $DO = 13$ : $DO² = 169$', '$DC² + OC² = 12² + 5²$', '$= 144 + 25 = 169$', '$DO² = DC² + OC²$'] },
                    },
                    {
                      q: 'إذن المثلث $DOC$ :',
                      choices: ['قائم في $C$ (عكس مبرهنة فيثاغورث)', 'قائم في $O$', 'قائم في $D$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية القائمة تقابل الضلع الأطول $[DO]$ ، أي رأسها $C$',
                      explain: ex(E21, [['$DO² = DC² + OC²$', ['DO', 'DC', 'CO']], ['الضلع الأطول $[DO]$ يقابل الرأس $C$', ['DO', 'C']]], 'المثلث $DOC$ قائم في $C$'),
                    },
                  ],
                },
                {
                  q: '2) أثبت أنّ النقاط $B$ ، $A$ ، $C$ ، $D$ تنتمي إلى دائرة واحدة، عيّن مركزها.',
                  steps: [
                    {
                      q: 'الزاويتان المتساويتان:',
                      choices: ['$∠BAD = ∠BCD = 90°$', '$∠ABC = ∠ADC$', '$∠AOB = ∠COD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'القائمتان في $A$ وفي $C$ تقابلان القطعة نفسها $[BD]$',
                      explain: {
                        kind: 'figure',
                        figure: E21C,
                        steps: [
                          { text: '$OAB$ قائم في $A$ ، و $D$ على المستقيم $(AO)$ ، إذن $∠BAD = 90°$', hl: ['∠BAD'] },
                          { text: '$DOC$ قائم في $C$ ، و $B$ على المستقيم $(CO)$ ، إذن $∠BCD = 90°$', hl: ['∠BCD'] },
                        ],
                        result: '$∠BAD = ∠BCD = 90°$',
                      },
                    },
                    {
                      q: 'التعليل:',
                      choices: [
                        'زاويتان متساويتان تقعان في جهة واحدة بالنسبة للقطعة $BD$',
                        'زاويتان متقابلتان بالرأس',
                        'زاويتان متجاورتان متكاملتان',
                      ],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إذا تساوت $∠BAD$ و $∠BCD$ و $A$ و $C$ في جهة واحدة من $(BD)$ كانت النقاط الأربع على دائرة واحدة.',
                      explain: {
                        kind: 'figure',
                        figure: E21C,
                        steps: [
                          { text: '$A$ و $C$ في جهة واحدة من $(BD)$', hl: ['A', 'C', 'BD'] },
                          { text: 'و $∠BAD = ∠BCD$ ، فالنقاط الأربع على دائرة واحدة.', hl: ['∠BAD', '∠BCD'] },
                        ],
                        result: '$A$ ، $B$ ، $C$ ، $D$ على دائرة واحدة',
                      },
                    },
                    {
                      q: 'مركز الدائرة:',
                      choices: ['منتصف الوتر المشترك $[BD]$', 'النقطة $O$', 'منتصف $[AC]$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المثلثان $BAD$ و $BCD$ قائمان ووترهما المشترك $[BD]$ هو قطر الدائرة.',
                      explain: {
                        kind: 'figure',
                        figure: E21C,
                        steps: [
                          { text: '$∠BAD = 90°$ ، فـ $[BD]$ قطر', hl: ['∠BAD', 'BD'] },
                          { text: 'المركز منتصف $[BD]$', hl: ['BD'] },
                        ],
                        result: 'المركز منتصف $[BD]$',
                      },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 9,
              q: '3) في الشكل السابق: احسب $sin COD$ واستنتج الطول $OB$ .',
              parts: [
                {
                  q: 'احسب $sin COD$',
                  steps: [
                    {
                      q: 'في المثلث $DOC$ القائم في $C$ : $sin COD = $',
                      choices: ['$12/13$', '$5/13$', '$12/5$', '$13/12$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الجيب = المقابل ÷ الوتر: $sin COD = DC/DO$',
                      explain: ex(E21, [['الزاوية $COD$', ['∠COD']], ['المقابل لها: $DC = 12$', ['DC']], ['الوتر يقابل القائمة $C$ : $DO = 13$', ['DO', '∠C']]], '$sin COD = 12/13$'),
                    },
                  ],
                },
                {
                  q: 'استنتج الطول $OB$',
                  steps: [
                    {
                      q: 'الزاويتان $BOA$ و $COD$ متقابلتان بالرأس، وفي المثلث $OAB$ القائم في $A$ :',
                      choices: ['$sin BOA = AB/OB$', '$sin BOA = OA/OB$', '$sin BOA = AB/OA$', '$sin BOA = OB/AB$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'المقابل للزاوية $O$ في $OAB$ هو $AB$ والوتر $OB$',
                      explain: ex(E21, [['$BOA = COD$ (متقابلتان بالرأس)', ['∠BOA', '∠COD']], ['المقابل لـ $BOA$ : $AB$', ['AB']], ['الوتر يقابل القائمة $A$ : $OB$', ['OB', '∠A']]], '$sin BOA = AB/OB$'),
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$12/13 = 6/OB$', '$12/13 = OB/6$', '$5/13 = 6/OB$', '$12/13 = 6/OA$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'للزاويتين المتساويتين الجيب نفسه.',
                      explain: { kind: 'lines', lines: ['$sin BOA = sin COD = 12/13$', '$12/13 = 6/OB$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$OB = 6.5$', '$OB = 72/13$', '$OB = 13$', '$OB = 2.5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الضرب التبادلي: $12 × OB = 6 × 13$',
                      explain: { kind: 'lines', lines: ['$12/13 = 6/OB$', '$12 × OB = 6 × 13 = 78$', '$OB = 78 ÷ 12 = 6.5$'] },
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
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكلّ مسألة)',
      questions: [
        // ───────────── المسألة الأولى
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-4-1', 'alg-4-2', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 65,
              q: 'المستقيمان $(d₁)$ و $(d₂)$ معادلتاهما:\n$d₁: 3y = −x − 4$\n$d₂: y − x = −4$\nالمطلوب:',
              parts: [
                {
                  q: '1) حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'من $d₂$ نكتب $y$ بدلالة $x$ :',
                      choices: ['$y = −x − 4$', '$y = x + 4$', '$y = x − 4$'],
                      answer: 2,
                      mark: 10,
                      tag: 'method',
                      why: 'نضيف $x$ إلى الطرفين.',
                      explain: { kind: 'lines', lines: ['$y − x = −4$', '$y = x − 4$'] },
                    },
                    {
                      q: 'نعوّض في $d₁$ :',
                      choices: ['$3(x − 4) = −x − 4$', '$3x − 4 = −x − 4$', '$3(x − 4) = x − 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نضع $x − 4$ مكان $y$ ، والقوس ضروري.',
                      explain: { kind: 'lines', lines: ['$3y = −x − 4$', '$3(x − 4) = −x − 4$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$0$', '$2$', '$4$'],
                      answer: 1,
                      mark: 10,
                      tag: 'result',
                      why: '$4x = 8$',
                      explain: { kind: 'lines', lines: ['$3x − 12 = −x − 4$', '$3x + x = −4 + 12$', '$4x = 8$', '$x = 2$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$(2, −2)$', '$(−2, 2)$', '$(2, 2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$y = 2 − 4 = −2$',
                      explain: { kind: 'lines', lines: ['$y = 2 − 4 = −2$', 'تحقق $d₁$ : $3 × (−2) = −6 = −2 − 4$', 'الحل $(2, −2)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 69,
              q: '2) تحقّق أنّ النقطة $A(−1, −1)$ تقع على المستقيم $(d₁)$ .',
              parts: [
                {
                  q: 'نعوّض إحداثيي $A$ في معادلة $(d₁): 3y = −x − 4$',
                  steps: [
                    {
                      q: 'الطرف الأيسر $3y$ :',
                      choices: ['$3 × (−1) = −3$', '$3 × (−1) = 3$', '$3 + (−1) = 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$y = −1$',
                      explain: { kind: 'lines', lines: ['$y = −1$', '$3y = 3 × (−1) = −3$'] },
                    },
                    {
                      q: 'الطرف الأيمن $−x − 4$ :',
                      choices: ['$−(−1) − 4 = −3$', '$−1 − 4 = −5$', '$1 + 4 = 5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$x = −1$ و $−(−1) = +1$',
                      explain: { kind: 'lines', lines: ['$x = −1$', '$−x − 4 = −(−1) − 4$', '$= 1 − 4 = −3$'] },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$−3 = −3$ محققة، فـ $A$ تقع على $(d₁)$', '$−3 ≠ −5$ ، فـ $A$ لا تقع على $(d₁)$', 'لا يمكن التحقق قبل الرسم'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'إحداثيا $A$ يحققان معادلة $(d₁)$',
                      explain: {
                        kind: 'graph',
                        steps: ['نعوّض $x = −1$ و $y = −1$ في $3y = −x − 4$', '$3 × (−1) = −3$', '$−(−1) − 4 = 1 − 4 = −3$', '$−3 = −3$ محققة'],
                        graph: { lines: [{ eq: '$3y = −x − 4$', ...D1 }], points: [{ x: -1, y: -1, label: 'A' }] },
                        result: 'النقطة $A$ تقع على المستقيم $(d₁)$',
                      },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              q: '3) في معلم متجانس ارسم المستقيمين $(d₁)$ و $(d₂)$ ، واكتب إحداثيي $M$ نقطة تقاطعهما.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d₁): 3y = −x − 4$',
                  line: { eq: '$(d₁)$', ...D1 },
                  mark: 15,
                  why: 'نختار $x$ بحيث يكون $−x − 4$ مضاعفاً لـ $3$ : مثلاً $x = −4$ و $x = −1$',
                  explain: { kind: 'graph', steps: ['$3y = −x − 4$ ⇒ $y = −(1/3)x − 4/3$', '$x = −4$ ⇒ $3y = 0$ ⇒ $y = 0$', '$x = −1$ ⇒ $3y = −3$ ⇒ $y = −1$'], graph: { lines: [{ eq: '$(d₁): y = −(1/3)x − 4/3$', ...D1 }], points: [{ x: -4, y: 0 }, { x: -1, y: -1 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d₂): y − x = −4$',
                  line: { eq: '$(d₂)$', ...D2 },
                  mark: 15,
                  why: 'نكتب $y = x − 4$ ونعوّض قيمتين لـ $x$.',
                  explain: { kind: 'graph', steps: ['$y − x = −4$ ⇒ $y = x − 4$', '$x = 0$ ⇒ $y = −4$', '$x = 4$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$(d₂): y = x − 4$', ...D2 }], points: [{ x: 0, y: -4 }, { x: 4, y: 0 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة التقاطع $M$',
                  x: 2,
                  y: -2,
                  label: 'M',
                  mark: 5,
                  why: 'نقطة التقاطع هي حلّ الجملة من الطلب الأول: $(2, −2)$',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$(d₁): y = −(1/3)x − 4/3$', ...D1 }, { eq: '$(d₂): y = x − 4$', ...D2 }] },
                    meet: [2, -2],
                    result: '$M(2, −2)$ — ونتحقق: $3(−2) = −2 − 4$ و $−2 − 2 = −4$',
                  },
                },
              ],
            },
          ],
        },
        // ───────────── المسألة الثانية
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: P2,
              q: 'في الشكل المرسوم جانباً: $C₁$ دائرة مركزها $I$ و $C₂$ دائرة مركزها $K$ وهما متماستان خارجاً في النقطة $N$ ، ولدينا: الطول $AK = 10$ وقياس الزاوية $AKB = 60°$ ، والمستقيم $(AB)$ يمسّ كلاً من الدائرة $C₁$ في النقطة $D$ والدائرة $C₂$ في $B$ ، ونفرض أنّ $DI = x$ .\nوالمطلوب:',
              parts: [
                {
                  q: '1) احسب قياس كلٍّ من الزاويتين $ABK$ و $ADI$ ، وبيّن أنّ المستقيمين $(BK)$ و $(ID)$ متوازيان.',
                  steps: [
                    {
                      q: '$ABK =$',
                      choices: ['$90°$ لأنّ المماس $(AB)$ يعامد نصف القطر $[KB]$', '$60°$ لأنّها تساوي $AKB$', '$30°$ لأنّها متمّمة $AKB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مماس الدائرة يعامد نصف القطر في نقطة التماس.',
                      explain: ex(P2X, [['$(AB)$ يمسّ $C₂$ في $B$', ['AB', 'B']], ['$[KB]$ نصف قطر في $C₂$', ['BK']], ['المماس يعامد نصف القطر', ['∠ABK']]], '$ABK = 90°$'),
                    },
                    {
                      q: '$ADI =$',
                      choices: ['$90°$ لأنّ المماس $(AD)$ يعامد نصف القطر $[ID]$', '$60°$', '$45°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المستقيم نفسه يمسّ $C₁$ في $D$',
                      explain: ex(P2X, [['$(AB)$ يمسّ $C₁$ في $D$', ['AD', 'D']], ['$[ID]$ نصف قطر في $C₁$', ['ID']], ['المماس يعامد نصف القطر', ['∠ADI']]], '$ADI = 90°$'),
                    },
                    {
                      q: 'المستقيمان $(BK)$ و $(ID)$ متوازيان لأنّهما:',
                      choices: ['عموديان على مستقيم واحد $(AD)$', 'نصفا قطرين', 'متساويان في الطول'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                      explain: ex(P2X, [['$(BK) ⊥ (AD)$', ['BK', '∠ABK']], ['$(ID) ⊥ (AD)$', ['ID', '∠ADI']]], '$(BK) ∥ (ID)$'),
                    },
                  ],
                },
                {
                  q: '2) احسب قياس كلٍّ من الزاويتين $DIA$ و $ADN$ .',
                  steps: [
                    {
                      q: '$DIA =$',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(ID) ∥ (BK)$ والقاطع $(AI)$ ، فـ $DIA = BKA$ بالتناظر.',
                      explain: ex(P2X, [['$(ID) ∥ (BK)$ يقطعهما $(AI)$', ['ID', 'BK']], ['$DIA$ و $BKA$ متناظرتان', ['∠DIA', '∠AKB']]], '$DIA = 60°$'),
                    },
                    {
                      q: 'الزاوية $ADN$ مماسية تحصر القوس $DN$ ، والزاوية المركزية التي تحصر القوس نفسه $DIN = 60°$ ، إذن:',
                      choices: ['$ADN = 1/2 DIN$', '$ADN = DIN$', '$ADN = 2 DIN$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الزاوية المماسية تقاس بنصف قياس الزاوية المركزية المشتركة معها بالقوس.',
                      explain: ex(P2X, [['الزاوية المماسية $ADN$', ['∠ADN']], ['المركزية $DIN$ تحصر القوس $DN$ نفسه', ['∠DIA']]], '$ADN = 1/2 DIN$'),
                    },
                    {
                      q: '$ADN =$',
                      choices: ['$30°$', '$60°$', '$120°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$1/2 × 60° = 30°$',
                      explain: { kind: 'lines', lines: ['$ADN = 1/2 DIN$', '$= 1/2 × 60°$', '$ADN = 30°$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 14,
              q: 'في الشكل السابق:',
              parts: [
                {
                  q: '3) في المثلث القائم $KBA$ ، احسب الطول $BK$ .',
                  steps: [
                    {
                      q: 'قياس الزاوية $BAK$ :',
                      choices: ['$30°$', '$60°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$BAK = 180° − (ABK + AKB)$', '$= 180° − (90° + 60°)$', '$= 30°$'] },
                    },
                    {
                      q: '$BK =$',
                      choices: ['$5$', '$5√3$', '$20$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الضلع المقابل للزاوية $30°$ يساوي نصف الوتر.',
                      explain: {
                        kind: 'figure',
                        figure: KBA,
                        steps: [
                          { text: '$A = 180° − (90° + 60°) = 30°$', hl: ['∠A'] },
                          { text: 'الضلع المقابل للزاوية $A$ هو $BK$ ، والوتر $AK$', hl: ['BK', 'AK'] },
                          { text: '$BK = 1/2 AK = 1/2 × 10$' },
                        ],
                        result: '$BK = 5$',
                      },
                    },
                  ],
                },
                {
                  q: '4) احسب الطول $AN$ ، ثمّ احسب قيمة $x$ .',
                  steps: [
                    {
                      q: '$AN = AK + KN =$',
                      choices: ['$15$', '$20$', '$10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$KN = KB = 5$ نصفا قطر في $C₂$',
                      explain: ex(P2X, [['$KN = KB = 5$ (نصفا قطر في $C₂$)', ['BK', 'NK']], ['$AN = AK + KN = 10 + 5$', ['AN']]], '$AN = 15$'),
                    },
                    {
                      q: 'في المثلث $AND$ : $DAN = 30°$ و $ADN = 30°$ ، إذن:',
                      choices: ['متساوي الساقين، فـ $DN = AN = 15$', 'قائم في $N$ ، فـ $DN = 1/2 AN$', 'متساوي الأضلاع، فـ $AD = 15$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'زاويتا القاعدة متساويتان، فالضلعان المقابلان لهما متساويان.',
                      explain: ex(P2X, [['$DAN = 30°$', ['∠BAK']], ['$ADN = 30°$', ['∠ADN']], ['الضلعان المقابلان: $DN = AN$', ['DN', 'AN']]], '$DN = 15$'),
                    },
                    {
                      q: 'المثلث $DIN$ فيه $ID = IN = x$ و $DIN = 60°$ ، فهو:',
                      choices: ['متساوي الأضلاع، فـ $x = DN$', 'قائم في $D$ ، فـ $x = 1/2 DN$', 'متساوي الساقين فقط، فـ $x = 2 DN$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المثلث المتساوي الساقين الذي إحدى زواياه $60°$ متساوي الأضلاع.',
                      explain: ex(P2X, [['$ID = IN = x$ (نصفا قطر في $C₁$)', ['ID', 'IN']], ['$DIN = 60°$', ['∠DIA']], ['متساوي الساقين وفيه $60°$ ⇒ متساوي الأضلاع', ['DN']]], '$x = DN$'),
                    },
                    {
                      q: '$x =$',
                      choices: ['$15$', '$7.5$', '$30$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$x = DN = AN = 15$',
                      explain: { kind: 'lines', lines: ['$x = DN$ و $DN = AN = 15$', '$x = 15$', 'تحقق في $ADI$ : $sin 30° = ID/AI = 15/30 = 1/2$'] },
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
