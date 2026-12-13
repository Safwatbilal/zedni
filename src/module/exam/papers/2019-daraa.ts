import type { Paper } from '../paper'
import type { Figure, GLine } from '@/module/lesson/types'

// دورة 2019 — محافظة درعا (أسئلة دورات 18–21 «مكتبتي»، PDF ص 81–84).
// لا يوجد سلّم رسمي بدرجات الخطوات: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية.

/** السؤال الثاني: متوازي مستطيلات قاعدته ABCD مربع AB = 2 ، والارتفاع AE = 1 (الوجه الأمامي BCGF) */
const BOX: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 4, y: 0, at: 'se' },
    { id: 'G', x: 4, y: 2, at: 'e' },
    { id: 'F', x: 0, y: 2, at: 'w' },
    { id: 'A', x: 1.6, y: 1.2, at: 'n' },
    { id: 'D', x: 5.6, y: 1.2, at: 'e' },
    { id: 'E', x: 1.6, y: 3.2, at: 'nw' },
    { id: 'H', x: 5.6, y: 3.2, at: 'ne' },
  ],
  segments: [
    { from: 'B', to: 'C' },
    { from: 'C', to: 'G' },
    { from: 'G', to: 'F' },
    { from: 'F', to: 'B' },
    { from: 'F', to: 'E' },
    { from: 'E', to: 'H' },
    { from: 'H', to: 'G' },
    { from: 'H', to: 'D' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'B', dashed: true },
    { from: 'A', to: 'D', dashed: true },
    { from: 'A', to: 'E', dashed: true },
    { from: 'A', to: 'C', dashed: true, color: '#b8361d' },
    { from: 'E', to: 'G', dashed: true, color: '#b8361d' },
  ],
}

/** التمرين الثاني: دائرة مركزها O ونصف قطرها 4 ، [AB] قطر ، القوس AM = 60° ، (MN) مماس في M */
const TAN: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'B', x: -4, y: 0, at: 'w' },
    { id: 'A', x: 4, y: 0, at: 'se' },
    { id: 'N', x: 8, y: 0, at: 'e' },
    { id: 'M', x: 2, y: 3.46, at: 'n' },
  ],
  segments: [
    { from: 'B', to: 'O' },
    { from: 'O', to: 'A', label: '4' },
    { from: 'A', to: 'N' },
    { from: 'O', to: 'M' },
    { from: 'M', to: 'A' },
    { from: 'M', to: 'N' },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [
    { at: 'O', from: 'A', to: 'M' },
    { at: 'M', from: 'O', to: 'N', right: true },
    { at: 'N', from: 'M', to: 'O' },
  ],
}

/** التمرين الخامس: C′ (مركزها Q = O′) قطرها [AB] ، C (مركزها O) قطرها [O′A] ، ∠DAO = 40° */
const TWO: Figure = {
  points: [
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'Q', label: 'O′', x: 0, y: 0, at: 's' },
    { id: 'O', x: -2, y: 0, at: 's' },
    { id: 'D', x: -1.65, y: 1.97, at: 'n' },
    { id: 'E', x: 0.69, y: 3.94, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'O' },
    { from: 'O', to: 'Q' },
    { from: 'Q', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'O', to: 'D' },
    { from: 'Q', to: 'E' },
  ],
  circles: [
    { center: 'Q', r: 4 },
    { center: 'O', r: 2 },
  ],
  angles: [
    { at: 'A', from: 'O', to: 'D', label: '40°' },
    { at: 'O', from: 'Q', to: 'D' },
    { at: 'Q', from: 'B', to: 'E' },
  ],
  texts: [
    { x: -2.6, y: -1.4, text: 'C' },
    { x: -2.6, y: -3.6, text: 'C′' },
  ],
}

/** المسألة الثانية: ABC قائم في B و ∠CAB = 30° ، ABD متساوي الأضلاع ، O تقاطع (AC) و (BD) (مرسوم بـ x = 4) */
const P2: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 6.93, y: 0, at: 'se' },
    { id: 'C', x: 6.93, y: 4, at: 'ne' },
    { id: 'D', x: 3.46, y: 6, at: 'n' },
    { id: 'O', x: 5.2, y: 3, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'O' },
    { from: 'O', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'O' },
    { from: 'O', to: 'B' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: '30°' },
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'D', from: 'A', to: 'B' },
    { at: 'C', from: 'B', to: 'A' },
    { at: 'O', from: 'A', to: 'B' },
  ],
}

const dLine: GLine = { eq: '$d: y = 2x + 2$', m: 2, c: 2 }
const deltaLine: GLine = { eq: '$Δ: y = x$', m: 1, c: 0 }

const BOX_Q = 'في الشكل المرسوم جانباً: $ABCDEFGH$ متوازي مستطيلات قاعدته $ABCD$ مربع، طول ضلعه $AB = 2$ وارتفاعه $AE = 1$.\n'

export const paper_2019_daraa: Paper = {
  id: '2019-daraa',
  year: 2019,
  label: 'دورة 2019 — درعا',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات داخل كل سؤال تقديرية على نمط السلّم (لا يوجد سلّم رسمي منشور لهذه الدورة)',
  parts: [
    {
      title: 'أولاً — السؤال الأول (60 درجة): في كلٍّ مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-5-1', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 80,
              exam: { year: 2019, q: 'س1 – درعا' },
              q: '$f$ تابع معرّف بالعلاقة $f(x) = x² + 7$ فإن $f(√3)$ يساوي:',
              options: ['$2√5$', '$√10$', '$10$'],
              answer: 2,
              why: 'نعوّض $x = √3$ ، و $(√3)² = 3$',
              explain: { kind: 'lines', lines: ['$f(√3) = (√3)² + 7$', '$(√3)² = 3$', '$f(√3) = 3 + 7 = 10$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['geo-1-2'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 8,
              exam: { year: 2019, q: 'س1 – درعا' },
              q: '$ABC$ مثلث قائم في $A$ و $sin B = 2/3$ فإن $cos C$ :',
              options: ['$4/9$', '$√5/3$', '$2/3$'],
              answer: 2,
              why: 'في المثلث القائم في $A$ : $sin B = AC/BC$ و $cos C = AC/BC$ ، فهما متساويان. ($√5/3$ هي $cos B$ لا $cos C$)',
              explain: {
                kind: 'lines',
                lines: ['$sin B = $ المقابل للزاوية $B$ ÷ الوتر $= AC/BC$', '$cos C = $ المجاور للزاوية $C$ ÷ الوتر $= AC/BC$', '$cos C = sin B = 2/3$'],
              },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['geo-3-3'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 52,
              exam: { year: 2019, q: 'س1 – درعا' },
              q: 'إذا كان $AB$ ضلعاً في مضلع منتظم مركزه $O$ وعدد أضلاعه $n = 12$ فإن قياس الزاوية $∠AOB$ يساوي:',
              options: ['$60°$', '$45°$', '$30°$'],
              answer: 2,
              why: '$∠AOB = 360°/n$',
              explain: { kind: 'lines', lines: ['$∠AOB = 360°/n$', '$n = 12$', '$∠AOB = 360/12 = 30°$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-1-3'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 15,
              exam: { year: 2019, q: 'س1 – درعا' },
              q: 'الكسر المختزل للكسر $105/315$ هو:',
              options: ['$15/45$', '$21/72$', '$1/3$'],
              answer: 2,
              why: '$GCD(105, 315) = 105$ ، و $15/45$ يساوي الكسر لكنه غير مختزل.',
              explain: { kind: 'reduce', n: 105, d: 315 },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني (40 درجة): ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ مما يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-3', 'geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 70,
              exam: { year: 2019, q: 'س2 – درعا' },
              figure: BOX,
              q: BOX_Q + 'الحرف $HE$ يوازي الوجه $(BCGF)$.',
              answer: true,
              why: '$(HE) ∥ (BC)$ و $(BC)$ مستقيم من الوجه $(BCGF)$',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: '$EH$ و $BC$ حرفان متوازيان (كلاهما يوازي $AD$).', hl: ['EH', 'BC'] },
                  { text: '$[BC]$ حرف من الوجه $(BCGF)$', hl: ['BC', 'CG', 'GF', 'FB'] },
                  { text: 'مستقيم يوازي مستقيماً من مستوٍ يوازي هذا المستوي.' },
                ],
                result: 'صح',
              },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 2',
          marks: 10,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 70,
              exam: { year: 2019, q: 'س2 – درعا' },
              figure: BOX,
              q: BOX_Q + 'طول $AC$ يساوي $2√2$.',
              answer: true,
              why: '$[AC]$ قطر في المربع $ABCD$ الذي ضلعه $2$',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: 'المثلث $ABC$ قائم في $B$ ، و $AB = BC = 2$', hl: ['AB', 'BC'] },
                  { text: '$AC² = 2² + 2² = 8$', hl: ['AC'] },
                  { text: '$AC = √8 = 2√2$', hl: ['AC'] },
                ],
                result: 'صح',
              },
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
              page: 71,
              exam: { year: 2019, q: 'س2 – درعا' },
              figure: BOX,
              q: BOX_Q + 'الشكل $EACG$ مربع.',
              answer: false,
              why: '$EACG$ مستطيل بعداه $AC = 2√2$ و $AE = 1$ ، وهما غير متساويين.',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: '$(AE)$ يعامد القاعدة، فالزوايا في $EACG$ قائمة: مستطيل.', hl: ['AE', 'CG'] },
                  { text: 'بعداه: $AC = 2√2$ و $AE = 1$', hl: ['AC', 'AE'] },
                  { text: '$2√2 ≠ 1$ فليس مربعاً.' },
                ],
                result: 'غلط: $EACG$ مستطيل',
              },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 4',
          marks: 10,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 70,
              exam: { year: 2019, q: 'س2 – درعا' },
              figure: BOX,
              q: BOX_Q + '$EH$ يوازي $BC$.',
              answer: true,
              why: '$EH ∥ AD$ و $AD ∥ BC$',
              explain: {
                kind: 'figure',
                figure: BOX,
                steps: [
                  { text: '$ADHE$ مستطيل: $EH ∥ AD$', hl: ['EH', 'AD'] },
                  { text: '$ABCD$ مربع: $AD ∥ BC$', hl: ['AD', 'BC'] },
                ],
                result: 'صح: $EH ∥ BC$',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'ثانياً — حلّ التمارين الخمسة الآتية (لكل تمرين 60 درجة)',
      questions: [
        {
          title: 'التمرين الأول',
          marks: 60,
          lessons: ['alg-1-4', 'alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 35,
              exam: { year: 2019, q: 'التمرين الأول – درعا' },
              q: '1) انشر واختزل العبارة الآتية: $E = √5(√5 − 2) + 2(√5 + 3)$\n2) لتكن العبارة: $A = 49 − 64x²$ ، المطلوب:\na) حلّل $A$ إلى جداء عاملين من الدرجة الأولى.\nb) حلّ المعادلة $A = 0$',
              parts: [
                {
                  q: 'انشر واختزل $E = √5(√5 − 2) + 2(√5 + 3)$',
                  steps: [
                    {
                      q: 'بالنشر: $E =$',
                      choices: ['$5 − 2√5 + 2√5 + 6$', '$√5 − 2√5 + 2√5 + 6$', '$5 − 2 + 2√5 + 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نضرب كل حد داخل القوس بالعامل الذي خارجه، و $√5 × √5 = 5$',
                      explain: { kind: 'lines', lines: ['$√5 × √5 = 5$ ، $√5 × (−2) = −2√5$', '$2 × √5 = 2√5$ ، $2 × 3 = 6$', '$E = 5 − 2√5 + 2√5 + 6$'] },
                    },
                    {
                      q: '$E =$',
                      choices: ['$11$', '$11 + 4√5$', '$11 − 4√5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$−2√5 + 2√5 = 0$',
                      explain: { kind: 'lines', lines: ['$−2√5 + 2√5 = 0$', '$E = 5 + 6$', '$E = 11$'] },
                    },
                  ],
                },
                {
                  q: 'a) حلّل $A = 49 − 64x²$ إلى جداء عاملين من الدرجة الأولى.',
                  steps: [
                    {
                      q: 'نكتب $A$ بالشكل:',
                      choices: ['$7² − (8x)²$', '$7² − 8x²$', '$(49 − 8x)²$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$49 = 7²$ و $64x² = (8x)²$',
                      explain: { kind: 'lines', lines: ['$49 = 7²$', '$64x² = 8² × x² = (8x)²$', '$A = 7² − (8x)²$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$(7 − 8x)(7 + 8x)$', '$(7 − 8x)²$', '$(49 − 8x)(49 + 8x)$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'فرق مربعين: $a² − b² = (a − b)(a + b)$',
                      explain: { kind: 'identity', id: 'product', a: '$7$', b: '$8x$', terms: ['$49$', '$64x²$'] },
                    },
                  ],
                },
                {
                  q: 'b) حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: '$(7 − 8x)(7 + 8x) = 0$ تعني:',
                      choices: ['$7 − 8x = 0$ أو $7 + 8x = 0$', '$7 − 8x = 7 + 8x$', '$49 = 64x$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'خاصة الجداء الصفري: الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$(7 − 8x)(7 + 8x) = 0$', '$7 − 8x = 0$ أو $7 + 8x = 0$'] },
                    },
                    {
                      q: 'الحلول:',
                      choices: ['$x = 7/8$ أو $x = −7/8$', '$x = 8/7$ أو $x = −8/7$', '$x = 7/8$ فقط'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$7 − 8x = 0$ ⇒ $8x = 7$ ⇒ $x = 7/8$', '$7 + 8x = 0$ ⇒ $8x = −7$ ⇒ $x = −7/8$'] },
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
          lessons: ['geo-3-1', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              exam: { year: 2019, q: 'التمرين الثاني – درعا' },
              figure: TAN,
              q: 'في الشكل المجاور: $MN$ مماس للدائرة $C$ التي مركزها $O$ ونصف قطرها $OA = 4$ ، وقياس القوس $AM$ يحقق: القوس $AM = 1/3$ القوس $AB$ ، المطلوب:\n1) أثبت أن القوس $AM = 60°$ ، ثم احسب قياسات زوايا المثلث $OMN$\n2) أثبت أن $A$ منتصف $ON$ ، واحسب $MN$',
              parts: [
                {
                  q: 'أثبت أن القوس $AM = 60°$ ، ثم احسب قياسات زوايا المثلث $OMN$',
                  steps: [
                    {
                      q: '$[AB]$ قطر، فالقوس $AB = 180°$ ، إذن القوس $AM =$',
                      choices: ['$1/3 × 180° = 60°$', '$1/3 × 360° = 120°$', '$1/2 × 180° = 90°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القوس الذي يحدده القطر نصف دائرة: $180°$',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$[AB]$ قطر: القوس $AB = 180°$' }, { text: 'القوس $AM = 1/3 × 180°$', hl: ['MA'] }], result: 'القوس $AM = 60°$' },
                    },
                    {
                      q: '$∠MON =$',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الزاوية المركزية تقاس بالقوس المقابل لها.',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$∠MOA$ مركزية تقابل القوس $AM$', hl: ['∠AOM'] }], result: '$∠MON = ∠MOA = 60°$', hl: ['∠AOM'] },
                    },
                    {
                      q: '$∠OMN =$',
                      choices: ['$90°$', '$60°$', '$30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المماس يعامد نصف القطر في نقطة التماس.',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$(MN)$ مماس للدائرة في $M$', hl: ['MN'] }, { text: 'المماس يعامد نصف القطر $[OM]$', hl: ['OM', '∠OMN'] }], result: '$∠OMN = 90°$' },
                    },
                    {
                      q: '$∠ONM =$',
                      choices: ['$30°$', '$60°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$',
                      explain: { kind: 'lines', lines: ['$∠ONM = 180° − (90° + 60°)$', '$∠ONM = 30°$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $A$ منتصف $ON$ ، واحسب $MN$',
                  steps: [
                    {
                      q: 'في المثلث $OMN$ القائم في $M$ : $OM$ يقابل الزاوية $30°$ ، إذن:',
                      choices: ['$ON = 2 × OM = 8$', '$ON = OM/2 = 2$', '$ON = OM = 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الضلع المقابل للزاوية $30°$ في مثلث قائم يساوي نصف الوتر.',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$[OM]$ يقابل $∠N = 30°$', hl: ['OM', '∠MNO'] }, { text: '$OM = 1/2 ON$ ، و $OM = 4$' }], result: '$ON = 8$' },
                    },
                    {
                      q: '$AN = ON − OA = 8 − 4 = 4 = OA$ ، إذن:',
                      choices: ['$A$ منتصف $[ON]$', '$A$ منتصف $[OM]$', '$N$ منتصف $[OA]$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$OA = 4$ و $AN = 4$', hl: ['OA', 'AN'] }], result: '$A$ منتصف $[ON]$' },
                    },
                    {
                      q: 'لحساب $MN$ نكتب:',
                      choices: ['$cos 30° = MN/ON$', '$sin 30° = MN/ON$', '$tan 30° = MN/OM$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$[MN]$ مجاور للزاوية $N$ و $[ON]$ هو الوتر.',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: 'المجاور للزاوية $N$ : $[MN]$', hl: ['MN'] }, { text: 'الوتر: $[ON]$', hl: ['OA', 'AN'] }], result: '$cos 30° = MN/ON$' },
                    },
                    {
                      q: '$MN =$',
                      choices: ['$4√3$', '$4$', '$8√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$MN = ON × cos 30°$', '$MN = 8 × √3/2$', '$MN = 4√3$'] },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 54,
              exam: { year: 2019, q: 'التمرين الثالث – درعا' },
              q: 'لتكن المتراجحة $3x − 1 ≥ 2x + 3$ ، والمطلوب:\n1) تحقّق أيّ العددين $0$ ، $5$ حلاً لها وأيّهما ليس حلاً.\n2) حلّ المتراجحة ثم مثّل حلولها على مستقيم الأعداد.',
              parts: [
                {
                  q: 'تحقّق أيّ العددين $0$ ، $5$ حلاً لها وأيّهما ليس حلاً.',
                  steps: [
                    {
                      q: 'من أجل $x = 0$ :',
                      choices: ['$−1 ≥ 3$ غير محققة، فالعدد $0$ ليس حلاً', '$−1 ≥ 3$ محققة، فالعدد $0$ حل', '$1 ≥ 3$ غير محققة، فالعدد $0$ ليس حلاً'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نعوّض في الطرفين ونقارن.',
                      explain: { kind: 'lines', lines: ['الطرف الأيسر: $3 × 0 − 1 = −1$', 'الطرف الأيمن: $2 × 0 + 3 = 3$', '$−1 ≥ 3$ خطأ ← $0$ ليس حلاً'] },
                    },
                    {
                      q: 'من أجل $x = 5$ :',
                      choices: ['$14 ≥ 13$ محققة، فالعدد $5$ حل', '$14 ≥ 13$ غير محققة، فالعدد $5$ ليس حلاً', '$16 ≥ 13$ محققة، فالعدد $5$ حل'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['الطرف الأيسر: $3 × 5 − 1 = 14$', 'الطرف الأيمن: $2 × 5 + 3 = 13$', '$14 ≥ 13$ صحيح ← $5$ حل'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المتراجحة ثم مثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'ننقل الحدود:',
                      choices: ['$3x − 2x ≥ 3 + 1$', '$3x + 2x ≥ 3 − 1$', '$3x − 2x ≤ 3 + 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'ننقل الحد بإشارة معاكسة، ولا يتغير اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$3x − 1 ≥ 2x + 3$', '$3x − 2x ≥ 3 + 1$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x ≥ 4$', '$x ≤ 4$', '$x ≥ 2/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$3x − 2x ≥ 3 + 1$', '$x ≥ 4$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 54,
              exam: { year: 2019, q: 'التمرين الثالث – درعا' },
              q: 'مثّل حلول المتراجحة $x ≥ 4$ على مستقيم الأعداد.',
              at: 4,
              op: '≥',
              marks: [4, 3, 3],
              lines: ['$3x − 1 ≥ 2x + 3$', '$3x − 2x ≥ 3 + 1$', '$x ≥ 4$'],
              why: 'المتراجحة واسعة $≥$ فالعدد $4$ من الحلول.',
            },
          ],
        },
        {
          title: 'التمرين الرابع',
          marks: 60,
          lessons: ['alg-6-3', 'alg-6-2'],
          items: [
            {
              kind: 'tree',
              page: 106,
              exam: { year: 2019, q: 'التمرين الرابع – درعا' },
              q: 'التمثيل الشجري المجاور يمثّل تجربة إلقاء قطعة نقود مرتين متتاليتين حيث $H$ ترمز لظهور شعار و $T$ ترمز لظهور كتابة.\n1) ارسم التمثيل الشجري على ورقة إجابتك وزوّد فروعها بالاحتمالات المناسبة.',
              tree: [
                { label: '$H$', p: '$1/2$', children: [{ label: '$H$', p: '$1/2$' }, { label: '$T$', p: '$1/2$' }] },
                { label: '$T$', p: '$1/2$', children: [{ label: '$H$', p: '$1/2$' }, { label: '$T$', p: '$1/2$' }] },
              ],
              tiles: ['$1/2$', '$1/4$', '$1$'],
              mark: 20,
              why: 'في كل إلقاء للوجهين $H$ و $T$ الحظ نفسه.',
              explain: { kind: 'lines', lines: ['الإلقاء الأول: $H$ ← $1/2$ ، $T$ ← $1/2$', 'الإلقاء الثاني بعد كل فرع: $H$ ← $1/2$ ، $T$ ← $1/2$'] },
            },
            {
              kind: 'exercise',
              page: 106,
              exam: { year: 2019, q: 'التمرين الرابع – درعا' },
              q: 'في تجربة إلقاء قطعة النقود مرتين متتاليتين السابقة:\n2) إذا كان $A$ حدث ظهور شعارين متتاليين، احسب $P(A)$ و $P(A′)$',
              parts: [
                {
                  q: 'إذا كان $A$ حدث ظهور شعارين متتاليين، احسب $P(A)$ و $P(A′)$',
                  steps: [
                    {
                      q: 'نحسب $P(A)$ :',
                      choices: ['$P(A) = P(H) × P(H)$', '$P(A) = P(H) + P(H)$', '$P(A) = 1 − P(H)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'احتمال نهاية المسار جداء ضرب احتمالاته.',
                      explain: { kind: 'lines', lines: ['$A$ هو المسار $H$ ثم $H$', '$P(A) = P(H) × P(H)$'] },
                    },
                    {
                      q: '$P(A) = $',
                      choices: ['$1/4$', '$1$', '$1/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$P(A) = 1/2 × 1/2$', '$P(A) = 1/4$'] },
                    },
                    {
                      q: 'نحسب $P(A′)$ :',
                      choices: ['$P(A′) = 1 − P(A)$', '$P(A′) = P(A)$', '$P(A′) = 1 + P(A)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$P(A) + P(A′) = 1$',
                      explain: { kind: 'lines', lines: ['$P(A) + P(A′) = 1$', '$P(A′) = 1 − P(A)$'] },
                    },
                    {
                      q: '$P(A′) = $',
                      choices: ['$3/4$', '$1/4$', '$1/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$P(A′) = 1 − 1/4$', '$P(A′) = 3/4$'] },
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
          lessons: ['geo-3-1', 'geo-2-1', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              exam: { year: 2019, q: 'التمرين الخامس – درعا' },
              figure: TWO,
              q: 'في الشكل المجاور: $C′$ دائرة $[AB]$ قطر فيها ومركزها $O′$ ، و $C$ دائرة قطرها $[O′A]$ ومركزها $O$ ، وقياس الزاوية $∠DAO = 40°$ ، والمطلوب:\n1) احسب قياسات كلٍّ من $∠DOO′$ والقوس $EB$\n2) أثبت أن $(O′E) ∥ (OD)$ ، ثم اكتب النسب الثلاث للمثلثين $AO′E$ ، $AOD$ ، واستنتج معامل التصغير.',
              parts: [
                {
                  q: 'احسب قياسات كلٍّ من $∠DOO′$ والقوس $EB$',
                  steps: [
                    {
                      q: 'في الدائرة $C$ : $∠DAO′$ محيطية و $∠DOO′$ مركزية مشتركة معها بالقوس $DO′$ ، إذن $∠DOO′ =$',
                      choices: ['$80°$', '$40°$', '$20°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'المركزية ضعف المحيطية المشتركة معها بالقوس.',
                      explain: {
                        kind: 'figure',
                        figure: TWO,
                        steps: [{ text: '$∠DAO′ = 40°$ محيطية في $C$', hl: ['∠OAD'] }, { text: '$∠DOO′$ مركزية تقابل القوس نفسه $DO′$', hl: ['∠QOD'] }, { text: '$∠DOO′ = 2 × 40°$' }],
                        result: '$∠DOO′ = 80°$',
                        hl: ['∠QOD'],
                      },
                    },
                    {
                      q: 'في الدائرة $C′$ : $∠EAB$ محيطية تقابل القوس $EB$ ، إذن القوس $EB =$',
                      choices: ['$80°$', '$40°$', '$140°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                      explain: {
                        kind: 'figure',
                        figure: TWO,
                        steps: [{ text: '$∠EAB = 40°$ محيطية في $C′$ تقابل القوس $EB$', hl: ['∠OAD'] }, { text: 'القوس $EB = 2 × 40°$', hl: ['∠BQE'] }],
                        result: 'القوس $EB = 80°$',
                      },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $(O′E) ∥ (OD)$ ، ثم اكتب النسب الثلاث للمثلثين $AO′E$ ، $AOD$ ، واستنتج معامل التصغير.',
                  steps: [
                    {
                      q: '$∠EO′B = 80°$ (مركزية تقابل القوس $EB$) و $∠DOO′ = 80°$ ، إذن:',
                      choices: ['$(O′E) ∥ (OD)$ لأن الزاويتين متناظرتان ومتساويتان', '$(O′E) ⊥ (OD)$', '$(O′E) ∥ (OD)$ لأن $OD = O′E$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'زاويتان متناظرتان متساويتان ← المستقيمان متوازيان.',
                      explain: {
                        kind: 'figure',
                        figure: TWO,
                        steps: [{ text: '$∠DOO′ = 80°$', hl: ['∠QOD'] }, { text: '$∠EO′B = 80°$ متناظرة معها بالنسبة إلى القاطع $(AB)$', hl: ['∠BQE'] }],
                        result: '$(O′E) ∥ (OD)$',
                        hl: ['OD', 'QE'],
                      },
                    },
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$AO/AO′ = AD/AE = OD/O′E$', '$AO/OO′ = AD/DE = OD/O′E$', '$AO′/AO = AD/AE = OD/O′E$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(OD) ∥ (O′E)$ ، فنطبّق مبرهنة النسب الثلاث على المثلث $AO′E$',
                      explain: {
                        kind: 'figure',
                        figure: TWO,
                        steps: [{ text: '$AO/AO′$', hl: ['AO', 'OQ'] }, { text: '$AD/AE$', hl: ['AD', 'DE'] }, { text: '$OD/O′E$', hl: ['OD', 'QE'] }],
                        result: '$AO/AO′ = AD/AE = OD/O′E$',
                      },
                    },
                    {
                      q: 'معامل التصغير $k =$',
                      choices: ['$1/2$', '$2$', '$1/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$AO$ نصف قطر $C$ و $AO′$ نصف قطر $C′$ ، و $AO′ = 2 × AO$',
                      explain: { kind: 'lines', lines: ['$AO′$ قطر الدائرة $C$ و $AO$ نصف قطرها', '$AO/AO′ = 1/2$', '$k = 1/2$'] },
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
          lessons: ['alg-4-2', 'alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 68,
              exam: { year: 2019, q: 'المسألة الأولى – درعا' },
              q: 'ليكن $(d)$ ، $(Δ)$ مستقيمان معادلتاهما:\n$d: y = 2x + 2$\n$Δ: y = x$\nوالمطلوب:\n1) تحقّق أيّ النقطتين $(2, 2)$ و $(−1, 0)$ تنتمي إلى المستقيم $d$ وأيّهما لا تنتمي له.\n2) حلّ جملة المعادلتين جبرياً.\n3) إذا كانت $A$ نقطة تقاطع المستقيم $(d)$ مع محور الفواصل و $B$ نقطة تقاطع المستقيم $(d)$ مع محور التراتيب، جد إحداثيات $A$ و $B$\n4) في معلم متجانس ارسم $(d)$ ، $(Δ)$ واحسب مساحة المثلث $OAB$',
              parts: [
                {
                  q: 'تحقّق أيّ النقطتين $(2, 2)$ و $(−1, 0)$ تنتمي إلى المستقيم $d$ وأيّهما لا تنتمي له.',
                  steps: [
                    {
                      q: 'النقطة $(2, 2)$ :',
                      choices: ['$2 × 2 + 2 = 6 ≠ 2$ ، لا تنتمي إلى $d$', '$2 × 2 + 2 = 6 ≠ 2$ ، تنتمي إلى $d$', '$2 = 2$ ، تنتمي إلى $d$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'تنتمي النقطة إلى المستقيم إذا حقّق إحداثياها معادلته.',
                      explain: { kind: 'lines', lines: ['نعوّض $x = 2$ : $2 × 2 + 2 = 6$', 'ترتيب النقطة $2$ و $2 ≠ 6$', '$(2, 2)$ لا تنتمي إلى $d$'] },
                    },
                    {
                      q: 'النقطة $(−1, 0)$ :',
                      choices: ['$2 × (−1) + 2 = 0$ ، تنتمي إلى $d$', '$2 × (−1) + 2 = 4$ ، لا تنتمي إلى $d$', '$2 × 0 + 2 = 2 ≠ −1$ ، لا تنتمي إلى $d$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض الفاصلة $x = −1$ لا الترتيب.',
                      explain: { kind: 'lines', lines: ['نعوّض $x = −1$ : $2 × (−1) + 2 = 0$', 'ترتيب النقطة $0$ ✓', '$(−1, 0)$ تنتمي إلى $d$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'نعوّض $y = x$ في معادلة $d$ :',
                      choices: ['$x = 2x + 2$', '$x = 2x$', '$2x + 2 = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الطرفان الأيمنان يساويان $y$ نفسه، فنساويهما.',
                      explain: { kind: 'lines', lines: ['$y = 2x + 2$ و $y = x$', '$x = 2x + 2$'] },
                    },
                    {
                      q: 'الحل:',
                      choices: ['$(−2, −2)$', '$(2, 2)$', '$(−1, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$x − 2x = 2$ ، $−x = 2$', '$x = −2$ ، $y = −2$', 'تحقق $d$ : $2 × (−2) + 2 = −2$ ✓'] },
                    },
                  ],
                },
                {
                  q: 'جد إحداثيات $A$ (تقاطع $(d)$ مع محور الفواصل) و $B$ (تقاطع $(d)$ مع محور التراتيب).',
                  steps: [
                    {
                      q: 'على محور الفواصل $y = 0$ : $2x + 2 = 0$ ، إذن:',
                      choices: ['$A(−1, 0)$', '$A(0, −1)$', '$A(1, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$y = 0$', '$2x + 2 = 0$ ، $2x = −2$', '$x = −1$ ← $A(−1, 0)$'] },
                    },
                    {
                      q: 'على محور التراتيب $x = 0$ ، إذن:',
                      choices: ['$B(0, 2)$', '$B(2, 0)$', '$B(0, −2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$x = 0$', '$y = 2 × 0 + 2 = 2$', '$B(0, 2)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              q: 'في معلم متجانس ارسم $(d)$ ، $(Δ)$',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = 2x + 2$',
                  line: { eq: '$d$', m: 2, c: 2 },
                  mark: 10,
                  why: 'يكفي نقطتان: $A(−1, 0)$ و $B(0, 2)$',
                  explain: { kind: 'graph', steps: ['$x = −1$ ⇒ $y = 0$', '$x = 0$ ⇒ $y = 2$'], graph: { lines: [dLine], points: [{ x: -1, y: 0, label: 'A' }, { x: 0, y: 2, label: 'B' }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = x$',
                  line: { eq: '$Δ$', m: 1, c: 0 },
                  mark: 10,
                  why: 'يمر بالمبدأ وبالنقطة $(1, 1)$',
                  explain: {
                    kind: 'graph',
                    steps: ['$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 1$'],
                    graph: { lines: [dLine, deltaLine], points: [{ x: 0, y: 0, label: 'O' }, { x: 1, y: 1 }] },
                    meet: [-2, -2],
                    result: 'يتقاطعان في $(−2, −2)$ ، وهو حل الجملة.',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 69,
              q: 'في الشكل السابق: احسب مساحة المثلث $OAB$ حيث $A(−1, 0)$ و $B(0, 2)$',
              graph: { lines: [dLine, deltaLine], points: [{ x: 0, y: 0, label: 'O' }, { x: -1, y: 0, label: 'A' }, { x: 0, y: 2, label: 'B' }] },
              parts: [
                {
                  q: 'احسب مساحة المثلث $OAB$',
                  steps: [
                    {
                      q: 'المثلث $OAB$ قائم في $O$ ، فمساحته:',
                      choices: ['$S = (OA × OB)/2$', '$S = OA × OB$', '$S = (OA + OB)/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المحوران متعامدان، فالضلعان $[OA]$ و $[OB]$ قائمتان.',
                      explain: { kind: 'lines', lines: ['$[OA]$ على محور الفواصل و $[OB]$ على محور التراتيب', 'المثلث قائم في $O$', '$S = (OA × OB)/2$'] },
                    },
                    {
                      q: '$S =$',
                      choices: ['$1$', '$2$', '$3/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الأطوال موجبة: $OA = 1$ لا $−1$',
                      explain: { kind: 'lines', lines: ['$OA = 1$ ، $OB = 2$', '$S = (1 × 2)/2$', '$S = 1$ وحدة مساحة'] },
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
          lessons: ['geo-3-2', 'geo-1-4', 'geo-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 48,
              exam: { year: 2019, q: 'المسألة الثانية – درعا' },
              figure: P2,
              q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $B$ وفيه $∠CAB = 30°$ و $ABD$ مثلث متساوي الأضلاع، والمطلوب:\n1) أوجد قياس كلٍّ من الزاويتين $∠ADB$ و $∠BCA$ ، واستنتج أن $ABCD$ رباعي دائري، وعيّن مركز الدائرة المارة برؤوسه.\n2) إذا كانت $BC = x$ ، احسب بدلالة $x$ كلاً من $(AC)$ و $(BD)$\n3) أثبت تعامد المستقيمين $(AC)$ ، $(BD)$\n4) إذا علمت أن مساحة المثلث $ABC$ تساوي $8√3$ احسب قيمة $x$',
              parts: [
                {
                  q: 'أوجد قياس كلٍّ من الزاويتين $∠ADB$ و $∠BCA$ ، واستنتج أن $ABCD$ رباعي دائري، وعيّن مركز الدائرة المارة برؤوسه.',
                  steps: [
                    {
                      q: '$∠ADB =$',
                      choices: ['$60°$', '$30°$', '$90°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'زوايا المثلث المتساوي الأضلاع كلها $60°$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$ABD$ متساوي الأضلاع', hl: ['AB', 'AD', 'DO', 'OB'] }], result: '$∠ADB = 60°$', hl: ['∠ADB'] },
                    },
                    {
                      q: '$∠BCA =$',
                      choices: ['$60°$', '$30°$', '$90°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['في المثلث $ABC$ : $∠BCA = 180° − (90° + 30°)$', '$∠BCA = 60°$'] },
                    },
                    {
                      q: '$ABCD$ رباعي دائري لأن:',
                      choices: ['$∠ADB = ∠ACB$ و $D$ ، $C$ في جهة واحدة من $(AB)$', '$∠ADB + ∠ACB = 180°$', '$∠ABC = 90°$ فقط'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'إذا رُئيت القطعة $[AB]$ من نقطتين في جهة واحدة منها بزاويتين متساويتين كانت النقاط الأربع على دائرة واحدة.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠ADB = 60°$', hl: ['∠ADB'] }, { text: '$∠ACB = 60°$', hl: ['∠BCA'] }, { text: '$D$ و $C$ في جهة واحدة من $(AB)$', hl: ['AB'] }], result: '$ABCD$ رباعي دائري' },
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[AC]$', 'منتصف $[AB]$', 'النقطة $O$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$∠ABC = 90°$ زاوية محيطية في هذه الدائرة، فهي تقابل قطراً هو $[AC]$',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠ABC = 90°$ محيطية في الدائرة', hl: ['∠ABC'] }, { text: 'المحيطية القائمة تقابل قطراً: $[AC]$ قطر', hl: ['AO', 'OC'] }], result: 'المركز منتصف $[AC]$' },
                    },
                  ],
                },
                {
                  q: 'إذا كانت $BC = x$ ، احسب بدلالة $x$ كلاً من $(AC)$ و $(BD)$',
                  steps: [
                    {
                      q: '$sin 30° = BC/AC$ ، إذن $AC =$',
                      choices: ['$2x$', '$x/2$', '$x√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$[BC]$ يقابل الزاوية $30°$ فهو نصف الوتر.',
                      explain: { kind: 'lines', lines: ['$sin 30° = BC/AC$', '$1/2 = x/AC$', '$AC = 2x$'] },
                    },
                    {
                      q: '$tan 30° = BC/AB$ ، إذن $AB =$',
                      choices: ['$x√3$', '$x/√3$', '$2x$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$tan 30° = BC/AB$', '$1/√3 = x/AB$', '$AB = x√3$'] },
                    },
                    {
                      q: '$BD =$',
                      choices: ['$x√3$', '$2x$', '$x$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$ABD$ متساوي الأضلاع: $BD = AB$',
                      explain: { kind: 'lines', lines: ['$ABD$ متساوي الأضلاع', '$BD = AB = x√3$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت تعامد المستقيمين $(AC)$ ، $(BD)$',
                  steps: [
                    {
                      q: 'في المثلث $ABO$ :',
                      choices: ['$∠OAB = 30°$ و $∠ABO = 60°$', '$∠OAB = 60°$ و $∠ABO = 60°$', '$∠OAB = 30°$ و $∠ABO = 90°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$∠ABO = ∠ABD$ زاوية من المثلث المتساوي الأضلاع.',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠OAB = ∠CAB = 30°$', hl: ['∠BAC'] }, { text: '$∠ABO = ∠ABD = 60°$', hl: ['OB', 'AB'] }], result: '$∠OAB = 30°$ و $∠ABO = 60°$' },
                    },
                    {
                      q: '$∠AOB = 180° − (30° + 60°) =$',
                      choices: ['$90°$ ، إذن $(AC) ⊥ (BD)$', '$60°$ ، إذن $(AC) ⊥ (BD)$', '$90°$ ، إذن $(AC) ∥ (BD)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'figure', figure: P2, steps: [{ text: '$∠AOB = 180° − 90°$', hl: ['∠AOB'] }], result: '$∠AOB = 90°$ ← $(AC) ⊥ (BD)$', hl: ['∠AOB'] },
                    },
                  ],
                },
                {
                  q: 'إذا علمت أن مساحة المثلث $ABC$ تساوي $8√3$ احسب قيمة $x$',
                  steps: [
                    {
                      q: 'المثلث $ABC$ قائم في $B$ ، فمساحته:',
                      choices: ['$(x√3 × x)/2 = 8√3$', '$(2x × x)/2 = 8√3$', '$x√3 × x = 8√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الضلعان القائمان $AB = x√3$ و $BC = x$',
                      explain: { kind: 'lines', lines: ['$S = (AB × BC)/2$', '$(x√3 × x)/2 = 8√3$'] },
                    },
                    {
                      q: '$x =$',
                      choices: ['$4$', '$16$', '$2√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$x$ طول، فهو موجب.',
                      explain: { kind: 'lines', lines: ['$x²√3 = 16√3$', '$x² = 16$', '$x = 4$'] },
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
