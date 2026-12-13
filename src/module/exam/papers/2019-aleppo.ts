import type { Paper } from '../paper'
import type { Explain, Figure } from '@/module/lesson/types'

// دورة 2019 — محافظة حلب (أسئلة دورات 2018–2021، PDF ص 49–52). لا يوجد سلّم رسمي للبنود: درجات الخطوات تقديرية.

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

/** التمرين الثاني: MNK قائم في N ، NK = √8 و MN = √32 */
const mnk: Figure = {
  points: [
    { id: 'N', x: 0, y: 0, at: 'sw' },
    { id: 'M', x: 5.66, y: 0, at: 'se' },
    { id: 'K', x: 0, y: 2.83, at: 'nw' },
  ],
  segments: [
    { from: 'N', to: 'M', label: '√32' },
    { from: 'N', to: 'K', label: '√8' },
    { from: 'K', to: 'M' },
  ],
  angles: [
    { at: 'N', from: 'M', to: 'K', right: true },
    { at: 'M', from: 'K', to: 'N' },
  ],
}

/** التمرين الثالث (من درس النسب الثلاث geo-2-1): (AB) ∥ (NM) ، و (BM) و (AN) يتقاطعان في C ، و O تقاطع [AM] و [NB] */
const f3: Figure = {
  points: [
    { id: 'C', x: 1, y: 6.71, at: 'n' },
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 3, y: 0, at: 'se' },
    { id: 'M', x: 2.4, y: 2.01, at: 'e' },
    { id: 'N', x: 0.3, y: 2.01, at: 'w' },
    { id: 'O', x: 1.41, y: 1.18, at: 's' },
  ],
  segments: [
    { from: 'C', to: 'N' },
    { from: 'N', to: 'A' },
    { from: 'C', to: 'M' },
    { from: 'M', to: 'B', label: '2.1' },
    { from: 'A', to: 'B', label: '3' },
    { from: 'N', to: 'M', color: '#c0392b' },
    { from: 'A', to: 'O', dashed: true },
    { from: 'O', to: 'M', dashed: true },
    { from: 'N', to: 'O', dashed: true },
    { from: 'O', to: 'B', dashed: true },
  ],
}

/** التمرين الخامس: [BA] قطر، (ED) مماس في E ، BÔE = 120° */
const f5: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -2, y: 0, at: 'w' },
    { id: 'A', x: 2, y: 0, at: 'ne' },
    { id: 'D', x: 4, y: 0, at: 'e' },
    { id: 'E', x: 1, y: -1.73, at: 's' },
  ],
  segments: [
    { from: 'B', to: 'O' },
    { from: 'O', to: 'A' },
    { from: 'A', to: 'D' },
    { from: 'O', to: 'E' },
    { from: 'E', to: 'D' },
    { from: 'E', to: 'A', dashed: true },
  ],
  circles: [{ center: 'O', r: 2 }],
  angles: [
    { at: 'O', from: 'B', to: 'E', label: '120°' },
    { at: 'O', from: 'E', to: 'A' },
    { at: 'E', from: 'O', to: 'D', right: true },
    { at: 'D', from: 'E', to: 'O' },
  ],
}

/** المسألة الثانية: C′ قطرها [AB] ومركزها O′ ، C قطرها [AO′] ومركزها O ، DÂO = 30° ، (NB) مماس لـ C′ */
const p2: Figure = {
  points: [
    { id: 'A', x: 0, y: 8, at: 'n' },
    { id: 'O', x: 0, y: 6, at: 'w' },
    { id: 'Q', x: 0, y: 4, label: 'O′', at: 'w' },
    { id: 'B', x: 0, y: 0, at: 's' },
    { id: 'D', x: 1.73, y: 5, at: 'e' },
    { id: 'E', x: 3.46, y: 2, at: 'e' },
    { id: 'N', x: 4.62, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'O' },
    { from: 'O', to: 'Q' },
    { from: 'Q', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'N' },
    { from: 'B', to: 'N' },
    { from: 'O', to: 'D' },
    { from: 'Q', to: 'D' },
    { from: 'Q', to: 'E' },
  ],
  circles: [
    { center: 'O', r: 2 },
    { center: 'Q', r: 4 },
  ],
  angles: [
    { at: 'A', from: 'O', to: 'D', label: '30°' },
    { at: 'B', from: 'Q', to: 'N', right: true },
    { at: 'O', from: 'D', to: 'Q' },
    { at: 'Q', from: 'E', to: 'B' },
    { at: 'D', from: 'Q', to: 'N' },
  ],
  texts: [
    { x: -2.6, y: 6.6, text: 'C' },
    { x: -4.2, y: 2, text: 'C′' },
  ],
}

export const paper_2019_aleppo: Paper = {
  id: '2019-aleppo',
  year: 2019,
  label: 'دورة 2019 — حلب',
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
              page: 30,
              q: 'قيمة العدد $(2³/4³)$ تساوي:',
              options: ['$27/2$', '$1/2$', '$1/8$'],
              answer: 2,
              mark: 15,
              why: '$a³/b³ = (a/b)³$ ، فنختزل الكسر أولاً.',
              explain: L('$2³/4³ = (2/4)³$', '$= (1/2)³$', '$= 1/8$'),
            },
          ],
        },
        {
          title: 'السؤال 2',
          marks: 15,
          lessons: ['geo-1-3'],
          items: [
            {
              kind: 'mcq',
              page: 11,
              q: 'إذا كانت $cos 80° = sin x$ ، فإن $x$ تساوي:',
              options: ['$80°$', '$10°$', '$40°$'],
              answer: 1,
              mark: 15,
              why: 'جيب زاوية = تجيب متمّمتها: $sin x = cos(90° − x)$',
              explain: L('$sin x = cos(90° − x)$', '$90° − x = 80°$', '$x = 10°$'),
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
              page: 9,
              q: 'القاسم المشترك الأكبر للعددين $36$ , $54$ هو:',
              options: ['$18$', '$6$', '$12$'],
              answer: 0,
              mark: 15,
              why: '$6$ و $12$ قاسمان مشتركان لكنهما ليسا الأكبر.',
              explain: { kind: 'divisors', a: 36, b: 54 },
            },
          ],
        },
        {
          title: 'السؤال 4',
          marks: 15,
          lessons: ['alg-1-4'],
          items: [
            {
              kind: 'mcq',
              page: 17,
              q: 'العدد $√((−1/2)²)$ يساوي:',
              options: ['$1/2$', '$−1/2$', '$1/4$'],
              answer: 0,
              mark: 15,
              why: 'الجذر التربيعي عدد موجب: $√(a²) = |a|$',
              explain: L('$(−1/2)² = 1/4$', '$√(1/4) = 1/2$', 'الجذر التربيعي لا يكون سالباً'),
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
              q: 'المجسم الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ من الفراغ التي تحقق $OM > R$',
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
              q: 'مساحة السطح الكروي تعطى بالعلاقة $S = 4πR²$',
              answer: true,
              why: 'دستور مساحة سطح كرة نصف قطرها $R$',
              explain: L('مساحة سطح الكرة = المساحة الجانبية للأسطوانة التي تحويها', '$2πR × 2R = 4πR²$', 'فالعبارة صح'),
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
              q: 'السطح الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ في الفراغ التي تحقق $OM = R$',
              answer: true,
              why: 'تعريف السطح الكروي: نقاط الفراغ التي بعدها عن المركز يساوي $R$',
              explain: F(sphere, [['كل نقطة من السطح الكروي بعدها عن $O$ يساوي $R$', ['N', 'S', 'A', 'B']], ['$ON = OS = OA = OB = R$', ['NS', 'AB']]], 'السطح الكروي: $OM = R$ ، فالعبارة صح'),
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
          lessons: ['alg-2-2', 'alg-2-3', 'alg-3-2'],
          items: [
            {
              kind: 'exercise',
              page: 33,
              q: 'لتكن:\n$A = (x − 2)² + 3(x − 2)$\n$B = (x + 1)(x − 2)$\nالمطلوب:',
              parts: [
                {
                  q: '1) انشر كلاً من $A$ و $B$ ثم قارن بين $A$ و $B$',
                  steps: [
                    {
                      q: '$(x − 2)² =$',
                      choices: ['$x² − 4x + 4$', '$x² + 4$', '$x² − 2x + 4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'مطابقة مربع الفرق: $(a − b)² = a² − 2ab + b²$',
                      explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$2$', terms: ['$x²$', '$4x$', '$4$'] },
                    },
                    {
                      q: '$A =$',
                      choices: ['$x² − x − 2$', '$x² − 7x − 2$', '$x² − x + 10$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$3(x − 2) = 3x − 6$ ثم نجمع الحدود المتشابهة.',
                      explain: L('$A = x² − 4x + 4 + 3x − 6$', '$A = x² − x − 2$'),
                    },
                    {
                      q: '$B =$',
                      choices: ['$x² − x − 2$', '$x² + x − 2$', '$x² − 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب كل حد من القوس الأول بكل حد من القوس الثاني.',
                      explain: L('$B = x × x + x × (−2) + 1 × x + 1 × (−2)$', '$= x² − 2x + x − 2$', '$= x² − x − 2$'),
                    },
                    {
                      q: 'المقارنة:',
                      choices: ['$A = B$', '$A > B$', '$A < B$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: 'النشران متطابقان لكل $x$',
                      explain: L('$A = x² − x − 2$', '$B = x² − x − 2$', '$A = B$'),
                    },
                  ],
                },
                {
                  q: '2) حلّ المعادلة $A = 0$',
                  steps: [
                    {
                      q: 'بما أن $A = B$ نكتب:',
                      choices: ['$(x + 1)(x − 2) = 0$', '$x² − x = 2$ ، $x = 2$ فقط', '$(x − 1)(x + 2) = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'شكل الجداء يسمح بخاصة الجداء الصفري.',
                      explain: L('$A = (x − 2)[(x − 2) + 3]$', '$A = (x − 2)(x + 1)$', '$A = 0$ ⇔ $(x + 1)(x − 2) = 0$'),
                    },
                    {
                      q: 'الحلان:',
                      choices: ['$x = −1$ أو $x = 2$', '$x = 1$ أو $x = −2$', '$x = 2$ فقط'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'الجداء معدوم إذا انعدم أحد عوامله.',
                      explain: L('$x + 1 = 0$ ⇒ $x = −1$', '$x − 2 = 0$ ⇒ $x = 2$'),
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
          lessons: ['alg-1-4', 'geo-1-2'],
          items: [
            {
              kind: 'exercise',
              page: 19,
              figure: mnk,
              q: '$MNK$ مثلث قائم في $N$ ، و $NK = √8$ و $MN = √32$ ، المطلوب:',
              parts: [
                {
                  q: '1) اكتب كلاً من $NK$ و $MN$ بالشكل $a√2$',
                  steps: [
                    {
                      q: '$NK = √8 =$',
                      choices: ['$2√2$', '$4√2$', '$8√2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$8 = 4 × 2$ و $√4 = 2$',
                      explain: { kind: 'sqrt', c: 8 },
                    },
                    {
                      q: '$MN = √32 =$',
                      choices: ['$4√2$', '$16√2$', '$2√8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$32 = 16 × 2$ و $√16 = 4$',
                      explain: { kind: 'sqrt', c: 32 },
                    },
                  ],
                },
                {
                  q: '2) احسب $tan M$ واكتبه بأبسط صيغة.',
                  steps: [
                    {
                      q: '$tan M =$',
                      choices: ['$NK/MN$', '$MN/NK$', '$NK/MK$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الظل = المقابلة ÷ المجاورة.',
                      explain: F(mnk, [['المقابلة للزاوية $M$ : $NK$', ['∠KMN', 'NK']], ['المجاورة للزاوية $M$ : $MN$', ['NM']]], '$tan M = NK/MN$'),
                    },
                    {
                      q: '$tan M =$',
                      choices: ['$1/2$', '$2$', '$1/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نختصر $√2$ من البسط والمقام.',
                      explain: L('$tan M = 2√2/4√2$', '$= 2/4$', '$= 1/2$'),
                    },
                  ],
                },
                {
                  q: '3) احسب $MK$',
                  steps: [
                    {
                      q: 'فيثاغورث في $MNK$ القائم في $N$ : $MK² =$',
                      choices: ['$32 + 8 = 40$', '$32 − 8 = 24$', '$(√32 + √8)² = 72$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الوتر هو $MK$ المقابل للزاوية القائمة.',
                      explain: F(mnk, [['الوتر $MK$', ['KM']], ['$MK² = MN² + NK²$', ['NM', 'NK']]], '$MK² = 32 + 8 = 40$'),
                    },
                    {
                      q: '$MK =$',
                      choices: ['$2√10$', '$4√10$', '$√20$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$40 = 4 × 10$',
                      explain: { kind: 'sqrt', c: 40 },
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
          lessons: ['geo-2-1', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 24,
              figure: f3,
              q: 'في الشكل المجاور $AB ∥ NM$ و $(BM)$ و $(AN)$ متقاطعان في $C$ ، حيث $AB = 3$ ، $MB = 2.1$ ، $BC = 7$',
              parts: [
                {
                  q: '1) احسب $MN$ واستنتج نوع المثلث $MNB$',
                  steps: [
                    {
                      q: 'من مبرهنة النسب الثلاث:',
                      choices: ['$CN/CA = CM/CB = NM/AB$', '$CN/NA = CM/MB = NM/AB$', '$CN/CA = CM/CB = AB/NM$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'في المثلث $CAB$ : $(NM) ∥ (AB)$',
                      explain: F(f3, [['$CN/CA$', ['CN', 'NA']], ['$CM/CB$', ['CM', 'MB']], ['$NM/AB$', ['NM', 'AB']]], '$CN/CA = CM/CB = NM/AB$'),
                    },
                    {
                      q: '$CM = CB − MB$ :',
                      choices: ['$CM = 4.9$', '$CM = 9.1$', '$CM = 2.1$'],
                      answer: 0,
                      mark: 5,
                      tag: 'sub',
                      why: '$M$ بين $C$ و $B$',
                      explain: L('$CM = 7 − 2.1$', '$CM = 4.9$'),
                    },
                    {
                      q: 'نعوّض في $CM/CB = NM/AB$ :',
                      choices: ['$NM = 2.1$', '$NM = 4.29$', '$NM = 0.9$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نضرب طرفي النسبة بـ $3$',
                      explain: L('$4.9/7 = NM/3$', '$NM = 3 × 4.9 ÷ 7$', '$NM = 2.1$'),
                    },
                    {
                      q: 'نوع المثلث $MNB$ :',
                      choices: ['متساوي الساقين', 'متساوي الأضلاع', 'قائم في $M$'],
                      answer: 0,
                      mark: 5,
                      tag: 'result',
                      why: '$NM = MB = 2.1$',
                      explain: F(f3, [['$NM = 2.1$ و $MB = 2.1$', ['NM', 'MB']]], '$MNB$ متساوي الساقين رأسه $M$'),
                    },
                  ],
                },
                {
                  q: '2) بفرض $O$ نقطة تقاطع $NB$ و $AM$ ، أثبت أن المثلث $OMN$ تصغير للمثلث $OAB$ ، وأوجد معامل التصغير.',
                  steps: [
                    {
                      q: '$OMN$ تصغير لـ $OAB$ لأن:',
                      choices: ['$(NM) ∥ (AB)$ و $(AM)$ و $(BN)$ متقاطعان في $O$ ، فأضلاع $OMN$ متناسبة مع أضلاع $OAB$', '$OM = OA$ و $ON = OB$', 'المثلثان متساويا الساقين'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'مبرهنة النسب الثلاث في الشكل «فراشة» مع $(NM) ∥ (AB)$',
                      explain: F(f3, [['$(NM) ∥ (AB)$', ['NM', 'AB']], ['$O$ تقاطع $[AM]$ و $[NB]$', ['AO', 'OM', 'NO', 'OB']], ['$OM/OA = ON/OB = MN/AB$']], '$OMN$ تصغير للمثلث $OAB$'),
                    },
                    {
                      q: 'معامل التصغير $K$ :',
                      choices: ['$K = MN/AB = 2.1/3 = 7/10$', '$K = AB/MN = 10/7$', '$K = MB/BC = 0.3$'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'معامل التصغير = ضلع الصورة ÷ مقابله في الأصل، وهو أصغر من $1$',
                      explain: L('$K = MN/AB$', '$K = 2.1/3$', '$K = 7/10 = 0.7$'),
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
          lessons: ['alg-6-1', 'alg-6-2'],
          items: [
            {
              kind: 'tree',
              page: 98,
              q: 'تأمّل حجر نرد متوازناً كُتب على كل وجه من أوجهه الستة أحد الأرقام: $6, 5, 4, 3, 2, 1$ ، نلقي حجر النرد كيفياً ونسمّي نتيجة التجربة رقم الوجه العلوي لحجر النرد. ارسم شجرة الإمكانات وزوّد فروعها باحتمالات النتائج.',
              tree: [
                { label: '$1$', p: '$1/6$' },
                { label: '$2$', p: '$1/6$' },
                { label: '$3$', p: '$1/6$' },
                { label: '$4$', p: '$1/6$' },
                { label: '$5$', p: '$1/6$' },
                { label: '$6$', p: '$1/6$' },
              ],
              tiles: ['$1/6$', '$1/2$', '$1/3$'],
              mark: 20,
              why: 'النرد متوازن فالنتائج الست متساوية الاحتمال.',
              explain: { kind: 'lines', lines: ['النتائج الممكنة: $1, 2, 3, 4, 5, 6$ ، فرع لكل نتيجة', '$6$ نتائج متساوية الاحتمال ⇒ احتمال كل فرع $1/6$', 'تحقق: $6 × 1/6 = 1$'] },
            },
            {
              kind: 'exercise',
              page: 98,
              q: 'تأمّل حجر نرد متوازناً كُتب على كل وجه من أوجهه الستة أحد الأرقام: $6, 5, 4, 3, 2, 1$ ، نلقي حجر النرد كيفياً ونسمّي نتيجة التجربة رقم الوجه العلوي لحجر النرد.',
              parts: [
                {
                  q: '2) الحدث $A$ : الحصول على عدد فردي، احسب احتمال $A$',
                  steps: [
                    {
                      q: '$p(A) =$',
                      choices: ['$3/6 = 1/2$', '$1/6$', '$4/6$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: 'الأعداد الفردية: $1$ ، $3$ ، $5$',
                      explain: L('$A = {1, 3, 5}$', '$p(A) = 1/6 + 1/6 + 1/6$', '$p(A) = 3/6 = 1/2$'),
                    },
                  ],
                },
                {
                  q: '3) الحدث $B$ : الحصول على عدد أكبر تماماً من $2$ ، احسب احتمال $B$',
                  steps: [
                    {
                      q: '$p(B) =$',
                      choices: ['$4/6 = 2/3$', '$5/6$', '$3/6$'],
                      answer: 0,
                      mark: 20,
                      tag: 'result',
                      why: '«أكبر تماماً من $2$» لا تشمل $2$',
                      explain: L('$B = {3, 4, 5, 6}$', '$p(B) = 4/6$', '$p(B) = 2/3$'),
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
          lessons: ['geo-3-1', 'geo-1-4'],
          items: [
            {
              kind: 'exercise',
              page: 44,
              figure: f5,
              q: 'في الشكل المجاور: $ED$ مماس للدائرة $C$ التي مركزها $O$ ، $BÔE = 120°$ . المطلوب:',
              parts: [
                {
                  q: '1) احسب قياسات الزوايا $OÊD$ ، $EÔA$',
                  steps: [
                    {
                      q: '$OÊD =$',
                      choices: ['$90°$', '$60°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'المماس يعامد نصف القطر في نقطة التماس.',
                      explain: F(f5, [['$(ED)$ مماس في $E$', ['ED']], ['$[OE]$ نصف قطر', ['OE']]], '$OÊD = 90°$'),
                    },
                    {
                      q: '$EÔA =$',
                      choices: ['$60°$', '$120°$', '$30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$BÔE$ و $EÔA$ متجاورتان متكاملتان ($[BA]$ قطر).',
                      explain: F(f5, [['$BÔE = 120°$', ['∠BOE']], ['$BÔE + EÔA = 180°$', ['∠EOA']]], '$EÔA = 180° − 120° = 60°$'),
                    },
                  ],
                },
                {
                  q: '2) أثبت أن المثلث $AEO$ متساوي الأضلاع.',
                  steps: [
                    {
                      q: 'المثلث $AEO$ متساوي الأضلاع لأن:',
                      choices: ['$OE = OA$ (نصفا قطر) فهو متساوي الساقين وفيه زاوية $60°$', '$OE = ED$', '$EÔA = 90°$'],
                      answer: 0,
                      mark: 20,
                      tag: 'method',
                      why: 'المثلث المتساوي الساقين الذي فيه زاوية $60°$ متساوي الأضلاع.',
                      explain: F(f5, [['$OE = OA = r$', ['OE', 'OA']], ['$EÔA = 60°$', ['∠EOA']], ['زاويتا القاعدة: $(180° − 60°) ÷ 2 = 60°$', ['EA']]], '$AEO$ متساوي الأضلاع'),
                    },
                  ],
                },
                {
                  q: '3) استنتج أن $OD = 2AD$',
                  steps: [
                    {
                      q: 'في المثلث $OED$ القائم في $E$ : $ED̂O = 30°$ ، إذن:',
                      choices: ['$OE = 1/2 OD$', '$OE = 2OD$', '$OE = OD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الضلع المقابل لزاوية $30°$ في مثلث قائم يساوي نصف الوتر.',
                      explain: F(f5, [['$ED̂O = 180° − (90° + 60°) = 30°$', ['∠EDO']], ['$OE$ يقابل الزاوية $30°$ والوتر $OD$', ['OE', 'OA', 'AD']]], '$OE = 1/2 OD$'),
                    },
                    {
                      q: 'وبما أن $OA = OE$ :',
                      choices: ['$OA = 1/2 OD$ ، فـ $A$ منتصف $[OD]$ و $OD = 2AD$', '$OA = OD$', '$AD = 2OD$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$A$ على $[OD]$ و $OA = AD$',
                      explain: L('$OA = OE = 1/2 OD$', '$AD = OD − OA = 1/2 OD$', '$OD = 2AD$'),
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
              page: 81,
              q: 'ليكن $f$ التابع المعرّف بالعلاقة $f(x) = 2x + 3$ خطّه البياني $Δ$ ، والمطلوب:',
              parts: [
                {
                  q: '1) جد $f(0)$ ، $f(−1)$',
                  steps: [
                    {
                      q: '$f(0) =$',
                      choices: ['$3$', '$5$', '$0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نعوّض $x = 0$ في عبارة التابع.',
                      explain: L('$f(0) = 2 × 0 + 3$', '$= 3$'),
                    },
                    {
                      q: '$f(−1) =$',
                      choices: ['$1$', '$5$', '$−5$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$2 × (−1) = −2$',
                      explain: L('$f(−1) = 2 × (−1) + 3$', '$= −2 + 3$', '$= 1$'),
                    },
                  ],
                },
                {
                  q: '2) جد قيم $x$ التي تجعل $f(x) = −1$',
                  steps: [
                    {
                      q: 'نحلّ المعادلة:',
                      choices: ['$2x + 3 = −1$', '$2 × (−1) + 3$', '$2x + 3 = 0$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'نبحث عن السلف: $x$ صورته $−1$',
                      explain: L('$f(x) = −1$', '$2x + 3 = −1$'),
                    },
                    {
                      q: 'الحل:',
                      choices: ['$x = −2$', '$x = 1$', '$x = 2$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'ننقل $3$ ثم نقسم على $2$',
                      explain: L('$2x + 3 = −1$', '$2x = −4$', '$x = −2$'),
                    },
                  ],
                },
                {
                  q: '3) حلّ جبرياً جملة المعادلتين:\n$Δ: y = 2x + 3$\n$d: y − x = 1$',
                  steps: [
                    {
                      q: 'نعوّض $y = 2x + 3$ في $d$ :',
                      choices: ['$2x + 3 − x = 1$', '$2x + 3 + x = 1$', '$2x − x = 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'طريقة التعويض: $y$ معطى بدلالة $x$ في $Δ$',
                      explain: L('$y − x = 1$', '$(2x + 3) − x = 1$'),
                    },
                    {
                      q: '$x =$ و $y =$ :',
                      choices: ['$x = −2$ ، $y = −1$', '$x = 2$ ، $y = 7$', '$x = −2$ ، $y = 1$'],
                      answer: 0,
                      mark: 10,
                      tag: 'sub',
                      why: 'نعوّض قيمة $x$ في $Δ$ لنجد $y$',
                      explain: L('$x + 3 = 1$ ⇒ $x = −2$', '$y = 2 × (−2) + 3 = −1$'),
                    },
                    {
                      q: 'حلّ الجملة:',
                      choices: ['$(−2, −1)$', '$(−1, −2)$', '$(2, 1)$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الحل ثنائية مرتبة $(x, y)$',
                      explain: L('$Δ$ : $2(−2) + 3 = −1$ ✓', '$d$ : $−1 − (−2) = 1$ ✓', 'الحل $(−2, −1)$'),
                    },
                  ],
                },
              ],
            },
            {
              kind: 'plot',
              page: 72,
              q: '4) في معلم متجانس ارسم المستقيم $(Δ)$ والمستقيم $(d)$ وأوجد إحداثيات نقطة تقاطع المستقيمين $d$ و $Δ$.\n$Δ: y = 2x + 3$\n$d: y − x = 1$',
              tasks: [
                {
                  do: 'line',
                  q: 'ارسم المستقيم $Δ: y = 2x + 3$',
                  line: { eq: '$Δ$', m: 2, c: 3 },
                  mark: 10,
                  why: 'نعوّض قيمتين لـ $x$ في $y = 2x + 3$',
                  explain: { kind: 'graph', steps: ['$x = 0$ ⇒ $y = 3$', '$x = −1$ ⇒ $y = 1$'], graph: { lines: [{ eq: '$Δ: y = 2x + 3$', m: 2, c: 3 }], points: [{ x: 0, y: 3 }, { x: -1, y: 1 }] } },
                },
                {
                  do: 'line',
                  q: 'ارسم المستقيم $d: y − x = 1$',
                  line: { eq: '$d$', m: 1, c: 1 },
                  mark: 10,
                  why: 'نكتب $y = x + 1$ ونعوّض قيمتين لـ $x$.',
                  explain: { kind: 'graph', steps: ['$y − x = 1$ ⇒ $y = x + 1$', '$x = 0$ ⇒ $y = 1$', '$x = −1$ ⇒ $y = 0$'], graph: { lines: [{ eq: '$d: y = x + 1$', m: 1, c: 1 }], points: [{ x: 0, y: 1 }, { x: -1, y: 0 }] } },
                },
                {
                  do: 'point',
                  q: 'عيّن نقطة تقاطع المستقيمين',
                  x: -2,
                  y: -1,
                  mark: 10,
                  why: 'نقطة التقاطع هي حل الجملة في الطلب الثالث.',
                  explain: {
                    kind: 'graph',
                    graph: { lines: [{ eq: '$Δ: y = 2x + 3$', m: 2, c: 3 }, { eq: '$d: y = x + 1$', m: 1, c: 1 }] },
                    meet: [-2, -1],
                    result: 'نقطة التقاطع $(−2, −1)$ — ونتحقق: $2(−2) + 3 = −1$ و $−1 − (−2) = 1$',
                  },
                },
              ],
            },
          ],
        },
        {
          title: 'المسألة الثانية',
          marks: 100,
          lessons: ['geo-3-1', 'geo-3-2', 'geo-2-3'],
          items: [
            {
              kind: 'exercise',
              page: 43,
              figure: p2,
              q: 'في الشكل المجاور: $C$ و $C′$ دائرتان متماستان في النقطة $A$ ، الدائرة $C′$ قطرها $AB$ ومركزها $O′$ ، والدائرة $C$ قطرها $AO′$ ومركزها $O$ ، و $(NB)$ مماس للدائرة $C′$ ، وقياس الزاوية $DÂO = 30°$ ، المطلوب:',
              parts: [
                {
                  q: '1- احسب قياس كلٍّ من القوسين $EB$ ، $DO′$',
                  steps: [
                    {
                      q: 'القوس $EB$ من الدائرة $C′$ :',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$EÂB$ محيطية في $C′$ تقابل القوس $EB$ ، والمحيطية نصف القوس.',
                      explain: F(p2, [['$EÂB = DÂO = 30°$ (الضلعان نفساهما)', ['∠OAD']], ['$EÂB$ محيطية في $C′$', ['○Q']], ['القوس $EB = 2 × 30°$']], 'القوس $EB = 60°$'),
                    },
                    {
                      q: 'القوس $DO′$ من الدائرة $C$ :',
                      choices: ['$60°$', '$30°$', '$120°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$DÂO′$ محيطية في $C$ تقابل القوس $DO′$',
                      explain: F(p2, [['$DÂO′ = 30°$ محيطية في $C$', ['∠OAD', '○O']], ['القوس $DO′ = 2 × 30°$']], 'القوس $DO′ = 60°$'),
                    },
                  ],
                },
                {
                  q: '2- أثبت أن $DÔO′ = EÔ′B$ ، واستنتج أن $O′E ∥ OD$',
                  steps: [
                    {
                      q: '$DÔO′$ و $EÔ′B$ :',
                      choices: ['مركزيتان تقابلان قوسين قياس كلٍّ منهما $60°$ ، فـ $DÔO′ = EÔ′B = 60°$', 'محيطيتان قياس كلٍّ منهما $30°$', '$DÔO′ = 60°$ و $EÔ′B = 120°$'],
                      answer: 0,
                      mark: 15,
                      tag: 'method',
                      why: 'الزاوية المركزية تساوي ضعف المحيطية التي تشترك معها بالقوس.',
                      explain: F(p2, [['$DÔO′$ مركزية في $C$ تقابل القوس $DO′$', ['∠DOQ']], ['$EÔ′B$ مركزية في $C′$ تقابل القوس $EB$', ['∠EQB']]], '$DÔO′ = EÔ′B = 2 × 30° = 60°$'),
                    },
                    {
                      q: 'نستنتج $O′E ∥ OD$ لأن:',
                      choices: ['$DÔO′$ و $EÔ′B$ متساويتان وفي وضع تناظر بالنسبة للقاطع $(AB)$', '$OD = O′E$', '$OD$ و $O′E$ نصفا قطرين'],
                      answer: 0,
                      mark: 15,
                      tag: 'result',
                      why: 'تساوي زاويتين متناظرتين يعني توازي المستقيمين.',
                      explain: F(p2, [['$DÔO′ = EÔ′B$', ['∠DOQ', '∠EQB']], ['متناظرتان بالقاطع $(AB)$', ['OQ', 'QB']]], '$(O′E) ∥ (OD)$'),
                    },
                  ],
                },
                {
                  q: '3- أثبت أن الرباعي $BNDO′$ دائري، وعيّن مركز الدائرة المارة برؤوسه.',
                  steps: [
                    {
                      q: '$AD̂O′$ :',
                      choices: ['$90°$ لأنها محيطية تقابل القطر $[AO′]$ في $C$', '$60°$', '$30°$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: 'الزاوية المحيطية التي تقابل نصف دائرة قائمة.',
                      explain: F(p2, [['$[AO′]$ قطر في $C$', ['AO', 'OQ']], ['$D$ على $C$', ['QD']]], '$AD̂O′ = 90°$ ، فـ $O′D̂N = 90°$'),
                    },
                    {
                      q: '$BNDO′$ دائري لأن:',
                      choices: ['$D̂ + B̂ = 90° + 90° = 180°$ متقابلتان متكاملتان', '$D̂ = B̂$ متجاورتان', '$NB = ND$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: '$O′B̂N = 90°$ لأن المماس $(NB)$ يعامد نصف القطر $[O′B]$',
                      explain: F(p2, [['$O′D̂N = 90°$', ['∠QDN']], ['$O′B̂N = 90°$ (مماس)', ['∠QBN']], ['زاويتان متقابلتان متكاملتان']], '$BNDO′$ رباعي دائري'),
                    },
                    {
                      q: 'مركز الدائرة المارة برؤوسه:',
                      choices: ['منتصف $[NO′]$', 'النقطة $O′$', 'منتصف $[DB]$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'الزاويتان القائمتان في $D$ و $B$ تقابلان $[NO′]$ ، فهو قطر الدائرة.',
                      explain: F(p2, [['$O′D̂N = 90°$ و $O′B̂N = 90°$ تقابلان $[NO′]$'], ['$[NO′]$ قطر في الدائرة المارة بالرؤوس']], 'المركز منتصف $[NO′]$'),
                    },
                  ],
                },
                {
                  q: '4- احسب النسبة: مساحة المثلث $AOD$ ÷ مساحة المثلث $AO′E$',
                  steps: [
                    {
                      q: 'نسبة التصغير من $AO′E$ إلى $AOD$ :',
                      choices: ['$K = AO/AO′ = 1/2$', '$K = AO′/AO = 2$', '$K = AO/AB = 1/4$'],
                      answer: 0,
                      mark: 10,
                      tag: 'method',
                      why: '$(OD) ∥ (O′E)$ ، و $O$ منتصف $[AO′]$',
                      explain: F(p2, [['$(OD) ∥ (O′E)$', ['OD', 'QE']], ['$AO = r$ و $AO′ = 2r$', ['AO', 'OQ']]], '$K = 1/2$'),
                    },
                    {
                      q: 'النسبة $S(AOD)/S(AO′E) =$',
                      choices: ['$1/4$', '$1/2$', '$1/8$'],
                      answer: 0,
                      mark: 10,
                      tag: 'result',
                      why: 'نسبة المساحتين = مربع نسبة التصغير.',
                      explain: L('$S(AOD)/S(AO′E) = K²$', '$= (1/2)²$', '$= 1/4$'),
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
