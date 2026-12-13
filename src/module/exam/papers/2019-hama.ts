import type { Paper } from '../paper'
import type { Explain, Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة حماة (أسئلة دورات 2018–2021، PDF ص 45–48). لا يوجد سلّم رسمي للبنود: درجات الخطوات تقديرية.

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

/** دائرة مرسومة على الكرة بالمنظور (من درس الكرة geo-4-2) */
const ring = (k: string, cx: number, cy: number, a: number, b: number, back: (t: number) => boolean, color?: string, n = 28) => {
  const points: Pt[] = []
  const segments: Sg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${k}${i}`, x: r2(cx + a * Math.cos(t)), y: r2(cy + b * Math.sin(t)), hide: true })
  }
  for (let i = 0; i < n; i++) segments.push({ from: `${k}${i}`, to: `${k}${(i + 1) % n}`, dashed: back((2 * Math.PI * (i + 0.5)) / n), color })
  return { points, segments }
}
const withRings = (f: Figure, ...rings: { points: Pt[]; segments: Sg[] }[]): Figure => ({
  ...f,
  points: [...f.points, ...rings.flatMap((r) => r.points)],
  segments: [...(f.segments ?? []), ...rings.flatMap((r) => r.segments)],
})

/** السؤال الثاني: كرة مركزها O ، وقطراها [NS] و [AB] */
const sphere: Figure = withRings(
  {
    points: [
      { id: 'O', x: 0, y: 0, at: 'se' },
      { id: 'N', x: 0, y: 5, at: 'n' },
      { id: 'S', x: 0, y: -5, at: 's' },
      { id: 'A', x: -2.87, y: -0.98, at: 'sw' },
      { id: 'B', x: 2.87, y: 0.98, at: 'ne' },
    ],
    segments: [
      { from: 'N', to: 'S', dashed: true },
      { from: 'A', to: 'B', dashed: true },
    ],
    circles: [{ center: 'O', r: 5 }],
  },
  ring('e', 0, 0, 5, 1.2, (t) => Math.sin(t) > 0),
  ring('m', 0, 0, 1.6, 5, (t) => Math.cos(t) > 0, '#3c8d5a'),
)

/** التمرين الثاني: المستطيل ABCD ، و E من [AB] ، EA = AD = 3 ، EB = x */
const rect: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'nw' },
    { id: 'E', x: 3, y: 3, at: 'n' },
    { id: 'B', x: 8, y: 3, at: 'ne' },
    { id: 'C', x: 8, y: 0, at: 'se' },
    { id: 'D', x: 0, y: 0, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'E', label: '3' },
    { from: 'E', to: 'B', label: 'x' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A', label: '3' },
  ],
  angles: [{ at: 'C', from: 'B', to: 'D', right: true }],
}

/** التمرين الرابع: «فراشة»، [BE] و [CD] تتقاطعان في A (من درس التشابه geo-2-3) */
const fHama: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'e' },
    { id: 'E', x: -9, y: 12, at: 'nw' },
    { id: 'D', x: 6.48, y: 8.64, at: 'ne' },
    { id: 'B', x: 15, y: -20, at: 'se' },
    { id: 'C', x: -10.8, y: -14.4, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'E', label: '15' },
    { from: 'A', to: 'D', label: '10.8' },
    { from: 'A', to: 'B', label: '25' },
    { from: 'A', to: 'C', label: '18' },
    { from: 'E', to: 'D' },
    { from: 'C', to: 'B' },
  ],
}

/** التمرين الخامس: ABC قائم في B ومتساوي الساقين (AB = CB = 4√2) ، ADC قائم في D و CD = 4 */
const t5Points: Figure['points'] = [
  { id: 'B', x: 0, y: 0, at: 's' },
  { id: 'A', x: 5.66, y: 0, at: 'e' },
  { id: 'C', x: 0, y: 5.66, at: 'n' },
  { id: 'D', x: -1.04, y: 1.79, at: 'w' },
  { id: 'K', x: 2.83, y: 2.83, hide: true },
]
const t5Segs: Sg[] = [
  { from: 'C', to: 'B', mark: 1 },
  { from: 'B', to: 'A', label: '4√2', mark: 1 },
  { from: 'A', to: 'C' },
  { from: 'A', to: 'D' },
  { from: 'D', to: 'C', label: '4' },
]
const t5Angles: Figure['angles'] = [
  { at: 'B', from: 'A', to: 'C', right: true },
  { at: 'D', from: 'A', to: 'C', right: true },
  { at: 'A', from: 'D', to: 'C' },
]
const t5: Figure = { points: t5Points, segments: t5Segs, angles: t5Angles }
const t5c: Figure = { points: t5Points, segments: t5Segs, angles: t5Angles, circles: [{ center: 'K', r: 4, dashed: true }] }

/** المسألة الثانية: دائرتان طبوقتان C(O, r) و C′(O′, r) متقاطعتان في A ، I منتصف [OO′] ، D و B على المستقيم (OO′) ، E على (BA) و DE ⊥ EB */
const p2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'Q', x: 2, y: 0, label: 'O′', at: 's' },
    { id: 'I', x: 1, y: 0, at: 's' },
    { id: 'D', x: -2, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'A', x: 1, y: 1.73, at: 'ne' },
    { id: 'E', x: -0.5, y: 2.6, at: 'n' },
  ],
  segments: [
    { from: 'D', to: 'O' },
    { from: 'O', to: 'I' },
    { from: 'I', to: 'Q' },
    { from: 'Q', to: 'B' },
    { from: 'O', to: 'A' },
    { from: 'Q', to: 'A' },
    { from: 'B', to: 'A' },
    { from: 'A', to: 'E' },
    { from: 'D', to: 'E' },
    { from: 'A', to: 'I', dashed: true },
  ],
  circles: [
    { center: 'O', r: 2 },
    { center: 'Q', r: 2 },
  ],
  angles: [{ at: 'E', from: 'D', to: 'A', right: true }],
  texts: [
    { x: -1.6, y: -1.9, text: 'C' },
    { x: 3.6, y: -1.9, text: 'C′' },
  ],
}

export const paper_2019_hama: Paper = {
  id: '2019-hama',
  year: 2019,
  label: 'دورة 2019 — حماة',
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
          lessons: ['alg-2-1'],
          items: [
            {
              kind: 'mcq',
              page: 31,
              q: 'العدد $(0.00003)$ يُكتب بالصيغة العلمية:',
              options: ['$3 × 10⁵$', '$3 × 10⁻⁵$', '$3 × 10³$'],
              answer: 1,
              mark: 15,
              why: 'العدد أصغر من $1$ ، فالأس سالب: نزيح الفاصلة $5$ مراتب إلى اليمين.',
              explain: L('$0.00003 = 3/100000$', '$100000 = 10⁵$', '$0.00003 = 3 × 10⁻⁵$'),
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 15,
          lessons: ['alg-2-3', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 36,
              q: 'العدد $(√3 − 1)(√3 + 1)$ يساوي:',
              options: ['$2$', '$4$', '$√2$'],
              answer: 0,
              mark: 15,
              why: 'مطابقة الفرق بين مربعين: $(a − b)(a + b) = a² − b²$',
              explain: { kind: 'identity', id: 'product', a: '$√3$', b: '$1$', terms: ['$3$', '$1$'] },
            },
          ],
        },
        {
          title: 'السؤال 3',
          marks: 15,
          lessons: ['geo-1-3', 'geo-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 11,
              q: 'إذا كانت $x$ زاوية حادة و $sin x = 1/2$ فإن $cos x$ يساوي:',
              options: ['$√3$', '$√3/2$', '$1/2$'],
              answer: 1,
              mark: 15,
              why: '$sin² x + cos² x = 1$ ، و $cos x > 0$ لأن $x$ حادة.',
              explain: L('$cos² x = 1 − sin² x$', '$cos² x = 1 − 1/4 = 3/4$', '$cos x = √3/2$ (وهي الزاوية $30°$)'),
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 15,
          lessons: ['alg-5-1', 'alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 81,
              q: 'إذا كان $f(x) = 1/x$ فإن $f(1/√8)$ يساوي:',
              options: ['$1/(2√2)$', '$8$', '$2√2$'],
              answer: 2,
              mark: 15,
              why: 'مقلوب $1/√8$ هو $√8$ ، ثم نبسّط الجذر.',
              explain: L('$f(1/√8) = 1 ÷ 1/√8$', '$= √8$', '$= √(4 × 2) = 2√2$'),
            },
          ],
        },
      ],
    },
    {
      title: 'أولاً — السؤال الثاني (40 درجة): تأمّل المجسم المرسوم جانباً، ثم ضع كلمة «صح» أمام العبارة الصحيحة وكلمة «غلط» أمام العبارة المغلوطة في كلٍّ مما يأتي',
      questions: [
        {
          title: 'العبارة 1',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 67,
              figure: sphere,
              q: 'المجسم الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ في الفراغ التي تحقق $OM > R$',
              answer: false,
              why: 'المجسم الكروي: $OM ≤ R$ ، أما $OM > R$ فهي النقاط خارج الكرة.',
              explain: L('السطح الكروي: $OM = R$', 'المجسم الكروي: $OM ≤ R$ (السطح وداخله)', '$OM > R$ : نقاط خارج الكرة، فالعبارة غلط'),
            },
          ],
        },
        {
          title: 'العبارة 2',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 67,
              figure: sphere,
              q: 'السطح الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ في الفراغ التي تحقق $OM = R$',
              answer: true,
              why: 'تعريف السطح الكروي: نقاط الفراغ التي بعدها عن المركز يساوي $R$',
              explain: F(sphere, [['كل نقطة من السطح الكروي بعدها عن $O$ يساوي $R$', ['N', 'S', 'A', 'B']], ['$ON = OS = OA = OB = R$', ['NS', 'AB']]], 'السطح الكروي: $OM = R$ ، فالعبارة صح'),
            },
          ],
        },
        {
          title: 'العبارة 3',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 69,
              figure: sphere,
              q: 'الرباعي $ANBS$ متوازي أضلاع.',
              answer: true,
              why: 'قطراه $[AB]$ و $[NS]$ متناصفان في المركز $O$',
              explain: F(sphere, [['$O$ منتصف القطر $[NS]$', ['NS', 'O']], ['$O$ منتصف القطر $[AB]$', ['AB', 'O']], ['رباعي قطراه متناصفان متوازي أضلاع']], '$ANBS$ متوازي أضلاع، فالعبارة صح'),
            },
          ],
        },
        {
          title: 'العبارة 4',
          marks: 10,
          lessons: ['geo-4-2'],
          items: [
            {
              kind: 'tf',
              page: 67,
              figure: sphere,
              q: 'حجم الكرة يُعطى بالعلاقة $v = 4πR³$',
              answer: false,
              why: 'حجم الكرة $V = 4/3 πR³$ ، و $4π$ يخص المساحة $4πR²$',
              explain: L('حجم الكرة: $V = 4/3 πR³$', 'مساحة سطحها: $S = 4πR²$', '$4πR³$ ليست دستوراً للكرة، فالعبارة غلط'),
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
          lessons: ['alg-1-2', 'alg-1-3', 'alg-1-1'],
          items: [
            {
              kind: 'exercise',
              page: 11,
              q: 'ليكن العددان: $a = 693$ ، $b = 154$ والمطلوب:',
              parts: [
                {
                  q: '1) أوجد القاسم المشترك الأكبر للعددين $a$ ، $b$',
                  steps: [
                    {
                      q: 'بخوارزمية إقليدس، الخطوة الأولى: $693 =$',
                      choices: ['$4 × 154 + 77$', '$4 × 154 + 87$', '$3 × 154 + 231$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$4 × 154 = 616$ و $693 − 616 = 77$ ، والباقي أصغر من $154$',
                      explain: { kind: 'euclid', a: 693, b: 154 },
                    },
                    {
                      q: 'الخطوة الثانية: $154 =$',
                      choices: ['$2 × 77 + 0$', '$1 × 77 + 77$', '$2 × 77 + 1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'نقسم القاسم السابق على الباقي حتى يصير الباقي صفراً.',
                      explain: { kind: 'euclid', a: 693, b: 154 },
                    },
                    {
                      q: '$GCD(693, 154) =$',
                      choices: ['$77$', '$7$', '$154$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القاسم المشترك الأكبر هو آخر باقٍ غير معدوم.',
                      explain: { kind: 'euclid', a: 693, b: 154 },
                    },
                  ],
                },
                {
                  q: '2) اكتب الكسر $a/b$ بالشكل المختزل، هل هو عدد عشري؟ علّل إجابتك.',
                  steps: [
                    {
                      q: 'نقسم حدّي الكسر على $77$ : $693/154 =$',
                      choices: ['$9/2$', '$99/22$', '$7/2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: '$693 = 77 × 9$ و $154 = 77 × 2$',
                      explain: { kind: 'reduce', n: 693, d: 154 },
                    },
                    {
                      q: 'هل $9/2$ عدد عشري؟',
                      choices: ['نعم، لأن $9/2 = 4.5 = 45 × 10⁻¹$', 'لا، لأن $9$ لا يقبل القسمة على $2$', 'لا، لأنه كسر وليس عدداً صحيحاً'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'العدد العشري يُكتب بالشكل $a × 10ⁿ$ حيث $a$ صحيح و $n$ صحيح.',
                      explain: { kind: 'nature', t: '$9/2$', n: 9, d: 2 },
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
          lessons: ['alg-2-2', 'alg-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 45,
              figure: rect,
              q: 'في الشكل المجاور $ABCD$ مستطيل، النقطة $E$ من الضلع $[AB]$ بحيث $EB = x$ ، وفيه $EA = AD = 3$',
              parts: [
                {
                  q: '1) اكتب العبارة التي تعبّر عن مساحة المستطيل والعبارة التي تعبّر عن محيط المستطيل بدلالة $x$',
                  steps: [
                    {
                      q: 'طول المستطيل $AB =$',
                      choices: ['$x + 3$', '$3x$', '$x − 3$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: '$AB = AE + EB$',
                      explain: F(rect, [['$AE = 3$', ['AE']], ['$EB = x$', ['EB']]], '$AB = x + 3$'),
                    },
                    {
                      q: 'المساحة $S = AB × AD =$',
                      choices: ['$3x + 9$', '$3x + 3$', '$x + 9$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'مساحة المستطيل = الطول × العرض، ثم ننشر.',
                      explain: L('$S = (x + 3) × 3$', '$S = 3x + 9$'),
                    },
                    {
                      q: 'المحيط $P = 2(AB + AD) =$',
                      choices: ['$2x + 12$', '$2x + 6$', '$x + 6$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'محيط المستطيل = $2 ×$ (الطول + العرض).',
                      explain: L('$P = 2(x + 3 + 3)$', '$P = 2(x + 6)$', '$P = 2x + 12$'),
                    },
                  ],
                },
                {
                  q: '2) إذا كان العدد الدال على مساحة المستطيل يساوي العدد الدال على محيطه، فاحسب قيمة $x$',
                  steps: [
                    {
                      q: 'المعادلة:',
                      choices: ['$3x + 9 = 2x + 12$', '$3x + 9 + 2x + 12 = 0$', '$3x × 9 = 2x × 12$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نساوي عبارة المساحة بعبارة المحيط.',
                      explain: L('$S = P$', '$3x + 9 = 2x + 12$'),
                    },
                    {
                      q: '$x =$',
                      choices: ['$3$', '$21$', '$−3$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'ننقل حدود $x$ إلى طرف والأعداد إلى الطرف الآخر.',
                      explain: L('$3x − 2x = 12 − 9$', '$x = 3$', 'تحقق: $S = 18$ و $P = 18$'),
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
          lessons: ['alg-6-1', 'alg-6-2', 'alg-6-4'],
          items: [
            {
              kind: 'tree',
              page: 98,
              q: 'يحوي كيس $6$ كرات متماثلة رُقّمت بالأرقام الآتية: $1 , 1 , 1 , 2 , 3 , 4$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. ارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج الممكنة.',
              tree: [
                { label: '$1$', p: '$3/6$' },
                { label: '$2$', p: '$1/6$' },
                { label: '$3$', p: '$1/6$' },
                { label: '$4$', p: '$1/6$' },
              ],
              tiles: ['$3/6$', '$1/6$', '$1/4$', '$2/6$'],
              mark: 25,
              why: 'احتمال كل رقم = عدد الكرات التي تحمله ÷ $6$',
              explain: { kind: 'lines', lines: ['الأرقام المختلفة: $1$ ، $2$ ، $3$ ، $4$ ، لكل رقم فرع', '$1$ : ثلاث كرات من ست ⇒ $3/6$', '$2$ ، $3$ ، $4$ : كرة واحدة لكل رقم ⇒ $1/6$', 'تحقق: $3/6 + 1/6 + 1/6 + 1/6 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 98,
              q: 'يحوي كيس $6$ كرات متماثلة رُقّمت بالأرقام الآتية: $1 , 1 , 1 , 2 , 3 , 4$ ، نسحب عشوائياً كرة واحدة ونقرأ رقمها. المطلوب:',
              parts: [
                {
                  q: '2) إذا كان $A$ حدث: سحب كرة رقمها زوجي، احسب $p(A)$',
                  steps: [
                    {
                      q: '$p(A) =$',
                      choices: ['$2/6 = 1/3$', '$1/6$', '$3/6 = 1/2$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الأرقام الزوجية هي $2$ و $4$ ، ونجمع احتمالي فرعيهما.',
                      explain: L('$A$ : الرقم $2$ أو $4$', '$p(A) = 1/6 + 1/6$', '$p(A) = 2/6 = 1/3$'),
                    },
                  ],
                },
                {
                  q: '3) احسب وسيط العيّنة $1 , 1 , 1 , 2 , 3 , 4$',
                  steps: [
                    {
                      q: 'عدد المفردات زوجي ($6$)، فالوسيط هو:',
                      choices: ['$(1 + 2) ÷ 2 = 1.5$', '$1$', '$2$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'الوسيط = نصف مجموع المفردتين الثالثة والرابعة بعد الترتيب.',
                      explain: L('$1, 1, 1, 2, 3, 4$ (مرتبة)', 'المفردة الثالثة $1$ والرابعة $2$', '$M = (1 + 2) ÷ 2$', '$M = 3/2 = 1.5$'),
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
          lessons: ['geo-2-2', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 27,
              figure: fHama,
              q: 'في الشكل المجاور: $AE = 15$ و $AD = 10.8$ ، $AB = 25$ و $AC = 18$ والمطلوب:',
              parts: [
                {
                  q: '1) أثبت أن $ED ∥ CB$',
                  steps: [
                    {
                      q: '$AD/AC =$',
                      choices: ['$10.8/18 = 0.6$', '$10.8/25 = 0.432$', '$18/10.8 = 1.67$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$D$ و $C$ على المستقيم نفسه $(CD)$',
                      explain: L('$AD/AC = 10.8/18$', '$= 0.6$'),
                    },
                    {
                      q: '$AE/AB =$',
                      choices: ['$15/18 = 0.83$', '$15/25 = 0.6$', '$25/15 = 1.67$'],
                      answer: 1,
                      mark: 5,
                      tag: 'sub',
                      why: '$E$ و $B$ على المستقيم نفسه $(BE)$',
                      explain: L('$AE/AB = 15/25$', '$= 0.6$'),
                    },
                    {
                      q: 'الترتيب:',
                      choices: ['$A$ بين $D$ و $C$ ، و $A$ بين $E$ و $B$ : الترتيب مماثل', '$D$ بين $A$ و $C$ : الترتيب غير مماثل', 'الترتيب غير مماثل لأن الشكل «فراشة»'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'شرط عكس المبرهنة: النقاط بالترتيب نفسه على المستقيمين.',
                      explain: F(fHama, [['$A$ بين $D$ و $C$', ['AD', 'AC']], ['$A$ بين $E$ و $B$', ['AE', 'AB']]], 'الترتيب مماثل'),
                    },
                    {
                      q: 'نستنتج:',
                      choices: ['$AD/AC = AE/AB$ ، فحسب عكس مبرهنة النسب الثلاث $(ED) ∥ (CB)$', '$AD/AC ≠ AE/AB$ ، إذن $(ED)$ و $(CB)$ غير متوازيين', '$AD/AC = AE/AB$ ، إذن $(DC) ∥ (EB)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'النسبتان متساويتان والترتيب مماثل.',
                      explain: F(fHama, [['$AD/AC = AE/AB = 0.6$'], ['عكس مبرهنة النسب الثلاث', ['ED', 'CB']]], '$(ED) ∥ (CB)$'),
                    },
                  ],
                },
                {
                  q: '2) المثلث $ABC$ تكبير للمثلث $AED$ ، عيّن معامل التكبير.',
                  steps: [
                    {
                      q: 'معامل التكبير $K$ :',
                      choices: ['$K = AE/AB = 3/5$', '$K = AB/AE = 5/3$', '$K = AB/AC = 25/18$'],
                      answer: 1,
                      mark: 20,
                      tag: 'result',
                      why: 'معامل التكبير = ضلع المكبَّر ÷ مقابله في الأصل.',
                      explain: F(fHama, [['$AB$ في $ABC$ تقابل $AE$ في $AED$', ['AB', 'AE']], ['$K = AB/AE = 25/15 = 5/3$'], ['وكذلك $AC/AD = 18/10.8 = 5/3$', ['AC', 'AD']]], '$K = 5/3$'),
                    },
                  ],
                },
                {
                  q: '3) إذا علمت أن مساحة المثلث $AED$ تساوي $45$ ، استنتج مساحة المثلث $ABC$',
                  steps: [
                    {
                      q: 'نستعمل:',
                      choices: ['$S(ABC) = K × S(AED)$', '$S(ABC) = K² × S(AED)$', '$S(ABC) = K³ × S(AED)$'],
                      answer: 1,
                      mark: 10,
                      tag: 'method',
                      why: 'المساحة تُضرب بمربع معامل التكبير.',
                      explain: L('في التكبير بنسبة $K$ تُضرب المساحة بالعدد $K²$'),
                    },
                    {
                      q: '$S(ABC) =$',
                      choices: ['$125$', '$75$', '$16.2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$K² = 25/9$',
                      explain: L('$K² = (5/3)² = 25/9$', '$S(ABC) = 25/9 × 45$', '$S(ABC) = 25 × 5 = 125$'),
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
          lessons: ['geo-1-2', 'geo-3-2', 'geo-3-1'],
          items: [
            {
              kind: 'exercise',
              page: 49,
              figure: t5,
              q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $B$ ومتساوي الساقين، و $ADC$ مثلث قائم في $D$ ، وفيه $CD = 4$ و $CB = AB = 4√2$ والمطلوب:',
              parts: [
                {
                  q: '1) احسب طول $AC$',
                  steps: [
                    {
                      q: 'في المثلث $ABC$ القائم في $B$ :',
                      choices: ['$AC² = AB² + CB²$', '$AB² = AC² + CB²$', '$AC = AB + CB$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'مبرهنة فيثاغورث: مربع الوتر = مجموع مربعي الضلعين القائمين.',
                      explain: F(t5, [['$ABC$ قائم في $B$', ['∠ABC']], ['الوتر $AC$', ['AC']]], '$AC² = AB² + CB²$'),
                    },
                    {
                      q: '$AC =$',
                      choices: ['$8$', '$64$', '$8√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$(4√2)² = 16 × 2 = 32$',
                      explain: L('$AC² = (4√2)² + (4√2)²$', '$AC² = 32 + 32 = 64$', '$AC = 8$'),
                    },
                  ],
                },
                {
                  q: '2) احسب $sin CÂD$ من المثلث $ACD$ ، واستنتج قياس $CÂD$',
                  steps: [
                    {
                      q: '$sin CÂD =$',
                      choices: ['$CD/AC = 4/8 = 1/2$', '$AD/AC$', '$CD/AD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الجيب = المقابلة ÷ الوتر، والوتر في $ACD$ هو $AC$',
                      explain: F(t5, [['$ADC$ قائم في $D$', ['∠ADC']], ['المقابلة للزاوية $CÂD$ : $CD = 4$', ['∠DAC', 'DC']], ['الوتر: $AC = 8$', ['AC']]], '$sin CÂD = 4/8 = 1/2$'),
                    },
                    {
                      q: '$CÂD =$',
                      choices: ['$30°$', '$60°$', '$45°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$sin 30° = 1/2$',
                      explain: L('$sin CÂD = 1/2$', '$sin 30° = 1/2$', '$CÂD = 30°$'),
                    },
                  ],
                },
                {
                  q: '3) أثبت أن $ABDC$ رباعي دائري، واستنتج قياس القوس $CD$ من الدائرة المارة برؤوس الرباعي $ABDC$',
                  steps: [
                    {
                      q: 'الرباعي $ABDC$ دائري لأن:',
                      choices: ['$D̂ = B̂ = 90°$ زاويتان متساويتان تقعان في جهة واحدة بالنسبة للقطعة $AC$', '$D̂ + B̂ = 180°$ زاويتان متقابلتان متكاملتان', '$AB = CB$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: '$B̂$ و $D̂$ تنظران إلى $[AC]$ من جهة واحدة وليستا متقابلتين في $ABDC$',
                      explain: F(t5c, [['$∠ABC = 90°$ و $∠ADC = 90°$', ['∠ABC', '∠ADC']], ['وتقعان في جهة واحدة بالنسبة إلى $AC$', ['AC', 'B', 'D']], ['إذن $ABDC$ دائري، و $[AC]$ قطر في دائرته', ['○K']]]),
                    },
                    {
                      q: 'قياس القوس $CD$ :',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاوية المحيطية تُقاس بنصف القوس المقابل لها.',
                      explain: F(t5c, [['$CÂD$ محيطية تقابل القوس $CD$', ['∠DAC']], ['القوس $CD = 2 × 30°$']], 'القوس $CD = 60°$'),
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
          lessons: ['alg-4-1', 'alg-4-3', 'alg-3-3'],
          items: [
            {
              kind: 'exercise',
              page: 66,
              q: 'ليكن $(d)$ ، $(Δ)$ مستقيمان معادلتاهما على التوالي:\n$d: 2x + y = 4$\n$Δ: 2x − y = 0$\nوالمطلوب:',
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
                      why: 'أمثال $y$ متعاكسة ($+y$ و $−y$) فتُحذف بالجمع.',
                      explain: L('$(2x + y) + (2x − y) = 4 + 0$', '$4x = 4$'),
                    },
                    {
                      q: '$x =$ ، ثم نعوّض في $Δ$ :',
                      choices: ['$x = 1$ ، $y = 2$', '$x = 1$ ، $y = −2$', '$x = 2$ ، $y = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'من $Δ$ : $y = 2x$',
                      explain: L('$x = 4 ÷ 4 = 1$', '$2 × 1 − y = 0$', '$y = 2$'),
                    },
                    {
                      q: 'حلّ الجملة:',
                      choices: ['$(1, 2)$', '$(2, 1)$', '$(2, 0)$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'الحل ثنائية مرتبة $(x, y)$ تحقق المعادلتين معاً.',
                      explain: L('$d$ : $2 + 2 = 4$ ✓', '$Δ$ : $2 − 2 = 0$ ✓', 'الحل $(1, 2)$'),
                    },
                  ],
                },
                {
                  q: '2) تحقّق أيّ النقطتين $A(1, 3)$ و $B(1/2, 3)$ تنتمي إلى المستقيم $d$ وأيّهما لا تنتمي.',
                  steps: [
                    {
                      q: 'النقطة $A(1, 3)$ :',
                      choices: ['$2 × 1 + 3 = 5 ≠ 4$ : لا تنتمي إلى $d$', '$2 × 1 + 3 = 5$ : تنتمي إلى $d$', '$2 × 3 + 1 = 7$ : لا تنتمي إلى $d$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'تنتمي النقطة إلى المستقيم إذا حقق إحداثياها معادلته.',
                      explain: L('نعوّض $x = 1$ و $y = 3$ في $2x + y$', '$2 + 3 = 5$', '$5 ≠ 4$ : $A ∉ d$'),
                    },
                    {
                      q: 'النقطة $B(1/2, 3)$ :',
                      choices: ['$2 × 1/2 + 3 = 4$ : تنتمي إلى $d$', '$1/2 + 3 = 3.5$ : لا تنتمي إلى $d$', '$2 × 3 + 1/2 = 6.5$ : لا تنتمي إلى $d$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب $x$ بـ $2$ قبل الجمع.',
                      explain: L('نعوّض $x = 1/2$ و $y = 3$', '$2 × 1/2 + 3 = 1 + 3 = 4$', '$B ∈ d$'),
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              q: '3) في معلم متجانس ارسم $(d)$ ، $(Δ)$ ، ثم استنتج إحداثيي نقطة تقاطع المستقيمين.\n$d: 2x + y = 4$\n$Δ: 2x − y = 0$',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: 2x + y = 4$',
                  line: { eq: '$d$', m: -2, c: 4 },
                  mark: 15,
                  why: 'نكتب $y = −2x + 4$ ونعوّض قيمتين لـ $x$.',
                  explain: { kind: 'graph', steps: ['$2x + y = 4$ ⇒ $y = −2x + 4$', '$x = 0$ ⇒ $y = 4$', '$x = 2$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$d: y = −2x + 4$', m: -2, c: 4 }], points: [{ x: 0, y: 4 }, { x: 2, y: 0 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: 2x − y = 0$',
                  line: { eq: '$Δ$', m: 2, c: 0 },
                  mark: 15,
                  why: 'نكتب $y = 2x$ : مستقيم يمر بالمبدأ.',
                  explain: { kind: 'graph', steps: ['$2x − y = 0$ ⇒ $y = 2x$', '$x = 0$ ⇒ $y = 0$', '$x = 1$ ⇒ $y = 2$'], graph: { lines: [{ eq: '$Δ: y = 2x$', m: 2, c: 0 }], points: [{ x: 0, y: 0 }, { x: 1, y: 2 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة تقاطع المستقيمين',
                  x: 1,
                  y: 2,
                  mark: 10,
                  why: 'نقطة التقاطع هي حل الجملة الذي وجدناه في الطلب الأول.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$d: y = −2x + 4$', m: -2, c: 4 }, { eq: '$Δ: y = 2x$', m: 2, c: 0 }] },
                    meet: [1, 2],
                    result: 'نقطة التقاطع $(1, 2)$ ، وهي حل الجملة نفسه',
                  },
                },
              ],
            },
            {
              kind: 'exercise',
              page: 54,
              q: '4) حلّ المتراجحة $−2x + 4 ≥ 0$',
              parts: [
                {
                  q: 'حلّ المتراجحة $−2x + 4 ≥ 0$',
                  steps: [
                    {
                      q: 'ننقل $4$ إلى الطرف الثاني:',
                      choices: ['$−2x ≥ −4$', '$−2x ≥ 4$', '$2x ≥ −4$'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'نطرح $4$ من الطرفين.',
                      explain: L('$−2x + 4 − 4 ≥ 0 − 4$', '$−2x ≥ −4$'),
                    },
                    {
                      q: 'نقسم على $−2$ :',
                      choices: ['$x ≤ 2$', '$x ≥ 2$', '$x ≥ −2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'القسمة على عدد سالب تعكس اتجاه المتراجحة.',
                      explain: { kind: 'numberLine', at: 2, op: '≤', lines: ['$−2x + 4 ≥ 0$', '$−2x ≥ −4$', '$x ≤ 2$'] },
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
          lessons: ['geo-3-1', 'geo-3-2', 'geo-2-1'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              figure: p2,
              q: 'في الشكل المجاور $C(O, r)$ ، $C′(O′, r)$ دائرتان طبوقتان ومتقاطعتان، النقطة $I$ منتصف $[O′O]$ ، والمطلوب:',
              parts: [
                {
                  q: '1- أثبت أن المثلث $AOO′$ متساوي الأضلاع.',
                  steps: [
                    {
                      q: '$OA$ و $O′A$ و $OO′$ :',
                      choices: ['كلها تساوي $r$', '$OA = O′A = r$ و $OO′ = 2r$', '$OA = r$ و $O′A = OO′ = 2r$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$A$ على الدائرتين، و $O′$ على الدائرة $C$',
                      explain: F(p2, [['$A ∈ C$ : $OA = r$', ['OA']], ['$A ∈ C′$ : $O′A = r$', ['QA']], ['$O′ ∈ C$ : $OO′ = r$', ['OI', 'IQ']]], '$OA = O′A = OO′ = r$'),
                    },
                    {
                      q: 'إذن المثلث $AOO′$ :',
                      choices: ['متساوي الأضلاع', 'متساوي الساقين فقط', 'قائم في $A$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'أضلاعه الثلاثة متساوية.',
                      explain: L('$OA = O′A = OO′ = r$', '$AOO′$ متساوي الأضلاع، وزواياه $60°$'),
                    },
                  ],
                },
                {
                  q: '2- أثبت أن $AB$ مماس للدائرة $C$',
                  steps: [
                    {
                      q: 'في المثلث $OAB$ المرسوم في الدائرة $C′$ :',
                      choices: ['$[OB]$ قطر في $C′$ ، فالمثلث $OAB$ قائم في $A$', '$OA = AB$ ، فالمثلث متساوي الساقين', '$[OA]$ قطر في $C′$ ، فالمثلث قائم في $B$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المثلث المرسوم في دائرة وأحد أضلاعه قطر فيها قائم، ورأس القائمة يقابل القطر.',
                      explain: F(p2, [['$O$ و $B$ على $C′$ و $O′$ منتصف $[OB]$', ['IQ', 'QB']], ['$A$ على $C′$', ['OA', 'BA']], ['$∠OAB$ محيطية تقابل نصف دائرة']], '$∠OAB = 90°$'),
                    },
                    {
                      q: 'نستنتج:',
                      choices: ['$(AB) ⊥ (OA)$ في $A$ ، فـ $AB$ مماس للدائرة $C$', '$(AB) ∥ (OA)$ ، فـ $AB$ مماس', '$AB$ يقطع $C$ في نقطتين'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المستقيم العمودي على نصف القطر في طرفه مماس للدائرة.',
                      explain: F(p2, [['$[OA]$ نصف قطر في $C$', ['OA']], ['$(AB) ⊥ (OA)$ في $A$', ['BA']]], '$AB$ مماس للدائرة $C$ في $A$'),
                    },
                  ],
                },
                {
                  q: '3- أوجد قياس الزاوية $AB̂O$ وقياس القوس $AB$',
                  steps: [
                    {
                      q: 'في المثلث $OAB$ القائم في $A$ : $sin AB̂O =$',
                      choices: ['$OA/OB = r/2r = 1/2$', '$AB/OB$', '$OA/AB$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'المقابلة للزاوية $B$ هي $OA$ والوتر $OB = 2r$',
                      explain: F(p2, [['المقابلة: $OA = r$', ['OA']], ['الوتر: $OB = 2r$ (قطر $C′$)', ['OI', 'IQ', 'QB']]], '$sin AB̂O = 1/2$'),
                    },
                    {
                      q: '$AB̂O =$',
                      choices: ['$30°$', '$60°$', '$45°$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$sin 30° = 1/2$',
                      explain: L('$sin AB̂O = 1/2$', '$AB̂O = 30°$'),
                    },
                    {
                      q: 'قياس القوس $AB$ من الدائرة $C′$ :',
                      choices: ['$120°$', '$60°$', '$30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$AÔB$ محيطية في $C′$ تقابل القوس $AB$ ، وقياسها $60°$',
                      explain: L('$AÔB = 180° − (90° + 30°) = 60°$', 'المحيطية نصف القوس المقابل لها', 'القوس $AB = 2 × 60° = 120°$'),
                    },
                  ],
                },
                {
                  q: '4- أثبت أن الرباعي $EDIA$ رباعي دائري.',
                  steps: [
                    {
                      q: 'الزاوية $Î$ في الرباعي:',
                      choices: ['$AÎD = 90°$ لأن $[AI]$ متوسط في المثلث المتساوي الأضلاع فهو ارتفاع', '$AÎD = 60°$ لأن $AOO′$ متساوي الأضلاع', '$AÎD = 30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'في المثلث المتساوي الأضلاع المتوسط هو الارتفاع.',
                      explain: F(p2, [['$I$ منتصف $[OO′]$', ['OI', 'IQ']], ['$[AI]$ متوسط في $AOO′$ المتساوي الأضلاع', ['AI']]], '$(AI) ⊥ (DB)$ ، $AÎD = 90°$'),
                    },
                    {
                      q: 'نستنتج أن $EDIA$ دائري لأن:',
                      choices: ['$Ê + Î = 90° + 90° = 180°$ زاويتان متقابلتان متكاملتان', '$Ê = Î$ زاويتان متجاورتان', '$ED = IA$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الرباعي الذي فيه زاويتان متقابلتان متكاملتان دائري.',
                      explain: F(p2, [['$DÊA = 90°$ (معطى $DE ⊥ EB$)', ['∠DEA']], ['$AÎD = 90°$', ['AI']], ['$Ê$ و $Î$ متقابلتان في $EDIA$ ومجموعهما $180°$']], '$EDIA$ رباعي دائري'),
                    },
                  ],
                },
                {
                  q: '5- أثبت أن $DE ∥ OA$ ثم اكتب النسب الثلاث للمثلثين $ABO$ ، $EBD$ واستنتج أن $BA = 2/3 EB$',
                  steps: [
                    {
                      q: '$DE ∥ OA$ لأن:',
                      choices: ['$(OA) ⊥ (EB)$ و $(DE) ⊥ (EB)$ ، والعموديان على مستقيم واحد متوازيان', '$OA = DE$', '$AOO′$ متساوي الأضلاع'],
                      answer: 0,
                      mark: 5,
                      tag: 'method',
                      why: 'من الطلب الثاني $(OA) ⊥ (AB)$',
                      explain: F(p2, [['$(OA) ⊥ (EB)$ (مماس)', ['OA', 'BA']], ['$(DE) ⊥ (EB)$ (معطى)', ['DE', 'AE']]], '$DE ∥ OA$'),
                    },
                    {
                      q: 'النسب الثلاث:',
                      choices: ['$BO/BD = BA/BE = OA/DE$', '$BO/OD = BA/AE = OA/DE$', '$BO/BD = BA/BE = DE/OA$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: 'مبرهنة النسب الثلاث في المثلث $EBD$ مع $(OA) ∥ (DE)$',
                      explain: F(p2, [['$BO/BD$', ['QB', 'DO']], ['$BA/BE$', ['BA', 'AE']], ['$OA/DE$', ['OA', 'DE']]], '$BO/BD = BA/BE = OA/DE$'),
                    },
                    {
                      q: 'نعوّض $BO = 2r$ و $BD = 3r$ :',
                      choices: ['$BA/BE = 2/3$ ، فـ $BA = 2/3 EB$', '$BA/BE = 1/2$', '$BA/BE = 3/2$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$BD = DO + OB = r + 2r = 3r$',
                      explain: L('$BO/BD = 2r/3r = 2/3$', '$BA/BE = 2/3$', '$BA = 2/3 EB$'),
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
