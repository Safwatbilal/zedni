import type { Paper } from '../paper'
import type { Figure, Graph } from '@/module/lesson/types'

// دورة 2022 (شهادة التعليم الأساسي، نظام حديث): ورقة الأسئلة ص 231 – 232 وسلّم التصحيح ص 233 من الكتيّب.
// الترويسة: أولاً سؤالان × 60 ، ثانياً أربعة من خمسة تمارين × 70 ، ثالثاً مسألتان إجباريتان × 100 = 600.

/** التمرين الثاني: الخط البياني للتابع f (من −2 إلى نحو 4.6) */
const e22: Graph = {
  lines: [],
  x: [-3, 5, 1],
  y: [-2, 3, 1],
  curves: [{ pts: [[-2, 0], [-1, -0.7], [0, -1], [1, 0], [2, 1], [3, 2], [4, 1], [4.5, 0]], smooth: true }],
}

/** التمرين الرابع: المخروط، ارتفاعه AB = 6 ونصف قطر قاعدته BC = 3 */
const CONE: Figure = {
  points: [
    { id: 'A', x: 0, y: 6, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 's' },
    { id: 'C', x: 3, y: 0, at: 'e' },
    { id: 'C2', x: -3, y: 0, hide: true },
  ],
  segments: [
    { from: 'A', to: 'B', dashed: true, label: '6' },
    { from: 'B', to: 'C', label: '3' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'C2' },
    { from: 'C2', to: 'B', dashed: true },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'A' },
  ],
}

/** التمرين الخامس (رسم السلّم): ABC قائم في B ومتساوي الساقين، AB = BC = 2 */
const TRI5: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 0, y: 2, at: 'n' },
    { id: 'C', x: 2, y: 0, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '2' },
    { from: 'B', to: 'C', label: '2' },
    { from: 'A', to: 'C' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'A', label: '45°' },
    { at: 'A', from: 'B', to: 'C', label: '45°' },
  ],
}

/**
 * المسألة الثانية: C₁ مركزها O(6, 0) ونصف قطرها 6 ، C₂ مركزها O′(2, 0) وقطرها AM = 4 ،
 * القوس BC = 60° ⇒ C(9, 3√3) ، E مسقط M على (AC) = (3, √3) ، (MN) المماس العمودي في M يقطع (AC) في N(4, 4/√3)
 */
const P2: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 12, y: 0, at: 'e' },
    { id: 'O', x: 6, y: 0, at: 's' },
    { id: 'P', x: 2, y: 0, label: 'O′', at: 's' },
    { id: 'M', x: 4, y: 0, at: 'ne' },
    { id: 'C', x: 9, y: 5.196, at: 'ne' },
    { id: 'E', x: 3, y: 1.732, at: 'n' },
    { id: 'N', x: 4, y: 2.309, at: 'nw' },
    { id: 'T', x: 4, y: 6.8, hide: true },
    { id: 'U', x: 4, y: -5.657, hide: true },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'E' },
    { from: 'T', to: 'N' },
    { from: 'N', to: 'M' },
    { from: 'M', to: 'U' },
  ],
  circles: [{ center: 'O', r: 6 }, { center: 'P', r: 2 }],
  angles: [{ at: 'A', from: 'B', to: 'C' }],
  texts: [
    { x: 9, y: -0.7, text: '6' },
    { x: 11.6, y: 3.6, text: '60°' },
    { x: 2, y: -2.6, text: 'C₂' },
    { x: 4.4, y: -6.4, text: 'C₁' },
  ],
}
/** الشكل نفسه للشرح: مع الزوايا القائمة والزاوية NME */
const P2X: Figure = {
  ...P2,
  segments: [...(P2.segments ?? []), { from: 'A', to: 'M' }, { from: 'A', to: 'E' }, { from: 'M', to: 'B' }, { from: 'O', to: 'C', dashed: true }],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: '30°' },
    { at: 'C', from: 'A', to: 'B', right: true },
    { at: 'E', from: 'A', to: 'M', right: true },
    { at: 'M', from: 'B', to: 'N', right: true },
    { at: 'M', from: 'N', to: 'E' },
    { at: 'O', from: 'B', to: 'C', label: '60°' },
  ],
}
/** الدائرة المارة برؤوس CNMB: مركزها K منتصف [NB] */
const P2K: Figure = {
  ...P2X,
  points: [...P2X.points, { id: 'K', x: 8, y: 1.155, at: 's' }],
  segments: [...(P2X.segments ?? []), { from: 'N', to: 'B', dashed: true, color: '#c0392b' }],
  circles: [...(P2X.circles ?? []), { center: 'K', through: 'B', dashed: true }],
}

export const paper_2022: Paper = {
  id: '2022',
  year: 2022,
  label: 'دورة 2022',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة الرسمية (60 لكل من السؤالين الأول والثاني، أي 15 لكل بند؛ 70 لكل تمرين؛ 100 لكل مسألة). الخطوات من سلّم التصحيح الرسمي، لكن السلّم لا يكتب درجة كل خطوة، فتوزيع الدرجات على الخطوات تقديري على نمط السلّم.',
  parts: [
    // ---------- أولاً: السؤال الأول ----------
    {
      title: 'أولاً — السؤال الأول: في كلّ حالة آتية هناك إجابة صحيحة واحدة بين الإجابات المقترحة، انقل الإجابة الصحيحة إلى ورقة إجابتك',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 31,
              mark: 15,
              q: 'العدد $(3⁷ × 2⁸) / (9³ × 2⁵)$ يساوي:',
              options: ['$26$', '$12$', '$24$'],
              answer: 2,
              why: '$9³ = 3⁶$',
              explain: { kind: 'lines', lines: ['$9³ = (3²)³ = 3⁶$', '$3⁷/3⁶ = 3$ ، $2⁸/2⁵ = 2³ = 8$', '$3 × 8 = 24$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-1-3', 'alg-1-2'],
          items: [
            {
              kind: 'mcq',
              page: 15,
              mark: 15,
              q: 'الكسر المختزل المساوي للكسر $130/520$ هو:',
              options: ['$1/4$', '$1/2$', '$1/8$'],
              answer: 0,
              why: '$520 = 4 × 130$',
              explain: { kind: 'reduce', n: 130, d: 520 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-3-1'],
          items: [
            {
              kind: 'mcq',
              page: 46,
              mark: 15,
              q: 'المعادلة التي تقبل $x = −2$ حلاً لها هي:',
              options: ['$x² + 4 = 0$', '$5x + 2 = 3x − 2$', '$3x + 1 = 2x$'],
              answer: 1,
              why: 'نعوّض $−2$ في الطرفين.',
              explain: { kind: 'lines', lines: ['$(−2)² + 4 = 8 ≠ 0$', '$3 × (−2) + 1 = −5$ و $2 × (−2) = −4$', '$5 × (−2) + 2 = −8$ و $3 × (−2) − 2 = −8$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-2-3', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 37,
              mark: 15,
              q: 'العدد $√(3 + 2√2)$ يساوي:',
              options: ['$1 + √2$', '$1 − √2$', '$5√2$'],
              answer: 0,
              why: '$(1 + √2)² = 3 + 2√2$ ، و $1 − √2$ سالب فلا يكون جذراً تربيعياً.',
              explain: { kind: 'lines', lines: ['$(1 + √2)² = 1 + 2√2 + 2$', '$= 3 + 2√2$', '$1 + √2 > 0$', '$√(3 + 2√2) = 1 + √2$'] },
            },
          ],
        },
      ],
    },

    // ---------- أولاً: السؤال الثاني ----------
    {
      title: 'أولاً — السؤال الثاني: ضع في ورقة إجابتك كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ مما يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 15,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 71,
              mark: 15,
              q: 'مقطع مكعب بمستوٍ يوازي أحد أوجهه هو مربّع.',
              answer: true,
              why: 'المقطع يطابق الوجه، ووجه المكعب مربع.',
              explain: { kind: 'lines', lines: ['المكعب متوازي مستطيلات أوجهه مربعات', 'المقطع بمستوٍ يوازي أحد الأوجه يطابق ذلك الوجه', 'صح: المقطع مربع'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 2',
          marks: 15,
          lessons: ['geo-1-4', 'geo-1-2'],
          items: [
            {
              kind: 'tf',
              page: 15,
              mark: 15,
              q: '$cos 80° = sin 20°$',
              answer: false,
              why: 'جيب تمام زاوية يساوي جيب متمّمتها: $cos 80° = sin 10°$ ، و $80° + 20° ≠ 90°$',
              explain: { kind: 'lines', lines: ['$cos B = sin(90° − B)$', '$cos 80° = sin(90° − 80°)$', '$cos 80° = sin 10°$', '$sin 10° ≠ sin 20°$ ← غلط'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 15,
          lessons: ['alg-3-2', 'alg-1-4'],
          items: [
            {
              kind: 'tf',
              page: 49,
              mark: 15,
              q: 'العدد $√3$ هو حل للمعادلة $x² − 3 = 0$',
              answer: true,
              why: 'نعوّض: $(√3)² = 3$',
              explain: { kind: 'lines', lines: ['$(√3)² − 3 = 3 − 3 = 0$', 'وحلولها: $x = √3$ أو $x = −√3$', 'صح'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 15,
          lessons: ['geo-1-2'],
          items: [
            {
              kind: 'tf',
              page: 8,
              mark: 15,
              q: 'إذا كانت الزاوية $Â$ تحقق $0° < Â < 90°$ فإن $0 < sin Â < 1$',
              answer: true,
              why: 'الجيب نسبة طولين موجبين، والضلع المقابل أقصر من الوتر.',
              explain: { kind: 'lines', lines: ['$sin Â =$ المقابل ÷ الوتر', 'الطولان موجبان ⇒ $sin Â > 0$', 'المقابل أقصر من الوتر ⇒ $sin Â < 1$', '$0 < sin Â < 1$ : صح'] },
            },
          ],
        },
      ],
    },

    // ---------- ثانياً: التمارين ----------
    {
      title: 'ثانياً — حلّ أربعة فقط من التمارين الخمسة الآتية (70 درجة لكل تمرين)',
      choose: 4,
      questions: [
        {
          title: 'التمرين الأول',
          marks: 70,
          lessons: ['alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 36,
              q: 'لدينا المقدار $E = (x − 1)² − 4$',
              parts: [
                {
                  q: 'انشر $E$ ثم اختزله.',
                  steps: [
                    {
                      q: '$E =$',
                      choices: ['$x² − 2x + 1 − 4$', '$x² + 1 − 4$', '$x² − 2x − 1 − 4$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: '$(a − b)² = a² − 2ab + b²$',
                      explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$1$', terms: ['$x²$', '$2x$', '$1$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$x² − 2x − 3$', '$x² − 2x − 5$', '$x² − 3$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'نجمع الحدين الثابتين.',
                      explain: { kind: 'lines', lines: ['$1 − 4 = −3$', '$E = x² − 2x − 3$'] },
                    },
                  ],
                },
                {
                  q: 'حلّل $E$ إلى جداء عاملين.',
                  steps: [
                    {
                      q: 'نكتب $E$ فرق مربعين:',
                      choices: ['$E = (x − 1)² − 2²$', '$E = (x − 1)² − 4²$', '$E = (x − 1 − 4)²$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: '$4 = 2²$',
                      explain: { kind: 'lines', lines: ['$4 = 2²$', '$E = (x − 1)² − 2²$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$(x − 1 − 2)(x − 1 + 2)$', '$(x − 1 − 4)(x − 1 + 4)$', '$(x − 1 − 2)²$'],
                      answer: 0,
                      mark: 7,
                      tag: 'sub',
                      why: '$a² − b² = (a − b)(a + b)$',
                      explain: { kind: 'lines', lines: ['$a = x − 1$ ، $b = 2$', '$E = (x − 1 − 2)(x − 1 + 2)$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$(x − 3)(x + 1)$', '$(x + 3)(x − 1)$', '$(x − 3)(x − 1)$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'نختزل داخل كل قوس.',
                      explain: { kind: 'lines', lines: ['$x − 1 − 2 = x − 3$', '$x − 1 + 2 = x + 1$', '$E = (x − 3)(x + 1)$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $E = −3$',
                  steps: [
                    {
                      q: 'نعوّض الصيغة المنشورة:',
                      choices: ['$x² − 2x − 3 = −3$', '$x − 3 = −3$ أو $x + 1 = −3$', '$(x − 3)(x + 1) = 0$'],
                      answer: 0,
                      mark: 7,
                      tag: 'sub',
                      why: 'الطرف الثاني $−3$ وليس صفراً، فلا نطبق خاصة الجداء الصفري مباشرة.',
                      explain: { kind: 'lines', lines: ['$E = −3$', '$x² − 2x − 3 = −3$'] },
                    },
                    {
                      q: 'بالإصلاح:',
                      choices: ['$x² − 2x = 0$', '$x² − 2x − 6 = 0$', '$x² = 2x − 6$'],
                      answer: 0,
                      mark: 7,
                      tag: 'sub',
                      why: 'نضيف $3$ إلى الطرفين.',
                      explain: { kind: 'lines', lines: ['$x² − 2x − 3 + 3 = 0$', '$x² − 2x = 0$'] },
                    },
                    {
                      q: 'نحلّل:',
                      choices: ['$x(x − 2) = 0$', '$(x − 2)² = 0$', '$x(x + 2) = 0$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: 'نخرج $x$ عاملاً مشتركاً.',
                      explain: { kind: 'lines', lines: ['$x² − 2x = x × x − 2 × x$', '$= x(x − 2)$'] },
                    },
                    {
                      q: 'خاصة الجداء الصفري:',
                      choices: ['$x = 0$ أو $x − 2 = 0$', '$x = 0$ و $x − 2 = 0$ معاً', '$x − 2 = 0$ فقط'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: 'الجداء معدوم إذا انعدم أحد عامليه.',
                      explain: { kind: 'lines', lines: ['$x(x − 2) = 0$', '$x = 0$ أو $x − 2 = 0$'] },
                    },
                    {
                      q: 'الحلول:',
                      choices: ['$x = 0$ أو $x = 2$', '$x = 2$', '$x = 0$ أو $x = −2$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'لا ننسى الحل $x = 0$ من العامل $x$',
                      explain: { kind: 'lines', lines: ['$x = 0$', '$x − 2 = 0$ ⇒ $x = 2$', 'الحلان: $x = 0$ أو $x = 2$'] },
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
          lessons: ['alg-5-2', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 87,
              graph: e22,
              q: 'أولاً: التابع $f$ هو التابع الممثّل بالخطّ البياني المجاور. المطلوب:',
              parts: [
                {
                  q: 'احسب $f(3)$ و $f(0)$',
                  steps: [
                    {
                      q: '$f(3) =$',
                      choices: ['$2$', '$3$', '$0$'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'نصعد من $3$ إلى الخط ثم ننتقل إلى محور التراتيب.',
                      explain: { kind: 'graph', graph: e22, steps: ['نرفع عموداً من $3$ على محور الفواصل يقطع الخط', 'نسقط على محور التراتيب'], guides: [{ x: 3, y: 2 }], result: '$f(3) = 2$' },
                    },
                    {
                      q: '$f(0) =$',
                      choices: ['$−1$', '$1$', '$−2$'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'الخط يقطع محور التراتيب في النقطة $(0, −1)$',
                      explain: { kind: 'graph', graph: e22, steps: ['النقطة التي فاصلتها $0$ تقع على محور التراتيب', 'ترتيبها $−1$'], guides: [{ x: 0, y: -1 }], result: '$f(0) = −1$' },
                    },
                  ],
                },
                {
                  q: 'جد أسلاف العدد $1$',
                  steps: [
                    {
                      q: 'لإيجاد أسلاف $1$ :',
                      choices: [
                        'من $1$ على محور التراتيب نرسم مستقيماً يوازي محور الفواصل، ونسقط نقاط تقاطعه مع الخط على محور الفواصل',
                        'نرفع عموداً من $1$ على محور الفواصل ونقرأ الترتيب',
                      ],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'السلف يُقرأ على محور الفواصل والصورة على محور التراتيب.',
                      explain: { kind: 'lines', lines: ['الصورة: من محور الفواصل إلى محور التراتيب', 'السلف: من محور التراتيب ($1$) إلى الخط، ثم إلى محور الفواصل'] },
                    },
                    {
                      q: 'أسلاف العدد $1$ :',
                      choices: ['$2$ و $4$', '$1$ فقط', '$0$ و $1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المستقيم الأفقي المار بالترتيب $1$ يقطع الخط في نقطتين.',
                      explain: { kind: 'graph', graph: e22, steps: ['المستقيم الذي ترتيبه $1$ يقطع الخط في $(2, 1)$ و $(4, 1)$', 'نسقط على محور الفواصل'], guides: [{ x: 2, y: 1 }, { x: 4, y: 1 }], result: 'أسلاف العدد $1$ هي $2$ و $4$' },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'exercise',
              page: 55,
              q: 'ثانياً: حلّ المتراجحة $2x − 1 ≤ 7$ ومثّل حلولها على مستقيم الأعداد.',
              parts: [
                {
                  q: 'حلّ المتراجحة.',
                  steps: [
                    {
                      q: 'ننقل $−1$ إلى الطرف الثاني:',
                      choices: ['$2x ≤ 7 + 1$', '$2x ≤ 7 − 1$', '$2x ≥ 7 + 1$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'نضيف $1$ إلى الطرفين.',
                      explain: { kind: 'lines', lines: ['$2x − 1 + 1 ≤ 7 + 1$', '$2x ≤ 8$'] },
                    },
                    {
                      q: '$2x ≤ 8$ ومنه:',
                      choices: ['$x ≤ 4$', '$x ≥ 4$', '$x ≤ 6$'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'نقسم على $2$ الموجب فلا تتغير جهة المتراجحة.',
                      explain: { kind: 'numberLine', at: 4, op: '≤', lines: ['$2x ≤ 8$', '$x ≤ 8/2$', '$x ≤ 4$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 55,
              q: 'مثّل حلول المتراجحة $x ≤ 4$ على مستقيم الأعداد.',
              at: 4,
              op: '≤',
              marks: [6, 6, 5],
              why: '$≤$ متراجحة واسعة، فـ $4$ من الحلول والقوس مغلق، والحلول الأصغر منه على اليسار.',
              lines: ['$2x − 1 ≤ 7$', '$2x ≤ 8$', '$x ≤ 4$'],
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 70,
          lessons: ['alg-6-1', 'alg-6-2', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 101,
              q: 'صندوق يحوي $5$ بطاقات متماثلة كُتب عليها الأرقام الآتية: $2$ ، $2$ ، $3$ ، $4$ ، $4$. نسحب عشوائياً من الصندوق بطاقة واحدة ونقرأ رقمها.\nارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$2$', p: '$2/5$' },
                { label: '$3$', p: '$1/5$' },
                { label: '$4$', p: '$2/5$' },
              ],
              tiles: ['$1/5$', '$2/5$', '$3/5$', '$1/3$'],
              mark: 14,
              why: 'ثلاث نتائج ممكنة، واحتمال كل رقم = عدد بطاقاته ÷ $5$',
              explain: { kind: 'lines', lines: ['النتائج الممكنة: $2$ ، $3$ ، $4$ ← ثلاثة فروع', '$2$ : بطاقتان ⇒ $2/5$', '$3$ : بطاقة واحدة ⇒ $1/5$', '$4$ : بطاقتان ⇒ $2/5$', 'تحقق: $2/5 + 1/5 + 2/5 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 101,
              q: 'صندوق يحوي $5$ بطاقات متماثلة كُتب عليها الأرقام الآتية: $2$ ، $2$ ، $3$ ، $4$ ، $4$. نسحب عشوائياً من الصندوق بطاقة واحدة ونقرأ رقمها. المطلوب:',
              parts: [
                {
                  q: 'إذا كان الحدث $A$ حدث سحب بطاقة تحمل رقماً أصغر تماماً من $4$ ، حيث $A′$ هو الحدث المعاكس للحدث $A$. احسب احتمال كلٍّ من الحدثين $A$ و $A′$',
                  steps: [
                    {
                      q: 'نكتب $P(A)$ :',
                      choices: ['$P(A) = P(2) + P(3)$', '$P(A) = P(2) + P(3) + P(4)$', '$P(A) = P(2) × P(3)$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '«أصغر تماماً من $4$» لا يشمل الرقم $4$',
                      explain: { kind: 'lines', lines: ['الأرقام الأصغر تماماً من $4$ : $2$ ، $3$', '$P(A) = P(2) + P(3)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$3/5$', '$2/25$', '$1$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: 'نجمع كسرين لهما المقام نفسه.',
                      explain: { kind: 'lines', lines: ['$P(A) = 2/5 + 1/5$', '$P(A) = 3/5$'] },
                    },
                    {
                      q: '$P(A′) = $',
                      choices: ['$1 − P(A)$', '$1 + P(A)$', '$P(A)$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: 'مجموع احتمالي حدثين متعاكسين يساوي $1$ (أو $A′$ هو سحب الرقم $4$)',
                      explain: { kind: 'lines', lines: ['$P(A) + P(A′) = 1$', '$P(A′) = 1 − P(A)$'] },
                    },
                    {
                      q: '$P(A′) = 1 − 3/5 = $',
                      choices: ['$2/5$', '$3/5$', '$8/5$'],
                      answer: 0,
                      mark: 6,
                      tag: 'result',
                      why: '$1 = 5/5$',
                      explain: { kind: 'lines', lines: ['$1 − 3/5 = 5/5 − 3/5$', '$P(A′) = 2/5$', 'تحقق: $P(4) = 2/5$'] },
                    },
                  ],
                },
                {
                  q: 'احسب وسيط العيّنة $2$ ، $2$ ، $3$ ، $4$ ، $4$',
                  steps: [
                    {
                      q: 'عدد المفردات $2n + 1 = 5$ ، إذن $n = 2$ والوسيط هو المفردة التي ترتيبها:',
                      choices: ['$3$', '$2$', '$2.5$'],
                      answer: 0,
                      mark: 14,
                      tag: 'method',
                      why: 'في العدد الفردي ترتيب الوسيط $n + 1$',
                      explain: { kind: 'lines', lines: ['$2n + 1 = 5$', '$n = 2$', 'ترتيب الوسيط $n + 1 = 3$'] },
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$M = 3$', '$M = 2$', '$M = 4$'],
                      answer: 0,
                      mark: 14,
                      tag: 'result',
                      why: 'العيّنة مرتّبة تصاعدياً، فنأخذ المفردة الثالثة.',
                      explain: { kind: 'lines', lines: ['العيّنة مرتّبة: $2, 2, 3, 4, 4$', 'المفردة الثالثة هي $3$', '$M = 3$'] },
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
          lessons: ['geo-4-1', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 64,
              figure: CONE,
              q: 'في الشكل المجاور المخروط $𝒞$ رأسه $A$ وارتفاعه $AB = 6$ وقاعدته الدائرة التي مركزها $B$ ونصف قطرها $BC = 3$. المطلوب:',
              parts: [
                {
                  q: 'احسب الطول $AC$ ، ثم $tan ACB$',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $B$ ، مبرهنة فيثاغورث:',
                      choices: ['$AC² = AB² + BC²$', '$AC² = AB² − BC²$', '$AC = AB + BC$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الارتفاع عمودي على القاعدة، و $AC$ هو الوتر.',
                      explain: { kind: 'figure', figure: CONE, steps: [{ text: 'الزاوية $B$ قائمة', hl: ['AB', 'BC'] }, { text: 'الوتر $AC$ يقابل القائمة', hl: ['AC'] }], result: '$AC² = AB² + BC²$' },
                    },
                    {
                      q: 'التعويض:',
                      choices: ['$AC² = 6² + 3²$', '$AC² = 6² − 3²$', '$AC² = 6 + 3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$AB = 6$ ، $BC = 3$', '$AC² = 6² + 3²$'] },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$AC² = 45$', '$AC² = 27$', '$AC² = 81$'],
                      answer: 0,
                      mark: 4,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$AC² = 36 + 9$', '$AC² = 45$'] },
                    },
                    {
                      q: '$AC =$',
                      choices: ['$3√5$', '$5√3$', '$9√5$'],
                      answer: 0,
                      mark: 14,
                      tag: 'result',
                      why: '$45 = 9 × 5$',
                      explain: { kind: 'sqrt', c: 45 },
                    },
                    {
                      q: 'في المثلث $ABC$ القائم في $B$ :',
                      choices: ['$tan ACB = AB/BC$', '$tan ACB = BC/AB$', '$tan ACB = AB/AC$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: 'الظل = المقابل ÷ المجاور، والمقابل للزاوية $C$ هو الارتفاع $AB$',
                      explain: { kind: 'figure', figure: CONE, steps: [{ text: 'الزاوية $ACB$', hl: ['∠C'] }, { text: 'المقابل لها: $AB$', hl: ['AB'] }, { text: 'المجاور لها: $BC$', hl: ['BC'] }], result: '$tan ACB = AB/BC$' },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$tan ACB = 2$', '$tan ACB = 1/2$', '$tan ACB = 2/√5$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$tan ACB = AB/BC$', '$tan ACB = 6/3$', '$tan ACB = 2$'] },
                    },
                  ],
                },
                {
                  q: 'احسب $S$ مساحة قاعدة المخروط $𝒞$ ، ثم احسب حجمه $V$',
                  steps: [
                    {
                      q: 'قانون مساحة الدائرة:',
                      choices: ['$S = πr²$', '$S = 2πr$', '$S = πd²$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: 'القاعدة قرص نصف قطره $BC$',
                      explain: { kind: 'figure', figure: CONE, steps: [{ text: 'القاعدة قرص نصف قطره $BC$', hl: ['BC'] }], result: '$S = πr²$' },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$S = 9π$', '$S = 6π$', '$S = 36π$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$S = π × 3²$', '$S = 9π$'] },
                    },
                    {
                      q: 'قانون حجم المخروط:',
                      choices: ['$V = 1/3 S h$', '$V = S h$', '$V = 1/2 S h$'],
                      answer: 0,
                      mark: 4,
                      tag: 'method',
                      why: 'حجم المخروط ثلث جداء مساحة قاعدته بارتفاعه.',
                      explain: { kind: 'lines', lines: ['$V = 1/3 S h$'] },
                    },
                    {
                      q: 'التعويض:',
                      choices: ['$V = 1/3 × 9π × 6$', '$V = 1/3 × 9π × 3$', '$V = 9π × 6$'],
                      answer: 0,
                      mark: 6,
                      tag: 'sub',
                      why: 'الارتفاع $AB = 6$ ، لا نصف القطر.',
                      explain: { kind: 'figure', figure: CONE, steps: [{ text: '$S = 9π$' }, { text: '$h = AB = 6$', hl: ['AB'] }], result: '$V = 1/3 × 9π × 6$' },
                    },
                    {
                      q: 'النتيجة:',
                      choices: ['$V = 18π$', '$V = 54π$', '$V = 9π$'],
                      answer: 0,
                      mark: 4,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$V = 1/3 × 54π$', '$V = 18π$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الخامس',
          marks: 70,
          lessons: ['geo-1-1', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 6,
              q: '$ABC$ مثلث فيه $Ĉ = 45°$ و $Â/B̂ = 1/2$ و $AB = 2$. المطلوب:',
              parts: [
                {
                  q: 'احسب $Â + B̂$ ثم احسب قياس الزاويتين $Â$ و $B̂$',
                  steps: [
                    {
                      q: '$Â + B̂ =$',
                      choices: ['$180° − 45° = 135°$', '$180° + 45° = 225°$', '$90° − 45° = 45°$'],
                      answer: 0,
                      mark: 14,
                      tag: 'result',
                      why: 'مجموع قياسات زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$Â + B̂ + Ĉ = 180°$', '$Â + B̂ = 180° − 45°$', '$Â + B̂ = 135°$'] },
                    },
                    {
                      q: 'نستخدم خواص التناسب (نضيف كل بسط إلى المقام الموافق له):',
                      choices: ['$Â/(B̂ + Â) = 1/(2 + 1)$', '$Â/B̂ = (1 + 2)/2$', '$(Â + B̂)/B̂ = (1 + 2)/1$'],
                      answer: 0,
                      mark: 8,
                      tag: 'method',
                      why: '$a/b = c/d$ ⇒ $a/(b + a) = c/(d + c)$',
                      explain: { kind: 'lines', lines: ['$Â/B̂ = 1/2$', '$Â/(B̂ + Â) = 1/(2 + 1)$'] },
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$Â/135° = 1/3$', '$Â/135° = 1/2$', '$Â/135° = 2/3$'],
                      answer: 0,
                      mark: 6,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$Â/(Â + B̂) = 1/3$', '$Â/135° = 1/3$'] },
                    },
                    {
                      q: 'ومنه:',
                      choices: ['$Â = 45°$', '$Â = 67.5°$', '$Â = 90°$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3 × Â = 135° × 1$', '$Â = 135°/3 = 45°$'] },
                    },
                    {
                      q: 'ومن ثَمّ:',
                      choices: ['$B̂ = 90°$', '$B̂ = 45°$', '$B̂ = 67.5°$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$B̂ = 135° − 45° = 90°$', 'تحقّق: $45/90 = 1/2$ ✓'] },
                    },
                  ],
                },
                {
                  q: 'ارسم المثلث $ABC$ واحسب الطول $AC$',
                  steps: [
                    {
                      q: 'لرسم المثلث، نلاحظ أنه:',
                      choices: ['قائم في $B$ ومتساوي الساقين: $BC = AB = 2$', 'متساوي الأضلاع طول ضلعه $2$', 'قائم في $C$ ومتساوي الساقين: $AC = BC = 2$'],
                      answer: 0,
                      mark: 14,
                      tag: 'method',
                      why: '$B̂ = 90°$ و $Â = Ĉ = 45°$ ، والزاويتان المتساويتان تقابلان ضلعين متساويين.',
                      explain: {
                        kind: 'figure',
                        figure: TRI5,
                        steps: [
                          { text: '$B̂ = 90°$ : نرسم $[AB]$ طوله $2$ وعموداً عليه في $B$', hl: ['∠B', 'AB'] },
                          { text: '$Â = Ĉ = 45°$ ⇒ $BC = AB = 2$', hl: ['BC'] },
                          { text: 'نصل $A$ بـ $C$', hl: ['AC'] },
                        ],
                        result: 'المثلث $ABC$ قائم في $B$ ومتساوي الساقين',
                      },
                    },
                    {
                      q: 'لحساب $AC$ (فيثاغورث):',
                      choices: ['$AC² = AB² + BC²$', '$AC² = AB² − BC²$', '$AC = AB + BC$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$AC$ وتر المثلث القائم في $B$',
                      explain: { kind: 'figure', figure: TRI5, steps: [{ text: 'الوتر $AC$ يقابل القائمة $B$', hl: ['AC', '∠B'] }], result: '$AC² = AB² + BC²$' },
                    },
                    {
                      q: 'التعويض:',
                      choices: ['$AC² = 2² + 2² = 8$', '$AC² = 2² − 2² = 0$', '$AC² = 2 + 2 = 4$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$AC² = 2² + 2²$', '$AC² = 4 + 4 = 8$'] },
                    },
                    {
                      q: '$AC =$',
                      choices: ['$2√2$', '$4$', '$√2$'],
                      answer: 0,
                      mark: 4,
                      tag: 'result',
                      why: '$√8 = √(4 × 2) = 2√2$ ، أو $cos 45° = BC/AC$',
                      explain: { kind: 'sqrt', c: 8 },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // ---------- ثالثاً: المسألتان ----------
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
              q: 'المستقيمان $(d₁)$ و $(d₂)$ معادلتاهما:\n$d₁: y = 2x + 2$\n$d₂: 3x − y + 3 = 0$\nالمطلوب:',
              parts: [
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'نستخدم طريقة التعويض: نعوّض $y$ من $d₁$ في $d₂$ :',
                      choices: ['$3x − 2x + 2 + 3 = 0$', '$3x − (2x + 2) + 3 = 0$', '$3x − y + 3 = 2x + 2$'],
                      answer: 1,
                      mark: 10,
                      tag: 'method',
                      why: 'نعوّض $y$ بين قوسين لأنه مسبوق بإشارة ناقص.',
                      explain: { kind: 'lines', lines: ['$y = 2x + 2$', '$3x − (2x + 2) + 3 = 0$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$−1$', '$−5$', '$1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3x − 2x − 2 + 3 = 0$', '$x + 1 = 0$', '$x = −1$'] },
                    },
                    {
                      q: '$y =$',
                      choices: ['$4$', '$0$', '$−8$'],
                      answer: 1,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = −1$ في $d₁$',
                      explain: { kind: 'lines', lines: ['$y = 2 × (−1) + 2$', '$y = 0$', 'الحل $(−1, 0)$ ، تحقق: $3 × (−1) − 0 + 3 = 0$'] },
                    },
                  ],
                },
                {
                  q: 'جد إحداثيتي النقطة $B$ نقطة تقاطع المستقيم $(d₁)$ مع محور التراتيب، وإحداثيتي النقطة $C$ نقطة تقاطع المستقيم $(d₂)$ مع محور التراتيب.',
                  steps: [
                    {
                      q: 'نعوّض $x = 0$ في $d₁$ :',
                      choices: ['$y = 2 × 0 + 2$', '$0 = 2x + 2$', '$y = 2 + 2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'كل نقطة من محور التراتيب فاصلتها $0$',
                      explain: { kind: 'lines', lines: ['محور التراتيب: $x = 0$', '$y = 2 × 0 + 2$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$B(0, 2)$', '$B(2, 0)$', '$B(−1, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$y = 2x + 2$', m: 2, c: 2 }], points: [{ x: 0, y: 2, label: 'B' }] }, result: '$B(0, 2)$' },
                    },
                    {
                      q: 'نعوّض $x = 0$ في $d₂$ :',
                      choices: ['$3 × 0 − y + 3 = 0$', '$3x − 0 + 3 = 0$', '$3 × 0 − y = 0$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نعوّض الفاصلة $x$ لا الترتيب $y$',
                      explain: { kind: 'lines', lines: ['$x = 0$', '$3 × 0 − y + 3 = 0$', '$−y + 3 = 0$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$C(0, 3)$', '$C(0, −3)$', '$C(−1, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'graph', steps: ['$−y + 3 = 0$ ⇒ $y = 3$'], graph: { lines: [{ eq: '$3x − y + 3 = 0$', m: 3, c: 3 }], points: [{ x: 0, y: 3, label: 'C' }] }, result: '$C(0, 3)$' },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              q: 'في معلم متجانس حدّد النقطتين $B$ و $C$ ، ثم حدّد النقطة $A$ نقطة تقاطع المستقيمين $(d₁)$ و $(d₂)$ ثم ارسمهما.',
              tasks: [
                {
                  do: 'point',
                  q: 'حدّد النقطة $B(0, 2)$',
                  x: 0,
                  y: 2,
                  label: 'B',
                  mark: 8,
                  why: 'فاصلتها $0$ فهي على محور التراتيب.',
                  explain: { kind: 'graph', graph: { lines: [], points: [{ x: 0, y: 2, label: 'B' }] }, steps: ['$x = 0$ : على محور التراتيب', 'نصعد $2$'], result: '$B(0, 2)$' },
                },
                {
                  do: 'point',
                  q: 'حدّد النقطة $C(0, 3)$',
                  x: 0,
                  y: 3,
                  label: 'C',
                  mark: 8,
                  why: 'فاصلتها $0$ فهي على محور التراتيب.',
                  explain: { kind: 'graph', graph: { lines: [], points: [{ x: 0, y: 3, label: 'C' }] }, steps: ['$x = 0$ : على محور التراتيب', 'نصعد $3$'], result: '$C(0, 3)$' },
                },
                {
                  do: 'point',
                  q: 'حدّد النقطة $A$ نقطة تقاطع $(d₁)$ و $(d₂)$',
                  x: -1,
                  y: 0,
                  label: 'A',
                  mark: 8,
                  why: 'هي حل الجملة من الطلب الأول: $(−1, 0)$',
                  explain: { kind: 'graph', graph: { lines: [], points: [{ x: -1, y: 0, label: 'A' }] }, steps: ['حل الجملة: $x = −1$ ، $y = 0$'], result: '$A(−1, 0)$' },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d₁): y = 2x + 2$',
                  line: { eq: '$(d₁)$', m: 2, c: 2 },
                  mark: 8,
                  why: '$(d₁)$ يمرّ بالنقطتين $B$ و $A$',
                  explain: { kind: 'graph', steps: ['$B(0, 2)$ من $(d₁)$', '$A(−1, 0)$ من $(d₁)$'], graph: { lines: [{ eq: '$(d₁): y = 2x + 2$', m: 2, c: 2 }], points: [{ x: 0, y: 2, label: 'B' }, { x: -1, y: 0, label: 'A' }] }, result: 'نصل $A$ بـ $B$' },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $(d₂): 3x − y + 3 = 0$',
                  line: { eq: '$(d₂)$', m: 3, c: 3 },
                  mark: 8,
                  why: '$(d₂)$ يمرّ بالنقطتين $C$ و $A$',
                  explain: {
                    kind: 'graph',
                    steps: ['$3x − y + 3 = 0$ ⇒ $y = 3x + 3$', '$C(0, 3)$ و $A(−1, 0)$ من $(d₂)$'],
                    graph: { lines: [{ eq: '$(d₁): y = 2x + 2$', m: 2, c: 2 }, { eq: '$(d₂): y = 3x + 3$', m: 3, c: 3 }], points: [{ x: 0, y: 3, label: 'C' }] },
                    meet: [-1, 0],
                    result: 'المستقيمان يتقاطعان في $A(−1, 0)$',
                  },
                },
              ],
            },
          ],
        },
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-2-1', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: P2,
              q: 'في الشكل المجاور: دائرتان متماستان داخلاً في النقطة $A$ هما $C₁$ مركزها $O$ ونصف قطرها $6$ و $C₂$ مركزها $O′$ وقطرها $AM = 4$ ، والمستقيم $(MN)$ مماس للدائرة $C₂$ في النقطة $M$ ، وقياس القوس $BC$ هو $60°$. المطلوب:',
              parts: [
                {
                  q: 'بيّن أنّ $ACB = 90°$ و $BAC = 30°$ ، واحسب الطولين $BC$ و $AC$',
                  steps: [
                    {
                      q: '$ACB = 90°$ لأن:',
                      choices: ['$ACB$ محيطية تقابل نصف دائرة ($[AB]$ قطر في $C₁$)', '$ACB$ مركزية تقابل نصف دائرة', '$(BC)$ مماس للدائرة $C₁$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$[AB]$ قطر في $C₁$ لأن $A$ و $O$ و $B$ على استقامة', hl: ['AB'] }, { text: '$C$ على الدائرة', hl: ['∠ACB'] }], result: '$ACB = 90°$' },
                    },
                    {
                      q: '$BAC = 30°$ لأن:',
                      choices: ['$BAC$ محيطية تقابل القوس $BC$ فقياسها نصف قياسه: $60° ÷ 2$', '$BAC$ مركزية تقابل القوس $BC$', '$BAC = 90° − 45°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'قياس الزاوية المحيطية نصف قياس القوس الذي تقابله.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: 'المركزية $BOC = 60°$ تقابل القوس $BC$', hl: ['∠BOC'] }, { text: 'المحيطية $BAC$ تقابل القوس نفسه', hl: ['∠BAC'] }], result: '$BAC = 60° ÷ 2 = 30°$' },
                    },
                    {
                      q: '$BC =$',
                      choices: ['$6$ لأنه يقابل الزاوية $30°$ في المثلث القائم $ABC$ فيساوي نصف الوتر $AB = 12$', '$12$ لأنه يساوي القطر', '$6√3$ لأنه يقابل الزاوية $60°$'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'الضلع المقابل للزاوية $30°$ في المثلث القائم يساوي نصف الوتر.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: 'الوتر $AB = 2 × 6 = 12$', hl: ['AB'] }, { text: '$BC$ يقابل الزاوية $BAC = 30°$', hl: ['BC', '∠BAC'] }], result: '$BC = 12 ÷ 2 = 6$' },
                    },
                    {
                      q: 'لحساب $AC$ (فيثاغورث في المثلث $ABC$ القائم في $C$):',
                      choices: ['$AC² = AB² − BC²$', '$AC² = AB² + BC²$', '$AC = AB − BC$'],
                      answer: 0,
                      mark: 3,
                      tag: 'method',
                      why: 'مربع الوتر = مجموع مربعي الضلعين القائمين.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$AB² = AC² + BC²$', hl: ['AB', 'AC', 'BC'] }], result: '$AC² = AB² − BC²$' },
                    },
                    {
                      q: 'التعويض:',
                      choices: ['$AC² = 144 − 36 = 108$', '$AC² = 144 + 36 = 180$', '$AC² = 12 − 6 = 6$'],
                      answer: 0,
                      mark: 3,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$AC² = 12² − 6²$', '$AC² = 144 − 36 = 108$'] },
                    },
                    {
                      q: '$AC =$',
                      choices: ['$6√3$', '$3√6$', '$6√2$'],
                      answer: 0,
                      mark: 3,
                      tag: 'result',
                      why: '$√108 = √(36 × 3) = 6√3$ ، أو $cos 30° = AC/AB$',
                      explain: { kind: 'sqrt', c: 108 },
                    },
                  ],
                },
                {
                  q: 'بيّن أنّ مبرهنة النسب الثلاث تشمل المثلثين $ABC$ و $AME$ ، ثم اكتب النسب الثلاث المتساوية، واحسب الطول $ME$',
                  steps: [
                    {
                      q: '$AEM = 90°$ لأن:',
                      choices: ['$AEM$ محيطية في $C₂$ تقابل نصف دائرة ($[AM]$ قطر)', '$AEM$ مركزية في $C₂$', '$(ME)$ مماس للدائرة $C₂$'],
                      answer: 0,
                      mark: 9,
                      tag: 'method',
                      why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$[AM]$ قطر في $C₂$', hl: ['AM'] }, { text: '$E$ على $C₂$', hl: ['∠AEM'] }], result: '$AEM = 90°$' },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$(ME) ∥ (BC)$ لأنهما عموديان على $(AC)$', '$(ME) ⊥ (BC)$', '$ME = BC$'],
                      answer: 0,
                      mark: 9,
                      tag: 'method',
                      why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$(ME) ⊥ (AC)$', hl: ['∠AEM', 'ME'] }, { text: '$(BC) ⊥ (AC)$', hl: ['∠ACB', 'BC'] }], result: '$(ME) ∥ (BC)$ : مبرهنة النسب الثلاث تشمل $ABC$ و $AME$' },
                    },
                    {
                      q: 'النسب الثلاث المتساوية:',
                      choices: ['$AM/AB = AE/AC = ME/BC$', '$AM/AC = AE/AB = ME/BC$', '$AM/MB = AE/EC = ME/BC$'],
                      answer: 0,
                      mark: 9,
                      tag: 'method',
                      why: 'المقام هو الضلع كاملاً من المثلث الكبير.',
                      explain: {
                        kind: 'figure',
                        figure: P2X,
                        steps: [
                          { text: '$AM/AB$ على $(AB)$', hl: ['AM', 'AB'] },
                          { text: '$AE/AC$ على $(AC)$', hl: ['AE', 'AC'] },
                          { text: '$ME/BC$ : المتوازيان', hl: ['ME', 'BC'] },
                        ],
                        result: '$AM/AB = AE/AC = ME/BC$',
                      },
                    },
                    {
                      q: 'نعوّض في $AM/AB = ME/BC$ :',
                      choices: ['$4/12 = ME/6$', '$4/8 = ME/6$', '$4/12 = 6/ME$'],
                      answer: 0,
                      mark: 4,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$AM = 4$ ، $AB = 12$ ، $BC = 6$', '$4/12 = ME/6$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$ME = 2$', '$ME = 3$', '$ME = 18$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$ME = 6 × 4 ÷ 12$', '$ME = 2$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أنّ $CNMB$ رباعي دائري، عيّن مركز الدائرة المارّة برؤوسه.',
                  steps: [
                    {
                      q: '$O′MN = 90°$ لأن:',
                      choices: ['المماس $(MN)$ عمودي على نصف القطر $[O′M]$ في نقطة التماس', '$MN$ قطر في $C₂$', '$NMB$ محيطية تقابل نصف دائرة'],
                      answer: 0,
                      mark: 9,
                      tag: 'method',
                      why: 'مماس الدائرة في نقطة عمودي على نصف القطر المار بها.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$(MN)$ مماس لـ $C₂$ في $M$', hl: ['NM'] }, { text: '$[O′M]$ نصف قطر في $C₂$', hl: ['AM'] }], result: '$O′MN = NMB = 90°$' },
                    },
                    {
                      q: 'الرباعي $CNMB$ دائري لأن:',
                      choices: ['الزاويتين المتقابلتين $NCB$ و $NMB$ متكاملتان ($90° + 90° = 180°$)', 'أضلاعه الأربعة متساوية', 'قطريه متساويان'],
                      answer: 0,
                      mark: 9,
                      tag: 'method',
                      why: 'الرباعي الذي فيه زاويتان متقابلتان متكاملتان رباعي دائري.',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$NCB = ACB = 90°$', hl: ['∠ACB'] }, { text: '$NMB = 90°$', hl: ['∠BMN'] }], result: '$90° + 90° = 180°$ ⇒ $CNMB$ دائري' },
                    },
                    {
                      q: 'مركز الدائرة المارّة برؤوسه:',
                      choices: ['منتصف $[NB]$', 'منتصف $[CM]$', 'النقطة $O$'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'المثلثان $NCB$ و $NMB$ قائمان ووترهما المشترك $[NB]$ ، فهو قطر في الدائرة.',
                      explain: { kind: 'figure', figure: P2K, steps: [{ text: '$NCB$ قائم في $C$ ووتره $[NB]$', hl: ['∠ACB', 'NB'] }, { text: '$NMB$ قائم في $M$ ووتره $[NB]$', hl: ['∠BMN', 'NB'] }], result: 'المركز $K$ منتصف $[NB]$' },
                    },
                  ],
                },
                {
                  q: 'احسب قياس الزاوية $NME$',
                  steps: [
                    {
                      q: '$NME =$',
                      choices: ['$30°$ لأنها مماسية تقابل القوس $ME$ نفسه الذي تقابله المحيطية $MAE = 30°$', '$60°$ لأنها تساوي $AME$', '$90°$ لأن $(MN)$ مماس'],
                      answer: 0,
                      mark: 9,
                      tag: 'result',
                      why: 'الزاوية المماسية تساوي الزاوية المحيطية التي تقابل القوس نفسه (أو $NME = 90° − AME = 90° − 60°$).',
                      explain: { kind: 'figure', figure: P2X, steps: [{ text: '$NME$ مماسية: ضلعها $(MN)$ مماس والآخر الوتر $[ME]$', hl: ['∠NME'] }, { text: 'المحيطية $MAE = BAC = 30°$ تقابل القوس $ME$ نفسه', hl: ['∠BAC'] }], result: '$NME = 30°$' },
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
