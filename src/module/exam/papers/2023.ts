import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2023 (الورقة العادية) كاملة متل ما انطرحت، بدرجات سلّم التصحيح الرسمي.
// المصدر: research/math-grade9/notes/exam-2023.md (+ صفحات PDF 2 – 3 و 6 – 9).
// البنود الموجودة بالدروس منسوخة من هناك (نفس الأشكال والشرح والدرجات).

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const SEC = '#f3b6a6'

// ── مقطع مخروط دوراني بمستوٍ يوازي قاعدته (من geo-4-3: coneLearn)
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
  circles: parts.flatMap((p) => p.circles ?? []),
  angles: parts.flatMap((p) => p.angles ?? []),
  fills: parts.flatMap((p) => p.fills ?? []),
  texts: parts.flatMap((p) => p.texts ?? []),
})
const coneLearn: Figure = fig(ring('b', 0, 0, 4, 1.1), ring('m', 0, 4, 2, 0.55), {
  points: [
    { id: 'S', x: 0, y: 8, at: 'n' }, { id: 'O', x: 0, y: 0, at: 'w' }, { id: 'A', x: 4, y: 0, at: 'se' },
    { id: 'I', x: 0, y: 4, at: 'w' }, { id: 'J', x: 2, y: 4, at: 'e' }, { id: 'l0', x: -4, y: 0, hide: true },
  ],
  segments: [
    { from: 'S', to: 'l0' }, { from: 'S', to: 'J' }, { from: 'J', to: 'A' },
    { from: 'S', to: 'I', dashed: true }, { from: 'I', to: 'O', dashed: true }, { from: 'I', to: 'J', dashed: true }, { from: 'O', to: 'A', dashed: true },
  ],
  fills: [{ pts: ringIds('m'), color: SEC }],
  angles: [{ at: 'O', from: 'S', to: 'A', right: true }],
})

// ── التمرين الثاني: ADE متساوي الأضلاع في دائرة مركزها O ، (CD) و (CE) مماسان (من geo-3-1: F2023)
const figEx2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'D', x: 0, y: 2, at: 'n' },
    { id: 'E', x: 1.73, y: -1, at: 'se' },
    { id: 'A', x: -1.73, y: -1, at: 'sw' },
    { id: 'C', x: 3.46, y: 2, at: 'ne' },
  ],
  circles: [{ center: 'O', r: 2 }],
  segments: [
    { from: 'A', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'A' },
    { from: 'O', to: 'D' },
    { from: 'O', to: 'E' },
    { from: 'O', to: 'A' },
    { from: 'C', to: 'D' },
    { from: 'C', to: 'E' },
  ],
  angles: [
    { at: 'O', from: 'E', to: 'D' },
    { at: 'D', from: 'C', to: 'E' },
    { at: 'E', from: 'D', to: 'C' },
    { at: 'C', from: 'E', to: 'D' },
  ],
}

// ── التمرين الخامس: M من [AB] و N من [AC] (من geo-2-2: fig2023)
const figEx5: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'n' },
    { id: 'A', x: 3.2, y: -2.4, at: 'e' },
    { id: 'C', x: -1.8, y: -2.4, at: 'w' },
    { id: 'M', x: 1.52, y: -1.14, at: 'ne' },
    { id: 'N', x: 0.58, y: -2.4, at: 's' },
  ],
  segments: [
    { from: 'B', to: 'M', label: '1.9' },
    { from: 'M', to: 'A', label: '2.1' },
    { from: 'C', to: 'N', label: '19/8' },
    { from: 'N', to: 'A', label: '21/8' },
    { from: 'C', to: 'B', label: '3' },
    { from: 'M', to: 'N', color: '#2f6fd6' },
  ],
  angles: [{ at: 'B', from: 'C', to: 'A' }],
}

// ── المسألة الثانية: نصف دائرة قطرها [AB] = 8 تحته، N عليها (القوس NB = 60°)، MAB قائم في A ومتساوي الساقين
// نصف الدائرة مرسوم بنقاط مخفية كل 15° ، والمنطقة المظلّلة = القطعتان الدائريتان على [AN] و [NB]
const arcPt = (k: number): Pt => ({ id: `~s${k}`, x: r2(4 * Math.cos(Math.PI + (k * Math.PI) / 12)), y: r2(4 * Math.sin(Math.PI + (k * Math.PI) / 12)), hide: true })
const arcA = [1, 2, 3, 4, 5, 6, 7].map(arcPt)
const arcB = [9, 10, 11].map(arcPt)
const semi = ['A', ...arcA.map((p) => p.id), 'N', ...arcB.map((p) => p.id), 'B']
const figP2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'N', x: 2, y: -3.46, at: 'se' },
    { id: 'M', x: -4, y: 8, at: 'n' },
    { id: 'I', x: 0, y: 4, at: 'ne' },
    { id: 'H', x: -4, y: 4, at: 'w' },
    ...arcA,
    ...arcB,
  ],
  segments: [
    ...semi.slice(1).map((id, i): Sg => ({ from: semi[i], to: id })),
    { from: 'A', to: 'B' },
    { from: 'A', to: 'N' },
    { from: 'N', to: 'B' },
    { from: 'M', to: 'H', mark: 2 },
    { from: 'H', to: 'A', mark: 2 },
    { from: 'M', to: 'I', mark: 1 },
    { from: 'I', to: 'B', mark: 1 },
    { from: 'A', to: 'I' },
    { from: 'H', to: 'I', dashed: true },
  ],
  fills: [
    { pts: ['A', ...arcA.map((p) => p.id), 'N'], color: SEC },
    { pts: ['N', ...arcB.map((p) => p.id), 'B'], color: SEC },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'M', right: true },
    { at: 'N', from: 'A', to: 'B' },
    { at: 'I', from: 'A', to: 'B' },
    { at: 'A', from: 'N', to: 'B' },
  ],
}

export const paper_2023: Paper = {
  id: '2023',
  year: 2023,
  label: 'دورة 2023',
  minutes: 120,
  total: 600,
  note: 'الدرجات من سلّم التصحيح الرسمي',
  parts: [
    // ───────────────────────── أولاً — السؤال الأول (60 درجة)
    {
      title: 'أولاً — أجب عن السؤالين الآتيين. السؤال الأول (60 درجة): في كلّ ممّا يأتي أربع إجابات مقترحة واحدة فقط منها صحيحة، دلّ عليها',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 9,
              exam: { year: 2023, q: 'س1' },
              mark: 15,
              q: 'القاسم المشترك الأكبر للعددين $18$ و $35$ هو:',
              options: ['$3$', '$7$', '$9$', '$1$'],
              answer: 3,
              why: 'لا قاسم مشترك لهما غير $1$ ، فهما أوليان فيما بينهما.',
              explain: { kind: 'divisors', a: 18, b: 35 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['geo-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 14,
              exam: { year: 2023, q: 'س1' },
              mark: 15,
              q: 'ناتج $sin 45° + cos 45°$ يساوي:',
              options: ['$2$', '$√2$', '$1$', '$√2/2$'],
              answer: 1,
              why: '$sin 45° = cos 45° = √2/2$',
              explain: { kind: 'lines', lines: ['$sin 45° = √2/2$ و $cos 45° = √2/2$', '$√2/2 + √2/2 = 2√2/2$', '$= √2$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 31,
              exam: { year: 2023, q: 'س1' },
              mark: 15,
              q: 'ناتج $(2⁵ × 2⁻³ × 3²) / (2² × 3⁻¹)$ يساوي:',
              options: ['$16$', '$27$', '$9$', '$4$'],
              answer: 1,
              why: 'نجمع أسس الأساس نفسه في الضرب ونطرحها في القسمة: $3²/3⁻¹ = 3²⁺¹$',
              explain: { kind: 'lines', lines: ['$2⁵ × 2⁻³ = 2²$ ، و $2²/2² = 2⁰ = 1$', '$3²/3⁻¹ = 3²⁺¹ = 3³$', '$= 27$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-6-2'],
          items: [
            {
              kind: 'mcq',
              page: 104,
              exam: { year: 2023, q: 'س1' },
              mark: 15,
              q: 'إذا كان احتمال الحدث $A$ يساوي $1/3$ ، فإن احتمال الحدث المعاكس $A′$ يساوي:',
              options: ['$2/3$', '$1$', '$−2/3$', '$1/3$'],
              answer: 0,
              why: 'مجموع احتمالي حدثين متعاكسين يساوي $1$ ، والاحتمال لا يكون سالباً.',
              explain: { kind: 'lines', lines: ['$P(A′) = 1 − P(A)$', '$= 1 − 1/3$', '$= 2/3$'] },
            },
          ],
        },
      ],
    },

    // ───────────────────────── أولاً — السؤال الثاني (40 درجة)
    {
      title: 'أولاً — السؤال الثاني (40 درجة): ضع في ورقة إجابتك كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ ممّا يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['alg-6-4'],
          items: [
            {
              kind: 'tf',
              page: 108,
              exam: { year: 2023, q: 'س2' },
              mark: 10,
              q: 'وسيط العيّنة $3, 4, 5, 10, 12, 16$ هو العدد $5$ .',
              answer: false,
              why: 'عدد المفردات زوجي، فالوسيط متوسط المفردتين الثالثة والرابعة.',
              explain: { kind: 'lines', lines: ['$2n = 6$ ، $n = 3$', 'المفردتان اللتان ترتيبهما $3$ و $4$ هما $5$ و $10$', '$M = (5 + 10) ÷ 2$', '$M = 15/2 = 7.5$ وليس $5$'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 2',
          marks: 10,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'tf',
              page: 18,
              exam: { year: 2023, q: 'س2' },
              mark: 10,
              q: 'العدد $√20/√5$ هو عدد طبيعي.',
              answer: true,
              why: '$√a/√b = √(a/b)$ ، و $20 ÷ 5 = 4$ مربع كامل.',
              explain: { kind: 'lines', lines: ['$√20/√5 = √(20/5)$', '$= √4$', '$= 2$ ، وهو عدد طبيعي: صح'] },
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
              exam: { year: 2023, q: 'س2' },
              mark: 10,
              q: 'مقطع المخروط الدوراني بمستوٍ يوازي قاعدته هو دائرة.',
              answer: true,
              why: 'مقطع مخروط دوراني بمستوٍ يوازي قاعدته هو دائرة مصغّرة عن دائرة القاعدة.',
              explain: {
                kind: 'figure',
                figure: coneLearn,
                steps: [{ text: 'المستوي يوازي القاعدة ويقطع الارتفاع $[SO]$ في $I$', hl: ['I'] }, { text: 'المقطع دائرة مركزها $I$ ونصف قطرها $IJ$', hl: ['IJ'] }],
                result: 'صح',
              },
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
              exam: { year: 2023, q: 'س2' },
              mark: 10,
              q: 'حجم مكعب طول حرفه $4cm$ يساوي $16 cm³$ .',
              answer: false,
              why: 'حجم المكعب $x³$ لا $x²$',
              explain: { kind: 'lines', lines: ['$V = x³$', '$V = 4³ = 4 × 4 × 4$', '$V = 64 cm³$ ، و $16$ هي مساحة وجه واحد.'] },
            },
          ],
        },
      ],
    },

    // ───────────────────────── ثانياً — التمارين (4 من 5)
    {
      title: 'ثانياً — حلّ أربعة فقط من التمارين الخمسة الآتية (75 درجة لكل تمرين)',
      choose: 4,
      questions: [
        // ── التمرين الأول: الجذور
        {
          title: 'التمرين الأول',
          marks: 75,
          lessons: ['alg-1-4', 'alg-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 20,
              exam: { year: 2023, q: 'التمرين الأول' },
              q: 'ليكن $ABCD$ مستطيل بعداه: $AB = √7 + 2$ و $BC = √7 − 2$ ، وليكن $EFGH$ مربع طول ضلعه $√27 − 2√3$ . المطلوب:',
              parts: [
                {
                  q: 'اكتب $√27 − 2√3$ بالشكل $√a$ ، حيث $a$ عدد طبيعي.',
                  steps: [
                    {
                      q: 'تبسيط الجذر: $√27 =$',
                      choices: ['$√(9 × 3)$', '$√(25 + 2)$', '$√(3 × 3)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نكتب $27$ جداء أكبر مربع كامل يقسمه بعدد آخر: $27 = 9 × 3$',
                      explain: { kind: 'lines', lines: ['المربعات الكاملة: $4, 9, 16, 25$', '$9$ يقسم $27$ : $27 = 9 × 3$', '$√27 = √(9 × 3)$'] },
                    },
                    {
                      q: 'إذن $√27 =$',
                      choices: ['$3√3$', '$9√3$', '$3√9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'sqrt', c: 27 },
                    },
                    {
                      q: '$√27 − 2√3 =$',
                      choices: ['$(3 − 2)√3$', '$(3 − 2)√(27 − 3)$', '$√(27 − 12)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نُخرج $√3$ عاملاً مشتركاً: نجمع الأمثال لا ما تحت الجذر.',
                      explain: { kind: 'lines', lines: ['$√27 − 2√3 = 3√3 − 2√3$', '$= (3 − 2)√3$'] },
                    },
                    {
                      q: 'بالشكل $√a$ :',
                      choices: ['$√3$ ، أي $a = 3$', '$√1$ ، أي $a = 1$', '$√15$ ، أي $a = 15$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$√27 − √12 ≠ √(27 − 12)$ ، فالجذر لا يتوزّع على الطرح.',
                      explain: { kind: 'lines', lines: ['$(3 − 2)√3 = 1 × √3$', '$= √3$', '$a = 3$ عدد طبيعي'] },
                    },
                  ],
                },
                {
                  q: 'احسب مساحة كلٍّ من المستطيل والمربع.',
                  steps: [
                    {
                      q: 'قانون مساحة المستطيل:',
                      choices: ['$S₁ = AB × BC$', '$S₁ = 2(AB + BC)$', '$S₁ = AB²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مساحة المستطيل = الطول × العرض.',
                      explain: { kind: 'lines', lines: ['$S₁ = AB × BC$', '$S₁ = (√7 + 2)(√7 − 2)$'] },
                    },
                    {
                      q: '$(√7 + 2)(√7 − 2) =$',
                      choices: ['$(√7)² − 2²$', '$(√7)² + 2²$', '$(√7 − 2)²$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'المطابقة $(a + b)(a − b) = a² − b²$',
                      explain: { kind: 'identity', id: 'product', a: '$√7$', b: '$2$', terms: ['$(√7)²$', '$2²$'] },
                    },
                    {
                      q: '$(√7)² − 2² =$',
                      choices: ['$7 − 4$', '$49 − 4$', '$7 − 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$(√a)² = a$',
                      explain: { kind: 'lines', lines: ['$(√7)² = 7$', '$2² = 4$', '$7 − 4$'] },
                    },
                    {
                      q: 'مساحة المستطيل $S₁ =$',
                      choices: ['$3$', '$11$', '$5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$S₁ = 7 − 4$', '$S₁ = 3$'] },
                    },
                    {
                      q: 'قانون مساحة المربع:',
                      choices: ['$S₂ = (√27 − 2√3)²$ ، أي (طول الضلع)²', '$S₂ = 4 × (√27 − 2√3)$', '$S₂ = 2 × (√27 − 2√3)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'مساحة المربع = مربع طول ضلعه، والمحيط $4$ أضلاع.',
                      explain: { kind: 'lines', lines: ['$S₂ = (الضلع)²$', '$S₂ = (√27 − 2√3)²$'] },
                    },
                    {
                      q: 'من الطلب الأول نعوّض:',
                      choices: ['$S₂ = (√3)²$', '$S₂ = (3√3)²$', '$S₂ = √3 × 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$√27 − 2√3 = √3$', '$S₂ = (√3)²$'] },
                    },
                    {
                      q: 'مساحة المربع $S₂ =$',
                      choices: ['$3$', '$9$', '$6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$(√3)² = 3$', '$S₂ = 3$'] },
                    },
                  ],
                },
                {
                  q: 'قارن بين مساحتي المستطيل والمربع.',
                  steps: [
                    {
                      q: 'المقارنة:',
                      choices: ['المساحتان متساويتان', 'مساحة المستطيل أكبر', 'مساحة المربع أكبر'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'كلٌّ منهما يساوي $3$',
                      explain: { kind: 'lines', lines: ['$S₁ = 3$', '$S₂ = 3$', '$S₁ = S₂$ : المساحتان متساويتان'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── التمرين الثاني: الدائرة والمماسان
        {
          title: 'التمرين الثاني',
          marks: 75,
          lessons: ['geo-3-3', 'geo-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 53,
              exam: { year: 2023, q: 'التمرين الثاني' },
              figure: figEx2,
              q: 'في الشكل المرسوم جانباً: $ADE$ مثلث متساوي الأضلاع طول ضلعه $3$ ، مرسوم في دائرة مركزها $O$ ، وليكن $(CD)$ و $(CE)$ مماسّين للدائرة. المطلوب:',
              parts: [
                {
                  q: 'احسب قياس الزاوية $∠DOE$ ، واستنتج قياس القوس $DE$',
                  steps: [
                    {
                      q: 'التعليل: $[DE]$ ضلع في مثلث متساوي الأضلاع (مضلع منتظم $n = 3$) مركزه $O$ ، إذن:',
                      choices: ['$∠DOE = 360°/3$', '$∠DOE = 180°/3$', '$∠DOE = 360°/6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$∠AOB = 360°/n$ في المضلع المنتظم.',
                      explain: { kind: 'figure', figure: figEx2, steps: [{ text: '$ADE$ مضلع منتظم عدد أضلاعه $n = 3$ ومركزه $O$', hl: ['AD', 'DE', 'EA', 'O'] }, { text: '$[DE]$ ضلع فيه', hl: ['DE'] }], result: '$∠DOE = 360°/3$', hl: ['∠DOE'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$∠DOE = 120°$', '$∠DOE = 60°$', '$∠DOE = 90°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$∠DOE = 360/3$', '$∠DOE = 120°$'] },
                    },
                    {
                      q: 'قياس القوس $DE$ :',
                      choices: ['$120°$ لأن الزاوية المركزية تقاس بالقوس المقابل لها', '$60°$ لأن القوس نصف الزاوية المركزية', '$240°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الزاوية المركزية تقاس بالقوس المقابل لها.',
                      explain: { kind: 'figure', figure: figEx2, steps: [{ text: 'الزاوية المركزية $∠DOE$ تقابل القوس $DE$', hl: ['∠DOE'] }], result: 'القوس $DE = ∠DOE = 120°$', hl: ['∠DOE'] },
                    },
                  ],
                },
                {
                  q: 'احسب قياسات زوايا المثلث $DEC$',
                  steps: [
                    {
                      q: 'الزاوية $∠CDE$ هي:',
                      choices: ['مماسية تقابل القوس $DE$', 'محيطية تقابل القوس $DE$', 'مركزية تقابل القوس $DE$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'رأسها على الدائرة، وأحد ضلعيها وتر والآخر مماس.',
                      explain: {
                        kind: 'figure',
                        figure: figEx2,
                        steps: [
                          { text: '$(CD)$ مماس في $D$ ، و $[DE]$ وتر.', hl: ['CD', 'DE'] },
                          { text: 'فالزاوية $∠CDE$ مماسية.', hl: ['∠CDE'] },
                        ],
                        result: 'الزاوية المماسية تقاس بنصف القوس الذي تقابله.',
                      },
                    },
                    {
                      q: '$∠CDE = $',
                      choices: ['$60°$', '$120°$', '$30°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الزاوية المماسية تقاس بنصف القوس الذي تقابله.',
                      explain: {
                        kind: 'figure',
                        figure: figEx2,
                        steps: [
                          { text: 'القوس $DE = ∠DOE = 120°$', hl: ['∠DOE'] },
                          { text: '$∠CDE = 1/2 × 120° = 60°$', hl: ['∠CDE'] },
                        ],
                        result: '$∠CDE = 60°$',
                      },
                    },
                    {
                      q: '$∠CED = $',
                      choices: ['$60°$', '$120°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مماسية أخرى تقابل القوس $DE$ نفسه.',
                      explain: {
                        kind: 'figure',
                        figure: figEx2,
                        steps: [{ text: '$∠CED$ مماسية تقابل القوس $DE$', hl: ['∠CED'] }, { text: '$∠CED = 1/2 × 120° = 60°$' }],
                        result: '$∠CED = 60°$',
                      },
                    },
                    {
                      q: '$∠DCE = $',
                      choices: ['$60°$', '$120°$', '$240°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مجموع قياسات زوايا المثلث $180°$',
                      explain: {
                        kind: 'figure',
                        figure: figEx2,
                        steps: [{ text: '$∠DCE = 180° − (60° + 60°)$', hl: ['∠DCE'] }, { text: '$∠DCE = 60°$' }],
                        result: 'المثلث $DEC$ متساوي الأضلاع.',
                      },
                    },
                  ],
                },
                {
                  q: 'احسب محيط الرباعي $AECD$ ، واذكر نوعه.',
                  steps: [
                    {
                      q: 'المثلث $DEC$ متساوي الأضلاع و $DE = 3$ ، إذن:',
                      choices: ['$EC = CD = 3$', '$EC = CD = 3√3$', '$EC = CD = 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'زواياه الثلاث $60°$ فأضلاعه متساوية، و $DE$ ضلع في $ADE$ أيضاً.',
                      explain: { kind: 'figure', figure: figEx2, steps: [{ text: '$DE = 3$ ضلع في المثلث $ADE$', hl: ['DE'] }, { text: '$DEC$ متساوي الأضلاع', hl: ['CD', 'CE'] }], result: '$EC = CD = DE = 3$' },
                    },
                    {
                      q: 'محيط $AECD$ :',
                      choices: ['$12$', '$9$', '$15$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المحيط مجموع الأضلاع الأربعة $AE + EC + CD + DA$ ، والقطر $DE$ لا يدخل فيه.',
                      explain: { kind: 'figure', figure: figEx2, steps: [{ text: '$AE = DA = 3$ و $EC = CD = 3$', hl: ['EA', 'AD', 'CE', 'CD'] }, { text: '$P = 3 + 3 + 3 + 3$' }], result: '$P = 12$' },
                    },
                    {
                      q: 'نوع الرباعي $AECD$ :',
                      choices: ['معيّن', 'مستطيل', 'مربع'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'أضلاعه الأربعة متساوية، وزواياه ليست قائمة ($∠DCE = 60°$).',
                      explain: { kind: 'figure', figure: figEx2, steps: [{ text: 'الأضلاع الأربعة كلٌّ منها $3$', hl: ['EA', 'AD', 'CE', 'CD'] }, { text: '$∠DCE = 60°$ ليست قائمة، فليس مربعاً.', hl: ['∠DCE'] }], result: '$AECD$ معيّن' },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── التمرين الثالث: النشر والتحليل والمعادلة
        {
          title: 'التمرين الثالث',
          marks: 75,
          lessons: ['alg-2-3', 'alg-2-2', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 36,
              exam: { year: 2023, q: 'التمرين الثالث' },
              q: 'لدينا المقدار $B = (3x + 1)(x − 5) − (3x + 1)²$ . المطلوب:',
              parts: [
                {
                  q: 'انشر $B$ واختزله.',
                  steps: [
                    {
                      q: 'نشر المطابقة: $(3x + 1)² =$',
                      choices: ['$9x² + 6x + 1$', '$9x² + 1$', '$3x² + 6x + 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(a + b)² = a² + 2ab + b²$',
                      explain: { kind: 'identity', id: 'sum', a: '$3x$', b: '$1$', terms: ['$9x²$', '$6x$', '$1$'] },
                    },
                    {
                      q: 'نشر الأقواس: $(3x + 1)(x − 5) =$',
                      choices: ['$3x² − 14x − 5$', '$3x² − 15x − 5$', '$3x² + 16x − 5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نضرب كل حدّ من القوس الأول بكل حدّ من الثاني.',
                      explain: { kind: 'lines', lines: ['$3x × x − 3x × 5 + x − 5$', '$= 3x² − 15x + x − 5$', '$= 3x² − 14x − 5$'] },
                    },
                    {
                      q: 'الإشارة: $B =$',
                      choices: ['$3x² − 14x − 5 − 9x² − 6x − 1$', '$3x² − 14x − 5 − 9x² + 6x + 1$', '$3x² − 14x − 5 + 9x² + 6x + 1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'الإشارة $(−)$ قبل المربع تغيّر إشارة الحدود الثلاثة.',
                      explain: { kind: 'lines', lines: ['$B = (3x² − 14x − 5) − (9x² + 6x + 1)$', '$= 3x² − 14x − 5 − 9x² − 6x − 1$'] },
                    },
                    {
                      q: 'الاختزال: $B =$',
                      choices: ['$−6x² − 20x − 6$', '$−6x² − 8x − 4$', '$12x² − 20x − 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نجمع الحدود المتشابهة.',
                      explain: { kind: 'lines', lines: ['$3x² − 9x² = −6x²$', '$−14x − 6x = −20x$', '$−5 − 1 = −6$', '$B = −6x² − 20x − 6$'] },
                    },
                  ],
                },
                {
                  q: 'حلّل $B$ إلى جداء عاملين.',
                  steps: [
                    {
                      q: 'إخراج القوس $(3x + 1)$ عاملاً مشتركاً:',
                      choices: ['$B = (3x + 1)[(x − 5) − (3x + 1)]$', '$B = (3x + 1)[(x − 5) + (3x + 1)]$', '$B = (3x + 1)²(x − 5)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(3x + 1)² = (3x + 1)(3x + 1)$ ، ففيه العامل المشترك.',
                      explain: { kind: 'lines', lines: ['$B = (3x + 1)(x − 5) − (3x + 1)(3x + 1)$', '$= (3x + 1)[(x − 5) − (3x + 1)]$'] },
                    },
                    {
                      q: '$B =$',
                      choices: ['$(3x + 1)(−2x − 6)$', '$(3x + 1)(−2x − 4)$', '$(3x + 1)(4x − 4)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الإشارة $(−)$ قبل القوس الثاني تغيّر إشارتي $3x$ و $1$',
                      explain: { kind: 'lines', lines: ['$(x − 5) − (3x + 1) = x − 5 − 3x − 1$', '$= −2x − 6$', '$B = (3x + 1)(−2x − 6)$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $B = 0$',
                  steps: [
                    {
                      q: 'من التحليل $(3x + 1)(−2x − 6) = 0$ ، نطبّق خاصة الجداء الصفري:',
                      choices: ['$3x + 1 = 0$ أو $−2x − 6 = 0$', '$3x + 1 = 0$ و $−2x − 6 = 0$ معاً', '$3x + 1 = −2x − 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'جداء معدوم ← أحد العاملين على الأقل معدوم.',
                      explain: { kind: 'lines', lines: ['$(3x + 1)(−2x − 6) = 0$', '$3x + 1 = 0$ أو $−2x − 6 = 0$'] },
                    },
                    {
                      q: 'من $3x + 1 = 0$ :',
                      choices: ['$x = −1/3$', '$x = 1/3$', '$x = −3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'ننقل $1$ ثم نقسم على $3$',
                      explain: { kind: 'lines', lines: ['$3x + 1 = 0$', '$3x = −1$', '$x = −1/3$'] },
                    },
                    {
                      q: 'من $−2x − 6 = 0$ :',
                      choices: ['$x = −3$', '$x = 3$', '$x = −1/3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نقسم على $−2$ فتتغير الإشارة.',
                      explain: { kind: 'lines', lines: ['$−2x − 6 = 0$', '$−2x = 6$', '$x = 6/(−2) = −3$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── التمرين الرابع: التابع والمتراجحة
        {
          title: 'التمرين الرابع',
          marks: 75,
          lessons: ['alg-5-2', 'alg-3-2', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 85,
              exam: { year: 2023, q: 'التمرين الرابع' },
              q: 'a) ليكن $f$ التابع المعطى بالعلاقة $f(x) = x² − 1$ . المطلوب:\n1) احسب $f(0)$ و $f(−√2)$ .\n2) جد أسلاف العدد $8$ .\nb) حلّ المتراجحة $3x − 1 < 2x − 2$ ، ومثّل حلولها على مستقيم الأعداد.',
              parts: [
                {
                  q: 'a) 1) احسب $f(0)$ و $f(−√2)$',
                  steps: [
                    {
                      q: '$f(0) =$',
                      choices: ['$0² − 1$', '$0 − 1²$', '$(0 − 1)²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نعوّض $x = 0$ في $x² − 1$',
                      explain: { kind: 'lines', lines: ['$f(x) = x² − 1$', '$f(0) = 0² − 1$'] },
                    },
                    {
                      q: 'إذن $f(0) =$',
                      choices: ['$−1$', '$1$', '$0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$0² = 0$', '$f(0) = 0 − 1 = −1$'] },
                    },
                    {
                      q: '$f(−√2) =$',
                      choices: ['$(−√2)² − 1$', '$−√2² − 1$', '$(−√2 − 1)²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نعوّض $x = −√2$ كاملاً بين قوسين.',
                      explain: { kind: 'lines', lines: ['$f(x) = x² − 1$', '$f(−√2) = (−√2)² − 1$'] },
                    },
                    {
                      q: 'إذن $f(−√2) =$',
                      choices: ['$1$', '$−3$', '$3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مربع العدد السالب موجب: $(−√2)² = 2$',
                      explain: { kind: 'lines', lines: ['$(−√2)² = (√2)² = 2$', '$f(−√2) = 2 − 1$', '$f(−√2) = 1$'] },
                    },
                  ],
                },
                {
                  q: 'a) 2) جد أسلاف العدد $8$',
                  steps: [
                    {
                      q: 'المساواة:',
                      choices: ['$x² − 1 = 8$', '$f(8) = 8² − 1$', '$x² − 1 = 0$'],
                      answer: 0,
                      mark: 2,
                      tag: 'method',
                      why: 'سلف العدد $8$ هو كل $x$ يحقق $f(x) = 8$',
                      explain: { kind: 'lines', lines: ['$f(x) = 8$', '$x² − 1 = 8$'] },
                    },
                    {
                      q: 'الإصلاح:',
                      choices: ['$x² = 9$', '$x² = 7$', '$x² = 8$'],
                      answer: 0,
                      mark: 2,
                      tag: 'sub',
                      why: 'ننقل $−1$ إلى الطرف الآخر فتصبح $+1$',
                      explain: { kind: 'lines', lines: ['$x² = 8 + 1$', '$x² = 9$'] },
                    },
                    {
                      q: 'لأن $9 > 0$ :',
                      choices: ['$x = √9$ أو $x = −√9$', '$x = √9$ فقط', 'مستحيلة الحل'],
                      answer: 0,
                      mark: 2,
                      tag: 'method',
                      why: 'المعادلة $x² = a$ مع $a > 0$ لها حلّان متعاكسان.',
                      explain: { kind: 'lines', lines: ['$x² = a$ و $a > 0$', '$x = √a$ أو $x = −√a$'] },
                    },
                    {
                      q: 'الجذر الأول:',
                      choices: ['$x = 3$', '$x = 9$', '$x = 4.5$'],
                      answer: 0,
                      mark: 2,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$√9 = 3$', '$f(3) = 9 − 1 = 8$'] },
                    },
                    {
                      q: 'الجذر الثاني:',
                      choices: ['$x = −3$', '$x = −9$', 'لا يوجد'],
                      answer: 0,
                      mark: 2,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$−√9 = −3$', '$f(−3) = 9 − 1 = 8$', 'أسلاف $8$ : $3$ و $−3$'] },
                    },
                  ],
                },
                {
                  q: 'b) حلّ المتراجحة $3x − 1 < 2x − 2$',
                  steps: [
                    {
                      q: 'النقل:',
                      choices: ['$3x − 2x < −2 + 1$', '$3x + 2x < −2 + 1$', '$3x − 2x < −2 − 1$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'نطرح $2x$ من الطرفين ونضيف $1$ إليهما.',
                      explain: { kind: 'lines', lines: ['$3x − 1 < 2x − 2$', '$3x − 2x < −2 + 1$'] },
                    },
                    {
                      q: 'الاختزال:',
                      choices: ['$x < −1$', '$x > −1$', '$x < −3$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'أمثال $x$ صار $1$ موجباً، فلا يتغيّر اتجاه المتراجحة.',
                      explain: { kind: 'numberLine', at: -1, op: '<', lines: ['$3x − 2x < −2 + 1$', '$x < −1$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 85,
              exam: { year: 2023, q: 'التمرين الرابع' },
              q: 'b) مثّل حلول المتراجحة $x < −1$ على مستقيم الأعداد.',
              at: -1,
              op: '<',
              marks: [2, 5, 2],
              why: '$x < −1$ : الأعداد الأصغر من $−1$ (يساره)، و $<$ أصغر تماماً فـ $−1$ ليس من الحلول والقوس مفتوح.',
              lines: ['$3x − 1 < 2x − 2$', '$3x − 2x < −2 + 1$', '$x < −1$'],
            },
          ],
        },

        // ── التمرين الخامس: عكس فيثاغورث وعكس مبرهنة النسب الثلاث
        {
          title: 'التمرين الخامس',
          marks: 75,
          lessons: ['geo-2-2'],
          items: [
            {
              kind: 'exercise',
              page: 27,
              exam: { year: 2023, q: 'التمرين الخامس' },
              figure: figEx5,
              q: 'في الشكل المرسوم جانباً: $ABC$ مثلث فيه $M$ و $N$ نقطتان من $[AB]$ و $[AC]$ على الترتيب بحيث: $NA = 21/8$ ، $CN = 19/8$ ، $MA = 2.1$ ، $MB = 1.9$ ، $CB = 3$ . والمطلوب:',
              parts: [
                {
                  q: 'أثبت أنّ المثلث $ABC$ قائم في $B$',
                  steps: [
                    {
                      q: 'أطوال الضلعين $AB$ و $AC$ :',
                      choices: ['$AB = 4$ و $AC = 5$', '$AB = 2.1$ و $AC = 21/8$', '$AB = 4$ و $AC = 21/8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$M$ من $[AB]$ و $N$ من $[AC]$ ، فنجمع الجزأين.',
                      explain: { kind: 'figure', figure: figEx5, steps: [{ text: '$AB = AM + MB = 2.1 + 1.9 = 4$', hl: ['MA', 'BM'] }, { text: '$AC = AN + NC = 21/8 + 19/8 = 40/8 = 5$', hl: ['NA', 'CN'] }], result: '$AB = 4$ و $AC = 5$' },
                    },
                    {
                      q: 'التربيع:',
                      choices: ['$AC² = 25$ و $AB² + BC² = 16 + 9 = 25$', '$AC² = 25$ و $AB² + BC² = 4 + 3 = 7$', '$AC² = 10$ و $AB² + BC² = 8 + 6 = 14$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نربّع الضلع الأطول وحده، ونجمع مربعي الضلعين الآخرين.',
                      explain: { kind: 'lines', lines: ['الضلع الأطول $AC = 5$', '$AC² = 5² = 25$', '$AB² + BC² = 4² + 3²$', '$= 16 + 9 = 25$'] },
                    },
                    {
                      q: 'نقارن:',
                      choices: ['$AC² = AB² + BC²$', '$AB² = AC² + BC²$', '$AC² ≠ AB² + BC²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$AC² = 25$', '$AB² + BC² = 25$', '$AC² = AB² + BC²$'] },
                    },
                    {
                      q: 'التعليل:',
                      choices: [
                        'حسب عكس مبرهنة فيثاغورث المثلث قائم، والقائمة $B$ تقابل الضلع الأطول $[AC]$',
                        'حسب مبرهنة فيثاغورث المثلث قائم في $A$',
                        'حسب عكس مبرهنة النسب الثلاث',
                      ],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'استنتاج أنّ المثلث قائم من تساوي المربعات هو عكس مبرهنة فيثاغورث.',
                      explain: { kind: 'figure', figure: figEx5, steps: [{ text: '$AC² = AB² + BC²$', hl: ['CB', 'BM', 'MA', 'CN', 'NA'] }, { text: 'الضلع الأطول $[AC]$ يقابل الرأس $B$', hl: ['∠CBA'] }], result: '$ABC$ قائم في $B$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أنّ $(CB) ∥ (MN)$',
                  steps: [
                    {
                      q: 'النسبة الأولى $AM/AB = $',
                      choices: ['$2.1/1.9$', '$2.1/4 = 21/40$', '$1.9/4 = 19/40$'],
                      answer: 1,
                      mark: 15,
                      tag: 'sub',
                      why: '$AB = AM + MB = 2.1 + 1.9 = 4$',
                      explain: { kind: 'figure', figure: figEx5, steps: [{ text: '$AB = 2.1 + 1.9 = 4$', hl: ['MA', 'BM'] }, { text: '$AM/AB = 2.1/4 = 21/40$' }] },
                    },
                    {
                      q: 'النسبة الثانية $AN/AC = $',
                      choices: ['$(21/8)/5 = 21/40$', '$(21/8)/(19/8) = 21/19$', '$(19/8)/5 = 19/40$'],
                      answer: 0,
                      mark: 15,
                      tag: 'sub',
                      why: '$AC = 21/8 + 19/8 = 40/8 = 5$',
                      explain: { kind: 'figure', figure: figEx5, steps: [{ text: '$AC = 21/8 + 19/8 = 40/8 = 5$', hl: ['NA', 'CN'] }, { text: '$AN/AC = 21/8 × 1/5 = 21/40$' }] },
                    },
                    {
                      q: 'التناسب:',
                      choices: ['$AM/AB = AN/AC$', '$AM/AB ≠ AN/AC$', '$AM/MB = AN/AC$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'النسبتان كلتاهما $21/40$',
                      explain: { kind: 'lines', lines: ['$AM/AB = 21/40$', '$AN/AC = 21/40$', '$AM/AB = AN/AC$'] },
                    },
                    {
                      q: 'التعليل:',
                      choices: [
                        'حسب عكس مبرهنة فيثاغورث',
                        'حسب عكس مبرهنة النسب الثلاث ( $M$ من $[AB]$ و $N$ من $[AC]$ ) يكون $(CB) ∥ (MN)$',
                        'لأن المثلث $ABC$ قائم في $B$',
                      ],
                      answer: 1,
                      mark: 5,
                      tag: 'result',
                      why: 'استنتاج التوازي من تساوي النسبتين هو عكس مبرهنة النسب الثلاث.',
                      explain: { kind: 'figure', figure: figEx5, steps: [{ text: 'النسبتان متساويتان والترتيب مماثل', hl: ['M', 'N'] }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['MN', 'CB'] }], result: '$(CB) ∥ (MN)$' },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // ───────────────────────── ثالثاً — المسألتان
    {
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكل مسألة)',
      questions: [
        // ── المسألة الأولى: جملة معادلتين
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-4-1', 'alg-4-2', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 69,
              exam: { year: 2023, q: 'المسألة الأولى' },
              q: 'لتكن الجملة:\n$Δ: x + y = 0$\n$d: x − y = −2$',
              parts: [
                {
                  q: 'تحقّق أنّ المستقيم $Δ$ يمرّ بمبدأ الإحداثيات $O(0, 0)$',
                  steps: [
                    {
                      q: 'نعوّض $x = 0$ و $y = 0$ في $x + y = 0$ :',
                      choices: ['$0 + 0 = 0$ محققة', '$0 + 0 ≠ 0$ غير محققة'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'النقطة تنتمي إلى المستقيم إذا حققت إحداثيتاها معادلته.',
                      explain: { kind: 'lines', lines: ['$x + y = 0 + 0 = 0$', 'المساواة محققة'] },
                    },
                    {
                      q: 'إذن المستقيم $Δ$ :',
                      choices: ['يمرّ بمبدأ الإحداثيات $O$', 'لا يمرّ بمبدأ الإحداثيات $O$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'إحداثيتا $O$ تحققان معادلة $Δ$',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$x + y = 0$', m: -1, c: 0 }], points: [{ x: 0, y: 0, label: 'O' }] }, steps: ['$Δ$ : $y = −x$'], result: '$Δ$ يمرّ بـ $O$' },
                    },
                  ],
                },
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'نجمع المعادلتين طرفاً مع طرف:',
                      choices: ['$2x = −2$', '$2y = −2$', '$2x = 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'أمثال $y$ متعاكسة ($+1$ و $−1$) فتُحذف بالجمع.',
                      explain: { kind: 'lines', lines: ['$x + y = 0$', '$x − y = −2$', '$2x = −2$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$1$', '$−1$', '$−2$'],
                      answer: 1,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$2x = −2$', '$x = −1$'] },
                    },
                    {
                      q: 'نعوّض في $Δ$ :',
                      choices: ['$−1 + y = 0$', '$1 + y = 0$', '$−1 − y = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$x + y = 0$', '$−1 + y = 0$'] },
                    },
                    {
                      q: '$y =$',
                      choices: ['$−1$', '$2$', '$1$'],
                      answer: 2,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$y = 1$', 'تحقق $d$ : $−1 − 1 = −2$', 'الحل $(−1, 1)$'] },
                    },
                  ],
                },
                {
                  q: 'جد إحداثيّي النقطة $A$ نقطة تقاطع المستقيم $d$ مع محور التراتيب.',
                  steps: [
                    {
                      q: 'نقطة محور التراتيب نعوّض فيها:',
                      choices: ['$x = 0$', '$y = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'كل نقطة من محور التراتيب فاصلتها $0$',
                      explain: { kind: 'lines', lines: ['محور التراتيب: $x = 0$', '$0 − y = −2$'] },
                    },
                    {
                      q: '$0 − y = −2$ ومنه:',
                      choices: ['$A(0, 2)$', '$A(0, −2)$', '$A(−2, 0)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: {
                        kind: 'graph',
                        steps: ['$−y = −2$ ⇒ $y = 2$'],
                        graph: { lines: [{ eq: '$x − y = −2$', m: 1, c: 2 }], points: [{ x: 0, y: 2, label: 'A' }] },
                        result: '$A(0, 2)$',
                      },
                    },
                  ],
                },
                {
                  q: 'ارسم في المعلم المتجانس المستقيمين $Δ$ و $d$ : نبدأ بالمحورين.',
                  steps: [
                    {
                      q: 'محورا المعلم المتجانس:',
                      choices: ['متعامدان، ولهما وحدة الطول نفسها', 'متعامدان، ولكلٍّ منهما وحدة طول مختلفة', 'متقاطعان بأي زاوية، ولهما وحدة الطول نفسها'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'المعلم المتجانس: محوران متعامدان في $O$ بالوحدة نفسها عليهما.',
                      explain: { kind: 'graph', graph: { lines: [], points: [{ x: 0, y: 0, label: 'O' }, { x: 1, y: 0 }, { x: 0, y: 1 }] }, steps: ['محور الفواصل أفقي ومحور التراتيب عمودي عليه في $O$', 'الوحدة نفسها على المحورين'], result: 'معلم متجانس' },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2023, q: 'المسألة الأولى' },
              q: 'في الجملة السابقة: ارسم في المعلم المتجانس المستقيمين $Δ$ و $d$ ، ثم عيّن إحداثيّي $N$ نقطة تقاطع المستقيمين $Δ$ و $d$ .',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: x + y = 0$',
                  line: { eq: '$Δ$', m: -1, c: 0 },
                  mark: 15,
                  why: 'المستقيم $Δ$ يمر بالمبدأ لأن $0 + 0 = 0$',
                  explain: { kind: 'graph', steps: ['$x + y = 0$ ⇒ $y = −x$', '$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = −1$'], graph: { lines: [{ eq: '$Δ: y = −x$', m: -1, c: 0 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 1, y: -1 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: x − y = −2$',
                  line: { eq: '$d$', m: 1, c: 2 },
                  mark: 15,
                  why: 'نعوّض $x = 0$ ثم $y = 0$ في $x − y = −2$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $−y = −2$ ⇒ $y = 2$', '$y = 0$ ⇒ $x = −2$'], graph: { lines: [{ eq: '$d: y = x + 2$', m: 1, c: 2 }], points: [{ x: 0, y: 2 }, { x: -2, y: 0 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة التقاطع $N$',
                  x: -1,
                  y: 1,
                  label: 'N',
                  mark: 5,
                  why: 'النقطة $(1, −1)$ تقع على $Δ$ فقط، و $(0, 2)$ على $d$ فقط.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$Δ: y = −x$', m: -1, c: 0 }, { eq: '$d: y = x + 2$', m: 1, c: 2 }] },
                    meet: [-1, 1],
                    result: '$N(−1, 1)$ — ونتحقق: $−1 + 1 = 0$ و $−1 − 1 = −2$',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 72,
              exam: { year: 2023, q: 'المسألة الأولى' },
              q: 'في الشكل السابق: $O(0, 0)$ و $A(0, 2)$ و $N(−1, 1)$ .\nاحسب مساحة المثلث $NOA$ .',
              graph: { lines: [{ eq: '$Δ$', m: -1, c: 0 }, { eq: '$d$', m: 1, c: 2 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0, y: 2, label: 'A' }, { x: -1, y: 1, label: 'N' }] },
              parts: [
                {
                  q: 'احسب مساحة المثلث $NOA$',
                  steps: [
                    {
                      q: 'القانون (القاعدة $[OA]$ على محور التراتيب):',
                      choices: ['$S = 1/2 × OA × h$ حيث $h$ بعد $N$ عن محور التراتيب', '$S = OA × h$ حيث $h$ بعد $N$ عن محور التراتيب', '$S = 1/2 × OA × ON$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'مساحة المثلث = نصف القاعدة × الارتفاع، والارتفاع النازل من $N$ على $(OA)$ أفقي.',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$Δ$', m: -1, c: 0 }, { eq: '$d$', m: 1, c: 2 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0, y: 2, label: 'A' }, { x: -1, y: 1, label: 'N' }] }, steps: ['القاعدة $[OA]$ على محور التراتيب: $OA = 2$', 'الارتفاع بعد $N$ عن محور التراتيب: $h = |−1| = 1$'], result: '$S = 1/2 × OA × h$' },
                    },
                    {
                      q: '$S =$',
                      choices: ['$1$ وحدة مربعة', '$2$ وحدة مربعة', '$1/2$ وحدة مربعة'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$OA = 2$ و $h = 1$', '$S = 1/2 × 2 × 1$', '$S = 1$ وحدة مربعة'] },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── المسألة الثانية: نصف الدائرة والرباعي الدائري
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-3-2', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              exam: { year: 2023, q: 'المسألة الثانية' },
              figure: figP2,
              q: 'في الشكل المرسوم جانباً: نصف دائرة مركزها $O$ ، قطرها $[AB]$ طوله $8$ ، فيها القوس $AN$ = $2 ×$ القوس $NB$ ، $MAB$ مثلث متساوي الساقين وقائم في $A$ ، $I$ منتصف $[MB]$ ، $H$ منتصف $[MA]$ . المطلوب:',
              parts: [
                {
                  q: 'احسب قياس القوس $NB$ وقياس الزاوية $∠NAB$',
                  steps: [
                    {
                      q: 'قياس نصف الدائرة $180°$ ، إذن:',
                      choices: ['$2x + x = 180°$ حيث $x$ = القوس $NB$', '$2x + x = 360°$ حيث $x$ = القوس $NB$', '$2x = 180°$ حيث $x$ = القوس $NB$'],
                      answer: 0,
                      mark: 12,
                      tag: 'method',
                      why: 'القوسان $AN$ و $NB$ يكوّنان نصف الدائرة.',
                      explain: { kind: 'lines', lines: ['القوس $AN$ + القوس $NB = 180°$', '$2x + x = 180°$', '$3x = 180°$'] },
                    },
                    {
                      q: 'القوس $NB = $',
                      choices: ['$60°$', '$90°$', '$120°$', '$30°$'],
                      answer: 0,
                      mark: 12,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3x = 180°$', '$x = 60°$', 'القوس $NB = 60°$'] },
                    },
                    {
                      q: '$∠NAB = $',
                      choices: ['$30°$', '$60°$', '$120°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                      explain: { kind: 'figure', figure: figP2, steps: [{ text: '$∠NAB$ محيطية تقابل القوس $NB$', hl: ['∠NAB', 'NB'] }, { text: '$∠NAB = 1/2 × 60°$' }], result: '$∠NAB = 30°$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أنّ $NB = 4$',
                  steps: [
                    {
                      q: 'المثلث $ANB$ قائم في $N$ لأنّ:',
                      choices: ['$∠ANB$ محيطية تحصر نصف دائرة', '$∠ANB$ مركزية تقابل القوس $AB$', '$NA = NB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحيطية التي تحصر نصف دائرة قائمة: $1/2 × 180° = 90°$',
                      explain: { kind: 'figure', figure: figP2, steps: [{ text: '$[AB]$ قطر، و $N$ على نصف الدائرة', hl: ['AB', 'N'] }, { text: '$∠ANB = 1/2 × 180° = 90°$', hl: ['∠ANB'] }], result: '$ANB$ قائم في $N$' },
                    },
                    {
                      q: 'في المثلث القائم $ANB$ : $NB =$',
                      choices: ['$1/2 AB = 4$ لأنه يقابل الزاوية $30°$', '$1/2 AB = 4$ لأنه يقابل الزاوية $60°$', '$AB × cos 30° = 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في المثلث القائم، الضلع المقابل للزاوية $30°$ يساوي نصف الوتر.',
                      explain: { kind: 'figure', figure: figP2, steps: [{ text: '$∠NAB = 30°$ ، والضلع المقابل لها $[NB]$', hl: ['∠NAB', 'NB'] }, { text: 'الوتر $[AB] = 8$', hl: ['AB'] }, { text: '$NB = 1/2 × 8$' }], result: '$NB = 4$' },
                    },
                  ],
                },
                {
                  q: 'احسب الطول $NA$',
                  steps: [
                    {
                      q: 'الطريقة: في المثلث $ANB$ القائم في $N$ (فيثاغورث):',
                      choices: ['$NA² = AB² − NB²$', '$NA² = AB² + NB²$', '$NA = AB − NB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مربع الوتر يساوي مجموع مربعي الضلعين القائمين، والوتر هنا $[AB]$',
                      explain: { kind: 'figure', figure: figP2, steps: [{ text: '$AB² = NA² + NB²$', hl: ['AB', 'AN', 'NB'] }, { text: '$NA² = AB² − NB²$' }] },
                    },
                    {
                      q: '$NA =$',
                      choices: ['$4√3$', '$4$', '$√80 = 4√5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$NA² = 8² − 4²$', '$= 64 − 16 = 48$', '$NA = √48 = √(16 × 3)$', '$NA = 4√3$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أنّ $ANBI$ رباعي دائري.',
                  steps: [
                    {
                      q: 'الزاويتان $∠ANB$ و $∠AIB$ :',
                      choices: ['كلٌّ منهما $90°$', 'كلٌّ منهما $45°$', '$∠ANB = 90°$ و $∠AIB = 45°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'المتوسط المتعلّق بالقاعدة في المثلث المتساوي الساقين هو ارتفاع أيضاً.',
                      explain: {
                        kind: 'figure',
                        figure: figP2,
                        steps: [
                          { text: '$∠ANB$ محيطية تحصر نصف دائرة، إذن $∠ANB = 90°$', hl: ['∠ANB'] },
                          { text: '$[AI]$ متوسط في المثلث $MAB$ متساوي الساقين، فهو ارتفاع: $∠AIB = 90°$', hl: ['AI', '∠AIB'] },
                        ],
                      },
                    },
                    {
                      q: 'إذن $ANBI$ دائري لأن:',
                      choices: ['$∠ANB$ و $∠AIB$ متقابلتان متكاملتان', '$∠ANB$ و $∠AIB$ متجاورتان متساويتان', '$AN = BI$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                      explain: { kind: 'figure', figure: figP2, steps: [{ text: '$∠ANB$ و $∠AIB$ متقابلتان في $ANBI$', hl: ['∠ANB', '∠AIB'] }, { text: '$90° + 90° = 180°$ ، فالرباعي دائري.' }] },
                    },
                  ],
                },
                {
                  q: 'احسب مساحة المنطقة المظلّلة.',
                  steps: [
                    {
                      q: 'القانونان:',
                      choices: ['مساحة المثلث $= 1/2 ×$ القاعدة $×$ الارتفاع ، ومساحة الدائرة $= πr²$', 'مساحة المثلث $=$ القاعدة $×$ الارتفاع ، ومساحة الدائرة $= 2πr$', 'مساحة المثلث $= 1/2 ×$ القاعدة $×$ الارتفاع ، ومساحة الدائرة $= 2πr$'],
                      answer: 0,
                      mark: 4,
                      tag: 'method',
                      why: '$2πr$ محيط الدائرة لا مساحتها.',
                      explain: { kind: 'lines', lines: ['$S$ (المثلث) $= 1/2 × a × h$', '$S$ (الدائرة) $= πr²$'] },
                    },
                    {
                      q: 'المساحة المظلّلة $=$',
                      choices: ['مساحة نصف الدائرة − مساحة المثلث $ANB$ $= 1/2 π × 4² − 1/2 × 4√3 × 4$', 'مساحة الدائرة − مساحة المثلث $ANB$ $= π × 4² − 1/2 × 4√3 × 4$', 'مساحة نصف الدائرة − مساحة المثلث $ANB$ $= 1/2 π × 8² − 1/2 × 4√3 × 4$'],
                      answer: 0,
                      mark: 4,
                      tag: 'sub',
                      why: 'نصف القطر $r = 8 ÷ 2 = 4$ ، والمثلث قائم في $N$ فضلعاه القائمان قاعدة وارتفاع.',
                      explain: { kind: 'figure', figure: figP2, steps: [{ text: 'المظلّل = نصف الدائرة بعد حذف المثلث $ANB$', hl: ['AN', 'NB', 'AB'] }, { text: '$r = 4$ : نصف الدائرة $= 1/2 π × 4² = 8π$' }, { text: 'المثلث $= 1/2 × NA × NB = 1/2 × 4√3 × 4 = 8√3$', hl: ['AN', 'NB'] }] },
                    },
                    {
                      q: 'ناتج الطرح:',
                      choices: ['$8π − 8√3$', '$16π − 8√3$', '$8π − 16√3$'],
                      answer: 0,
                      mark: 3,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$1/2 π × 16 = 8π$', '$1/2 × 4√3 × 4 = 8√3$', 'المساحة المظلّلة $= 8π − 8√3$'] },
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
