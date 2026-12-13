import type { Paper } from '../paper'
import type { Figure } from '@/module/lesson/types'

// دورة 2020 كاملة متل ما انطرحت (كتاب «حل أسئلة السنوات السابقة» PDF ص 29 – 32، ومقابلتها مع ملزمة الأستاذ حسن هلال ص 2 – 5).
// الترويسة: ساعتان، ستمئة. س1 = 60 ، س2 = 40 ، أربعة تمارين من خمسة × 75 ، مسألتان × 100.
// ما في سلّم تصحيح رسمي لهالدورة (حل نموذجي بلا درجات جزئية) ← درجات الخطوات تقديرية على نمط السلّم.

type FPoint = Figure['points'][number]
type FSeg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100

/** إهليلج (دائرة قاعدة بالمنظور المائل): نقاط مخفية id0 … id31 ، id0 طرفه اليميني و id16 اليساري */
function ellipse(id: string, cx: number, cy: number, rx: number, ry: number, back = true) {
  const n = 32
  const points: FPoint[] = []
  const segments: FSeg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${id}${i}`, x: r2(cx + rx * Math.cos(t)), y: r2(cy + ry * Math.sin(t)), hide: true })
    segments.push({ from: `${id}${i}`, to: `${id}${(i + 1) % n}`, dashed: back && Math.sin((2 * Math.PI * (i + 0.5)) / n) > 0 })
  }
  return { points, segments }
}

/** س1 البند 4: مسدس منتظم في دائرة مركزها O */
const HEX: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -1.5, y: 2.6, at: 'nw' },
    { id: 'B', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'C', x: 3, y: 0, at: 'e' },
    { id: 'D', x: 1.5, y: -2.6, at: 'se' },
    { id: 'E', x: -1.5, y: -2.6, at: 'sw' },
    { id: 'F', x: -3, y: 0, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B', mark: 2 },
    { from: 'B', to: 'C', mark: 2 },
    { from: 'C', to: 'D', mark: 2 },
    { from: 'D', to: 'E', mark: 2 },
    { from: 'E', to: 'F', mark: 2 },
    { from: 'F', to: 'A', mark: 2 },
    { from: 'O', to: 'A', mark: 1 },
    { from: 'O', to: 'B', mark: 1 },
    { from: 'O', to: 'C', mark: 1 },
    { from: 'O', to: 'D', mark: 1 },
    { from: 'O', to: 'E', mark: 1 },
    { from: 'O', to: 'F', mark: 1 },
  ],
  circles: [{ center: 'O', r: 3 }],
}

/** التمرين الأول: المثلث ACE ، B على [AC] و D على [AE] */
const T1: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'C', x: -7.9, y: -4.9, at: 'sw' },
    { id: 'E', x: 3.4, y: -4.94, at: 'se' },
    { id: 'B', x: -2.63, y: -1.63, at: 'nw' },
    { id: 'D', x: 1.13, y: -1.65, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3.1' },
    { from: 'B', to: 'C', label: '6.2' },
    { from: 'A', to: 'D', label: '2' },
    { from: 'D', to: 'E', label: '4' },
    { from: 'B', to: 'D', label: '3' },
    { from: 'C', to: 'E' },
  ],
}

/** التمرين الخامس: أسطوانة r = 3 و h = 4 ، A مركز القاعدة العليا، θ بين الارتفاع [AO] والقطعة [AM] */
const cylBot = ellipse('b', 0, 0, 3, 0.8)
const cylTop = ellipse('t', 0, 4, 3, 0.8, false)
const CYL: Figure = {
  points: [...cylBot.points, ...cylTop.points, { id: 'O', x: 0, y: 0, at: 'w' }, { id: 'A', x: 0, y: 4, at: 'n' }, { id: 'M', x: 3, y: 0, at: 'e' }],
  segments: [
    ...cylBot.segments,
    ...cylTop.segments,
    { from: 'M', to: 't0' },
    { from: 'b16', to: 't16' },
    { from: 'O', to: 'A', dashed: true, label: 'h = 4' },
    { from: 'O', to: 'M', label: 'r = 3' },
    { from: 'A', to: 'M', dashed: true },
  ],
  angles: [
    { at: 'A', from: 'O', to: 'M', label: 'θ' },
    { at: 'O', from: 'A', to: 'M', right: true },
  ],
}

/** المسألة الثانية: دائرة قطرها [CB] ، (AC) مماس في C ، (AB) يقطع الدائرة في D ، و N على [DB] مع (NO) ⊥ (CB) */
const P2: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'O', x: 4.47, y: 0, at: 's' },
    { id: 'B', x: 8.94, y: 0, at: 'e' },
    { id: 'A', x: 0, y: 4.47, at: 'n' },
    { id: 'D', x: 1.79, y: 3.58, at: 'ne' },
    { id: 'N', x: 4.47, y: 2.24, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'C', label: '2√5' },
    { from: 'C', to: 'B' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'N', to: 'O' },
  ],
  circles: [{ center: 'O', r: 4.47 }],
  angles: [
    { at: 'C', from: 'A', to: 'D' },
    { at: 'B', from: 'C', to: 'D' },
    { at: 'D', from: 'C', to: 'N', right: true },
    { at: 'O', from: 'N', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'A', right: true },
  ],
}
const P2CN: Figure = { ...P2, segments: [...(P2.segments ?? []), { from: 'C', to: 'N', dashed: true }] }

export const paper_2020: Paper = {
  id: '2020',
  year: 2020,
  label: 'دورة 2020',
  minutes: 120,
  total: 600,
  note: 'درجات البنود تقديرية على نمط السلّم (لا يوجد سلّم تصحيح رسمي لهذه الدورة)؛ درجات الأسئلة من ترويسة الورقة.',
  parts: [
    {
      title: 'أولاً — السؤال الأول: اختر الإجابة الصحيحة وانقلها إلى ورقة إجابتك في كلّ بند مما يأتي (60 درجة)',
      questions: [
        {
          title: 'السؤال 1',
          marks: 15,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 18,
              exam: { year: 2020, q: 'س1' },
              q: 'العدد $√3 × 5√3$ يساوي:',
              options: ['$7√3$', '$15$', '$15√3$'],
              answer: 1,
              mark: 15,
              why: '$√3 × √3 = 3$ ، فيبقى $5 × 3 = 15$',
              explain: { kind: 'lines', lines: ['$√3 × 5√3 = 5 × √3 × √3$', '$= 5 × 3$', '$= 15$'] },
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 15,
          lessons: ['alg-1-1'],
          items: [
            {
              kind: 'mcq',
              page: 7,
              exam: { year: 2020, q: 'س1' },
              q: 'العدد $1/3 + 1/6$ :',
              options: ['عشري', 'غير عادي', 'صحيح'],
              answer: 0,
              mark: 15,
              why: '$1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 0.5$ عدد عشري.',
              explain: { kind: 'bars', a: [1, 3], b: [1, 6], op: '+', den: 6 },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 12,
              exam: { year: 2020, q: 'س1' },
              q: 'العددان الأوليان فيما بينهما:',
              options: ['$42$ و $8$', '$32$ و $11$', '$33$ و $27$'],
              answer: 1,
              mark: 15,
              why: '$42$ و $8$ يقبلان القسمة على $2$ ، و $33$ و $27$ على $3$',
              explain: { kind: 'divisors', a: 32, b: 11 },
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 15,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'mcq',
              page: 53,
              exam: { year: 2020, q: 'س1' },
              figure: HEX,
              q: 'مسدّس منتظم مرسوم في دائرة نصف قطرها $5 cm$ عندئذ محيط المسدّس يساوي',
              options: ['$9 cm$', '$15 cm$', '$30 cm$'],
              answer: 2,
              mark: 15,
              why: 'ضلع المسدس المنتظم يساوي نصف القطر، والمحيط $6$ أضلاع.',
              explain: {
                kind: 'figure',
                figure: HEX,
                steps: [
                  { text: 'ضلع المسدس المنتظم = نصف القطر: $AB = OA = 5 cm$', hl: ['AB', 'OA'] },
                  { text: 'المحيط = $6 × 5$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] },
                ],
                result: 'المحيط $= 30 cm$',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني: ضع في ورقة إجابتك كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلّ مما يأتي (40 درجة)',
      questions: [
        {
          title: 'السؤال 1',
          marks: 10,
          lessons: ['alg-1-3'],
          items: [
            {
              kind: 'tf',
              page: 14,
              exam: { year: 2020, q: 'س2' },
              q: 'الكسر $45/63$ هو كسر مختزل.',
              answer: false,
              why: '$45$ و $63$ يقبلان القسمة على $9$',
              explain: { kind: 'reduce', n: 45, d: 63 },
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 10,
          lessons: ['geo-1-3'],
          items: [
            {
              kind: 'tf',
              page: 11,
              exam: { year: 2020, q: 'س2' },
              q: '$cos 20° = sin 70°$',
              answer: true,
              why: '$20° + 70° = 90°$ : جيب تمام زاوية يساوي جيب متمّمتها.',
              explain: {
                kind: 'lines',
                lines: ['$20° + 70° = 90°$ ، فالزاويتان متتامّتان', 'في مثلث قائم حادّتاه $20°$ و $70°$ : المجاور لـ $20°$ هو المقابل لـ $70°$', '$cos 20° = sin(90° − 20°) = sin 70°$'],
              },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 10,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'tf',
              page: 17,
              exam: { year: 2020, q: 'س2' },
              q: 'العدد $√(1 + √(5 + √16))$ يساوي $4$',
              answer: false,
              why: 'نحسب من الداخل إلى الخارج: الناتج $2$ لا $4$',
              explain: { kind: 'lines', lines: ['$√16 = 4$', '$√(5 + 4) = √9 = 3$', '$√(1 + 3) = √4 = 2$', 'العدد يساوي $2$ ، والعبارة غلط'] },
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 10,
          lessons: ['alg-3-2'],
          items: [
            {
              kind: 'tf',
              page: 49,
              exam: { year: 2020, q: 'س2' },
              q: 'العدد $(−1)$ هو أحد حلول المعادلة $(2x + 2)(x − 3) = 0$',
              answer: true,
              why: 'بالتعويض ينعدم العامل الأول، فينعدم الجداء.',
              explain: { kind: 'lines', lines: ['$2 × (−1) + 2 = 0$', '$0 × (−1 − 3) = 0$', 'الحلول: $x = −1$ أو $x = 3$'] },
            },
          ],
        },
      ],
    },
    {
      title: 'ثانياً — حلّ أربعة فقط من التمارين الخمسة الآتية (75 درجة لكل تمرين)',
      choose: 4,
      questions: [
        {
          title: 'التمرين الأول',
          marks: 75,
          lessons: ['geo-2-2', 'geo-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 27,
              exam: { year: 2020, q: 'التمرين الأول' },
              figure: T1,
              q: 'في الشكل المجاور: المثلث $ACE$ فيه: $AB = 3.1$ و $CB = 6.2$ و $AD = 2$ و $DE = 4$ و $BD = 3$ . والمطلوب:',
              parts: [
                {
                  q: '1) احسب النسبتين $AB/AC$ و $AD/AE$ واكتبهما بشكل كسرين مختزلين، واستنتج أنّ المستقيم $(BD)$ يوازي المستقيم $(CE)$ .',
                  steps: [
                    {
                      q: '$AB/AC = $',
                      choices: ['$3.1/6.2 = 1/2$', '$3.1/9.3 = 1/3$', '$6.2/9.3 = 2/3$'],
                      answer: 1,
                      mark: 15,
                      tag: 'sub',
                      why: '$AC = AB + BC$ ، لا $CB$ وحدها.',
                      explain: { kind: 'figure', figure: T1, steps: [{ text: '$AC = 3.1 + 6.2 = 9.3$', hl: ['AB', 'BC'] }, { text: '$AB/AC = 3.1/9.3 = 31/93$' }], result: '$AB/AC = 1/3$' },
                    },
                    {
                      q: '$AD/AE = $',
                      choices: ['$2/4 = 1/2$', '$2/6 = 1/3$', '$4/6 = 2/3$'],
                      answer: 1,
                      mark: 15,
                      tag: 'sub',
                      why: '$AE = AD + DE = 6$',
                      explain: { kind: 'figure', figure: T1, steps: [{ text: '$AE = 2 + 4 = 6$', hl: ['AD', 'DE'] }, { text: '$AD/AE = 2/6$' }], result: '$AD/AE = 1/3$' },
                    },
                    {
                      q: 'المقارنة:',
                      choices: ['$AB/AC = AD/AE$', '$AB/AC ≠ AD/AE$', '$AB/AC = BD/AE$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'النسبتان كلتاهما $1/3$',
                      explain: { kind: 'lines', lines: ['$AB/AC = 1/3$', '$AD/AE = 1/3$', '$AB/AC = AD/AE$'] },
                    },
                    {
                      q: 'التعليل:',
                      choices: [
                        'حسب عكس مبرهنة النسب الثلاث ( $B$ من $[AC]$ و $D$ من $[AE]$ ) يكون $(BD) ∥ (CE)$',
                        'حسب مبرهنة النسب الثلاث يكون $(BD) ∥ (CE)$',
                        'لأن $BD = 3$ و $CE = 9$',
                      ],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'استنتاج التوازي من تساوي النسبتين هو العكس، لا المبرهنة نفسها.',
                      explain: { kind: 'figure', figure: T1, steps: [{ text: 'النسبتان متساويتان، و $B$ و $D$ على الضلعين من جهة $A$', hl: ['B', 'D'] }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['BD', 'CE'] }], result: '$(BD) ∥ (CE)$' },
                    },
                  ],
                },
                {
                  q: '2) اكتب النسب الثلاث المتساوية في المثلثين $BAD$ و $CAE$ ، واحسب الطول $CE$ .',
                  steps: [
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$AB/AC = AD/AE = BD/CE$', '$AB/BC = AD/DE = BD/CE$', '$AB/AE = AD/AC = BD/CE$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'المقام هو الضلع كاملاً: $AC = 9.3$ و $AE = 6$',
                      explain: {
                        kind: 'figure',
                        figure: T1,
                        steps: [
                          { text: '$AB/AC$', hl: ['AB', 'BC'] },
                          { text: '$AD/AE$', hl: ['AD', 'DE'] },
                          { text: '$BD/CE$', hl: ['BD', 'CE'] },
                        ],
                        result: '$AB/AC = AD/AE = BD/CE$',
                      },
                    },
                    {
                      q: 'نعوّض في $AD/AE = BD/CE$ :',
                      choices: ['$2/6 = 3/CE$', '$2/4 = 3/CE$', '$2/6 = CE/3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'المقام $AE = 6$ لا $DE = 4$',
                      explain: { kind: 'lines', lines: ['$AE = AD + DE = 6$', '$2/6 = 3/CE$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$CE = 9$', '$CE = 6$', '$CE = 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$1/3 = 3/CE$ ، فالطول $CE$ ثلاثة أمثال $BD$',
                      explain: { kind: 'lines', lines: ['$1/3 = 3/CE$', '$CE = 3 × 3$', '$CE = 9$'] },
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
          lessons: ['alg-6-1', 'alg-6-2'],
          items: [
            {
              kind: 'exercise',
              page: 101,
              exam: { year: 2020, q: 'التمرين الثاني' },
              q: 'نلقي حجر نرد متجانس أوجهه تحمل الأرقام $1, 2, 3, 4, 5, 6$ ونعرّف الأحداث:\nالحدث $A$ : «ظهور عدد أصغر أو يساوي $2$».\nالحدث $B$ : «ظهور عدد فردي».\nالحدث $C$ : «ظهور عدد أكبر أو يساوي $3$».\nوالمطلوب:',
              parts: [
                {
                  q: '1) احسب احتمال الحدث $A$ ، ثمّ احتمال الحدث $B$ .',
                  steps: [
                    {
                      q: '$P(A) = $',
                      choices: ['$2/6$', '$1/6$', '$3/6$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '«أصغر أو يساوي $2$» يشمل $2$',
                      explain: { kind: 'lines', lines: ['النتائج الموافقة: $1$ ، $2$', '$P(A) = 2/6 = 1/3$'] },
                    },
                    {
                      q: '$P(B) = $',
                      choices: ['$3/6$', '$2/6$', '$4/6$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الأعداد الفردية بين $1$ و $6$ ثلاثة.',
                      explain: { kind: 'lines', lines: ['الأعداد الفردية: $1$ ، $3$ ، $5$', '$P(B) = 3/6 = 1/2$'] },
                    },
                  ],
                },
                {
                  q: '2) احسب احتمال الحدث $A′$ حيث: $A′$ الحدث المعاكس للحدث $A$ .',
                  steps: [
                    {
                      q: '$P(A′) = $',
                      choices: ['$1 − P(A)$', '$1 + P(A)$', '$P(A) − 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مجموع احتمالي حدثين متعاكسين يساوي $1$',
                      explain: { kind: 'lines', lines: ['$P(A) + P(A′) = 1$', '$P(A′) = 1 − P(A)$'] },
                    },
                    {
                      q: '$P(A′) = 1 − 2/6 = $',
                      choices: ['$4/6$', '$2/6$', '$8/6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'احتمال أي حدث لا يتجاوز $1$',
                      explain: { kind: 'lines', lines: ['$1 − 2/6 = 6/6 − 2/6 = 4/6$', 'تحقق: $A′$ هو $3, 4, 5, 6$ ← $4/6 = 2/3$'] },
                    },
                  ],
                },
                {
                  q: '3) احسب احتمال الحدث $C$ .',
                  steps: [
                    {
                      q: 'النتائج الموافقة للحدث $C$ :',
                      choices: ['$3$ ، $4$ ، $5$ ، $6$', '$4$ ، $5$ ، $6$', '$1$ ، $2$ ، $3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '«أكبر أو يساوي $3$» يشمل $3$',
                      explain: { kind: 'lines', lines: ['$n ≥ 3$', '$3$ ، $4$ ، $5$ ، $6$'] },
                    },
                    {
                      q: '$P(C) = $',
                      choices: ['$4/6$', '$3/6$', '$4/3$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$4$ نتائج موافقة من أصل $6$ (لاحظ أنّ $C$ هو نفسه $A′$)',
                      explain: { kind: 'lines', lines: ['$4$ نتائج من أصل $6$', '$P(C) = 4/6 = 2/3$'] },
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
          lessons: ['alg-2-3', 'alg-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 36,
              exam: { year: 2020, q: 'التمرين الثالث' },
              q: '1) نتأمّل المقدار $A = (x − 5)² − 9$ ، والمطلوب:\na) انشر المقدار $A$ ثمّ اختزله.\nb) حلّل $A$ إلى جداء عاملين من الدرجة الأولى.\n2) احسب قيمة العدد: $B = (4⁵ × 3² × 15)/(2⁶ × 3³)$',
              parts: [
                {
                  q: '1) a) انشر المقدار $A$ ثمّ اختزله.',
                  steps: [
                    {
                      q: '$(x − 5)² = $',
                      choices: ['$x² − 10x + 25$', '$x² − 25$', '$x² + 10x + 25$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(a − b)² = a² − 2ab + b²$ ، ولا ننسى الحد الأوسط.',
                      explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$5$', terms: ['$x²$', '$10x$', '$25$'] },
                    },
                    {
                      q: '$A = $',
                      choices: ['$x² − 10x + 16$', '$x² − 10x + 34$', '$x² − 10x − 16$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$25 − 9 = 16$',
                      explain: { kind: 'lines', lines: ['$A = x² − 10x + 25 − 9$', '$A = x² − 10x + 16$'] },
                    },
                  ],
                },
                {
                  q: '1) b) حلّل $A$ إلى جداء عاملين من الدرجة الأولى.',
                  steps: [
                    {
                      q: 'نكتب $A$ بالشكل:',
                      choices: ['$(x − 5)² − 3²$ فرق مربعين', '$(x − 5)² − 9²$ فرق مربعين', '$(x − 5 − 9)²$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$9 = 3²$ ، و $a² − b² = (a − b)(a + b)$',
                      explain: { kind: 'lines', lines: ['$9 = 3²$', '$A = (x − 5)² − 3²$'] },
                    },
                    {
                      q: '$A = $',
                      choices: ['$(x − 8)(x − 2)$', '$(x + 8)(x + 2)$', '$(x − 8)(x + 2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'تحقق بالنشر: $(x − 8)(x − 2) = x² − 10x + 16$',
                      explain: { kind: 'lines', lines: ['$A = (x − 5 − 3)(x − 5 + 3)$', '$= (x − 8)(x − 2)$'] },
                    },
                  ],
                },
                {
                  q: '2) احسب قيمة العدد: $B = (4⁵ × 3² × 15)/(2⁶ × 3³)$',
                  steps: [
                    {
                      q: 'نكتب البسط بقوى الأعداد الأولية:',
                      choices: ['$4⁵ × 3² × 15 = 2¹⁰ × 3³ × 5$', '$4⁵ × 3² × 15 = 2⁷ × 3³ × 5$', '$4⁵ × 3² × 15 = 2¹⁰ × 3² × 15$ ولا يُختصر'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$4⁵ = (2²)⁵ = 2¹⁰$ (نضرب الأسين)، و $15 = 3 × 5$',
                      explain: { kind: 'lines', lines: ['$4⁵ = (2²)⁵ = 2¹⁰$', '$15 = 3 × 5$', '$3² × 3 = 3³$', 'البسط $= 2¹⁰ × 3³ × 5$'] },
                    },
                    {
                      q: 'نختصر:',
                      choices: ['$B = 2¹⁰⁻⁶ × 3³⁻³ × 5 = 2⁴ × 5$', '$B = 2⁴ × 3 × 5$', '$B = 2¹⁶ × 3⁶ × 5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'عند القسمة نطرح الأسس، و $3³/3³ = 1$',
                      explain: { kind: 'lines', lines: ['$B = (2¹⁰ × 3³ × 5)/(2⁶ × 3³)$', '$2¹⁰/2⁶ = 2⁴$', '$3³/3³ = 1$', '$B = 2⁴ × 5$'] },
                    },
                    {
                      q: '$B = $',
                      choices: ['$80$', '$40$', '$8$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$2⁴ = 16$',
                      explain: { kind: 'lines', lines: ['$2⁴ = 16$', '$16 × 5 = 80$', '$B = 80$'] },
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
          lessons: ['alg-5-1', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 81,
              exam: { year: 2020, q: 'التمرين الرابع' },
              q: 'أولاً: ليكن التابع $f$ المعطى بالصيغة: $f(x) = 2x + 1$ . والمطلوب:\n1) احسب كلاً من: $f(0)$ و $f(1/2)$ .\n2) جد أسلاف العدد $(5)$ .\nثانياً: حلّ المتراجحة: $2x + 1 ≤ 5$ ، ومثّل الحلول على مستقيم الأعداد.',
              parts: [
                {
                  q: 'أولاً: 1) احسب كلاً من: $f(0)$ و $f(1/2)$',
                  steps: [
                    {
                      q: '$f(0) =$',
                      choices: ['$1$', '$0$', '$3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 0$ في الصيغة.',
                      explain: { kind: 'lines', lines: ['$f(0) = 2 × 0 + 1$', '$= 0 + 1 = 1$'] },
                    },
                    {
                      q: '$f(1/2) = 2 × 1/2 + 1 =$',
                      choices: ['$2$', '$5/2$', '$3/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$2 × 1/2 = 1$',
                      explain: { kind: 'lines', lines: ['$2 × 1/2 = 1$', '$1 + 1 = 2$', '$f(1/2) = 2$'] },
                    },
                  ],
                },
                {
                  q: 'أولاً: 2) جد أسلاف العدد $(5)$',
                  steps: [
                    {
                      q: 'نحل المعادلة:',
                      choices: ['$2x + 1 = 5$', '$f(5) = 2 × 5 + 1$', '$2x + 1 = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'السلف هو $x$ الذي صورته $5$ ، فلا نعوّض $5$ مكان $x$',
                      explain: { kind: 'lines', lines: ['سلف $5$ : عدد $x$ يحقق $f(x) = 5$', '$2x + 1 = 5$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x = 2$', '$x = 3$', '$x = 11$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'للعدد $5$ سلف وحيد لأن التابع خطي غير ثابت.',
                      explain: { kind: 'lines', lines: ['$2x + 1 = 5$', '$2x = 4$', '$x = 2$', 'سلف $5$ هو $2$'] },
                    },
                  ],
                },
                {
                  q: 'ثانياً: حلّ المتراجحة: $2x + 1 ≤ 5$ ، ومثّل الحلول على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نطرح $1$ من الطرفين:',
                      choices: ['$2x ≤ 4$', '$2x ≤ 6$', '$2x ≥ 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'الطرح من الطرفين لا يغيّر جهة المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x + 1 − 1 ≤ 5 − 1$', '$2x ≤ 4$'] },
                    },
                    {
                      q: 'نقسم على $2$ :',
                      choices: ['$x ≤ 2$', '$x ≥ 2$', '$x ≤ 8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القسمة على عدد موجب لا تغيّر جهة المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x ≤ 4$', '$x ≤ 4 ÷ 2$', '$x ≤ 2$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 81,
              exam: { year: 2020, q: 'التمرين الرابع' },
              q: 'مثّل حلول المتراجحة $x ≤ 2$ على مستقيم الأعداد.',
              at: 2,
              op: '≤',
              marks: [5, 5, 5],
              why: '$x ≤ 2$ : الأعداد الأصغر من $2$ (يساره) ومعها $2$ نفسه لأن المتراجحة واسعة.',
              lines: ['$2x + 1 ≤ 5$', '$2x ≤ 4$', '$x ≤ 2$'],
            },
          ],
        },
        {
          title: 'التمرين الخامس',
          marks: 75,
          lessons: ['geo-4-1', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 63,
              exam: { year: 2020, q: 'التمرين الخامس' },
              figure: CYL,
              q: 'في الشكل المجاور: أسطوانة نصف قطر قاعدتها $r = 3$ وارتفاعها $h = 4$ . المطلوب:',
              parts: [
                {
                  q: '1) احسب محيط قاعدة الأسطوانة، ومساحتها الجانبية.',
                  steps: [
                    {
                      q: 'محيط القاعدة:',
                      choices: ['$P = 2πr = 6π$', '$P = πr² = 9π$', '$P = πr = 3π$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'محيط الدائرة $2πr$',
                      explain: { kind: 'figure', figure: CYL, steps: [{ text: 'نصف قطر القاعدة $r = 3$', hl: ['OM'] }, { text: '$P = 2πr = 2π × 3$' }], result: '$P = 6π$' },
                    },
                    {
                      q: 'المساحة الجانبية:',
                      choices: ['$S_L = 24π$', '$S_L = 36π$', '$S_L = 12π$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'محيط القاعدة × الارتفاع.',
                      explain: { kind: 'figure', figure: CYL, steps: [{ text: '$S_L = P × h$' }, { text: '$S_L = 6π × 4$', hl: ['OA'] }], result: '$S_L = 24π$' },
                    },
                  ],
                },
                {
                  q: '2) احسب مساحة قاعدة الأسطوانة، ثمّ احسب حجمها.',
                  steps: [
                    {
                      q: 'مساحة القاعدة:',
                      choices: ['$S = πr² = 9π$', '$S = 2πr = 6π$', '$S = πr² = 6π$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مساحة القرص $πr²$',
                      explain: { kind: 'figure', figure: CYL, steps: [{ text: '$S = πr²$', hl: ['OM'] }, { text: '$S = π × 3²$' }], result: '$S = 9π$' },
                    },
                    {
                      q: 'الحجم:',
                      choices: ['$V = 36π$', '$V = 12π$', '$V = 24π$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مساحة القاعدة × الارتفاع، بلا $1/3$ (هذه أسطوانة لا مخروط).',
                      explain: { kind: 'figure', figure: CYL, steps: [{ text: '$V = S × h$' }, { text: '$V = 9π × 4$', hl: ['OA'] }], result: '$V = 36π$' },
                    },
                  ],
                },
                {
                  q: '3) احسب $tan θ$ .',
                  steps: [
                    {
                      q: 'في المثلث $AOM$ القائم في $O$ :',
                      choices: ['$tan θ = OM/AO$', '$tan θ = AO/OM$', '$tan θ = OM/AM$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'الظل = المقابل ÷ المجاور، والمقابل للزاوية $θ$ هو $OM$',
                      explain: {
                        kind: 'figure',
                        figure: CYL,
                        steps: [
                          { text: 'الارتفاع $[AO]$ عمودي على القاعدة، فالمثلث $AOM$ قائم في $O$', hl: ['∠AOM'] },
                          { text: 'المقابل للزاوية $θ$ : $OM = r$', hl: ['∠OAM', 'OM'] },
                          { text: 'المجاور لها: $AO = h$', hl: ['OA'] },
                        ],
                        result: '$tan θ = OM/AO$',
                      },
                    },
                    {
                      q: '$tan θ = $',
                      choices: ['$3/4$', '$4/3$', '$3/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$4/3$ هو مقلوب الظل، و $3/5$ هو الجيب.',
                      explain: { kind: 'lines', lines: ['$tan θ = OM/AO$', '$= r/h$', '$= 3/4$'] },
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
          lessons: ['alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 66,
              exam: { year: 2020, q: 'المسألة الأولى' },
              q: '1) المستقيمان $(d₁)$ و $(d₂)$ معادلتاهما:\n$d₁: x + 2y = 4$\n$d₂: x − y = 1$\nالمطلوب:',
              parts: [
                {
                  q: 'a) حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'نطرح $d₂$ من $d₁$ طرفاً من طرف:',
                      choices: ['$y = 3$', '$3y = 3$', '$3y = 5$'],
                      answer: 1,
                      mark: 10,
                      tag: 'method',
                      why: '$2y − (−y) = 2y + y = 3y$',
                      explain: { kind: 'lines', lines: ['$(x + 2y) − (x − y) = 4 − 1$', '$x + 2y − x + y = 3$', '$3y = 3$ ، $y = 1$'] },
                    },
                    {
                      q: 'نعوّض $y = 1$ في $d₂$ :',
                      choices: ['$x = 2$', '$x = 0$', '$x = −2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$x − 1 = 1$ ، ننقل $−1$ فتتغير إشارته.',
                      explain: { kind: 'lines', lines: ['$x − 1 = 1$', '$x = 2$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$(1, 2)$', '$(0, 1)$', '$(2, 1)$'],
                      answer: 2,
                      mark: 10,
                      tag: 'result',
                      why: 'الثنائية تُكتب $(x, y)$ : الفاصلة أولاً.',
                      explain: { kind: 'lines', lines: ['$d₁$ : $2 + 2 × 1 = 4$', '$d₂$ : $2 − 1 = 1$', 'الحل $(2, 1)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              exam: { year: 2020, q: 'المسألة الأولى' },
              q: 'b) في معلم متجانس ارسم المستقيمين $(d₁)$ و $(d₂)$ ، وعيّن إحداثيتي نقطة التقاطع.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d₁): x + 2y = 4$',
                  line: { eq: '$(d₁)$', m: -0.5, c: 2 },
                  mark: 10,
                  why: 'نعوّض $x = 0$ ثم $y = 0$ في $x + 2y = 4$',
                  explain: { kind: 'graph', steps: ['$x + 2y = 4$ ⇒ $y = −(1/2)x + 2$', '$x = 0$ ⇒ $y = 2$', '$y = 0$ ⇒ $x = 4$'], graph: { lines: [{ eq: '$(d₁): y = −(1/2)x + 2$', m: -0.5, c: 2 }], points: [{ x: 0, y: 2 }, { x: 4, y: 0 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d₂): x − y = 1$',
                  line: { eq: '$(d₂)$', m: 1, c: -1 },
                  mark: 10,
                  why: 'نكتب $y = x − 1$ ونعوّض قيمتين لـ $x$.',
                  explain: { kind: 'graph', steps: ['$x − y = 1$ ⇒ $y = x − 1$', '$x = 0$ ⇒ $y = −1$', '$x = 1$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$(d₂): y = x − 1$', m: 1, c: -1 }], points: [{ x: 0, y: -1 }, { x: 1, y: 0 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة التقاطع',
                  x: 2,
                  y: 1,
                  mark: 10,
                  why: 'النقطة $(4, 0)$ تقع على $(d₁)$ فقط، و $(1, 0)$ على $(d₂)$ فقط.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$(d₁): y = −(1/2)x + 2$', m: -0.5, c: 2 }, { eq: '$(d₂): y = x − 1$', m: 1, c: -1 }] },
                    meet: [2, 1],
                    result: 'نقطة التقاطع $(2, 1)$ ، وهي حل الجملة في الطلب a',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 66,
              exam: { year: 2020, q: 'المسألة الأولى' },
              q: '2) إذا كان مجموع العددين $x$ و $y$ يساوي $2$ ، وكان ثلاثة أضعاف العدد $x$ تزيد عن ضعفي العدد $y$ بمقدار $1$ . المطلوب:',
              parts: [
                {
                  q: 'a) عبّر عن الصيغة اللفظية بجملة معادلتين.',
                  steps: [
                    {
                      q: 'مجموع العددين $x$ و $y$ يساوي $2$ :',
                      choices: ['$xy = 2$', '$x + y = 2$', '$x − y = 2$'],
                      answer: 1,
                      mark: 10,
                      tag: 'method',
                      why: 'المجموع ناتج الجمع، لا الجداء.',
                      explain: { kind: 'lines', lines: ['المجموع ← جمع', '$x + y = 2$'] },
                    },
                    {
                      q: 'ثلاثة أضعاف $x$ تزيد عن ضعفي $y$ بمقدار $1$ :',
                      choices: ['$3x + 2y = 1$', '$2y − 3x = 1$', '$3x − 2y = 1$'],
                      answer: 2,
                      mark: 10,
                      tag: 'method',
                      why: 'يزيد $A$ عن $B$ بمقدار $1$ تعني $A − B = 1$',
                      explain: { kind: 'lines', lines: ['ثلاثة أضعاف $x$ : $3x$', 'ضعفا $y$ : $2y$', '$3x − 2y = 1$'] },
                    },
                  ],
                },
                {
                  q: 'b) تحقّق أنّ الثنائية $(1 , 1)$ حلّ لجملة المعادلتين اللتين وجدتهما.',
                  steps: [
                    {
                      q: 'نعوّض $x = 1$ و $y = 1$ :',
                      choices: ['$1 + 1 = 2$ فقط', '$1 + 1 = 2$ و $3 × 1 − 2 × 1 = 1$', '$1 × 1 = 1$ و $3 + 2 = 5$'],
                      answer: 1,
                      mark: 10,
                      tag: 'sub',
                      why: 'نتحقق في المعادلتين كلتيهما.',
                      explain: { kind: 'lines', lines: ['$x + y = 1 + 1 = 2$', '$3x − 2y = 3 − 2 = 1$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$(1, 1)$ حلّ للجملة لأنها تحقق المعادلتين معاً', '$(1, 1)$ تحقق المعادلة الأولى فقط', '$(1, 1)$ ليست حلاً للجملة'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'حل الجملة ثنائية تحقق المعادلتين معاً.',
                      explain: { kind: 'lines', lines: ['$(1, 1)$ تحقق $x + y = 2$', 'و $(1, 1)$ تحقق $3x − 2y = 1$', 'إذن $(1, 1)$ حلّ للجملة'] },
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
          lessons: ['geo-3-1', 'geo-1-2', 'geo-3-2'],
          items: [
            {
              kind: 'pick',
              page: 45,
              exam: { year: 2020, q: 'المسألة الثانية' },
              figure: P2,
              q: 'في الشكل المجاور: لدينا دائرة مركزها $O$ وقطرها $[CB]$ ، والمستقيم $(AC)$ مماس للدائرة في النقطة $C$ ، والمستقيم $(CB)$ عمودي على المستقيم $(NO)$ . و $AB = 10$ و $AC = 2√5$ ، المطلوب:\n1) بيّن أنّ قياس الزاوية $∠ACD$ يساوي قياس الزاوية $∠CBD$',
              tasks: [
                {
                  q: 'اكبس الزاوية المماسية التي رأسها $C$',
                  answer: '∠ACD',
                  mark: 10,
                  tag: 'method',
                  why: 'ضلعها $[CD]$ وتر، وضلعها $(CA)$ مماس.',
                  result: '$∠ACD$ مماسية تحصر القوس $CD$',
                  explain: {
                    kind: 'figure',
                    figure: P2,
                    steps: [
                      { text: '$(AC)$ مماس في $C$ ، و $[CD]$ وتر.', hl: ['AC', 'CD'] },
                      { text: 'فالزاوية بينهما مماسية تحصر القوس $CD$', hl: ['∠ACD'] },
                    ],
                    result: '$∠ACD$ مماسية',
                  },
                },
                {
                  q: 'اكبس الزاوية المحيطية التي تحصر القوس $CD$ نفسه.',
                  answer: '∠CBD',
                  mark: 10,
                  tag: 'result',
                  why: 'المماسية والمحيطية اللتان تحصران القوس نفسه متساويتان.',
                  result: '$∠ACD = ∠CBD$ (مماسية ومحيطية تحصران القوس $CD$)',
                  explain: {
                    kind: 'figure',
                    figure: P2,
                    steps: [
                      { text: 'رأس $∠CBD$ على الدائرة، وتحصر القوس $CD$', hl: ['∠CBD'] },
                      { text: 'المماسية تقاس بنصف القوس، والمحيطية كذلك.', hl: ['∠ACD', '∠CBD'] },
                    ],
                    result: '$∠ACD = ∠CBD = 1/2$ القوس $CD$',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 45,
              exam: { year: 2020, q: 'المسألة الثانية' },
              q: 'في الشكل السابق:\n2) أثبت أنّ $ABC$ مثلث قائم في $C$ ، واستنتج أنّ $BC = 4√5$ .',
              parts: [
                {
                  q: 'أثبت أنّ $ABC$ قائم في $C$ ، واستنتج $BC$',
                  steps: [
                    {
                      q: '$(AC) ⊥ (CB)$ لأن:',
                      choices: ['المماس عمودي على نصف القطر في نقطة التماس', '$(NO) ⊥ (CB)$', '$AC = 2√5$ و $AB = 10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$[OC]$ نصف قطر، و $C$ نقطة التماس.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$(AC)$ مماس في $C$ ، و $[OC]$ نصف قطر', hl: ['AC', 'C'] }, { text: 'المماس عمودي على نصف القطر في نقطة التماس', hl: ['∠ACB'] }], result: '$(AC) ⊥ (CB)$' },
                    },
                    {
                      q: 'إذن المثلث $ABC$ :',
                      choices: ['قائم في $C$', 'قائم في $B$', 'متساوي الساقين'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الزاوية بين $[CA]$ و $[CB]$ قائمة.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠ACB = 90°$', hl: ['∠ACB'] }], result: '$ABC$ قائم في $C$ ، ووتره $[AB]$' },
                    },
                    {
                      q: 'حسب فيثاغورث في $ABC$ :',
                      choices: ['$BC² = AB² − AC² = 100 − 20 = 80$', '$BC² = AB² + AC² = 100 + 20 = 120$', '$BC² = AB² − AC² = 100 − 2√5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'الوتر $AB$ ، و $(2√5)² = 4 × 5 = 20$',
                      explain: { kind: 'lines', lines: ['$AB² = AC² + BC²$', '$BC² = AB² − AC²$', '$(2√5)² = 4 × 5 = 20$', '$BC² = 100 − 20 = 80$'] },
                    },
                    {
                      q: '$BC = √80 = $',
                      choices: ['$4√5$', '$8√5$', '$2√10$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$80 = 16 × 5$ و $√16 = 4$',
                      explain: { kind: 'sqrt', c: 80 },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'pick',
              page: 9,
              exam: { year: 2020, q: 'المسألة الثانية' },
              figure: P2,
              q: 'في الشكل السابق ( $∠CDB$ قائمة لأنها محيطية تحصر نصف دائرة):\n3) اكتب عبارة $sin(B)$ في كل من المثلثين $ACB$ و $CDB$ ، ثمّ احسب الطولين $CD$ و $DB$ .',
              tasks: [
                {
                  q: 'في $ACB$ : البسط (المقابل للزاوية $B$)',
                  answer: 'AC',
                  mark: 3,
                  tag: 'method',
                  why: 'المثلث $ACB$ قائم في $C$ (المماس عمودي على القطر).',
                  explain: { kind: 'figure', figure: P2, steps: [{ text: 'المثلث $ACB$ قائم في $C$', hl: ['∠ACB'] }, { text: 'المقابل للزاوية $B$ : $AC$', hl: ['∠CBD', 'AC'] }] },
                },
                {
                  q: 'في $ACB$ : المقام (الوتر)',
                  answer: 'AB',
                  mark: 2,
                  why: 'الوتر يقابل الزاوية القائمة.',
                  result: '$sin B = AC/AB$',
                  explain: { kind: 'figure', figure: P2, steps: [{ text: 'الوتر يقابل القائمة $C$ : $AB$', hl: ['∠ACB', 'AB'] }], result: '$sin B = AC/AB$' },
                },
                {
                  q: 'في $CDB$ : البسط (المقابل للزاوية $B$)',
                  answer: 'CD',
                  mark: 3,
                  tag: 'method',
                  why: 'المثلث $CDB$ قائم في $D$',
                  explain: { kind: 'figure', figure: P2, steps: [{ text: 'المثلث $CDB$ قائم في $D$', hl: ['∠CDN'] }, { text: 'المقابل للزاوية $B$ : $CD$', hl: ['∠CBD', 'CD'] }] },
                },
                {
                  q: 'في $CDB$ : المقام (الوتر)',
                  answer: 'BC',
                  mark: 2,
                  why: 'الوتر يقابل القائمة $D$',
                  result: '$sin B = CD/BC$',
                  explain: { kind: 'figure', figure: P2, steps: [{ text: 'الوتر يقابل القائمة $D$ : $BC$', hl: ['∠CDN', 'CB'] }], result: '$sin B = CD/BC$' },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 9,
              exam: { year: 2020, q: 'المسألة الثانية' },
              q: 'في الشكل السابق: $AB = 10$ و $AC = 2√5$ و $BC = 4√5$ ، و $sin B = AC/AB = CD/BC$\n3) احسب الطولين $CD$ و $DB$ .\n4) أثبت أنّ الرباعي $CDNO$ دائري، وعيّن مركز الدائرة المارّة برؤوسه.',
              parts: [
                {
                  q: '3) احسب $CD$',
                  steps: [
                    {
                      q: 'نساوي العبارتين:',
                      choices: ['$CD/BC = AC/AB$', '$CD/BC = AB/AC$', '$CD/AB = AC/BC$'],
                      answer: 0,
                      mark: 4,
                      tag: 'method',
                      why: 'الزاوية $B$ نفسها في المثلثين، فلها الجيب نفسه.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$sin B = AC/AB$', hl: ['AC', 'AB'] }, { text: '$sin B = CD/BC$', hl: ['CD', 'CB'] }], result: '$CD/BC = AC/AB$' },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$CD/4√5 = 2√5/10$', '$CD/10 = 2√5/4√5$', '$CD/4√5 = 10/2√5$'],
                      answer: 0,
                      mark: 3,
                      tag: 'sub',
                      why: '$BC = 4√5$ و $AC = 2√5$ و $AB = 10$',
                      explain: { kind: 'lines', lines: ['$CD/BC = AC/AB$', '$CD/4√5 = 2√5/10$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$CD = 4$', '$CD = 8$', '$CD = 4√5$'],
                      answer: 0,
                      mark: 3,
                      tag: 'result',
                      why: '$√5 × √5 = 5$',
                      explain: { kind: 'lines', lines: ['$CD = 4√5 × 2√5 ÷ 10$', '$4√5 × 2√5 = 8 × 5 = 40$', '$CD = 40 ÷ 10 = 4$'] },
                    },
                  ],
                },
                {
                  q: '3) احسب $DB$',
                  steps: [
                    {
                      q: 'في المثلث $CDB$ القائم في $D$ (فيثاغورث):',
                      choices: ['$DB² = BC² − CD²$', '$DB² = BC² + CD²$', '$DB = BC − CD$'],
                      answer: 0,
                      mark: 4,
                      tag: 'method',
                      why: 'مربع الوتر $BC$ يساوي مجموع مربعي الضلعين القائمين.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$BC² = CD² + DB²$', hl: ['CB', 'CD', '∠CDN'] }], result: '$DB² = BC² − CD²$' },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$DB² = 80 − 16 = 64$', '$DB² = 80 + 16 = 96$', '$DB² = 100 − 16 = 84$'],
                      answer: 0,
                      mark: 3,
                      tag: 'sub',
                      why: '$(4√5)² = 16 × 5 = 80$',
                      explain: { kind: 'lines', lines: ['$BC² = (4√5)² = 16 × 5 = 80$', '$CD² = 4² = 16$', '$DB² = 80 − 16 = 64$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$DB = 8$', '$DB = 64$', '$DB = 4√6$'],
                      answer: 0,
                      mark: 3,
                      tag: 'result',
                      why: 'تحقق: $AD + DB = 2 + 8 = 10 = AB$',
                      explain: { kind: 'lines', lines: ['$DB² = 64$', '$DB = √64 = 8$'] },
                    },
                  ],
                },
                {
                  q: '4) أثبت أنّ الرباعي $CDNO$ دائري، وعيّن مركز الدائرة المارّة برؤوسه.',
                  steps: [
                    {
                      q: '$∠CDN =$',
                      choices: ['$90°$', '$45°$', '$180°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$∠CDB$ محيطية تحصر نصف دائرة، و $N$ على $[DB]$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$[CB]$ قطر، و $∠CDB$ محيطية تحصر نصف دائرة', hl: ['CB'] }, { text: '$N$ على $[DB]$ ، فالزاوية $∠CDN$ هي $∠CDB$', hl: ['∠CDN'] }], result: '$∠CDN = 90°$' },
                    },
                    {
                      q: 'الرباعي $CDNO$ دائري لأن:',
                      choices: ['$∠CDN + ∠CON = 90° + 90° = 180°$ متقابلتان متكاملتان', '$OC = ON$', '$∠ACD = ∠CBD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠CON = 90°$ لأن $(NO) ⊥ (CB)$', hl: ['∠CON'] }, { text: '$∠CDN$ و $∠CON$ متقابلتان مجموعهما $180°$', hl: ['∠CDN', '∠CON'] }], result: 'الرباعي $CDNO$ دائري' },
                    },
                    {
                      q: 'مركز الدائرة المارّة برؤوسه:',
                      choices: ['منتصف $[CN]$', 'منتصف $[DO]$', 'النقطة $O$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'المثلث $CON$ قائم في $O$ ، فمركز الدائرة المارة برؤوسه منتصف وتره $[CN]$',
                      explain: { kind: 'figure', figure: P2CN, steps: [{ text: '$∠CON = 90°$ ، فـ $[CN]$ قطر في الدائرة المارة بـ $C$ و $O$ و $N$', hl: ['∠CON', 'CN'] }, { text: 'و $∠CDN = 90°$ ، فـ $D$ على الدائرة نفسها', hl: ['∠CDN'] }], result: 'المركز منتصف $[CN]$' },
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
