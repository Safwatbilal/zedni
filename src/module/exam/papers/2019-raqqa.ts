import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة الرقة، PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 65 – 68 (الأسئلة ص 65 – 66، الحل ص 67 – 68).
// لا يوجد سلّم رسمي: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية على نمط السلّم.

// ---------- أدوات رسم الكرة (من geo-4-2) ----------
type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
/** دائرة بالمنظور: قطع ناقص من نقاط مخفية، والجزء الخلفي متقطّع */
const ring = (k: string, cx: number, cy: number, a: number, b: number, n = 28) => {
  const points: Pt[] = []
  const segments: Sg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${k}${i}`, x: r2(cx + a * Math.cos(t)), y: r2(cy + b * Math.sin(t)), hide: true })
  }
  for (let i = 0; i < n; i++) segments.push({ from: `${k}${i}`, to: `${k}${(i + 1) % n}`, dashed: Math.sin((2 * Math.PI * (i + 0.5)) / n) > 0 })
  return { points, segments }
}
const withRings = (f: Figure, ...rings: { points: Pt[]; segments: Sg[] }[]): Figure => ({
  ...f,
  points: [...f.points, ...rings.flatMap((r) => r.points)],
  segments: [...(f.segments ?? []), ...rings.flatMap((r) => r.segments)],
})

// ---------- الأشكال ----------

/** السؤال الثاني: كرة مركزها O ، OO′ = 3 ، OA = 4 (من geo-4-2) */
const SPH: Figure = withRings(
  {
    points: [
      { id: 'O', x: 0, y: 0, at: 'w' },
      { id: 'P', x: 0, y: 3, at: 'nw', label: 'O′' },
      { id: 'A', x: 4, y: 0, at: 'e' },
      { id: 'T', x: 0, y: 4, hide: true },
      { id: 'U', x: 0, y: -4, hide: true },
    ],
    segments: [
      { from: 'T', to: 'P', dashed: true },
      { from: 'P', to: 'O', dashed: true, label: '3' },
      { from: 'O', to: 'U', dashed: true },
      { from: 'O', to: 'A', label: '4' },
      { from: 'P', to: 'A', dashed: true },
    ],
    circles: [{ center: 'O', r: 4 }],
    angles: [{ at: 'O', from: 'A', to: 'P', right: true }, { at: 'A', from: 'O', to: 'P' }],
  },
  ring('e', 0, 0, 4, 0.8),
  ring('s', 0, 3, 2.65, 0.55),
)

/** التمرين الثاني: دائرة مركزها A ، ED مماس في E ، ∠BAE = 120° */
const TG: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -2, y: 0, at: 'w' },
    { id: 'F', x: 2, y: 0, at: 'ne' },
    { id: 'D', x: 4, y: 0, at: 'e' },
    { id: 'E', x: 1, y: -1.73, at: 's' },
  ],
  segments: [
    { from: 'B', to: 'A' }, { from: 'A', to: 'F' }, { from: 'F', to: 'D' },
    { from: 'A', to: 'E' }, { from: 'E', to: 'D' }, { from: 'E', to: 'F' },
  ],
  circles: [{ center: 'A', r: 2 }],
  angles: [
    { at: 'A', from: 'B', to: 'E', label: '120°' },
    { at: 'A', from: 'E', to: 'F' },
    { at: 'E', from: 'A', to: 'D', right: true },
    { at: 'D', from: 'E', to: 'A' },
  ],
}

/** التمرين الثالث: ABC قائم في C ، BC = 792 ، AC = 1056 */
const RT: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 3.96, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 5.28, at: 'n' },
  ],
  segments: [
    { from: 'C', to: 'B', label: '792' },
    { from: 'C', to: 'A', label: '1056' },
    { from: 'A', to: 'B' },
  ],
  angles: [{ at: 'C', from: 'B', to: 'A', right: true }, { at: 'A', from: 'C', to: 'B' }],
}

/** التمرين الرابع: (CB) ∥ (DE) ، و E ، A ، C على استقامة، و D ، A ، B على استقامة (من geo-2-3) */
const BUT: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: 2.91, y: 0.72, at: 'ne' },
    { id: 'C', x: 2.7, y: -3.6, at: 'se' },
    { id: 'D', x: -4.85, y: -1.2, at: 'sw' },
    { id: 'E', x: -4.5, y: 6, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3' },
    { from: 'A', to: 'D', label: '5' },
    { from: 'A', to: 'C', label: 'x' },
    { from: 'A', to: 'E', label: 'x + 3' },
    { from: 'C', to: 'B', mark: 1 },
    { from: 'D', to: 'E', mark: 1 },
  ],
}

/** التمرين الخامس: قرص من خمسة أقسام متساوية 1 ، 1 ، 2 ، 3 ، 3 */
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
    { ...at(126, 1.8), text: '1' },
    { ...at(198, 1.8), text: '3' },
    { ...at(270, 1.8), text: '3' },
    { ...at(342, 1.8), text: '2' },
    { ...at(54, 1.8), text: '1' },
    { x: -2.6, y: 2.9, text: '◀' },
  ],
}

/** المسألة الثانية: C′ قطرها AB ومركزها O′ ، C قطرها O′A ومركزها O ، ∠DAO = 30° ، NB مماس لـ C′ */
const TWO: Figure = {
  points: [
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'O', x: -2, y: 0, at: 's' },
    { id: "O'", label: 'O′', x: 0, y: 0, at: 's' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'D', x: -1, y: 1.73, at: 'n' },
    { id: 'E', x: 2, y: 3.46, at: 'n' },
    { id: 'N', x: 4, y: 4.62, at: 'ne' },
    { id: 'L', x: 4, y: -1.5, hide: true },
  ],
  segments: [
    { from: 'A', to: 'D' }, { from: 'D', to: 'E' }, { from: 'E', to: 'N' },
    { from: 'A', to: 'O' }, { from: 'O', to: "O'" }, { from: "O'", to: 'B' },
    { from: 'O', to: 'D' }, { from: 'D', to: "O'" }, { from: "O'", to: 'E' }, { from: 'E', to: 'B' },
    { from: 'B', to: 'N' }, { from: 'B', to: 'L' },
  ],
  circles: [{ center: 'O', r: 2 }, { center: "O'", r: 4 }],
  angles: [
    { at: 'A', from: "O'", to: 'D', label: '30°' },
    { at: 'O', from: "O'", to: 'D' },
    { at: "O'", from: 'B', to: 'E' },
    { at: 'D', from: "O'", to: 'N' },
    { at: 'B', from: 'N', to: "O'" },
  ],
  texts: [{ x: -2, y: -2.4, text: 'C' }, { x: 0.6, y: -4.4, text: 'C′' }],
}

// ---------- المستقيمان في المسألة الأولى ----------
const LDelta = { eq: '$Δ: y = 2x − 3$', m: 2, c: -3 }
const LD = { eq: '$d: y = −x$', m: -1, c: 0 }

export const paper_2019_raqqa: Paper = {
  id: '2019-raqqa',
  year: 2019,
  label: 'دورة 2019 — الرقة',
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
          lessons: ['alg-2-3', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 35,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الرقة' },
              q: 'ناتج $(√2 − 1)(√2 + 1)$ يساوي:',
              options: ['$1$', '$√2$', '$3$'],
              answer: 0,
              why: '$(a − b)(a + b) = a² − b²$ ، و $(√2)² = 2$',
              explain: { kind: 'identity', id: 'product', a: '$√2$', b: '$1$', terms: ['$2$', '$1$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 30,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الرقة' },
              q: 'العدد $2³/4³$ يساوي:',
              options: ['$1/16$', '$1/8$', '$1/2$'],
              answer: 1,
              why: '$aⁿ/bⁿ = (a/b)ⁿ$ ، و $(1/2)³ = 1/8$',
              explain: { kind: 'lines', lines: ['$2³/4³ = (2/4)³$', '$= (1/2)³$', '$= 1/8$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['geo-3-2'],
          items: [
            {
              kind: 'mcq',
              page: 48,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الرقة' },
              q: 'في الرباعي الدائري مجموع الزاويتين المتقابلتين يساوي:',
              options: ['$100°$', '$180°$', '$90°$'],
              answer: 1,
              why: 'الزاويتان المتقابلتان في الرباعي الدائري متكاملتان.',
              explain: { kind: 'lines', lines: ['كل زاوية محيطية = نصف قوسها', 'القوسان المقابلان يكملان الدائرة $360°$', 'المجموع $= 360° ÷ 2 = 180°$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'mcq',
              page: 52,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الرقة' },
              q: 'إذا كان المستقيم $[AB]$ ضلعاً في مسدس منتظم مرسوم في دائرة مركزها $O$ فإن قياس الزاوية $∠AOB$ يساوي:',
              options: ['$60°$', '$90°$', '$72°$'],
              answer: 0,
              why: '$∠AOB = 360°/n$ و $n = 6$ ، أما $72°$ فللمخمس.',
              explain: { kind: 'lines', lines: ['المسدس: $n = 6$', '$∠AOB = 360° ÷ 6$', '$∠AOB = 60°$'] },
            },
          ],
        },
      ],
    },

    // ================= أولاً — السؤال الثاني =================
    {
      title: 'أولاً — السؤال الثاني: تأمّل المجسم الكروي المرسوم جانباً، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة (40 درجة)',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-3', 'geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 73,
              exam: { year: 2019, q: 'س2 – الرقة' },
              figure: SPH,
              q: 'تأمّل المجسم الكروي المرسوم جانباً: مركزه $O$ ، و $OO′ = 3$ ، و $OA = 4$\nمقطع الكرة بمستوٍ هو دائرة.',
              answer: true,
              why: 'مقطع كرة بمستوٍ هو دائرة (أو نقطة إذا كان المستوي مماساً).',
              explain: { kind: 'lines', lines: ['المستوي يقطع الكرة', 'نقاط المقطع على بعد ثابت من $O′$', 'المقطع دائرة مركزها $O′$ ← صح'] },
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
              page: 69,
              exam: { year: 2019, q: 'س2 – الرقة' },
              figure: SPH,
              q: 'في الشكل السابق: طول $O′A$ يساوي $5$',
              answer: true,
              why: 'فيثاغورث في المثلث $O′OA$ القائم في $O$',
              explain: { kind: 'figure', figure: SPH, steps: [{ text: 'المثلث $O′OA$ قائم في $O$', hl: ['∠AOP'] }, { text: '$O′A² = 3² + 4² = 9 + 16 = 25$', hl: ['PO', 'OA', 'PA'] }, { text: '$O′A = √25 = 5$', hl: ['PA'] }], result: '$O′A = 5$ : صح' },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 10,
          lessons: ['geo-1-2', 'geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 9,
              exam: { year: 2019, q: 'س2 – الرقة' },
              figure: SPH,
              q: 'في الشكل السابق: $sin O′ÂO = 3/4$',
              answer: false,
              why: 'الجيب = المقابل ÷ الوتر: $OO′/O′A = 3/5$ ، أما $3/4$ فهو الظل.',
              explain: { kind: 'figure', figure: SPH, steps: [{ text: 'المقابل للزاوية $A$ : $OO′ = 3$', hl: ['∠OAP', 'PO'] }, { text: 'الوتر: $O′A = 5$', hl: ['PA'] }], result: '$sin O′ÂO = 3/5 ≠ 3/4$ : غلط' },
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
              page: 68,
              exam: { year: 2019, q: 'س2 – الرقة' },
              figure: SPH,
              q: 'في الشكل السابق: حجم الكرة يساوي $v = 64π/3$',
              answer: false,
              why: 'نصف قطر الكرة $OA = 4$ ، و $V = 4/3 π × 4³ = 256π/3$',
              explain: { kind: 'figure', figure: SPH, steps: [{ text: '$A$ على الكرة: $R = OA = 4$', hl: ['OA'] }, { text: '$V = 4/3 π × 4³ = 4/3 π × 64$' }, { text: '$V = 256π/3$' }], result: '$256π/3 ≠ 64π/3$ : غلط' },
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
              page: 32,
              exam: { year: 2019, q: 'التمرين الأول – الرقة' },
              q: 'لتكن: $A = (x − 2)² − 9(x − 2)$ والمطلوب:\n1) انشر العبارة $A$ واختزلها.\n2) حلّل $A$ إلى جداء عاملين، ثم حلّ المعادلة $A = 0$\n3) احسب قيمة $A$ عندما $x = 3$',
              parts: [
                {
                  q: 'انشر العبارة $A$ واختزلها.',
                  steps: [
                    {
                      q: '$(x − 2)² = $',
                      choices: ['$x² − 4x + 4$', '$x² − 4$', '$x² + 4x + 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مربع فرق: $(a − b)² = a² − 2ab + b²$',
                      explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$2$', terms: ['$x²$', '$4x$', '$4$'] },
                    },
                    {
                      q: '$−9(x − 2) = $',
                      choices: ['$−9x + 18$', '$−9x − 18$', '$−9x + 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$−9 × (−2) = +18$',
                      explain: { kind: 'lines', lines: ['$−9 × x = −9x$', '$−9 × (−2) = +18$', '$−9x + 18$'] },
                    },
                    {
                      q: '$A = $',
                      choices: ['$x² − 13x + 22$', '$x² − 13x − 14$', '$x² + 5x + 22$', '$x² − 5x + 22$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$A = x² − 4x + 4 − 9x + 18$', '$−4x − 9x = −13x$ و $4 + 18 = 22$', '$A = x² − 13x + 22$'] },
                    },
                  ],
                },
                {
                  q: 'حلّل $A$ إلى جداء عاملين، ثم حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: 'العامل المشترك $(x − 2)$ :',
                      choices: ['$A = (x − 2)(x − 11)$', '$A = (x − 2)(x − 7)$', '$A = (x − 2)(x + 11)$', '$A = −9(x − 2)²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$A = (x − 2)(x − 2) − 9(x − 2)$', '$A = (x − 2)[(x − 2) − 9]$', '$A = (x − 2)(x − 11)$'] },
                    },
                    {
                      q: 'حلول المعادلة $A = 0$ :',
                      choices: ['$x = 2$ أو $x = 11$', '$x = −2$ أو $x = −11$', '$x = 2$ أو $x = 9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$(x − 2)(x − 11) = 0$', '$x − 2 = 0$ ← $x = 2$', 'أو $x − 11 = 0$ ← $x = 11$'] },
                    },
                  ],
                },
                {
                  q: 'احسب قيمة $A$ عندما $x = 3$',
                  steps: [
                    {
                      q: 'نعوّض $x = 3$ في الشكل المحلّل:',
                      choices: ['$A = (3 − 2)(3 − 11)$', '$A = (3 − 2)(3 + 11)$', '$A = 3² − 13 + 22$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$A = (x − 2)(x − 11)$', '$x = 3$ ← $A = (3 − 2)(3 − 11)$'] },
                    },
                    {
                      q: '$A = $',
                      choices: ['$−8$', '$8$', '$14$', '$−4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$A = 1 × (−8)$', '$A = −8$', 'تحقّق: $9 − 39 + 22 = −8$'] },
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
          lessons: ['geo-3-1', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              exam: { year: 2019, q: 'التمرين الثاني – الرقة' },
              figure: TG,
              q: 'في الشكل المرسوم جانباً: $ED$ مماس للدائرة $C$ التي مركزها $A$ ، $∠BAE = 120°$ ، والمطلوب:\n1) احسب قياسات الزوايا $∠AED$ ، $∠EAF$\n2) أثبت أن المثلث $AEF$ متساوي الأضلاع.\n3) أثبت أن النقطة $F$ منتصف $AD$',
              parts: [
                {
                  q: 'احسب قياسات الزوايا $∠AED$ ، $∠EAF$',
                  steps: [
                    {
                      q: '$∠EAF = $',
                      choices: ['$180° − 120° = 60°$ لأن $∠BAF$ مستقيمة', '$120°$', '$360° − 120° = 240°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'figure', figure: TG, steps: [{ text: '$B$ ، $A$ ، $F$ على استقامة ← $∠BAF = 180°$', hl: ['BA', 'AF'] }, { text: '$∠EAF = 180° − ∠BAE$', hl: ['∠EAF'] }], result: '$∠EAF = 60°$' },
                    },
                    {
                      q: '$∠AED = $',
                      choices: ['$90°$ لأن المماس عمودي على نصف القطر في نقطة التماس', '$60°$', '$30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'figure', figure: TG, steps: [{ text: '$ED$ مماس في $E$ و $[AE]$ نصف قطر', hl: ['ED', 'AE'] }], result: '$∠AED = 90°$', hl: ['∠AED'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن المثلث $AEF$ متساوي الأضلاع.',
                  steps: [
                    {
                      q: 'المثلث $AEF$ :',
                      choices: ['متساوي الساقين لأن $AE = AF$ (نصفا قطر)', 'قائم في $E$', 'متساوي الساقين لأن $EF = AF$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'figure', figure: TG, steps: [{ text: '$AE$ و $AF$ نصفا قطر للدائرة $C$', hl: ['AE', 'AF'] }], result: '$AE = AF$' },
                    },
                    {
                      q: 'وفيه $∠EAF = 60°$ ، إذن:',
                      choices: ['هو متساوي الأضلاع لأنه متساوي الساقين وفيه زاوية $60°$', 'هو قائم', 'لا يمكن الحكم'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'زاويتا القاعدة متساويتان: $(180° − 60°) ÷ 2 = 60°$ ، فالزوايا كلها $60°$',
                      explain: { kind: 'lines', lines: ['$∠AEF = ∠AFE = (180° − 60°) ÷ 2 = 60°$', 'الزوايا الثلاث $60°$', '$AEF$ متساوي الأضلاع'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن النقطة $F$ منتصف $AD$',
                  steps: [
                    {
                      q: 'في المثلث $AED$ القائم في $E$ : $∠ADE = $',
                      choices: ['$30°$', '$60°$', '$45°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$∠ADE = 180° − (90° + 60°)$', '$∠ADE = 30°$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$AE = 1/2 AD$ لأن الضلع المقابل لزاوية $30°$ نصف الوتر', '$AE = AD$', '$ED = 1/2 AD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$sin 30° = AE/AD = 1/2$',
                      explain: { kind: 'figure', figure: TG, steps: [{ text: '$[AE]$ يقابل الزاوية $∠ADE = 30°$', hl: ['AE', '∠EDA'] }, { text: 'الوتر $[AD]$', hl: ['AF', 'FD'] }], result: '$AE = 1/2 AD$' },
                    },
                    {
                      q: 'ومن $AF = AE$ :',
                      choices: ['$AF = 1/2 AD$ ، و $F$ من $[AD]$ ، فهي منتصفها', '$AF = AD$', '$FD = AE + AF$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$AF = AE = 1/2 AD$', '$F ∈ [AD]$', '$F$ منتصف $[AD]$'] },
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
          lessons: ['alg-1-2', 'geo-1-2', 'alg-1-3'],
          items: [
            {
              kind: 'exercise',
              page: 11,
              exam: { year: 2019, q: 'التمرين الثالث – الرقة' },
              figure: RT,
              q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $C$ وفيه: $BC = 792$ ، $AC = 1056$\n1) أوجد القاسم المشترك الأكبر للعددين $792$ , $1056$\n2) في المثلث $ABC$ احسب $tan A$ ، واكتبه بأبسط شكل.',
              parts: [
                {
                  q: 'أوجد القاسم المشترك الأكبر للعددين $792$ , $1056$',
                  steps: [
                    {
                      q: 'الخطوة الأولى من خوارزمية إقليدس:',
                      choices: ['$1056 = 1 × 792 + 264$', '$1056 = 1 × 792 + 364$', '$792 = 1 × 1056 + 264$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'euclid', a: 1056, b: 792 },
                    },
                    {
                      q: '$GCD(1056, 792) = $',
                      choices: ['$264$', '$132$', '$792$', '$88$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'آخر باقٍ غير معدوم في خوارزمية إقليدس.',
                      explain: { kind: 'lines', lines: ['$1056 = 1 × 792 + 264$', '$792 = 3 × 264 + 0$', '$GCD(1056, 792) = 264$'] },
                    },
                  ],
                },
                {
                  q: 'في المثلث $ABC$ احسب $tan A$ ، واكتبه بأبسط شكل.',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $C$ :',
                      choices: ['$tan A = BC/AC$', '$tan A = AC/BC$', '$tan A = BC/AB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الظل = المقابل ÷ المجاور.',
                      explain: { kind: 'figure', figure: RT, steps: [{ text: 'المقابل للزاوية $A$ : $BC$', hl: ['∠CAB', 'CB'] }, { text: 'المجاور للزاوية $A$ : $AC$', hl: ['CA'] }], result: '$tan A = BC/AC$' },
                    },
                    {
                      q: '$tan A = 792/1056 = $',
                      choices: ['$3/4$', '$4/3$', '$3/5$', '$66/88$'],
                      answer: 0,
                      mark: 25,
                      tag: 'result',
                      why: 'نقسم البسط والمقام على القاسم المشترك الأكبر $264$',
                      explain: { kind: 'reduce', n: 792, d: 1056 },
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
          lessons: ['geo-2-1', 'geo-2-3', 'alg-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 23,
              exam: { year: 2019, q: 'التمرين الرابع – الرقة' },
              figure: BUT,
              q: 'في الشكل المرسوم جانباً: $(CB) ∥ (DE)$ ، $AC = x$ و $AE = x + 3$ و $AB = 3$ و $AD = 5$ ، والمطلوب:\n1) احسب قيمة $x$\n2) إذا كانت مساحة المثلث $ADE$ تساوي $15$ ، احسب مساحة المثلث $ABC$',
              parts: [
                {
                  q: 'احسب قيمة $x$',
                  steps: [
                    {
                      q: '$(CB) ∥ (DE)$ ، حسب مبرهنة النسب الثلاث:',
                      choices: ['$AE/AC = AD/AB = DE/BC$', '$AE/AB = AD/AC = DE/BC$', '$AC/AD = AB/AE$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$AE$ و $AC$ على المستقيم نفسه، وكذلك $AD$ و $AB$',
                      explain: { kind: 'figure', figure: BUT, steps: [{ text: '$(CB) ∥ (DE)$', hl: ['CB', 'DE'] }, { text: '$AE ↔ AC$ على $(EC)$', hl: ['AE', 'AC'] }, { text: '$AD ↔ AB$ على $(DB)$', hl: ['AD', 'AB'] }], result: '$AE/AC = AD/AB = DE/BC$' },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$(x + 3)/x = 5/3$', '$(x + 3)/x = 3/5$', '$x/(x + 3) = 5/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$AE = x + 3$ ، $AC = x$', '$AD = 5$ ، $AB = 3$', '$(x + 3)/x = 5/3$'] },
                    },
                    {
                      q: '$x = $',
                      choices: ['$4.5$', '$2$', '$1.5$', '$4$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نضرب تصالبياً ثم نحل معادلة من الدرجة الأولى.',
                      explain: { kind: 'lines', lines: ['$3(x + 3) = 5x$', '$3x + 9 = 5x$', '$2x = 9$ ← $x = 9/2 = 4.5$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كانت مساحة المثلث $ADE$ تساوي $15$ ، احسب مساحة المثلث $ABC$',
                  steps: [
                    {
                      q: 'المثلث $ABC$ تصغير للمثلث $ADE$ بنسبة:',
                      choices: ['$k = 3/5$', '$k = 5/3$', '$k = 3/8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'معامل التصغير = ضلع الصغير ÷ مقابله في الكبير.',
                      explain: { kind: 'figure', figure: BUT, steps: [{ text: '$AB$ تقابل $AD$', hl: ['AB', 'AD'] }], result: '$k = AB/AD = 3/5$' },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$S(ABC) = 3/5 × 15$', '$S(ABC) = (3/5)² × 15$', '$S(ABC) = (5/3)² × 15$'],
                      answer: 1,
                      mark: 10,
                      tag: 'sub',
                      why: 'المساحة تُضرب بـ $k²$',
                      explain: { kind: 'lines', lines: ['$S(ABC) = k² × S(ADE)$', '$S(ABC) = 9/25 × 15$'] },
                    },
                    {
                      q: 'مساحة $ABC$ :',
                      choices: ['$27/5$', '$9$', '$125/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$9/25 × 15 = 135/25$', '$= 27/5 = 5.4$'] },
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
          lessons: ['alg-6-1', 'alg-6-2', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 100,
              exam: { year: 2019, q: 'التمرين الخامس – الرقة' },
              figure: WHEEL,
              q: 'في الشكل المجاور قرص متجانس مقسّم إلى خمسة أقسام متساوية، ومرقّمة بالأرقام $1$ , $1$ , $2$ , $3$ , $3$ ، ندوّر هذا القرص ونقرأ الرقم الذي يستقر عنده المؤشر.\n1) ارسم شجرة الإمكانات مزوّداً فروعها بالاحتمالات الموافقة.',
              tree: [
                { label: '$1$', p: '$2/5$' },
                { label: '$2$', p: '$1/5$' },
                { label: '$3$', p: '$2/5$' },
              ],
              tiles: ['$2/5$', '$1/5$', '$1/3$', '$3/5$'],
              mark: 20,
              why: 'كل رقم مختلف فرع واحد، واحتماله بعدد أقسامه من $5$',
              explain: { kind: 'lines', lines: ['الأرقام المختلفة: $1$ ، $2$ ، $3$ ← للشجرة ثلاثة فروع', 'أقسام الرقم $1$ : $2$ من $5$ ⇒ $2/5$', 'أقسام الرقم $2$ : $1$ من $5$ ⇒ $1/5$', 'أقسام الرقم $3$ : $2$ من $5$ ⇒ $2/5$', 'تحقّق: $2/5 + 1/5 + 2/5 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 100,
              exam: { year: 2019, q: 'التمرين الخامس – الرقة' },
              figure: WHEEL,
              q: 'في الشكل المجاور قرص متجانس مقسّم إلى خمسة أقسام متساوية، ومرقّمة بالأرقام $1$ , $1$ , $2$ , $3$ , $3$ ، ندوّر هذا القرص ونقرأ الرقم الذي يستقر عنده المؤشر.\n2) نفترض الحدث $C$ أن يستقر المؤشر عند عدد فردي، احسب $P(C)$\n3) احسب الوسيط للعيّنة $1$ , $1$ , $2$ , $3$ , $3$',
              parts: [
                {
                  q: 'نفترض الحدث $C$ أن يستقر المؤشر عند عدد فردي، احسب $P(C)$',
                  steps: [
                    {
                      q: 'الأعداد الفردية الممكنة:',
                      choices: ['$1$ و $3$ ، فـ $P(C) = P(1) + P(3)$', '$1$ فقط', '$3$ فقط'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['الأرقام: $1$ ، $2$ ، $3$', 'الفردية: $1$ و $3$', '$P(C) = P(1) + P(3)$'] },
                    },
                    {
                      q: '$P(C) = $',
                      choices: ['$2/5 + 2/5 = 4/5$', '$2/5$', '$2/5 × 2/5 = 4/25$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$P(C) = 2/5 + 2/5$', '$= 4/5$', 'تحقّق: $1 − P(2) = 1 − 1/5 = 4/5$'] },
                    },
                  ],
                },
                {
                  q: 'احسب الوسيط للعيّنة $1$ , $1$ , $2$ , $3$ , $3$',
                  steps: [
                    {
                      q: 'عدد المفردات $5$ (فردي)، فالوسيط:',
                      choices: ['المفردة الثالثة في العيّنة المرتبة', 'نصف مجموع المفردتين الثانية والثالثة', 'المتوسط الحسابي'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'للعيّنة المرتبة ذات $2n + 1$ مفردة، الوسيط المفردة التي ترتيبها $n + 1$',
                      explain: { kind: 'lines', lines: ['العيّنة مرتبة: $1, 1, 2, 3, 3$', '$2n + 1 = 5$ ← $n = 2$', 'الوسيط المفردة الثالثة'] },
                    },
                    {
                      q: 'الوسيط $= $',
                      choices: ['$2$', '$1$', '$2.5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$1, 1, [2], 3, 3$', 'الوسيط $= 2$'] },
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
          lessons: ['alg-5-2', 'alg-4-3', 'alg-4-1'],
          items: [
            {
              kind: 'exercise',
              page: 84,
              exam: { year: 2019, q: 'المسألة الأولى – الرقة' },
              q: 'ليكن $f$ التابع المعرّف بالعلاقة: $f(x) = 2x − 3$ ، $Δ$ خطه البياني، والمطلوب:\n1) جد $f(1)$ ، $f(1/2)$\n2) جد قيمة $x$ التي تجعل $f(x) = 0$',
              parts: [
                {
                  q: 'جد $f(1)$ ، $f(1/2)$',
                  steps: [
                    {
                      q: '$f(1) = $',
                      choices: ['$−1$', '$1$', '$5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$f(1) = 2 × 1 − 3$', '$= 2 − 3$', '$= −1$'] },
                    },
                    {
                      q: '$f(1/2) = $',
                      choices: ['$−2$', '$−2.5$', '$2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$f(1/2) = 2 × 1/2 − 3$', '$= 1 − 3$', '$= −2$'] },
                    },
                  ],
                },
                {
                  q: 'جد قيمة $x$ التي تجعل $f(x) = 0$',
                  steps: [
                    {
                      q: 'نحل المعادلة:',
                      choices: ['$2x − 3 = 0$', '$f(0) = 2 × 0 − 3$', '$2x = −3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'نبحث عن السلف $x$ الذي صورته $0$ ، لا عن $f(0)$',
                      explain: { kind: 'lines', lines: ['$f(x) = 0$', '$2x − 3 = 0$'] },
                    },
                    {
                      q: '$x = $',
                      choices: ['$3/2$', '$−3/2$', '$−3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$2x = 3$', '$x = 3/2$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              exam: { year: 2019, q: 'المسألة الأولى – الرقة' },
              q: '3) في معلم متجانس ارسم المستقيم $Δ$ المعطى بالعلاقة $Δ: y = 2x − 3$\n4) إذا كان $d$ مستقيماً معادلته $d: y = −x$ ارسم $d$ في نفس المعلم المتجانس واستنتج الحل المشترك لجملة المعادلتين.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = 2x − 3$',
                  line: LDelta,
                  mark: 15,
                  why: 'يمر بالنقطتين $(0, −3)$ و $(2, 1)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = −3$', '$x = 2$ ⇒ $y = 1$'], graph: { lines: [LDelta], points: [{ x: 0, y: -3 }, { x: 2, y: 1 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = −x$',
                  line: LD,
                  mark: 15,
                  why: 'يمر بالمبدأ $(0, 0)$ وبالنقطة $(2, −2)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 2$ ⇒ $y = −2$'], graph: { lines: [LD], points: [{ x: 0, y: 0 }, { x: 2, y: -2 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة تقاطع المستقيمين (الحل المشترك).',
                  x: 1,
                  y: -1,
                  mark: 10,
                  why: 'الحل البياني للجملة هو إحداثيا نقطة التقاطع.',
                  explain: { kind: 'graph', graph: { lines: [LDelta, LD] }, meet: [1, -1], result: 'الحل المشترك $(1, −1)$' },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 64,
              exam: { year: 2019, q: 'المسألة الأولى – الرقة' },
              graph: { lines: [LDelta, LD], points: [{ x: 1, y: -1 }] },
              q: 'في الشكل السابق: تحقّق من الحل جبرياً للجملة:\n$d: y = −x$\n$Δ: y = 2x − 3$',
              parts: [
                {
                  q: 'تحقّق من الحل جبرياً.',
                  steps: [
                    {
                      q: 'نساوي بين قيمتي $y$ :',
                      choices: ['$2x − 3 = −x$ ، أي $3x = 3$', '$2x − 3 = x$ ، أي $x = 3$', '$2x + 3 = −x$ ، أي $3x = −3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$2x − 3 = −x$', '$2x + x = 3$', '$3x = 3$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x = 1$ ، $y = −1$', '$x = 1$ ، $y = 1$', '$x = −1$ ، $y = 1$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'وهو نفسه إحداثيا نقطة التقاطع في الرسم.',
                      explain: { kind: 'lines', lines: ['$x = 1$', '$y = −x = −1$', 'الحل $(1, −1)$ يطابق الحل البياني'] },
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
          lessons: ['geo-3-1', 'geo-2-3', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              exam: { year: 2019, q: 'المسألة الثانية – الرقة' },
              figure: TWO,
              q: 'في الشكل المجاور: $C′$ دائرة قطرها $AB$ ومركزها $O′$ ، $NB$ مماس للدائرة $C′$ ، $C$ دائرة قطرها $O′A$ ، قياس الزاوية $∠DAO = 30°$ ، المطلوب:\n1- احسب قياس كل من القوسين $DO′$ و $EB$\n2- أثبت أن $∠DOO′ = ∠EO′B$ واستنتج أن $O′E ∥ OD$\n3- احسب النسبة: مساحة المثلث $AOD$ ÷ مساحة المثلث $AO′E$\n4- أثبت أن الرباعي $BNDO′$ دائري، وعيّن مركز الدائرة المارة برؤوسه.',
              parts: [
                {
                  q: 'احسب قياس كل من القوسين $DO′$ و $EB$',
                  steps: [
                    {
                      q: 'في الدائرة $C$ : $∠DAO′ = 30°$ محيطية تحصر القوس $DO′$ ، إذن:',
                      choices: ['القوس $DO′ = 2 × 30° = 60°$', 'القوس $DO′ = 30°$', 'القوس $DO′ = 15°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'قياس القوس ضعف قياس الزاوية المحيطية التي تحصره.',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: '$∠DAO′ = 30°$ محيطية في $C$', hl: ["∠O'AD"] }, { text: 'تحصر القوس $DO′$', hl: ['D', "O'"] }], result: 'القوس $DO′ = 60°$' },
                    },
                    {
                      q: 'في الدائرة $C′$ : $∠EAB = 30°$ محيطية تحصر القوس $EB$ ، إذن:',
                      choices: ['القوس $EB = 60°$', 'القوس $EB = 30°$', 'القوس $EB = 120°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$A$ ، $D$ ، $E$ على استقامة، فالزاوية $∠EAB$ هي نفسها $30°$',
                      explain: { kind: 'lines', lines: ['$∠EAB = ∠DAO′ = 30°$', 'القوس $EB = 2 × 30°$', '$= 60°$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $∠DOO′ = ∠EO′B$ واستنتج أن $O′E ∥ OD$',
                  steps: [
                    {
                      q: '$∠DOO′$ مركزية في $C$ و $∠EO′B$ مركزية في $C′$ ، إذن:',
                      choices: ['$∠DOO′ = 60°$ و $∠EO′B = 60°$ ، فهما متساويتان', '$∠DOO′ = 30°$ و $∠EO′B = 60°$', '$∠DOO′ = ∠EO′B = 120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'قياس الزاوية المركزية يساوي قياس قوسها.',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: '$∠DOO′$ تحصر القوس $DO′ = 60°$', hl: ["∠O'OD"] }, { text: '$∠EO′B$ تحصر القوس $EB = 60°$', hl: ["∠BO'E"] }], result: '$∠DOO′ = ∠EO′B = 60°$' },
                    },
                    {
                      q: 'إذن $(O′E) ∥ (OD)$ لأن:',
                      choices: ['الزاويتين متساويتان وفي وضع تناظر بالنسبة للمستقيم $(AB)$ القاطع لهما', 'الزاويتين متكاملتان', '$OD = O′E$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: 'القاطع $(AB)$', hl: ['AO', "OO'", "O'B"] }, { text: 'زاويتان متناظرتان متساويتان', hl: ["∠O'OD", "∠BO'E"] }], result: '$(O′E) ∥ (OD)$', hl: ['OD', "O'E"] },
                    },
                  ],
                },
                {
                  q: 'احسب النسبة: مساحة المثلث $AOD$ ÷ مساحة المثلث $AO′E$',
                  steps: [
                    {
                      q: '$(OD) ∥ (O′E)$ ، فالمثلث $AOD$ تصغير للمثلث $AO′E$ بنسبة:',
                      choices: ['$k = AO/AO′ = 1/2$', '$k = AO′/AO = 2$', '$k = AO/AB = 1/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$AO$ نصف قطر $C$ و $AO′$ قطرها.',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: '$AO = OO′$ ، فـ $AO = 1/2 AO′$', hl: ['AO', "OO'"] }], result: '$k = 1/2$' },
                    },
                    {
                      q: 'النسبة:',
                      choices: ['$(1/2)² = 1/4$', '$1/2$', '$2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نسبة المساحات مربع نسبة التشابه.',
                      explain: { kind: 'lines', lines: ['$S(AOD)/S(AO′E) = k²$', '$= (1/2)²$', '$= 1/4$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن الرباعي $BNDO′$ دائري، وعيّن مركز الدائرة المارة برؤوسه.',
                  steps: [
                    {
                      q: '$∠NDO′ = 90°$ لأن:',
                      choices: ['$∠ADO′$ محيطية في $C$ تقابل القطر $[AO′]$', '$NB$ مماس', '$OD = OO′$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: '$[AO′]$ قطر في $C$', hl: ['AO', "OO'"] }, { text: '$∠ADO′ = 90°$ ومجاورتها $∠NDO′ = 90°$', hl: ["∠O'DN"] }] },
                    },
                    {
                      q: '$∠NBO′ = 90°$ لأن:',
                      choices: ['$NB$ مماس للدائرة $C′$ في $B$', '$∠NBO′$ محيطية', '$O′B = O′E$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: { kind: 'figure', figure: TWO, steps: [{ text: 'المماس $NB$ عمودي على نصف القطر $O′B$', hl: ['BN', "O'B"] }], result: '$∠NBO′ = 90°$' },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$BNDO′$ دائري لأن فيه زاويتين متقابلتين متكاملتين $90° + 90° = 180°$', '$BNDO′$ مستطيل', '$BNDO′$ ليس دائرياً'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$∠D + ∠B = 90° + 90° = 180°$', 'زاويتان متقابلتان متكاملتان', '$BNDO′$ رباعي دائري'] },
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[NO′]$', 'النقطة $O′$', 'منتصف $[DB]$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاويتان القائمتان عند $D$ و $B$ تقابلان $[NO′]$ ، فهو قطر الدائرة.',
                      explain: { kind: 'lines', lines: ['$D$ و $B$ تريان $[NO′]$ بزاوية قائمة', '$[NO′]$ قطر الدائرة المارة بالرؤوس', 'المركز منتصف $[NO′]$'] },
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
