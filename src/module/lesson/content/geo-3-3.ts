import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثالثة، الدرس 3: المضلّعات المنتظمة (ص 51 – 53).
// الرؤوس محسوبة على الدائرة بـ cos/sin ومقرّبة لرقمين عشريين.

/** مثلث متساوي الأضلاع في دائرة نصف قطرها 3 (ص 51) */
const TRI: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: -2.6, y: -1.5, at: 'sw' },
    { id: 'C', x: 2.6, y: -1.5, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'C' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'A', to: 'B' },
    { at: 'O', from: 'B', to: 'C' },
    { at: 'O', from: 'C', to: 'A' },
  ],
}

/** مربع في دائرة نصف قطرها 3 (ص 51) */
const SQ: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -2.12, y: -2.12, at: 'sw' },
    { id: 'B', x: 2.12, y: -2.12, at: 'se' },
    { id: 'C', x: 2.12, y: 2.12, at: 'ne' },
    { id: 'D', x: -2.12, y: 2.12, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'A', to: 'B', right: true }],
}

/** مسدس منتظم في دائرة نصف قطرها 3 (ص 51) */
const HEX_PTS: Figure['points'] = [
  { id: 'O', x: 0, y: 0, at: 's' },
  { id: 'A', x: -1.5, y: 2.6, at: 'nw' },
  { id: 'B', x: 1.5, y: 2.6, at: 'ne' },
  { id: 'C', x: 3, y: 0, at: 'e' },
  { id: 'D', x: 1.5, y: -2.6, at: 'se' },
  { id: 'E', x: -1.5, y: -2.6, at: 'sw' },
  { id: 'F', x: -3, y: 0, at: 'w' },
]
const HEX: Figure = {
  points: HEX_PTS,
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
  angles: [
    { at: 'O', from: 'A', to: 'B' },
    { at: 'O', from: 'B', to: 'C' },
    { at: 'O', from: 'C', to: 'D' },
  ],
}

/** مثمن منتظم في دائرة نصف قطرها 3 (ص 52)، الرؤوس كل 45° */
const OCT: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -1.15, y: 2.77, at: 'nw' },
    { id: 'B', x: 1.15, y: 2.77, at: 'ne' },
    { id: 'C', x: 2.77, y: 1.15, at: 'e' },
    { id: 'D', x: 2.77, y: -1.15, at: 'e' },
    { id: 'E', x: 1.15, y: -2.77, at: 'se' },
    { id: 'F', x: -1.15, y: -2.77, at: 'sw' },
    { id: 'G', x: -2.77, y: -1.15, at: 'w' },
    { id: 'H', x: -2.77, y: 1.15, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'F' },
    { from: 'F', to: 'G' },
    { from: 'G', to: 'H' },
    { from: 'H', to: 'A' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'C' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'A', to: 'B', label: '45°' },
    { at: 'B', from: 'A', to: 'O' },
    { at: 'B', from: 'O', to: 'C' },
  ],
}

/** مخمس منتظم في دائرة نصف قطرها 3، الرؤوس كل 72° */
const PENT: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: 2.85, y: 0.93, at: 'e' },
    { id: 'C', x: 1.76, y: -2.43, at: 'se' },
    { id: 'D', x: -1.76, y: -2.43, at: 'sw' },
    { id: 'E', x: -2.85, y: 0.93, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'A' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'C' },
    { from: 'O', to: 'D' },
    { from: 'O', to: 'E' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'A', to: 'B' }],
}

/** دورة 2019 (اللاذقية): مخمس منتظم ABCDE و [AF] قطر */
const PENT_AF: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: 2.85, y: 0.93, at: 'e' },
    { id: 'C', x: 1.76, y: -2.43, at: 'se' },
    { id: 'D', x: -1.76, y: -2.43, at: 'sw' },
    { id: 'E', x: -2.85, y: 0.93, at: 'w' },
    { id: 'F', x: 0, y: -3, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'A' },
    { from: 'A', to: 'F' },
    { from: 'O', to: 'E' },
    { from: 'O', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'E', to: 'A' },
    { at: 'O', from: 'D', to: 'E' },
    { at: 'O', from: 'F', to: 'D' },
  ],
}

/** ص 53: مثلث متساوي الأضلاع في دائرة نصف قطرها 1.4، و H المسقط العمودي لـ O على [AB] */
const TRI_H: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 1.4, at: 'n' },
    { id: 'B', x: -1.21, y: -0.7, at: 'sw' },
    { id: 'C', x: 1.21, y: -0.7, at: 'se' },
    { id: 'H', x: -0.61, y: 0.35, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'H' },
    { from: 'H', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'A', to: 'O', label: '1.4' },
    { from: 'O', to: 'H' },
  ],
  circles: [{ center: 'O', r: 1.4 }],
  angles: [
    { at: 'H', from: 'O', to: 'A', right: true },
    { at: 'A', from: 'H', to: 'O' },
  ],
}

/** دورة 2023: مثلث ADE متساوي الأضلاع طول ضلعه 3 في دائرة مركزها O (نصف قطرها √3)، والمماسان من C */
const ADE: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'D', x: 0, y: 1.73, at: 'n' },
    { id: 'E', x: 1.5, y: -0.87, at: 'se' },
    { id: 'A', x: -1.5, y: -0.87, at: 'sw' },
    { id: 'C', x: 3, y: 1.73, at: 'ne' },
  ],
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
  circles: [{ center: 'O', r: 1.73 }],
  angles: [{ at: 'O', from: 'E', to: 'D' }],
}

/** دورة 2019 (دير الزور): مسدس منتظم رؤوسه E, N, M, D, K, H بالترتيب */
const HEX_DZ: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'E', x: -1.5, y: 2.6, at: 'nw' },
    { id: 'N', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'M', x: 3, y: 0, at: 'e' },
    { id: 'D', x: 1.5, y: -2.6, at: 'se' },
    { id: 'K', x: -1.5, y: -2.6, at: 'sw' },
    { id: 'H', x: -3, y: 0, at: 'w' },
  ],
  segments: [
    { from: 'E', to: 'N' },
    { from: 'N', to: 'M' },
    { from: 'M', to: 'D' },
    { from: 'D', to: 'K' },
    { from: 'K', to: 'H' },
    { from: 'H', to: 'E' },
    { from: 'E', to: 'M' },
    { from: 'M', to: 'K' },
    { from: 'K', to: 'E' },
    { from: 'O', to: 'E' },
    { from: 'O', to: 'N' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'N', to: 'E' }],
}

/** تدرّب ① : مربع في دائرة نصف قطرها 4 */
const SQ4: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'A', x: -2.83, y: -2.83, at: 'sw' },
    { id: 'B', x: 2.83, y: -2.83, at: 'se' },
    { id: 'C', x: 2.83, y: 2.83, at: 'ne' },
    { id: 'D', x: -2.83, y: 2.83, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'O', to: 'A', label: '4' },
    { from: 'O', to: 'B', label: '4' },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [{ at: 'O', from: 'A', to: 'B', right: true }],
}

/** تدرّب ② : مثلث متساوي الأضلاع و M على القوس AB */
const TRI_M: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: -2.6, y: -1.5, at: 'sw' },
    { id: 'C', x: 2.6, y: -1.5, at: 'se' },
    { id: 'M', x: -2.6, y: 1.5, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'M', to: 'A' },
    { from: 'M', to: 'B' },
    { from: 'M', to: 'C' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'M', from: 'A', to: 'C' },
    { at: 'M', from: 'C', to: 'B' },
  ],
}

/** تدرّب ③ : مسدس EFGHIJ داخل مثلث متساوي الأضلاع ABC، كل ضلع مقسوم ثلاثة أقسام متساوية */
const HEX_IN_TRI: Figure = {
  points: [
    { id: 'A', x: 1.5, y: 2.6, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 3, y: 0, at: 'se' },
    { id: 'E', x: 2, y: 1.73, at: 'ne' },
    { id: 'F', x: 2.5, y: 0.87, at: 'e' },
    { id: 'G', x: 2, y: 0, at: 's' },
    { id: 'H', x: 1, y: 0, at: 's' },
    { id: 'I', x: 0.5, y: 0.87, at: 'w' },
    { id: 'J', x: 1, y: 1.73, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'J', mark: 2 },
    { from: 'J', to: 'I', mark: 2 },
    { from: 'I', to: 'B', mark: 2 },
    { from: 'B', to: 'H', mark: 2 },
    { from: 'H', to: 'G', mark: 2 },
    { from: 'G', to: 'C', mark: 2 },
    { from: 'C', to: 'F', mark: 2 },
    { from: 'F', to: 'E', mark: 2 },
    { from: 'E', to: 'A', mark: 2 },
    { from: 'J', to: 'E' },
    { from: 'F', to: 'G' },
    { from: 'H', to: 'I' },
  ],
  fills: [{ pts: ['E', 'F', 'G', 'H', 'I', 'J'], color: '#e6edc0' }],
  angles: [{ at: 'J', from: 'I', to: 'E' }],
}

export const geo_3_3: LessonContent = {
  id: 'geo-3-3',
  title: 'المضلّعات المنتظمة',
  pages: '51 – 53',
  unitKey: 'geometry-3',
  rules: {
    page: '52',
    lines: [
      'المضلع المنتظم هو مضلع قياسات زواياه متساوية وأطوال أضلاعه متساوية.',
      'كل مضلع منتظم قابل للارتسام في دائرة (أي توجد دائرة مارة برؤوسه)، ويسمى مركزها مركز المضلع المنتظم.',
      'إذا كان $[AB]$ ضلعاً في مضلع منتظم مركزه $O$ وعدد أضلاعه $n$ ، كان $∠AOB = 360°/n$',
      'المثلث المتساوي الأضلاع: $∠ABC = 60°$ و $∠AOB = 120°$ ، المربع: $∠ABC = 90°$ و $∠AOB = 90°$ ، المسدس: $∠ABC = 120°$ و $∠AOB = 60°$',
      'طول ضلع المسدس المنتظم يساوي نصف قطر الدائرة المارة برؤوسه.',
    ],
  },
  sections: [
    {
      title: 'نشاط: تعرّف مضلعات منتظمة',
      page: '51',
      hint: 'أضلاع متساوية وزوايا متساوية، ثم الزوايا المركزية في المثلث والمربع والمسدس',
      items: [
        {
          kind: 'mcq',
          page: 51,
          q: 'أيّ المضلعات الآتية مضلع منتظم؟',
          options: ['المعين', 'المستطيل', 'المربع', 'المثلث المتساوي الساقين'],
          answer: 2,
          why: 'المضلع منتظم إذا تساوت أطوال أضلاعه وتساوت قياسات زواياه.',
          explain: {
            kind: 'lines',
            lines: [
              'المعين: أضلاعه متساوية لكن زواياه غير متساوية ← ليس منتظماً.',
              'المستطيل: زواياه متساوية لكن أضلاعه غير متساوية ← ليس منتظماً.',
              'المثلث المتساوي الساقين: ضلعان فقط متساويان ← ليس منتظماً.',
              'المربع: أضلاعه متساوية وزواياه كلها $90°$ ← منتظم.',
            ],
          },
        },
        {
          kind: 'tf',
          page: 51,
          q: 'المعين مضلع منتظم لأن أطوال أضلاعه متساوية.',
          answer: false,
          why: 'لا يكفي تساوي الأضلاع، يجب أن تتساوى الزوايا أيضاً.',
          explain: {
            kind: 'lines',
            lines: ['أضلاع المعين متساوية.', 'لكن زاويتين متقابلتين منه حادتان والأخريين منفرجتان (إلا إذا كان مربعاً).', 'إذن المعين عموماً ليس مضلعاً منتظماً.'],
          },
        },
        {
          kind: 'mcq',
          page: 51,
          figure: TRI,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة مركزها $O$. ما قياس الزاوية $∠AOB$ ؟',
          options: ['$60°$', '$90°$', '$120°$', '$180°$'],
          answer: 2,
          why: 'الزوايا المركزية الثلاث متساوية ومجموعها $360°$',
          explain: {
            kind: 'figure',
            figure: TRI,
            steps: [
              { text: 'المثلثات $OAB$ و $OBC$ و $OCA$ طبوقة (أضلاعها أنصاف أقطار وأضلاع متساوية).', hl: ['OA', 'OB', 'OC'] },
              { text: 'إذن $∠AOB = ∠BOC = ∠COA$', hl: ['∠AOB', '∠BOC', '∠COA'] },
              { text: 'ومجموعها دورة كاملة $360°$', hl: ['∠AOB', '∠BOC', '∠COA'] },
            ],
            result: '$∠AOB = 360°/3 = 120°$',
            hl: ['∠AOB'],
          },
        },
        {
          kind: 'mcq',
          page: 51,
          figure: SQ,
          q: '$ABCD$ مربع مرسوم في دائرة مركزها $O$. ما قياس الزاوية $∠AOB$ ؟',
          options: ['$45°$', '$90°$', '$60°$', '$180°$'],
          answer: 1,
          why: 'قطرا المربع متعامدان، والزوايا المركزية الأربع متساوية.',
          explain: {
            kind: 'figure',
            figure: SQ,
            steps: [
              { text: 'قطرا المربع $[AC]$ و $[BD]$ متقاطعان في $O$', hl: ['AC', 'BD', 'O'] },
              { text: 'الزوايا $∠AOB$ و $∠BOC$ و $∠COD$ و $∠DOA$ متساوية ومجموعها $360°$', hl: ['∠AOB'] },
            ],
            result: '$∠AOB = 360°/4 = 90°$',
            hl: ['∠AOB'],
          },
        },
        {
          kind: 'pick',
          page: 51,
          q: '$ABCDEF$ مسدس منتظم مرسوم في دائرة مركزها $O$. اكبس على الشكل:',
          figure: HEX,
          tasks: [
            {
              q: 'مركز المسدس المنتظم',
              answer: 'O',
              mark: 5,
              why: 'مركز المضلع المنتظم هو مركز الدائرة المارة برؤوسه.',
              explain: { kind: 'figure', figure: HEX, steps: [{ text: 'الدائرة تمر برؤوس المسدس الستة.', hl: ['○O'] }, { text: 'مركزها $O$ هو مركز المسدس.', hl: ['O'] }] },
              result: '$O$ مركز المسدس',
            },
            {
              q: 'الزاوية المركزية التي تقابل الضلع $[BC]$',
              answer: '∠BOC',
              mark: 5,
              why: 'الزاوية المركزية رأسها المركز وضلعاها يمران بطرفي الضلع.',
              explain: { kind: 'figure', figure: HEX, steps: [{ text: 'طرفا الضلع هما $B$ و $C$', hl: ['BC'] }, { text: 'نصل $O$ بـ $B$ و $C$', hl: ['OB', 'OC'] }], result: 'الزاوية المركزية: $∠BOC$', hl: ['∠BOC'] },
              result: '$∠BOC$ تقابل $[BC]$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 51,
          figure: HEX,
          q: '$ABCDEF$ مسدس منتظم مرسوم في دائرة مركزها $O$ ، والمثلثات $OBA$ و $OAF$ و … و $OCB$ طبوقة. احسب القياس المشترك للزوايا المركزية.',
          options: ['$45°$', '$60°$', '$72°$', '$120°$'],
          answer: 1,
          why: 'ست زوايا مركزية متساوية مجموعها $360°$',
          explain: {
            kind: 'figure',
            figure: HEX,
            steps: [
              { text: 'المثلثات الستة طبوقة، إذن $∠BOA = ∠AOF = … = ∠BOC$', hl: ['∠AOB', '∠BOC', '∠COD'] },
              { text: 'الزوايا الست تملأ الدورة: مجموعها $360°$', hl: ['O'] },
            ],
            result: '$360°/6 = 60°$',
            hl: ['∠AOB'],
          },
        },
        {
          kind: 'tf',
          page: 51,
          figure: HEX,
          q: 'طول ضلع المسدس المنتظم يساوي نصف قطر الدائرة المارة برؤوسه.',
          answer: true,
          why: 'المثلث $OAB$ متساوي الساقين وزاوية رأسه $60°$ فهو متساوي الأضلاع.',
          explain: {
            kind: 'figure',
            figure: HEX,
            steps: [
              { text: '$OA = OB$ نصفا قطرين ← $OAB$ متساوي الساقين.', hl: ['OA', 'OB'] },
              { text: '$∠AOB = 60°$ ، إذن كل من زاويتي القاعدة $(180° − 60°)/2 = 60°$', hl: ['∠AOB'] },
              { text: 'زواياه الثلاث $60°$ ← المثلث $OAB$ متساوي الأضلاع.', hl: ['OA', 'OB', 'AB'] },
            ],
            result: '$AB = OA$ : ضلع المسدس = نصف القطر',
            hl: ['AB', 'OA'],
          },
        },
      ],
    },
    {
      title: 'تعلّم: تعريف المضلع المنتظم وخواصه',
      page: '52',
      hint: 'كل مضلع منتظم يرتسم في دائرة، وزاويته المركزية 360° ÷ n',
      items: [
        {
          kind: 'tf',
          page: 52,
          exam: { year: 2019, q: 'س2 – دير الزور' },
          figure: HEX_DZ,
          q: 'كل مضلع منتظم قابل للارتسام في دائرة.',
          answer: true,
          why: 'خاصة: كل مضلع منتظم قابل للارتسام في دائرة، ومركزها مركز المضلع.',
          explain: { kind: 'figure', figure: HEX_DZ, steps: [{ text: 'رؤوس المسدس المنتظم كلها على الدائرة.', hl: ['○O'] }], result: 'كل مضلع منتظم قابل للارتسام في دائرة ← صح' },
        },
        {
          kind: 'mcq',
          page: 52,
          q: 'إذا كان $[AB]$ ضلعاً في مضلع منتظم مركزه $O$ وعدد أضلاعه $n$ ، كان $∠AOB$ يساوي:',
          options: ['$180°/n$', '$360°/n$', '$360° × n$', '$(n − 2) × 180°/n$'],
          answer: 1,
          why: 'الزوايا المركزية الـ $n$ متساوية وتملأ الدورة $360°$',
          explain: { kind: 'lines', lines: ['للمضلع $n$ ضلعاً، فله $n$ زاوية مركزية متساوية.', 'مجموعها دورة كاملة: $360°$', '$∠AOB = 360°/n$'] },
        },
        {
          kind: 'complete',
          page: 52,
          q: 'أكمل جدول الكتاب: قياس الزاوية المركزية $∠AOB$',
          lines: [
            ['المثلث المتساوي الأضلاع $ABC$ : $∠AOB = $', { blank: 0 }],
            ['المربع $ABCD$ : $∠AOB = $', { blank: 1 }],
            ['المسدس المنتظم $ABCDEF$ : $∠AOB = $', { blank: 2 }],
          ],
          tiles: ['$120°$', '$90°$', '$60°$', '$72°$', '$45°$', '$180°$'],
          blanks: [
            { answer: '$120°$', mark: 4, why: '$n = 3$', explain: { kind: 'figure', figure: TRI, steps: [{ text: 'ثلاث زوايا مركزية متساوية.', hl: ['∠AOB', '∠BOC', '∠COA'] }], result: '$360°/3 = 120°$', hl: ['∠AOB'] } },
            { answer: '$90°$', mark: 3, why: '$n = 4$', explain: { kind: 'figure', figure: SQ, steps: [{ text: 'أربع زوايا مركزية متساوية.', hl: ['∠AOB'] }], result: '$360°/4 = 90°$', hl: ['∠AOB'] } },
            { answer: '$60°$', mark: 3, why: '$n = 6$', explain: { kind: 'figure', figure: HEX, steps: [{ text: 'ست زوايا مركزية متساوية.', hl: ['∠AOB', '∠BOC', '∠COD'] }], result: '$360°/6 = 60°$', hl: ['∠AOB'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 52,
          exam: { year: 2026, q: 'س1' },
          figure: HEX,
          q: '$ABCDEF$ مسدّس منتظم مرسوم داخل دائرة مركزه $O$ فإنّ قياس الزاوية $∠AOB$ يساوي:',
          options: ['$30°$', '$45°$', '$60°$', '$72°$'],
          answer: 2,
          why: '$∠AOB = 360°/n$ و $n = 6$',
          explain: { kind: 'figure', figure: HEX, steps: [{ text: 'المسدس له $6$ أضلاع ← $n = 6$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] }, { text: '$∠AOB = 360°/6$', hl: ['∠AOB'] }], result: '$∠AOB = 60°$', hl: ['∠AOB'] },
        },
        {
          kind: 'mcq',
          page: 52,
          exam: { year: 2019, q: 'س1 – طرطوس' },
          figure: PENT,
          q: '$AB$ ضلع في المخمس المنتظم $ABCDE$ والذي مركزه $O$ فإن قياس $∠AOB$ يساوي:',
          options: ['$72°$', '$75°$', '$60°$'],
          answer: 0,
          why: '$∠AOB = 360°/5$',
          explain: { kind: 'figure', figure: PENT, steps: [{ text: 'المخمس له $5$ أضلاع ← $n = 5$', hl: ['AB', 'BC', 'CD', 'DE', 'EA'] }, { text: '$∠AOB = 360°/5$', hl: ['∠AOB'] }], result: '$∠AOB = 72°$', hl: ['∠AOB'] },
        },
        {
          kind: 'mcq',
          page: 52,
          exam: { year: 2019, q: 'س1 – درعا' },
          q: 'إذا كان $AB$ ضلعاً في مضلع منتظم مركزه $O$ وعدد أضلاعه $n = 12$ فإن قياس الزاوية $∠AOB$ يساوي:',
          options: ['$60°$', '$45°$', '$30°$'],
          answer: 2,
          why: '$∠AOB = 360°/n$',
          explain: { kind: 'lines', lines: ['$∠AOB = 360°/n$', '$n = 12$', '$∠AOB = 360/12 = 30°$'] },
        },
        {
          kind: 'tf',
          page: 52,
          exam: { year: 2018, q: 'س2' },
          figure: OCT,
          q: 'النقطة $O$ هي مركز مثمن منتظم أحد أضلاعه $[AB]$ قياس الزاوية $∠AOB$ تساوي $40°$',
          answer: false,
          why: 'للمثمن $8$ أضلاع: $∠AOB = 360°/8 = 45°$',
          explain: { kind: 'lines', lines: ['$∠AOB = 360°/n$', '$n = 8$', '$∠AOB = 360/8 = 45°$ وليس $40°$ ← غلط'] },
        },
        {
          kind: 'tf',
          page: 52,
          exam: { year: 2019, q: 'س2 – دير الزور' },
          figure: HEX_DZ,
          q: 'في الشكل: دائرة مركزها $O$ بداخلها مسدس منتظم رؤوسه $E, N, M, D, K, H$ بالترتيب.\nقياس $∠NOE = 45°$',
          answer: false,
          why: 'للمسدس $6$ أضلاع: $∠NOE = 360°/6 = 60°$',
          explain: { kind: 'figure', figure: HEX_DZ, steps: [{ text: '$[EN]$ ضلع في المسدس المنتظم.', hl: ['EN'] }, { text: '$∠NOE = 360°/6$', hl: ['∠NOE'] }], result: '$∠NOE = 60°$ ← غلط', hl: ['∠NOE'] },
        },
        {
          kind: 'tf',
          page: 52,
          exam: { year: 2019, q: 'س2 – دير الزور' },
          figure: HEX_DZ,
          q: 'في الشكل: دائرة مركزها $O$ بداخلها مسدس منتظم رؤوسه $E, N, M, D, K, H$ بالترتيب.\nالمثلث $EMK$ مثلث متساوي الأضلاع.',
          answer: true,
          why: 'كل ضلع منه يقابل زاوية مركزية $120°$ ، فأضلاعه متساوية.',
          explain: {
            kind: 'figure',
            figure: HEX_DZ,
            steps: [
              { text: 'بين $E$ و $M$ ضلعان من المسدس، فالزاوية المركزية $∠EOM = 2 × 60° = 120°$', hl: ['EM'] },
              { text: 'وكذلك $∠MOK = 120°$ و $∠KOE = 120°$', hl: ['MK', 'KE'] },
              { text: 'زوايا مركزية متساوية ← أوتار متساوية: $EM = MK = KE$', hl: ['EM', 'MK', 'KE'] },
            ],
            result: '$EMK$ متساوي الأضلاع ← صح',
            hl: ['EM', 'MK', 'KE'],
          },
        },
      ],
    },
    {
      title: 'اكتساب معارف: كيف نحسب زاوية مضلع منتظم؟ وكيف نحسب طول ضلعه؟',
      page: '52 – 53',
      hint: 'الزاوية المركزية، ثم المثلث المتساوي الساقين، ثم جيب التمام',
      items: [
        {
          kind: 'exercise',
          page: 52,
          figure: OCT,
          q: '$ABCDEFGH$ مثمن منتظم مرسوم في دائرة مركزها $O$. ما قياس الزاوية $∠ABC$ ؟',
          parts: [
            {
              q: 'احسب $∠AOB$',
              steps: [
                {
                  q: 'القانون:',
                  choices: ['$∠AOB = 360°/n$ حيث $n$ عدد الأضلاع', '$∠AOB = 180°/n$', '$∠AOB = 360° − n$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'خاصة الزاوية المركزية للمضلع المنتظم.',
                  explain: { kind: 'lines', lines: ['$n$ زاوية مركزية متساوية مجموعها $360°$', '$∠AOB = 360°/n$'] },
                },
                {
                  q: 'للمثمن ثمانية أضلاع، أي $n = 8$ ، إذن:',
                  choices: ['$∠AOB = 45°$', '$∠AOB = 40°$', '$∠AOB = 60°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: OCT, steps: [{ text: '$n = 8$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FG', 'GH', 'HA'] }], result: '$∠AOB = 360/8 = 45°$', hl: ['∠AOB'] },
                },
              ],
            },
            {
              q: 'احسب $∠ABO$',
              steps: [
                {
                  q: 'المثلث $OAB$ متساوي الساقين ($OA = OB$)، إذن:',
                  choices: ['$∠ABO = (180° − 45°)/2$', '$∠ABO = 180° − 45°$', '$∠ABO = 45°/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'زاويتا القاعدة في المثلث المتساوي الساقين متساويتان.',
                  explain: {
                    kind: 'figure',
                    figure: OCT,
                    steps: [
                      { text: '$OA = OB$ نصفا قطرين.', hl: ['OA', 'OB'] },
                      { text: '$∠OAB = ∠ABO$ ومجموعهما $180° − 45°$', hl: ['∠ABO'] },
                    ],
                    result: '$∠ABO = (180° − 45°)/2$',
                  },
                },
                {
                  q: 'إذن:',
                  choices: ['$∠ABO = 67.5°$', '$∠ABO = 135°$', '$∠ABO = 22.5°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$180° − 45° = 135°$', '$135° ÷ 2 = 67.5°$'] },
                },
              ],
            },
            {
              q: 'استنتج $∠ABC$',
              steps: [
                {
                  q: 'بحساب مماثل في المثلث $OBC$ نجد $∠CBO = 67.5°$ ، إذن:',
                  choices: ['$∠ABC = 135°$', '$∠ABC = 67.5°$', '$∠ABC = 90°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$∠ABC = ∠ABO + ∠OBC$',
                  explain: {
                    kind: 'figure',
                    figure: OCT,
                    steps: [
                      { text: '$∠ABO = 67.5°$', hl: ['∠ABO'] },
                      { text: '$∠CBO = 67.5°$', hl: ['∠OBC'] },
                    ],
                    result: '$∠ABC = 67.5° + 67.5° = 135°$',
                    hl: ['∠ABO', '∠OBC'],
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 53,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة مركزها $O$ ، و $H$ مسقط $O$ على $[AB]$. اكتب $cos OAH$ في المثلث $OAH$ القائم في $H$ :',
          figure: TRI_H,
          tasks: [
            {
              q: 'البسط: الضلع المجاور للزاوية $OAH$',
              answer: 'AH',
              mark: 5,
              why: 'جيب التمام = المجاور ÷ الوتر.',
              explain: { kind: 'figure', figure: TRI_H, steps: [{ text: 'الزاوية $∠OAH$ رأسها $A$', hl: ['∠HAO'] }, { text: 'الضلع المجاور لها (غير الوتر) هو $[AH]$', hl: ['AH'] }] },
              result: '$cos OAH = AH/…$',
            },
            {
              q: 'المقام: الوتر',
              answer: 'AO',
              mark: 5,
              why: 'الوتر يقابل الزاوية القائمة.',
              explain: { kind: 'figure', figure: TRI_H, steps: [{ text: 'الزاوية القائمة في $H$', hl: ['∠OHA'] }, { text: 'الوتر يقابلها: $[AO]$', hl: ['AO'] }] },
              result: '$cos OAH = AH/AO$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 53,
          figure: TRI_H,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة مركزها $O$ ونصف قطرها $OA = OB = OC = 1.4 cm$. احسب الطول $AB$',
          parts: [
            {
              q: 'احسب $AB$',
              steps: [
                {
                  q: '$(OA)$ محور في المثلث $ABC$ فهو منصف للزاوية $∠CAB = 60°$ ، إذن:',
                  choices: ['$∠OAH = 30°$', '$∠OAH = 60°$', '$∠OAH = 120°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المحور في المثلث المتساوي الأضلاع ينصف زاوية الرأس.',
                  explain: { kind: 'figure', figure: TRI_H, steps: [{ text: '$∠CAB = 60°$ (زاوية مثلث متساوي الأضلاع)', hl: ['AH', 'HB', 'CA'] }, { text: '$(OA)$ ينصفها', hl: ['AO'] }], result: '$∠OAH = 60° ÷ 2 = 30°$', hl: ['∠HAO'] },
                },
                {
                  q: 'في المثلث $OAH$ القائم في $H$ : $cos 30° = AH/1.4$ ، ومنها:',
                  choices: ['$AH = 1.4 × cos 30°$', '$AH = 1.4 ÷ cos 30°$', '$AH = 1.4 × sin 30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'جيب التمام = المجاور ÷ الوتر.',
                  explain: { kind: 'lines', lines: ['$cos OAH = AH/AO$', '$cos 30° = AH/1.4$', '$AH = 1.4 × cos 30°$'] },
                },
                {
                  q: '$(OH)$ محور القطعة $[AB]$ ، إذن $AB = 2AH$ ، ونستنتج:',
                  choices: ['$AB = 1.4√3$', '$AB = 0.7√3$', '$AB = 2.8$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$cos 30° = √3/2$',
                  explain: { kind: 'lines', lines: ['$AB = 2 × AH$', '$AB = 2 × 1.4 × √3/2$', '$AB = 1.4√3$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 53,
          exam: { year: 2020, q: 'س1' },
          figure: HEX,
          q: 'مسدّس منتظم مرسوم في دائرة نصف قطرها $5 cm$ عندئذ محيط المسدّس يساوي',
          options: ['$9 cm$', '$15 cm$', '$30 cm$'],
          answer: 2,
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
        {
          kind: 'mcq',
          page: 53,
          exam: { year: 2024, q: 'س1' },
          figure: HEX,
          q: 'مسدّس منتظم مرسوم داخل دائرة نصف قطرها $3 cm$ فإن محيط المسدّس المنتظم يساوي',
          options: ['$9 cm$', '$12 cm$', '$18 cm$', '$27 cm$'],
          answer: 2,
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
        {
          kind: 'exercise',
          page: 53,
          exam: { year: 2023, q: 'التمرين الثاني' },
          figure: ADE,
          q: 'في الشكل المرسوم جانباً: $ADE$ مثلث متساوي الأضلاع طول ضلعه $3$ ، مرسوم في دائرة مركزها $O$ ، وليكن $(CD)$ و $(CE)$ مماسّين للدائرة.',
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
                  explain: { kind: 'figure', figure: ADE, steps: [{ text: '$ADE$ مضلع منتظم عدد أضلاعه $n = 3$ ومركزه $O$', hl: ['AD', 'DE', 'EA', 'O'] }, { text: '$[DE]$ ضلع فيه', hl: ['DE'] }], result: '$∠DOE = 360°/3$', hl: ['∠DOE'] },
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
                  explain: { kind: 'figure', figure: ADE, steps: [{ text: 'الزاوية المركزية $∠DOE$ تقابل القوس $DE$', hl: ['∠DOE'] }], result: 'القوس $DE = ∠DOE = 120°$', hl: ['∠DOE'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 53,
          exam: { year: 2019, q: 'التمرين الثالث – اللاذقية' },
          figure: PENT_AF,
          q: 'في الشكل المجاور: $ABCDE$ مخمس منتظم مرسوم في دائرة مركزها $O$ ، و $[AF]$ قطرها.',
          parts: [
            {
              q: 'أثبت أن قياس الزاوية $∠EOA = 72°$',
              steps: [
                {
                  q: '$[EA]$ ضلع في مخمس منتظم مركزه $O$ ، إذن:',
                  choices: ['$∠EOA = 360°/5$', '$∠EOA = 180°/5$', '$∠EOA = 360°/6$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$∠AOB = 360°/n$ في المضلع المنتظم.',
                  explain: { kind: 'figure', figure: PENT_AF, steps: [{ text: 'المخمس له $5$ أضلاع ← $n = 5$', hl: ['AB', 'BC', 'CD', 'DE', 'EA'] }, { text: '$[EA]$ ضلع فيه', hl: ['EA'] }], result: '$∠EOA = 360°/5$', hl: ['∠EOA'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$∠EOA = 72°$', '$∠EOA = 60°$', '$∠EOA = 36°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠EOA = 360/5$', '$∠EOA = 72°$'] },
                },
              ],
            },
            {
              q: 'احسب قياس الزاوية $∠FOD$',
              steps: [
                {
                  q: '$[AF]$ قطر، إذن $∠AOE + ∠EOD + ∠DOF = 180°$ ، ومنه:',
                  choices: ['$∠FOD = 180° − (72° + 72°)$', '$∠FOD = 180° − 72°$', '$∠FOD = 360° − (72° + 72°)$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'الزاوية $∠AOF$ مستقيمة لأن $[AF]$ قطر.',
                  explain: {
                    kind: 'figure',
                    figure: PENT_AF,
                    steps: [
                      { text: '$[AF]$ قطر ← $∠AOF = 180°$', hl: ['AF'] },
                      { text: '$∠EOA = 72°$ و $∠DOE = 72°$ (زاويتان مركزيتان في المخمس)', hl: ['∠EOA', '∠DOE'] },
                    ],
                    result: '$∠FOD = 180° − (72° + 72°)$',
                    hl: ['∠FOD'],
                  },
                },
                {
                  q: 'إذن:',
                  choices: ['$∠FOD = 36°$', '$∠FOD = 108°$', '$∠FOD = 72°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$72° + 72° = 144°$', '$180° − 144° = 36°$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '53',
      hint: 'عدّ الأضلاع، ثم الزاوية المركزية 360° ÷ n',
      items: [
        {
          kind: 'mcq',
          page: 53,
          figure: TRI,
          q: 'الشكل ❶: اذكر نوع المضلع المنتظم المرسوم في الدائرة التي مركزها $O$ واحسب قياس الزاوية المركزية $∠AOB$',
          options: ['مثلث متساوي الأضلاع، $120°$', 'مثلث متساوي الأضلاع، $60°$', 'مثلث متساوي الساقين، $90°$', 'مثلث متساوي الأضلاع، $180°$'],
          answer: 0,
          why: '$n = 3$ ← $360°/3 = 120°$',
          explain: { kind: 'figure', figure: TRI, steps: [{ text: 'ثلاثة أضلاع متساوية ← مثلث متساوي الأضلاع، $n = 3$', hl: ['AB', 'BC', 'CA'] }], result: '$∠AOB = 360°/3 = 120°$', hl: ['∠AOB'] },
        },
        {
          kind: 'mcq',
          page: 53,
          figure: SQ,
          q: 'الشكل ❷: اذكر نوع المضلع المنتظم المرسوم في الدائرة التي مركزها $O$ واحسب قياس الزاوية المركزية $∠AOB$',
          options: ['مربع، $45°$', 'مربع، $90°$', 'معين، $90°$', 'مربع، $180°$'],
          answer: 1,
          why: '$n = 4$ ← $360°/4 = 90°$',
          explain: { kind: 'figure', figure: SQ, steps: [{ text: 'أربعة أضلاع متساوية وأربع زوايا قائمة ← مربع، $n = 4$', hl: ['AB', 'BC', 'CD', 'DA'] }], result: '$∠AOB = 360°/4 = 90°$', hl: ['∠AOB'] },
        },
        {
          kind: 'mcq',
          page: 53,
          figure: PENT,
          q: 'الشكل ❸: اذكر نوع المضلع المنتظم المرسوم في الدائرة التي مركزها $O$ واحسب قياس الزاوية المركزية $∠AOB$',
          options: ['مسدس منتظم، $60°$', 'مخمس منتظم، $108°$', 'مخمس منتظم، $72°$', 'مخمس منتظم، $60°$'],
          answer: 2,
          why: '$n = 5$ ← $360°/5 = 72°$',
          explain: { kind: 'figure', figure: PENT, steps: [{ text: 'خمسة أضلاع متساوية ← مخمس منتظم، $n = 5$', hl: ['AB', 'BC', 'CD', 'DE', 'EA'] }], result: '$∠AOB = 360°/5 = 72°$', hl: ['∠AOB'] },
        },
        {
          kind: 'mcq',
          page: 53,
          figure: HEX,
          q: 'الشكل ❹: اذكر نوع المضلع المنتظم المرسوم في الدائرة التي مركزها $O$ واحسب قياس الزاوية المركزية $∠AOB$',
          options: ['مسدس منتظم، $120°$', 'مسدس منتظم، $60°$', 'مخمس منتظم، $72°$', 'مسدس منتظم، $45°$'],
          answer: 1,
          why: '$n = 6$ ← $360°/6 = 60°$',
          explain: { kind: 'figure', figure: HEX, steps: [{ text: 'ستة أضلاع متساوية ← مسدس منتظم، $n = 6$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] }], result: '$∠AOB = 360°/6 = 60°$', hl: ['∠AOB'] },
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '53',
      hint: 'مربع في دائرة، مثلث متساوي الأضلاع ونقطة على القوس، ومسدس داخل مثلث',
      items: [
        {
          kind: 'exercise',
          page: 53,
          figure: SQ4,
          q: '$ABCD$ مربع مرسوم في دائرة مركزها $O$ ونصف قطرها $4 cm$.',
          parts: [
            {
              q: 'احسب الطول $AB$',
              steps: [
                {
                  q: '$∠AOB = 360°/4 = 90°$ و $OA = OB = 4$ ، فبمبرهنة فيثاغورث في المثلث $AOB$ :',
                  choices: ['$AB² = 4² + 4² = 32$', '$AB² = 4² − 4² = 0$', '$AB = 4 + 4 = 8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المثلث $AOB$ قائم في $O$',
                  explain: {
                    kind: 'figure',
                    figure: SQ4,
                    steps: [
                      { text: '$∠AOB = 90°$ ← المثلث $AOB$ قائم في $O$', hl: ['∠AOB'] },
                      { text: '$AB² = OA² + OB²$', hl: ['OA', 'OB', 'AB'] },
                    ],
                    result: '$AB² = 16 + 16 = 32$',
                  },
                },
                {
                  q: 'إذن:',
                  choices: ['$AB = 4√2 cm$', '$AB = 2√2 cm$', '$AB = 16 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'sqrt', c: 32 },
                },
              ],
            },
            {
              q: 'احسب محيط هذا المربع',
              steps: [
                {
                  q: 'المحيط $= 4 × AB$ :',
                  choices: ['$16√2 cm$', '$8√2 cm$', '$32 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['المحيط $= 4 × AB$', '$= 4 × 4√2$', '$= 16√2 cm$'] },
                },
              ],
            },
            {
              q: 'احسب مساحة المربع $ABCD$',
              steps: [
                {
                  q: 'المساحة $= AB²$ :',
                  choices: ['$32 cm²$', '$16 cm²$', '$64 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$(4√2)² = 16 × 2$',
                  explain: { kind: 'lines', lines: ['المساحة $= AB²$', '$= (4√2)²$', '$= 16 × 2 = 32 cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 53,
          figure: TRI_M,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة مركزها $O$ ، و $M$ نقطة من القوس $AB$ (الذي لا يحوي $C$).',
          parts: [
            {
              q: 'احسب قياس كل من الزوايا $∠AMB$ و $∠BMC$ و $∠AMC$',
              steps: [
                {
                  q: 'أقواس المثلث: $AB = BC = CA = 360°/3$ :',
                  choices: ['كل قوس $120°$', 'كل قوس $60°$', 'كل قوس $180°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الزاوية المركزية لضلع المثلث المتساوي الأضلاع $120°$ ، وتقاس بقوسها.',
                  explain: { kind: 'figure', figure: TRI_M, steps: [{ text: '$∠AOB = ∠BOC = ∠COA = 360°/3$', hl: ['AB', 'BC', 'CA'] }], result: 'كل قوس من الأقواس $AB$ و $BC$ و $CA$ يساوي $120°$' },
                },
                {
                  q: '$∠AMB$ محيطية تقابل القوس $ACB$ الذي قياسه $120° + 120° = 240°$ ، إذن:',
                  choices: ['$∠AMB = 120°$', '$∠AMB = 60°$', '$∠AMB = 240°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'الزاوية المحيطية تقاس بنصف القوس المقابل لها.',
                  explain: { kind: 'figure', figure: TRI_M, steps: [{ text: '$∠AMB$ تقابل القوس $ACB$ (الذي لا يحوي $M$)', hl: ['MA', 'MB'] }, { text: 'القوس $ACB = 240°$', hl: ['○O'] }], result: '$∠AMB = 240° ÷ 2 = 120°$' },
                },
                {
                  q: '$∠BMC$ تقابل القوس $BC$ و $∠AMC$ تقابل القوس $AC$ ، إذن:',
                  choices: ['$∠BMC = ∠AMC = 60°$', '$∠BMC = ∠AMC = 120°$', '$∠BMC = 60°$ و $∠AMC = 120°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'كل منهما نصف قوس قياسه $120°$',
                  explain: {
                    kind: 'figure',
                    figure: TRI_M,
                    steps: [
                      { text: '$∠BMC = 120° ÷ 2 = 60°$', hl: ['∠BMC'] },
                      { text: '$∠AMC = 120° ÷ 2 = 60°$', hl: ['∠AMC'] },
                    ],
                    result: '$∠BMC = ∠AMC = 60°$',
                    hl: ['∠BMC', '∠AMC'],
                  },
                },
              ],
            },
            {
              q: 'ماذا تسمي نصف المستقيم $[MC)$ ؟',
              steps: [
                {
                  q: '$∠AMC = ∠BMC = 60°$ و $∠AMB = 120°$ ، إذن $[MC)$ :',
                  choices: ['منصف الزاوية $∠AMB$', 'ارتفاع في المثلث $AMB$', 'محور القطعة $[AB]$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'يقسم الزاوية $∠AMB$ إلى زاويتين متساويتين.',
                  explain: { kind: 'figure', figure: TRI_M, steps: [{ text: '$∠AMC = 60°$ و $∠CMB = 60°$', hl: ['∠AMC', '∠BMC'] }, { text: 'ومجموعهما $∠AMB = 120°$', hl: ['MA', 'MB'] }], result: '$[MC)$ منصف الزاوية $∠AMB$', hl: ['MC'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 53,
          figure: HEX_IN_TRI,
          q: '$ABC$ مثلث متساوي الأضلاع، و $EFGHIJ$ مسدس مشار إليه في الشكل (كل ضلع من أضلاع المثلث مقسوم ثلاثة أقسام متساوية). هل المسدس $EFGHIJ$ منتظم؟',
          options: [
            'نعم: أضلاعه متساوية وكل زاوية منه $120°$',
            'لا: أضلاعه متساوية لكن زواياه غير متساوية',
            'لا: زواياه متساوية لكن أضلاعه غير متساوية',
            'لا: لأن رؤوسه ليست على دائرة',
          ],
          answer: 0,
          why: 'المضلع منتظم إذا تساوت أطوال أضلاعه وقياسات زواياه.',
          explain: {
            kind: 'figure',
            figure: HEX_IN_TRI,
            steps: [
              { text: '$AJ = AE$ و $∠A = 60°$ ← المثلث $AJE$ متساوي الأضلاع، فـ $JE = AJ$', hl: ['AJ', 'EA', 'JE'] },
              { text: 'وبالمثل $FG$ و $HI$ ، فأضلاع المسدس الستة تساوي ثلث ضلع المثلث.', hl: ['JE', 'EF', 'FG', 'GH', 'HI', 'IJ'] },
              { text: '$∠AJE = 60°$ ، إذن $∠IJE = 180° − 60° = 120°$ ، وكذلك بقية الزوايا.', hl: ['∠IJE'] },
            ],
            result: 'أضلاعه متساوية وزواياه متساوية ← المسدس منتظم',
          },
        },
      ],
    },
  ],
}
