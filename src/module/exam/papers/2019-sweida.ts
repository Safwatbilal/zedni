import type { Paper } from '../paper'
import type { Explain, Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة السويداء (أسئلة_دورات_تاسع_حديث_18_حتى_21 ، PDF ص 73 – 76). لا سلّم رسمي: درجات الخطوات تقديرية.

/** شرح على الشكل: كل إطار [نص، عناصر مضوّاة] */
const ex = (figure: Figure, steps: [string, string[]?][], result?: string): Explain => ({
  kind: 'figure',
  figure,
  steps: steps.map(([text, hl]) => (hl ? { text, hl } : { text })),
  ...(result ? { result } : {}),
})

// السؤال الثاني: متوازي مستطيلات قاعدته المربع ABCD ($AB = 2$) وارتفاعه $AE = 1$
const BOX: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 2, y: 0, at: 'se' },
    { id: 'A', x: 0.8, y: 0.6, at: 'nw' },
    { id: 'D', x: 2.8, y: 0.6, at: 'e' },
    { id: 'F', x: 0, y: 1, at: 'w' },
    { id: 'G', x: 2, y: 1, at: 's' },
    { id: 'E', x: 0.8, y: 1.6, at: 'n' },
    { id: 'H', x: 2.8, y: 1.6, at: 'ne' },
  ],
  segments: [
    { from: 'B', to: 'C', label: '2' },
    { from: 'C', to: 'D' },
    { from: 'B', to: 'F' },
    { from: 'C', to: 'G' },
    { from: 'D', to: 'H' },
    { from: 'F', to: 'G' },
    { from: 'G', to: 'H' },
    { from: 'H', to: 'E' },
    { from: 'E', to: 'F' },
    { from: 'A', to: 'B', dashed: true },
    { from: 'A', to: 'D', dashed: true },
    { from: 'A', to: 'E', dashed: true, label: '1' },
    { from: 'A', to: 'F', dashed: true },
    { from: 'G', to: 'D' },
    { from: 'A', to: 'C', dashed: true },
  ],
  fills: [{ pts: ['A', 'F', 'G', 'D'] }],
}

// التمرين الثاني: ABC قائم في C و CD يعامد AB (كما في الورقة: B فوق، C أسفل اليسار، A أسفل اليمين)
const SUW: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 0, y: 12, at: 'n' },
    { id: 'A', x: 5, y: 0, at: 'se' },
    { id: 'D', x: 4.26, y: 1.78, at: 'ne' },
  ],
  segments: [
    { from: 'C', to: 'A', label: '5' },
    { from: 'C', to: 'B', label: '12' },
    { from: 'A', to: 'B', label: '13' },
    { from: 'C', to: 'D' },
  ],
  angles: [
    { at: 'C', from: 'A', to: 'B', right: true },
    { at: 'D', from: 'C', to: 'B', right: true },
    { at: 'A', from: 'C', to: 'B' },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

// التمرين الخامس: [BF] و [AC] متقاطعان في M ، (CF) ∥ (AB)
const F19s: Figure = {
  points: [
    { id: 'M', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3.6, y: -1.75, at: 'sw' },
    { id: 'B', x: -5.21, y: 2.98, at: 'nw' },
    { id: 'C', x: 1.8, y: 0.88, at: 'ne' },
    { id: 'F', x: 2.6, y: -1.49, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'M', label: '4' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'B', to: 'M', label: '6' },
    { from: 'M', to: 'F' },
    { from: 'A', to: 'B', label: '5' },
    { from: 'C', to: 'F' },
  ],
}

// المسألة الثانية: ABC قائم في B ، CÂB = 30° ، ABD متساوي الأضلاع ، O تقاطع [AC] و [BD] (مرسوم بـ x = 4)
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
    { from: 'B', to: 'C', label: 'x' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'D' },
    { from: 'C', to: 'D' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C', label: '30°' },
    { at: 'D', from: 'A', to: 'B' },
    { at: 'C', from: 'B', to: 'A' },
    { at: 'O', from: 'A', to: 'B' },
    { at: 'B', from: 'A', to: 'D' },
  ],
}

export const paper_2019_sweida: Paper = {
  id: '2019-sweida',
  year: 2019,
  label: 'دورة 2019 — السويداء',
  minutes: 120,
  total: 600,
  note: 'لا يوجد سلّم رسمي لهذه الورقة: درجات الأسئلة من الترويسة، ودرجات الخطوات تقديرية على نمط السلّم',
  parts: [
    {
      title: 'أولاً — أجب عن السؤالين الآتيين: السؤال الأول (60 درجة): في كلٍّ مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها',
      questions: [
        {
          title: 'السؤال الأول — 1',
          marks: 15,
          lessons: ['alg-1-2'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 10,
              q: 'القاسم المشترك الأكبر للعددين $120 , 72$ هو:',
              options: ['$36$', '$24$', '$12$'],
              answer: 1,
              why: 'خوارزمية إقليدس: آخر باقٍ غير معدوم هو $24$',
              explain: { kind: 'euclid', a: 120, b: 72 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['alg-2-1', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 30,
              q: 'العدد $(1/√3)⁻²$ يساوي:',
              options: ['$3$', '$1/3$', '$2√3$'],
              answer: 0,
              why: 'الأس السالب يقلب الكسر: $(1/√3)⁻² = (√3)²$',
              explain: { kind: 'lines', lines: ['$(1/√3)⁻² = (√3/1)²$', '$= (√3)²$', '$= 3$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-6-4'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 108,
              q: 'الوسيط في العيّنة الإحصائية $29, 25, 20, 14, 12, 9, 8$ هو العدد:',
              options: ['$20$', '$17$', '$14$'],
              answer: 2,
              why: 'سبع مفردات مرتّبة، فالوسيط المفردة الرابعة.',
              explain: { kind: 'lines', lines: ['العينة مرتّبة تنازلياً', '$2n + 1 = 7$ ، $n = 3$', 'ترتيب الوسيط $n + 1 = 4$', '$29, 25, 20, 14$', '$M = 14$'] },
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
              mark: 15,
              page: 51,
              q: '$AB$ ضلع في المخمس المنتظم $ABCDE$ المرسوم في دائرة مركزها $O$ فإن قياس $AÔB$ يساوي:',
              options: ['$72°$', '$75°$', '$70°$'],
              answer: 0,
              why: 'الزاوية المركزية في المضلع المنتظم ذي $n$ ضلعاً تساوي $360° ÷ n$',
              explain: { kind: 'lines', lines: ['المخمس له $5$ أضلاع متساوية', '$AÔB = 360° ÷ 5$', '$AÔB = 72°$'] },
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني (40 درجة): تأمّل الشكل المرسوم جانباً، ثم ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة في كلٍّ ممّا يأتي',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-3', 'geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 72,
              figure: BOX,
              q: 'تأمّل الشكل المرسوم جانباً: $ABCDEFGH$ متوازي مستطيلات قاعدته $ABCD$ مربع طول ضلعه $AB = 2$ وارتفاعه $AE = 1$\nالمقطع $AFGD$ مربع.',
              answer: false,
              why: '$FG = 2$ لكن $AF$ وتر في الوجه $ABFE$ فهو أطول من $2$ : المقطع مستطيل.',
              explain: ex(BOX, [['$FG = AD = 2$', ['FG', 'AD']], ['في المثلث $ABF$ القائم في $B$ : $AF² = 2² + 1² = 5$', ['AB', 'BF', 'AF']], ['$AF = √5 ≠ 2$', ['AF']]], 'المقطع $AFGD$ مستطيل وليس مربعاً: غلط'),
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
              q: 'في الشكل السابق: حجم متوازي السطوح $8$',
              answer: false,
              why: 'الحجم = مساحة القاعدة × الارتفاع، والارتفاع $1$ لا $2$',
              explain: { kind: 'lines', lines: ['مساحة القاعدة $= 2 × 2 = 4$', '$V = 4 × 1$', '$V = 4 ≠ 8$ : غلط'] },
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
              q: 'في الشكل السابق: الحرف $[HE]$ يوازي الوجه $(BCGF)$',
              answer: true,
              why: '$(HE) ∥ (BC)$ والمستقيم $(BC)$ يقع في الوجه $(BCGF)$',
              explain: ex(BOX, [['$HE ∥ AD$', ['HE', 'AD']], ['$AD ∥ BC$ لأن $ABCD$ مربع', ['AD', 'BC']], ['$[BC]$ حرف في الوجه $BCGF$ و $[HE]$ ليس فيه', ['BC', 'CG', 'FG', 'BF']]], 'الحرف $[HE]$ يوازي الوجه $(BCGF)$ : صح'),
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
              q: 'في الشكل السابق: طول $AC$ يساوي $2$',
              answer: false,
              why: '$[AC]$ قطر المربع $ABCD$ وهو أطول من ضلعه.',
              explain: ex(BOX, [['في المثلث $ABC$ القائم في $B$', ['AB', 'BC']], ['$AC² = 2² + 2² = 8$', ['AC']], ['$AC = √8 = 2√2$', ['AC']]], '$AC = 2√2 ≠ 2$ : غلط'),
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
          lessons: ['alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 36,
              q: 'ليكن: $A = (2x − 1)² − 4$ والمطلوب:',
              parts: [
                {
                  q: '1) انشر $A$ ، واكتبه بأبسط صيغة.',
                  steps: [
                    {
                      q: '$(2x − 1)² =$',
                      choices: ['$4x² − 4x + 1$', '$4x² + 1$', '$4x² − 2x + 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مربع فرق: $(a − b)² = a² − 2ab + b²$',
                      explain: { kind: 'identity', id: 'diff', a: '$2x$', b: '$1$', terms: ['$4x²$', '$4x$', '$1$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$4x² − 4x − 3$', '$4x² − 4x + 5$', '$4x² − 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نطرح $4$ من الحد الثابت: $1 − 4 = −3$',
                      explain: { kind: 'lines', lines: ['$A = 4x² − 4x + 1 − 4$', '$A = 4x² − 4x − 3$'] },
                    },
                  ],
                },
                {
                  q: '2) حلّل $A$ إلى جداء عاملين من الدرجة الأولى، ثم حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: '$A = (2x − 1)² − 2² =$',
                      choices: ['$(2x − 1 − 2)(2x − 1 + 2)$', '$(2x − 1 − 2)²$', '$(2x − 1 − 4)(2x − 1 + 4)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$4 = 2²$ ، فهو فرق مربعين.',
                      explain: { kind: 'lines', lines: ['$A = (2x − 1)² − 2²$', '$= (2x − 1 − 2)(2x − 1 + 2)$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$(2x − 3)(2x + 1)$', '$(2x − 3)(2x − 1)$', '$(2x + 3)(2x − 1)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نبسّط كل قوس: $−1 − 2 = −3$ و $−1 + 2 = 1$',
                      explain: { kind: 'lines', lines: ['$2x − 1 − 2 = 2x − 3$', '$2x − 1 + 2 = 2x + 1$', '$A = (2x − 3)(2x + 1)$'] },
                    },
                    {
                      q: 'حلول $A = 0$ :',
                      choices: ['$x = 3/2$ أو $x = −1/2$', '$x = −3/2$ أو $x = 1/2$', '$x = 3$ أو $x = −1$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'الجداء معدوم إذا انعدم أحد عامليه.',
                      explain: { kind: 'lines', lines: ['$2x − 3 = 0$ أو $2x + 1 = 0$', '$2x = 3$ أو $2x = −1$', '$x = 3/2$ أو $x = −1/2$'] },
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
          lessons: ['geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 9,
              figure: SUW,
              q: 'تأمّل الشكل المجاور: $ABC$ مثلث فيه $BC = 12$ ، $AC = 5$ ، $AB = 13$ و $AB ⊥ CD$',
              parts: [
                {
                  q: '1) أثبت أن المثلث $ABC$ قائم في $C$',
                  steps: [
                    {
                      q: 'مربع أطول ضلع:',
                      choices: ['$AB² = 169$', '$AB² = 26$', '$AB² = 144$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نقارن مربع أطول ضلع بمجموع مربعي الضلعين الآخرين.',
                      explain: { kind: 'lines', lines: ['أطول ضلع $AB = 13$', '$AB² = 13² = 169$'] },
                    },
                    {
                      q: '$BC² + AC² = 144 + 25 = 169 = AB²$ ، إذن:',
                      choices: ['$ABC$ قائم في $C$ حسب عكس فيثاغورث', '$ABC$ قائم في $A$ حسب فيثاغورث', '$ABC$ متساوي الساقين'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية القائمة تقابل الضلع الأطول $[AB]$ ، أي رأسها $C$',
                      explain: ex(SUW, [['$BC² + AC² = 12² + 5² = 169$', ['CB', 'CA']], ['$AB² = 169$', ['AB']], ['الضلع $[AB]$ يقابل الرأس $C$', ['∠C']]], '$ABC$ قائم في $C$ (عكس مبرهنة فيثاغورث)'),
                    },
                  ],
                },
                {
                  q: '2) احسب $sin B$ و $tan A$',
                  steps: [
                    {
                      q: '$sin B = $',
                      choices: ['$5/13$', '$12/13$', '$5/12$', '$13/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الجيب = المقابلة ÷ الوتر: $sin B = AC/AB$',
                      explain: ex(SUW, [['المقابلة للزاوية $B$ : $AC = 5$', ['∠B', 'CA']], ['الوتر: $AB = 13$', ['AB']]], '$sin B = 5/13$'),
                    },
                    {
                      q: '$tan A = $',
                      choices: ['$12/5$', '$5/12$', '$12/13$', '$5/13$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الظل = المقابلة ÷ المجاورة: $tan A = BC/AC$',
                      explain: ex(SUW, [['المقابلة للزاوية $A$ : $BC = 12$', ['∠A', 'CB']], ['المجاورة للزاوية $A$ : $AC = 5$', ['CA']]], '$tan A = 12/5$'),
                    },
                  ],
                },
                {
                  q: '3) بالاستفادة من $sin B$ احسب طول $CD$',
                  steps: [
                    {
                      q: 'في المثلث $BDC$ القائم في $D$ :',
                      choices: ['$sin B = CD/BC$', '$sin B = CD/AC$', '$sin B = BD/BC$', '$sin B = BC/CD$'],
                      answer: 0,
                      mark: 7,
                      tag: 'method',
                      why: 'في $BDC$ : المقابلة للزاوية $B$ هي $CD$ والوتر $BC$',
                      explain: ex(SUW, [['المثلث $BDC$ قائم في $D$', ['∠D']], ['المقابلة للزاوية $B$ : $CD$', ['∠B', 'CD']], ['الوتر: $BC$', ['CB']]], '$sin B = CD/BC$'),
                    },
                    {
                      q: 'نعوّض:',
                      choices: ['$5/13 = CD/12$', '$5/13 = 12/CD$', '$12/13 = CD/12$', '$5/13 = CD/5$'],
                      answer: 0,
                      mark: 6,
                      tag: 'sub',
                      why: 'قيمة $sin B$ واحدة في المثلثين $ABC$ و $BDC$',
                      explain: { kind: 'lines', lines: ['$sin B = 5/13$ و $BC = 12$', '$5/13 = CD/12$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$CD = 60/13$', '$CD = 156/5$', '$CD = 25/13$', '$CD = 144/13$'],
                      answer: 0,
                      mark: 7,
                      tag: 'result',
                      why: 'نضرب الطرفين بـ $12$',
                      explain: { kind: 'lines', lines: ['$5/13 = CD/12$', '$CD = 12 × 5/13$', '$CD = 60/13$'] },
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
          lessons: ['alg-6-1', 'alg-6-2'],
          items: [
            {
              kind: 'tree',
              page: 99,
              q: 'في الشكل المجاور قرص متجانس مقسّم إلى خمسة أقسام متساوية، ومرقّمة بالأرقام $3 , 3 , 2 , 1 , 1$ ، ندوّر هذا الدولاب ونقرأ الرقم الذي يستقرّ عنده السهم.\n1) ارسم شجرة الإمكانات مزوّداً فروعها بالاحتمالات الموافقة.',
              tree: [
                { label: '$1$', p: '$2/5$' },
                { label: '$2$', p: '$1/5$' },
                { label: '$3$', p: '$2/5$' },
              ],
              tiles: ['$2/5$', '$1/5$', '$1/3$', '$3/5$'],
              mark: 20,
              why: 'احتمال الفرع = عدد أقسام الرقم ÷ عدد الأقسام $5$ ، ومجموع احتمالات الفروع $1$',
              explain: { kind: 'lines', lines: ['النتائج الممكنة: $1 , 2 , 3$', 'الرقم $1$ على قسمين من $5$ ⇒ $2/5$', 'الرقم $2$ على قسم واحد ⇒ $1/5$', 'الرقم $3$ على قسمين ⇒ $2/5$', 'تحقّق: $2/5 + 1/5 + 2/5 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 99,
              q: 'في الشكل المجاور قرص متجانس مقسّم إلى خمسة أقسام متساوية، ومرقّمة بالأرقام $3 , 3 , 2 , 1 , 1$ ، ندوّر هذا الدولاب ونقرأ الرقم الذي يستقرّ عنده السهم.',
              parts: [
                {
                  q: '2) لنفرض $A$ حدث الحصول على عدد أصغر تماماً من $3$ ، احسب $P(A)$',
                  steps: [
                    {
                      q: 'نتائج الحدث $A$ :',
                      choices: ['$1$ و $2$', '$1$ و $2$ و $3$', '$1$ فقط'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '«أصغر تماماً» لا تشمل العدد $3$ نفسه.',
                      explain: { kind: 'lines', lines: ['الأعداد الأصغر تماماً من $3$ : $1$ و $2$', '$A = {1 , 2}$'] },
                    },
                    {
                      q: '$P(A) =$',
                      choices: ['$3/5$', '$2/5$', '$2/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نجمع احتمالات نتائج الحدث.',
                      explain: { kind: 'lines', lines: ['$P(A) = P(1) + P(2)$', '$= 2/5 + 1/5$', '$= 3/5$'] },
                    },
                  ],
                },
                {
                  q: '3) لنفرض الحدث $C$ الحصول على عدد فردي، احسب $P(C)$',
                  steps: [
                    {
                      q: 'نتائج الحدث $C$ :',
                      choices: ['$1$ و $3$', '$1$ فقط', '$2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'العددان الفرديان بين النتائج هما $1$ و $3$',
                      explain: { kind: 'lines', lines: ['الأعداد الفردية: $1$ و $3$', '$C = {1 , 3}$'] },
                    },
                    {
                      q: '$P(C) =$',
                      choices: ['$4/5$', '$2/5$', '$2/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نجمع احتمالي النتيجتين $1$ و $3$',
                      explain: { kind: 'lines', lines: ['$P(C) = P(1) + P(3)$', '$= 2/5 + 2/5$', '$= 4/5$'] },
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
          lessons: ['alg-3-3', 'alg-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 54,
              q: 'التمرين الرابع:',
              parts: [
                {
                  q: '1) حلّ المتراجحة: $2x − 4 ≤ x$ ومثّل الحلول على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نجمع حدود $x$ في طرف:',
                      choices: ['$2x − x ≤ 4$', '$2x + x ≤ 4$', '$2x − x ≤ −4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نطرح $x$ من الطرفين ونضيف $4$ إليهما.',
                      explain: { kind: 'lines', lines: ['$2x − 4 ≤ x$', '$2x − x ≤ 4$'] },
                    },
                    {
                      q: 'الحلول:',
                      choices: ['$x ≤ 4$', '$x ≥ 4$', '$x ≤ −4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'معامل $x$ موجب، فلا يتغيّر اتجاه المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x − x ≤ 4$', '$x ≤ 4$'] },
                    },
                  ],
                },
                {
                  q: '2) لتكن $A = √72 − √50$ ، $B = 2/√2$ ، اكتب $A$ بالشكل $a√2$ ، ثم قارن بين $A$ و $B$',
                  steps: [
                    {
                      q: '$√72 =$',
                      choices: ['$6√2$', '$8√2$', '$36√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$72 = 36 × 2$ و $√36 = 6$',
                      explain: { kind: 'sqrt', c: 72 },
                    },
                    {
                      q: '$√50 =$',
                      choices: ['$5√2$', '$25√2$', '$2√5$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$50 = 25 × 2$ و $√25 = 5$',
                      explain: { kind: 'sqrt', c: 50 },
                    },
                    {
                      q: '$A =$',
                      choices: ['$√2$', '$√22$', '$11√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نطرح المعاملين لأن الجذر نفسه $√2$',
                      explain: { kind: 'lines', lines: ['$A = 6√2 − 5√2$', '$A = (6 − 5)√2$', '$A = √2$'] },
                    },
                    {
                      q: '$B = 2/√2 =$',
                      choices: ['$√2$', '$2√2$', '$1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نضرب البسط والمقام بـ $√2$',
                      explain: { kind: 'lines', lines: ['$B = 2 × √2 ÷ (√2 × √2)$', '$= 2√2/2$', '$= √2$'] },
                    },
                    {
                      q: 'المقارنة:',
                      choices: ['$A = B$', '$A > B$', '$A < B$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'كلا العددين يساوي $√2$',
                      explain: { kind: 'lines', lines: ['$A = √2$', '$B = √2$', '$A = B$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 54,
              q: 'مثّل حلول المتراجحة $x ≤ 4$ على مستقيم الأعداد.',
              at: 4,
              op: '≤',
              marks: [4, 3, 3],
              lines: ['$2x − 4 ≤ x$', '$2x − x ≤ 4$', '$x ≤ 4$'],
              why: 'المتراجحة واسعة ($≤$) فالعدد $4$ حلّ.',
            },
          ],
        },
        {
          title: 'التمرين الخامس',
          marks: 60,
          lessons: ['geo-2-1', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              figure: F19s,
              q: 'في الشكل المرسوم جانباً: $BM = 6$ ، $(CF) ∥ (AB)$ ، و $CM = 2$ ، $AM = 4$ ، $AB = 5$ ، والمطلوب:',
              parts: [
                {
                  q: '1) اكتب النسب الثلاث في المثلثين $AMB$ ، $CMF$',
                  steps: [
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$MC/MA = MF/MB = CF/BA$', '$MC/MB = MF/MA = CF/BA$', '$MC/MA = MF/MB = BA/CF$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: '$(AC)$ و $(BF)$ متقاطعان في $M$ و $(CF) ∥ (AB)$',
                      explain: ex(F19s, [['$MC/MA$ على $(AC)$', ['MC', 'AM']], ['$MF/MB$ على $(BF)$', ['MF', 'BM']], ['$CF/BA$ : المتوازيان', ['CF', 'AB']]], '$MC/MA = MF/MB = CF/BA$'),
                    },
                  ],
                },
                {
                  q: '2) احسب طول كلٍّ من: $FC , MF$',
                  steps: [
                    {
                      q: 'نعوّض: $2/4 = MF/6 = CF/5$ ، إذن:',
                      choices: ['$MF = 3$', '$MF = 12$', '$MF = 4/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'من $2/4 = MF/6$ نضرب الطرفين بـ $6$',
                      explain: { kind: 'lines', lines: ['$2/4 = MF/6$', '$MF = 6 × 2 ÷ 4$', '$MF = 3$'] },
                    },
                    {
                      q: 'و:',
                      choices: ['$FC = 5/2$', '$FC = 10$', '$FC = 8/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'من $2/4 = CF/5$ نضرب الطرفين بـ $5$',
                      explain: { kind: 'lines', lines: ['$2/4 = CF/5$', '$CF = 5 × 2 ÷ 4$', '$CF = 5/2 = 2.5$'] },
                    },
                  ],
                },
                {
                  q: '3) احسب النسبة: مساحة المثلث $FMC$ ÷ مساحة المثلث $AMB$',
                  steps: [
                    {
                      q: 'المثلث $FMC$ تصغير للمثلث $AMB$ بنسبة:',
                      choices: ['$k = MC/MA = 1/2$', '$k = MA/MC = 2$', '$k = MC/AB = 2/5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'أضلاع المثلثين متناسبة، ونسبة التشابه هي النسبة المشتركة.',
                      explain: ex(F19s, [['$(CF) ∥ (AB)$', ['CF', 'AB']], ['$MC$ تقابل $MA$', ['MC', 'AM']]], '$k = 2/4 = 1/2$'),
                    },
                    {
                      q: 'النسبة:',
                      choices: ['$1/2$', '$1/4$', '$1/8$'],
                      answer: 1,
                      mark: 15,
                      tag: 'result',
                      why: 'نسبة المساحتين = $k²$',
                      explain: { kind: 'lines', lines: ['$S(FMC)/S(AMB) = k²$', '$= (1/2)² = 1/4$'] },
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
          lessons: ['alg-5-1', 'alg-4-1', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 80,
              q: 'ليكن $f$ التابع المعرّف بالعلاقة: $f(x) = 2x − 4$ خطّه البياني $Δ$ ، والمطلوب:',
              parts: [
                {
                  q: '1) جد $f(2)$ ، حلّ المعادلة $f(x) = 0$',
                  steps: [
                    {
                      q: '$f(2) =$',
                      choices: ['$0$', '$8$', '$−2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 2$ في العلاقة.',
                      explain: { kind: 'lines', lines: ['$f(2) = 2(2) − 4$', '$= 4 − 4$', '$= 0$'] },
                    },
                    {
                      q: 'حلّ $f(x) = 0$ :',
                      choices: ['$x = 2$', '$x = −2$', '$x = 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نحلّ $2x − 4 = 0$',
                      explain: { kind: 'lines', lines: ['$2x − 4 = 0$', '$2x = 4$', '$x = 2$'] },
                    },
                  ],
                },
                {
                  q: '2) حلّ جبرياً جملة المعادلتين: $Δ: y = 2x − 4$ ، $d: y = x$',
                  steps: [
                    {
                      q: 'نعوّض $y = x$ في معادلة $Δ$ :',
                      choices: ['$x = 2x − 4$', '$x = 2x + 4$', '$2x = x − 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'طريقة التعويض: نضع قيمة $y$ من المعادلة الثانية في الأولى.',
                      explain: { kind: 'lines', lines: ['$y = x$', '$y = 2x − 4$', '$x = 2x − 4$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$x = 4$', '$x = −4$', '$x = 4/3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'ننقل $2x$ إلى الطرف الأول.',
                      explain: { kind: 'lines', lines: ['$x − 2x = −4$', '$−x = −4$', '$x = 4$'] },
                    },
                    {
                      q: 'حلّ الجملة:',
                      choices: ['$(4 , 4)$', '$(4 , −4)$', '$(2 , 0)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'نعوّض $x = 4$ في $y = x$',
                      explain: { kind: 'lines', lines: ['$y = x = 4$', 'الحلّ $(4 , 4)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              q: '3) في معلم متجانس ارسم كلاً من المستقيمين $d$ و $Δ$ واستنتج إحداثيات $N$ نقطة تقاطع $d$ و $Δ$',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = 2x − 4$',
                  line: { eq: '$Δ$', m: 2, c: -4 },
                  mark: 10,
                  why: 'نعيّن نقطتين منه: $x = 0$ ثم $x = 2$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = −4$', '$x = 2$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$Δ: y = 2x − 4$', m: 2, c: -4 }], points: [{ x: 0, y: -4 }, { x: 2, y: 0 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = x$',
                  line: { eq: '$d$', m: 1, c: 0 },
                  mark: 10,
                  why: 'المستقيم $d$ يمر بالمبدأ لأن $y = 0$ عندما $x = 0$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 2$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$d: y = x$', m: 1, c: 0 }], points: [{ x: 0, y: 0, label: 'O' }, { x: 2, y: 2 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن $N$ نقطة تقاطع $d$ و $Δ$',
                  x: 4,
                  y: 4,
                  label: 'N',
                  mark: 5,
                  why: 'نقطة التقاطع هي حلّ الجملة في الطلب الثاني.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$Δ: y = 2x − 4$', m: 2, c: -4 }, { eq: '$d: y = x$', m: 1, c: 0 }] },
                    meet: [4, 4],
                    result: '$N(4 , 4)$',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 68,
              q: 'في الشكل السابق: النقطة $B(0 , −4)$',
              parts: [
                {
                  q: '4) تحقّق أن النقطة $B(0 , −4)$ تنتمي للمستقيم $Δ$ ثم احسب مساحة المثلث $ONB$',
                  steps: [
                    {
                      q: 'نعوّض إحداثيات $B$ في معادلة $Δ$ :',
                      choices: ['$−4 = 2(0) − 4$ محقّقة، فهي تنتمي', '$0 = 2(−4) − 4$ غير محقّقة', '$−4 = 2(−4) − 4$ غير محقّقة'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 0$ فنحصل على $y = −4$',
                      explain: { kind: 'lines', lines: ['$y = 2x − 4$', '$2(0) − 4 = −4$', 'المساواة محقّقة: $B ∈ Δ$'] },
                    },
                    {
                      q: 'نأخذ القاعدة $OB$ على محور التراتيب، فالارتفاع هو:',
                      choices: ['فاصلة $N$ : $4$', 'ترتيب $N$ مضافاً إليه $4$ : $8$', '$ON = 4√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'البعد بين $N$ ومحور التراتيب يساوي فاصلتها.',
                      explain: { kind: 'lines', lines: ['$OB = 4$ (على محور التراتيب)', 'الارتفاع النازل من $N(4 , 4)$ على محور التراتيب $= 4$'] },
                    },
                    {
                      q: 'مساحة المثلث $ONB$ :',
                      choices: ['$8$', '$16$', '$4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المساحة = القاعدة × الارتفاع ÷ 2',
                      explain: { kind: 'lines', lines: ['$S = OB × 4 ÷ 2$', '$= 4 × 4 ÷ 2$', '$= 8$'] },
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
          lessons: ['geo-3-2', 'geo-1-4', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 48,
              figure: P2,
              q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $B$ وفيه $CÂB = 30°$ و $ABD$ مثلث متساوي الأضلاع، والمطلوب:',
              parts: [
                {
                  q: '1) أوجد قياس كلٍّ من $AD̂B$ و $BĈA$ ، واستنتج أن $ABCD$ رباعي دائري.',
                  steps: [
                    {
                      q: '$AD̂B =$',
                      choices: ['$60°$', '$30°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'زوايا المثلث المتساوي الأضلاع كلها $60°$',
                      explain: ex(P2, [['$ABD$ متساوي الأضلاع', ['AB', 'AD', 'BD']], ['$AD̂B = 180° ÷ 3$', ['∠ADB']]], '$AD̂B = 60°$'),
                    },
                    {
                      q: '$BĈA =$',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $ABC$ يساوي $180°$',
                      explain: ex(P2, [['$AB̂C = 90°$ و $CÂB = 30°$', ['∠ABC', '∠BAC']], ['$BĈA = 180° − (90° + 30°)$', ['∠BCA']]], '$BĈA = 60°$'),
                    },
                    {
                      q: '$ABCD$ رباعي دائري لأن:',
                      choices: ['$AD̂B = BĈA$ تقابلان $[AB]$ وتقعان في جهة واحدة منه', '$AD̂B + BĈA = 180°$', 'قطراه متعامدان'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'زاويتان متساويتان ترسمان على ضلع واحد من جهة واحدة ⇒ الرباعي دائري.',
                      explain: ex(P2, [['$AD̂B = 60°$', ['∠ADB']], ['$BĈA = 60°$', ['∠BCA']], ['كلتاهما تقابل $[AB]$ ، و $C$ و $D$ في جهة واحدة من $(AB)$', ['AB']]], '$ABCD$ رباعي دائري'),
                    },
                  ],
                },
                {
                  q: '2) إذا كانت $BC = x$ ، احسب بدلالة $x$ كلاً من $(AC)$ و $(BD)$',
                  steps: [
                    {
                      q: 'من $sin 30° = BC/AC$ :',
                      choices: ['$AC = 2x$', '$AC = x/2$', '$AC = x√3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$sin 30° = 1/2$ ، والضلع المقابل لزاوية $30°$ نصف الوتر.',
                      explain: { kind: 'lines', lines: ['$sin 30° = BC/AC$', '$1/2 = x/AC$', '$AC = 2x$'] },
                    },
                    {
                      q: 'من $cos 30° = AB/AC$ :',
                      choices: ['$AB = x√3$', '$AB = x√3/2$', '$AB = 2x$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$cos 30° = √3/2$',
                      explain: { kind: 'lines', lines: ['$cos 30° = AB/AC$', '$√3/2 = AB/2x$', '$AB = x√3$'] },
                    },
                    {
                      q: '$BD =$',
                      choices: ['$x√3$', '$2x$', '$x$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$ABD$ متساوي الأضلاع فـ $BD = AB$',
                      explain: ex(P2, [['$BD = AB$', ['BD', 'AB']]], '$BD = x√3$'),
                    },
                  ],
                },
                {
                  q: '3) أثبت تعامد المستقيمين $(BD)$ ، $(AC)$',
                  steps: [
                    {
                      q: 'في المثلث $ABO$ : $BÂO = 30°$ و $AB̂O =$',
                      choices: ['$60°$', '$30°$', '$90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$AB̂O = AB̂D$ زاوية في المثلث المتساوي الأضلاع.',
                      explain: ex(P2, [['$BÂO = CÂB = 30°$', ['∠BAC']], ['$AB̂O = AB̂D = 60°$', ['∠ABD']]], '$AB̂O = 60°$'),
                    },
                    {
                      q: '$AÔB =$',
                      choices: ['$90°$', '$60°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'مجموع زوايا المثلث $ABO$ يساوي $180°$',
                      explain: { kind: 'lines', lines: ['$AÔB = 180° − (30° + 60°)$', '$AÔB = 90°$'] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$(BD) ⊥ (AC)$', '$(BD) ∥ (AC)$', '$(AD) ⊥ (BC)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'تقاطع المستقيمان في $O$ بزاوية قائمة.',
                      explain: ex(P2, [['$AÔB = 90°$', ['∠AOB']]], '$(BD) ⊥ (AC)$'),
                    },
                  ],
                },
                {
                  q: '4) إذا علمت أن مساحة المثلث $OCB$ تساوي $2√3$ ، احسب قيمة $x$',
                  steps: [
                    {
                      q: 'في المثلث $ABO$ القائم في $O$ : $OB =$',
                      choices: ['$x√3/2$', '$x√3$', '$x/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'الضلع المقابل لزاوية $30°$ يساوي نصف الوتر $AB$',
                      explain: { kind: 'lines', lines: ['$OB = AB × sin 30°$', '$= x√3 × 1/2$', '$= x√3/2$'] },
                    },
                    {
                      q: 'في المثلث $OCB$ القائم في $O$ : $OC =$',
                      choices: ['$x/2$', '$x√3/2$', '$2x$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$OB̂C = 90° − 60° = 30°$ ، والضلع المقابل لها نصف الوتر $BC$',
                      explain: { kind: 'lines', lines: ['$OB̂C = 90° − 60° = 30°$', '$OC = BC × sin 30°$', '$OC = x/2$'] },
                    },
                    {
                      q: 'مساحة $OCB$ بدلالة $x$ :',
                      choices: ['$x²√3/8$', '$x²√3/4$', '$x²√3/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'المثلث قائم في $O$ : المساحة = نصف جداء الضلعين القائمين.',
                      explain: { kind: 'lines', lines: ['$S = OB × OC ÷ 2$', '$= (x√3/2 × x/2) ÷ 2$', '$= x²√3/8$'] },
                    },
                    {
                      q: '$x²√3/8 = 2√3$ ، إذن:',
                      choices: ['$x = 4$', '$x = 16$', '$x = 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$x$ طول فهو موجب.',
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
