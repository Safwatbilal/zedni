import type { Paper } from '../paper'
import type { Figure, PickTask } from '@/module/lesson/types'

// دورة 2019 — محافظة الحسكة، PDF «أسئلة دورات تاسع حديث 18 حتى 21» ص 61 – 64 (الأسئلة ص 61 – 62، الحل ص 63 – 64).
// لا يوجد سلّم رسمي: درجات الأسئلة من ترويسة الورقة، ودرجات الخطوات تقديرية على نمط السلّم.

// ---------- أدوات ----------
type Pair = { n: string; d: string; line?: string }
/** «اكتب النسب الثلاث» بالكبس على الشكل (من geo-2-1) */
const ratioTasks = (f: Figure, first: string, second: string, apex: string, pairs: Pair[], mark = 3): PickTask[] => {
  const tasks: PickTask[] = []
  let chain = ''
  for (const p of pairs) {
    const whyN = p.line ? `$${p.n}$ ضلع المثلث $${first}$ الواقع على المستقيم $${p.line}$` : `$${p.n}$ هو الضلع الذي لا يمر بـ $${apex}$ في المثلث $${first}$`
    const whyD = p.line ? `يقابله في المثلث $${second}$ الضلع $${p.d}$ على المستقيم نفسه` : `$(${p.n}) ∥ (${p.d})$ ، فالضلع $${p.d}$ يقابل $${p.n}$`
    chain = chain ? `${chain} = ${p.n}/${p.d}` : `${p.n}/${p.d}`
    tasks.push({
      q: p.line ? `البسط: ضلع المثلث $${first}$ على المستقيم $${p.line}$` : `البسط: ضلع المثلث $${first}$ الذي لا يمر بـ $${apex}$`,
      answer: p.n,
      mark,
      why: whyN,
      explain: { kind: 'figure', figure: f, steps: [{ text: `المثلثان $${first}$ و $${second}$ رأسهما المشترك $${apex}$`, hl: [apex] }, { text: whyN, hl: [p.n] }], result: `البسط: $${p.n}$` },
    })
    tasks.push({
      q: p.line ? `المقام: ضلع المثلث $${second}$ على المستقيم نفسه` : `المقام: الضلع الموازي له في المثلث $${second}$`,
      answer: p.d,
      mark,
      why: whyD,
      result: `$${chain}$`,
      explain: { kind: 'figure', figure: f, steps: [{ text: whyN, hl: [p.n] }, { text: whyD, hl: [p.n, p.d] }], result: `$${p.n}/${p.d}$` },
    })
  }
  return tasks
}

// ---------- الأشكال ----------

/** السؤال الثاني: متوازي مستطيلات قاعدته مربع ABCD ضلعه 2 وارتفاعه AE = 1 */
const BOX: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 3, y: 0, at: 'se' },
    { id: 'D', x: 4.5, y: 1.2, at: 'e' },
    { id: 'A', x: 1.5, y: 1.2, at: 'nw' },
    { id: 'F', x: 0, y: 1.5, at: 'w' },
    { id: 'G', x: 3, y: 1.5, at: 'se' },
    { id: 'H', x: 4.5, y: 2.7, at: 'ne' },
    { id: 'E', x: 1.5, y: 2.7, at: 'n' },
  ],
  segments: [
    { from: 'B', to: 'C', label: '2' }, { from: 'C', to: 'G' }, { from: 'G', to: 'F' }, { from: 'F', to: 'B' },
    { from: 'F', to: 'E' }, { from: 'E', to: 'H' }, { from: 'H', to: 'G' }, { from: 'C', to: 'D' }, { from: 'D', to: 'H' },
    { from: 'A', to: 'B', dashed: true }, { from: 'A', to: 'D', dashed: true }, { from: 'A', to: 'E', dashed: true, label: '1' },
    { from: 'A', to: 'C', dashed: true }, { from: 'E', to: 'G', dashed: true },
  ],
  fills: [{ pts: ['E', 'A', 'C', 'G'], color: '#f8eaa0' }],
}

/** التمرين الأول: ABC قائم في B ، AB = 341 ، BC = 165 */
const RT: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 3.41, y: 0, at: 'se' },
    { id: 'C', x: 3.41, y: 1.65, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '341' },
    { from: 'B', to: 'C', label: '165' },
    { from: 'A', to: 'C' },
  ],
  angles: [{ at: 'B', from: 'A', to: 'C', right: true }, { at: 'A', from: 'B', to: 'C' }],
}

/** التمرين الثالث: ABC متساوي الساقين في دائرة قطرها BC = 3√2 ، CD مماس في C ، و B ، A ، D على استقامة واحدة */
const ISO: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'B', x: -2.12, y: 0, at: 'w' },
    { id: 'C', x: 2.12, y: 0, at: 'e' },
    { id: 'A', x: 0, y: 2.12, at: 'nw' },
    { id: 'D', x: 2.12, y: 4.24, at: 'ne' },
  ],
  segments: [
    { from: 'B', to: 'O' }, { from: 'O', to: 'C' }, { from: 'B', to: 'A', mark: 1 }, { from: 'A', to: 'C', mark: 1 },
    { from: 'A', to: 'D' }, { from: 'C', to: 'D' }, { from: 'A', to: 'O', dashed: true },
  ],
  circles: [{ center: 'O', r: 2.12 }],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }, { at: 'C', from: 'A', to: 'B' }, { at: 'O', from: 'B', to: 'A' }],
}
/** الشكل نفسه للكبس: الضلعان الكاملان [BC] و [BD] مرسومان */
const ISOP: Figure = {
  points: ISO.points,
  segments: [
    { from: 'B', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'D', color: '#c0392b' },
    { from: 'B', to: 'O' }, { from: 'B', to: 'A' }, { from: 'A', to: 'O', color: '#2b4fb8' },
  ],
  circles: ISO.circles,
}

/** المسألة الثانية: دائرة (O, 6) ، AE = 8 مماس في A ، OF = 10 ، FD = 8 ، (MN) ⊥ (AE) */
const TAN: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 6, y: 0, at: 'e' },
    { id: 'B', x: -6, y: 0, at: 'nw' },
    { id: 'F', x: -10, y: 0, at: 'w' },
    { id: 'D', x: -3.6, y: -4.8, at: 'sw' },
    { id: 'E', x: 6, y: 8, at: 'ne' },
    { id: 'N', x: 3.6, y: 4.8, at: 'nw' },
    { id: 'M', x: 6, y: 4.8, at: 'e' },
  ],
  segments: [
    { from: 'F', to: 'B' }, { from: 'B', to: 'O' }, { from: 'O', to: 'A' },
    { from: 'A', to: 'M' }, { from: 'M', to: 'E' },
    { from: 'E', to: 'N' }, { from: 'N', to: 'O' }, { from: 'O', to: 'D' },
    { from: 'F', to: 'D' }, { from: 'N', to: 'M' }, { from: 'F', to: 'E', dashed: true },
  ],
  circles: [{ center: 'O', r: 6 }],
  angles: [
    { at: 'M', from: 'E', to: 'N', right: true },
    { at: 'A', from: 'O', to: 'E', right: true },
    { at: 'D', from: 'O', to: 'F' },
  ],
}
/** الشكل نفسه للكبس: الضلعان الكاملان [EO] و [EA] مرسومان */
const TANP: Figure = {
  points: TAN.points,
  segments: [
    { from: 'E', to: 'O' }, { from: 'E', to: 'A', label: '8' }, { from: 'O', to: 'A', label: '6', color: '#c0392b' },
    { from: 'E', to: 'N' }, { from: 'E', to: 'M' }, { from: 'N', to: 'M', color: '#2b4fb8' },
  ],
  circles: TAN.circles,
  angles: [{ at: 'M', from: 'E', to: 'N', right: true }, { at: 'A', from: 'O', to: 'E', right: true }],
}

// ---------- المستقيمان في المسألة الأولى ----------
const LD = { eq: '$d: y = x$', m: 1, c: 0 }
const LDelta = { eq: '$Δ: y = −x + 4$', m: -1, c: 4 }
const G1 = { lines: [LD, LDelta], points: [{ x: 0, y: 0, label: 'O' }, { x: 4, y: 0, label: 'B' }, { x: 2, y: 2, label: 'N' }, { x: 2, y: 0, label: 'M' }] }

export const paper_2019_hasakah: Paper = {
  id: '2019-hasakah',
  year: 2019,
  label: 'دورة 2019 — الحسكة',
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
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'mcq',
              page: 67,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الحسكة' },
              q: 'السطح الكروي ذو المركز $O$ ونصف القطر $R$ هو مجموعة نقاط الفراغ $M$ التي تحقق:',
              options: ['$OM < R$', '$OM = R$', '$OM > R$'],
              answer: 1,
              why: 'نقاط السطح الكروي كلها على بعد $R$ من المركز، أما $OM < R$ فنقاط داخل الكرة.',
              explain: { kind: 'lines', lines: ['السطح الكروي: $OM = R$', 'المجسم الكروي (الكرة): $OM ≤ R$', '$OM > R$ : نقاط خارج الكرة'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 2',
          marks: 15,
          lessons: ['geo-3-1'],
          items: [
            {
              kind: 'mcq',
              page: 45,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الحسكة' },
              q: 'المستقيم $d$ يمسّ الدائرة $C$ التي مركزها $O$ ونصف قطرها $R = 6$ فإن بعد مركز الدائرة عن المستقيم $d$ :',
              options: ['يساوي $6$', 'أقل من $6$', 'أكبر من $6$'],
              answer: 0,
              why: 'المماس يبعد عن المركز مسافة نصف القطر تماماً؛ أقل من $6$ يعني مستقيماً قاطعاً، وأكبر يعني مستقيماً خارج الدائرة.',
              explain: { kind: 'lines', lines: ['البعد $< R$ : المستقيم يقطع الدائرة في نقطتين', 'البعد $> R$ : لا يلاقيها', 'البعد $= R$ : مماس ← البعد $= 6$'] },
            },
          ],
        },
        {
          title: 'السؤال الأول — 3',
          marks: 15,
          lessons: ['alg-5-1', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 80,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الحسكة' },
              q: 'إذا كان التابع $f: x ↦ √x$ فإن صورة العدد $8$ وفق $f$ تساوي:',
              options: ['$2√2$', '$2√3$', '$4$'],
              answer: 0,
              why: 'صورة $8$ هي $√8$ ، و $8 = 4 × 2$',
              explain: { kind: 'sqrt', c: 8 },
            },
          ],
        },
        {
          title: 'السؤال الأول — 4',
          marks: 15,
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 30,
              mark: 15,
              exam: { year: 2019, q: 'س1 – الحسكة' },
              q: 'ثلث العدد $9³$ يساوي:',
              options: ['$3⁴$', '$9$', '$3⁵$'],
              answer: 2,
              why: '$9³ = (3²)³ = 3⁶$ ، وثلثه $3⁶ ÷ 3 = 3⁵$',
              explain: { kind: 'lines', lines: ['$9³ = (3²)³ = 3⁶$', 'الثلث: $3⁶ ÷ 3¹ = 3⁶⁻¹$', '$= 3⁵$'] },
            },
          ],
        },
      ],
    },

    // ================= أولاً — السؤال الثاني =================
    {
      title: 'أولاً — السؤال الثاني: في الشكل المرسوم جانباً ضع كلمة صح أمام العبارة الصحيحة وكلمة غلط أمام العبارة المغلوطة (40 درجة)',
      questions: [
        {
          title: 'السؤال الثاني — 1',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              exam: { year: 2019, q: 'س2 – الحسكة' },
              figure: BOX,
              q: '$ABCDEFGH$ متوازي مستطيلات قاعدته $ABCD$ مربع طول ضلعه $AB = 2$ وارتفاعه $AE = 1$\nالحرف $HE$ يوازي الوجه $(BCGF)$',
              answer: true,
              why: '$(HE) ∥ (AD) ∥ (BC)$ ، و $(BC)$ مستقيم من الوجه $(BCGF)$',
              explain: { kind: 'figure', figure: BOX, steps: [{ text: '$(HE) ∥ (BC)$ (حرفان متقابلان في الوجه $EHCB$)', hl: ['EH', 'BC'] }, { text: '$(BC)$ محتوى في الوجه $(BCGF)$', hl: ['BC', 'CG', 'GF', 'FB'] }], result: 'المستقيم الموازي لمستقيم من مستوٍ يوازي المستوي: صح' },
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
              page: 63,
              exam: { year: 2019, q: 'س2 – الحسكة' },
              figure: BOX,
              q: 'في الشكل السابق: طول الوتر $AC$ يساوي $2$',
              answer: false,
              why: '$AC$ قطر المربع $ABCD$ : $AC = 2√2$',
              explain: { kind: 'lines', lines: ['المثلث $ABC$ قائم في $B$', '$AC² = 2² + 2² = 8$', '$AC = √8 = 2√2 ≠ 2$ ← غلط'] },
            },
          ],
        },
        {
          title: 'السؤال الثاني — 3',
          marks: 10,
          lessons: ['geo-4-1', 'geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 72,
              exam: { year: 2019, q: 'س2 – الحسكة' },
              figure: BOX,
              q: 'في الشكل السابق: الشكل $EACG$ مربع.',
              answer: false,
              why: '$EACG$ مستطيل بعداه $AE = 1$ و $AC = 2√2$ ، والبعدان غير متساويين.',
              explain: { kind: 'figure', figure: BOX, steps: [{ text: '$AE = CG = 1$ ارتفاع', hl: ['AE', 'CG'] }, { text: '$AC = EG = 2√2$ قطر القاعدة', hl: ['AC', 'EG'] }], result: '$1 ≠ 2√2$ ← مستطيل وليس مربعاً: غلط' },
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
              exam: { year: 2019, q: 'س2 – الحسكة' },
              figure: BOX,
              q: 'في الشكل السابق: $EF$ يوازي $BC$',
              answer: false,
              why: '$(EF) ∥ (AB)$ ، و $(AB) ⊥ (BC)$ ، فـ $(EF)$ لا يوازي $(BC)$',
              explain: { kind: 'figure', figure: BOX, steps: [{ text: '$(EF) ∥ (AB)$', hl: ['FE', 'AB'] }, { text: '$(AB) ⊥ (BC)$ في المربع', hl: ['AB', 'BC'] }], result: '$(EF)$ عمودي على $(BC)$ اتجاهاً، لا يوازيه: غلط' },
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
          lessons: ['alg-1-2', 'geo-1-2', 'alg-1-3'],
          items: [
            {
              kind: 'exercise',
              page: 11,
              exam: { year: 2019, q: 'التمرين الأول – الحسكة' },
              figure: RT,
              q: '$ABC$ مثلث قائم في $B$ ، فيه $AB = 341$ و $BC = 165$ ، المطلوب:\n1) أوجد القاسم المشترك الأكبر للعددين $165$ , $341$\n2) أوجد $tan(CÂB)$ واكتبه بشكل كسر مختزل.',
              parts: [
                {
                  q: 'أوجد القاسم المشترك الأكبر للعددين $165$ , $341$',
                  steps: [
                    {
                      q: 'الخطوة الأولى من خوارزمية إقليدس:',
                      choices: ['$341 = 2 × 165 + 11$', '$341 = 2 × 165 + 1$', '$165 = 2 × 341 + 11$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$2 × 165 = 330$ و $341 − 330 = 11$',
                      explain: { kind: 'euclid', a: 341, b: 165 },
                    },
                    {
                      q: '$GCD(341, 165) = $',
                      choices: ['$11$', '$15$', '$1$', '$33$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'آخر باقٍ غير معدوم في خوارزمية إقليدس.',
                      explain: { kind: 'lines', lines: ['$341 = 2 × 165 + 11$', '$165 = 15 × 11 + 0$', '$GCD(341, 165) = 11$'] },
                    },
                  ],
                },
                {
                  q: 'أوجد $tan(CÂB)$ واكتبه بشكل كسر مختزل.',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $B$ :',
                      choices: ['$tan(CÂB) = BC/AB$', '$tan(CÂB) = AB/BC$', '$tan(CÂB) = BC/AC$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الظل = المقابل ÷ المجاور.',
                      explain: { kind: 'figure', figure: RT, steps: [{ text: 'المقابل للزاوية $A$ : $BC$', hl: ['∠BAC', 'BC'] }, { text: 'المجاور للزاوية $A$ : $AB$', hl: ['AB'] }], result: '$tan(CÂB) = BC/AB$' },
                    },
                    {
                      q: '$tan(CÂB) = 165/341 = $',
                      choices: ['$15/31$', '$31/15$', '$15/41$', '$5/11$'],
                      answer: 0,
                      mark: 25,
                      tag: 'result',
                      why: 'نقسم البسط والمقام على القاسم المشترك الأكبر $11$',
                      explain: { kind: 'reduce', n: 165, d: 341 },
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
          lessons: ['alg-3-3', 'alg-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 55,
              exam: { year: 2019, q: 'التمرين الثاني – الحسكة' },
              q: '1- حلّ المتراجحة $2x − 1 ≥ 5$ ، ومثّل حلولها على مستقيم الأعداد.\n2- اكتب العدد $(7⁵ × 7³)/7⁴$ بالصيغة $7ⁿ$',
              parts: [
                {
                  q: 'حلّ المتراجحة $2x − 1 ≥ 5$ ، ومثّل حلولها على مستقيم الأعداد.',
                  steps: [
                    {
                      q: 'نضيف $1$ إلى الطرفين:',
                      choices: ['$2x ≥ 6$', '$2x ≥ 4$', '$2x ≤ 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$2x − 1 ≥ 5$', '$2x − 1 + 1 ≥ 5 + 1$', '$2x ≥ 6$'] },
                    },
                    {
                      q: 'الحلول:',
                      choices: ['$x ≥ 3$', '$x ≥ 2$', '$x ≤ 3$', '$x ≥ 12$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نقسم على العدد الموجب $2$ فلا تتغير جهة المتراجحة.',
                      explain: { kind: 'lines', lines: ['$2x ≥ 6$', '$x ≥ 6 ÷ 2$', '$x ≥ 3$'] },
                    },
                  ],
                },
                {
                  q: 'اكتب العدد $(7⁵ × 7³)/7⁴$ بالصيغة $7ⁿ$',
                  steps: [
                    {
                      q: '$7⁵ × 7³ = $',
                      choices: ['$7⁸$', '$7¹⁵$', '$49⁸$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'عند ضرب قوى لأساس واحد نجمع الأسس.',
                      explain: { kind: 'lines', lines: ['$aᵐ × aⁿ = aᵐ⁺ⁿ$', '$7⁵ × 7³ = 7⁵⁺³$', '$= 7⁸$'] },
                    },
                    {
                      q: '$7⁸/7⁴ = $',
                      choices: ['$7⁴$', '$7²$', '$1⁴$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'عند قسمة قوى لأساس واحد نطرح الأسس.',
                      explain: { kind: 'lines', lines: ['$aᵐ/aⁿ = aᵐ⁻ⁿ$', '$7⁸/7⁴ = 7⁸⁻⁴$', '$= 7⁴$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'interval',
              page: 55,
              exam: { year: 2019, q: 'التمرين الثاني – الحسكة' },
              q: 'مثّل حلول المتراجحة $x ≥ 3$ على مستقيم الأعداد.',
              at: 3,
              op: '≥',
              marks: [4, 3, 3],
              lines: ['$2x − 1 ≥ 5$', '$2x ≥ 6$', '$x ≥ 3$'],
              why: 'المتراجحة واسعة $≥$ فالعدد $3$ من الحلول.',
            },
          ],
        },

        // ---------- التمرين الثالث ----------
        {
          title: 'التمرين الثالث',
          marks: 60,
          lessons: ['geo-3-1', 'geo-1-4', 'geo-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              exam: { year: 2019, q: 'التمرين الثالث – الحسكة' },
              figure: ISO,
              q: 'تأمّل الشكل المجاور: $ABC$ مثلث متساوي الساقين مرسوم في دائرة قطرها $BC = 3√2$ و $CD$ مماس للدائرة في $C$\n1- أثبت أن $AB = 3$\n2- احسب قياس القوس $AB$\n3- أثبت أن $CD ∥ AO$ ، واكتب النسب الثلاث للمثلثين $DCB$ , $AOB$ واستنتج طول $CD$',
              parts: [
                {
                  q: 'أثبت أن $AB = 3$',
                  steps: [
                    {
                      q: 'المثلث $ABC$ :',
                      choices: ['قائم في $A$ لأن $∠BAC$ محيطية تقابل نصف دائرة', 'قائم في $B$ لأن $[BC]$ قطر', 'متساوي الأضلاع'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: { kind: 'figure', figure: ISO, steps: [{ text: '$[BC]$ قطر', hl: ['BO', 'OC'] }, { text: '$∠BAC$ محيطية تحصر نصف الدائرة', hl: ['∠BAC'] }], result: '$∠BAC = 90°$' },
                    },
                    {
                      q: 'وهو متساوي الساقين، إذن:',
                      choices: ['$∠B = ∠C = 45°$', '$∠B = ∠C = 60°$', '$∠B = ∠C = 90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'الزاويتان الباقيتان متساويتان ومجموعهما $90°$',
                      explain: { kind: 'lines', lines: ['$∠B + ∠C = 180° − 90° = 90°$', '$∠B = ∠C$', '$∠B = ∠C = 45°$'] },
                    },
                    {
                      q: '$sin(AĈB) = AB/BC$ ، إذن:',
                      choices: ['$AB = 3√2 × √2/2 = 3$', '$AB = 3√2 × 1/2 = 3√2/2$', '$AB = 3√2 ÷ √2/2 = 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$sin 45° = √2/2$ ، و $√2 × √2 = 2$',
                      explain: { kind: 'lines', lines: ['$sin 45° = AB/(3√2)$', '$√2/2 = AB/(3√2)$', '$AB = (3√2 × √2)/2 = 6/2 = 3$'] },
                    },
                  ],
                },
                {
                  q: 'احسب قياس القوس $AB$',
                  steps: [
                    {
                      q: 'قياس القوس $AB$ :',
                      choices: ['$90°$', '$45°$', '$180°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القوس $AB$ تقابله المحيطية $∠ACB = 45°$ ، فقياسه ضعفها.',
                      explain: { kind: 'figure', figure: ISO, steps: [{ text: '$∠ACB = 45°$ محيطية تحصر القوس $AB$', hl: ['∠ACB'] }, { text: 'المركزية $∠BOA$ ضعفها', hl: ['∠BOA'] }], result: 'القوس $AB = 2 × 45° = 90°$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $CD ∥ AO$',
                  steps: [
                    {
                      q: '$(DC) ⊥ (BC)$ لأن:',
                      choices: ['$DC$ مماس، والمماس عمودي على نصف القطر في نقطة التماس', '$DC = 3√2$', '$D$ على امتداد $[BA]$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      explain: { kind: 'figure', figure: ISO, steps: [{ text: '$CD$ مماس في $C$ ، و $[OC]$ نصف قطر', hl: ['CD', 'OC'] }], result: '$(DC) ⊥ (BC)$' },
                    },
                    {
                      q: '$(AO) ⊥ (BC)$ لأن:',
                      choices: ['$[AO]$ متوسط في المثلث المتساوي الساقين $ABC$ فهو ارتفاع أيضاً', '$AO = OC$', '$∠BAC = 90°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'فالمستقيمان $(AO)$ و $(DC)$ عمودان على $(BC)$ ، إذن متوازيان.',
                      explain: { kind: 'figure', figure: ISO, steps: [{ text: '$O$ منتصف $[BC]$ و $AB = AC$', hl: ['AO'] }, { text: 'المتوسط من الرأس في المتساوي الساقين ارتفاع', hl: ['AO', 'BO'] }], result: '$(AO) ⊥ (BC)$ و $(DC) ⊥ (BC)$ ← $(AO) ∥ (DC)$' },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'pick',
              page: 23,
              exam: { year: 2019, q: 'التمرين الثالث – الحسكة' },
              figure: ISOP,
              q: 'في الشكل السابق: اكتب النسب الثلاث للمثلثين $DCB$ , $AOB$ ($(AO) ∥ (DC)$)',
              tasks: ratioTasks(ISOP, 'BOA', 'BCD', 'B', [
                { n: 'BO', d: 'BC', line: '(BC)' },
                { n: 'BA', d: 'BD', line: '(BD)' },
                { n: 'AO', d: 'CD' },
              ], 2),
            },
            {
              kind: 'exercise',
              page: 23,
              exam: { year: 2019, q: 'التمرين الثالث – الحسكة' },
              figure: ISO,
              q: 'في الشكل السابق: استنتج طول $CD$',
              parts: [
                {
                  q: 'استنتج طول $CD$',
                  steps: [
                    {
                      q: 'من $BO/BC = AO/CD$ و $AO = 3√2/2$ (نصف قطر):',
                      choices: ['$1/2 = (3√2/2)/CD$ ، فـ $CD = 3√2$', '$1/2 = CD/(3√2/2)$ ، فـ $CD = 3√2/4$', '$CD = 3$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: '$O$ منتصف $[BC]$ فـ $BO/BC = 1/2$',
                      explain: { kind: 'lines', lines: ['$BO/BC = 1/2$', '$AO/CD = 1/2$ ، $AO = 3√2/2$', '$CD = 2 × 3√2/2 = 3√2$'] },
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
          lessons: ['alg-2-2', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 32,
              exam: { year: 2019, q: 'التمرين الرابع – الحسكة' },
              q: '1- انشر واختزل العبارة: $A = (5t − 2)(t + 1) − (t + 2)(3t − 1)$\n2- حلّل العبارة $B = 2t² − 2t$ إلى جداء عاملين.\n3- حلّ المعادلة $B = 0$',
              parts: [
                {
                  q: 'انشر واختزل العبارة: $A = (5t − 2)(t + 1) − (t + 2)(3t − 1)$',
                  steps: [
                    {
                      q: '$(5t − 2)(t + 1) = $',
                      choices: ['$5t² + 3t − 2$', '$5t² − 3t − 2$', '$5t² + 7t − 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$5t × t + 5t × 1 − 2 × t − 2 × 1$', '$= 5t² + 5t − 2t − 2$', '$= 5t² + 3t − 2$'] },
                    },
                    {
                      q: '$(t + 2)(3t − 1) = $',
                      choices: ['$3t² + 5t − 2$', '$3t² + 7t − 2$', '$3t² − 5t − 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$t × 3t − t × 1 + 2 × 3t − 2 × 1$', '$= 3t² − t + 6t − 2$', '$= 3t² + 5t − 2$'] },
                    },
                    {
                      q: '$A = $',
                      choices: ['$2t² − 2t$', '$2t² + 8t − 4$', '$2t² − 2t − 4$', '$8t² + 8t − 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الناقص أمام القوس الثاني يغيّر إشارات حدوده كلها.',
                      explain: { kind: 'lines', lines: ['$A = 5t² + 3t − 2 − (3t² + 5t − 2)$', '$= 5t² + 3t − 2 − 3t² − 5t + 2$', '$A = 2t² − 2t$'] },
                    },
                  ],
                },
                {
                  q: 'حلّل العبارة $B = 2t² − 2t$ إلى جداء عاملين.',
                  steps: [
                    {
                      q: '$B = $',
                      choices: ['$2t(t − 1)$', '$2t(t − 2)$', '$2(t² − 1)$', '$t(2t − 1)$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'العامل المشترك بين $2t²$ و $2t$ هو $2t$',
                      explain: { kind: 'lines', lines: ['$2t² = 2t × t$', '$2t = 2t × 1$', '$B = 2t(t − 1)$'] },
                    },
                  ],
                },
                {
                  q: 'حلّ المعادلة $B = 0$',
                  steps: [
                    {
                      q: 'حلول المعادلة:',
                      choices: ['$t = 0$ أو $t = 1$', '$t = 2$ أو $t = 1$', '$t = 1$ فقط', '$t = −1$ أو $t = 0$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: { kind: 'lines', lines: ['$2t(t − 1) = 0$', '$2t = 0$ ← $t = 0$', 'أو $t − 1 = 0$ ← $t = 1$'] },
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
          lessons: ['alg-6-1', 'alg-6-2'],
          items: [
            {
              kind: 'tree',
              page: 100,
              exam: { year: 2019, q: 'التمرين الخامس – الحسكة' },
              q: 'المخطط الشجري الآتي يعبّر عن تجربة سحب كرة واحدة فقط من صندوق يحوي $8$ كرات متماثلة، منها $3$ كرات سوداء، و $3$ حمراء، وكرتان بيضاوان.\n1- ارسم التمثيل الشجري على ورقة إجابتك وزوّد فروعها بالاحتمالات الموافقة.',
              tree: [
                { label: '$R$', p: '$3/8$' },
                { label: '$B$', p: '$3/8$' },
                { label: '$W$', p: '$2/8$' },
              ],
              tiles: ['$3/8$', '$2/8$', '$1/3$', '$5/8$'],
              mark: 20,
              why: 'الكرات متماثلة، فاحتمال اللون = عدد كراته ÷ $8$ ، والألوان ليست متساوية الاحتمال.',
              explain: { kind: 'lines', lines: ['الكرات $8$ متماثلة: احتمال اللون = عدد كراته ÷ $8$', 'الحمراء $R$ : $3$ كرات ⇒ $3/8$', 'السوداء $B$ : $3$ كرات ⇒ $3/8$', 'البيضاء $W$ : كرتان ⇒ $2/8$', 'تحقّق: $3/8 + 3/8 + 2/8 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 100,
              exam: { year: 2019, q: 'التمرين الخامس – الحسكة' },
              q: 'صندوق يحوي $8$ كرات متماثلة، منها $3$ كرات سوداء، و $3$ حمراء، وكرتان بيضاوان، نسحب كرة واحدة، والمطلوب:\n2- إذا كان $R$ حدث سحب كرة حمراء، احسب $P(R̄)$\n3- إذا كان $C$ حدث سحب كرة حمراء أو سوداء احسب $P(C)$',
              parts: [
                {
                  q: 'إذا كان $R$ حدث سحب كرة حمراء، احسب $P(R̄)$',
                  steps: [
                    {
                      q: '$P(R̄) = $',
                      choices: ['$1 − 3/8 = 5/8$', '$3/8$', '$1 + 3/8 = 11/8$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: '$R̄$ هو الحدث المعاكس لـ $R$ : $P(R̄) = 1 − P(R)$',
                      explain: { kind: 'lines', lines: ['$P(R) = 3/8$', '$P(R̄) = 1 − 3/8$', '$= 5/8$'] },
                    },
                  ],
                },
                {
                  q: 'إذا كان $C$ حدث سحب كرة حمراء أو سوداء احسب $P(C)$',
                  steps: [
                    {
                      q: 'الحدثان «حمراء» و «سوداء» متنافيان، إذن:',
                      choices: ['$P(C) = P(R) + P(B)$', '$P(C) = P(R) × P(B)$', '$P(C) = 1 − P(R)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'احتمال اجتماع حدثين متنافيين هو مجموع احتماليهما.',
                      explain: { kind: 'lines', lines: ['لا يمكن أن تكون الكرة حمراء وسوداء معاً', 'فالحدثان متنافيان', '$P(C) = P(R) + P(B)$'] },
                    },
                    {
                      q: '$P(C) = $',
                      choices: ['$3/8 + 3/8 = 6/8$', '$3/8 × 3/8 = 9/64$', '$3/8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$P(C) = 3/8 + 3/8$', '$= 6/8$', 'تحقّق: $C$ معاكس $W$ ، و $1 − 2/8 = 6/8$'] },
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
          lessons: ['alg-4-1', 'alg-4-3', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 64,
              exam: { year: 2019, q: 'المسألة الأولى – الحسكة' },
              q: 'لتكن جملة المعادلتين:\n$d: y = x$\n$Δ: y = −x + 4$\nوالمطلوب:\n1) حلّ جملة المعادلتين جبرياً.\n2) أوجد إحداثيات النقطة $B$ نقطة تقاطع $Δ$ مع محور الفواصل.',
              parts: [
                {
                  q: 'حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'نعوّض $y = x$ في المعادلة الثانية:',
                      choices: ['$x = −x + 4$ ، أي $2x = 4$', '$x = x + 4$', '$−x = x + 4$ ، أي $x = −2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$y = x$', 'في $y = −x + 4$ : $x = −x + 4$', '$2x = 4$'] },
                    },
                    {
                      q: 'الحل المشترك:',
                      choices: ['$(2, 2)$', '$(4, 0)$', '$(−2, −2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$x = 2$', '$y = x = 2$', 'الحل $(2, 2)$'] },
                    },
                  ],
                },
                {
                  q: 'أوجد إحداثيات النقطة $B$ نقطة تقاطع $Δ$ مع محور الفواصل.',
                  steps: [
                    {
                      q: 'على محور الفواصل:',
                      choices: ['نعوّض $y = 0$ في معادلة $Δ$', 'نعوّض $x = 0$ في معادلة $Δ$', 'نعوّض $y = x$ في معادلة $Δ$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'ترتيب كل نقطة من محور الفواصل يساوي $0$',
                      explain: { kind: 'lines', lines: ['$B$ من محور الفواصل ← $y = 0$', 'نعوّض في $y = −x + 4$'] },
                    },
                    {
                      q: '$B$ :',
                      choices: ['$B(4, 0)$', '$B(0, 4)$', '$B(−4, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$0 = −x + 4$', '$x = 4$', '$B(4, 0)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 71,
              exam: { year: 2019, q: 'المسألة الأولى – الحسكة' },
              q: 'في معلم متجانس ارسم كلاً من المستقيمين $Δ$ و $d$ واكتب إحداثيات $N$ نقطة تقاطع المستقيمين.',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = −x + 4$',
                  line: LDelta,
                  mark: 10,
                  why: 'يمر بالنقطتين $(0, 4)$ و $B(4, 0)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 4$', '$x = 4$ ⇒ $y = 0$'], graph: { lines: [LDelta], points: [{ x: 0, y: 4 }, { x: 4, y: 0, label: 'B' }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y = x$',
                  line: LD,
                  mark: 10,
                  why: 'يمر بالمبدأ $(0, 0)$ وبالنقطة $(1, 1)$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 1$'], graph: { lines: [LD], points: [{ x: 0, y: 0, label: 'O' }, { x: 1, y: 1 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن $N$ نقطة تقاطع المستقيمين.',
                  x: 2,
                  y: 2,
                  label: 'N',
                  mark: 10,
                  why: 'نقطة التقاطع هي الحل المشترك $(2, 2)$',
                  explain: { kind: 'graph', graph: { lines: [LD, LDelta] }, meet: [2, 2], result: '$N(2, 2)$' },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 9,
              exam: { year: 2019, q: 'المسألة الأولى – الحسكة' },
              graph: G1,
              q: 'في الشكل السابق:\n4) احسب $tan NÔB$ ، واستنتج قياس $NÔB$\n5) أثبت أن المستقيمين $Δ$ و $d$ متعامدان.',
              parts: [
                {
                  q: 'احسب $tan NÔB$ ، واستنتج قياس $NÔB$',
                  steps: [
                    {
                      q: 'لتكن $M(2, 0)$ المسقط القائم لـ $N$ على محور الفواصل، في المثلث $OMN$ القائم في $M$ :',
                      choices: ['$tan NÔB = NM/OM = 2/2 = 1$', '$tan NÔB = OM/ON$', '$tan NÔB = NM/OB = 2/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الظل = المقابل ÷ المجاور في المثلث القائم $OMN$',
                      explain: { kind: 'graph', graph: G1, guides: [{ x: 2, y: 2 }], steps: ['$M(2, 0)$ مسقط $N$', 'المقابل $NM = 2$ ، المجاور $OM = 2$'], result: '$tan NÔB = 2/2 = 1$' },
                    },
                    {
                      q: '$NÔB = $',
                      choices: ['$45°$', '$60°$', '$30°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$tan 45° = 1$',
                      explain: { kind: 'lines', lines: ['$tan NÔB = 1$', '$tan 45° = 1$', '$NÔB = 45°$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن المستقيمين $Δ$ و $d$ متعامدان.',
                  steps: [
                    {
                      q: 'في المثلث $NMB$ القائم في $M$ : $MB = 4 − 2 = 2$ و $NM = 2$ ، إذن:',
                      choices: ['$tan NB̂O = 2/2 = 1$ ، أي $NB̂O = 45°$', '$NB̂O = 90°$', '$tan NB̂O = 2/4$ ، أي $NB̂O = 30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      explain: { kind: 'lines', lines: ['$MB = OB − OM = 4 − 2 = 2$', '$tan NB̂O = NM/MB = 2/2 = 1$', '$NB̂O = 45°$'] },
                    },
                    {
                      q: 'في المثلث $ONB$ :',
                      choices: ['$∠ONB = 180° − (45° + 45°) = 90°$ ، فـ $d ⊥ Δ$', '$∠ONB = 45°$', '$∠ONB = 180° − 45° = 135°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'مجموع زوايا المثلث $180°$ ، و $(ON) = d$ و $(NB) = Δ$',
                      explain: { kind: 'graph', graph: G1, steps: ['$NÔB = 45°$ و $NB̂O = 45°$', '$∠ONB = 180° − 90° = 90°$'], result: '$d ⊥ Δ$' },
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
              exam: { year: 2019, q: 'المسألة الثانية – الحسكة' },
              figure: TAN,
              q: 'في الشكل المرسوم جانباً: دائرة مركزها $O$ ونصف قطرها $6$ ، $AE$ مماس لها في $A$ و $AE = 8$ و $OF = 10$ ، $FD = 8$ ، و $MN$ يعامد $AE$ ، والمطلوب:\n1- احسب طول $OE$ ثم استنتج طول $NE$\n2- أثبت أن $MN ∥ OA$ ، ثم اكتب النسب الثلاث في المثلثين $AOE$ و $MNE$\n3- أثبت أن $FD$ مماس للدائرة في $D$\n4- أثبت أن $A$ , $E$ , $F$ , $D$ تقع على دائرة واحدة عيّن مركزها.',
              parts: [
                {
                  q: 'احسب طول $OE$ ثم استنتج طول $NE$',
                  steps: [
                    {
                      q: 'المثلث $OAE$ قائم في $A$ ($AE$ مماس)، وحسب فيثاغورث:',
                      choices: ['$OE² = 6² + 8² = 100$', '$OE² = 8² − 6² = 28$', '$OE = 6 + 8 = 14$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: 'المماس $AE$ عمودي على نصف القطر $OA$', hl: ['∠OAE'] }, { text: '$OE² = OA² + AE² = 36 + 64$', hl: ['OA', 'AM', 'ME'] }], result: '$OE² = 100$' },
                    },
                    {
                      q: '$OE = $',
                      choices: ['$10$', '$100$', '$14$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$OE = √100 = 10$'] },
                    },
                    {
                      q: '$NE = $',
                      choices: ['$NE = OE − ON = 10 − 6 = 4$', '$NE = 10 − 8 = 2$', '$NE = 6$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$N$ على الدائرة وعلى $[OE]$ ، فـ $ON$ نصف قطر.',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$ON = 6$ نصف قطر', hl: ['NO'] }, { text: '$NE = OE − ON$', hl: ['EN'] }], result: '$NE = 10 − 6 = 4$' },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $MN ∥ OA$',
                  steps: [
                    {
                      q: '$(OA) ⊥ (AE)$ و $(MN) ⊥ (AE)$ لأن:',
                      choices: ['$AE$ مماس في $A$ فهو عمودي على نصف القطر، و $(MN) ⊥ (AE)$ فرضاً', '$OA = 6$ و $NE = 4$', '$N$ على الدائرة'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$(OA) ⊥ (AE)$ : المماس عمودي على نصف القطر', hl: ['OA', '∠OAE'] }, { text: '$(MN) ⊥ (AE)$ فرضاً', hl: ['NM', '∠EMN'] }] },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$(MN) ∥ (OA)$ لأنهما عمودان على مستقيم واحد', '$(MN) ⊥ (OA)$', '$MN = OA$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['مستقيمان عموديان على المستقيم نفسه $(AE)$', 'فهما متوازيان', '$(MN) ∥ (OA)$'] },
                    },
                  ],
                },
              ],
            },
            {
              kind: 'pick',
              page: 23,
              exam: { year: 2019, q: 'المسألة الثانية – الحسكة' },
              figure: TANP,
              q: 'في الشكل السابق: اكتب النسب الثلاث في المثلثين $AOE$ و $MNE$',
              tasks: ratioTasks(TANP, 'ENM', 'EOA', 'E', [
                { n: 'EN', d: 'EO', line: '(EO)' },
                { n: 'EM', d: 'EA', line: '(EA)' },
                { n: 'NM', d: 'OA' },
              ]),
            },
            {
              kind: 'exercise',
              page: 45,
              exam: { year: 2019, q: 'المسألة الثانية – الحسكة' },
              figure: TAN,
              q: 'في الشكل السابق:\n3- أثبت أن $FD$ مماس للدائرة في $D$\n4- أثبت أن $A$ , $E$ , $F$ , $D$ تقع على دائرة واحدة عيّن مركزها.',
              parts: [
                {
                  q: 'أثبت أن $FD$ مماس للدائرة في $D$',
                  steps: [
                    {
                      q: 'في المثلث $OFD$ : $OD = 6$ (نصف قطر) و $FD = 8$ و $OF = 10$',
                      choices: ['$OD² + FD² = 36 + 64 = 100 = OF²$', '$OD + FD = 14 ≠ OF$', '$OF² − FD² = 100 − 64 = 6$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      explain: { kind: 'lines', lines: ['$OF² = 10² = 100$', '$OD² + FD² = 6² + 8² = 36 + 64 = 100$', '$OF² = OD² + FD²$'] },
                    },
                    {
                      q: 'حسب عكس مبرهنة فيثاغورث:',
                      choices: ['المثلث $OFD$ قائم في $D$', 'المثلث $OFD$ قائم في $O$', 'المثلث $OFD$ قائم في $F$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية القائمة تقابل الضلع الأطول $[OF]$',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$[OF]$ الضلع الأطول', hl: ['FB', 'BO'] }, { text: 'الزاوية المقابلة له عند $D$', hl: ['∠ODF'] }], result: '$∠ODF = 90°$' },
                    },
                    {
                      q: 'إذن:',
                      choices: ['$(FD) ⊥ (OD)$ في نقطة الدائرة $D$ ، فـ $FD$ مماس للدائرة في $D$', '$FD$ قاطع للدائرة', '$FD$ قطر'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'المستقيم العمودي على نصف القطر في طرفه الواقع على الدائرة مماس لها.',
                      explain: { kind: 'lines', lines: ['$∠ODF = 90°$', '$D$ نقطة من الدائرة', '$FD$ مماس للدائرة في $D$'] },
                    },
                  ],
                },
                {
                  q: 'أثبت أن $A$ , $E$ , $F$ , $D$ تقع على دائرة واحدة عيّن مركزها.',
                  steps: [
                    {
                      q: 'الزاويتان $∠FAE$ و $∠FDE$ :',
                      choices: ['قائمتان، وتقابلان $[EF]$', 'متساويتان لأنهما محيطيتان في الدائرة $(O)$', 'متكاملتان لأن $OA = OD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$F$ ، $O$ ، $A$ على استقامة واحدة، وكذلك $E$ ، $O$ ، $D$ ، والمماسان عموديان على نصفي القطر.',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$∠FAE = 90°$ ($AE$ مماس)', hl: ['∠OAE'] }, { text: '$∠FDE = 90°$ ($FD$ مماس)', hl: ['∠ODF'] }], result: 'الرأسان $A$ و $D$ يريان $[EF]$ بزاوية قائمة' },
                    },
                    {
                      q: 'إذن:',
                      choices: ['النقاط الأربع على الدائرة التي قطرها $[EF]$', 'النقاط الأربع على الدائرة $(O)$', 'لا تقع على دائرة واحدة'],
                      answer: 0,
                      mark: 4,
                      tag: 'result',
                      explain: { kind: 'lines', lines: ['$A$ و $D$ على الدائرة التي قطرها $[EF]$', '$E$ و $F$ طرفا القطر', 'فالنقاط الأربع على دائرة واحدة'] },
                    },
                    {
                      q: 'مركزها:',
                      choices: ['منتصف القطعة $[EF]$', 'النقطة $O$', 'منتصف القطعة $[AD]$'],
                      answer: 0,
                      mark: 8,
                      tag: 'result',
                      why: 'مركز الدائرة منتصف قطرها $[EF]$',
                      explain: { kind: 'figure', figure: TAN, steps: [{ text: '$[EF]$ قطر الدائرة المارة بالنقاط الأربع', hl: ['FE'] }], result: 'المركز منتصف $[EF]$', hl: ['FE'] },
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
