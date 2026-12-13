import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة حمص، PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 41 – 44 (الأسئلة ص 41 – 42).
// لا يوجد سلّم رسمي: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية على نمط السلّم.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100

/** دائرة القاعدة بالمنظور (من geo-4-1): نقاط مخفية id0 … id31 ، back = النصف الخلفي متقطّع */
function ellipse(id: string, cx: number, cy: number, rx: number, ry: number, back = true) {
  const n = 32
  const points: Pt[] = []
  const segments: Sg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${id}${i}`, x: r2(cx + rx * Math.cos(t)), y: r2(cy + ry * Math.sin(t)), hide: true })
    segments.push({ from: `${id}${i}`, to: `${id}${(i + 1) % n}`, dashed: back && Math.sin((2 * Math.PI * (i + 0.5)) / n) > 0 })
  }
  return { points, segments }
}

// ---------- الأشكال ----------

/** س2: أسطوانة دورانية h = 4 ، r = 1 وبداخلها مخروط دوراني له القاعدة والارتفاع نفساهما */
const cylB = ellipse('b', 0, 0, 1.2, 0.35)
const cylT = ellipse('t', 0, 4, 1.2, 0.35, false)
const CYL: Figure = {
  points: [...cylB.points, ...cylT.points, { id: 'O', x: 0, y: 0, at: 's' }, { id: 'S', x: 0, y: 4, at: 'n' }, { id: 'M', x: 1.2, y: 0, at: 'e' }],
  segments: [
    ...cylB.segments,
    ...cylT.segments,
    { from: 'b0', to: 't0' },
    { from: 'b16', to: 't16' },
    { from: 'S', to: 'b0', dashed: true },
    { from: 'S', to: 'b16', dashed: true },
    { from: 'S', to: 'O', dashed: true, label: 'h' },
    { from: 'O', to: 'M', label: 'r' },
  ],
  angles: [{ at: 'O', from: 'M', to: 'S', right: true }],
}

/** التمرين الثاني: ABC قائم في B (HOMS من geo-1-2) */
const ABC: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 6, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 8, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A', label: '10' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C' },
  ],
}

/** التمرين الثالث: دائرة مركزها O ، [AB] قطر ، AB = 6 ، القوس AF = 120° */
const CIRC: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3, y: 0, at: 'w' },
    { id: 'B', x: 3, y: 0, at: 'e' },
    { id: 'F', x: 1.5, y: 2.6, at: 'n' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'F' },
    { from: 'B', to: 'F' },
    { from: 'O', to: 'F' },
  ],
  angles: [
    { at: 'O', from: 'F', to: 'B' },
    { at: 'O', from: 'A', to: 'F' },
    { at: 'F', from: 'A', to: 'B' },
    { at: 'A', from: 'B', to: 'F' },
    { at: 'B', from: 'F', to: 'A' },
  ],
}

/** المسألة الثانية: شبه منحرف ABCD ، AB = 8 ، CD = 4 ، ∠ADB = 90° ، قطراه يتقاطعان في O */
const TRAP: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 8, y: 0, at: 'se' },
    { id: 'C', x: 6, y: 3.46, at: 'ne' },
    { id: 'D', x: 2, y: 3.46, at: 'nw' },
    { id: 'O', x: 4, y: 2.31, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '8' },
    { from: 'D', to: 'C', label: '4' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
  ],
  angles: [
    { at: 'D', from: 'A', to: 'B', right: true },
    { at: 'B', from: 'A', to: 'D' },
    { at: 'C', from: 'B', to: 'A' },
  ],
}

const CYL_Q = 'تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 4$ ، ونصف قطر قاعدتها $r = 1$ ، بداخلها مخروط دوراني. ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة:\n'

export const paper_2019_homs: Paper = {
  id: '2019-homs',
  year: 2019,
  label: 'دورة 2019 — حمص',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة، ودرجات البنود تقديرية على نمط السلّم (لا يوجد سلّم تصحيح رسمي لهذه الدورة).',
  parts: [
    // ================= أولاً — السؤال الأول =================
    {
      title: 'أولاً — السؤال الأول: في كلّ مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها (60 درجة)',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-1-1'],
          items: [
            {
              kind: 'mcq',
              page: 6,
              mark: 15,
              exam: { year: 2019, q: 'س1 – حمص' },
              q: 'العدد $π$ :',
              options: ['عادي', 'صحيح', 'غير عادي'],
              answer: 2,
              why: 'كتابة $π$ العشرية غير منتهية وغير دورية، فهو ليس عدداً عادياً.',
              explain: { kind: 'nature', t: '$π$' },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 12,
              mark: 15,
              exam: { year: 2019, q: 'س1 – حمص' },
              q: 'القاسم المشترك الأكبر للعددين $72$ , $96$ هو:',
              options: ['$24$', '$15$', '$12$'],
              answer: 0,
              why: 'خوارزمية إقليدس تنتهي بالباقي $0$ بعد القسمة على $24$ ؛ و $12$ قاسم مشترك لكنه ليس الأكبر، و $15$ لا يقسم أياً منهما.',
              explain: { kind: 'euclid', a: 96, b: 72 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 20,
              mark: 15,
              exam: { year: 2019, q: 'س1 – حمص' },
              q: 'العدد $√75 − √48$ يساوي:',
              options: ['$2√3$', '$√3$', '$3√3$'],
              answer: 1,
              why: 'نكتب كل جذر بالشكل $a√3$ ثم نطرح الأمثال.',
              explain: { kind: 'lines', lines: ['$√75 = √(25 × 3) = 5√3$', '$√48 = √(16 × 3) = 4√3$', '$5√3 − 4√3 = √3$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 30,
              mark: 15,
              exam: { year: 2019, q: 'س1 – حمص' },
              q: 'العدد $3⁵ + 3³$ يساوي:',
              options: ['$3⁸$', '$6⁸$', '$10 × 3³$'],
              answer: 2,
              why: 'قواعد القوى للضرب والقسمة، لا للجمع.',
              explain: { kind: 'lines', lines: ['$3⁵ = 3² × 3³ = 9 × 3³$', '$3⁵ + 3³ = 9 × 3³ + 1 × 3³$', '$= 10 × 3³$'] },
            },
          ],
        },
      ],
    },
    // ================= أولاً — السؤال الثاني =================
    {
      title: 'أولاً — السؤال الثاني: تأمّل الشكل المجاور، أسطوانة دورانية بداخلها مخروط دوراني، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة (40 درجة)',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              figure: CYL,
              exam: { year: 2019, q: 'س2 – حمص' },
              q: CYL_Q + 'حجم الأسطوانة: $v = 4π$',
              answer: true,
              why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع $= π × 1² × 4$',
              explain: { kind: 'lines', lines: ['$v = πr² × h$', '$v = π × 1² × 4$', '$v = 4π$', 'العبارة صح'] },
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
              figure: CYL,
              exam: { year: 2019, q: 'س2 – حمص' },
              q: CYL_Q + 'المساحة الجانبية للأسطوانة: $S_L = 16π$',
              answer: false,
              why: 'المساحة الجانبية = محيط القاعدة × الارتفاع $= 2π × 1 × 4 = 8π$',
              explain: { kind: 'lines', lines: ['$S_L = 2πr × h$', '$S_L = 2π × 1 × 4$', '$S_L = 8π ≠ 16π$', 'العبارة غلط'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 64,
              figure: CYL,
              exam: { year: 2019, q: 'س2 – حمص' },
              q: CYL_Q + 'حجم المخروط يساوي ثلث حجم الأسطوانة.',
              answer: true,
              why: 'للمخروط $1/3 S h$ وللأسطوانة $S h$ بنفس $S$ و $h$',
              explain: { kind: 'lines', lines: ['الأسطوانة: $V = π × 1² × 4 = 4π$', 'المخروط: $V = 1/3 × π × 1² × 4 = 4π/3$', '$4π/3$ ثلث $4π$', 'العبارة صح'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              figure: CYL,
              exam: { year: 2019, q: 'س2 – حمص' },
              q: CYL_Q + 'مساحة قاعدة الأسطوانة تساوي $2π$',
              answer: false,
              why: 'القاعدة دائرة: $S = πr² = π × 1² = π$ ، و $2π$ هو محيطها.',
              explain: { kind: 'lines', lines: ['$S = πr²$', '$S = π × 1²$', '$S = π ≠ 2π$', 'العبارة غلط'] },
            },
          ],
        },
      ],
    },
    // ================= ثانياً — التمارين =================
    {
      title: 'ثانياً — حلّ التمارين الخمسة الآتية (لكل تمرين 60 درجة)',
      questions: [
        // ---------- التمرين الأول ----------
        {
          title: 'التمرين الأول',
          marks: 60,
          lessons: ['alg-5-1', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 55,
              exam: { year: 2019, q: 'التمرين الأول – حمص' },
              q: 'ليكن $f$ التابع المعرّف بالعلاقة: $f(x) = (4x + 1)/3$ ، والمطلوب:',
              parts: [
                {
                  q: 'جد $f(1/2)$ ، هل العدد $1/2$ حلّ للمتراجحة $(4x + 1)/3 < 3$ ؟',
                  steps: [
                    {
                      q: '$f(1/2) = $',
                      choices: ['$1$', '$3$', '$1/3$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$4 × 1/2 = 2$ ثم $(2 + 1)/3$',
                      explain: { kind: 'lines', lines: ['$f(1/2) = (4 × 1/2 + 1)/3$', '$= (2 + 1)/3$', '$= 3/3 = 1$'] },
                    },
                    {
                      q: 'هل $1/2$ حلّ للمتراجحة؟',
                      choices: ['نعم، لأن $1 < 3$ صحيحة', 'لا، لأن $1 < 3$ خاطئة', 'لا، لأن $1/2 < 3$ لا تكفي'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الطرف الأيسر عند $x = 1/2$ هو $f(1/2) = 1$ ، و $1 < 3$',
                      explain: { kind: 'lines', lines: ['$(4 × 1/2 + 1)/3 = f(1/2) = 1$', '$1 < 3$ صحيحة', 'العدد $1/2$ حلّ للمتراجحة'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة $(4x + 1)/3 < 3$ ومثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نضرب الطرفين بـ $3$ :',
                      choices: ['$4x + 1 < 9$', '$4x + 1 < 1$', '$4x + 3 < 9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الضرب بعدد موجب تماماً لا يغيّر اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$3 × (4x + 1)/3 < 3 × 3$', '$4x + 1 < 9$'] },
                    },
                    {
                      q: 'حلول المتراجحة:',
                      choices: ['$x < 2$', '$x > 2$', '$x < 5/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$4x < 8$ ثم نقسم على $4$',
                      explain: { kind: 'lines', lines: ['$4x < 9 − 1$', '$4x < 8$', '$x < 2$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 55,
              exam: { year: 2019, q: 'التمرين الأول – حمص' },
              q: 'مثّل حلول المتراجحة $x < 2$ على مستقيم الأعداد.',
              at: 2,
              op: '<',
              marks: [4, 3, 3],
              lines: ['$(4x + 1)/3 < 3$', '$4x + 1 < 9$', '$4x < 8$', '$x < 2$'],
            },
          ],
        },
        // ---------- التمرين الثاني ----------
        {
          title: 'التمرين الثاني',
          marks: 60,
          lessons: ['geo-1-3', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 12,
              figure: ABC,
              exam: { year: 2019, q: 'التمرين الثاني – حمص' },
              q: '$ABC$ مثلث قائم في $B$ إذا كان $cos A = 3/5$',
              parts: [
                {
                  q: 'احسب $sin A$ و $tan A$',
                  steps: [
                    {
                      q: 'نستعمل:',
                      choices: ['$sin² A + cos² A = 1$', '$sin A / cos A = tan A$', '$sin A + cos A = 1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'المتطابقة (1) تعطي الجيب بمعرفة التجيب.',
                      explain: { kind: 'lines', lines: ['نعرف $cos A$ فقط', '$sin² A + cos² A = 1$'] },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$sin² A = 1 − 9/25 = 16/25$', '$sin² A = 1 − 3/5 = 2/5$', '$sin² A = 1 + 9/25 = 34/25$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$(3/5)² = 9/25$',
                      explain: { kind: 'lines', lines: ['$sin² A = 1 − cos² A$', '$= 1 − (3/5)²$', '$= 1 − 9/25 = 16/25$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$sin A = 4/5$', '$sin A = 16/25$', '$sin A = −4/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'جيب الزاوية الحادة موجب.',
                      explain: { kind: 'lines', lines: ['$sin² A = 16/25$', '$sin A = 4/5$'] },
                    },
                    {
                      q: '$tan A = sin A / cos A$ :',
                      choices: ['$tan A = 4/5 ÷ 3/5$', '$tan A = 3/5 ÷ 4/5$', '$tan A = 4/5 × 3/5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'المتطابقة (2): $tan A = sin A / cos A$',
                      explain: { kind: 'lines', lines: ['$tan A = sin A / cos A$', '$tan A = 4/5 ÷ 3/5$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$tan A = 4/3$', '$tan A = 3/4$', '$tan A = 12/25$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'القسمة على كسر = الضرب بمقلوبه.',
                      explain: { kind: 'lines', lines: ['$tan A = 4/5 × 5/3$', '$tan A = 4/3$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كان $AC = 10$ احسب كلاً من $AB$ و $BC$',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $B$ :',
                      choices: ['$cos A = AB/AC$', '$cos A = BC/AC$', '$cos A = AB/BC$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'التجيب = المجاورة ÷ الوتر، والمجاورة للزاوية $A$ هي $AB$',
                      explain: {
                        kind: 'figure',
                        figure: ABC,
                        steps: [
                          { text: 'الزاوية $A$', hl: ['∠BAC'] },
                          { text: 'المجاورة لها: $AB$', hl: ['AB'] },
                          { text: 'الوتر يقابل القائمة $B$ : $AC$', hl: ['CA', '∠ABC'] },
                        ],
                        result: '$cos A = AB/AC$',
                      },
                    },
                    {
                      q: '$3/5 = AB/10$ ، إذن:',
                      choices: ['$AB = 6$', '$AB = 8$', '$AB = 50/3$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'نضرب الطرفين بـ $10$',
                      explain: { kind: 'lines', lines: ['$3/5 = AB/10$', '$AB = 10 × 3/5$', '$AB = 6$'] },
                    },
                    {
                      q: 'ولحساب $BC$ :',
                      choices: ['$sin A = BC/AC$ ⇒ $4/5 = BC/10$', '$sin A = AB/AC$ ⇒ $4/5 = BC/10$', '$tan A = AC/BC$ ⇒ $4/3 = 10/BC$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'الجيب = المقابلة ÷ الوتر، والمقابلة للزاوية $A$ هي $BC$',
                      explain: {
                        kind: 'figure',
                        figure: ABC,
                        steps: [
                          { text: 'المقابلة للزاوية $A$ : $BC$', hl: ['BC', '∠BAC'] },
                          { text: '$sin A = BC/AC$' },
                        ],
                        result: '$4/5 = BC/10$',
                      },
                    },
                    {
                      q: '$BC = $',
                      choices: ['$8$', '$6$', '$50/4$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: '$10 × 4/5 = 8$ ، وللتحقق: $6² + 8² = 100 = 10²$',
                      explain: { kind: 'lines', lines: ['$BC = 10 × 4/5$', '$BC = 8$', 'تحقق: $AB² + BC² = 36 + 64 = 100 = AC²$'] },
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
          lessons: ['geo-3-1', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: CIRC,
              exam: { year: 2019, q: 'التمرين الثالث – حمص' },
              q: 'في الشكل المجاور دائرة مركزها $O$ ، و $[AB]$ قطر فيها بحيث: $AB = 6$ و القوس $AF = 120°$ ، المطلوب:',
              parts: [
                {
                  q: 'احسب قياس الزاوية $∠FOB$',
                  steps: [
                    {
                      q: 'الزاوية المركزية $∠AOF$ تقابل القوس $AF$ ، إذن:',
                      choices: ['$∠AOF = 120°$', '$∠AOF = 60°$', '$∠AOF = 240°$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: 'قياس الزاوية المركزية يساوي قياس القوس المقابل لها.',
                      explain: { kind: 'figure', figure: CIRC, steps: [{ text: '$∠AOF$ مركزية تقابل القوس $AF$', hl: ['∠AOF'] }], result: '$∠AOF = 120°$' },
                    },
                    {
                      q: '$∠FOB = $',
                      choices: ['$60°$', '$120°$', '$30°$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$∠AOF$ و $∠FOB$ متجاورتان على القطر $[AB]$ فهما متكاملتان.',
                      explain: { kind: 'figure', figure: CIRC, steps: [{ text: '$∠AOF + ∠FOB = 180°$', hl: ['∠AOF', '∠FOB'] }, { text: '$∠FOB = 180° − 120°$' }], result: '$∠FOB = 60°$' },
                    },
                  ],
                },
                {
                  q: 'احسب قياسات زوايا المثلث $ABF$',
                  steps: [
                    {
                      q: '$∠AFB = $',
                      choices: ['$90°$ محيطية تقابل نصف دائرة', '$60°$', '$120°$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$[AB]$ قطر، والمحيطية التي تقابل نصف دائرة قائمة.',
                      explain: { kind: 'figure', figure: CIRC, steps: [{ text: '$[AB]$ قطر', hl: ['AB'] }, { text: '$∠AFB$ محيطية تقابل نصف الدائرة', hl: ['∠AFB'] }], result: '$∠AFB = 90°$' },
                    },
                    {
                      q: '$∠ABF = $',
                      choices: ['$60°$', '$120°$', '$30°$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'محيطية تقابل القوس $AF = 120°$ فقياسها نصفه (أو تساوي نصف المركزية $∠AOF$).',
                      explain: { kind: 'figure', figure: CIRC, steps: [{ text: '$∠ABF$ محيطية تقابل القوس $AF$', hl: ['∠FBA'] }, { text: '$∠ABF = 120° ÷ 2$' }], result: '$∠ABF = 60°$' },
                    },
                    {
                      q: '$∠BAF = $',
                      choices: ['$30°$', '$60°$', '$45°$'],
                      answer: 0,
                      mark: 4,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$∠BAF = 180° − (90° + 60°)$', '$∠BAF = 30°$'] },
                    },
                  ],
                },
                {
                  q: 'احسب طول كلٍّ من $BF$ و $AF$',
                  steps: [
                    {
                      q: '$BF = $',
                      choices: ['$3$', '$6$', '$3√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في المثلث القائم، الضلع المقابل للزاوية $30°$ يساوي نصف الوتر.',
                      explain: { kind: 'figure', figure: CIRC, steps: [{ text: '$[BF]$ يقابل $∠BAF = 30°$', hl: ['BF', '∠BAF'] }, { text: '$BF = AB ÷ 2 = 6 ÷ 2$', hl: ['AB'] }], result: '$BF = 3$' },
                    },
                    {
                      q: 'فيثاغورث في المثلث $AFB$ القائم في $F$ : $AF = $',
                      choices: ['$3√3$', '$√45$', '$27$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$AF² = AB² − BF² = 36 − 9 = 27$',
                      explain: { kind: 'lines', lines: ['$AF² = AB² − BF²$', '$AF² = 36 − 9 = 27$', '$AF = √27 = 3√3$'] },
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
          lessons: ['alg-6-1', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 102,
              exam: { year: 2019, q: 'التمرين الرابع – حمص' },
              q: 'نضع في صندوق $6$ كرات متماثلة رُقّمت بالأرقام الآتية: $9, 6, 6, 4, 4, 4$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. ارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$4$', p: '$3/6$' },
                { label: '$6$', p: '$2/6$' },
                { label: '$9$', p: '$1/6$' },
              ],
              tiles: ['$3/6$', '$2/6$', '$1/6$', '$4/6$', '$5/6$'],
              mark: 20,
              why: 'احتمال كل رقم = عدد كراته ÷ $6$',
              explain: { kind: 'lines', lines: ['الأرقام المختلفة على الكرات: $4$ ، $6$ ، $9$ ، لكل رقم فرع', '$4$ : $3$ كرات ⇒ $3/6$', '$6$ : كرتان ⇒ $2/6$', '$9$ : كرة ⇒ $1/6$', 'المجموع $6/6 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 102,
              exam: { year: 2019, q: 'التمرين الرابع – حمص' },
              q: 'نضع في صندوق $6$ كرات متماثلة رُقّمت بالأرقام الآتية: $9, 6, 6, 4, 4, 4$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. المطلوب:',
              parts: [
                {
                  q: 'إذا كان $A$ حدث: سحب كرة تحمل رقماً زوجياً، احسب $p(A)$',
                  steps: [
                    {
                      q: 'نكتب $P(A)$ :',
                      choices: ['$P(A) = P(4) + P(6)$', '$P(A) = P(4) × P(6)$', '$P(A) = P(6)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الأرقام الزوجية هنا $4$ و $6$',
                      explain: { kind: 'lines', lines: ['الأرقام الزوجية: $4$ ، $6$', '$P(A) = P(4) + P(6)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$5/6$', '$6/36$', '$2/6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$3/6 + 2/6$',
                      explain: { kind: 'lines', lines: ['$3/6 + 2/6$', '$P(A) = 5/6$'] },
                    },
                  ],
                },
                {
                  q: 'احسب كلاً من المدى والوسيط للعيّنة $9, 6, 6, 4, 4, 4$',
                  steps: [
                    {
                      q: 'المدى:',
                      choices: ['$E = 9 − 4 = 5$', '$E = 9 − 6 = 3$', '$E = 9 + 4 = 13$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'المدى هو الفرق بين أكبر مفردات العينة وأصغرها.',
                      explain: { kind: 'lines', lines: ['أكبر مفردة $9$', 'أصغر مفردة $4$', '$E = 9 − 4 = 5$'] },
                    },
                    {
                      q: 'عدد المفردات زوجي $2n = 6$ ، فالوسيط متوسط المفردتين اللتين ترتيبهما:',
                      choices: ['$3$ و $4$', '$3$ فقط', '$2$ و $3$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: '$n = 3$ ، والمفردتان ترتيبهما $n$ و $n + 1$',
                      explain: { kind: 'lines', lines: ['$2n = 6$', '$n = 3$', 'المفردتان ترتيبهما $3$ و $4$'] },
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$M = 5$', '$M = 4$', '$M = 6$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: 'بعد الترتيب تصاعدياً: المفردة الثالثة $4$ والرابعة $6$',
                      explain: { kind: 'lines', lines: ['$4, 4, 4, 6, 6, 9$', 'المفردة الثالثة $4$ والرابعة $6$', '$M = (4 + 6) ÷ 2$', '$M = 10/2 = 5$'] },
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
          lessons: ['alg-3-1', 'alg-3-2', 'alg-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 49,
              exam: { year: 2019, q: 'التمرين الخامس – حمص' },
              q: 'إذا علمتَ أنّ العدد الدال على عُمر «خليل» الآن $x + 2$ سنة وعُمر أخته «شام» ينقص عن عُمر «خليل» $4$ سنوات. المطلوب:',
              parts: [
                {
                  q: 'اكتب بالرموز العبارة الجبرية التي تعبّر عن عُمر «شام» بدلالة $x$',
                  steps: [
                    {
                      q: 'عُمر «شام» = ',
                      choices: ['$x − 2$', '$x + 6$', '$x − 4$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'ينقص عن عُمر خليل $4$ : نطرح $4$ من $x + 2$',
                      explain: { kind: 'lines', lines: ['عُمر شام = عُمر خليل − $4$', '$= (x + 2) − 4$', '$= x − 2$'] },
                    },
                  ],
                },
                {
                  q: 'إذا علمتَ أنّ العدد الدال على جداء عُمريهما يساوي $60$ اكتب المعادلة التي تعبّر عن جداء عُمريهما.',
                  steps: [
                    {
                      q: 'المعادلة:',
                      choices: ['$(x + 2)(x − 2) = 60$', '$(x + 2) + (x − 2) = 60$', '$(x + 2)(x − 4) = 60$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الجداء = عُمر خليل × عُمر شام',
                      explain: { kind: 'lines', lines: ['عُمر خليل $x + 2$', 'عُمر شام $x − 2$', '$(x + 2)(x − 2) = 60$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة، واحسب عُمر كلٍّ من «خليل» و «شام».',
                  steps: [
                    {
                      q: 'ننشر الطرف الأيسر (مطابقة شهيرة):',
                      choices: ['$x² − 4 = 60$ ⇒ $x² = 64$', '$x² + 4 = 60$ ⇒ $x² = 56$', '$x² − 4x − 4 = 60$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(a + b)(a − b) = a² − b²$',
                      explain: { kind: 'identity', id: 'product', a: '$x$', b: '$2$', terms: ['$x²$', '$4$'] },
                    },
                    {
                      q: 'حلول $x² = 64$ :',
                      choices: ['$x = 8$ (ونرفض $x = −8$ لأن العمر موجب)', '$x = 32$', '$x = 8$ أو $x = −8$ وكلاهما مقبول'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'للمعادلة $x² = 64$ حلّان $8$ و $−8$ ، لكن $x = −8$ يعطي عُمراً سالباً.',
                      explain: { kind: 'lines', lines: ['$x² = 64$', '$x = 8$ أو $x = −8$', '$x = −8$ ⇒ عُمر خليل $−6$ مرفوض', '$x = 8$'] },
                    },
                    {
                      q: 'العُمران:',
                      choices: ['خليل $10$ سنوات و شام $6$ سنوات', 'خليل $8$ سنوات و شام $4$ سنوات', 'خليل $10$ سنوات و شام $8$ سنوات'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 8$ في $x + 2$ و $x − 2$ ، وللتحقق $10 × 6 = 60$',
                      explain: { kind: 'lines', lines: ['خليل: $8 + 2 = 10$', 'شام: $8 − 2 = 6$', 'تحقق: $10 × 6 = 60$ و $10 − 6 = 4$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // ================= ثالثاً — المسألتان =================
    {
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكل مسألة)',
      questions: [
        // ---------- المسألة الأولى ----------
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-4-2', 'alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 69,
              exam: { year: 2019, q: 'المسألة الأولى – حمص' },
              q: 'ليكن $(d)$ ، $(Δ)$ مستقيمان معادلتاهما على التوالي:\n$d: y = 2x + 2$\n$Δ: y = x$\nوالمطلوب:',
              parts: [
                {
                  q: 'تحقّق أيّ النقطتين $(2, 2)$ و $(−1, 0)$ تنتمي إلى المستقيم $d$ وأيّها لا تنتمي.',
                  steps: [
                    {
                      q: 'من أجل $(2, 2)$ :',
                      choices: ['$2 × 2 + 2 = 6 ≠ 2$ ، فهي لا تنتمي إلى $d$', '$2 × 2 + 2 = 6$ ، فهي تنتمي إلى $d$', '$2 = 2$ ، فهي تنتمي إلى $d$'],
                      answer: 0,
                      mark: 8,
                      tag: 'sub',
                      why: 'نعوّض الفاصلة في $2x + 2$ ونقارن مع الترتيب ( $(2, 2)$ تنتمي إلى $Δ$ لا إلى $d$ ).',
                      explain: { kind: 'lines', lines: ['$x = 2$ : $y = 2 × 2 + 2 = 6$', 'وترتيب النقطة $2 ≠ 6$', '$(2, 2) ∉ d$'] },
                    },
                    {
                      q: 'من أجل $(−1, 0)$ :',
                      choices: ['$2 × (−1) + 2 = 0$ ، فهي تنتمي إلى $d$', '$2 × (−1) + 2 = −4$ ، فهي لا تنتمي', '$2 × 0 + 2 = 2 ≠ −1$ ، فهي لا تنتمي'],
                      answer: 0,
                      mark: 7,
                      tag: 'sub',
                      why: '$−2 + 2 = 0$ وهو ترتيب النقطة.',
                      explain: {
                        kind: 'graph',
                        steps: ['$(2, 2)$ : $2 × 2 + 2 = 6 ≠ 2$ ✗', '$(−1, 0)$ : $2 × (−1) + 2 = 0$ ✓'],
                        graph: { lines: [{ eq: '$d: y = 2x + 2$', m: 2, c: 2 }], points: [{ x: 2, y: 2 }, { x: -1, y: 0 }], range: 6 },
                        result: '$(−1, 0)$ تنتمي إلى $d$ ، و $(2, 2)$ لا تنتمي',
                      },
                    },
                  ],
                },
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'بالمساواة بين عبارتي $y$ :',
                      choices: ['$x = 2x + 2$', '$x = 2y + 2$', '$x + 2x + 2 = 0$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'الطرفان الأيمنان يساويان $y$ نفسه.',
                      explain: { kind: 'lines', lines: ['$y = 2x + 2$ و $y = x$', '$x = 2x + 2$'] },
                    },
                    {
                      q: 'حل الجملة:',
                      choices: ['$(−2, −2)$', '$(2, 2)$', '$(−1, 0)$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: '$−x = 2$ فـ $x = −2$ و $y = x$',
                      explain: { kind: 'lines', lines: ['$x − 2x = 2$ ، $−x = 2$', '$x = −2$ ، $y = −2$', 'تحقق $d$ : $2 × (−2) + 2 = −2$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كانت $A$ نقطة تقاطع المستقيم $(d)$ مع محور الفواصل و $B$ نقطة تقاطع المستقيم $(d)$ مع محور التراتيب، جد إحداثيات $A$ و $B$',
                  steps: [
                    {
                      q: 'على محور الفواصل $y = 0$ :',
                      choices: ['$A(−1, 0)$', '$A(1, 0)$', '$A(0, 2)$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'نحل $2x + 2 = 0$',
                      explain: { kind: 'lines', lines: ['$2x + 2 = 0$', '$2x = −2$', '$x = −1$', '$A(−1, 0)$'] },
                    },
                    {
                      q: 'على محور التراتيب $x = 0$ :',
                      choices: ['$B(0, 2)$', '$B(0, −2)$', '$B(2, 0)$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'نعوّض $x = 0$ في معادلة $d$',
                      explain: { kind: 'lines', lines: ['$y = 2 × 0 + 2$', '$y = 2$', '$B(0, 2)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2019, q: 'المسألة الأولى – حمص' },
              q: 'في معلم متجانس ارسم $(d)$ ، $(Δ)$ ، ثم استنتج إحداثيي نقطة تقاطع المستقيمين.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = 2x + 2$',
                  line: { eq: '$d$', m: 2, c: 2 },
                  mark: 10,
                  why: 'نقطتان منه: $A(−1, 0)$ و $B(0, 2)$',
                  explain: { kind: 'graph', steps: ['$x = −1$ ⇒ $y = 0$', '$x = 0$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$d: y = 2x + 2$', m: 2, c: 2 }], points: [{ x: -1, y: 0 }, { x: 0, y: 2 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = x$',
                  line: { eq: '$Δ$', m: 1, c: 0 },
                  mark: 10,
                  why: 'يمر بالمبدأ $(0, 0)$ وبالنقطة $(1, 1)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 1$'], graph: { lines: [{ eq: '$Δ: y = x$', m: 1, c: 0 }], points: [{ x: 0, y: 0 }, { x: 1, y: 1 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة تقاطع المستقيمين',
                  x: -2,
                  y: -2,
                  mark: 10,
                  why: 'نقطة التقاطع هي حل الجملة: $(−2, −2)$',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$d: y = 2x + 2$', m: 2, c: 2 }, { eq: '$Δ: y = x$', m: 1, c: 0 }] },
                    meet: [-2, -2],
                    result: 'نقطة التقاطع $(−2, −2)$ — وتوافق الحل الجبري',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 69,
              exam: { year: 2019, q: 'المسألة الأولى – حمص' },
              q: 'في الشكل السابق: $A(−1, 0)$ و $B(0, 2)$ نقطتا تقاطع $d$ مع المحورين.',
              parts: [
                {
                  q: 'احسب مساحة المثلث $OAB$',
                  steps: [
                    {
                      q: 'المثلث $OAB$ قائم في $O$ ، ضلعاه القائمان:',
                      choices: ['$OA = 1$ و $OB = 2$', '$OA = −1$ و $OB = 2$', '$OA = 2$ و $OB = 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحوران متعامدان، والطول موجب دائماً.',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$d: y = 2x + 2$', m: 2, c: 2 }], points: [{ x: 0, y: 0, label: 'O' }, { x: -1, y: 0, label: 'A' }, { x: 0, y: 2, label: 'B' }], range: 3 }, steps: ['$OA = |−1| = 1$', '$OB = 2$'], result: 'الزاوية $O$ قائمة' },
                    },
                    {
                      q: 'مساحة المثلث $OAB$ :',
                      choices: ['$1$', '$2$', '$1/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مساحة المثلث القائم = جداء الضلعين القائمين ÷ $2$',
                      explain: { kind: 'lines', lines: ['$S = (OA × OB) ÷ 2$', '$S = (1 × 2) ÷ 2$', '$S = 1$'] },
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
          lessons: ['geo-2-1', 'geo-2-3', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              figure: TRAP,
              exam: { year: 2019, q: 'المسألة الثانية – حمص' },
              q: 'في الشكل المرسوم جانباً:\n$ABCD$ شبه منحرف قاعدتاه $AB = 8$ و $CD = 4$ ، فيه قياس الزاوية $∠ADB = 90°$ و $BD = 4√3$ ، المطلوب:',
              parts: [
                {
                  q: 'احسب $AD$ واستنتج قياس الزاوية $∠ABD$',
                  steps: [
                    {
                      q: 'فيثاغورث في المثلث $ADB$ القائم في $D$ :',
                      choices: ['$AD² = AB² − BD² = 64 − 48$', '$AD² = AB² + BD² = 64 + 48$', '$AD² = BD² − AB²$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '$[AB]$ الوتر لأنه يقابل الزاوية القائمة $D$ ، و $(4√3)² = 48$',
                      explain: { kind: 'figure', figure: TRAP, steps: [{ text: 'الوتر $AB = 8$ يقابل القائمة $D$', hl: ['AB', '∠ADB'] }, { text: '$BD² = (4√3)² = 16 × 3 = 48$', hl: ['BD'] }], result: '$AD² = 64 − 48$' },
                    },
                    {
                      q: '$AD = $',
                      choices: ['$4$', '$16$', '$4√7$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$AD² = 16$',
                      explain: { kind: 'lines', lines: ['$AD² = 64 − 48 = 16$', '$AD = 4$'] },
                    },
                    {
                      q: '$∠ABD = $',
                      choices: ['$30°$ لأن $sin ∠ABD = AD/AB = 1/2$', '$60°$ لأن $sin ∠ABD = 1/2$', '$45°$ لأن $AD = CD$'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'الضلع المقابل للزاوية $∠ABD$ يساوي نصف الوتر، فقياسها $30°$',
                      explain: { kind: 'figure', figure: TRAP, steps: [{ text: 'المقابل للزاوية $∠ABD$ : $AD = 4$', hl: ['AD', '∠ABD'] }, { text: '$sin ∠ABD = 4/8 = 1/2$' }], result: '$∠ABD = 30°$' },
                    },
                  ],
                },
                {
                  q: 'اكتب النسب الثلاث للمثلثين $OAB$ ، $OCD$',
                  steps: [
                    {
                      q: 'لأن $(AB) ∥ (CD)$ و $[AC]$ و $[BD]$ يتقاطعان في $O$ :',
                      choices: ['$OC/OA = OD/OB = CD/AB$', '$OC/OB = OD/OA = CD/AB$', '$OA/OC = OD/OB = CD/AB$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'نقابل $C$ بـ $A$ و $D$ بـ $B$ (طرفا كل قطر)، وتبقى النسب كلها في الاتجاه نفسه.',
                      explain: { kind: 'figure', figure: TRAP, steps: [{ text: '$(AB) ∥ (CD)$', hl: ['AB', 'DC'] }, { text: '$O$ على $[AC]$ وعلى $[BD]$', hl: ['AC', 'BD', 'O'] }], result: '$OC/OA = OD/OB = CD/AB$' },
                    },
                  ],
                },
                {
                  q: 'إذا كانت $S$ مساحة المثلث $OAB$ و $S′$ مساحة المثلث $OCD$ ، احسب النسبة $S′/S$',
                  steps: [
                    {
                      q: 'نسبة التشابه (التصغير) $k$ :',
                      choices: ['$k = CD/AB = 4/8 = 1/2$', '$k = AB/CD = 2$', '$k = CD/AB = 4/12 = 1/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المثلث $OCD$ تصغير للمثلث $OAB$ والنسب الثلاث متساوية.',
                      explain: { kind: 'lines', lines: ['$k = CD/AB$', '$k = 4/8 = 1/2$'] },
                    },
                    {
                      q: '$S′/S = $',
                      choices: ['$1/4$', '$1/2$', '$1/8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نسبة المساحتين تساوي مربع نسبة التشابه.',
                      explain: { kind: 'lines', lines: ['$S′/S = k²$', '$= (1/2)²$', '$= 1/4$'] },
                    },
                  ],
                },
                {
                  q: 'إذا علمت أن $ABCD$ رباعي دائري، جد قياس الزاوية $∠BCA$ ، عيّن مركز الدائرة المارة برؤوسه، واحسب نصف قطرها.',
                  steps: [
                    {
                      q: '$∠BCA = $',
                      choices: ['$90°$ لأنها تساوي $∠ADB$ (محيطيتان تقابلان القوس $AB$ نفسه)', '$30°$ لأنها تساوي $∠ABD$', '$60°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: 'المحيطيتان المشتركتان بالقوس متساويتان.',
                      explain: { kind: 'figure', figure: TRAP, steps: [{ text: '$∠ADB$ و $∠ACB$ محيطيتان تقابلان القوس $AB$', hl: ['∠ADB', '∠BCA'] }, { text: '$∠BCA = ∠ADB = 90°$' }], result: '$∠BCA = 90°$' },
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[AB]$', 'النقطة $O$', 'منتصف $[CD]$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: 'المحيطية $∠ADB$ قائمة فهي تقابل قطراً: $[AB]$ قطر الدائرة.',
                      explain: { kind: 'figure', figure: TRAP, steps: [{ text: '$∠ADB = 90°$ تقابل $[AB]$', hl: ['∠ADB', 'AB'] }, { text: 'المحيطية القائمة تقابل نصف دائرة' }], result: 'المركز منتصف $[AB]$' },
                    },
                    {
                      q: 'نصف قطرها:',
                      choices: ['$4$', '$8$', '$2√3$'],
                      answer: 0,
                      mark: 11,
                      tag: 'result',
                      why: 'نصف القطر نصف القطر $[AB]$',
                      explain: { kind: 'lines', lines: ['$R = AB ÷ 2$', '$R = 8 ÷ 2$', '$R = 4$'] },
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
