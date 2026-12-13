import type { Paper } from '../paper'
import type { Explain, Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة إدلب (PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 69 – 72، الحل ص 71 – 72).
// لا سلّم رسمي: درجات الأسئلة من الترويسة (60 + 40 + 5 × 60 + 2 × 100)، ودرجات الخطوات تقديرية.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const N = 24

/** شرح على الشكل: كل إطار [نص، عناصر مضوّاة] */
const ex = (figure: Figure, steps: [string, string[]?][], result?: string): Explain => ({
  kind: 'figure',
  figure,
  steps: steps.map(([text, hl]) => (hl ? { text, hl } : { text })),
  ...(result ? { result } : {}),
})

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

// ── السؤال الثاني: أسطوانة h = 3 ، r = 1 وبداخلها مخروط رأسه O مركز القاعدة العليا
const CYL: Figure = fig(ring('b', 0, 0, 1, 0.3), ring('t', 0, 3, 1, 0.3, 'solid'), {
  points: [
    { id: 'O', x: 0, y: 3, at: 'n' },
    { id: "O'", label: 'O′', x: 0, y: 0, at: 'sw' },
    { id: 'M', x: 1, y: 0, at: 'e' },
    h('l0', -1, 0),
    h('l1', -1, 3),
    h('r1', 1, 3),
  ],
  segments: [
    { from: 'l0', to: 'l1' },
    { from: 'M', to: 'r1' },
    { from: 'O', to: "O'", dashed: true, label: '3' },
    { from: "O'", to: 'M', dashed: true, label: '1' },
    { from: 'O', to: 'l0', dashed: true },
    { from: 'O', to: 'M', dashed: true },
  ],
})

// ── التمرين الثالث: [AB] و [CD] قطران متعامدان، القوس CK = 40° ، N تقاطع [AK] و [OC] (R = 3)
const CIR: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'A', x: -0.52, y: 2.95, at: 'n' },
    { id: 'B', x: 0.52, y: -2.95, at: 's' },
    { id: 'C', x: 2.95, y: 0.52, at: 'ne' },
    { id: 'D', x: -2.95, y: -0.52, at: 'w' },
    { id: 'K', x: 2.6, y: -1.5, at: 'e' },
    { id: 'N', x: 1.38, y: 0.24, at: 'n' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'O' },
    { from: 'O', to: 'B' },
    { from: 'D', to: 'O' },
    { from: 'O', to: 'N' },
    { from: 'N', to: 'C' },
    { from: 'A', to: 'N' },
    { from: 'N', to: 'K' },
    { from: 'O', to: 'K' },
    { from: 'K', to: 'B' },
  ],
  angles: [
    { at: 'O', from: 'N', to: 'B', right: true },
    { at: 'O', from: 'A', to: 'K' },
    { at: 'K', from: 'A', to: 'B' },
    { at: 'A', from: 'K', to: 'B' },
    { at: 'B', from: 'A', to: 'K' },
  ],
}

// ── التمرين الخامس (من geo-1-2): ABC قائم في B ، D على [BC] ، E على [AC] ، DE ⊥ AC
const IDL: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 4.47, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 4, at: 'n' },
    { id: 'D', x: 1.47, y: 0, at: 's' },
    { id: 'E', x: 2.81, y: 1.49, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '4' },
    { from: 'B', to: 'D' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'C' },
    { from: 'D', to: 'E', label: '2' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'E', from: 'D', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'A' },
  ],
  texts: [{ x: 1.7, y: 2.6, text: 'AC = 6' }],
}

// ── المسألة الثانية: C₁(O, 3) ، C₂ قطرها [AO] ومركزها N ، BA = 3√3 ، BO = 6 ، القوس OM = 60°
const TWO: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3, y: 0, at: 'w' },
    { id: 'D', x: 3, y: 0, at: 'e' },
    { id: 'N', x: -1.5, y: 0, at: 's' },
    { id: 'B', x: -3, y: 5.2, at: 'n' },
    { id: 'M', x: -0.75, y: 1.3, at: 'n' },
    { id: 'K', x: 1.5, y: 2.6, at: 'ne' },
  ],
  circles: [
    { center: 'O', r: 3 },
    { center: 'N', r: 1.5 },
  ],
  segments: [
    { from: 'A', to: 'N' },
    { from: 'N', to: 'O' },
    { from: 'O', to: 'D' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'M' },
    { from: 'M', to: 'O' },
    { from: 'A', to: 'M' },
    { from: 'M', to: 'K' },
    { from: 'O', to: 'K' },
    { from: 'M', to: 'N' },
  ],
  angles: [
    { at: 'A', from: 'O', to: 'B', right: true },
    { at: 'M', from: 'A', to: 'O', right: true },
    { at: 'A', from: 'M', to: 'O' },
    { at: 'O', from: 'K', to: 'M', label: '60°' },
    { at: 'N', from: 'M', to: 'O' },
    { at: 'O', from: 'K', to: 'D' },
  ],
}

const LD = { eq: '$y = −2x + 2$', m: -2, c: 2 }
const LDel = { eq: '$y = −x$', m: -1, c: 0, color: '#b8361d' }

export const paper_2019_idlib: Paper = {
  id: '2019-idlib',
  year: 2019,
  label: 'دورة 2019 — إدلب',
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
          lessons: ['alg-6-4'],
          items: [
            {
              kind: 'mcq',
              page: 109,
              exam: { year: 2019, q: 'س1 – إدلب' },
              q: 'مدى العيّنة: $7 , 12 , 14 , 19 , 25 , 90 , 110$ يساوي:',
              options: ['$117$', '$103$', '$110$'],
              answer: 1,
              mark: 15,
              why: 'المدى هو الفرق بين أكبر مفردات العينة وأصغرها.',
              explain: { kind: 'lines', lines: ['أكبر مفردة $110$', 'أصغر مفردة $7$', '$E = 110 − 7 = 103$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-5-1', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 81,
              exam: { year: 2019, q: 'س1 – إدلب' },
              q: '$f$ تابع معرّف بالصيغة $f(x) = (x − 1)²$ فإن $f(√3 + 1)$ تساوي:',
              options: ['$3$', '$√3 − 1$', '$2$'],
              answer: 0,
              mark: 15,
              why: 'نعوّض $x$ كله بـ $√3 + 1$ ، فيختفي الواحد داخل القوس.',
              explain: { kind: 'lines', lines: ['$f(√3 + 1) = (√3 + 1 − 1)²$', '$= (√3)²$', '$= 3$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-1-3', 'alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 14,
              exam: { year: 2019, q: 'س1 – إدلب' },
              q: 'الكسر المختزل للكسر $171/243$ هو:',
              options: ['$38/54$', '$57/81$', '$19/27$'],
              answer: 2,
              mark: 15,
              why: 'نقسم الحدّين على $GCD(171, 243) = 9$ ؛ أما $57/81$ فما زال يقبل الاختصار على $3$ ، و $38/54$ على $2$',
              explain: { kind: 'reduce', n: 171, d: 243 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['geo-1-3'],
          items: [
            {
              kind: 'mcq',
              page: 11,
              exam: { year: 2019, q: 'س1 – إدلب' },
              q: 'إذا كانت $x$ قياس زاوية حادة في مثلث قائم وكان $sin x = 3/5$ فإن $cos x$ يساوي:',
              options: ['$4/5$', '$5/4$', '$3/4$'],
              answer: 0,
              mark: 15,
              why: '$cos² x + sin² x = 1$ ، و $cos x$ موجب وأصغر من $1$',
              explain: { kind: 'lines', lines: ['$cos² x + sin² x = 1$', '$cos² x = 1 − 9/25 = 16/25$', '$cos x = 4/5$'] },
            },
          ],
        },
      ],
    },
    // ───────────────────────────── أولاً — السؤال الثاني
    {
      title: 'أولاً — السؤال الثاني (40 درجة): تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 3$ ، ونصف قطر قاعدتها $r = 1$ ، بداخلها مخروط دوراني، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ مما يأتي',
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
              exam: { year: 2019, q: 'س2 – إدلب' },
              q: 'تأمّل الشكل المجاور، أسطوانة دورانية ارتفاعها $h = 3$ ونصف قطر قاعدتها $r = 1$ ، وبداخلها مخروط دوراني.\nمساحتها الجانبية $S = 6π$',
              answer: true,
              why: 'المساحة الجانبية = محيط القاعدة × الارتفاع.',
              explain: { kind: 'lines', lines: ['$S = 2πr × h$', '$S = 2π × 1 × 3$', '$S = 6π$ ← صح'] },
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
              exam: { year: 2019, q: 'س2 – إدلب' },
              q: 'في الشكل السابق: حجم الأسطوانة $V = 3π$',
              answer: true,
              why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع.',
              explain: { kind: 'lines', lines: ['$V = πr² × h$', '$V = π × 1² × 3$', '$V = 3π$ ← صح'] },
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
              exam: { year: 2019, q: 'س2 – إدلب' },
              q: 'في الشكل السابق: مساحة المقطع الموازي لقاعدة الأسطوانة تساوي $π$',
              answer: true,
              why: 'المقطع الموازي للقاعدة دائرة تطابق القاعدة.',
              explain: { kind: 'lines', lines: ['المقطع دائرة نصف قطرها $r = 1$', '$S = π × 1² = π$', 'صح'] },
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
              page: 64,
              exam: { year: 2019, q: 'س2 – إدلب' },
              q: 'في الشكل السابق: حجم المخروط $2π$',
              answer: false,
              why: 'حجم المخروط ثلث حجم الأسطوانة التي لها القاعدة والارتفاع نفساهما.',
              explain: { kind: 'lines', lines: ['$V = 1/3 × πr² × h$', '$V = 1/3 × π × 1 × 3$', '$V = π$ وليس $2π$ ← غلط'] },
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
              exam: { year: 2019, q: 'التمرين الأول – إدلب' },
              q: 'في كلٍّ مما يأتي: لتكن العبارة $E = (3x + 1)² − 1$',
              parts: [
                {
                  q: 'حلّل العبارة $E = (3x + 1)² − 1$ إلى جداء عاملين من الدرجة الأولى.',
                  steps: [
                    {
                      q: '$E =$',
                      choices: ['$(3x + 1 − 1)(3x + 1 + 1)$', '$(3x + 1 − 1)²$', '$(3x − 1)(3x + 1)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$1 = 1²$ ، فهو فرق مربعين: $a² − b² = (a − b)(a + b)$',
                      explain: { kind: 'lines', lines: ['$E = (3x + 1)² − 1²$', '$= (3x + 1 − 1)(3x + 1 + 1)$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$3x(3x + 2)$', '$3x(3x + 1)$', '$3x(3x − 2)$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نبسّط كل قوس: $1 − 1 = 0$ و $1 + 1 = 2$',
                      explain: { kind: 'lines', lines: ['$3x + 1 − 1 = 3x$', '$3x + 1 + 1 = 3x + 2$', '$E = 3x(3x + 2)$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $E = 0$ ، ثم احسب قيمة $E$ عندما $x = 1/3$',
                  steps: [
                    {
                      q: 'حلول $E = 0$ :',
                      choices: ['$x = 0$ أو $x = −2/3$', '$x = −2/3$ فقط', '$x = 1/3$ أو $x = −2/3$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'الجداء معدوم إذا انعدم أحد عامليه، والعامل $3x$ يعطي الحل $x = 0$',
                      explain: { kind: 'lines', lines: ['$3x = 0$ أو $3x + 2 = 0$', '$x = 0$ أو $x = −2/3$'] },
                    },
                    {
                      q: '$E$ عندما $x = 1/3$ :',
                      choices: ['$3$', '$0$', '$1$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نعوّض في الصيغة المحلّلة فالحساب أسهل.',
                      explain: { kind: 'lines', lines: ['$E = 3 × 1/3 × (3 × 1/3 + 2)$', '$= 1 × 3$', '$= 3$'] },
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
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 53,
              exam: { year: 2019, q: 'التمرين الثاني – إدلب' },
              q: 'لتكن المتراجحة $3x + 7 ≥ 13$ ، والمطلوب:',
              parts: [
                {
                  q: 'تحقّق أيّ العددين $1 , 7/3$ حلاً لهذه المتراجحة وأيّهما ليس حلاً لها.',
                  steps: [
                    {
                      q: 'نعوّض $x = 1$ : $3 × 1 + 7 =$',
                      choices: ['$10$', '$13$', '$4$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نعوّض العدد مكان $x$ في الطرف الأيسر.',
                      explain: { kind: 'lines', lines: ['$3 × 1 = 3$', '$3 + 7 = 10$'] },
                    },
                    {
                      q: '$10 ≥ 13$ ، إذن العدد $1$ :',
                      choices: ['ليس حلاً للمتراجحة', 'حلّ للمتراجحة'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المتباينة $10 ≥ 13$ خاطئة.',
                      explain: { kind: 'lines', lines: ['$10 ≥ 13$ خاطئة', 'العدد $1$ ليس حلاً'] },
                    },
                    {
                      q: 'نعوّض $x = 7/3$ : $3 × 7/3 + 7 =$',
                      choices: ['$14$', '$10$', '$28/3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$3 × 7/3 = 7$',
                      explain: { kind: 'lines', lines: ['$3 × 7/3 = 7$', '$7 + 7 = 14$'] },
                    },
                    {
                      q: '$14 ≥ 13$ ، إذن العدد $7/3$ :',
                      choices: ['حلّ للمتراجحة', 'ليس حلاً للمتراجحة'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المتباينة $14 ≥ 13$ صحيحة.',
                      explain: { kind: 'lines', lines: ['$14 ≥ 13$ صحيحة', 'العدد $7/3$ حلّ'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة $3x + 7 ≥ 13$ ، ومثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نطرح $7$ من الطرفين:',
                      choices: ['$3x ≥ 6$', '$3x ≥ 20$', '$3x ≤ 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إضافة عدد أو طرحه من الطرفين لا تغيّر اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$3x + 7 − 7 ≥ 13 − 7$', '$3x ≥ 6$'] },
                    },
                    {
                      q: 'حلول المتراجحة:',
                      choices: ['$x ≥ 2$', '$x ≤ 2$', '$x ≥ 18$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القسمة على عدد موجب ($3$) لا تغيّر اتجاه المتراجحة.',
                      explain: { kind: 'numberLine', at: 2, op: '≥', lines: ['$3x ≥ 6$', '$x ≥ 6 ÷ 3$', '$x ≥ 2$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 53,
              exam: { year: 2019, q: 'التمرين الثاني – إدلب' },
              q: 'مثّل حلول المتراجحة $x ≥ 2$ على مستقيم الأعداد.',
              at: 2,
              op: '≥',
              marks: [4, 3, 3],
              lines: ['$3x + 7 ≥ 13$', '$3x ≥ 6$', '$x ≥ 2$'],
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['geo-3-1', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 42,
              figure: CIR,
              exam: { year: 2019, q: 'التمرين الثالث – إدلب' },
              q: 'في الشكل المجاور: $[CD]$ ، $[AB]$ قطران متعامدان في دائرة مركزها $O$ ، و $K$ نقطة من القوس $BC$ حيث قياس القوس $CK = 40°$ ، المطلوب:',
              parts: [
                {
                  q: 'احسب قياس كلٍّ من $AÔK$ ، القوس $BK$',
                  steps: [
                    {
                      q: 'قياس القوس $CB$ :',
                      choices: ['$90°$', '$180°$', '$45°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'القطران متعامدان فالزاوية المركزية $CÔB = 90°$ ، وقياس القوس يساوي قياس الزاوية المركزية المقابلة له.',
                      explain: ex(CIR, [['$[AB] ⊥ [CD]$ ، إذن $CÔB = 90°$', ['∠NOB']], ['القوس $CB$ تقابله الزاوية المركزية $CÔB$']], 'القوس $CB = 90°$'),
                    },
                    {
                      q: 'قياس القوس $BK$ :',
                      choices: ['$50°$', '$40°$', '$130°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$K$ على القوس $BC$ ، فالقوس $BK$ = القوس $BC$ − القوس $CK$',
                      explain: { kind: 'lines', lines: ['القوس $BK$ = القوس $BC$ − القوس $CK$', '$= 90° − 40°$', '$= 50°$'] },
                    },
                    {
                      q: '$AÔK =$',
                      choices: ['$130°$', '$50°$', '$65°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$AÔK = AÔC + CÔK$ ، والزاوية المركزية تساوي قياس قوسها.',
                      explain: ex(CIR, [['$AÔC = 90°$ (القطران متعامدان)'], ['$CÔK = 40°$ (قياس القوس $CK$)'], ['$AÔK = 90° + 40°$', ['∠AOK']]], '$AÔK = 130°$'),
                    },
                  ],
                },
                {
                  q: 'احسب قياسات زوايا المثلث $AKB$',
                  steps: [
                    {
                      q: '$AK̂B =$',
                      choices: ['$90°$', '$65°$', '$130°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'زاوية محيطية تحصر القطر $[AB]$ ، فهي قائمة.',
                      explain: ex(CIR, [['$[AB]$ قطر و $K$ على الدائرة', ['AO', 'OB']], ['المحيطية المقابلة لنصف الدائرة قائمة', ['∠AKB']]], '$AK̂B = 90°$'),
                    },
                    {
                      q: '$KÂB =$',
                      choices: ['$25°$', '$50°$', '$40°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'قياس الزاوية المحيطية نصف قياس القوس المقابل لها $BK$',
                      explain: ex(CIR, [['$KÂB$ محيطية تقابل القوس $BK = 50°$', ['∠KAB', 'KB']], ['$KÂB = 50° ÷ 2$']], '$KÂB = 25°$'),
                    },
                    {
                      q: '$AB̂K =$',
                      choices: ['$65°$', '$25°$', '$75°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$AB̂K = 180° − (90° + 25°)$', '$= 65°$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $NOBK$ رباعي دائري، وعيّن مركز الدائرة المارة برؤوسه.',
                  steps: [
                    {
                      q: 'في الرباعي $NOBK$ :',
                      choices: ['$NÔB = 90°$ و $NK̂B = 90°$', '$NÔB = 90°$ و $NK̂B = 65°$', '$NÔB = 130°$ و $NK̂B = 50°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$N$ على $[OC]$ و $[OC] ⊥ [OB]$ ، و $N$ على $[AK]$ فـ $NK̂B = AK̂B = 90°$',
                      explain: ex(CIR, [['$NÔB = 90°$ لأن القطرين متعامدان', ['∠NOB']], ['$NK̂B = AK̂B = 90°$', ['∠AKB']]]),
                    },
                    {
                      q: 'إذن $NOBK$ رباعي دائري لأن:',
                      choices: ['فيه زاويتان متقابلتان متكاملتان', 'فيه زاويتان متجاورتان متساويتان', 'أضلاعه متساوية'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$90° + 90° = 180°$ ، و $Ô$ و $K̂$ متقابلتان في الرباعي.',
                      explain: { kind: 'lines', lines: ['$NÔB + NK̂B = 90° + 90° = 180°$', 'زاويتان متقابلتان متكاملتان', '$NOBK$ رباعي دائري'] },
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[NB]$', 'النقطة $O$', 'منتصف $[OK]$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'المثلثان $NOB$ و $NKB$ قائمان ووترهما المشترك $[NB]$ قطر في الدائرة المارة برؤوسهما.',
                      explain: ex(CIR, [['$NOB$ قائم في $O$ ووتره $[NB]$', ['∠NOB']], ['$NKB$ قائم في $K$ ووتره $[NB]$', ['∠AKB']]], 'المركز منتصف $[NB]$'),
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
          lessons: ['alg-6-1', 'alg-6-2'],
          items: [
            {
              kind: 'tree',
              page: 104,
              exam: { year: 2019, q: 'التمرين الرابع – إدلب' },
              q: 'في الشكل المجاور دولاب متجانس مقسّم إلى ستة أقسام متساوية، وكتب عليها الأرقام $3 , 3 , 2 , 2 , 2 , 1$ ، ندوّر هذا الدولاب ونقرأ الرقم الذي يستقر عنده المؤشر. ارسم التمثيل الشجري للتجربة وزوّد فروعها بالاحتمالات الممكنة.',
              tree: [
                { label: '$1$', p: '$1/6$' },
                { label: '$2$', p: '$3/6$' },
                { label: '$3$', p: '$2/6$' },
              ],
              tiles: ['$1/6$', '$3/6$', '$2/6$', '$4/6$', '$5/6$'],
              mark: 20,
              why: 'الأقسام متساوية، فاحتمال الرقم = عدد أقسامه ÷ $6$',
              explain: { kind: 'lines', lines: ['النتائج الممكنة: $1$ ، $2$ ، $3$ ، لكل رقم فرع', 'الرقم $1$ في قسم واحد ⇒ $1/6$', 'الرقم $2$ في ثلاثة أقسام ⇒ $3/6$', 'الرقم $3$ في قسمين ⇒ $2/6$', 'المجموع $6/6 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 104,
              exam: { year: 2019, q: 'التمرين الرابع – إدلب' },
              q: 'في الشكل المجاور دولاب متجانس مقسّم إلى ستة أقسام متساوية، وكتب عليها الأرقام $3 , 3 , 2 , 2 , 2 , 1$ ، ندوّر هذا الدولاب ونقرأ الرقم الذي يستقر عنده المؤشر والمطلوب:',
              parts: [
                {
                  q: 'إذا كان $A$ حدث: ظهور رقم أصغر تماماً من $3$ ، احسب $P(A)$',
                  steps: [
                    {
                      q: '$P(A) = $',
                      choices: ['$1/6 + 3/6 = 4/6$', '$1/6 × 3/6 = 3/36$', '$2/6$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'الرقمان الأصغر تماماً من $3$ هما $1$ و $2$ ، فنجمع احتماليهما.',
                      explain: { kind: 'lines', lines: ['$P(1) = 1/6$ ، $P(2) = 3/6$', '$P(A) = P(1) + P(2)$', '$= 1/6 + 3/6 = 4/6$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $P(Ā)$ : $Ā$ الحدث المعاكس للحدث $A$',
                  steps: [
                    {
                      q: '$P(Ā) = $',
                      choices: ['$1 − 4/6 = 2/6$', '$4/6$', '$1 + 4/6 = 10/6$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: '$P(Ā) = 1 − P(A)$',
                      explain: { kind: 'lines', lines: ['$P(Ā) = 1 − 4/6$', '$= 2/6$', 'تحقق: $Ā$ هو ظهور $3$ ، و $P(3) = 2/6$'] },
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
          lessons: ['geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 9,
              figure: IDL,
              exam: { year: 2019, q: 'التمرين الخامس – إدلب' },
              q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $B$ فيه: $AB = 4$ ، $AC = 6$ ، $DE = 2$',
              parts: [
                {
                  q: 'احسب $sin Ĉ$',
                  steps: [
                    {
                      q: '$sin Ĉ = $',
                      choices: ['$2/3$', '$3/2$', '$1/3$', '$√5/3$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'في $ABC$ : $sin C = AB/AC$ (المقابل على الوتر).',
                      explain: ex(IDL, [['المقابلة للزاوية $C$ في $ABC$ : $AB = 4$', ['∠C', 'AB']], ['الوتر: $AC = 6$', ['AE', 'EC']], ['$sin C = 4/6$']], '$sin C = 2/3$'),
                    },
                  ],
                },
                {
                  q: 'باستعمال النسب المثلثية، احسب طول $CD$',
                  steps: [
                    {
                      q: 'في المثلث $DEC$ القائم في $E$ :',
                      choices: ['$sin C = DE/CD$', '$sin C = CE/CD$', '$sin C = DE/CE$', '$sin C = CD/DE$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'في $DEC$ : المقابلة للزاوية $C$ هي $DE$ والوتر $CD$',
                      explain: ex(IDL, [['المثلث $DEC$ قائم في $E$', ['∠E']], ['المقابلة للزاوية $C$ : $DE$', ['∠C', 'DE']], ['الوتر: $CD$', ['DC']]], '$sin C = DE/CD$'),
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$2/3 = 2/CD$', '$2/3 = CD/2$', '$3/2 = 2/CD$', '$2/3 = 2/CE$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'الزاوية $C$ نفسها في المثلثين، فلها الجيب نفسه $2/3$',
                      explain: { kind: 'lines', lines: ['$sin C = 2/3$ و $DE = 2$', '$2/3 = 2/CD$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$CD = 3$', '$CD = 4/3$', '$CD = 1$', '$CD = 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'جداء الطرفين = جداء الوسطين.',
                      explain: { kind: 'lines', lines: ['$2/3 = 2/CD$', '$2 × CD = 3 × 2$', '$CD = 3$'] },
                    },
                  ],
                },
                {
                  q: 'احسب طول $EC$',
                  steps: [
                    {
                      q: 'في المثلث $DEC$ القائم في $E$ (فيثاغورث):',
                      choices: ['$EC² = CD² − DE²$', '$EC² = CD² + DE²$', '$EC = CD − DE$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الوتر $CD$ ، فمربع الضلع القائمة = مربع الوتر − مربع الضلع الأخرى.',
                      explain: ex(IDL, [['$DEC$ قائم في $E$ ووتره $CD$', ['∠E', 'DC']], ['$CD² = DE² + EC²$']], '$EC² = CD² − DE²$'),
                    },
                    {
                      q: '$EC =$',
                      choices: ['$√5$', '$√13$', '$1$', '$5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$EC² = 5$ ، والطول موجب.',
                      explain: { kind: 'lines', lines: ['$EC² = 3² − 2²$', '$= 9 − 4 = 5$', '$EC = √5$'] },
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
          lessons: ['alg-4-2', 'alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 69,
              exam: { year: 2019, q: 'المسألة الأولى – إدلب' },
              q: 'ليكن $(d)$ ، $(Δ)$ مستقيمان معادلتاهما على التوالي:\n$d: y = −2x + 2$\n$Δ: y = −x$\nوالمطلوب:',
              parts: [
                {
                  q: '1) تحقّق أيّ النقطتين $(2, −2)$ ، $(−1, 1)$ تنتمي إلى المستقيم $(d)$ وأيّها لا تنتمي.',
                  steps: [
                    {
                      q: 'نعوّض $x = 2$ : $−2 × 2 + 2 =$',
                      choices: ['$−2$', '$−6$', '$2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نعوّض الفاصلة في المعادلة ونقارن الناتج بالترتيب.',
                      explain: { kind: 'lines', lines: ['$−2 × 2 = −4$', '$−4 + 2 = −2$'] },
                    },
                    {
                      q: 'الترتيب $−2$ والناتج $−2$ ، إذن $(2, −2)$ :',
                      choices: ['تنتمي إلى $(d)$', 'لا تنتمي إلى $(d)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'إحداثيتاها تحققان معادلة $(d)$',
                      explain: { kind: 'graph', graph: { lines: [LD], points: [{ x: 2, y: -2 }] }, steps: ['$−2 = −2$ محققة'], result: '$(2, −2)$ تنتمي إلى $(d)$' },
                    },
                    {
                      q: 'نعوّض $x = −1$ : $−2 × (−1) + 2 =$',
                      choices: ['$4$', '$0$', '$1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'جداء عددين سالبين موجب: $−2 × (−1) = 2$',
                      explain: { kind: 'lines', lines: ['$−2 × (−1) = 2$', '$2 + 2 = 4$'] },
                    },
                    {
                      q: '$4 ≠ 1$ ، إذن $(−1, 1)$ :',
                      choices: ['لا تنتمي إلى $(d)$', 'تنتمي إلى $(d)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'إحداثيتاها لا تحققان معادلة $(d)$',
                      explain: { kind: 'graph', graph: { lines: [LD], points: [{ x: -1, y: 4 }] }, steps: ['نقطة $(d)$ التي فاصلتها $−1$ هي $(−1, 4)$'], result: '$(−1, 1)$ لا تنتمي إلى $(d)$' },
                    },
                  ],
                },
                {
                  q: '2) حلّ جملة معادلتي المستقيمين $(Δ)$ ، $(d)$ جبرياً.',
                  steps: [
                    {
                      q: 'نعوّض $y = −x$ في معادلة $(d)$ :',
                      choices: ['$−x = −2x + 2$', '$x = −2x + 2$', '$−x = 2x + 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الحل المشترك يحقق المعادلتين معاً، فنساوي عبارتي $y$',
                      explain: { kind: 'lines', lines: ['$y = −x$ و $y = −2x + 2$', '$−x = −2x + 2$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$2$', '$−2$', '$2/3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'ننقل $−2x$ إلى الطرف الأيسر فتصبح $+2x$',
                      explain: { kind: 'lines', lines: ['$−x + 2x = 2$', '$x = 2$'] },
                    },
                    {
                      q: 'الحل المشترك:',
                      choices: ['$(2, −2)$', '$(−2, 2)$', '$(2, 2)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نعوّض $x = 2$ في $y = −x$',
                      explain: { kind: 'lines', lines: ['$y = −2$', 'تحقق $d$ : $−2 × 2 + 2 = −2$', 'الحل $(2, −2)$'] },
                    },
                  ],
                },
                {
                  q: '3) إذا كانت $A$ نقطة تقاطع $d$ مع محور الفواصل و $B$ نقطة تقاطع $d$ مع محور التراتيب، جد إحداثيات كلٍّ من $A$ و $B$.',
                  steps: [
                    {
                      q: 'نقطة تقاطع $(d)$ مع محور الفواصل نعوّض فيها:',
                      choices: ['$y = 0$', '$x = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'كل نقطة من محور الفواصل ترتيبها $0$',
                      explain: { kind: 'lines', lines: ['محور الفواصل: $y = 0$', '$0 = −2x + 2$'] },
                    },
                    {
                      q: '$−2x + 2 = 0$ ومنه:',
                      choices: ['$A(1, 0)$', '$A(0, 1)$', '$A(−1, 0)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$−2x = −2$ ومنه $x = 1$',
                      explain: { kind: 'graph', steps: ['$−2x = −2$', '$x = 1$'], graph: { lines: [LD], points: [{ x: 1, y: 0, label: 'A' }] }, result: '$A(1, 0)$' },
                    },
                    {
                      q: 'نقطة تقاطع $(d)$ مع محور التراتيب: $x = 0$ ومنه:',
                      choices: ['$B(0, 2)$', '$B(2, 0)$', '$B(0, −2)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'كل نقطة من محور التراتيب فاصلتها $0$',
                      explain: {
                        kind: 'graph',
                        steps: ['$x = 0$ ⇒ $y = −2 × 0 + 2 = 2$'],
                        graph: { lines: [LD], points: [{ x: 1, y: 0, label: 'A' }, { x: 0, y: 2, label: 'B' }] },
                        result: '$B(0, 2)$',
                      },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              exam: { year: 2019, q: 'المسألة الأولى – إدلب' },
              q: '4) في معلم متجانس ارسم كلاً من $(Δ)$ ، $(d)$ ، واكتب إحداثيات $N$ نقطة تقاطع المستقيمين $(d)$ ، $(Δ)$.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = −2x + 2$',
                  line: LD,
                  mark: 10,
                  tag: 'method',
                  why: 'يكفي نقطتان منه: $A(1, 0)$ و $B(0, 2)$',
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = −x$',
                  line: LDel,
                  mark: 10,
                  tag: 'method',
                  why: 'يمر بالمبدأ $O(0, 0)$ وبالنقطة $(1, −1)$',
                },
                {
                  do: 'point',
                  q: 'عيّن $N$ نقطة تقاطع المستقيمين.',
                  x: 2,
                  y: -2,
                  label: 'N',
                  mark: 5,
                  tag: 'result',
                  why: 'نقطة التقاطع هي الحل المشترك $(2, −2)$ الذي وجدناه جبرياً.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [LD, LDel] },
                    steps: ['نرسم المستقيمين', 'نقرأ نقطة تقاطعهما'],
                    meet: [2, -2],
                    result: '$N(2, −2)$',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 69,
              graph: { lines: [LD], points: [{ x: 0, y: 0, label: 'O' }, { x: 1, y: 0, label: 'A' }, { x: 0, y: 2, label: 'B' }] },
              exam: { year: 2019, q: 'المسألة الأولى – إدلب' },
              q: 'في المسألة السابقة: $A(1, 0)$ و $B(0, 2)$',
              parts: [
                {
                  q: '5) احسب مساحة المثلث $OAB$',
                  steps: [
                    {
                      q: 'المثلث $OAB$ قائم في $O$ وضلعاه القائمتان:',
                      choices: ['$OA = 1$ و $OB = 2$', '$OA = 2$ و $OB = 1$', '$OA = 1$ و $AB = 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحوران متعامدان، و $A$ على محور الفواصل و $B$ على محور التراتيب.',
                      explain: { kind: 'lines', lines: ['$OA$ = فاصلة $A$ = $1$', '$OB$ = ترتيب $B$ = $2$'] },
                    },
                    {
                      q: '$S(OAB) =$',
                      choices: ['$1$', '$2$', '$1/2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مساحة المثلث القائم = نصف جداء ضلعيه القائمتين.',
                      explain: { kind: 'lines', lines: ['$S = (OA × OB) ÷ 2$', '$= (1 × 2) ÷ 2$', '$= 1$'] },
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
          lessons: ['geo-3-1', 'geo-2-1', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 42,
              figure: TWO,
              exam: { year: 2019, q: 'المسألة الثانية – إدلب' },
              q: 'في الشكل المرسوم جانباً: $C₁$ دائرة مركزها $O$ ونصف قطرها $AO = 3$ ، و $C₂$ دائرة مركزها $N$ و $AO$ قطراً فيها. الدائرتان $C₁$ و $C₂$ متماستان داخلياً في النقطة $A$ ، حيث $BA = 3√3$ و $BO = 6$ وقياس القوس $OM = 60°$ ، والمطلوب:',
              parts: [
                {
                  q: '1) أثبت أن المثلث $BAO$ قائم في $A$ ، وما نوع المثلث $AMO$',
                  steps: [
                    {
                      q: 'نقارن $BO²$ بـ $BA² + AO²$ :',
                      choices: ['$BO² = 36$ و $BA² + AO² = 27 + 9 = 36$', '$BO² = 36$ و $BA² + AO² = 9 + 9 = 18$', '$BO² = 12$ و $BA² + AO² = 36$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$(3√3)² = 9 × 3 = 27$',
                      explain: { kind: 'lines', lines: ['$BO² = 6² = 36$', '$BA² = (3√3)² = 27$ ، $AO² = 9$', '$BA² + AO² = 36$'] },
                    },
                    {
                      q: 'إذن المثلث $BAO$ قائم في $A$ حسب:',
                      choices: ['عكس مبرهنة فيثاغورث', 'مبرهنة تالس', 'خاصة المحيطية على القطر'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مربع الضلع الأطول $BO$ يساوي مجموع مربعي الضلعين الآخرين، فالزاوية المقابلة له قائمة.',
                      explain: ex(TWO, [['$BO² = BA² + AO²$', ['AB', 'BM', 'MO']], ['الزاوية المقابلة للضلع $BO$ هي $Â$', ['∠OAB']]], '$BAO$ قائم في $A$'),
                    },
                    {
                      q: 'المثلث $AMO$ :',
                      choices: ['قائم في $M$', 'قائم في $A$', 'متساوي الأضلاع'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'أحد أضلاعه $[AO]$ قطر في الدائرة $C₂$ المارة برؤوسه.',
                      explain: ex(TWO, [['$M$ على $C₂$ و $[AO]$ قطر فيها', ['AN', 'NO']], ['المحيطية $AM̂O$ تحصر القطر', ['∠AMO']]], '$AMO$ قائم في $M$'),
                    },
                  ],
                },
                {
                  q: '2) احسب قياس الزاوية $MÂO$ ، وقياس القوس $KD$',
                  steps: [
                    {
                      q: '$MÂO =$',
                      choices: ['$30°$', '$60°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في $C₂$ : $MÂO$ محيطية تساوي نصف قياس القوس المقابل لها $OM$',
                      explain: ex(TWO, [['$MÂO$ محيطية في $C₂$ تقابل القوس $OM = 60°$', ['∠MAO', 'MO']], ['$MÂO = 60° ÷ 2$']], '$MÂO = 30°$'),
                    },
                    {
                      q: 'قياس القوس $KD$ :',
                      choices: ['$60°$', '$30°$', '$15°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في $C₁$ : الزاوية المحيطية $KÂD$ تقابل القوس $KD$ ، فقياسه ضعف قياسها.',
                      explain: ex(TWO, [['$KÂD = MÂO = 30°$ محيطية في $C₁$', ['∠MAO']], ['القوس $KD = 2 × 30°$', ['∠KOD']]], 'القوس $KD = 60°$'),
                    },
                  ],
                },
                {
                  q: '3) أثبت أن $MN ∥ KO$ واكتب النسب الثلاث للمثلثين $ANM$ ، $AOK$',
                  steps: [
                    {
                      q: 'نقارن $MN̂O$ و $KÔD$ :',
                      choices: ['$MN̂O = KÔD = 60°$ في وضع تناظر', '$MN̂O = 60°$ و $KÔD = 30°$', '$MN̂O = KÔD = 30°$ متبادلتان'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'كلٌّ منهما زاوية مركزية تساوي قياس قوسها: القوس $OM$ في $C₂$ والقوس $KD$ في $C₁$',
                      explain: ex(TWO, [['$MN̂O$ مركزية في $C₂$ تقابل القوس $OM = 60°$', ['∠MNO']], ['$KÔD$ مركزية في $C₁$ تقابل القوس $KD = 60°$', ['∠KOD']], ['الزاويتان في وضع تناظر بالنسبة إلى المستقيم $(AD)$']], '$(MN) ∥ (KO)$'),
                    },
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$AN/AO = AM/AK = NM/OK$', '$AN/AK = AM/AO = NM/OK$', '$AN/NO = AM/MK = NM/OK$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مبرهنة النسب الثلاث: $N$ على $[AO]$ و $M$ على $[AK]$ و $(NM) ∥ (OK)$',
                      explain: ex(TWO, [['المثلث الصغير $ANM$', ['AN', 'AM', 'MN']], ['المثلث الكبير $AOK$', ['AN', 'NO', 'AM', 'MK', 'OK']]], '$AN/AO = AM/AK = NM/OK$'),
                    },
                  ],
                },
                {
                  q: '4) إذا علمت أن $S′$ مساحة المثلث $AMN$ تساوي $9√3/16$ ، احسب $S$ مساحة المثلث $AKO$',
                  steps: [
                    {
                      q: 'نسبة التشابه $k = AN/AO =$',
                      choices: ['$1/2$', '$2$', '$1/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$N$ مركز $C₂$ فهو منتصف قطرها $[AO]$',
                      explain: { kind: 'lines', lines: ['$AN = 3 ÷ 2 = 3/2$', '$k = (3/2) ÷ 3$', '$k = 1/2$'] },
                    },
                    {
                      q: 'العلاقة بين المساحتين:',
                      choices: ['$S′/S = k² = 1/4$', '$S′/S = k = 1/2$', '$S/S′ = 1/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نسبة مساحتي مثلثين متشابهين تساوي مربع نسبة التشابه.',
                      explain: { kind: 'lines', lines: ['المثلثان $AMN$ و $AKO$ متشابهان', '$S′/S = k²$', '$= (1/2)² = 1/4$'] },
                    },
                    {
                      q: '$S =$',
                      choices: ['$9√3/4$', '$9√3/8$', '$9√3/64$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$S = 4 × S′$',
                      explain: { kind: 'lines', lines: ['$S = 4 × 9√3/16$', '$= 36√3/16$', '$= 9√3/4$'] },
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
