import type { Paper } from '../paper'
import type { Explain, Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة طرطوس (أسئلة دورات 2018–2021، PDF ص 53–56). لا يوجد سلّم رسمي للبنود: درجات الخطوات تقديرية.

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100
const L = (...lines: string[]): Explain => ({ kind: 'lines', lines })
const F = (figure: Figure, steps: [string, string[]?][], result?: string): Explain => ({
  kind: 'figure',
  figure,
  steps: steps.map(([text, hl]) => (hl ? { text, hl } : { text })),
  ...(result ? { result } : {}),
})

/** إهليلج (دائرة القاعدة بالمنظور) من نقاط مخفية id0 … id31 (من درس المجسمات geo-4-1). back = النصف الخلفي متقطّع */
function ellipse(id: string, cx: number, cy: number, rx: number, ry: number, back = true) {
  const n = 32
  const points: Pt[] = []
  const segments: Sg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${id}${i}`, x: r2(cx + rx * Math.cos(t)), y: r2(cy + ry * Math.sin(t)), hide: true })
    segments.push({ from: `${id}${i}`, to: `${id}${(i + 1) % n}`, dashed: back && Math.sin((2 * Math.PI * (i + 0.5)) / n) > 0 })
  }
  return { points, segments }
}

/** السؤال الثاني: أسطوانة دورانية بداخلها مخروط دوراني رأسه O ، مشتركان بالقاعدة (مركزها O′) والارتفاع h */
const cb = ellipse('b', 0, 0, 3, 0.8)
const ct = ellipse('t', 0, 5, 3, 0.8, false)
const cyl: Figure = {
  points: [
    ...cb.points,
    ...ct.points,
    { id: 'O', x: 0, y: 5, at: 'n' },
    { id: 'Q', x: 0, y: 0, label: 'O′', at: 'w' },
    { id: 'M', x: 2.4, y: -0.48, at: 'se' },
  ],
  segments: [
    ...cb.segments,
    ...ct.segments,
    { from: 'b0', to: 't0' },
    { from: 'b16', to: 't16' },
    { from: 'O', to: 'Q', dashed: true, label: 'h' },
    { from: 'Q', to: 'M', dashed: true, label: 'r' },
    { from: 'O', to: 'M', dashed: true },
    { from: 'O', to: 'b16', dashed: true },
    { from: 'O', to: 'b0', dashed: true },
  ],
  angles: [{ at: 'Q', from: 'O', to: 'M', right: true }],
}

/** التمرين الثاني: [BF] و [AC] تتقاطعان في M ، (FC) ∥ (AB) ، MA = 4 ، MC = 2 ، MB = 6 ، AB = 9/2 */
const f2: Figure = {
  points: [
    { id: 'M', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'C', x: 2, y: 0, at: 'e' },
    { id: 'B', x: -3.97, y: 4.5, at: 'n' },
    { id: 'F', x: 1.98, y: -2.25, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'M', label: '4' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'B', to: 'M', label: '6' },
    { from: 'M', to: 'F' },
    { from: 'A', to: 'B', label: '9/2' },
    { from: 'C', to: 'F' },
  ],
}

/** التمرين الثالث: المربع ABCD ضلعه √2 والدائرة المارة برؤوسه */
const sq: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 1.41, y: 0, at: 'se' },
    { id: 'C', x: 1.41, y: 1.41, at: 'ne' },
    { id: 'D', x: 0, y: 1.41, at: 'nw' },
    { id: 'K', x: 0.71, y: 0.71, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '√2' },
    { from: 'B', to: 'C', label: '√2' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'K', dashed: true },
    { from: 'K', to: 'C', dashed: true },
  ],
  circles: [{ center: 'K', r: 1, dashed: true }],
  angles: [{ at: 'B', from: 'A', to: 'C', right: true }],
}

/** التمرين الرابع (من درس النسب المثلثية geo-1-2): ABC قائم في C ، و CD يعامد AB */
const f4: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 12, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 5, at: 'n' },
    { id: 'D', x: 1.78, y: 4.26, at: 'ne' },
  ],
  segments: [
    { from: 'C', to: 'A' },
    { from: 'C', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'B' },
    { from: 'C', to: 'D' },
  ],
  angles: [
    { at: 'C', from: 'B', to: 'A', right: true },
    { at: 'D', from: 'C', to: 'B', right: true },
    { at: 'A', from: 'C', to: 'B' },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

/** المسألة الثانية: دائرة مركزها M نصف قطرها 3 ، [AB] قطر، (FN) و (FB) مماسان ، BF = 4 ، I تقاطع (MF) و (NB) */
const p2: Figure = {
  points: [
    { id: 'M', x: 0, y: 0, at: 'w' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: 0, y: -3, at: 's' },
    { id: 'F', x: 4, y: -3, at: 'se' },
    { id: 'N', x: 2.88, y: 0.84, at: 'ne' },
    { id: 'I', x: 1.44, y: -1.08, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'M' },
    { from: 'M', to: 'B', label: '3' },
    { from: 'B', to: 'F', label: '4' },
    { from: 'F', to: 'N' },
    { from: 'A', to: 'N' },
    { from: 'N', to: 'I' },
    { from: 'I', to: 'B' },
    { from: 'M', to: 'I' },
    { from: 'I', to: 'F' },
    { from: 'M', to: 'N' },
  ],
  circles: [{ center: 'M', r: 3 }],
  angles: [
    { at: 'B', from: 'M', to: 'F', right: true },
    { at: 'N', from: 'M', to: 'F', right: true },
    { at: 'N', from: 'A', to: 'I' },
    { at: 'B', from: 'F', to: 'N' },
    { at: 'A', from: 'N', to: 'B' },
    { at: 'F', from: 'N', to: 'M' },
    { at: 'F', from: 'M', to: 'B' },
  ],
}

export const paper_2019_tartus: Paper = {
  id: '2019-tartus',
  year: 2019,
  label: 'دورة 2019 — طرطوس',
  minutes: 120,
  total: 600,
  note: 'درجات الأسئلة من ترويسة الورقة (60 + 40 + 5 × 60 + 2 × 100)، أما درجات الخطوات داخل كل تمرين ومسألة فتقديرية على نمط السلّم؛ لا يوجد سلّم رسمي لهذه الورقة.',
  parts: [
    {
      title: 'أولاً — السؤال الأول (60 درجة): في كلٍّ مما يأتي إجابة صحيحة واحدة من بين ثلاث إجابات مقترحة، اكتبها',
      questions: [
        {
          title: 'السؤال 1',
          marks: 15,
          lessons: ['alg-1-3'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 14,
              q: 'أحد الكسور التالية كسر مختزل هو:',
              options: ['$11/33$', '$15/33$', '$11/31$'],
              answer: 2,
              why: 'الكسر مختزل إذا كان $GCD$ حدّيه يساوي $1$',
              explain: L('$11/33$ : $GCD(11, 33) = 11$ ، ليس مختزلاً', '$15/33$ : $GCD(15, 33) = 3$ ، ليس مختزلاً', '$11/31$ : $GCD(11, 31) = 1$ ، مختزل'),
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 15,
          lessons: ['alg-3-3'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 54,
              q: 'أحد حلول المتراجحة $2(x − 1) ≤ 5$ هو العدد:',
              options: ['$5$', '$4$', '$−4$'],
              answer: 2,
              why: 'حلول المتراجحة $x ≤ 7/2$ ، و $5$ و $4$ أكبر من $3.5$',
              explain: { kind: 'numberLine', at: 3.5, op: '≤', atText: '$7/2$', lines: ['$2(x − 1) ≤ 5$', '$2x − 2 ≤ 5$', '$2x ≤ 7$', '$x ≤ 7/2$ ، والعدد $−4$ منها'] },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 15,
          lessons: ['alg-5-1'],
          items: [
            {
              kind: 'mcq',
              mark: 15,
              page: 81,
              q: 'إذا كان $f(x) = (x − 1)²$ فإن $f(0)$ يساوي:',
              options: ['$0$', '$1$', '$−1$'],
              answer: 1,
              why: '$(−1)² = 1$ وليس $−1$',
              explain: L('$f(0) = (0 − 1)²$', '$= (−1)²$', '$= 1$'),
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
              mark: 15,
              page: 52,
              q: '$AB$ ضلع في المخمس المنتظم $ABCDE$ والذي مركزه $O$ فإن قياس $AÔB$ يساوي:',
              options: ['$72°$', '$75°$', '$60°$'],
              answer: 0,
              why: 'الزاوية المركزية في المضلع المنتظم ذي $n$ ضلعاً: $360°/n$',
              explain: L('المخمس له $5$ أضلاع ← $n = 5$', '$AÔB = 360°/5$', '$AÔB = 72°$'),
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني (40 درجة): تأمّل الشكل المجاور: أسطوانة دورانية بداخلها مخروط دوراني مشتركان بالقاعدة ولهما الارتفاع نفسه، ثم ضع كلمة «صح» أمام العبارة الصحيحة وكلمة «غلط» أمام العبارة المغلوطة في كلٍّ مما يأتي',
      questions: [
        {
          title: 'العبارة 1',
          marks: 10,
          lessons: ['geo-4-3'],
          items: [
            {
              kind: 'tf',
              page: 71,
              figure: cyl,
              q: 'مقطع الأسطوانة بمستوٍ يوازي قاعدتها هو دائرة.',
              answer: true,
              why: 'مقطع أسطوانة دورانية بمستوٍ يوازي قاعدتها دائرة تطابق القاعدة.',
              explain: L('المستوي يوازي القاعدة', 'كل نقطة من المقطع على بعد $r$ من المحور', 'المقطع دائرة نصف قطرها $r$ ، فالعبارة صح'),
            },
          ],
        },
        {
          title: 'العبارة 2',
          marks: 10,
          lessons: ['geo-4-1', 'geo-1-2'],
          items: [
            {
              kind: 'tf',
              page: 64,
              figure: cyl,
              q: 'في المثلث $OO′M$ يكون $OM = h + r$',
              answer: false,
              why: 'المثلث $OO′M$ قائم في $O′$ ، فنستعمل فيثاغورث لا الجمع.',
              explain: F(cyl, [['$OO′M$ قائم في $O′$', ['∠OQM']], ['$OO′ = h$ و $O′M = r$', ['OQ', 'QM']], ['$OM² = h² + r²$', ['OM']]], '$OM = √(h² + r²) ≠ h + r$ ، فالعبارة غلط'),
            },
          ],
        },
        {
          title: 'العبارة 3',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 63,
              figure: cyl,
              q: 'المساحة الجانبية للأسطوانة تساوي $2π r h$',
              answer: true,
              why: 'المساحة الجانبية = محيط القاعدة × الارتفاع.',
              explain: L('محيط القاعدة: $2πr$', 'المساحة الجانبية: $2πr × h$', '$= 2πrh$ ، فالعبارة صح'),
            },
          ],
        },
        {
          title: 'العبارة 4',
          marks: 10,
          lessons: ['geo-4-1'],
          items: [
            {
              kind: 'tf',
              page: 64,
              figure: cyl,
              q: 'حجم المخروط يساوي ثلث حجم الأسطوانة.',
              answer: true,
              why: 'للمخروط $1/3 S h$ وللأسطوانة $S h$ بالقاعدة $S$ والارتفاع $h$ نفسيهما.',
              explain: L('الأسطوانة: $V = πr²h$', 'المخروط: $V = 1/3 πr²h$', 'حجم المخروط ثلث حجم الأسطوانة، فالعبارة صح'),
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
              page: 35,
              q: 'لتكن: $A = (2x − 1)² − 4$ ، والمطلوب:',
              parts: [
                {
                  q: '1) انشر $A$ واكتبه بأبسط صيغة.',
                  steps: [
                    {
                      q: '$(2x − 1)² =$',
                      choices: ['$4x² − 4x + 1$', '$4x² + 1$', '$2x² − 4x + 1$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'مطابقة مربع الفرق، و $(2x)² = 4x²$',
                      explain: { kind: 'identity', id: 'diff', a: '$2x$', b: '$1$', terms: ['$4x²$', '$4x$', '$1$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$4x² − 4x − 3$', '$4x² − 4x − 5$', '$4x² − 3$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$1 − 4 = −3$',
                      explain: L('$A = 4x² − 4x + 1 − 4$', '$A = 4x² − 4x − 3$'),
                    },
                  ],
                },
                {
                  q: '2) حلّل $A$ إلى جداء عاملين من الدرجة الأولى، ثم حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: '$A = (2x − 1)² − 2² =$',
                      choices: ['$(2x − 3)(2x + 1)$', '$(2x − 5)(2x + 3)$', '$(2x − 3)(2x − 1)$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'فرق مربعين: $a² − b² = (a − b)(a + b)$ مع $a = 2x − 1$ و $b = 2$',
                      explain: L('$A = (2x − 1 − 2)(2x − 1 + 2)$', '$A = (2x − 3)(2x + 1)$'),
                    },
                    {
                      q: 'حلول $A = 0$ :',
                      choices: ['$x = 3/2$ أو $x = −1/2$', '$x = −3/2$ أو $x = 1/2$', '$x = 3$ أو $x = −1$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'خاصة الجداء الصفري: أحد العاملين معدوم.',
                      explain: L('$2x − 3 = 0$ ⇒ $x = 3/2$', '$2x + 1 = 0$ ⇒ $x = −1/2$'),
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
          lessons: ['geo-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 23,
              figure: f2,
              q: 'في الشكل المرسوم جانباً: $BM = 6$ ، $(FC) ∥ (AB)$ ، والمطلوب:',
              parts: [
                {
                  q: '1) اكتب النسب الثلاث في المثلثين $AMB$ ، $CMF$',
                  steps: [
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$MC/MA = MF/MB = CF/AB$', '$MC/CA = MF/FB = CF/AB$', '$MA/MC = MF/MB = CF/AB$'],
                      answer: 0,
                      mark: 20,
                      tag: 'method',
                      why: 'في الشكل «فراشة» مع $(FC) ∥ (AB)$ : أضلاع $CMF$ على أضلاع $AMB$ المقابلة لها.',
                      explain: F(f2, [['$MC/MA$', ['MC', 'AM']], ['$MF/MB$', ['MF', 'BM']], ['$CF/AB$', ['CF', 'AB']]], '$MC/MA = MF/MB = CF/AB$'),
                    },
                  ],
                },
                {
                  q: '2) احسب طول كل من $FC$ ، $MF$',
                  steps: [
                    {
                      q: 'نعوّض: $2/4 = MF/6 = CF/(9/2)$ ، إذن $MF =$',
                      choices: ['$3$', '$12$', '$4/3$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: '$MF = 6 × 2 ÷ 4$',
                      explain: L('$2/4 = MF/6$', '$MF = 6 × 2 ÷ 4$', '$MF = 3$'),
                    },
                    {
                      q: '$FC =$',
                      choices: ['$9/4$', '$9$', '$4/9$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: '$FC = 9/2 × 2/4$',
                      explain: L('$2/4 = CF/(9/2)$', '$CF = 9/2 × 1/2$', '$CF = 9/4 = 2.25$'),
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
          lessons: ['alg-1-4', 'geo-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 19,
              q: '$ABCD$ مستطيل بُعداه: $AB = √32 − √18$ ، $BC = 2/√2$ ، والمطلوب:',
              parts: [
                {
                  q: '1) اكتب كلاً من $AB$ ، $BC$ بالصيغة $a√2$',
                  steps: [
                    {
                      q: '$AB = √32 − √18 =$',
                      choices: ['$√2$', '$√14$', '$7√2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: '$√32 = 4√2$ و $√18 = 3√2$ ، ولا يجوز طرح ما تحت الجذرين.',
                      explain: L('$√32 = √(16 × 2) = 4√2$', '$√18 = √(9 × 2) = 3√2$', '$AB = 4√2 − 3√2 = √2$'),
                    },
                    {
                      q: '$BC = 2/√2 =$',
                      choices: ['$√2$', '$2√2$', '$1/√2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نضرب البسط والمقام بـ $√2$ لإنطاق المقام.',
                      explain: L('$2/√2 = 2√2/(√2 × √2)$', '$= 2√2/2$', '$= √2$'),
                    },
                  ],
                },
                {
                  q: '2) أثبت أن الشكل $ABCD$ مربع.',
                  steps: [
                    {
                      q: '$ABCD$ مربع لأنه:',
                      choices: ['مستطيل فيه ضلعان متجاوران متساويان $AB = BC = √2$', 'مستطيل قطراه متساويان', 'رباعي فيه زاوية قائمة'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'كل مستطيل قطراه متساويان، أما المربع فضلعاه المتجاوران متساويان.',
                      explain: F(sq, [['$ABCD$ مستطيل', ['∠ABC']], ['$AB = BC = √2$', ['AB', 'BC']]], '$ABCD$ مربع'),
                    },
                  ],
                },
                {
                  q: '3) احسب طول نصف قطر الدائرة المارة برؤوس $ABCD$',
                  steps: [
                    {
                      q: 'القطر $AC$ ، فيثاغورث في $ABC$ : $AC =$',
                      choices: ['$2$', '$4$', '$2√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: '$AC² = AB² + BC² = 2 + 2$',
                      explain: F(sq, [['$ABC$ قائم في $B$', ['∠ABC']], ['$AC² = (√2)² + (√2)² = 4$', ['AK', 'KC']]], '$AC = 2$'),
                    },
                    {
                      q: 'نصف القطر $R =$',
                      choices: ['$1$', '$2$', '$√2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'مركز الدائرة منتصف القطر $[AC]$ ، فنصف قطرها نصف $AC$',
                      explain: F(sq, [['$[AC]$ قطر في الدائرة المارة بالرؤوس', ['○K']], ['$R = AC ÷ 2 = 2 ÷ 2$']], '$R = 1$'),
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
          lessons: ['geo-1-2', 'geo-1-3'],
          items: [
            {
              kind: 'exercise',
              page: 9,
              figure: f4,
              q: 'تأمّل الشكل المجاور: $ABC$ مثلث قائم في $C$ ، و $CD$ يعامد $AB$ ، والمطلوب:',
              parts: [
                {
                  q: '1) بيّن أن $sin A = cos B$',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $C$ :',
                      choices: ['$Â + B̂ = 90°$ فهما متتامتان، و $sin Â = cos(90° − Â) = cos B̂$', '$Â = B̂$ ، فـ $sin A = cos B$', '$Â + B̂ = 180°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'جيب زاوية يساوي تجيب متمّمتها.',
                      explain: F(f4, [['$Ĉ = 90°$', ['∠BCA']], ['$Â + B̂ = 180° − 90° = 90°$', ['∠CAB', '∠ABC']], ['$sin Â = cos(90° − Â)$']], '$sin A = cos B$'),
                    },
                  ],
                },
                {
                  q: '2) اكتب النسبة المثلثية التي تعبّر عن $sin A$ من المثلث $ABC$',
                  steps: [
                    {
                      q: '$sin A =$',
                      choices: ['$CB/AB$', '$AC/AB$', '$CB/AC$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'في $ABC$ القائم في $C$ : المقابلة للزاوية $A$ هي $CB$ والوتر $AB$',
                      explain: F(f4, [['المقابلة للزاوية $A$ : $CB$', ['∠CAB', 'CB']], ['الوتر: $AB$', ['AD', 'DB']]], '$sin A = CB/AB$'),
                    },
                  ],
                },
                {
                  q: '3) اكتب النسبة المثلثية التي تعبّر عن $cos B$ من المثلث $DBC$ ، واستنتج $CB² = BD × AB$',
                  steps: [
                    {
                      q: '$cos B =$',
                      choices: ['$BD/CB$', '$CD/CB$', '$BD/CD$'],
                      answer: 0,
                      mark: 15,
                      tag: 'sub',
                      why: 'في $DBC$ القائم في $D$ : المجاورة للزاوية $B$ هي $BD$ والوتر $CB$',
                      explain: F(f4, [['$DBC$ قائم في $D$', ['∠CDB']], ['المجاورة للزاوية $B$ : $BD$', ['∠ABC', 'DB']], ['الوتر: $CB$', ['CB']]], '$cos B = BD/CB$'),
                    },
                    {
                      q: 'بما أن $sin A = cos B$ :',
                      choices: ['$CB/AB = BD/CB$ ، إذن $CB² = BD × AB$', '$CB/AB = CB/BD$ ، إذن $AB = BD$', '$CB × AB = BD × CB$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'تساوي نسبتين: جداء الطرفين = جداء الوسطين.',
                      explain: L('$sin A = cos B$', '$CB/AB = BD/CB$', '$CB × CB = BD × AB$', '$CB² = BD × AB$'),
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
          lessons: ['alg-6-4', 'alg-6-1'],
          items: [
            {
              kind: 'exercise',
              page: 108,
              q: 'مغلف يحوي $6$ بطاقات مرقّمة كما يلي: $10 , 10 , 10 , 12 , 12 , 18$ ، والمطلوب:',
              parts: [
                {
                  q: '1) أوجد المتوسط الحسابي والوسيط لأرقام البطاقات.',
                  steps: [
                    {
                      q: 'المتوسط الحسابي:',
                      choices: ['$12$', '$11$', '$10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المتوسط = مجموع القيم ÷ عددها.',
                      explain: L('$10 + 10 + 10 + 12 + 12 + 18 = 72$', '$72 ÷ 6 = 12$'),
                    },
                    {
                      q: 'الوسيط:',
                      choices: ['$11$', '$12$', '$10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'عدد المفردات زوجي: الوسيط نصف مجموع المفردتين الثالثة والرابعة.',
                      explain: L('$10, 10, 10, 12, 12, 18$ (مرتبة)', 'المفردة الثالثة $10$ والرابعة $12$', '$M = (10 + 12) ÷ 2 = 11$'),
                    },
                  ],
                },
              ],
            },
            {
              kind: 'tree',
              page: 108,
              q: '2) نسحب من المغلف عشوائياً بطاقة واحدة، ارسم مخططاً شجرياً يعرض التجربة وزوّد فروعها بالاحتمالات المناسبة.',
              tree: [
                { label: '$10$', p: '$3/6$' },
                { label: '$12$', p: '$2/6$' },
                { label: '$18$', p: '$1/6$' },
              ],
              tiles: ['$3/6$', '$2/6$', '$1/6$', '$4/6$', '$5/6$'],
              mark: 15,
              why: 'احتمال الفرع = عدد بطاقات الرقم ÷ عدد البطاقات $6$',
              explain: { kind: 'lines', lines: ['بطاقات $10$ : $3$ من $6$ ⇒ $3/6$', 'بطاقات $12$ : $2$ من $6$ ⇒ $2/6$', 'بطاقة $18$ : $1$ من $6$ ⇒ $1/6$', 'تحقق: $3/6 + 2/6 + 1/6 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 108,
              q: 'مغلف يحوي $6$ بطاقات مرقّمة كما يلي: $10 , 10 , 10 , 12 , 12 , 18$ ، نسحب بطاقة واحدة عشوائياً:',
              parts: [
                {
                  q: '3) احسب احتمال سحب بطاقة تحمل عدداً يقبل القسمة على $3$',
                  steps: [
                    {
                      q: 'الأعداد التي تقبل القسمة على $3$ :',
                      choices: ['$12$ و $18$', '$18$ فقط', '$10$ و $12$ و $18$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$10$ لا يقبل القسمة على $3$ (مجموع أرقامه $1$)',
                      explain: L('$12 = 3 × 4$', '$18 = 3 × 6$', '$10 = 3 × 3 + 1$'),
                    },
                    {
                      q: 'الاحتمال:',
                      choices: ['$3/6 = 1/2$', '$1/6$', '$2/6$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'نجمع احتمالي الفرعين $12$ و $18$',
                      explain: L('$p = 2/6 + 1/6$', '$p = 3/6 = 1/2$'),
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
          lessons: ['alg-4-1', 'alg-4-2', 'alg-4-3'],
          items: [
            {
              kind: 'exercise',
              page: 66,
              q: 'ليكن لدينا مستقيمان $d$ ، $Δ$ اللذان معادلتاهما:\n$d: 2x + y = 4$\n$Δ: 2x − y = 0$\nوالمطلوب:',
              parts: [
                {
                  q: '1) حلّ جملة المعادلتين جبرياً.',
                  steps: [
                    {
                      q: 'نجمع المعادلتين طرفاً إلى طرف:',
                      choices: ['$4x = 4$', '$2y = 4$', '$4x = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'أمثال $y$ متعاكسة فتُحذف بالجمع.',
                      explain: L('$(2x + y) + (2x − y) = 4 + 0$', '$4x = 4$'),
                    },
                    {
                      q: 'حلّ الجملة:',
                      choices: ['$(1, 2)$', '$(2, 1)$', '$(1, −2)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 1$ في $Δ$ : $y = 2x$',
                      explain: L('$x = 1$', '$2 × 1 − y = 0$ ⇒ $y = 2$', 'الحل $(1, 2)$'),
                    },
                  ],
                },
                {
                  q: '2) تحقّق أيّ النقطتين $(2, 1)$ ، $(2, 0)$ تنتمي للمستقيم $d$ وأيّها لا تنتمي إليه.',
                  steps: [
                    {
                      q: 'النقطة $(2, 1)$ :',
                      choices: ['$2 × 2 + 1 = 5 ≠ 4$ : لا تنتمي إلى $d$', '$2 × 2 + 1 = 5$ : تنتمي إلى $d$', '$2 × 1 + 2 = 4$ : تنتمي إلى $d$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'الإحداثي الأول $x = 2$ والثاني $y = 1$',
                      explain: L('$2x + y = 2 × 2 + 1 = 5$', '$5 ≠ 4$ : لا تنتمي'),
                    },
                    {
                      q: 'النقطة $(2, 0)$ :',
                      choices: ['$2 × 2 + 0 = 4$ : تنتمي إلى $d$', '$2 + 0 = 2$ : لا تنتمي إلى $d$', '$2 × 0 + 2 = 2$ : لا تنتمي إلى $d$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'تنتمي النقطة إذا حقق إحداثياها معادلة المستقيم.',
                      explain: L('$2x + y = 2 × 2 + 0 = 4$', '$4 = 4$ : تنتمي'),
                    },
                  ],
                },
                {
                  q: '3) جد إحداثيات النقطة $B$ نقطة تقاطع المستقيم $d$ مع محور التراتيب.',
                  steps: [
                    {
                      q: '$B$ :',
                      choices: ['$(0, 4)$', '$(2, 0)$', '$(4, 0)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'على محور التراتيب $x = 0$',
                      explain: L('$x = 0$ : $2 × 0 + y = 4$', '$y = 4$', '$B(0, 4)$'),
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              q: '4) في معلم متجانس ارسم كلاً من المستقيمين $Δ$ ، $d$\n$d: 2x + y = 4$\n$Δ: 2x − y = 0$',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: 2x + y = 4$',
                  line: { eq: '$d$', m: -2, c: 4 },
                  mark: 10,
                  why: 'نكتب $y = −2x + 4$ ونعوّض قيمتين لـ $x$.',
                  explain: { kind: 'graph', steps: ['$2x + y = 4$ ⇒ $y = −2x + 4$', '$x = 0$ ⇒ $y = 4$', '$x = 2$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$d: y = −2x + 4$', m: -2, c: 4 }], points: [{ x: 0, y: 4 }, { x: 2, y: 0 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: 2x − y = 0$',
                  line: { eq: '$Δ$', m: 2, c: 0 },
                  mark: 10,
                  why: 'نكتب $y = 2x$ : مستقيم يمر بالمبدأ.',
                  explain: { kind: 'graph', steps: ['$2x − y = 0$ ⇒ $y = 2x$', '$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$Δ: y = 2x$', m: 2, c: 0 }], points: [{ x: 0, y: 0 }, { x: 1, y: 2 }] } },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 72,
              graph: { lines: [{ eq: '$d$', m: -2, c: 4 }, { eq: '$Δ$', m: 2, c: 0 }], points: [{ x: 0, y: 4, label: 'B' }, { x: 1, y: 2, label: 'N' }, { x: 0, y: 0, label: 'O' }] },
              q: '5) اكتب إحداثيات النقطة $N$ نقطة تقاطع المستقيمين $Δ$ ، $d$ واحسب مساحة المثلث $ONB$',
              parts: [
                {
                  q: 'اكتب إحداثيات $N$ واحسب مساحة المثلث $ONB$',
                  steps: [
                    {
                      q: '$N$ :',
                      choices: ['$(1, 2)$', '$(2, 1)$', '$(0, 4)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نقطة التقاطع هي حل الجملة في الطلب الأول.',
                      explain: { kind: 'graph', graph: { lines: [{ eq: '$d: y = −2x + 4$', m: -2, c: 4 }, { eq: '$Δ: y = 2x$', m: 2, c: 0 }] }, meet: [1, 2], result: '$N(1, 2)$' },
                    },
                    {
                      q: 'مساحة المثلث $ONB$ :',
                      choices: ['$(4 × 1) ÷ 2 = 2$', '$(4 × 2) ÷ 2 = 4$', '$4 × 1 = 4$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'القاعدة $OB = 4$ على محور التراتيب، والارتفاع بعد $N$ عنه وهو فاصلتها $1$',
                      explain: {
                        kind: 'graph',
                        graph: { lines: [{ eq: '$d$', m: -2, c: 4 }, { eq: '$Δ$', m: 2, c: 0 }], points: [{ x: 0, y: 4, label: 'B' }, { x: 1, y: 2, label: 'N' }, { x: 0, y: 0, label: 'O' }] },
                        steps: ['القاعدة $OB = 4$', 'الارتفاع = بعد $N$ عن محور التراتيب $= 1$', '$S = (4 × 1) ÷ 2$'],
                        result: '$S(ONB) = 2$',
                      },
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
          lessons: ['geo-3-1', 'geo-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              figure: p2,
              q: 'في الشكل المرسوم جانباً: $C$ دائرة مركزها $M$ ، $[AB]$ قطر فيها ونصف قطرها يساوي $3$ ، $(FN)$ ، $(FB)$ مماسان لها و $BF = 4$ ، والمطلوب:',
              parts: [
                {
                  q: '1) أثبت أن المثلثين $ANB$ ، $FBM$ قائمان.',
                  steps: [
                    {
                      q: 'المثلث $ANB$ :',
                      choices: ['قائم في $N$ لأنه مرسوم في دائرة وأحد أضلاعه $[AB]$ قطر فيها', 'قائم في $A$ لأن $(AB) ⊥ (BF)$', 'متساوي الساقين'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية المحيطية التي تقابل نصف دائرة قائمة.',
                      explain: F(p2, [['$[AB]$ قطر', ['AM', 'MB']], ['$N$ على الدائرة', ['AN', 'NI', 'IB']]], '$AN̂B = 90°$'),
                    },
                    {
                      q: 'المثلث $FBM$ :',
                      choices: ['قائم في $B$ لأن المماس $(FB)$ يعامد نصف القطر $[MB]$', 'قائم في $F$', 'قائم في $M$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المماس يعامد نصف القطر في نقطة التماس.',
                      explain: F(p2, [['$(FB)$ مماس في $B$', ['BF']], ['$[MB]$ نصف قطر', ['MB']]], '$FB̂M = 90°$'),
                    },
                  ],
                },
                {
                  q: '2) أثبت أن $FB̂N = NÂB$',
                  steps: [
                    {
                      q: '$FB̂N = NÂB$ لأن:',
                      choices: ['$FB̂N$ مماسية و $NÂB$ محيطية وتقابلان القوس $NB$ نفسه', 'الزاويتان متقابلتان بالرأس', 'المثلث $FNB$ متساوي الساقين'],
                      answer: 0,
                      mark: 20,
                      tag: 'method',
                      why: 'الزاوية المماسية تُعامل معاملة المحيطية: نصف القوس المقابل.',
                      explain: F(p2, [['$FB̂N$ : رأسها $B$ على الدائرة، ضلع مماس وضلع وتر', ['∠FBN']], ['$NÂB$ محيطية تقابل القوس $NB$', ['∠NAB']], ['كلتاهما نصف القوس $NB$']], '$FB̂N = NÂB$'),
                    },
                  ],
                },
                {
                  q: '3) أثبت أن الرباعي $BFNM$ رباعي دائري وعيّن مركز الدائرة المارة من رؤوسه، واحسب طول نصف قطرها.',
                  steps: [
                    {
                      q: '$BFNM$ دائري لأن:',
                      choices: ['$N̂ + B̂ = 90° + 90° = 180°$ زاويتان متقابلتان متكاملتان', '$N̂ = B̂$ متجاورتان', '$FN = FB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(FN) ⊥ (MN)$ و $(FB) ⊥ (MB)$ (مماسان)',
                      explain: F(p2, [['$FN̂M = 90°$', ['∠MNF']], ['$FB̂M = 90°$', ['∠MBF']], ['متقابلتان في $BFNM$ ومجموعهما $180°$']], '$BFNM$ رباعي دائري'),
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[MF]$', 'النقطة $M$', 'النقطة $I$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاويتان القائمتان في $N$ و $B$ تقابلان $[MF]$ ، فهو قطر الدائرة.',
                      explain: F(p2, [['$FN̂M = FB̂M = 90°$ تقابلان $[MF]$', ['MI', 'IF']]], 'المركز منتصف $[MF]$'),
                    },
                    {
                      q: 'نصف قطرها:',
                      choices: ['$5/2$', '$5$', '$7/2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'فيثاغورث في $FBM$ ثم نصف الوتر $MF$',
                      explain: L('$MF² = MB² + BF² = 9 + 16 = 25$', '$MF = 5$', '$R = 5 ÷ 2 = 5/2$'),
                    },
                  ],
                },
                {
                  q: '4) أثبت أن $FM$ منصف للزاوية $NF̂B$ ثم استنتج أن $AN ∥ FM$',
                  steps: [
                    {
                      q: '$FM$ منصف لـ $NF̂B$ لأن:',
                      choices: ['المثلثان القائمان $FNM$ و $FBM$ طبوقان ($MN = MB$ والوتر $MF$ مشترك) فـ $NF̂M = BF̂M$', '$FN = MN$', '$NF̂B = 90°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'مثلثان قائمان تطابق فيهما الوتر وضلع قائم طبوقان.',
                      explain: F(p2, [['$MN = MB = 3$', ['MN', 'MB']], ['الوتر $MF$ مشترك', ['MI', 'IF']], ['$FNM$ و $FBM$ طبوقان', ['∠NFM', '∠MFB']]], '$NF̂M = BF̂M$ : $FM$ منصف'),
                    },
                    {
                      q: 'نستنتج $AN ∥ FM$ لأن:',
                      choices: ['$FN = FB$ فالمنصف $FM$ ارتفاع: $(FM) ⊥ (NB)$ ، و $(AN) ⊥ (NB)$', '$AN = FM$', '$NÂB = BF̂M$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مستقيمان عموديان على مستقيم واحد متوازيان.',
                      explain: F(p2, [['$FNB$ متساوي الساقين ($FN = FB$)', ['FN', 'BF']], ['المنصف $FM$ ارتفاع: $(FM) ⊥ (NB)$', ['IF', 'NI', 'IB']], ['$(AN) ⊥ (NB)$ من الطلب الأول', ['AN']]], '$AN ∥ FM$'),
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
