import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2019 — ريف دمشق، PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 37 – 40 (الأسئلة ص 37 – 38).
// لا يوجد سلّم رسمي: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية على نمط السلّم.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100

/** دائرة مرسومة على الكرة بالمنظور (من geo-4-2): الجزء الخلفي متقطّع */
const ring = (k: string, cx: number, cy: number, a: number, b: number, back: (t: number) => boolean, color?: string, n = 28) => {
  const points: Pt[] = []
  const segments: Sg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${k}${i}`, x: r2(cx + a * Math.cos(t)), y: r2(cy + b * Math.sin(t)), hide: true })
  }
  for (let i = 0; i < n; i++) segments.push({ from: `${k}${i}`, to: `${k}${(i + 1) % n}`, dashed: back((2 * Math.PI * (i + 0.5)) / n), color })
  return { points, segments }
}
const withRings = (f: Figure, ...rings: { points: Pt[]; segments: Sg[] }[]): Figure => ({
  ...f,
  points: [...f.points, ...rings.flatMap((r) => r.points)],
  segments: [...(f.segments ?? []), ...rings.flatMap((r) => r.segments)],
})

// ---------- الأشكال ----------

/** س2: كرة مركزها O ، [NS] و [AB] قطران فيها (figExamNSAB من geo-4-2) */
const SPHERE: Figure = withRings(
  {
    points: [
      { id: 'O', x: 0, y: 0, at: 'se' },
      { id: 'N', x: 0, y: 5, at: 'n' },
      { id: 'S', x: 0, y: -5, at: 's' },
      { id: 'A', x: -2.87, y: -0.98, at: 'sw' },
      { id: 'B', x: 2.87, y: 0.98, at: 'ne' },
    ],
    segments: [
      { from: 'N', to: 'S', dashed: true },
      { from: 'A', to: 'B', dashed: true },
    ],
    circles: [{ center: 'O', r: 5 }],
  },
  ring('e', 0, 0, 5, 1.2, (t) => Math.sin(t) > 0),
  ring('m', 0, 0, 1.6, 5, (t) => Math.cos(t) > 0, '#3c8d5a'),
)

/** التمرين الثالث: الدائرة C مركزها O ، ∠KLJ = 50° ، I منتصف القوس KJ (FRD من geo-3-1) */
const FRD: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'L', x: 0, y: 3, at: 'n' },
    { id: 'K', x: -2.3, y: -1.93, at: 'sw' },
    { id: 'J', x: 2.3, y: -1.93, at: 'se' },
    { id: 'I', x: 0, y: -3, at: 's' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'L', to: 'K' },
    { from: 'L', to: 'J' },
    { from: 'K', to: 'J' },
    { from: 'K', to: 'I' },
    { from: 'I', to: 'J' },
    { from: 'O', to: 'I' },
    { from: 'O', to: 'J' },
  ],
  angles: [
    { at: 'L', from: 'K', to: 'J', label: '50°' },
    { at: 'O', from: 'I', to: 'J' },
    { at: 'K', from: 'J', to: 'I' },
    { at: 'J', from: 'I', to: 'K' },
    { at: 'I', from: 'K', to: 'J' },
  ],
}

/** التمرين الخامس: ABC قائم في B */
const ABC: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 5.2, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 1.73, at: 'n' },
  ],
  segments: [
    { from: 'B', to: 'A', label: '√12 + √3' },
    { from: 'B', to: 'C', label: '√12 − √3' },
    { from: 'C', to: 'A' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C' },
  ],
}

/** المسألة الثانية: دائرة (O, 6) ، (AE) مماس في A ، (CD) مماس في D ، AE = 8 ، (MN) ⊥ (AE) */
const P2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 6, y: 0, at: 'e' },
    { id: 'B', x: -6, y: 0, at: 'nw' },
    { id: 'E', x: 6, y: 8, at: 'n' },
    { id: 'N', x: 3.6, y: 4.8, at: 'nw' },
    { id: 'M', x: 6, y: 4.8, at: 'e' },
    { id: 'D', x: -3.6, y: -4.8, at: 's' },
    { id: 'C', x: -10, y: 0, at: 'w' },
  ],
  circles: [{ center: 'O', r: 6 }],
  segments: [
    { from: 'C', to: 'A' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'D' },
    { from: 'C', to: 'D' },
    { from: 'M', to: 'N' },
    { from: 'E', to: 'C', dashed: true },
  ],
  angles: [
    { at: 'A', from: 'O', to: 'E', right: true },
    { at: 'D', from: 'C', to: 'O', right: true },
    { at: 'M', from: 'N', to: 'E', right: true },
    { at: 'E', from: 'A', to: 'O' },
  ],
}

const SPH_Q = 'تأمّل المجسّم المرسوم جانباً (كرة مركزها $O$ ، و $[NS]$ و $[AB]$ قطران فيها) ثم أجب بكلمة صح أو خطأ:\n'

export const paper_2019_rif_dimashq: Paper = {
  id: '2019-rif-dimashq',
  year: 2019,
  label: 'دورة 2019 — ريف دمشق',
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
              page: 7,
              mark: 15,
              exam: { year: 2019, q: 'س1 – ريف دمشق' },
              q: 'الشكل العشري للكسر $8/5$ هو:',
              options: ['$0.016$', '$1.6$', '$0.16$'],
              answer: 1,
              why: '$8/5 = 16/10 = 1.6$ ، والكسر أكبر من $1$ لأن البسط أكبر من المقام.',
              explain: { kind: 'division', n: 8, d: 5 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['geo-1-3'],
          items: [
            {
              kind: 'mcq',
              page: 11,
              mark: 15,
              exam: { year: 2019, q: 'س1 – ريف دمشق' },
              q: 'إذا كانت $x$ زاوية حادة بحيث $sin x = 2/3$ فإن قيمة $cos x$ تساوي:',
              options: ['$√5/3$', '$√2/3$', '$−√5/3$'],
              answer: 0,
              why: '$cos² x = 1 − sin² x$ ، وتجيب الزاوية الحادة موجب.',
              explain: { kind: 'lines', lines: ['$cos² x + sin² x = 1$', '$cos² x = 1 − (2/3)² = 1 − 4/9 = 5/9$', '$cos x = √5/3$ (موجب لأن $x$ حادة)'] },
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
              page: 19,
              mark: 15,
              exam: { year: 2019, q: 'س1 – ريف دمشق' },
              q: 'العدد $√54$ يساوي:',
              options: ['$3√2$', '$3√3$', '$3√6$'],
              answer: 2,
              why: '$54 = 9 × 6$ و $√9 = 3$',
              explain: { kind: 'sqrt', c: 54 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 10,
              mark: 15,
              exam: { year: 2019, q: 'س1 – ريف دمشق' },
              q: 'إذا كان $b$ قاسماً للعدد $a$ فإنّ $GCD(a, b)$ يساوي:',
              options: ['$a.b$', '$b$', '$a$'],
              answer: 1,
              why: 'خاصة (ص 10): إذا كان $b$ قاسماً للعدد $a$ فإنّ $GCD(a, b) = b$',
              explain: { kind: 'divisors', a: 12, b: 4 },
            },
          ],
        },
      ],
    },
    // ================= أولاً — السؤال الثاني =================
    {
      title: 'أولاً — السؤال الثاني: تأمّل المجسّم المرسوم جانباً ثم أجب بكلمة صح أو خطأ في كلّ مما يأتي (40 درجة)',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 67,
              figure: SPHERE,
              exam: { year: 2019, q: 'س2 – ريف دمشق' },
              q: SPH_Q + 'المجسّم الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ من الفراغ التي تحقق $OM > R$',
              answer: false,
              why: 'المجسم الكروي: $OM ≤ R$ ، أما $OM > R$ فهي النقاط خارج الكرة.',
              explain: { kind: 'lines', lines: ['السطح الكروي: $OM = R$', 'المجسم الكروي: $OM ≤ R$ (السطح وداخله)', '$OM > R$ : نقاط خارج الكرة', 'العبارة خطأ'] },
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
              figure: SPHERE,
              exam: { year: 2019, q: 'س2 – ريف دمشق' },
              q: SPH_Q + 'السطح الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ من الفراغ التي تحقق $OM = R$',
              answer: true,
              why: 'تعريف السطح الكروي: نقاط الفراغ التي بعدها عن المركز يساوي $R$',
              explain: {
                kind: 'figure',
                figure: SPHERE,
                steps: [
                  { text: 'كل نقطة من السطح الكروي بعدها عن $O$ يساوي $R$', hl: ['N', 'S', 'A', 'B'] },
                  { text: '$ON = OS = OA = OB = R$', hl: ['NS', 'AB'] },
                ],
                result: 'السطح الكروي: $OM = R$ ، العبارة صح',
              },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 69,
              figure: SPHERE,
              exam: { year: 2019, q: 'س2 – ريف دمشق' },
              q: SPH_Q + 'الرباعي $ANBS$ متوازي أضلاع.',
              answer: true,
              why: 'قطراه $[AB]$ و $[NS]$ متناصفان في المركز $O$',
              explain: {
                kind: 'figure',
                figure: SPHERE,
                steps: [
                  { text: '$O$ منتصف القطر $[NS]$', hl: ['NS', 'O'] },
                  { text: '$O$ منتصف القطر $[AB]$', hl: ['AB', 'O'] },
                  { text: 'رباعي قطراه متناصفان متوازي أضلاع' },
                ],
                result: '$ANBS$ متوازي أضلاع ، العبارة صح',
              },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 67,
              figure: SPHERE,
              exam: { year: 2019, q: 'س2 – ريف دمشق' },
              q: SPH_Q + 'حجم الكرة يُعطى بالعلاقة $v = 4π/3 R³$',
              answer: true,
              why: 'دستور حجم كرة نصف قطرها $R$ : $V = 4/3 πR³$',
              explain: { kind: 'lines', lines: ['$V = 4/3 πR³$', '$4π/3 R³$ هي العبارة نفسها', 'العبارة صح'] },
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
          lessons: ['alg-2-2', 'alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 33,
              exam: { year: 2019, q: 'التمرين الأول – ريف دمشق' },
              q: 'لتكن العبارة $A = (x − 3)² + 5(x − 3)$ والمطلوب:',
              parts: [
                {
                  q: 'انشر العبارة $A$ واختزلها.',
                  steps: [
                    {
                      q: '$(x − 3)² = $',
                      choices: ['$x² − 6x + 9$', '$x² − 9$', '$x² + 9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مطابقة مربع الفرق: $(a − b)² = a² − 2ab + b²$',
                      explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$3$', terms: ['$x²$', '$6x$', '$9$'] },
                    },
                    {
                      q: '$5(x − 3) = $',
                      choices: ['$5x − 15$', '$5x − 3$', '$5x + 15$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نضرب $5$ بكل حد داخل القوس.',
                      explain: { kind: 'lines', lines: ['$5 × x − 5 × 3$', '$= 5x − 15$'] },
                    },
                    {
                      q: 'بعد الاختزال:',
                      choices: ['$A = x² − x − 6$', '$A = x² − x + 24$', '$A = x² + 11x − 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$−6x + 5x = −x$ و $9 − 15 = −6$',
                      explain: { kind: 'lines', lines: ['$A = x² − 6x + 9 + 5x − 15$', '$A = x² − x − 6$'] },
                    },
                  ],
                },
                {
                  q: 'حلّل $A$ إلى جداء عاملين، ثم حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: 'العامل المشترك $(x − 3)$ :',
                      choices: ['$A = (x − 3)(x + 2)$', '$A = (x − 3)(x + 5)$', '$A = (x − 3)(x − 8)$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نخرج $(x − 3)$ عاملاً مشتركاً: $(x − 3) + 5 = x + 2$',
                      explain: { kind: 'lines', lines: ['$A = (x − 3)(x − 3) + 5(x − 3)$', '$= (x − 3)[(x − 3) + 5]$', '$= (x − 3)(x + 2)$'] },
                    },
                    {
                      q: '$A = 0$ تعني:',
                      choices: ['$x − 3 = 0$ أو $x + 2 = 0$', '$x − 3 = 0$ و $x + 2 = 0$ معاً', '$x² − x = 6$ فلا حل'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'خاصة الجداء الصفري: الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$(x − 3)(x + 2) = 0$', '$x − 3 = 0$ أو $x + 2 = 0$'] },
                    },
                    {
                      q: 'حلول المعادلة:',
                      choices: ['$x = 3$ أو $x = −2$', '$x = −3$ أو $x = 2$', '$x = 3$ فقط'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نحل كل معادلة من الدرجة الأولى.',
                      explain: { kind: 'lines', lines: ['$x − 3 = 0$ ⇒ $x = 3$', '$x + 2 = 0$ ⇒ $x = −2$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        // ---------- التمرين الثاني ----------
        {
          title: 'التمرين الثاني',
          marks: 60,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 55,
              exam: { year: 2019, q: 'التمرين الثاني – ريف دمشق' },
              q: 'لدينا المتراجحة: $2x − 7 ≥ 3$ والمطلوب:',
              parts: [
                {
                  q: 'تحقّق أيّ الأعداد $1/2$ ، $6$ ، $−2$ حلاً للمتراجحة وأيّها ليس حلاً لها.',
                  steps: [
                    {
                      q: 'من أجل $x = 1/2$ :',
                      choices: ['$−6 ≥ 3$ خطأ ، فالعدد $1/2$ ليس حلاً', '$−6 ≥ 3$ ، فالعدد $1/2$ حلّ', '$−5 ≥ 3$ خطأ ، فالعدد $1/2$ ليس حلاً'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$2 × 1/2 − 7 = 1 − 7 = −6$',
                      explain: { kind: 'lines', lines: ['$2 × 1/2 − 7 = 1 − 7$', '$= −6$', '$−6 ≥ 3$ خطأ', 'العدد $1/2$ ليس حلاً'] },
                    },
                    {
                      q: 'من أجل $x = 6$ :',
                      choices: ['$5 ≥ 3$ صحيحة ، فالعدد $6$ حلّ', '$5 ≥ 3$ ، فالعدد $6$ ليس حلاً', '$19 ≥ 3$ صحيحة ، فالعدد $6$ حلّ'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$2 × 6 − 7 = 12 − 7 = 5$',
                      explain: { kind: 'lines', lines: ['$2 × 6 − 7 = 12 − 7$', '$= 5$', '$5 ≥ 3$ صحيحة', 'العدد $6$ حلّ'] },
                    },
                    {
                      q: 'من أجل $x = −2$ :',
                      choices: ['$−11 ≥ 3$ خطأ ، فالعدد $−2$ ليس حلاً', '$−11 ≥ 3$ ، فالعدد $−2$ حلّ', '$−3 ≥ 3$ خطأ ، فالعدد $−2$ ليس حلاً'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$2 × (−2) − 7 = −4 − 7 = −11$',
                      explain: { kind: 'lines', lines: ['$2 × (−2) − 7 = −4 − 7$', '$= −11$', '$−11 ≥ 3$ خطأ', 'العدد $−2$ ليس حلاً'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة، ثم مثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نضيف $7$ إلى الطرفين:',
                      choices: ['$2x ≥ 10$', '$2x ≥ −4$', '$2x ≤ 10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إضافة العدد نفسه إلى الطرفين لا تغيّر اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x − 7 + 7 ≥ 3 + 7$', '$2x ≥ 10$'] },
                    },
                    {
                      q: 'حلول المتراجحة:',
                      choices: ['$x ≥ 5$', '$x ≤ 5$', '$x ≥ 20$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نقسم على $2$ وهو موجب فلا يتغير الاتجاه.',
                      explain: { kind: 'lines', lines: ['$2x ≥ 10$', '$x ≥ 10/2$', '$x ≥ 5$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 55,
              exam: { year: 2019, q: 'التمرين الثاني – ريف دمشق' },
              q: 'مثّل حلول المتراجحة $x ≥ 5$ على مستقيم الأعداد.',
              at: 5,
              op: '≥',
              marks: [4, 3, 3],
              lines: ['$2x − 7 ≥ 3$', '$2x ≥ 10$', '$x ≥ 5$'],
            },
          ],
        },
        // ---------- التمرين الثالث ----------
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['geo-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: FRD,
              exam: { year: 2019, q: 'التمرين الثالث – ريف دمشق' },
              q: 'في الشكل المجاور، الدائرة $C$ مركزها $O$ ، فيها $∠KLJ = 50°$ ، $I$ منتصف القوس $KJ$ ، المطلوب:',
              parts: [
                {
                  q: 'احسب قياس القوس $KJ$ وقياس الزاوية $∠IOJ$',
                  steps: [
                    {
                      q: 'المحيطية $∠KLJ$ تقابل القوس $KJ$ ، إذن القوس $KJ$ = ',
                      choices: ['$2 × 50° = 100°$', '$1/2 × 50° = 25°$', '$50°$', '$180° − 50° = 130°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'method',
                      why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                      explain: {
                        kind: 'figure',
                        figure: FRD,
                        steps: [
                          { text: '$∠KLJ$ محيطية تقابل القوس $KJ$', hl: ['∠KLJ'] },
                          { text: '$∠KLJ = 1/2$ القوس $KJ$' },
                        ],
                        result: 'القوس $KJ = 2 × 50° = 100°$',
                      },
                    },
                    {
                      q: '$∠IOJ = $',
                      choices: ['$50°$', '$100°$', '$25°$', '$130°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: '$I$ منتصف القوس $KJ$ ، والمركزية تقاس بالقوس المقابل لها.',
                      explain: {
                        kind: 'figure',
                        figure: FRD,
                        steps: [
                          { text: '$I$ منتصف القوس $KJ$: القوس $IJ = 1/2 × 100° = 50°$', hl: ['I'] },
                          { text: '$∠IOJ$ مركزية تقابل القوس $IJ$', hl: ['∠IOJ'] },
                        ],
                        result: '$∠IOJ = 50°$',
                      },
                    },
                  ],
                },
                {
                  q: 'احسب قياسات زوايا المثلث $KIJ$',
                  steps: [
                    {
                      q: '$∠IKJ = $',
                      choices: ['$25°$', '$50°$', '$100°$', '$130°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: 'محيطية تقابل القوس $IJ$ الذي قياسه $50°$',
                      explain: {
                        kind: 'figure',
                        figure: FRD,
                        steps: [
                          { text: '$∠IKJ$ محيطية تقابل القوس $IJ = 50°$', hl: ['∠JKI'] },
                          { text: '$∠IKJ = 1/2 × 50°$' },
                        ],
                        result: '$∠IKJ = 25°$',
                      },
                    },
                    {
                      q: '$∠IJK = $',
                      choices: ['$25°$', '$50°$', '$65°$', '$130°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: 'محيطية تقابل القوس $KI$ الذي قياسه $50°$',
                      explain: {
                        kind: 'figure',
                        figure: FRD,
                        steps: [
                          { text: '$∠IJK$ محيطية تقابل القوس $KI = 50°$', hl: ['∠IJK'] },
                          { text: '$∠IJK = 1/2 × 50°$' },
                        ],
                        result: '$∠IJK = 25°$',
                      },
                    },
                    {
                      q: '$∠KIJ = $',
                      choices: ['$130°$', '$50°$', '$100°$', '$155°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: 'مجموع قياسات زوايا المثلث $180°$',
                      explain: {
                        kind: 'figure',
                        figure: FRD,
                        steps: [{ text: '$∠KIJ = 180° − (25° + 25°)$', hl: ['∠KIJ'] }],
                        result: '$∠KIJ = 130°$',
                      },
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
              page: 101,
              exam: { year: 2019, q: 'التمرين الرابع – ريف دمشق' },
              q: 'يحوي كيس $7$ كرات متماثلة رُقّمت بالأرقام الآتية: $5, 5, 5, 4, 2, 1, 1$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. ارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$1$', p: '$2/7$' },
                { label: '$2$', p: '$1/7$' },
                { label: '$4$', p: '$1/7$' },
                { label: '$5$', p: '$3/7$' },
              ],
              tiles: ['$2/7$', '$1/7$', '$3/7$', '$1/4$', '$4/7$'],
              mark: 20,
              why: 'احتمال كل رقم = عدد الكرات التي تحمله ÷ $7$',
              explain: { kind: 'lines', lines: ['الأرقام المختلفة على الكرات: $1$ ، $2$ ، $4$ ، $5$ ، لكل رقم فرع', '$1$ : كرتان ⇒ $2/7$ ، $2$ : كرة ⇒ $1/7$', '$4$ : كرة ⇒ $1/7$ ، $5$ : $3$ كرات ⇒ $3/7$', 'المجموع $7/7 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 101,
              exam: { year: 2019, q: 'التمرين الرابع – ريف دمشق' },
              q: 'يحوي كيس $7$ كرات متماثلة رُقّمت بالأرقام الآتية: $5, 5, 5, 4, 2, 1, 1$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. المطلوب:',
              parts: [
                {
                  q: 'إذا كان $A$ حدث: سحب كرة تحمل رقماً أصغر تماماً من $4$ ، احسب $p(A)$',
                  steps: [
                    {
                      q: 'النتائج المحققة للحدث $A$ :',
                      choices: ['$1$ و $2$', '$1$ و $2$ و $4$', '$5$ فقط'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '«أصغر تماماً من $4$» لا تشمل $4$',
                      explain: { kind: 'lines', lines: ['الأرقام الأصغر تماماً من $4$ : $1$ ، $2$', '$P(A) = P(1) + P(2)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$3/7$', '$4/7$', '$2/7$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$2/7 + 1/7$',
                      explain: { kind: 'lines', lines: ['$P(A) = 2/7 + 1/7$', '$P(A) = 3/7$'] },
                    },
                  ],
                },
                {
                  q: 'عيّن وسيط العيّنة $1, 1, 2, 4, 5, 5, 5$',
                  steps: [
                    {
                      q: 'عدد المفردات $7$ فردي، فالوسيط المفردة التي ترتيبها:',
                      choices: ['$4$', '$3$', '$3$ و $4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$2n + 1 = 7$ فـ $n + 1 = 4$',
                      explain: { kind: 'lines', lines: ['$2n + 1 = 7$', '$n = 3$', 'الوسيط المفردة ذات الترتيب $n + 1 = 4$'] },
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$M = 4$', '$M = 5$', '$M = 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'العينة مرتبة تصاعدياً، والمفردة الرابعة $4$',
                      explain: { kind: 'lines', lines: ['$1, 1, 2, 4, 5, 5, 5$', 'المفردة الرابعة $4$', '$M = 4$'] },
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
          lessons: ['alg-1-4', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 9,
              figure: ABC,
              exam: { year: 2019, q: 'التمرين الخامس – ريف دمشق' },
              q: 'في الشكل المجاور $ABC$ مثلث قائم في $B$ حيث $AB = √12 + √3$ و $BC = √12 − √3$ ، والمطلوب:',
              parts: [
                {
                  q: 'اكتب كلاً من $AB$ و $BC$ بالشكل $a√3$',
                  steps: [
                    {
                      q: 'نكتب $√12$ بالشكل $a√3$ :',
                      choices: ['$√12 = 2√3$', '$√12 = 4√3$', '$√12 = 3√2$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '$12 = 4 × 3$ و $√4 = 2$',
                      explain: { kind: 'sqrt', c: 12 },
                    },
                    {
                      q: '$AB = √12 + √3 = $',
                      choices: ['$3√3$', '$√15$', '$2√3$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$2√3 + √3 = (2 + 1)√3$',
                      explain: { kind: 'lines', lines: ['$AB = 2√3 + √3$', '$= (2 + 1)√3$', '$AB = 3√3$'] },
                    },
                    {
                      q: '$BC = √12 − √3 = $',
                      choices: ['$√3$', '$3$', '$√9$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$2√3 − √3 = (2 − 1)√3$',
                      explain: { kind: 'lines', lines: ['$BC = 2√3 − √3$', '$= (2 − 1)√3$', '$BC = √3$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $tan A$ واكتبه بأبسط شكل، ثم احسب $AC$',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $B$ :',
                      choices: ['$tan A = BC/AB$', '$tan A = AB/BC$', '$tan A = BC/AC$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الظل = المقابلة ÷ المجاورة: المقابلة للزاوية $A$ هي $BC$ والمجاورة $AB$',
                      explain: {
                        kind: 'figure',
                        figure: ABC,
                        steps: [
                          { text: 'المقابلة للزاوية $A$ : $BC$', hl: ['∠BAC', 'BC'] },
                          { text: 'المجاورة للزاوية $A$ : $AB$', hl: ['BA'] },
                        ],
                        result: '$tan A = BC/AB$',
                      },
                    },
                    {
                      q: '$tan A = $',
                      choices: ['$1/3$', '$3$', '$1/√10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نختصر $√3$ من البسط والمقام.',
                      explain: { kind: 'lines', lines: ['$tan A = √3/(3√3)$', '$tan A = 1/3$'] },
                    },
                    {
                      q: 'مبرهنة فيثاغورث في المثلث $ABC$ القائم في $B$ :',
                      choices: ['$AC² = AB² + BC² = 27 + 3$', '$AC² = AB² − BC² = 27 − 3$', '$AC = AB + BC = 4√3$'],
                      answer: 0,
                      mark: 8,
                      tag: 'sub',
                      why: '$[AC]$ الوتر لأنه يقابل الزاوية القائمة، و $(3√3)² = 27$',
                      explain: { kind: 'lines', lines: ['$AC² = AB² + BC²$', '$(3√3)² = 9 × 3 = 27$', '$(√3)² = 3$', '$AC² = 27 + 3 = 30$'] },
                    },
                    {
                      q: '$AC = $',
                      choices: ['$√30$', '$30$', '$2√6$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$30$ لا يقبل القسمة على مربع كامل غير $1$',
                      explain: { kind: 'lines', lines: ['$AC² = 30$', '$AC = √30$'] },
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
          lessons: ['alg-5-1', 'alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 81,
              exam: { year: 2019, q: 'المسألة الأولى – ريف دمشق' },
              q: 'ليكن $f$ التابع المعرّف بالعلاقة: $f(x) = 2x + 3$ ، $Δ$ خطه البياني، والمطلوب:',
              parts: [
                {
                  q: 'جد $f(0)$ ، $f(−1)$',
                  steps: [
                    {
                      q: '$f(0) = $',
                      choices: ['$3$', '$5$', '$0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 0$',
                      explain: { kind: 'lines', lines: ['$f(0) = 2 × 0 + 3$', '$= 3$'] },
                    },
                    {
                      q: '$f(−1) = $',
                      choices: ['$1$', '$5$', '$−5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = −1$ : $−2 + 3$',
                      explain: { kind: 'lines', lines: ['$f(−1) = 2 × (−1) + 3$', '$= −2 + 3$', '$= 1$'] },
                    },
                  ],
                },
                {
                  q: 'جد قيم $x$ التي تجعل $f(x) = −1$',
                  steps: [
                    {
                      q: 'نحل المعادلة:',
                      choices: ['$2x + 3 = −1$', '$2 × (−1) + 3$', '$2x + 3 = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نبحث عن السابقة: العدد الذي صورته $−1$',
                      explain: { kind: 'lines', lines: ['$f(x) = −1$', '$2x + 3 = −1$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x = −2$', '$x = 1$', '$x = 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$2x = −4$',
                      explain: { kind: 'lines', lines: ['$2x + 3 = −1$', '$2x = −4$', '$x = −2$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ جبرياً جملة المعادلتين: $Δ: y = 2x + 3$ ، $d: y − x = 1$',
                  steps: [
                    {
                      q: 'نعوّض $y = 2x + 3$ في المعادلة الثانية:',
                      choices: ['$(2x + 3) − x = 1$', '$(2x + 3) + x = 1$', '$2x + 3 = 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'طريقة التعويض: نضع عبارة $y$ مكانها.',
                      explain: { kind: 'lines', lines: ['$y − x = 1$', '$(2x + 3) − x = 1$', '$x + 3 = 1$'] },
                    },
                    {
                      q: 'حل الجملة:',
                      choices: ['$(−2, −1)$', '$(−1, −2)$', '$(2, 7)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(2, 7)$ تحقق $Δ$ فقط.',
                      explain: { kind: 'lines', lines: ['$x + 3 = 1$ ، $x = −2$', '$y = 2 × (−2) + 3 = −1$', 'الحل $(−2, −1)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2019, q: 'المسألة الأولى – ريف دمشق' },
              q: 'في معلم متجانس ارسم المستقيم $(Δ)$ والمستقيم $(d)$ وأوجد إحداثيات نقطة تقاطع المستقيمين $d$ و $Δ$.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = 2x + 3$',
                  line: { eq: '$Δ$', m: 2, c: 3 },
                  mark: 15,
                  why: 'نعوّض قيمتين لـ $x$ في $y = 2x + 3$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 3$', '$x = −1$ ⇒ $y = 1$'], graph: { lines: [{ eq: '$Δ: y = 2x + 3$', m: 2, c: 3 }], points: [{ x: 0, y: 3 }, { x: -1, y: 1 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y − x = 1$',
                  line: { eq: '$d$', m: 1, c: 1 },
                  mark: 15,
                  why: 'نكتب $y = x + 1$ ونعوّض قيمتين لـ $x$.',
                  explain: { kind: 'graph', steps: ['$y − x = 1$ ⇒ $y = x + 1$', '$x = 0$ ⇒ $y = 1$', '$x = −1$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$d: y = x + 1$', m: 1, c: 1 }], points: [{ x: 0, y: 1 }, { x: -1, y: 0 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة التقاطع',
                  x: -2,
                  y: -1,
                  mark: 10,
                  why: 'نقطة التقاطع هي حل الجملة نفسه.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$Δ: y = 2x + 3$', m: 2, c: 3 }, { eq: '$d: y = x + 1$', m: 1, c: 1 }] },
                    meet: [-2, -1],
                    result: 'نقطة التقاطع $(−2, −1)$ — ونتحقق: $2(−2) + 3 = −1$ و $−1 − (−2) = 1$',
                  },
                },
              ],
            },
          ],
        },
        // ---------- المسألة الثانية ----------
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-2-1', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              figure: P2,
              exam: { year: 2019, q: 'المسألة الثانية – ريف دمشق' },
              q: 'في الشكل المرسوم جانباً: دائرة مركزها $O$ ونصف قطرها $6$ ، $(AE)$ مماس لها في $A$ و $(CD)$ مماس لها في $D$ ، و $(MN)$ يعامد $(AE)$ و $AE = 8$ . والمطلوب:',
              parts: [
                {
                  q: 'احسب طول $OE$ ثم استنتج طول $NE$',
                  steps: [
                    {
                      q: 'المثلث $OAE$ :',
                      choices: ['قائم في $A$ لأن المماس عمودي على نصف القطر عند نقطة التماس', 'قائم في $E$', 'متساوي الساقين'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'المماس للدائرة عمودي على نصف القطر المرسوم إلى نقطة التماس.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$(AE)$ مماس في $A$', hl: ['AE'] }, { text: '$(AE) ⊥ (OA)$', hl: ['∠OAE', 'OA'] }], result: '$OAE$ قائم في $A$' },
                    },
                    {
                      q: 'من فيثاغورث: $OE = $',
                      choices: ['$10$', '$14$', '$√28$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$OE² = OA² + AE² = 36 + 64$',
                      explain: { kind: 'lines', lines: ['$OE² = OA² + AE²$', '$OE² = 6² + 8² = 36 + 64 = 100$', '$OE = 10$'] },
                    },
                    {
                      q: '$NE = $',
                      choices: ['$4$', '$10$', '$16$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$N$ على الدائرة وعلى $[OE]$ ، فـ $ON = 6$ نصف قطر.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$ON = 6$ نصف قطر', hl: ['N', 'O'] }, { text: '$NE = OE − ON = 10 − 6$' }], result: '$NE = 4$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $MN ∥ OA$ ، ثم اكتب النسب الثلاث في المثلثين $MNE$ و $AOE$ واحسب طول $NM$',
                  steps: [
                    {
                      q: '$(MN)$ و $(OA)$ :',
                      choices: ['متوازيان لأنهما عموديان على المستقيم $(AE)$', 'متعامدان', 'متقاطعان في $E$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$(MN) ⊥ (AE)$ معطى', hl: ['MN', '∠NME'] }, { text: '$(OA) ⊥ (AE)$ لأن $(AE)$ مماس', hl: ['OA', '∠OAE'] }], result: '$(MN) ∥ (OA)$' },
                    },
                    {
                      q: 'النسب الثلاث (مبرهنة النسب الثلاث):',
                      choices: ['$EN/EO = EM/EA = NM/OA$', '$EN/NO = EM/MA = NM/OA$', '$EN/EO = EA/EM = NM/OA$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'أضلاع المثلث الصغير $ENM$ على الأضلاع المقابلة في $EOA$ ، من الرأس $E$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$(MN) ∥ (OA)$', hl: ['MN', 'OA'] }, { text: '$EN/EO$', hl: ['E', 'N', 'O'] }, { text: '$EM/EA$', hl: ['AE'] }], result: '$EN/EO = EM/EA = NM/OA$' },
                    },
                    {
                      q: '$NM = $',
                      choices: ['$2.4$', '$15$', '$3.2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$4/10 = NM/6$',
                      explain: { kind: 'lines', lines: ['$EN/EO = NM/OA$', '$4/10 = NM/6$', '$NM = 6 × 4/10$', '$NM = 2.4$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $sin ∠AEO$',
                  steps: [
                    {
                      q: 'في المثلث $OAE$ القائم في $A$ :',
                      choices: ['$sin ∠AEO = OA/OE$', '$sin ∠AEO = AE/OE$', '$sin ∠AEO = OA/AE$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'الجيب = المقابل ÷ الوتر، والمقابل للزاوية $E$ هو $OA$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: 'المقابل للزاوية $∠AEO$ : $OA$', hl: ['∠AEO', 'OA'] }, { text: 'الوتر يقابل القائمة $A$ : $OE$', hl: ['O', 'E'] }], result: '$sin ∠AEO = OA/OE$' },
                    },
                    {
                      q: '$sin ∠AEO = $',
                      choices: ['$3/5$', '$4/5$', '$3/4$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$6/10$ بعد الاختزال',
                      explain: { kind: 'lines', lines: ['$sin ∠AEO = 6/10$', '$= 3/5$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $A$ ، $E$ ، $C$ ، $D$ تقع على دائرة واحدة عيّن مركزها.',
                  steps: [
                    {
                      q: 'نلاحظ أن:',
                      choices: ['$∠EAC = ∠EDC = 90°$ وتقعان في جهة واحدة من $[EC]$', '$∠EAC + ∠ECD = 180°$', '$AE = CD$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'كل من المماسين عمودي على نصف القطر عند نقطة التماس، فالزاويتان قائمتان وتنظران إلى $[EC]$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$(AE) ⊥ (AC)$ في $A$', hl: ['∠OAE'] }, { text: '$(CD) ⊥ (DE)$ في $D$', hl: ['∠CDO'] }, { text: 'الزاويتان القائمتان تنظران إلى $[EC]$', hl: ['EC'] }], result: 'النقاط $A$ ، $E$ ، $C$ ، $D$ على دائرة قطرها $[EC]$' },
                    },
                    {
                      q: 'مركز هذه الدائرة:',
                      choices: ['منتصف $[EC]$', 'النقطة $O$', 'منتصف $[AD]$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'المثلث القائم مرسوم في دائرة قطرها وتره $[EC]$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$[EC]$ وتر المثلثين القائمين $EAC$ و $EDC$', hl: ['EC'] }], result: 'المركز منتصف $[EC]$' },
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
