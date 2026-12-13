import type { Paper } from '../paper'
import type { Figure, Graph } from '@/module/lesson/types'

// دورة 2024 كاملة كما طُبعت (ملزمة الأستاذ حسن هلال، PDF ص 18 – 19). لا سلّم رسمي: درجات الخطوات تقديرية.
// البنود الموجودة بالدروس منقولة منها (alg-1-1، alg-1-2، alg-2-2، alg-2-3، alg-3-2، alg-3-3، alg-4-1، alg-4-2، alg-5-1،
// alg-6-1، alg-6-4، geo-2-3، geo-3-3، geo-4-1، geo-4-3) والباقي مكتوب هنا.

/** س1 بند 1: مثلث قائم في A متساوي الساقين (الشكل (1) ص 13) */
const fig45: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 3, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: 'x', mark: 1 },
    { from: 'A', to: 'C', label: 'x', mark: 1 },
    { from: 'B', to: 'C' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'B', from: 'A', to: 'C', label: '45°' },
    { at: 'C', from: 'A', to: 'B', label: '45°' },
  ],
}

/** س1 بند 4: مسدّس منتظم داخل دائرة نصف قطرها 3 */
const HEX: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 3, y: 0, at: 'e' },
    { id: 'B', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'C', x: -1.5, y: 2.6, at: 'nw' },
    { id: 'D', x: -3, y: 0, at: 'w' },
    { id: 'E', x: -1.5, y: -2.6, at: 'sw' },
    { id: 'F', x: 1.5, y: -2.6, at: 'se' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'F' },
    { from: 'F', to: 'A' },
    { from: 'O', to: 'A', label: '3', dashed: true },
  ],
}

/** س2: متوازي المستطيلات AECDBHGF ، HE = 1 ، EC = 4 ، HB = 3 ، والمثلث ABC قائم في A */
const BOX: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 4, y: 0, at: 'se' },
    { id: 'H', x: 0, y: 1, at: 'w' },
    { id: 'G', x: 4, y: 1, at: 'ne' },
    { id: 'A', x: 1.2, y: 0.9, at: 'n' },
    { id: 'D', x: 5.2, y: 0.9, at: 'e' },
    { id: 'B', x: 1.2, y: 1.9, at: 'nw' },
    { id: 'F', x: 5.2, y: 1.9, at: 'ne' },
  ],
  segments: [
    { from: 'E', to: 'C', label: '4' },
    { from: 'H', to: 'E', label: '1' },
    { from: 'C', to: 'G' },
    { from: 'H', to: 'G' },
    { from: 'H', to: 'B', label: '3' },
    { from: 'B', to: 'F' },
    { from: 'G', to: 'F' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'F' },
    { from: 'E', to: 'A', dashed: true },
    { from: 'A', to: 'D', dashed: true },
    { from: 'A', to: 'B', dashed: true },
    { from: 'A', to: 'C', dashed: true },
    { from: 'B', to: 'C', dashed: true },
  ],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
}

/** التمرين الثالث: مخروطان متقابلان بالرأس S (الشكل نفسه في geo-2-3) */
const CONES: Figure = {
  points: [
    { id: 'S', x: 0, y: 0, at: 'e' },
    { id: 'I', x: 0, y: 4, at: 'n' },
    { id: 'A', x: -3, y: 4, at: 'nw' },
    { id: 'P', x: 3, y: 4, hide: true },
    { id: 'K', x: 0, y: -8, at: 's' },
    { id: 'B', x: 6, y: -8, at: 'se' },
    { id: 'Q', x: -6, y: -8, hide: true },
  ],
  segments: [
    { from: 'I', to: 'A', label: '3' },
    { from: 'I', to: 'P', dashed: true },
    { from: 'K', to: 'B', label: '6' },
    { from: 'K', to: 'Q', dashed: true },
    { from: 'A', to: 'S' },
    { from: 'S', to: 'B' },
    { from: 'P', to: 'S' },
    { from: 'S', to: 'Q' },
    { from: 'I', to: 'S', dashed: true },
    { from: 'S', to: 'K', dashed: true, label: '8' },
  ],
  angles: [
    { at: 'I', from: 'S', to: 'A', right: true },
    { at: 'K', from: 'S', to: 'B', right: true },
  ],
}

/** التمرين الرابع: شجرة الإمكانات بأربعة فروع 1 ، 2 ، 3 ، 5 */
const TREE: Figure = {
  points: [
    { id: 'R', x: 0, y: 0, hide: true },
    { id: 'n1', x: 4, y: 2, label: '1', at: 'e' },
    { id: 'n2', x: 4.5, y: 0.4, label: '2', at: 'e' },
    { id: 'n3', x: 4.3, y: -1.1, label: '3', at: 'e' },
    { id: 'n5', x: 3.8, y: -2.4, label: '5', at: 'e' },
  ],
  segments: [
    { from: 'R', to: 'n1' },
    { from: 'R', to: 'n2' },
    { from: 'R', to: 'n3' },
    { from: 'R', to: 'n5' },
  ],
}

/** المسألة الأولى: المستقيمان والنقاط A ، B ، M ، N */
const LINES: Graph = {
  lines: [
    { eq: '$d: x + y = 6$', m: -1, c: 6 },
    { eq: '$Δ: 3x + 4y = 12$', m: -0.75, c: 3 },
  ],
  points: [
    { x: 6, y: 0, label: 'A' },
    { x: 0, y: 6, label: 'B' },
    { x: 4, y: 0, label: 'M' },
    { x: 0, y: 3, label: 'N' },
  ],
  range: 7,
}

// المسألة الثانية: دائرة مركزها O نصف قطرها 5، النقاط بـ cos/sin:
// A عند 85° ، C عند 35° ، D عند 160° ، B عند 290° (القوس BD = 130° والقوس AC = 50° فيتعامد الوتران).
// E تقاطع الوترين، F منتصف [CB] ، I تقاطع (FE) مع [AD].
const circPts: Figure['points'] = [
  { id: 'O', x: 0, y: 0, at: 's' },
  { id: 'A', x: 0.44, y: 4.98, at: 'n' },
  { id: 'B', x: 1.71, y: -4.7, at: 's' },
  { id: 'C', x: 4.1, y: 2.87, at: 'ne' },
  { id: 'D', x: -4.7, y: 1.71, at: 'w' },
  { id: 'E', x: 0.77, y: 2.43, at: 'ne' },
  { id: 'F', x: 2.9, y: -0.92, at: 'e' },
  { id: 'I', x: -0.48, y: 4.4, at: 'nw' },
]
const circSegs: Figure['segments'] = [
  { from: 'A', to: 'E' },
  { from: 'E', to: 'B' },
  { from: 'D', to: 'E' },
  { from: 'E', to: 'C' },
  { from: 'C', to: 'F', mark: 1 },
  { from: 'F', to: 'B', mark: 1 },
  { from: 'A', to: 'I' },
  { from: 'I', to: 'D' },
  { from: 'D', to: 'B' },
  { from: 'I', to: 'E', dashed: true },
  { from: 'E', to: 'F', dashed: true },
]
const CIRC: Figure = {
  points: circPts,
  circles: [{ center: 'O', r: 5 }],
  segments: circSegs,
  angles: [
    { at: 'E', from: 'D', to: 'A', right: true },
    { at: 'C', from: 'B', to: 'D', label: '65°' },
  ],
}
/** الشكل نفسه مع الزوايا المطلوبة (للشرح) */
const CIRCX: Figure = {
  ...CIRC,
  angles: [
    { at: 'C', from: 'B', to: 'D', label: '65°' },
    { at: 'E', from: 'C', to: 'B', right: true },
    { at: 'A', from: 'D', to: 'B' },
    { at: 'B', from: 'E', to: 'C' },
    { at: 'E', from: 'C', to: 'F' },
    { at: 'E', from: 'F', to: 'B' },
    { at: 'E', from: 'I', to: 'A' },
    { at: 'I', from: 'E', to: 'A' },
  ],
}

const BOX_Q = 'في الشكل المرسوم جانباً $AECDBHGF$ متوازي المستطيلات فيه $HE = 1$ ، $EC = 4$ ، $HB = 3$ والمثلث $ABC$ قائم في $A$ عندئذٍ:'

export const paper_2024: Paper = {
  id: '2024',
  year: 2024,
  label: 'دورة 2024',
  minutes: 120,
  total: 600,
  note: 'درجات البنود تقديرية على نمط السلّم (لا سلّم رسمي). ترويسة «أولاً» تذكر 40 + 30 + 30 فيصير المجموع 580، فاعتمدنا للسؤال الأول 60 درجة كما كُتب بجانبه، و 30 للثاني و 30 للثالث، ليصير المجموع 600.',
  parts: [
    // ───────── أولاً — السؤال الأول ─────────
    {
      title: 'أولاً — السؤال الأول: في كل مما يأتي أربع إجابات مقترحة واحدة فقط منها صحيحة، دلّ عليها',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['geo-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 13,
              figure: fig45,
              q: '$ABC$ مثلث قائم في $A$ ومتساوي الساقين، عندئذٍ $sin B$ يساوي:',
              options: ['$√2/2$', '$√(3/2)$', '$1/2$', '$√3/3$'],
              answer: 0,
              mark: 15,
              why: 'المثلث القائم المتساوي الساقين زاويتاه الحادتان $45°$ ، و $sin 45° = √2/2$',
              explain: {
                kind: 'figure',
                figure: fig45,
                steps: [
                  { text: 'المثلث قائم ومتساوي الساقين فزاويتاه الحادتان متساويتان', hl: ['AB', 'AC'] },
                  { text: '$B = 90° ÷ 2 = 45°$', hl: ['∠B'] },
                  { text: '$sin B = AC/BC = x/(x√2) = 1/√2$', hl: ['AC', 'BC'] },
                ],
                result: '$sin B = √2/2$',
              },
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
              q: 'العددان الأوليان فيما بينهما في كل زوج من الأزواج المعطاة هو:',
              options: ['$(55 , 121)$', '$(55 , 9)$', '$(55 , 5)$', '$(55 , 11)$'],
              answer: 1,
              mark: 15,
              why: '$55 = 5 × 11$ ، و $9 = 3 × 3$ لا يشتركان بقاسم غير $1$',
              explain: { kind: 'divisors', a: 55, b: 9 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-1-1', 'alg-2-3'],
          items: [
            {
              kind: 'mcq',
              page: 36,
              q: 'طبيعة العدد $(1 − √2)²$ هي:',
              options: ['عادي', 'غير عادي', 'صحيح', 'عشري'],
              answer: 1,
              mark: 15,
              why: '$(1 − √2)² = 1 − 2√2 + 2 = 3 − 2√2$ ، و $√2$ ليس عدداً عادياً.',
              explain: { kind: 'identity', id: 'diff', a: '$1$', b: '$√2$', terms: ['$1$', '$2√2$', '$2$'] },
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
              page: 53,
              figure: HEX,
              q: 'مسدّس منتظم مرسوم داخل دائرة نصف قطرها $3 cm$ فإن محيط المسدّس المنتظم يساوي:',
              options: ['$9 cm$', '$12 cm$', '$18 cm$', '$27 cm$'],
              answer: 2,
              mark: 15,
              why: 'ضلع المسدس المنتظم يساوي نصف القطر، والمحيط $6$ أضلاع.',
              explain: {
                kind: 'figure',
                figure: HEX,
                steps: [
                  { text: 'ضلع المسدس المنتظم = نصف القطر: $AB = OA = 3 cm$', hl: ['AB', 'OA'] },
                  { text: 'المحيط = $6 × 3$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] },
                ],
                result: 'المحيط $= 18 cm$',
              },
            },
          ],
        },
      ],
    },

    // ───────── أولاً — السؤال الثاني ─────────
    {
      title: 'أولاً — السؤال الثاني: ضع في ورقة إجابتك كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كل مما يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              figure: BOX,
              q: BOX_Q + '\nحجم متوازي المستطيلات يساوي $24$',
              answer: false,
              why: 'الحجم جداء الأبعاد الثلاثة: $4 × 3 × 1 = 12$',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: 'الأبعاد الثلاثة: $EC = 4$ ، $HB = 3$ ، $HE = 1$', hl: ['EC', 'HB', 'HE'] },
                  { text: '$V = x × y × z = 4 × 3 × 1$' },
                ],
                result: '$V = 12$ لا $24$ ، فالعبارة غلط.',
              },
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
              page: 62,
              figure: BOX,
              q: BOX_Q + '\nالحرف $[EH]$ يوازي الوجه $CDFG$',
              answer: true,
              why: '$[EH]$ يوازي الحرف $[CG]$ الواقع في الوجه $CDFG$',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: 'الوجه $EHGC$ مستطيل، فيه $(EH) ∥ (CG)$', hl: ['HE', 'CG'] },
                  { text: 'الحرف $[CG]$ من الوجه $CDFG$', hl: ['CG', 'CD', 'DF', 'GF'] },
                  { text: 'مستقيم يوازي مستقيماً من مستوٍ يوازي هذا المستوي.' },
                ],
                result: '$[EH]$ يوازي الوجه $CDFG$ : العبارة صح.',
              },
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
              page: 63,
              figure: BOX,
              q: BOX_Q + '\nالطول $BC$ يساوي $√26$',
              answer: true,
              why: '$AC = 5$ (قطر القاعدة) ثم $BC² = AB² + AC² = 1 + 25 = 26$',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: 'في المثلث $AEC$ القائم في $E$ : $AE = HB = 3$ و $EC = 4$', hl: ['EA', 'EC'] },
                  { text: '$AC² = 3² + 4² = 25$ ومنه $AC = 5$', hl: ['AC'] },
                  { text: '$AB = HE = 1$', hl: ['AB'] },
                  { text: 'في المثلث $ABC$ القائم في $A$ : $BC² = AB² + AC² = 1 + 25 = 26$', hl: ['AB', 'AC', 'BC'] },
                ],
                result: '$BC = √26$ : العبارة صح.',
              },
            },
          ],
        },
      ],
    },

    // ───────── أولاً — السؤال الثالث ─────────
    {
      title: 'أولاً — السؤال الثالث: انسخ على ورقة إجابتك، ثم أكمل العبارات الآتية لتكون كل منها صحيحة',
      questions: [
        {
          title: 'السؤال الثالث — 1',
          marks: 10,
          lessons: ['alg-2-3'],
          items: [
            {
              kind: 'complete',
              page: 35,
              q: 'أكمل العبارة الآتية لتكون صحيحة:',
              lines: [['$(2x − $', { blank: 0 }, '$)($', { blank: 1 }, '$ + $', { blank: 2 }, '$) = $', { blank: 3 }, '$ − 25$']],
              tiles: ['$5$', '$25$', '$2x$', '$4x²$', '$2x²$'],
              blanks: [
                { answer: '$5$', mark: 3, why: '$b² = 25$ ومنه $b = 5$', explain: { kind: 'lines', lines: ['$a² − b² = … − 25$', '$b² = 25$ ، $b = 5$'] } },
                { answer: '$2x$', mark: 2, why: 'القوسان فيهما الحدان نفسهما بإشارتين مختلفتين.', explain: { kind: 'lines', lines: ['$(a − b)(a + b)$', '$a = 2x$'] } },
                { answer: '$5$', mark: 2, why: 'الحد الثاني نفسه $b = 5$', explain: { kind: 'lines', lines: ['$(2x − 5)(2x + 5)$'] } },
                { answer: '$4x²$', mark: 3, why: '$(2x)² = 4x²$', explain: { kind: 'identity', id: 'product', a: '$2x$', b: '$5$', terms: ['$4x²$', '$25$'] } },
              ],
            },
          ],
        },
        {
          title: 'السؤال الثالث — 2',
          marks: 10,
          lessons: ['alg-2-3'],
          items: [
            {
              kind: 'complete',
              page: 37,
              q: 'أكمل العبارة الآتية لتكون صحيحة:',
              lines: [['$11 + 6√2 = ($', { blank: 0 }, '$ + √2)²$']],
              tiles: ['$2$', '$3$', '$6$', '$9$', '$11$'],
              blanks: [
                {
                  answer: '$3$',
                  mark: 10,
                  why: '$2 × 3 × √2 = 6√2$ و $3² + 2 = 11$',
                  explain: { kind: 'identity', id: 'sum', a: '$3$', b: '$√2$', terms: ['$9$', '$6√2$', '$2$'] },
                },
              ],
            },
          ],
        },
        {
          title: 'السؤال الثالث — 3',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'complete',
              page: 63,
              q: 'أسطوانة دورانية ارتفاعها $h = 4cm$ ونصف قطر قاعدتها $r = 3cm$ ، عندئذٍ:',
              lines: [
                ['حجمها $V = $', { blank: 0 }, '$ cm³$'],
                ['ومساحة سطحها الجانبي $S_L = $', { blank: 1 }, '$ cm²$'],
              ],
              tiles: ['$36π$', '$24π$', '$12π$', '$48π$', '$9π$'],
              blanks: [
                { answer: '$36π$', mark: 5, why: 'الحجم = مساحة القاعدة × الارتفاع.', explain: { kind: 'lines', lines: ['$V = πr² × h$', '$V = π × 3² × 4$', '$V = 36π cm³$'] } },
                { answer: '$24π$', mark: 5, why: 'الجانبية = محيط القاعدة × الارتفاع.', explain: { kind: 'lines', lines: ['$S_L = 2πr × h$', '$S_L = 2π × 3 × 4$', '$S_L = 24π cm²$'] } },
              ],
            },
          ],
        },
      ],
    },

    // ───────── ثانياً — التمارين ─────────
    {
      title: 'ثانياً — حلّ التمارين الأربعة الآتية (70 درجة لكل سؤال)',
      questions: [
        {
          title: 'التمرين الأول',
          marks: 70,
          lessons: ['alg-5-1', 'alg-2-2', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 81,
              q: 'ليكن التابعان $f$ و $g$ المعرّفان بالعلاقتين:\n$f(x) = (2x − 3)(2x + 1)$\n$g(x) = (2x − 3)² + 8x − 12$\nالمطلوب:',
              parts: [
                {
                  q: '1) احسب كلاً من: $f(3/2)$ و $g(−1/2)$',
                  steps: [
                    {
                      q: '$f(3/2) = (2 × 3/2 − 3)(2 × 3/2 + 1) =$',
                      choices: ['$0$', '$4$', '$12$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'العامل الأول ينعدم، فينعدم الجداء.',
                      explain: { kind: 'lines', lines: ['$2 × 3/2 = 3$', '$(3 − 3)(3 + 1)$', '$= 0 × 4 = 0$'] },
                    },
                    {
                      q: 'نعوّض $x = −1/2$ في $g(x)$ :',
                      choices: ['$(−1 − 3)² + 8 × (−1/2) − 12$', '$(−1 − 3)² + 8 − 12$', '$(1 − 3)² − 4 − 12$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$2 × (−1/2) = −1$ و $8 × (−1/2) = −4$',
                      explain: { kind: 'lines', lines: ['$2 × (−1/2) = −1$', '$g(−1/2) = (−1 − 3)² + 8 × (−1/2) − 12$'] },
                    },
                    {
                      q: '$g(−1/2) =$',
                      choices: ['$0$', '$8$', '$−32$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$(−4)² = 16$ موجب.',
                      explain: { kind: 'lines', lines: ['$(−4)² − 4 − 12$', '$= 16 − 4 − 12$', '$= 0$'] },
                    },
                  ],
                },
                {
                  q: '2) انشر $g(x)$ واختزله.',
                  steps: [
                    {
                      q: '$(2x − 3)² =$',
                      choices: ['$4x² − 12x + 9$', '$4x² − 9$', '$4x² − 6x + 9$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$(a − b)² = a² − 2ab + b²$ ولا ننسى الحد $2ab$',
                      explain: { kind: 'identity', id: 'diff', a: '$2x$', b: '$3$', terms: ['$4x²$', '$12x$', '$9$'] },
                    },
                    {
                      q: '$g(x) =$',
                      choices: ['$4x² − 4x − 3$', '$4x² − 20x − 3$', '$4x² − 4x + 21$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$−12x + 8x = −4x$ و $9 − 12 = −3$',
                      explain: { kind: 'lines', lines: ['$g(x) = 4x² − 12x + 9 + 8x − 12$', '$= 4x² + (−12x + 8x) + (9 − 12)$', '$= 4x² − 4x − 3$'] },
                    },
                  ],
                },
                {
                  q: '3) حلّل $g(x)$ إلى جداء عاملين من الدرجة الأولى.',
                  steps: [
                    {
                      q: '$8x − 12 =$',
                      choices: ['$4(2x − 3)$', '$4(2x + 3)$', '$8(x − 3)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$4$ عامل مشترك بين $8x$ و $12$',
                      explain: { kind: 'lines', lines: ['$8x − 12 = 4 × 2x − 4 × 3$', '$= 4(2x − 3)$'] },
                    },
                    {
                      q: 'إخراج القوس المشترك:',
                      choices: ['$g(x) = (2x − 3)[(2x − 3) + 4]$', '$g(x) = (2x − 3)[(2x − 3) × 4]$', '$g(x) = (2x − 3)[(2x − 3) − 4]$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$(2x − 3)$ عامل مشترك بين الحدين.',
                      explain: { kind: 'lines', lines: ['$g(x) = (2x − 3)(2x − 3) + 4(2x − 3)$', '$= (2x − 3)[(2x − 3) + 4]$'] },
                    },
                    {
                      q: '$g(x) =$',
                      choices: ['$(2x − 3)(2x + 1)$', '$(2x − 3)(2x − 7)$', '$(2x − 3)(2x + 4)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$−3 + 4 = 1$',
                      explain: { kind: 'lines', lines: ['$(2x − 3) + 4 = 2x + 1$', '$g(x) = (2x − 3)(2x + 1)$'] },
                    },
                  ],
                },
                {
                  q: '4) استنتج أنّ $f(x) = g(x)$ ، ثم جد حلول المعادلة $g(x) = 0$',
                  steps: [
                    {
                      q: 'لماذا $f(x) = g(x)$ ؟',
                      choices: ['تحليل $g(x)$ في الطلب 3 هو $(2x − 3)(2x + 1)$ نفسه $f(x)$', 'لأن $f(3/2) = 0$ و $g(−1/2) = 0$', 'لأن التابعين فيهما العامل $(2x − 3)$ فقط'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'تساوي قيمتين عند عدد أو عددين لا يكفي، نحتاج المساواة لكل $x$',
                      explain: { kind: 'lines', lines: ['$g(x) = (2x − 3)(2x + 1)$ من الطلب 3', '$f(x) = (2x − 3)(2x + 1)$ من التعريف', '$f(x) = g(x)$'] },
                    },
                    {
                      q: 'نطبق خاصة الجداء الصفري على $(2x − 3)(2x + 1) = 0$ :',
                      choices: ['$2x − 3 = 0$ أو $2x + 1 = 0$', '$2x − 3 = 2x + 1$', '$4x − 2 = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$(2x − 3)(2x + 1) = 0$', '$2x − 3 = 0$ أو $2x + 1 = 0$'] },
                    },
                    {
                      q: 'من $2x − 3 = 0$ :',
                      choices: ['$x = 3/2$', '$x = 2/3$', '$x = −3/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نقسم على $2$ لا نضرب.',
                      explain: { kind: 'lines', lines: ['$2x − 3 = 0$', '$2x = 3$', '$x = 3/2$'] },
                    },
                    {
                      q: 'من $2x + 1 = 0$ :',
                      choices: ['$x = −1/2$', '$x = 1/2$', '$x = −2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'ننقل $1$ فيصير $−1$',
                      explain: { kind: 'lines', lines: ['$2x + 1 = 0$', '$2x = −1$', '$x = −1/2$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الثاني',
          marks: 70,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 56,
              q: 'لتكن المتراجحة $(3x + 2)/4 < 2$ ، المطلوب:',
              parts: [
                {
                  q: '1) أيّ من الأعداد $0$ ، $5$ ، $6$ حلّ لهذه المتراجحة وأيّها ليس حلاً؟ مع التعليل.',
                  steps: [
                    {
                      q: 'نعوّض $x = 0$ : $(3 × 0 + 2)/4 =$',
                      choices: ['$1/2$', '$2$', '$0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$3 × 0 = 0$ فيبقى $2/4$',
                      explain: { kind: 'lines', lines: ['$3 × 0 + 2 = 2$', '$2/4 = 1/2$'] },
                    },
                    {
                      q: 'نعوّض $x = 5$ : $(3 × 5 + 2)/4 =$',
                      choices: ['$17/4$', '$13/4$', '$15/4$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$3 × 5 + 2 = 17$',
                      explain: { kind: 'lines', lines: ['$3 × 5 + 2 = 17$', '$17/4 = 4.25$'] },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$0$ حلّ ، و $5$ و $6$ ليسا حلاً', '$0$ و $5$ حلّان ، و $6$ ليس حلاً', '$5$ و $6$ حلّان ، و $0$ ليس حلاً'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'العدد حلّ إذا جعل المتراجحة صحيحة بعد التعويض.',
                      explain: { kind: 'lines', lines: ['$x = 0$: $1/2 < 2$ صحيحة', '$x = 5$: $17/4 < 2$ خاطئة', '$x = 6$: $20/4 = 5$ و $5 < 2$ خاطئة'] },
                    },
                  ],
                },
                {
                  q: '2) حلّ المتراجحة $(3x + 2)/4 < 2$ ومثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نضرب الطرفين بـ $4$ :',
                      choices: ['$3x + 2 < 8$', '$3x + 2 < 2$', '$3x + 2 > 8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$4$ موجب تماماً فلا يتغير الاتجاه.',
                      explain: { kind: 'lines', lines: ['$(3x + 2)/4 × 4 < 2 × 4$', '$3x + 2 < 8$'] },
                    },
                    {
                      q: '$3x + 2 < 8$ ومنه:',
                      choices: ['$x < 2$', '$x > 2$', '$x < 10/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$3x < 6$ ثم نقسم على $3$ الموجب.',
                      explain: { kind: 'numberLine', at: 2, op: '<', lines: ['$3x + 2 < 8$', '$3x < 6$', '$x < 2$'] },
                    },
                  ],
                },
                {
                  q: '3) استنتج حلول المتراجحة $(3x + 2)/4 + 1 ≥ 2$ ومثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نطرح $1$ من الطرفين:',
                      choices: ['$(3x + 2)/4 ≥ 1$', '$(3x + 2)/4 ≥ 3$', '$(3x + 2)/4 < 1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'طرح العدد نفسه من الطرفين لا يغيّر الاتجاه.',
                      explain: { kind: 'lines', lines: ['$(3x + 2)/4 + 1 ≥ 2$', '$(3x + 2)/4 ≥ 2 − 1$', '$(3x + 2)/4 ≥ 1$'] },
                    },
                    {
                      q: 'نضرب الطرفين بـ $4$ :',
                      choices: ['$3x + 2 ≥ 4$', '$3x + 2 ≥ 1$', '$3x + 2 ≥ 8$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نضرب الطرف الأيمن أيضاً: $1 × 4 = 4$',
                      explain: { kind: 'lines', lines: ['$(3x + 2)/4 × 4 ≥ 1 × 4$', '$3x + 2 ≥ 4$'] },
                    },
                    {
                      q: 'الحلول:',
                      choices: ['$x ≥ 2/3$', '$x ≥ 2$', '$x ≤ 2/3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$3x ≥ 2$ ثم نقسم على $3$ الموجب.',
                      explain: { kind: 'numberLine', at: 2 / 3, op: '≥', atText: '$2/3$', lines: ['$3x + 2 ≥ 4$', '$3x ≥ 4 − 2$', '$3x ≥ 2$', '$x ≥ 2/3$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 56,
              q: '2) مثّل حلول المتراجحة $x < 2$ على مستقيم الأعداد.',
              at: 2,
              op: '<',
              marks: [4, 3, 3],
              lines: ['$(3x + 2)/4 < 2$', '$3x + 2 < 8$', '$3x < 6$', '$x < 2$'],
              why: 'المتراجحة تامة ($<$) فالعدد $2$ ليس حلاً والقوس مفتوح.',
            },
            {
              kind: 'interval',
              page: 56,
              q: '3) مثّل حلول المتراجحة $x ≥ 2/3$ على مستقيم الأعداد.',
              at: 2 / 3,
              atText: '$2/3$',
              op: '≥',
              marks: [2, 2, 1],
              lines: ['$(3x + 2)/4 + 1 ≥ 2$', '$(3x + 2)/4 ≥ 1$', '$3x + 2 ≥ 4$', '$3x ≥ 2$', '$x ≥ 2/3$'],
              why: 'المتراجحة واسعة ($≥$) فالعدد $2/3$ حلّ والقوس مغلق.',
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 70,
          lessons: ['geo-2-3', 'geo-4-3', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 32,
              figure: CONES,
              q: 'مخروطان دورانيان متقابلان بالرأس $S$ ، مركزا قاعدتيهما $I$ و $K$ ونصفا قطريهما $IA$ و $KB$ ، المستقيمان $(IA)$ و $(KB)$ متوازيان، $IA = 3$ ، $KS = 8$ ، $KB = 6$ ، المطلوب:',
              parts: [
                {
                  q: '1) علّل تشابه المثلثين $SIA$ و $SKB$ واكتب نسب التشابه.',
                  steps: [
                    {
                      q: 'التعليل:',
                      choices: ['$(IA) ∥ (KB)$ و $(AB)$ و $(IK)$ متقاطعان في $S$ ، فهي إحدى حالات النسب الثلاث', 'لأن $IA = 3$ و $KB = 6$', 'لأن المخروطين متساويان'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مستقيمان متوازيان يقطعهما مستقيمان متقاطعان في $S$ (حالة الفراشة).',
                      explain: { kind: 'figure', figure: CONES, steps: [{ text: '$(IA) ∥ (KB)$', hl: ['IA', 'KB'] }, { text: '$I$ و $K$ على المحور، و $A$ و $B$ على مستقيم يمر بـ $S$', hl: ['AS', 'SB', 'S'] }], result: 'المثلثان متشابهان (حالة الفراشة).' },
                    },
                    {
                      q: 'نسب التشابه:',
                      choices: ['$SI/SK = SA/SB = IA/KB$', '$SI/SB = SA/SK = IA/KB$', '$SI/IK = SA/AB = IA/KB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'كل ضلع يقابل نظيره: $SI ↔ SK$ ، $SA ↔ SB$ ، $IA ↔ KB$',
                      explain: { kind: 'figure', figure: CONES, steps: [{ text: '$SI ↔ SK$', hl: ['IS', 'SK'] }, { text: '$SA ↔ SB$', hl: ['AS', 'SB'] }, { text: '$IA ↔ KB$', hl: ['IA', 'KB'] }], result: '$SI/SK = SA/SB = IA/KB = 3/6 = 1/2$' },
                    },
                  ],
                },
                {
                  q: '2) احسب الأطوال $SB$ و $SI$ و $SA$ ، ثم احسب $tan(KSB)$',
                  steps: [
                    {
                      q: '$SB$ (فيثاغورث في $SKB$ القائم في $K$):',
                      choices: ['$SB = 10$', '$SB = 14$', '$SB = 7$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مربع الوتر = مجموع مربعي الضلعين القائمين، لا مجموع الضلعين.',
                      explain: { kind: 'lines', lines: ['$SB² = SK² + KB² = 64 + 36 = 100$', '$SB = 10$'] },
                    },
                    {
                      q: '$SI$ :',
                      choices: ['$SI = 4$', '$SI = 16$', '$SI = 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$SI/SK = IA/KB = 1/2$',
                      explain: { kind: 'lines', lines: ['$SI/8 = 3/6$', '$SI = 8 × 1/2 = 4$'] },
                    },
                    {
                      q: '$SA$ :',
                      choices: ['$SA = 20$', '$SA = 5$', '$SA = 6$'],
                      answer: 1,
                      mark: 5,
                      tag: 'result',
                      why: '$SA/SB = 1/2$',
                      explain: { kind: 'lines', lines: ['$SA/10 = 1/2$', '$SA = 5$'] },
                    },
                    {
                      q: '$tan(KSB) =$',
                      choices: ['$KB/SK = 6/8 = 3/4$', '$SK/KB = 8/6 = 4/3$', '$KB/SB = 6/10 = 3/5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الظل = المقابل ÷ المجاور، والمقابل للزاوية $S$ هو $KB$',
                      explain: { kind: 'figure', figure: CONES, steps: [{ text: 'المثلث $SKB$ قائم في $K$', hl: ['∠K'] }, { text: 'المقابل للزاوية $S$ : $KB = 6$', hl: ['KB'] }, { text: 'المجاور لها: $SK = 8$', hl: ['SK'] }], result: '$tan(KSB) = 6/8 = 3/4$' },
                    },
                  ],
                },
                {
                  q: '3) المخروط الذي مركز قاعدته $I$ وحجمه $v₁$ هو تصغير المخروط الذي مركز قاعدته $K$ وحجمه $v₂$ ، احسب $v₂$ ، احسب النسبة $v₁/v₂$',
                  steps: [
                    {
                      q: '$v₂ = $',
                      choices: ['$(1/3) × π × 6² × 8 = 96π$', '$π × 6² × 8 = 288π$', '$(1/3) × π × 6 × 8 = 16π$', '$(1/3) × π × 8² × 6 = 128π$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'حجم المخروط $V = (1/3) S h$ ، نصف قطر القاعدة $KB = 6$ والارتفاع $KS = 8$',
                      explain: { kind: 'figure', figure: CONES, steps: [{ text: 'نصف قطر القاعدة $KB = 6$', hl: ['KB'] }, { text: 'الارتفاع $SK = 8$', hl: ['SK'] }, { text: '$v₂ = (1/3) × π × 36 × 8$' }], result: '$v₂ = 96π$' },
                    },
                    {
                      q: 'نسبة التصغير $k = $',
                      choices: ['$IA/KB = 3/6 = 1/2$', '$KB/IA = 6/3 = 2$', '$IA/KS = 3/8$', '$KB/KS = 6/8 = 3/4$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'المثلثان $SIA$ و $SKB$ متشابهان، و $IA$ يقابل $KB$ ، والتصغير نسبته أصغر من $1$',
                      explain: { kind: 'figure', figure: CONES, steps: [{ text: '$(IA) ∥ (KB)$', hl: ['IA', 'KB'] }], result: '$k = 3/6 = 1/2$' },
                    },
                    {
                      q: '$v₁/v₂ = $',
                      choices: ['$k³ = (1/2)³ = 1/8$', '$k² = 1/4$', '$k = 1/2$', '$2k = 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'في التصغير بنسبة $k$ تُضرب الحجوم في $k³$',
                      explain: { kind: 'lines', lines: ['$v₁ = k³ × v₂$', '$v₁/v₂ = (1/2)³ = 1/8$', 'تحقق: $v₁ = (1/3) × π × 3² × 4 = 12π$ و $12π/96π = 1/8$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الرابع',
          marks: 70,
          lessons: ['alg-6-1', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 101,
              q: 'نضع في كيس $12$ كرة متماثلة مرقّمة بالأرقام الآتية: $S = (1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 5)$\nنسحب من الكيس عشوائياً واحدة من تلك الكرات ونقرأ الرقم المسجّل عليها.\n1) انقل إلى ورقة إجابتك شجرة الإمكانات ثم حمّل فروعها بالاحتمالات المناسبة.',
              tree: [
                { label: '$1$', p: '$4/12$' },
                { label: '$2$', p: '$6/12$' },
                { label: '$3$', p: '$1/12$' },
                { label: '$5$', p: '$1/12$' },
              ],
              tiles: ['$4/12$', '$6/12$', '$1/12$', '$3/12$', '$5/12$', '$2/12$'],
              mark: 20,
              why: 'احتمال كل رقم = عدد كراته ÷ $12$ (لا قيمة الرقم نفسه).',
              explain: { kind: 'lines', lines: ['$1$ : $4$ كرات ، $2$ : $6$ كرات ، $3$ : كرة ، $5$ : كرة', '$P(1) = 4/12$ ، $P(2) = 6/12$', '$P(3) = 1/12$ ، $P(5) = 1/12$', 'تحقق: $4/12 + 6/12 + 1/12 + 1/12 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 101,
              figure: TREE,
              q: 'نضع في كيس $12$ كرة متماثلة مرقّمة بالأرقام الآتية: $S = (1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 5)$\nنسحب من الكيس عشوائياً واحدة من تلك الكرات ونقرأ الرقم المسجّل عليها.\nنعرّف الحدث $A$ : سحب كرة تحمل رقماً أكبر تماماً من $(2)$. المطلوب:',
              parts: [
                {
                  q: '2) احسب احتمال الحدث $A$',
                  steps: [
                    {
                      q: 'نكتب $P(A)$ :',
                      choices: ['$P(A) = P(3) + P(5)$', '$P(A) = P(2) + P(3) + P(5)$', '$P(A) = P(3) × P(5)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '«أكبر تماماً من $2$» لا يشمل $2$',
                      explain: { kind: 'lines', lines: ['النتائج الموافقة: $3$ ، $5$', '$P(A) = P(3) + P(5)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$2/12$', '$8/12$', '$1/144$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نجمع الاحتمالين لا نضربهما.',
                      explain: { kind: 'lines', lines: ['$1/12 + 1/12$', '$P(A) = 2/12 = 1/6$'] },
                    },
                  ],
                },
                {
                  q: '3) احسب مدى العيّنة $S$ ومتوسطها الحسابي ووسيطها.',
                  steps: [
                    {
                      q: 'المدى:',
                      choices: ['$E = 5 − 1 = 4$', '$E = 5 − 2 = 3$', '$E = 12 − 1 = 11$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'أكبر مفردة $5$ وأصغرها $1$',
                      explain: { kind: 'lines', lines: ['أكبر مفردة $5$', 'أصغر مفردة $1$', '$E = 5 − 1 = 4$'] },
                    },
                    {
                      q: 'مجموع المفردات:',
                      choices: ['$24$', '$11$', '$13$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نجمع المفردات الاثنتي عشرة كلها، لا الأرقام المختلفة فقط.',
                      explain: { kind: 'lines', lines: ['$4 × 1 = 4$', '$6 × 2 = 12$', '$3 + 5 = 8$', '$4 + 12 + 8 = 24$'] },
                    },
                    {
                      q: 'المتوسط الحسابي:',
                      choices: ['$24/12 = 2$', '$24/4 = 6$', '$11/4 = 2.75$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نقسم المجموع على عدد المفردات $12$',
                      explain: { kind: 'lines', lines: ['المتوسط = مجموع المفردات ÷ عددها', '$= 24 ÷ 12$', '$= 2$'] },
                    },
                    {
                      q: 'عدد المفردات زوجي $2n = 12$ ، فالوسيط متوسط المفردتين اللتين ترتيبهما:',
                      choices: ['$6$ و $7$', '$6$ فقط', '$5$ و $6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$n = 6$ ، والمفردتان ترتيبهما $n$ و $n + 1$',
                      explain: { kind: 'lines', lines: ['$2n = 12$', '$n = 6$', 'المفردتان ترتيبهما $6$ و $7$'] },
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$M = 2$', '$M = 2.5$', '$M = 1.5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'المفردتان السادسة والسابعة كلتاهما $2$',
                      explain: { kind: 'lines', lines: ['المفردات من $1$ إلى $4$ قيمتها $1$', 'المفردات من $5$ إلى $10$ قيمتها $2$', 'السادسة $2$ والسابعة $2$', '$M = (2 + 2) ÷ 2 = 2$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // ───────── ثالثاً — المسألتان ─────────
    {
      title: 'ثالثاً — حلّ المسألتين الآتيتين (100 درجة لكل مسألة)',
      questions: [
        {
          title: 'المسألة الأولى',
          marks: 100,
          lessons: ['alg-4-1', 'alg-4-2', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 65,
              q: 'لتكن جملة المعادلتين:\n$d: x + y = 6$\n$Δ: 3x + 4y = 12$\nالمطلوب:',
              parts: [
                {
                  q: '1) حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'من $d$ نكتب $x$ بدلالة $y$ :',
                      choices: ['$x = 6 − y$', '$x = 6 + y$', '$x = y − 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'ننقل $y$ إلى الطرف الآخر فتتغير إشارته.',
                      explain: { kind: 'lines', lines: ['$x + y = 6$', '$x = 6 − y$'] },
                    },
                    {
                      q: 'نعوّض في $Δ$ :',
                      choices: ['$18 − y + 4y = 12$', '$3(6 − y) + 4y = 12$', '$3(6 − y) + 4y = 6$'],
                      answer: 1,
                      mark: 5,
                      tag: 'sub',
                      why: 'نعوّض $x$ بين قوسين ونضرب الحدين كليهما بـ $3$',
                      explain: { kind: 'lines', lines: ['$3x + 4y = 12$', '$3(6 − y) + 4y = 12$'] },
                    },
                    {
                      q: '$y =$',
                      choices: ['$−6$', '$6$', '$−2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$18 + y = 12$ ومنه $y = 12 − 18$',
                      explain: { kind: 'lines', lines: ['$18 − 3y + 4y = 12$', '$18 + y = 12$', '$y = 12 − 18 = −6$'] },
                    },
                    {
                      q: 'نعوّض لإيجاد $x$ :',
                      choices: ['$x = 0$', '$x = 12$', '$x = −12$'],
                      answer: 1,
                      mark: 5,
                      tag: 'sub',
                      why: 'ننتبه للإشارة: $6 − (−6) = 6 + 6$',
                      explain: { kind: 'lines', lines: ['$x = 6 − (−6)$', '$x = 6 + 6$', '$x = 12$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$(−6, 12)$', '$(0, 6)$', '$(12, −6)$'],
                      answer: 2,
                      mark: 5,
                      tag: 'result',
                      why: 'الحل يُكتب $(x, y)$ : الفاصلة أولاً.',
                      explain: { kind: 'lines', lines: ['$d$ : $12 + (−6) = 6$', '$Δ$ : $3 × 12 + 4 × (−6) = 36 − 24 = 12$', 'الحل $(12, −6)$'] },
                    },
                  ],
                },
                {
                  q: '2) بيّن أنّ النقطتين $A(6, 0)$ و $B(0, 6)$ تنتميان للمستقيم $d$ وأنّ النقطتين $M(4, 0)$ و $N(0, 3)$ تنتميان للمستقيم $Δ$',
                  steps: [
                    {
                      q: 'نعوّض $A(6, 0)$ ثم $B(0, 6)$ في $x + y$ :',
                      choices: ['$6$ و $6$', '$6$ و $0$', '$0$ و $6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نعوّض الفاصلة مكان $x$ والترتيب مكان $y$',
                      explain: { kind: 'lines', lines: ['$A$ : $6 + 0 = 6$', '$B$ : $0 + 6 = 6$'] },
                    },
                    {
                      q: 'إذن $A$ و $B$ :',
                      choices: ['تنتميان للمستقيم $d$', 'لا تنتميان للمستقيم $d$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'إحداثيا كل منهما يحققان معادلة $d$',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$x + y = 6$', m: -1, c: 6 }], points: [{ x: 6, y: 0, label: 'A' }, { x: 0, y: 6, label: 'B' }], range: 7 }, result: '$A$ و $B$ على $d$' },
                    },
                    {
                      q: 'نعوّض $M(4, 0)$ في $3x + 4y$ :',
                      choices: ['$12$', '$16$', '$4$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$3 × 4 = 12$ و $4 × 0 = 0$',
                      explain: { kind: 'lines', lines: ['$3 × 4 + 4 × 0 = 12$'] },
                    },
                    {
                      q: 'نعوّض $N(0, 3)$ في $3x + 4y$ :',
                      choices: ['$12$', '$9$', '$3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'الترتيب $3$ يُضرب بـ $4$ لا بـ $3$',
                      explain: { kind: 'lines', lines: ['$3 × 0 + 4 × 3 = 12$'] },
                    },
                    {
                      q: 'إذن $M$ و $N$ :',
                      choices: ['تنتميان للمستقيم $Δ$', 'لا تنتميان للمستقيم $Δ$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'إحداثيا كل منهما يحققان معادلة $Δ$',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$3x + 4y = 12$', m: -0.75, c: 3 }], points: [{ x: 4, y: 0, label: 'M' }, { x: 0, y: 3, label: 'N' }] }, result: '$M$ و $N$ على $Δ$' },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 69,
              q: '3) مثّل في معلم متجانس كلاً من النقاط $A(6, 0)$ ، $B(0, 6)$ ، $M(4, 0)$ ، $N(0, 3)$ ثم ارسم المستقيمين $d$ و $Δ$ في المعلم نفسه.',
              range: 7,
              tasks: [
                { do: 'point', q: 'عيّن النقطة $A(6, 0)$', x: 6, y: 0, label: 'A', mark: 5, why: 'ترتيبها $0$ : على محور الفواصل.' },
                { do: 'point', q: 'عيّن النقطة $B(0, 6)$', x: 0, y: 6, label: 'B', mark: 5, why: 'فاصلتها $0$ : على محور التراتيب.' },
                { do: 'point', q: 'عيّن النقطة $M(4, 0)$', x: 4, y: 0, label: 'M', mark: 5, why: 'ترتيبها $0$ : على محور الفواصل.' },
                { do: 'point', q: 'عيّن النقطة $N(0, 3)$', x: 0, y: 3, label: 'N', mark: 5, why: 'فاصلتها $0$ : على محور التراتيب.' },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: x + y = 6$',
                  line: { eq: '$d$', m: -1, c: 6 },
                  mark: 5,
                  why: 'يتعين المستقيم بنقطتين: نصل $A$ و $B$',
                  explain: { kind: 'graph', steps: ['$x + y = 6$', '$y = 0$ ⇒ $x = 6$ : $A$', '$x = 0$ ⇒ $y = 6$ : $B$'], graph: { lines: [{ eq: '$d: x + y = 6$', m: -1, c: 6 }], points: [{ x: 6, y: 0, label: 'A' }, { x: 0, y: 6, label: 'B' }], range: 7 } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: 3x + 4y = 12$',
                  line: { eq: '$Δ$', m: -0.75, c: 3 },
                  mark: 5,
                  why: 'نصل $M$ و $N$',
                  explain: {
                    kind: 'graph',
                    steps: ['$3x + 4y = 12$', '$y = 0$ ⇒ $3x = 12$ ⇒ $x = 4$ : $M$', '$x = 0$ ⇒ $4y = 12$ ⇒ $y = 3$ : $N$'],
                    graph: LINES,
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 69,
              graph: LINES,
              q: 'في الشكل السابق:',
              parts: [
                {
                  q: '4) احسب $S$ مساحة الرباعي $BNMA$',
                  steps: [
                    {
                      q: 'نحسب مساحة الرباعي بالطرح ($O$ مبدأ المعلم):',
                      choices: ['$S = S(OAB) − S(ONM)$', '$S = S(OAB) + S(ONM)$', '$S = S(ONM) − S(OAB)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'المثلث $ONM$ داخل المثلث $OAB$ ، والرباعي هو الباقي.',
                      explain: { kind: 'graph', graph: LINES, steps: ['المثلث $OAB$ قائم في $O$ ويحوي المثلث $ONM$', 'الرباعي $BNMA$ = الجزء المحصور بين المستقيمين'], result: '$S = S(OAB) − S(ONM)$' },
                    },
                    {
                      q: '$S(OAB) =$',
                      choices: ['$(6 × 6)/2 = 18$', '$6 × 6 = 36$', '$(6 + 6)/2 = 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'مساحة المثلث القائم = جداء الضلعين القائمين ÷ $2$',
                      explain: { kind: 'lines', lines: ['$OA = 6$ ، $OB = 6$', '$S(OAB) = (6 × 6)/2$', '$= 18$'] },
                    },
                    {
                      q: '$S(ONM) =$',
                      choices: ['$(4 × 3)/2 = 6$', '$4 × 3 = 12$', '$(4 + 3)/2 = 3.5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'المثلث $ONM$ قائم في $O$',
                      explain: { kind: 'lines', lines: ['$OM = 4$ ، $ON = 3$', '$S(ONM) = (4 × 3)/2$', '$= 6$'] },
                    },
                    {
                      q: '$S =$',
                      choices: ['$12$', '$24$', '$30$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نطرح المساحتين لا نجمعهما.',
                      explain: { kind: 'lines', lines: ['$S = 18 − 6$', '$S = 12$ وحدة مساحة'] },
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
          lessons: ['geo-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 42,
              figure: CIRC,
              q: 'في الشكل المرسوم جانباً: $C, B, D, A$ أربع نقاط من دائرة مركزها $(O)$ ، الوتران $[AB]$ و $[CD]$ متعامدان في $E$ ، وقياس $BCD = 65°$ ، $[EF]$ متوسط في المثلث $CEB$. المطلوب:',
              parts: [
                {
                  q: '1) احسب قياس القوس $BD$ وقياس الزاوية $DAB$',
                  steps: [
                    {
                      q: 'قياس القوس $BD$ :',
                      choices: ['$2 × 65° = 130°$', '$65°$', '$65° ÷ 2 = 32.5°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية المحيطية قياسها نصف قياس القوس المقابل لها.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$BCD$ زاوية محيطية تقابل القوس $BD$', hl: ['∠BCD', 'B', 'D'] }, { text: 'قياس القوس = ضعف قياس الزاوية المحيطية: $2 × 65°$' }], result: 'القوس $BD = 130°$' },
                    },
                    {
                      q: '$DAB =$',
                      choices: ['$65°$', '$130°$', '$25°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'زاويتان محيطيتان تقابلان القوس نفسه $BD$ متساويتان.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$DAB$ و $BCD$ محيطيتان تقابلان القوس $BD$', hl: ['∠DAB', '∠BCD'] }, { text: '$DAB = 130° ÷ 2$' }], result: '$DAB = 65°$' },
                    },
                  ],
                },
                {
                  q: '2) احسب قياس الزاوية $EBC$',
                  steps: [
                    {
                      q: 'المثلث $CEB$ :',
                      choices: ['قائم في $E$ لأن $(AB) ⊥ (CD)$', 'متساوي الساقين في $E$', 'قائم في $C$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الوتران متعامدان في $E$',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$[AB] ⊥ [CD]$ في $E$', hl: ['AE', 'EB', 'DE', 'EC'] }, { text: 'إذن $CEB = 90°$', hl: ['∠CEB'] }], result: 'المثلث $CEB$ قائم في $E$' },
                    },
                    {
                      q: '$EBC =$',
                      choices: ['$25°$', '$65°$', '$35°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاويتان الحادتان في المثلث القائم متتامتان.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$ECB = BCD = 65°$', hl: ['∠BCD'] }, { text: '$EBC = 90° − 65°$', hl: ['∠EBC'] }], result: '$EBC = 25°$' },
                    },
                  ],
                },
                {
                  q: '3) ما طبيعة المثلث $EFC$ واستنتج $CEF$',
                  steps: [
                    {
                      q: 'في المثلث $CEB$ القائم في $E$ ، المتوسط $[EF]$ المتعلق بالوتر:',
                      choices: ['$EF = CB/2 = FC$', '$EF = CB$', '$EF = EC$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'طول المتوسط المتعلق بالوتر في المثلث القائم يساوي نصف طول الوتر.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$F$ منتصف الوتر $[CB]$', hl: ['CF', 'FB'] }, { text: 'المتوسط المتعلق بالوتر نصفه', hl: ['EF'] }], result: '$EF = FC = FB$' },
                    },
                    {
                      q: 'طبيعة المثلث $EFC$ :',
                      choices: ['متساوي الساقين رأسه $F$', 'متساوي الأضلاع', 'قائم في $E$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$FE = FC$',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$FE = FC$', hl: ['EF', 'CF'] }], result: '$EFC$ متساوي الساقين رأسه $F$' },
                    },
                    {
                      q: '$CEF =$',
                      choices: ['$65°$', '$25°$', '$50°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'زاويتا القاعدة في المثلث المتساوي الساقين متساويتان.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: 'زاويتا القاعدة: $CEF = ECF$', hl: ['∠CEF'] }, { text: '$ECF = BCD = 65°$', hl: ['∠BCD'] }], result: '$CEF = 65°$' },
                    },
                  ],
                },
                {
                  q: '4) احسب قياس $IEA$',
                  steps: [
                    {
                      q: '$FEB =$',
                      choices: ['$90° − 65° = 25°$', '$180° − 65° = 115°$', '$65°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$CEF + FEB = CEB = 90°$',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$CEB = 90°$', hl: ['∠CEB'] }, { text: '$FEB = 90° − CEF = 90° − 65°$', hl: ['∠FEB'] }], result: '$FEB = 25°$' },
                    },
                    {
                      q: '$IEA =$',
                      choices: ['$25°$ (بالتقابل بالرأس مع $FEB$)', '$65°$ (بالتقابل بالرأس مع $CEF$)', '$155°$ (بالتكامل مع $FEB$)'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$I, E, F$ على استقامة و $A, E, B$ على استقامة، فـ $IEA$ و $FEB$ متقابلتان بالرأس.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$(IF)$ و $(AB)$ يتقاطعان في $E$', hl: ['IE', 'EF', 'AE', 'EB'] }, { text: '$IEA$ تقابل $FEB$ بالرأس', hl: ['∠IEA', '∠FEB'] }], result: '$IEA = 25°$' },
                    },
                  ],
                },
                {
                  q: '5) أثبت أنّ $(AD) ⊥ (EI)$',
                  steps: [
                    {
                      q: 'في المثلث $AEI$ : $EIA = 180° − (IAE + IEA) =$',
                      choices: ['$180° − (65° + 25°) = 90°$', '$180° − (65° + 65°) = 50°$', '$180° − (25° + 25°) = 130°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$IAE = DAB = 65°$ لأن $I$ على $[AD]$ و $E$ على $[AB]$',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: '$IAE = DAB = 65°$', hl: ['∠DAB'] }, { text: '$IEA = 25°$', hl: ['∠IEA'] }, { text: 'مجموع زوايا المثلث $180°$', hl: ['∠EIA'] }], result: '$EIA = 90°$' },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$EIA = 90°$ إذن $(AD) ⊥ (EI)$', '$IEA = 25°$ إذن $(AD) ⊥ (EI)$', '$(EF)$ متوسط إذن $(AD) ⊥ (EI)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المستقيمان متعامدان إذا كانت الزاوية بينهما قائمة.',
                      explain: { kind: 'figure', figure: CIRCX, steps: [{ text: 'الزاوية بين $(AD)$ و $(EI)$ عند $I$ قائمة', hl: ['∠EIA', 'AI', 'IE'] }], result: '$(AD) ⊥ (EI)$' },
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
