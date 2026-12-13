import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2025 كاملة متل ما انطرحت (ملزمة الأستاذ حسن هلال، PDF ص 22 – 25؛ ما في سلّم رسمي).
// البنود الموجودة بالدروس (exam: 2025) منسوخة منها (نفس الأشكال والشرح)، والطلبات اللي ما أخدها درس مكتوبة هون:
// العدد √(6 − √(21 + √16))، التمرين الأول (الصور + التحقق)، التمرين الثالث (الطلب 1 و 3)، التمرين الرابع (الطلب 3)،
// المسألة الأولى (الطلب 2 و 4)، المسألة الثانية كاملة.
// الدرجات: الترويسة 40 + 30 + 30 لأولاً و 70 لكل تمرين (= 580) ⇒ اعتمدنا 75 لكل تمرين متل القالب الرسمي ليصير المجموع 600.

// ── السؤال الأول (1): مثلث قائم في A ، BC = 10 ، ACB = 60° (من geo-1-4)
const fig2025: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 8.66, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 5, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', label: '10' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'C', from: 'A', to: 'B', label: '60°' },
  ],
}

// ── التمرين الثالث: وضع الفراشة (F25 من geo-2-1) مع H موقع العمود من N على [OM]
const F25: Figure = {
  points: [
    { id: 'F', x: -2, y: 0, at: 's' },
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'N', x: 8, y: 0, at: 'ne' },
    { id: 'M', x: 8, y: -6, at: 'se' },
    { id: 'R', x: -2, y: 1.5, at: 'nw' },
    { id: 'H', x: 5.12, y: -3.84, at: 'sw' },
  ],
  segments: [
    { from: 'F', to: 'O', label: '2' },
    { from: 'O', to: 'N', label: '8' },
    { from: 'F', to: 'R' },
    { from: 'R', to: 'O' },
    { from: 'O', to: 'H' },
    { from: 'H', to: 'M' },
    { from: 'M', to: 'N', label: 'x' },
    { from: 'N', to: 'H' },
  ],
  angles: [
    { at: 'F', from: 'R', to: 'O', right: true },
    { at: 'N', from: 'O', to: 'M', right: true },
    { at: 'H', from: 'N', to: 'M', right: true },
    { at: 'O', from: 'N', to: 'M' },
  ],
  texts: [{ x: 3.2, y: -3.4, text: 'x + 4' }],
}

// ── التمرين الرابع: مخروط ومقطعه الموازي للقاعدة (cone2025 من geo-4-3)
type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const RN = 24
const ring = (id: string, cx: number, cy: number, rx: number, ry: number): Figure => {
  const points: Pt[] = Array.from({ length: RN }, (_, i) => ({
    id: `~${id}${i}`,
    x: r2(cx + rx * Math.cos((2 * Math.PI * i) / RN)),
    y: r2(cy + ry * Math.sin((2 * Math.PI * i) / RN)),
    hide: true,
  }))
  const segments: Sg[] = points.map((p, i) => ({ from: p.id, to: points[(i + 1) % RN].id, ...(i < RN / 2 ? { dashed: true } : {}) }))
  return { points, segments }
}
const ringIds = (id: string) => Array.from({ length: RN }, (_, i) => `~${id}${i}`)
const fig = (...parts: Figure[]): Figure => ({
  points: parts.flatMap((p) => p.points),
  segments: parts.flatMap((p) => p.segments ?? []),
  angles: parts.flatMap((p) => p.angles ?? []),
  fills: parts.flatMap((p) => p.fills ?? []),
  texts: parts.flatMap((p) => p.texts ?? []),
})
const cone2025: Figure = fig(ring('b', 0, 0, 6, 1.5), ring('m', 0, 4, 4, 1), {
  points: [
    { id: 'S', x: 0, y: 12, at: 'n' }, { id: 'P', label: 'O₁', x: 0, y: 0, at: 'w' }, { id: 'A', x: 6, y: 0, at: 'se' },
    { id: 'Q', label: 'O₂', x: 0, y: 4, at: 'w' }, { id: 'N', x: 4, y: 4, at: 'e' }, { id: 'l0', x: -6, y: 0, hide: true },
  ],
  segments: [
    { from: 'S', to: 'l0' }, { from: 'S', to: 'N' }, { from: 'N', to: 'A' },
    { from: 'S', to: 'Q', dashed: true, label: '8' }, { from: 'Q', to: 'P', dashed: true, label: '4' }, { from: 'Q', to: 'N', dashed: true }, { from: 'P', to: 'A', dashed: true, label: '6' },
  ],
  fills: [{ pts: ringIds('m'), color: '#f3b6a6' }],
  angles: [{ at: 'P', from: 'S', to: 'A', right: true }],
  texts: [{ x: -4.6, y: 7, text: '12' }],
})

// ── المسألة الثانية: دائرة مركزها O ونصف قطرها 6 ، نصف مسدس منتظم ABCD ، المماس DX ، و (OC) يقطعه في M
const P2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 6, y: 0, at: 'e' },
    { id: 'D', x: -6, y: 0, at: 'w' },
    { id: 'B', x: 3, y: 5.2, at: 'ne' },
    { id: 'C', x: -3, y: 5.2, at: 'e' },
    { id: 'M', x: -6, y: 10.39, at: 'w' },
    { id: 'X', x: -6, y: 12.5, at: 'nw' },
  ],
  segments: [
    { from: 'D', to: 'A' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'X' },
    { from: 'O', to: 'M' },
    { from: 'B', to: 'D', dashed: true },
    { from: 'O', to: 'B', dashed: true },
  ],
  circles: [{ center: 'O', r: 6 }],
}
// نفس الشكل مع الزوايا والقطعة [MB] (للشرح)
const P2X: Figure = {
  ...P2,
  segments: [...(P2.segments ?? []), { from: 'M', to: 'B', dashed: true }],
  angles: [
    { at: 'B', from: 'A', to: 'D', right: true },
    { at: 'D', from: 'O', to: 'M', right: true },
    { at: 'O', from: 'D', to: 'C', label: '60°' },
    { at: 'M', from: 'D', to: 'O' },
    { at: 'D', from: 'M', to: 'C' },
    { at: 'B', from: 'M', to: 'O' },
  ],
}

export const paper_2025: Paper = {
  id: '2025',
  year: 2025,
  label: 'دورة 2025',
  minutes: 120,
  total: 600,
  note: 'درجات البنود تقديرية على نمط السلّم (لا يوجد سلّم رسمي لهذه الدورة). الترويسة المطبوعة: 40 + 30 + 30 لأولاً و 70 لكل تمرين، ومجموعها 580؛ فاعتمدنا 75 لكل تمرين كما في القالب الرسمي ليكون المجموع 600. المدة المطبوعة في النسخة المعاد طباعتها «ثلاث ساعات»، والورقة الرسمية ساعتان.',
  parts: [
    {
      title: 'أولاً — السؤال الأول: في كل مما يأتي أربع إجابات مقترحة واحدة فقط منها صحيحة، دلّ عليها (40 درجة)',
      questions: [
        {
          title: 'السؤال 1',
          marks: 10,
          lessons: ['geo-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 14,
              exam: { year: 2025, q: 'السؤال الأول' },
              q: '$ABC$ مثلث قائم في $A$ فيه $BC = 10$ ، $ACB = 60°$ ، فإن طول الضلع $AC$',
              figure: fig2025,
              options: ['$5$', '$5√3$', '$6$', '$8$'],
              answer: 0,
              why: '$B = 30°$ والضلع المقابل لها $AC$ يساوي نصف الوتر.',
              explain: {
                kind: 'figure',
                figure: fig2025,
                steps: [
                  { text: '$B = 180° − (90° + 60°) = 30°$', hl: ['∠C', '∠A'] },
                  { text: 'الضلع المقابل للزاوية $B$ هو $AC$', hl: ['AC'] },
                  { text: '$AC = 1/2 BC = 1/2 × 10$', hl: ['BC'] },
                ],
                result: '$AC = 5$',
              },
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 10,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 18,
              exam: { year: 2025, q: 'السؤال الأول' },
              q: 'العدد $√(6 − √(21 + √16))$ يساوي:',
              options: ['$4$', '$3$', '$2$', '$1$'],
              answer: 3,
              why: 'نحسب من الجذر الداخلي إلى الخارجي، ولا نوزّع الجذر على الجمع.',
              explain: { kind: 'lines', lines: ['$√16 = 4$', '$√(21 + 4) = √25 = 5$', '$√(6 − 5) = √1$', '$= 1$'] },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 10,
          lessons: ['alg-2-3', 'alg-1-1'],
          items: [
            {
              kind: 'mcq',
              page: 36,
              exam: { year: 2025, q: 'س1' },
              q: 'العدد غير العادي بين الأعداد الآتية هو:',
              options: ['$(√2 + √8)²$', '$(√2 − √8)²$', '$(√3 − √2)²$', '$(2√2)²$'],
              answer: 2,
              why: '$(√3 − √2)² = 5 − 2√6$ ، والبقية أعداد صحيحة.',
              explain: {
                kind: 'lines',
                lines: ['$√8 = 2√2$', '$(√2 + 2√2)² = (3√2)² = 18$', '$(√2 − 2√2)² = (−√2)² = 2$', '$(2√2)² = 8$', '$(√3 − √2)² = 3 − 2√6 + 2 = 5 − 2√6$ غير عادي'],
              },
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 10,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 30,
              exam: { year: 2025, q: 'س1' },
              q: 'نصف العدد $8⁵$ يساوي:',
              options: ['$2¹⁶$', '$2¹⁴$', '$4⁴$', '$4²$'],
              answer: 1,
              why: 'نصف العدد يعني قسمته على $2 = 2¹$',
              explain: { kind: 'lines', lines: ['$8⁵ = (2³)⁵ = 2¹⁵$', '$2¹⁵ ÷ 2 = 2¹⁵⁻¹$', '$= 2¹⁴$'] },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني: ضع في ورقة إجابتك كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كل مما يأتي (30 درجة)',
      questions: [
        {
          title: 'السؤال 1',
          marks: 10,
          lessons: ['alg-2-3'],
          items: [
            {
              kind: 'tf',
              page: 36,
              exam: { year: 2025, q: 'س2' },
              q: 'ناتج المقدار $(2√3 − 1)²$ يساوي $11$',
              answer: false,
              why: '$(2√3 − 1)² = 13 − 4√3$ ، والخطأ نسيان الحد $2ab$',
              explain: { kind: 'identity', id: 'diff', a: '$2√3$', b: '$1$', terms: ['$12$', '$4√3$', '$1$'] },
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 10,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'tf',
              page: 30,
              exam: { year: 2025, q: 'س2' },
              q: 'مثلا العدد $2⁵$ يساوي $2⁶$',
              answer: true,
              why: 'مثلا العدد يعني ضربه بـ $2$ ، فيزيد الأس واحداً.',
              explain: { kind: 'lines', lines: ['مثلا $2⁵$ هو $2 × 2⁵$', '$= 2¹ × 2⁵ = 2¹⁺⁵$', '$= 2⁶$'] },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 10,
          lessons: ['alg-5-1', 'alg-3-2'],
          items: [
            {
              kind: 'tf',
              page: 49,
              exam: { year: 2025, q: 'س2' },
              q: 'يوجد عددان صورة كل منهما $4$ وفق التابع $f(x) = x²$',
              answer: true,
              why: '$x² = 4$ و $4 > 0$ ، فلها حلّان.',
              explain: { kind: 'lines', lines: ['$x² = 4$', '$x = 2$ أو $x = −2$', '$f(2) = f(−2) = 4$'] },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثالث: انسخ على ورقة إجابتك، ثم أكمل العبارات الآتية لتكون كل منها صحيحة (30 درجة)',
      questions: [
        {
          title: 'السؤال 1',
          marks: 12,
          lessons: ['alg-2-3'],
          items: [
            {
              kind: 'complete',
              page: 35,
              exam: { year: 2025, q: 'س3' },
              q: 'أكمل العبارة الآتية لتكون صحيحة:',
              lines: [['$(3y − $', { blank: 0 }, '$)² = $', { blank: 1 }, '$ + $', { blank: 2 }, '$ + 1$']],
              tiles: ['$1$', '$3y$', '$9y²$', '$3y²$', '$−6y$', '$6y$'],
              blanks: [
                { answer: '$1$', mark: 4, why: '$b² = 1$ ومنه $b = 1$', explain: { kind: 'lines', lines: ['الحد الأخير $b² = 1$', '$b = 1$'] } },
                { answer: '$9y²$', mark: 4, why: '$(3y)² = 9y²$ وليس $3y²$', explain: { kind: 'identity', id: 'diff', a: '$3y$', b: '$1$', terms: ['$9y²$', '$6y$', '$1$'] } },
                { answer: '$−6y$', mark: 4, why: 'الحد الأوسط $−2 × 3y × 1 = −6y$ ، وإشارة $+$ المكتوبة قبله تبقى.', explain: { kind: 'identity', id: 'diff', a: '$3y$', b: '$1$', terms: ['$9y²$', '$6y$', '$1$'] } },
              ],
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 6,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'complete',
              page: 54,
              exam: { year: 2025, q: 'السؤال الثالث' },
              q: 'إذا كان $−3x > 15$ فإنّ:',
              lines: [['$x $', { blank: 0 }, '$ −5$']],
              tiles: ['$<$', '$>$', '$≤$', '$≥$'],
              blanks: [
                {
                  answer: '$<$',
                  mark: 6,
                  why: 'نعكس جهة التراجح عند القسمة على عدد سالب.',
                  explain: { kind: 'numberLine', at: -5, op: '<', lines: ['$−3x > 15$', 'نقسم على $−3$ ونعكس الاتجاه', '$x < −5$'] },
                },
              ],
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 6,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'complete',
              page: 63,
              exam: { year: 2025, q: 'س3' },
              q: 'أكمل:',
              lines: [['أسطوانة دورانية ارتفاعها $h = 6cm$ ونصف قطر قاعدتها $r = 4cm$ ، عندئذ حجمها $V = $', { blank: 0 }, '$ cm³$']],
              tiles: ['$96π$', '$48π$', '$32π$', '$144π$'],
              blanks: [
                { answer: '$96π$', mark: 6, why: 'الحجم = مساحة القاعدة × الارتفاع، ونصف القطر يُربّع.', explain: { kind: 'lines', lines: ['$V = πr² × h$', '$V = π × 4² × 6$', '$V = 16π × 6 = 96π cm³$'] } },
              ],
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 6,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'complete',
              page: 10,
              exam: { year: 2025, q: 'س3' },
              lines: [['$GCD(180, 18) = $', { blank: 0 }]],
              tiles: ['$18$', '$180$', '$9$', '$1$'],
              blanks: [{ answer: '$18$', mark: 6, why: '$180 = 10 × 18$ ، فالعدد $18$ قاسم للعدد $180$', explain: { kind: 'euclid', a: 180, b: 18 } }],
            },
          ],
        },
      ],
    },
    {
      title: 'ثانياً — حلّ التمارين الأربعة الآتية (75 درجة لكل تمرين)',
      questions: [
        {
          title: 'التمرين الأول',
          marks: 75,
          lessons: ['alg-5-2', 'alg-2-2', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 85,
              exam: { year: 2025, q: 'التمرين الأول' },
              q: 'ليكن التابع $f$ المعرّف وفق العلاقة: $f(x) = x² − x − 6$\nالمطلوب:',
              parts: [
                {
                  q: 'احسب كلاً من: $f(−1)$ و $f(1/2)$',
                  steps: [
                    {
                      q: 'نعوّض $x = −1$ :',
                      choices: ['$(−1)² − (−1) − 6$', '$−1² − 1 − 6$', '$(−1)² − 1 − 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نضع $−1$ بين قوسين في كل مكان يظهر فيه $x$',
                      explain: { kind: 'lines', lines: ['$f(x) = x² − x − 6$', '$f(−1) = (−1)² − (−1) − 6$'] },
                    },
                    {
                      q: '$f(−1) = $',
                      choices: ['$−4$', '$−6$', '$−8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$(−1)² = 1$ و $−(−1) = +1$', '$f(−1) = 1 + 1 − 6$', '$f(−1) = −4$'] },
                    },
                    {
                      q: 'نعوّض $x = 1/2$ :',
                      choices: ['$(1/2)² − 1/2 − 6$', '$2 × 1/2 − 1/2 − 6$', '$(1/2)² + 1/2 − 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$f(1/2) = (1/2)² − 1/2 − 6$', '$(1/2)² = 1/4$ وليس $1$'] },
                    },
                    {
                      q: '$f(1/2) = $',
                      choices: ['$−25/4$', '$−21/4$', '$−11/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نوحّد المقامات على $4$',
                      explain: { kind: 'lines', lines: ['$f(1/2) = 1/4 − 1/2 − 6$', '$= 1/4 − 2/4 − 24/4$', '$f(1/2) = −25/4$'] },
                    },
                  ],
                },
                {
                  q: 'جد أسلاف العدد $(−6)$',
                  steps: [
                    {
                      q: 'المساواة:',
                      choices: ['$x² − x − 6 = −6$', '$(x − 3)(x + 2) = 0$', '$x² − x − 6 = 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'السلف هو العدد $x$ الذي صورته $−6$ ، أي $f(x) = −6$',
                      explain: { kind: 'lines', lines: ['$f(x) = −6$', '$x² − x − 6 = −6$'] },
                    },
                    {
                      q: 'بالإصلاح:',
                      choices: ['$x² − x = 0$', '$x² − x − 12 = 0$', '$x² = −x$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$x² − x − 6 + 6 = 0$', '$x² − x = 0$'] },
                    },
                    {
                      q: 'نحلّل:',
                      choices: ['$x(x − 1) = 0$', '$x(x − x) = 0$', '$(x − 1)² = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$x² − x = x × x − 1 × x$', '$= x(x − 1)$'] },
                    },
                    {
                      q: 'أسلاف $(−6)$ :',
                      choices: ['$0$ و $1$', '$1$ فقط', '$0$ و $−1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'لا ننسى الحل $x = 0$ من العامل $x$',
                      explain: { kind: 'lines', lines: ['$x = 0$ أو $x − 1 = 0$', '$x = 0$ أو $x = 1$', 'تحقق: $f(0) = −6$ و $f(1) = 1 − 1 − 6 = −6$'] },
                    },
                  ],
                },
                {
                  q: 'انشر المقدار $A = (x − 3)(x + 2)$ ، ثم تحقّق أن $f(x) = A$ ، ثم حلّ المعادلة $f(x) = 0$',
                  steps: [
                    {
                      q: '$A = (x − 3)(x + 2) = $',
                      choices: ['$x² − x − 6$', '$x² + x − 6$', '$x² − 6$', '$x² − x + 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب كل حد من القوس الأول بكل حد من الثاني.',
                      explain: { kind: 'lines', lines: ['$A = x × x + x × 2 − 3 × x − 3 × 2$', '$= x² + 2x − 3x − 6$', '$= x² − x − 6$'] },
                    },
                    {
                      q: 'بالمقارنة مع $f(x) = x² − x − 6$ :',
                      choices: ['$f(x) = A$', '$f(x) = −A$', '$f(x) ≠ A$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$A = x² − x − 6$', '$f(x) = x² − x − 6$', '$f(x) = A = (x − 3)(x + 2)$'] },
                    },
                    {
                      q: 'لحل $f(x) = 0$ نستعمل الصيغة المحللة:',
                      choices: ['$x − 3 = 0$ أو $x + 2 = 0$', '$x² − x = 6$ ← $x = 6$', '$x − 3 = x + 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'خاصة الجداء الصفري: الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$(x − 3)(x + 2) = 0$', '$x − 3 = 0$ أو $x + 2 = 0$'] },
                    },
                    {
                      q: 'الحلول:',
                      choices: ['$x = 3$ أو $x = −2$', '$x = −3$ أو $x = 2$', '$x = 3$ أو $x = 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$x − 3 = 0$ ← $x = 3$', '$x + 2 = 0$ ← $x = −2$', '$x = 3$ أو $x = −2$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الثاني',
          marks: 75,
          lessons: ['alg-6-1', 'alg-6-2', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 101,
              exam: { year: 2025, q: 'التمرين الثاني' },
              q: 'نضع في كيس $10$ كرات متماثلة مُرقّمة بالأرقام $(1, 1, 1, 1, 2, 3, 3, 4, 4, 4)$. نسحب من الكيس عشوائياً كرة واحدة ونقرأ الرقم المسجّل عليها.\nارسم شجرة الإمكانات لهذه التجربة محمّلاً فروعها بالاحتمالات المناسبة.',
              tree: [
                { label: '$1$', p: '$4/10$' },
                { label: '$2$', p: '$1/10$' },
                { label: '$3$', p: '$2/10$' },
                { label: '$4$', p: '$3/10$' },
              ],
              tiles: ['$4/10$', '$1/10$', '$2/10$', '$3/10$', '$1/4$', '$5/10$'],
              mark: 25,
              why: 'احتمال كل رقم = عدد كراته ÷ $10$',
              explain: { kind: 'lines', lines: ['$1$ : $4$ كرات ، $2$ : كرة ، $3$ : كرتان ، $4$ : $3$ كرات', '$P(1) = 4/10$ ، $P(2) = 1/10$', '$P(3) = 2/10$ ، $P(4) = 3/10$', 'تحقق: $4/10 + 1/10 + 2/10 + 3/10 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 101,
              exam: { year: 2025, q: 'التمرين الثاني' },
              q: 'نضع في كيس $10$ كرات متماثلة مُرقّمة بالأرقام $(1, 1, 1, 1, 2, 3, 3, 4, 4, 4)$. نسحب من الكيس عشوائياً كرة واحدة ونقرأ الرقم المسجّل عليها.\nالمطلوب:',
              parts: [
                {
                  q: 'نعرّف الحدث $A$ : (سحب كرة تحمل رقماً أصغر تماماً من $4$) احسب $P(A)$ واحسب $P(A′)$ حيث $A′$ الحدث المعاكس للحدث $A$',
                  steps: [
                    {
                      q: 'نكتب $P(A)$ :',
                      choices: ['$P(A) = P(1) + P(2) + P(3)$', '$P(A) = P(1) + P(2) + P(3) + P(4)$', '$P(A) = P(1) × P(2) × P(3)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '«أصغر تماماً من $4$» لا يشمل $4$',
                      explain: { kind: 'lines', lines: ['النتائج الموافقة: $1$ ، $2$ ، $3$', '$P(A) = P(1) + P(2) + P(3)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$7/10$', '$3/10$', '$7/30$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$4/10 + 1/10 + 2/10$', '$P(A) = 7/10$'] },
                    },
                    {
                      q: '$P(A′) = 1 − P(A) = $',
                      choices: ['$3/10$', '$7/10$', '$17/10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مجموع احتمالي حدثين متعاكسين يساوي $1$',
                      explain: { kind: 'lines', lines: ['$P(A′) = 1 − 7/10$', '$= 3/10$', 'تحقق: $A′$ هو سحب الرقم $4$ ، و $P(4) = 3/10$'] },
                    },
                  ],
                },
                {
                  q: 'احسب المدى والوسيط للعيّنة $S$',
                  steps: [
                    {
                      q: 'المدى:',
                      choices: ['$E = 4 − 1 = 3$', '$E = 4 − 2 = 2$', '$E = 10 − 1 = 9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'أكبر مفردة $4$ وأصغرها $1$',
                      explain: { kind: 'lines', lines: ['أكبر مفردة $4$', 'أصغر مفردة $1$', '$E = 4 − 1 = 3$'] },
                    },
                    {
                      q: 'عدد المفردات زوجي $2n = 10$ ، فالوسيط متوسط المفردتين اللتين ترتيبهما:',
                      choices: ['$5$ و $6$', '$5$ فقط', '$4$ و $5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$n = 5$ ، والمفردتان ترتيبهما $n$ و $n + 1$',
                      explain: { kind: 'lines', lines: ['$2n = 10$', '$n = 5$', 'المفردتان ترتيبهما $5$ و $6$'] },
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$M = 2.5$', '$M = 2$', '$M = 3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'المفردة الخامسة $2$ والسادسة $3$',
                      explain: { kind: 'lines', lines: ['$1, 1, 1, 1, 2, 3, 3, 4, 4, 4$', 'المفردة الخامسة $2$ والسادسة $3$', '$M = (2 + 3) ÷ 2$', '$M = 5/2 = 2.5$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 75,
          lessons: ['geo-2-1', 'geo-1-2', 'alg-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              exam: { year: 2025, q: 'التمرين الثالث' },
              figure: F25,
              q: 'في الشكل المجاور المثلث $ORF$ قائم في $F$ وفيه $FO = 2$\nالمثلث $OMN$ قائم في $N$ ، $ON = 8$ ، $MN = x$ ، $OM = x + 4$\nالمطلوب:',
              parts: [
                {
                  q: 'تحقّق أن قيمة $x$ تساوي $6$',
                  steps: [
                    {
                      q: 'في المثلث $OMN$ القائم في $N$ (فيثاغورث):',
                      choices: ['$OM² = ON² + MN²$', '$ON² = OM² + MN²$', '$MN² = OM² + ON²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الوتر $[OM]$ يقابل القائمة $N$',
                      explain: {
                        kind: 'figure',
                        figure: F25,
                        steps: [
                          { text: 'القائمة في $N$ ، فالوتر $[OM]$', hl: ['∠ONM', 'OH', 'HM'] },
                          { text: 'الضلعان القائمان $[ON]$ و $[MN]$', hl: ['ON', 'MN'] },
                        ],
                        result: '$OM² = ON² + MN²$',
                      },
                    },
                    {
                      q: 'نعوّض وننشر:',
                      choices: ['$x² + 8x + 16 = 64 + x²$', '$x² + 16 = 64 + x²$', '$x² + 4x + 16 = 64 + x²$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$(x + 4)² = x² + 8x + 16$ ، والخطأ نسيان الحد $2ab$',
                      explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$4$', terms: ['$x²$', '$8x$', '$16$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$x = 6$', '$x = 10$', '$x = 48$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$x² + 8x + 16 = 64 + x²$', '$8x = 64 − 16 = 48$', '$x = 48/8 = 6$', 'تحقق: $6² + 8² = 100 = 10²$'] },
                    },
                  ],
                },
                {
                  q: 'علّل لماذا $MN ∥ FR$ ، ثم اكتب النسب الثلاث للمثلثين $ORF$ ، $MON$ ، واحسب الطول $OR$',
                  steps: [
                    {
                      q: 'التعليل:',
                      choices: ['$(MN)$ و $(FR)$ عموديان على المستقيم نفسه $(FN)$', '$MN = FR$', '$(MN)$ و $(FR)$ يمران بالنقطة $O$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                      explain: {
                        kind: 'figure',
                        figure: F25,
                        steps: [
                          { text: '$(FR) ⊥ (FN)$ لأن $ORF$ قائم في $F$', hl: ['∠RFO', 'FR'] },
                          { text: '$(MN) ⊥ (FN)$ لأن $OMN$ قائم في $N$', hl: ['∠ONM', 'MN'] },
                        ],
                        result: '$(MN) ∥ (FR)$',
                      },
                    },
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$OR/OM = OF/ON = RF/MN$', '$OR/ON = OF/OM = RF/MN$', '$OR/OM = OF/ON = MN/RF$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(RM)$ و $(FN)$ متقاطعان في $O$ و $(RF) ∥ (MN)$',
                      explain: {
                        kind: 'figure',
                        figure: F25,
                        steps: [
                          { text: '$R$ و $O$ و $M$ على استقامة: $OR/OM$', hl: ['RO', 'OH', 'HM'] },
                          { text: '$F$ و $O$ و $N$ على استقامة: $OF/ON$', hl: ['FO', 'ON'] },
                          { text: 'المتوازيان: $RF/MN$', hl: ['FR', 'MN'] },
                        ],
                        result: '$OR/OM = OF/ON = RF/MN$',
                      },
                    },
                    {
                      q: 'نعوّض في $OR/OM = OF/ON$ ($OM = x + 4 = 10$):',
                      choices: ['$OR/10 = 2/8$', '$OR/6 = 2/8$', '$OR/10 = 8/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$OM = 6 + 4 = 10$', '$OR/10 = 2/8$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$OR = 5/2$', '$OR = 40$', '$OR = 3/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$8 × OR = 2 × 10$', '$OR = 20/8$', '$OR = 5/2 = 2.5$'] },
                    },
                  ],
                },
                {
                  q: 'اكتب عبارة $sin Ô$ في المثلثين $OHN$ ، $OMN$ واستنتج الطول $NH$',
                  steps: [
                    {
                      q: 'في المثلث $OHN$ القائم في $H$ : $sin Ô = $',
                      choices: ['$NH/ON$', '$OH/ON$', '$NH/OH$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الجيب = المقابل ÷ الوتر، والوتر هنا $[ON]$',
                      explain: {
                        kind: 'figure',
                        figure: F25,
                        steps: [
                          { text: 'الضلع المقابل للزاوية $Ô$ هو $[NH]$', hl: ['∠NOM', 'NH'] },
                          { text: 'الوتر يقابل القائمة $H$ : $[ON]$', hl: ['∠NHM', 'ON'] },
                        ],
                        result: '$sin Ô = NH/ON$',
                      },
                    },
                    {
                      q: 'في المثلث $OMN$ القائم في $N$ : $sin Ô = $',
                      choices: ['$MN/OM = 6/10$', '$ON/OM = 8/10$', '$MN/ON = 6/8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: {
                        kind: 'figure',
                        figure: F25,
                        steps: [
                          { text: 'المقابل للزاوية $Ô$ هو $[MN] = 6$', hl: ['∠NOM', 'MN'] },
                          { text: 'الوتر $[OM] = 10$', hl: ['OH', 'HM'] },
                        ],
                        result: '$sin Ô = 6/10$',
                      },
                    },
                    {
                      q: 'نساوي العبارتين:',
                      choices: ['$NH/8 = 6/10$', '$NH/8 = 8/10$', '$NH/10 = 6/8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$sin Ô = NH/ON = NH/8$', '$sin Ô = 6/10$', '$NH/8 = 6/10$'] },
                    },
                    {
                      q: '$NH = $',
                      choices: ['$24/5$', '$32/5$', '$15/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$NH = 8 × 6/10$', '$NH = 48/10$', '$NH = 24/5 = 4.8$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الرابع',
          marks: 75,
          lessons: ['geo-4-1', 'geo-4-3', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 74,
              exam: { year: 2025, q: 'التمرين الرابع' },
              figure: cone2025,
              q: 'مخروط دوراني ارتفاعه $SO₁ = 12 cm$ ونصف قطر قاعدته $6 cm$\nنقطع المخروط بمستوٍ يوازي قاعدته ويبعد عنها مسافة $4 cm$\nالمطلوب:',
              parts: [
                {
                  q: 'احسب حجم المخروط الذي مركز قاعدته $O₁$',
                  steps: [
                    {
                      q: 'القانون:',
                      choices: ['$V = 1/3 πr² h$', '$V = πr² h$', '$V = 1/3 × 2πr × h$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$S = πr²$', '$V = 1/3 S h = 1/3 πr² h$'] },
                    },
                    {
                      q: 'التعويض:',
                      choices: ['$V = 1/3 × π × 6² × 12$', '$V = 1/3 × π × 12² × 6$', '$V = 1/3 × π × 6 × 12$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نربّع نصف القطر $6$ ونضرب بالارتفاع $12$',
                      explain: { kind: 'lines', lines: ['$r = 6$ ، $h = SO₁ = 12$', '$V = 1/3 × π × 6² × 12$'] },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$V = 144π cm³$', '$V = 432π cm³$', '$V = 288π cm³$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$6² = 36$', '$V = 1/3 × 36π × 12 = 12π × 12$', '$V = 144π cm³$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $O₂N$',
                  steps: [
                    {
                      q: 'نسبة التصغير $k = SO₂/SO₁ = $',
                      choices: ['$8/12 = 2/3$', '$4/12 = 1/3$', '$12/8 = 3/2$', '$4/6 = 2/3$'],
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
                {
                  q: 'تحقّق أن $SA = √180$ واكتبه بالصيغة $a√5$ واستنتج $sin SÂO$',
                  steps: [
                    {
                      q: 'في المثلث $SO₁A$ القائم في $O₁$ (فيثاغورث):',
                      choices: ['$SA² = SO₁² + O₁A²$', '$SO₁² = SA² + O₁A²$', '$SA = SO₁ + O₁A$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحور $[SO₁]$ عمودي على القاعدة، فالوتر هو المولّد $[SA]$',
                      explain: { kind: 'figure', figure: cone2025, steps: [{ text: 'القائمة في $O₁$', hl: ['∠SPA'] }, { text: 'الوتر $[SA]$ والضلعان $[SO₁]$ و $[O₁A]$', hl: ['SQ', 'QP', 'PA'] }], result: '$SA² = SO₁² + O₁A²$' },
                    },
                    {
                      q: '$SA² = $',
                      choices: ['$12² + 6² = 144 + 36 = 180$', '$12² − 6² = 108$', '$12 + 6 = 18$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$SA² = 12² + 6²$', '$= 144 + 36 = 180$', '$SA = √180$'] },
                    },
                    {
                      q: '$SA = √180 = $',
                      choices: ['$6√5$', '$5√6$', '$36√5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$180 = 36 × 5$ و $√36 = 6$',
                      explain: { kind: 'sqrt', c: 180 },
                    },
                    {
                      q: '$sin SÂO = $',
                      choices: ['$SO₁/SA = 12/(6√5) = 2/√5$', '$O₁A/SA = 6/(6√5) = 1/√5$', '$SO₁/O₁A = 12/6 = 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الجيب = المقابل للزاوية $A$ ÷ الوتر $SA$',
                      explain: { kind: 'lines', lines: ['المقابل للزاوية $A$ هو $SO₁ = 12$ ، والوتر $SA = 6√5$', '$sin SÂO = 12/(6√5)$', '$= 2/√5 = 2√5/5$'] },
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
          lessons: ['alg-4-1', 'alg-4-3', 'alg-4-2'],
          items: [
            {
              kind: 'exercise',
              page: 65,
              exam: { year: 2025, q: 'المسألة الأولى' },
              q: 'لتكن جملة المعادلتين:\n$d: x − 2y = 0$\n$Δ: 2x − y = 6$\nالمطلوب:',
              parts: [
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'من المعادلة $d$ :',
                      choices: ['$x = 2y$', '$x = −2y$', '$y = 2x$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'ننقل $−2y$ إلى الطرف الآخر فتتغير إشارته.',
                      explain: { kind: 'lines', lines: ['$x − 2y = 0$', '$x = 2y$'] },
                    },
                    {
                      q: 'نعوّض في $Δ$ :',
                      choices: ['$2(2y) − y = 6$', '$2y − y = 6$', '$2(2y) − y = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نعوّض $x$ كاملاً: $2x = 2 × 2y$',
                      explain: { kind: 'lines', lines: ['$2x − y = 6$', '$2(2y) − y = 6$', '$4y − y = 6$'] },
                    },
                    {
                      q: '$3y = 6$ ، إذن:',
                      choices: ['$y = 2$', '$y = 3$', '$y = 18$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3y = 6$', '$y = 6/3 = 2$'] },
                    },
                    {
                      q: 'حل الجملة:',
                      choices: ['$(4, 2)$', '$(2, 4)$', '$(1, 2)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الحل ثنائية مرتبة $(x, y)$ : قيمة $x$ أولاً.',
                      explain: { kind: 'lines', lines: ['$x = 2y = 2 × 2$', '$x = 4$', 'الحل $(4, 2)$ ، تحقق: $4 − 4 = 0$ و $8 − 2 = 6$'] },
                    },
                  ],
                },
                {
                  q: 'جد إحداثيي $A$ نقطة تقاطع $Δ$ مع محور التراتيب $Oy$',
                  steps: [
                    {
                      q: 'على محور التراتيب $x = 0$ ، نعوّض في $Δ$ :',
                      choices: ['$2(0) − y = 6$', '$2x − 0 = 6$', '$0 − 2y = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'كل نقطة من محور التراتيب فاصلتها $0$',
                      explain: { kind: 'lines', lines: ['$A ∈ Oy$ ⇒ $x = 0$', '$2(0) − y = 6$', '$−y = 6$'] },
                    },
                    {
                      q: '$A = $',
                      choices: ['$(0, −6)$', '$(0, 6)$', '$(3, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$−y = 6$ ⇒ $y = −6$ ، و $(3, 0)$ تقاطع $Δ$ مع محور الفواصل.',
                      explain: { kind: 'lines', lines: ['$−y = 6$', '$y = −6$', '$A(0, −6)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2025, q: 'المسألة الأولى' },
              q: 'في الجملة السابقة: ارسم في معلم متجانس المستقيمين $Δ$ ، $d$ ثم جد إحداثيي $M$ نقطة تقاطعهما.',
              range: 6,
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: 2x − y = 6$',
                  line: { eq: '$Δ$', m: 2, c: -6 },
                  mark: 10,
                  why: 'نعوّض $x = 0$ ثم $y = 0$ في $2x − y = 6$',
                  explain: { kind: 'graph', steps: ['$2x − y = 6$ ⇒ $y = 2x − 6$', '$x = 0$ ⇒ $y = −6$', '$y = 0$ ⇒ $x = 3$'], graph: { lines: [{ eq: '$Δ: y = 2x − 6$', m: 2, c: -6 }], points: [{ x: 0, y: -6 }, { x: 3, y: 0 }], range: 6 } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: x − 2y = 0$',
                  line: { eq: '$d$', m: 0.5, c: 0 },
                  mark: 10,
                  why: 'المستقيم $d$ يمر بالمبدأ لأن $0 − 2(0) = 0$',
                  explain: { kind: 'graph', steps: ['$x − 2y = 0$ ⇒ $y = (1/2)x$', '$x = 0$ ⇒ $y = 0$', '$x = 2$ ⇒ $y = 1$'], graph: { lines: [{ eq: '$d: y = (1/2)x$', m: 0.5, c: 0 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 2, y: 1 }], range: 6 } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة التقاطع $M$',
                  x: 4,
                  y: 2,
                  label: 'M',
                  mark: 5,
                  why: 'النقطة $(0, −6)$ تقع على $Δ$ فقط، و $(0, 0)$ على $d$ فقط.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$Δ: y = 2x − 6$', m: 2, c: -6 }, { eq: '$d: y = (1/2)x$', m: 0.5, c: 0 }], range: 6 },
                    meet: [4, 2],
                    result: '$M(4, 2)$ — وهي حل الجملة نفسه في الطلب الأول.',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 72,
              exam: { year: 2025, q: 'المسألة الأولى' },
              graph: { lines: [{ eq: '$Δ$', m: 2, c: -6 }, { eq: '$d$', m: 0.5, c: 0 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0, y: -6, label: 'A' }, { x: 4, y: 2, label: 'M' }], range: 6 },
              q: 'في الشكل السابق: $O(0, 0)$ ، $A(0, −6)$ ، $M(4, 2)$',
              parts: [
                {
                  q: 'احسب $S$ مساحة المثلث $OAM$',
                  steps: [
                    {
                      q: 'نأخذ القاعدة $[OA]$ على محور التراتيب، فالارتفاع الموافق لها هو:',
                      choices: ['بعد $M$ عن محور التراتيب: فاصلتها $4$', 'ترتيب $M$ : $2$', 'الطول $OM$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الارتفاع عمودي على القاعدة، والقاعدة على محور التراتيب، فالارتفاع أفقي طوله فاصلة $M$',
                      explain: {
                        kind: 'graph',
                        graph: { lines: [{ eq: '$Δ$', m: 2, c: -6 }, { eq: '$d$', m: 0.5, c: 0 }, { eq: '$y = 2$', m: 0, c: 2, dashed: true }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0, y: -6, label: 'A' }, { x: 4, y: 2, label: 'M' }, { x: 0, y: 2 }], range: 6 },
                        steps: ['القاعدة $[OA]$ على محور التراتيب', 'العمود من $M$ على محور التراتيب أفقي', 'طوله فاصلة $M$'],
                        result: 'الارتفاع $= 4$',
                      },
                    },
                    {
                      q: 'طول القاعدة $OA = $',
                      choices: ['$6$', '$−6$', '$3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'الطول موجب دائماً.',
                      explain: { kind: 'lines', lines: ['$O(0, 0)$ و $A(0, −6)$', '$OA = 6$'] },
                    },
                    {
                      q: '$S = $',
                      choices: ['$(1/2) × 6 × 4 = 12$', '$6 × 4 = 24$', '$(1/2) × 6 × 2 = 6$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مساحة المثلث = نصف القاعدة × الارتفاع.',
                      explain: { kind: 'lines', lines: ['$S = (1/2) × OA × 4$', '$S = (1/2) × 6 × 4$', '$S = 12$ وحدة مربعة'] },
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
          lessons: ['geo-3-1', 'geo-3-3', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              exam: { year: 2025, q: 'المسألة الثانية' },
              figure: P2,
              q: 'في الشكل المرسوم جانباً: دائرة فيها $OA = 6$\nرُسم داخلها نصف مسدس منتظم $ABCD$ ، $DX$ مماس للدائرة في $D$\nالمستقيم $(OC)$ يقطع المماس في النقطة $M$\nالمطلوب:',
              parts: [
                {
                  q: 'أثبت أن المثلث $ABD$ قائم.',
                  steps: [
                    {
                      q: 'التعليل:',
                      choices: ['$ABD$ مرسوم في دائرة وأحد أضلاعه $[AD]$ قطر فيها', '$AB = BD$', '$ABCD$ نصف مسدس فزواياه $120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الزاوية المحيطية التي تقابل نصف دائرة قائمة.',
                      explain: {
                        kind: 'figure',
                        figure: P2X,
                        steps: [
                          { text: '$[AD]$ قطر لأنه يمر بالمركز $O$', hl: ['DA', 'O'] },
                          { text: 'الزاوية $ABD$ محيطية تقابل نصف دائرة', hl: ['AB', 'BD'] },
                        ],
                        result: '$∠ABD = 90°$',
                        hl: ['∠ABD'],
                      },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$ABD$ قائم في $B$', '$ABD$ قائم في $D$', '$ABD$ قائم في $A$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: 'الزاوية القائمة رأسها على الدائرة ويقابلها القطر', hl: ['∠ABD'] }], result: 'المثلث $ABD$ قائم في $B$' },
                    },
                  ],
                },
                {
                  q: 'احسب قياسات زوايا المثلث $OMD$',
                  steps: [
                    {
                      q: '$∠MDO = $',
                      choices: ['$90°$ لأن المماس عمودي على نصف القطر $[OD]$', '$60°$ لأنها زاوية المسدس', '$45°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المماس للدائرة عمودي على نصف القطر في نقطة التماس.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$(DX)$ مماس في $D$', hl: ['DX'] }, { text: 'ونصف القطر $[OD]$', hl: ['DA'] }], result: '$∠MDO = 90°$', hl: ['∠ODM'] },
                    },
                    {
                      q: '$∠DOC = $',
                      choices: ['$360°/6 = 60°$', '$360°/4 = 90°$', '$180°/6 = 30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$[DC]$ ضلع في مسدس منتظم مركزه $O$ ، فالزاوية المركزية $360°/n$',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$[DC]$ ضلع في المسدس المنتظم', hl: ['CD'] }, { text: 'الزاوية المركزية $= 360°/6$', hl: ['∠DOC'] }], result: '$∠MOD = ∠DOC = 60°$' },
                    },
                    {
                      q: '$∠DMO = $',
                      choices: ['$30°$', '$60°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: 'مجموع زوايا المثلث $OMD$ يساوي $180°$', hl: ['∠ODM', '∠DOC'] }, { text: '$∠DMO = 180° − (90° + 60°)$', hl: ['∠DMO'] }], result: '$∠DMO = 30°$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أن المثلث $DCM$ متساوي الساقين واستنتج طول $CM$',
                  steps: [
                    {
                      q: '$∠MDC = $',
                      choices: ['$30°$ لأنها مماسية تساوي نصف المركزية $∠DOC$', '$60°$ لأنها تساوي $∠DOC$', '$90°$ لأن $DX$ مماس'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الزاوية المماسية تقاس بنصف قياس الزاوية المركزية المشتركة معها بالقوس نفسه.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$∠MDC$ مماسية تقابل القوس $DC$', hl: ['∠MDC'] }, { text: 'المركزية التي تقابل القوس نفسه $∠DOC = 60°$', hl: ['∠DOC'] }], result: '$∠MDC = 60° ÷ 2 = 30°$' },
                    },
                    {
                      q: 'بما أن $∠DMC = ∠DMO = 30°$ :',
                      choices: ['$∠MDC = ∠DMC$ فالمثلث $DCM$ متساوي الساقين و $CD = CM$', '$DC = DM$', 'المثلث $DCM$ قائم في $C$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المثلث الذي فيه زاويتان متساويتان متساوي الساقين، والضلعان المتساويان يقابلان الزاويتين.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$∠MDC = 30°$', hl: ['∠MDC'] }, { text: '$∠DMC = 30°$', hl: ['∠DMO'] }], result: 'المثلث $DCM$ متساوي الساقين رأسه $C$' },
                    },
                    {
                      q: '$DC = $',
                      choices: ['$6$ لأن ضلع المسدس المنتظم يساوي نصف قطر دائرته', '$12$ لأنه يساوي القطر', '$3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'المثلث $ODC$ متساوي الساقين ($OD = OC$) وفيه زاوية $60°$ ، فهو متساوي الأضلاع.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$OD = OC = 6$ نصفا قطرين', hl: ['DA', 'O'] }, { text: 'و $∠DOC = 60°$ ، فالمثلث $ODC$ متساوي الأضلاع', hl: ['∠DOC', 'CD'] }], result: '$DC = 6$' },
                    },
                    {
                      q: '$CM = $',
                      choices: ['$6$', '$12$', '$6√3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$CM = DC$ (الساقان)', '$CM = 6$', 'وكذلك $OM = OC + CM = 12$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن الرباعي $OBMD$ رباعي دائري، وعيّن مركز الدائرة المارة برؤوسه.',
                  steps: [
                    {
                      q: 'المثلثان $MOB$ و $MOD$ طبوقان ($OB = OD$ ، $OM$ مشترك ، $∠MOB = ∠MOD = 60°$) ، إذن:',
                      choices: ['$∠MBO = ∠MDO = 90°$', '$∠MBO = 60°$', '$MB = OB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$∠COB = 60°$ لأن $[CB]$ ضلع في المسدس، و $M$ على $(OC)$',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$OB = OD = 6$ و $OM$ ضلع مشترك', hl: ['OB', 'OM'] }, { text: '$∠MOB = ∠MOD = 60°$ (حالة ضلعين وزاوية محصورة)', hl: ['∠DOC'] }, { text: 'من التطابق: $∠MBO = ∠MDO$', hl: ['∠MBO', '∠ODM'] }], result: '$∠MBO = 90°$' },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$∠MDO + ∠MBO = 180°$ فالرباعي $OBMD$ دائري', '$∠MDO = ∠MBO$ فقط فهو متوازي أضلاع', '$OB = OD$ فهو معين'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان هذا الرباعي دائرياً.',
                      explain: { kind: 'lines', lines: ['$∠MDO = 90°$ و $∠MBO = 90°$', '$90° + 90° = 180°$', 'زاويتان متقابلتان متكاملتان ⇒ $OBMD$ رباعي دائري'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'pick',
              page: 49,
              exam: { year: 2025, q: 'المسألة الثانية' },
              q: 'في الشكل السابق: عيّن مركز الدائرة المارة برؤوس الرباعي $OBMD$',
              figure: P2,
              tasks: [
                {
                  q: 'اكبس على مركز الدائرة المارة بالنقاط $O$ ، $B$ ، $M$ ، $D$',
                  answer: 'C',
                  mark: 5,
                  why: 'المثلثان $MDO$ و $MBO$ قائمان ووترهما المشترك $[MO]$ ، فالمركز منتصف $[MO]$ ، وهو $C$ لأن $OC = CM = 6$',
                  explain: {
                    kind: 'figure',
                    figure: P2X,
                    steps: [
                      { text: 'المثلث $MDO$ قائم في $D$ : مركز دائرته منتصف وتره $[MO]$', hl: ['∠ODM', 'OM'] },
                      { text: 'والمثلث $MBO$ قائم في $B$ ووتره $[MO]$ أيضاً', hl: ['∠MBO'] },
                      { text: '$OC = 6$ و $CM = 6$ ، فـ $C$ منتصف $[MO]$', hl: ['C'] },
                    ],
                    result: 'المركز هو $C$ ونصف القطر $6$',
                  },
                  result: 'المركز $C$ منتصف $[MO]$',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
