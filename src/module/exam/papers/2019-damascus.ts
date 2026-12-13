import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة دمشق، PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 33 – 36 (الأسئلة ص 33 – 34).
// لا يوجد سلّم رسمي: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية على نمط السلّم.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100

/** دائرة القاعدة بالمنظور (من geo-4-1): نقاط مخفية id0 … id31 ، النصف الخلفي متقطّع */
function ellipse(id: string, cx: number, cy: number, rx: number, ry: number) {
  const n = 32
  const points: Pt[] = []
  const segments: Sg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${id}${i}`, x: r2(cx + rx * Math.cos(t)), y: r2(cy + ry * Math.sin(t)), hide: true })
    segments.push({ from: `${id}${i}`, to: `${id}${(i + 1) % n}`, dashed: Math.sin((2 * Math.PI * (i + 0.5)) / n) > 0 })
  }
  return { points, segments }
}

// ---------- الأشكال ----------

/** س2: مخروط دوراني ارتفاعه 2 ونصف قطر قاعدته 3 */
const coneB = ellipse('b', 0, 0, 3, 0.7)
const CONE: Figure = {
  points: [...coneB.points, { id: 'S', x: 0, y: 2, at: 'n' }, { id: 'O', x: 0, y: 0, at: 'sw' }, { id: 'M', x: 3, y: 0, at: 'e' }],
  segments: [
    ...coneB.segments,
    { from: 'S', to: 'b0' },
    { from: 'S', to: 'b16' },
    { from: 'S', to: 'O', dashed: true, label: 'h = 2' },
    { from: 'O', to: 'M', dashed: true, label: 'r = 3' },
  ],
  angles: [{ at: 'O', from: 'M', to: 'S', right: true }],
}

/** التمرين الأول: MNK قائم في N (من geo-1-2 مع أطوال الورقة) */
const MNK: Figure = {
  points: [
    { id: 'N', x: 0, y: 0, at: 'sw' },
    { id: 'M', x: 4.24, y: 0, at: 'se' },
    { id: 'K', x: 0, y: 1.41, at: 'n' },
  ],
  segments: [
    { from: 'N', to: 'M', label: '√8 + √2' },
    { from: 'N', to: 'K', label: '√8 − √2' },
    { from: 'K', to: 'M' },
  ],
  angles: [
    { at: 'N', from: 'M', to: 'K', right: true },
    { at: 'M', from: 'N', to: 'K' },
  ],
}

/** التمرين الثالث: دائرة مركزها O ونصف قطرها 4 ، [AB] قطر ، ∠CAO = 45° ، ∠BOD = 30° */
const CIRC: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'C', x: 0, y: 4, at: 'n' },
    { id: 'D', x: 3.46, y: 2, at: 'ne' },
  ],
  circles: [{ center: 'O', r: 4 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'O', to: 'C' },
    { from: 'O', to: 'D' },
    { from: 'C', to: 'D' },
  ],
  angles: [
    { at: 'A', from: 'O', to: 'C', label: '45°' },
    { at: 'O', from: 'B', to: 'D', label: '30°' },
    { at: 'O', from: 'C', to: 'A' },
    { at: 'O', from: 'D', to: 'C' },
    { at: 'C', from: 'A', to: 'O' },
  ],
}

/** التمرين الرابع: (AB) ∥ (ED) (F19d من geo-2-1) */
const THALES: Figure = {
  points: [
    { id: 'F', x: 1, y: 5, at: 'n' },
    { id: 'D', x: 0, y: 0, at: 'sw' },
    { id: 'E', x: 6, y: 0, at: 'se' },
    { id: 'B', x: 0.75, y: 3.75, at: 'w' },
    { id: 'A', x: 2.25, y: 3.75, at: 'e' },
  ],
  segments: [
    { from: 'F', to: 'B', label: 'x − 3' },
    { from: 'B', to: 'D', label: '2x − 3' },
    { from: 'F', to: 'A', label: '2' },
    { from: 'A', to: 'E', label: '6' },
    { from: 'A', to: 'B', color: '#c0392b' },
    { from: 'D', to: 'E' },
  ],
}

/** المسألة الثانية: دائرة مركزها O ونصف قطرها 6 ، القوس AM = 120° ، (MH) ⊥ (AB) ، (OE) ⊥ (AM) */
const P2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 6, y: 0, at: 'e' },
    { id: 'B', x: -6, y: 0, at: 'w' },
    { id: 'M', x: -3, y: 5.2, at: 'nw' },
    { id: 'H', x: -3, y: 0, at: 's' },
    { id: 'E', x: 1.5, y: 2.6, at: 'n' },
  ],
  circles: [{ center: 'O', r: 6 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'M' },
    { from: 'B', to: 'M' },
    { from: 'M', to: 'H' },
    { from: 'O', to: 'E' },
    { from: 'O', to: 'M', dashed: true },
  ],
  angles: [
    { at: 'H', from: 'O', to: 'M', right: true },
    { at: 'E', from: 'A', to: 'O', right: true },
    { at: 'A', from: 'M', to: 'B' },
    { at: 'B', from: 'A', to: 'M' },
    { at: 'M', from: 'B', to: 'A' },
    { at: 'M', from: 'B', to: 'H' },
    { at: 'O', from: 'E', to: 'A' },
  ],
}

const CONE_Q = 'تأمّل الشكل المجاور، مخروط دوراني ارتفاعه $h = 2 cm$ ونصف قطر قاعدته $r = 3 cm$ ، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة:\n'

export const paper_2019_damascus: Paper = {
  id: '2019-damascus',
  year: 2019,
  label: 'دورة 2019 — دمشق',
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
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 12,
              mark: 15,
              exam: { year: 2019, q: 'س1 – دمشق' },
              q: 'القاسم المشترك الأكبر للعددين $147$ , $105$ هو:',
              options: ['$21$', '$7$', '$5$'],
              answer: 0,
              why: 'خوارزمية إقليدس: آخر باقٍ غير معدوم هو $21$ ، و $7$ و $5$ قاسمان مشتركان لكنهما ليسا الأكبر.',
              explain: { kind: 'euclid', a: 147, b: 105 },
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
              exam: { year: 2019, q: 'س1 – دمشق' },
              q: 'ثلث العدد $3⁴$ يساوي:',
              options: ['$27$', '$81$', '$9$'],
              answer: 0,
              why: 'ثلث العدد يعني قسمته على $3$ : $3⁴ ÷ 3 = 3³$ ، أما $81$ فهو $3⁴$ نفسه.',
              explain: { kind: 'lines', lines: ['$3⁴ = 81$', 'ثلثه: $3⁴ ÷ 3 = 3⁴⁻¹ = 3³$', '$3³ = 27$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'mcq',
              page: 67,
              mark: 15,
              exam: { year: 2019, q: 'س1 – دمشق' },
              q: 'في الفراغ مجموعة النقاط التي مسافاتها متساوية وتساوي $5$ عن نقطة ثابتة $O$ هي:',
              options: ['مجسم كروي', 'كرة', 'دائرة'],
              answer: 1,
              why: 'النقاط $M$ التي تحقق $OM = 5$ تشكّل سطحاً كروياً (كرة)، والمجسم الكروي يحوي داخلها أيضاً.',
              explain: { kind: 'lines', lines: ['النقاط $M$ تحقق $OM = 5$', 'هذا تعريف السطح الكروي (الكرة) الذي مركزه $O$ ونصف قطره $5$', 'المجسم الكروي $OM ≤ 5$ ، والدائرة في مستوٍ فقط'] },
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
              page: 81,
              mark: 15,
              exam: { year: 2019, q: 'س1 – دمشق' },
              q: '$f$ تابع معرّف بالصيغة $f(x) = (x − 5)²$ فإن $f(3)$ يساوي:',
              options: ['$−4$', '$4$', '$2$'],
              answer: 1,
              why: 'نعوّض $x = 3$ ، ومربع العدد السالب موجب.',
              explain: { kind: 'lines', lines: ['$f(3) = (3 − 5)²$', '$= (−2)²$', '$= 4$'] },
            },
          ],
        },
      ],
    },
    // ================= أولاً — السؤال الثاني =================
    {
      title: 'أولاً — السؤال الثاني: تأمّل الشكل المجاور، مخروط دوراني، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة (40 درجة)',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 64,
              figure: CONE,
              exam: { year: 2019, q: 'س2 – دمشق' },
              q: CONE_Q + 'مساحة القاعدة $S = 6π cm²$',
              answer: false,
              why: 'القاعدة دائرة: $S = πr² = 9π cm²$ ، و $6π$ هو محيطها $2πr$',
              explain: { kind: 'lines', lines: ['$S = πr²$', '$S = π × 3²$', '$S = 9π cm² ≠ 6π cm²$', 'العبارة غلط'] },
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
              page: 64,
              figure: CONE,
              exam: { year: 2019, q: 'س2 – دمشق' },
              q: CONE_Q + 'حجم المخروط $V = 6π cm³$',
              answer: true,
              why: 'حجم المخروط $1/3 × S × h = 1/3 × 9π × 2$',
              explain: { kind: 'lines', lines: ['$V = 1/3 × S × h$', '$V = 1/3 × 9π × 2$', '$V = 6π cm³$', 'العبارة صح'] },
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
              figure: CONE,
              exam: { year: 2019, q: 'س2 – دمشق' },
              q: CONE_Q + 'مقطع المخروط الدوراني بمستوٍ يوازي قاعدته هو دائرة مصغّرة عن دائرة القاعدة.',
              answer: true,
              why: 'مقطع المخروط الدوراني بمستوٍ يوازي قاعدته دائرة هي تصغير لدائرة القاعدة.',
              explain: { kind: 'lines', lines: ['المستوي يوازي القاعدة', 'المقطع دائرة مركزها على الارتفاع', 'نصف قطرها $r′ = k × r$ حيث $k < 1$', 'العبارة صح'] },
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
              figure: CONE,
              exam: { year: 2019, q: 'س2 – دمشق' },
              q: CONE_Q + 'إذا تغيّر الارتفاع وأصبح $h = 1 cm$ فإن حجم المخروط الجديد يساوي نصف حجم المخروط الأصلي.',
              answer: true,
              why: 'الحجم $1/3 S h$ يتناسب مع الارتفاع عندما تبقى القاعدة نفسها.',
              explain: { kind: 'lines', lines: ['$S = π × 3² = 9π$', 'الأصلي: $V = 1/3 × 9π × 2 = 6π cm³$', 'الجديد: $V = 1/3 × 9π × 1 = 3π cm³$', '$3π$ نصف $6π$'] },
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
          lessons: ['alg-1-4', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 9,
              figure: MNK,
              exam: { year: 2019, q: 'التمرين الأول – دمشق' },
              q: '$MNK$ مثلث قائم في $N$ و $NK = √8 − √2$ و $MN = √8 + √2$ ، المطلوب:',
              parts: [
                {
                  q: 'اكتب كلاً من $NK$ و $MN$ بالشكل $a√2$',
                  steps: [
                    {
                      q: 'نكتب $√8$ بالشكل $a√2$ :',
                      choices: ['$√8 = 2√2$', '$√8 = 4√2$', '$√8 = 2√4$'],
                      answer: 0,
                      mark: 6,
                      tag: 'method',
                      why: '$8 = 4 × 2$ و $√4 = 2$',
                      explain: { kind: 'sqrt', c: 8 },
                    },
                    {
                      q: '$MN = √8 + √2 = $',
                      choices: ['$3√2$', '$√10$', '$2√2$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: '$2√2 + √2 = (2 + 1)√2$ ، ولا نجمع ما تحت الجذر.',
                      explain: { kind: 'lines', lines: ['$MN = 2√2 + √2$', '$= (2 + 1)√2$', '$MN = 3√2$'] },
                    },
                    {
                      q: '$NK = √8 − √2 = $',
                      choices: ['$√2$', '$√6$', '$2$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: '$2√2 − √2 = (2 − 1)√2$',
                      explain: { kind: 'lines', lines: ['$NK = 2√2 − √2$', '$= (2 − 1)√2$', '$NK = √2$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $tan M$ واكتبه بشكل كسر مختزل.',
                  steps: [
                    {
                      q: 'في المثلث $MNK$ القائم في $N$ :',
                      choices: ['$tan M = NK/MN$', '$tan M = MN/NK$', '$tan M = NK/MK$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الظل = المقابلة ÷ المجاورة: المقابلة للزاوية $M$ هي $NK$ والمجاورة $MN$',
                      explain: {
                        kind: 'figure',
                        figure: MNK,
                        steps: [
                          { text: 'المقابلة للزاوية $M$ : $NK$', hl: ['∠NMK', 'NK'] },
                          { text: 'المجاورة للزاوية $M$ : $MN$', hl: ['MN'] },
                        ],
                        result: '$tan M = NK/MN$',
                      },
                    },
                    {
                      q: '$tan M = $',
                      choices: ['$1/3$', '$3$', '$1/√10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نختصر $√2$ من البسط والمقام.',
                      explain: { kind: 'lines', lines: ['$tan M = √2/(3√2)$', '$tan M = 1/3$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $MK$',
                  steps: [
                    {
                      q: 'مبرهنة فيثاغورث في المثلث $MNK$ القائم في $N$ :',
                      choices: ['$MK² = MN² + NK²$', '$MK = MN + NK$', '$MN² = MK² + NK²$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '$[MK]$ هو الوتر لأنه يقابل الزاوية القائمة $N$',
                      explain: {
                        kind: 'figure',
                        figure: MNK,
                        steps: [
                          { text: 'الوتر يقابل القائمة $N$ : $MK$', hl: ['KM', '∠MNK'] },
                          { text: 'مربع الوتر = مجموع مربعي الضلعين القائمين', hl: ['MN', 'NK'] },
                        ],
                        result: '$MK² = MN² + NK²$',
                      },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$MK² = 18 + 2 = 20$', '$MK² = 9 + 2 = 11$', '$MK² = 18 − 2 = 16$'],
                      answer: 0,
                      mark: 6,
                      tag: 'sub',
                      why: '$(3√2)² = 9 × 2 = 18$ و $(√2)² = 2$',
                      explain: { kind: 'lines', lines: ['$(3√2)² = 9 × 2 = 18$', '$(√2)² = 2$', '$MK² = 18 + 2 = 20$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$MK = 2√5$', '$MK = 4√5$', '$MK = 10$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: '$√20 = √(4 × 5) = 2√5$',
                      explain: { kind: 'sqrt', c: 20 },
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
          lessons: ['alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 36,
              exam: { year: 2019, q: 'التمرين الثاني – دمشق' },
              q: '$E = (2x + 3)² − 16$',
              parts: [
                {
                  q: 'حلّل العبارة $E$ إلى جداء عاملين.',
                  steps: [
                    {
                      q: 'نكتب $16 = 4²$ فتصبح $E$ :',
                      choices: ['$E = (2x + 3)² − 4²$ فرق مربعين', '$E = (2x + 3 − 4)²$', '$E = (2x + 3)² − 8²$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '$a² − b² = (a − b)(a + b)$',
                      explain: { kind: 'identity', id: 'product', a: '$(2x + 3)$', b: '$4$', terms: ['$(2x + 3)²$', '$16$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$E = (2x − 1)(2x + 7)$', '$E = (2x + 1)(2x + 7)$', '$E = (2x − 13)(2x + 19)$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: '$2x + 3 − 4 = 2x − 1$ و $2x + 3 + 4 = 2x + 7$',
                      explain: { kind: 'lines', lines: ['$E = (2x + 3 − 4)(2x + 3 + 4)$', '$E = (2x − 1)(2x + 7)$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $E = 0$',
                  steps: [
                    {
                      q: 'خاصة الجداء الصفري:',
                      choices: ['$2x − 1 = 0$ أو $2x + 7 = 0$', '$2x − 1 = 0$ و $2x + 7 = 0$ معاً', '$(2x + 3)² = 0$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$(2x − 1)(2x + 7) = 0$', '$2x − 1 = 0$ أو $2x + 7 = 0$'] },
                    },
                    {
                      q: 'حلول المعادلة:',
                      choices: ['$x = 1/2$ أو $x = −7/2$', '$x = −1/2$ أو $x = 7/2$', '$x = 2$ أو $x = −7$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: '$2x = 1$ و $2x = −7$ ثم نقسم على $2$',
                      explain: { kind: 'lines', lines: ['$2x − 1 = 0$ ⇒ $x = 1/2$', '$2x + 7 = 0$ ⇒ $x = −7/2$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $E$ عندما $x = −1/2$',
                  steps: [
                    {
                      q: 'نعوّض في الشكل المحلّل:',
                      choices: ['$E = (−1 − 1)(−1 + 7)$', '$E = (1 − 1)(1 + 7)$', '$E = (−1/2 − 1)(−1/2 + 7)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$2 × (−1/2) = −1$',
                      explain: { kind: 'lines', lines: ['$2x = 2 × (−1/2) = −1$', '$E = (−1 − 1)(−1 + 7)$'] },
                    },
                    {
                      q: '$E = $',
                      choices: ['$−12$', '$12$', '$−8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(−2) × 6 = −12$ ، وللتحقق: $(−1 + 3)² − 16 = 4 − 16$',
                      explain: { kind: 'lines', lines: ['$E = (−2) × 6$', '$E = −12$', 'تحقق: $(2 × (−1/2) + 3)² − 16 = 2² − 16 = −12$'] },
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
          lessons: ['geo-3-1', 'geo-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: CIRC,
              exam: { year: 2019, q: 'التمرين الثالث – دمشق' },
              q: 'في الشكل المجاور دائرة مركزها $O$ ونصف قطرها $4$ ، فيها $∠BOD = 30°$ ، $∠CAO = 45°$ ، والمطلوب:',
              parts: [
                {
                  q: 'احسب قياس كلٍّ من $∠AOC$ و القوس $CD$',
                  steps: [
                    {
                      q: 'المثلث $AOC$ :',
                      choices: ['متساوي الساقين لأن $OA = OC$ (نصفا قطر)', 'متساوي الأضلاع', 'قائم في $A$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '$A$ و $C$ على الدائرة، فبعداهما عن المركز يساويان نصف القطر.',
                      explain: {
                        kind: 'figure',
                        figure: CIRC,
                        steps: [
                          { text: '$OA = OC = 4$ نصفا قطر', hl: ['OA', 'OC'] },
                          { text: 'زاويتا القاعدة متساويتان: $∠OCA = ∠OAC = 45°$', hl: ['∠OAC', '∠ACO'] },
                        ],
                        result: '$AOC$ متساوي الساقين',
                      },
                    },
                    {
                      q: '$∠AOC = $',
                      choices: ['$90°$', '$45°$', '$135°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: {
                        kind: 'figure',
                        figure: CIRC,
                        steps: [{ text: '$∠AOC = 180° − (45° + 45°)$', hl: ['∠COA'] }],
                        result: '$∠AOC = 90°$',
                      },
                    },
                    {
                      q: 'الزاوية المركزية $∠COD = $',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 6,
                      tag: 'sub',
                      why: 'الزوايا $∠AOC$ و $∠COD$ و $∠DOB$ متجاورة ومجموعها $180°$ لأن $[AB]$ قطر.',
                      explain: {
                        kind: 'figure',
                        figure: CIRC,
                        steps: [
                          { text: '$∠AOC + ∠COD + ∠DOB = 180°$', hl: ['∠COA', '∠DOC', '∠BOD'] },
                          { text: '$∠COD = 180° − (90° + 30°)$' },
                        ],
                        result: '$∠COD = 60°$',
                      },
                    },
                    {
                      q: 'قياس القوس $CD$ :',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: 'قياس القوس يساوي قياس الزاوية المركزية المقابلة له.',
                      explain: { kind: 'lines', lines: ['$∠COD$ مركزية تقابل القوس $CD$', 'قياس القوس $CD = ∠COD$', '$= 60°$'] },
                    },
                  ],
                },
                {
                  q: 'ما نوع المثلث $COD$ واستنتج طول $CD$',
                  steps: [
                    {
                      q: 'المثلث $COD$ :',
                      choices: ['متساوي الأضلاع', 'متساوي الساقين فقط', 'قائم في $O$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'متساوي الساقين ( $OC = OD$ ) وزاوية رأسه $60°$ فهو متساوي الأضلاع.',
                      explain: {
                        kind: 'figure',
                        figure: CIRC,
                        steps: [
                          { text: '$OC = OD = 4$ نصفا قطر', hl: ['OC', 'OD'] },
                          { text: '$∠COD = 60°$ ، فكل من زاويتي القاعدة $(180° − 60°) ÷ 2 = 60°$', hl: ['∠DOC'] },
                        ],
                        result: '$COD$ متساوي الأضلاع',
                      },
                    },
                    {
                      q: '$CD = $',
                      choices: ['$4$', '$8$', '$4√2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'أضلاع المثلث المتساوي الأضلاع متساوية: $CD = OC$',
                      explain: { kind: 'lines', lines: ['$CD = OC = OD$', '$CD = 4$'] },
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
          lessons: ['geo-2-1', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              figure: THALES,
              exam: { year: 2019, q: 'التمرين الرابع – دمشق' },
              q: 'في الشكل المجاور: $BF = x − 3$ ، $DB = 2x − 3$ ، $AB ∥ ED$ و $AE = 6$ و $AF = 2$ ، المطلوب:',
              parts: [
                {
                  q: 'احسب قيمة $x$ ثم أوجد طول $BD$',
                  steps: [
                    {
                      q: 'من مبرهنة النسب الثلاث في المثلثين $FBA$ و $FDE$ :',
                      choices: ['$FB/FD = FA/FE$', '$FB/BD = FA/FE$', '$FB/FD = FA/AE$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'النسب بين أضلاع المثلث الصغير وأضلاع المثلث الكبير المقابلة، من الرأس $F$',
                      explain: {
                        kind: 'figure',
                        figure: THALES,
                        steps: [
                          { text: '$(AB) ∥ (ED)$', hl: ['AB', 'DE'] },
                          { text: '$FB/FD$', hl: ['FB', 'BD'] },
                          { text: '$FA/FE$', hl: ['FA', 'AE'] },
                        ],
                        result: '$FB/FD = FA/FE = BA/DE$',
                      },
                    },
                    {
                      q: '$FD = (x − 3) + (2x − 3)$ و $FE = 2 + 6$ ، فنعوّض:',
                      choices: ['$(x − 3)/(3x − 6) = 2/8$', '$(x − 3)/(2x − 3) = 2/6$', '$(x − 3)/(3x − 6) = 2/6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نأخذ الضلعين كاملين من الرأس $F$',
                      explain: { kind: 'lines', lines: ['$FD = 3x − 6$', '$FE = 8$', '$(x − 3)/(3x − 6) = 2/8$'] },
                    },
                    {
                      q: 'الضرب التقاطعي $8(x − 3) = 2(3x − 6)$ يعطي:',
                      choices: ['$x = 6$', '$x = 3$', '$x = 18/7$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'ننشر ونجمع الحدود المتشابهة.',
                      explain: { kind: 'lines', lines: ['$8x − 24 = 6x − 12$', '$2x = 12$', '$x = 6$'] },
                    },
                    {
                      q: 'إذن $BD = 2x − 3$ :',
                      choices: ['$BD = 9$', '$BD = 3$', '$BD = 12$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 6$',
                      explain: { kind: 'lines', lines: ['$BD = 2 × 6 − 3$', '$BD = 9$', 'تحقق: $FB/FD = 3/12 = 2/8$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة $2x − 3 ≥ 1$',
                  steps: [
                    {
                      q: 'نضيف $3$ إلى الطرفين:',
                      choices: ['$2x ≥ 4$', '$2x ≥ −2$', '$2x ≤ 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إضافة العدد نفسه إلى الطرفين لا تغيّر اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x − 3 + 3 ≥ 1 + 3$', '$2x ≥ 4$'] },
                    },
                    {
                      q: 'حلول المتراجحة:',
                      choices: ['$x ≥ 2$', '$x ≤ 2$', '$x ≥ −1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نقسم على $2$ وهو موجب فلا يتغير الاتجاه.',
                      explain: { kind: 'numberLine', at: 2, op: '≥', lines: ['$2x ≥ 4$', '$x ≥ 4/2$', '$x ≥ 2$'] },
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
          lessons: ['alg-6-1', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 101,
              exam: { year: 2019, q: 'التمرين الخامس – دمشق' },
              q: 'كيس يحوي عشر كرات متماثلة رُقّمت بالأرقام: $1, 1, 1, 2, 2, 2, 2, 3, 4, 4$ ، سحبت منه عشوائياً كرة واحدة. ارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج الموافقة.',
              tree: [
                { label: '$1$', p: '$3/10$' },
                { label: '$2$', p: '$4/10$' },
                { label: '$3$', p: '$1/10$' },
                { label: '$4$', p: '$2/10$' },
              ],
              tiles: ['$3/10$', '$4/10$', '$1/10$', '$2/10$', '$1/4$', '$5/10$'],
              mark: 20,
              why: 'احتمال كل رقم = عدد الكرات التي تحمله ÷ $10$',
              explain: { kind: 'lines', lines: ['الأرقام المختلفة على الكرات: $1$ ، $2$ ، $3$ ، $4$ ، لكل رقم فرع', '$1$ : $3$ كرات ⇒ $3/10$ ، $2$ : $4$ كرات ⇒ $4/10$', '$3$ : كرة ⇒ $1/10$ ، $4$ : كرتان ⇒ $2/10$', 'المجموع $10/10 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 101,
              exam: { year: 2019, q: 'التمرين الخامس – دمشق' },
              q: 'كيس يحوي عشر كرات متماثلة رُقّمت بالأرقام: $1, 1, 1, 2, 2, 2, 2, 3, 4, 4$ ، سحبت منه عشوائياً كرة واحدة. والمطلوب:',
              parts: [
                {
                  q: 'الحدث $A$ : سحب كرة تحمل أحد الرقمين $3$ أو $4$ ، احسب احتمال $A$',
                  steps: [
                    {
                      q: 'نكتب $P(A)$ :',
                      choices: ['$P(A) = P(3) + P(4)$', '$P(A) = P(3) × P(4)$', '$P(A) = P(4)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'احتمال حدث = مجموع احتمالات النتائج المحققة له.',
                      explain: { kind: 'lines', lines: ['$A$ يتحقق بالنتيجتين $3$ و $4$', '$P(A) = P(3) + P(4)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$3/10$', '$2/100$', '$7/10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$1/10 + 2/10$',
                      explain: { kind: 'lines', lines: ['$P(A) = 1/10 + 2/10$', '$P(A) = 3/10$'] },
                    },
                  ],
                },
                {
                  q: 'احسب وسيط العيّنة الإحصائية $4, 4, 3, 2, 2, 2, 2, 1, 1, 1$',
                  steps: [
                    {
                      q: 'عدد المفردات $2n = 10$ زوجي، فالوسيط متوسط المفردتين اللتين ترتيبهما:',
                      choices: ['$5$ و $6$', '$5$ فقط', '$4$ و $5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$n = 5$ ، والمفردتان ترتيبهما $n$ و $n + 1$',
                      explain: { kind: 'lines', lines: ['$2n = 10$', '$n = 5$', 'المفردتان ترتيبهما $5$ و $6$'] },
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$M = 2$', '$M = 2.5$', '$M = 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المفردة الخامسة $2$ والسادسة $2$',
                      explain: { kind: 'lines', lines: ['$1, 1, 1, 2, 2, 2, 2, 3, 4, 4$', 'المفردة الخامسة $2$ والسادسة $2$', '$M = (2 + 2) ÷ 2$', '$M = 2$'] },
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
              exam: { year: 2019, q: 'المسألة الأولى – دمشق' },
              q: 'ليكن $(d)$ ، $(Δ)$ مستقيمان معادلتاهما على التوالي:\n$d: y = 4x − 2$\n$Δ: y = 2x$\nالمطلوب:',
              parts: [
                {
                  q: 'تحقّق أيّ النقطتين $A(1, 2)$ ، $B(2, 5)$ تنتمي للمستقيم $(d)$',
                  steps: [
                    {
                      q: 'من أجل $A(1, 2)$ :',
                      choices: ['$4 × 1 − 2 = 2$ ، فالنقطة $A$ تنتمي إلى $(d)$', '$4 × 2 − 2 = 6 ≠ 1$ ، فالنقطة $A$ لا تنتمي', '$2 × 1 = 2$ ، فالنقطة $A$ تنتمي إلى $(d)$'],
                      answer: 0,
                      mark: 8,
                      tag: 'sub',
                      why: 'نعوّض الفاصلة في $4x − 2$ ونقارن الناتج مع الترتيب.',
                      explain: { kind: 'lines', lines: ['$x = 1$ : $y = 4 × 1 − 2 = 2$', 'وترتيب $A$ هو $2$', '$A ∈ (d)$'] },
                    },
                    {
                      q: 'من أجل $B(2, 5)$ :',
                      choices: ['$4 × 2 − 2 = 6 ≠ 5$ ، فالنقطة $B$ لا تنتمي إلى $(d)$', '$4 × 2 − 2 = 6$ ، فالنقطة $B$ تنتمي إلى $(d)$', '$4 × 5 − 2 = 18 ≠ 2$ ، فالنقطة $B$ لا تنتمي'],
                      answer: 0,
                      mark: 7,
                      tag: 'sub',
                      why: 'نقطة $(d)$ التي فاصلتها $2$ هي $(2, 6)$',
                      explain: {
                        kind: 'graph',
                        steps: ['$A(1, 2)$ : $4 × 1 − 2 = 2$ ✓', '$B(2, 5)$ : $4 × 2 − 2 = 6 ≠ 5$ ✗'],
                        graph: { lines: [{ eq: '$y = 4x − 2$', m: 4, c: -2 }], points: [{ x: 1, y: 2, label: 'A' }, { x: 2, y: 5, label: 'B' }], range: 6 },
                        result: '$A$ تنتمي إلى $(d)$ ، و $B$ لا تنتمي',
                      },
                    },
                  ],
                },
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'بالمساواة بين عبارتي $y$ :',
                      choices: ['$4x − 2 = 2x$', '$4x − 2 = 2y$', '$4x − 2 + 2x = 0$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'الطرفان الأيمنان يساويان $y$ نفسه، فنساويهما.',
                      explain: { kind: 'lines', lines: ['$y = 4x − 2$ و $y = 2x$', '$4x − 2 = 2x$'] },
                    },
                    {
                      q: 'حل الجملة:',
                      choices: ['$(1, 2)$', '$(2, 1)$', '$(−1, −2)$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      why: '$2x = 2$ فـ $x = 1$ ثم $y = 2 × 1$',
                      explain: { kind: 'lines', lines: ['$4x − 2x = 2$', '$x = 1$', '$y = 2 × 1 = 2$', 'الحل $(1, 2)$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كانت $M$ نقطة تقاطع $d$ مع محور الفواصل و $N$ نقطة تقاطع $d$ مع محور التراتيب، جد إحداثيات كلٍّ من $M$ و $N$',
                  steps: [
                    {
                      q: 'على محور الفواصل $y = 0$ :',
                      choices: ['$M(1/2, 0)$', '$M(0, −2)$', '$M(2, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نحل $4x − 2 = 0$',
                      explain: { kind: 'lines', lines: ['$4x − 2 = 0$', '$4x = 2$', '$x = 1/2$', '$M(1/2, 0)$'] },
                    },
                    {
                      q: 'على محور التراتيب $x = 0$ :',
                      choices: ['$N(0, −2)$', '$N(0, 2)$', '$N(−2, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 0$ في معادلة $d$',
                      explain: { kind: 'lines', lines: ['$y = 4 × 0 − 2$', '$y = −2$', '$N(0, −2)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2019, q: 'المسألة الأولى – دمشق' },
              q: 'في معلم متجانس ارسم كلاً من $(d)$ ، $(Δ)$',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = 4x − 2$',
                  line: { eq: '$d$', m: 4, c: -2 },
                  mark: 10,
                  why: 'نقطتان منه: $N(0, −2)$ و $(1, 2)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = −2$', '$x = 1$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$d: y = 4x − 2$', m: 4, c: -2 }], points: [{ x: 0, y: -2 }, { x: 1, y: 2 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = 2x$',
                  line: { eq: '$Δ$', m: 2, c: 0 },
                  mark: 10,
                  why: 'يمر بالمبدأ $(0, 0)$ وبالنقطة $(1, 2)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$Δ: y = 2x$', m: 2, c: 0 }], points: [{ x: 0, y: 0 }, { x: 1, y: 2 }] } },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 69,
              exam: { year: 2019, q: 'المسألة الأولى – دمشق' },
              q: 'في الشكل السابق: $M(1/2, 0)$ و $N(0, −2)$ نقطتا تقاطع $d$ مع المحورين.',
              parts: [
                {
                  q: 'احسب مساحة المثلث $OMN$',
                  steps: [
                    {
                      q: 'المثلث $OMN$ قائم في $O$ ، ضلعاه القائمان:',
                      choices: ['$OM = 1/2$ و $ON = 2$', '$OM = 1/2$ و $ON = −2$', '$OM = 2$ و $ON = 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحوران متعامدان، والطول موجب دائماً.',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$d: y = 4x − 2$', m: 4, c: -2 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0.5, y: 0, label: 'M' }, { x: 0, y: -2, label: 'N' }], range: 3 }, steps: ['$OM = 1/2$', '$ON = |−2| = 2$'], result: 'الزاوية $O$ قائمة' },
                    },
                    {
                      q: 'مساحة المثلث $OMN$ :',
                      choices: ['$1/2$', '$1$', '$2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مساحة المثلث القائم = جداء الضلعين القائمين ÷ $2$',
                      explain: { kind: 'lines', lines: ['$S = (OM × ON) ÷ 2$', '$S = (1/2 × 2) ÷ 2$', '$S = 1/2$'] },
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
          lessons: ['geo-3-1', 'geo-2-1', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: P2,
              exam: { year: 2019, q: 'المسألة الثانية – دمشق' },
              q: 'في الشكل المرسوم جانباً: دائرة مركزها $O$ ونصف قطرها $6$ ، فيها $(OE)$ يعامد $(AM)$ و $(MH)$ يعامد $(AB)$ ، وقياس القوس $AM = 120°$ ، والمطلوب:',
              parts: [
                {
                  q: 'احسب قياس زوايا المثلث $BAM$ وأطوال أضلاعه.',
                  steps: [
                    {
                      q: '$∠AMB = $',
                      choices: ['$90°$ محيطية تقابل نصف دائرة', '$60°$ محيطية تقابل القوس $AM$', '$120°$ مركزية'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: '$[AB]$ قطر، والمحيطية التي تقابل نصف دائرة قائمة.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$[AB]$ قطر يمر بالمركز $O$', hl: ['AB', 'O'] }, { text: '$∠AMB$ محيطية تقابل نصف الدائرة', hl: ['∠BMA'] }], result: '$∠AMB = 90°$' },
                    },
                    {
                      q: '$∠ABM = $',
                      choices: ['$60°$', '$120°$', '$30°$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: 'محيطية تقابل القوس $AM$ ، فقياسها نصف قياسه.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠ABM$ محيطية تقابل القوس $AM = 120°$', hl: ['∠ABM'] }, { text: '$∠ABM = 120° ÷ 2$' }], result: '$∠ABM = 60°$' },
                    },
                    {
                      q: '$∠BAM = $',
                      choices: ['$30°$', '$60°$', '$45°$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$∠BAM = 180° − (90° + 60°)$', '$∠BAM = 30°$'] },
                    },
                    {
                      q: 'أطوال الضلعين $AB$ و $BM$ :',
                      choices: ['$AB = 12$ و $BM = 6$', '$AB = 6$ و $BM = 3$', '$AB = 12$ و $BM = 6√3$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: '$AB$ قطر $= 2 × 6$ ، و $BM$ يقابل الزاوية $30°$ فهو نصف الوتر.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$AB = 2R = 12$', hl: ['AB'] }, { text: '$[BM]$ يقابل $∠BAM = 30°$ ، فطوله نصف الوتر $AB$', hl: ['BM', '∠MAB'] }], result: '$AB = 12$ ، $BM = 6$' },
                    },
                    {
                      q: '$AM = $',
                      choices: ['$6√3$', '$6√5$', '$108$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: 'فيثاغورث في المثلث $AMB$ القائم في $M$',
                      explain: { kind: 'lines', lines: ['$AM² = AB² − BM²$', '$AM² = 144 − 36 = 108$', '$AM = √108 = 6√3$'] },
                    },
                  ],
                },
                {
                  q: 'احسب طول $OE$ ثم $cos(∠EOA)$ ، ثم علّل تساوي الزاويتين $∠OAE$ ، $∠BMH$',
                  steps: [
                    {
                      q: 'المستقيمان $(OE)$ و $(BM)$ :',
                      choices: ['متوازيان لأنهما عموديان على المستقيم $(AM)$', 'متعامدان', 'متقاطعان في $A$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$(OE) ⊥ (AM)$', hl: ['OE', '∠AEO'] }, { text: '$(BM) ⊥ (AM)$ لأن $∠AMB = 90°$', hl: ['BM', '∠BMA'] }], result: '$(OE) ∥ (BM)$' },
                    },
                    {
                      q: 'من مبرهنة النسب الثلاث في المثلثين $AOE$ و $ABM$ :',
                      choices: ['$AO/AB = OE/BM$ ⇒ $6/12 = OE/6$', '$AO/AB = OE/AM$ ⇒ $6/12 = OE/6√3$', '$AO/OB = OE/BM$ ⇒ $6/6 = OE/6$'],
                      answer: 0,
                      mark: 8,
                      tag: 'sub',
                      why: '$(OE) ∥ (BM)$ و $O$ على $[AB]$ و $E$ على $[AM]$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$AO/AB$', hl: ['OA', 'AB'] }, { text: '$OE/BM$', hl: ['OE', 'BM'] }], result: '$6/12 = OE/6$' },
                    },
                    {
                      q: '$OE = $',
                      choices: ['$3$', '$12$', '$3√3$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$OE = 6 × 6 ÷ 12$',
                      explain: { kind: 'lines', lines: ['$OE = 6 × 6/12$', '$OE = 3$'] },
                    },
                    {
                      q: 'في المثلث $OEA$ القائم في $E$ : $cos(∠EOA) = $',
                      choices: ['$OE/OA = 3/6 = 1/2$', '$EA/OA = 3√3/6$', '$OA/OE = 6/3 = 2$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'التجيب = المجاور ÷ الوتر، والوتر $OA$ يقابل القائمة $E$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: 'المجاور للزاوية $∠EOA$ : $OE = 3$', hl: ['OE', '∠EOA'] }, { text: 'الوتر $OA = 6$ نصف قطر', hl: ['OA'] }], result: '$cos(∠EOA) = 3/6 = 1/2$' },
                    },
                    {
                      q: '$∠OAE = ∠BAM = 30°$ ، و $∠BMH$ :',
                      choices: ['$∠BMH = 30°$ لأن المثلث $BHM$ قائم في $H$ و $∠B = 60°$', '$∠BMH = 60°$ لأنها تساوي $∠B$', '$∠BMH = 90°$ لأن $(MH) ⊥ (AB)$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'الزاويتان الحادتان في المثلث القائم متتامتان: $90° − 60° = 30°$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠OAE$ هي $∠BAM = 30°$', hl: ['∠MAB'] }, { text: 'في $BHM$ القائم في $H$ : $∠BMH = 90° − 60° = 30°$', hl: ['∠BMH', '∠ABM'] }], result: '$∠OAE = ∠BMH = 30°$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أن الرباعي $HOEM$ دائري، عيّن مركز الدائرة المارة برؤوسه واحسب نصف قطرها.',
                  steps: [
                    {
                      q: 'في الرباعي $HOEM$ :',
                      choices: ['$∠OHM + ∠OEM = 90° + 90° = 180°$ متقابلتان متكاملتان', '$OH = OE$', '$∠HOE = ∠HME$'],
                      answer: 0,
                      mark: 14,
                      tag: 'method',
                      why: 'رباعي فيه زاويتان متقابلتان متكاملتان هو رباعي دائري.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠OHM = 90°$ لأن $(MH) ⊥ (AB)$', hl: ['∠MHO'] }, { text: '$∠OEM = 90°$ لأن $(OE) ⊥ (AM)$', hl: ['∠AEO'] }], result: 'الرباعي $HOEM$ دائري' },
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[OM]$', 'منتصف $[HE]$', 'النقطة $O$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'الزاويتان القائمتان $H$ و $E$ تقابلان $[OM]$ فهو قطر في الدائرة.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠OHM = 90°$ و $∠OEM = 90°$ تقابلان $[OM]$', hl: ['OM'] }], result: 'المركز منتصف $[OM]$' },
                    },
                    {
                      q: 'نصف قطرها:',
                      choices: ['$3$', '$6$', '$12$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$OM$ نصف قطر الدائرة الأصلية $= 6$ ، ونصف القطر الجديد نصفه.',
                      explain: { kind: 'lines', lines: ['$OM = 6$', '$R = OM ÷ 2$', '$R = 3$'] },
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
