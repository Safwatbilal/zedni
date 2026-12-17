import type { Explain, Figure, LessonContent } from '../types'

// الهندسة، الوحدة الأولى، الدرس 2: النسب المثلثية لزاوية حادّة (ص 7 – 10).

/** شرح على الشكل: كل إطار [نص، عناصر مضوّاة] */
const ex = (figure: Figure, steps: [string, string[]?][], result?: string): Explain => ({
  kind: 'figure',
  figure,
  steps: steps.map(([text, hl]) => (hl ? { text, hl } : { text })),
  ...(result ? { result } : {}),
})

// ص 7: نصفا مستقيمين [Bx) و [By) وعمودان AC و A′C′
const ACT: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'w' },
    { id: 'A', x: 5, y: 0, at: 's' },
    { id: 'C', x: 5, y: 2, at: 'n' },
    { id: 'A1', x: 7.5, y: 0, label: 'A′', at: 's' },
    { id: 'C1', x: 7.5, y: 3, label: 'C′', at: 'n' },
    { id: 'X', x: 9.5, y: 0, label: 'x', at: 'e' },
    { id: 'Y', x: 9.5, y: 3.8, label: 'y', at: 'e' },
  ],
  segments: [
    { from: 'B', to: 'X' },
    { from: 'B', to: 'Y' },
    { from: 'A', to: 'C' },
    { from: 'A1', to: 'C1' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'A1', from: 'B', to: 'C1', right: true },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

// ص 7 – 8: المثلث ABC القائم في A والزاوية الحادة B
const TRI: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'w' },
    { id: 'A', x: 6, y: 0, at: 'se' },
    { id: 'C', x: 6, y: 3, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'B', from: 'A', to: 'C' },
  ],
}
// الشكل نفسه مع أسماء الأضلاع كما في الكتاب
const TRI_NAMED: Figure = {
  ...TRI,
  texts: [
    { x: 2.4, y: 2.0, text: 'الوتر' },
    { x: 4.8, y: 1.5, text: 'المقابلة لـ B' },
    { x: 3, y: -0.6, text: 'المجاورة لـ B' },
  ],
}

// ص 8: مثال الجيب
const EX1: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 8, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 6, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C', label: '8' },
    { from: 'C', to: 'A' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C' },
  ],
}

// ص 9: مثال التجيب
const EX2: Figure = {
  points: [
    { id: 'F', x: 0, y: 0, at: 'w' },
    { id: 'G', x: 7.5, y: 0, at: 'e' },
    { id: 'E', x: 3.33, y: 3.73, at: 'n' },
  ],
  segments: [
    { from: 'F', to: 'G', label: '7.5' },
    { from: 'F', to: 'E' },
    { from: 'E', to: 'G' },
  ],
  angles: [
    { at: 'E', from: 'F', to: 'G', right: true },
    { at: 'F', from: 'G', to: 'E' },
  ],
}

// ص 9: مثال الظل
const EX3: Figure = {
  points: [
    { id: 'K', x: 0, y: 0, at: 'w' },
    { id: 'M', x: 5.4, y: 0, at: 'se' },
    { id: 'L', x: 5.4, y: 1.8, at: 'n' },
  ],
  segments: [
    { from: 'K', to: 'M', label: '5.4' },
    { from: 'M', to: 'L' },
    { from: 'L', to: 'K' },
  ],
  angles: [
    { at: 'M', from: 'K', to: 'L', right: true },
    { at: 'K', from: 'M', to: 'L' },
  ],
}

// ص 9 (تحقّق من فهمك): ABC قائم في A و AD ارتفاع
const CHK_PTS: Figure['points'] = [
  { id: 'A', x: 0, y: 0, at: 'sw' },
  { id: 'C', x: 2, y: 0, at: 'se' },
  { id: 'B', x: 0, y: 2.24, at: 'n' },
  { id: 'D', x: 1.11, y: 0.99, at: 'ne' },
]
const CHK_ANGLES: Figure['angles'] = [
  { at: 'A', from: 'B', to: 'C', right: true },
  { at: 'D', from: 'A', to: 'C', right: true },
  { at: 'B', from: 'A', to: 'C' },
  { at: 'C', from: 'B', to: 'A' },
]
/** الوتر [BC] مقسوم إلى [BD] و [DC]: للمثلثين الصغيرين ADB و ACD */
const CHK_SPLIT: Figure = {
  points: CHK_PTS,
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'D' },
  ],
  angles: CHK_ANGLES,
}
/** الوتر [BC] كاملاً: للمثلث الكبير BAC */
const CHK_WHOLE: Figure = {
  points: CHK_PTS,
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'D' },
  ],
  angles: CHK_ANGLES,
}

// ص 10 (تدرّب ①): ABC قائم في C و CH ارتفاع
const TD1_PTS: Figure['points'] = [
  { id: 'C', x: 0, y: 0, at: 'sw' },
  { id: 'B', x: 4.4, y: 0, at: 'se' },
  { id: 'A', x: 0, y: 2.6, at: 'n' },
  { id: 'H', x: 1.14, y: 1.93, at: 'ne' },
]
const TD1_ANGLES: Figure['angles'] = [
  { at: 'C', from: 'B', to: 'A', right: true },
  { at: 'H', from: 'C', to: 'B', right: true },
  { at: 'A', from: 'C', to: 'B' },
  { at: 'B', from: 'A', to: 'C' },
]
const TD1_WHOLE: Figure = {
  points: TD1_PTS,
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'C', to: 'H' },
  ],
  angles: TD1_ANGLES,
}
const TD1_SPLIT: Figure = {
  points: TD1_PTS,
  segments: [
    { from: 'A', to: 'H' },
    { from: 'H', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'C', to: 'H' },
  ],
  angles: TD1_ANGLES,
}

// ص 10 (تدرّب ②): DEF قائم في E
const DEF: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'F', x: 8, y: 0, at: 'se' },
    { id: 'D', x: 0, y: 6, at: 'n' },
  ],
  segments: [
    { from: 'D', to: 'E' },
    { from: 'E', to: 'F' },
    { from: 'F', to: 'D' },
  ],
  angles: [
    { at: 'E', from: 'F', to: 'D', right: true },
    { at: 'D', from: 'E', to: 'F' },
  ],
}
const DEF_NUM: Figure = {
  ...DEF,
  segments: [
    { from: 'D', to: 'E', label: '6 cm' },
    { from: 'E', to: 'F', label: '8 cm' },
    { from: 'F', to: 'D' },
  ],
}

// ص 10 (تدرّب ③): ABC قائم في B
const TD3: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'C', x: 4, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C' },
    { at: 'C', from: 'B', to: 'A' },
  ],
}

// ص 10 (تدرّب ④): دائرة قطرها MN = 12 و PMN = 30°
const CIR: Figure = {
  points: [
    { id: 'M', x: -6, y: 0, at: 'w' },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'N', x: 6, y: 0, at: 'e' },
    { id: 'P', x: 3, y: 5.2, at: 'n' },
  ],
  segments: [
    { from: 'M', to: 'N' },
    { from: 'M', to: 'P' },
    { from: 'P', to: 'N' },
    { from: 'O', to: 'P' },
  ],
  circles: [{ center: 'O', r: 6 }],
  angles: [{ at: 'M', from: 'N', to: 'P', label: '30°' }],
}

// دورة 2019 حمص: ABC قائم في B
const HOMS: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 6, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 8, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A', label: '10' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C' },
  ],
}

// دورة 2022: مخروط رأسه A وارتفاعه AB ونصف قطر قاعدته BC (منظر جانبي)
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

// دورة 2019 دمشق: MNK قائم في N
const MNK: Figure = {
  points: [
    { id: 'N', x: 0, y: 0, at: 'sw' },
    { id: 'M', x: 4.24, y: 0, at: 'se' },
    { id: 'K', x: 0, y: 1.41, at: 'n' },
  ],
  segments: [
    { from: 'N', to: 'M', label: '3√2' },
    { from: 'N', to: 'K', label: '√2' },
    { from: 'K', to: 'M' },
  ],
  angles: [
    { at: 'N', from: 'M', to: 'K', right: true },
    { at: 'M', from: 'N', to: 'K' },
  ],
}

// دورة 2019 اللاذقية: ABC قائم في C
const LAT: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 5.12, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 3.84, at: 'n' },
  ],
  segments: [
    { from: 'C', to: 'B', label: '512' },
    { from: 'C', to: 'A', label: '384' },
    { from: 'A', to: 'B' },
  ],
  angles: [
    { at: 'C', from: 'B', to: 'A', right: true },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

// دورتا 2019 السويداء وطرطوس: ABC قائم في C و CD يعامد AB
const ALT_PTS: Figure['points'] = [
  { id: 'C', x: 0, y: 0, at: 'sw' },
  { id: 'B', x: 12, y: 0, at: 'se' },
  { id: 'A', x: 0, y: 5, at: 'n' },
  { id: 'D', x: 1.78, y: 4.26, at: 'ne' },
]
const ALT_ANGLES: Figure['angles'] = [
  { at: 'C', from: 'B', to: 'A', right: true },
  { at: 'D', from: 'C', to: 'B', right: true },
  { at: 'A', from: 'C', to: 'B' },
  { at: 'B', from: 'A', to: 'C' },
]
const SUW: Figure = {
  points: ALT_PTS,
  segments: [
    { from: 'C', to: 'A', label: '5' },
    { from: 'C', to: 'B', label: '12' },
    { from: 'A', to: 'B', label: '13' },
    { from: 'C', to: 'D' },
  ],
  angles: ALT_ANGLES,
}
const TAR: Figure = {
  points: ALT_PTS,
  segments: [
    { from: 'C', to: 'A' },
    { from: 'C', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'B' },
    { from: 'C', to: 'D' },
  ],
  angles: ALT_ANGLES,
}

// دورة 2019 إدلب: ABC قائم في B ، D على [BC] ، E على [AC] و DE يعامد AC
const IDL: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 4.47, y: 0, at: 'se' },
    { id: 'A', x: 0, y: 4, at: 'n' },
    { id: 'D', x: 1.47, y: 0, at: 's' },
    { id: 'E', x: 2.81, y: 1.49, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '4' },
    { from: 'B', to: 'D' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'C' },
    { from: 'D', to: 'E', label: '2' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'E', from: 'D', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'A' },
  ],
  texts: [{ x: 1.7, y: 2.6, text: 'AC = 6' }],
}

// دورة 2020 المسألة الثانية: دائرة قطرها [CB] ، (AC) مماس في C ، و D على [AB] وعلى الدائرة
const P20: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'O', x: 4.47, y: 0, at: 's' },
    { id: 'B', x: 8.94, y: 0, at: 'e' },
    { id: 'A', x: 0, y: 4.47, at: 'n' },
    { id: 'D', x: 1.79, y: 3.58, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'C' },
    { from: 'C', to: 'B' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
  ],
  circles: [{ center: 'O', through: 'C' }],
  angles: [
    { at: 'C', from: 'A', to: 'B', right: true },
    { at: 'D', from: 'C', to: 'B', right: true },
    { at: 'B', from: 'C', to: 'A' },
  ],
}

// دورة 2021 التمرين الخامس: (DA) و (CB) يتقاطعان في O ، القائمتان في C وفي A
const E21: Figure = {
  points: [
    { id: 'D', x: -13, y: 0, at: 'w' },
    { id: 'O', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 2.5, y: 0, at: 'se' },
    { id: 'C', x: -1.92, y: -4.62, at: 's' },
    { id: 'B', x: 2.5, y: 6, at: 'n' },
  ],
  segments: [
    { from: 'D', to: 'O', label: '13' },
    { from: 'O', to: 'A' },
    { from: 'C', to: 'O', label: '5' },
    { from: 'O', to: 'B' },
    { from: 'D', to: 'C', label: '12' },
    { from: 'A', to: 'B', label: '6' },
  ],
  angles: [
    { at: 'C', from: 'D', to: 'O', right: true },
    { at: 'A', from: 'O', to: 'B', right: true },
    { at: 'O', from: 'C', to: 'D' },
    { at: 'O', from: 'B', to: 'A' },
  ],
}

export const geo_1_2: LessonContent = {
  id: 'geo-1-2',
  title: 'النسب المثلثية لزاوية حادّة',
  pages: '7 – 10',
  unitKey: 'geometry-1',
  rules: {
    page: '8',
    lines: [
      'في مثلث قائم: تجيب زاوية حادة = طول الضلع المجاورة لتلك الزاوية ÷ طول الوتر.',
      'جيب زاوية حادة = طول الضلع المقابلة لتلك الزاوية ÷ طول الوتر.',
      'ظل زاوية حادة = طول الضلع المقابلة لتلك الزاوية ÷ طول الضلع المجاورة لها.',
      'في المثلث $ABC$ القائم في $A$ : $cos B = BA/BC$ و $sin B = AC/BC$ و $tan B = AC/AB$',
      'النسب المثلثية ليس لها وحدات قياس، وهي لزاوية حادة أعداد موجبة تماماً.',
      'الوتر أطول أضلاع المثلث القائم، إذن $0 < cos B < 1$ و $0 < sin B < 1$',
    ],
  },
  sections: [
    {
      title: 'نشاط: إيجاد النسب المثلثية في المثلث القائم',
      page: '7',
      hint: 'مثلثات قائمة مشتركة بزاوية حادة، ثم مصطلحات الجيب والتجيب والظل',
      items: [
        {
          kind: 'mcq',
          page: 7,
          figure: ACT,
          q: 'في الشكل المجاور: المثلثان $BAC$ و $BA′C′$ قائمان في $A$ و $A′$ ومشتركان بالزاوية الحادة $B$\nالنسبة $AC/BC$ تساوي:',
          options: ['$A′C′/BC′$', '$A′C′/BA′$', '$BA′/BC′$', '$BC/BC′$'],
          answer: 0,
          why: 'لا تتعلق النسبة $AC/BC$ بموقع $A$ على نصف المستقيم $[Bx)$ ، طالما الزاوية $B$ ثابتة.',
          explain: ex(
            ACT,
            [
              ['المستقيمان $(AC)$ و $(A′C′)$ عموديان على $(Bx)$ فهما متوازيان.', ['AC', 'A1C1']],
              ['إذن $BC/BC′ = AC/A′C′ = BA/BA′$', ['BC', 'BC1']],
              ['من $BC/BC′ = AC/A′C′$ نجد $AC × BC′ = A′C′ × BC$'],
              ['نقسم الطرفين على $BC × BC′$', ['∠B']],
            ],
            '$AC/BC = A′C′/BC′$',
          ),
        },
        {
          kind: 'tf',
          page: 7,
          figure: ACT,
          q: 'تتغير النسبة $AC/BC$ إذا غيّرنا موقع النقطة $A$ على نصف المستقيم $[Bx)$ مع بقاء الزاوية $B$ ثابتة.',
          answer: false,
          why: 'لا تتعلق النسب $AC/BC$ و $AB/BC$ و $AC/AB$ بموقع $A$ على $[Bx)$ ، طالما الزاوية $B$ ثابتة.',
          explain: ex(
            ACT,
            [
              ['في المثلث الصغير: النسبة $AC/BC$', ['AC', '∠B']],
              ['في المثلث الكبير: النسبة $A′C′/BC′$', ['A1C1', '∠B']],
              ['وجدنا في النشاط أنهما متساويتان، فالنسبة تتعلق بالزاوية $B$ فقط.'],
            ],
            'العبارة غلط',
          ),
        },
        {
          kind: 'complete',
          page: 7,
          figure: TRI,
          q: 'مصطلحات: في المثلث $ABC$ القائم في $A$ ، أكمل:',
          lines: [
            ['النسبة $AC/BC$ تسمى ', { blank: 0 }, ' ، ونرمز إليها بالرمز $sin B$'],
            ['النسبة $AB/BC$ تسمى ', { blank: 1 }, ' ، ونرمز إليها بالرمز $cos B$'],
            ['النسبة $AC/AB$ تسمى ', { blank: 2 }, ' ، ونرمز إليها بالرمز $tan B$'],
          ],
          tiles: ['جيب الزاوية $B$', 'تجيب الزاوية $B$', 'ظل الزاوية $B$', 'جيب الزاوية $C$'],
          blanks: [
            {
              answer: 'جيب الزاوية $B$',
              mark: 4,
              why: 'الجيب = المقابلة ÷ الوتر، و $AC$ مقابلة للزاوية $B$',
              explain: ex(TRI_NAMED, [['$AC$ الضلع المقابلة للزاوية $B$', ['AC', '∠B']], ['$BC$ الوتر', ['BC']]], '$sin B = AC/BC$ : جيب الزاوية $B$'),
            },
            {
              answer: 'تجيب الزاوية $B$',
              mark: 3,
              why: 'التجيب = المجاورة ÷ الوتر، و $AB$ مجاورة للزاوية $B$',
              explain: ex(TRI_NAMED, [['$AB$ الضلع المجاورة للزاوية $B$', ['AB', '∠B']], ['$BC$ الوتر', ['BC']]], '$cos B = AB/BC$ : تجيب الزاوية $B$'),
            },
            {
              answer: 'ظل الزاوية $B$',
              mark: 3,
              why: 'الظل = المقابلة ÷ المجاورة.',
              explain: ex(TRI_NAMED, [['$AC$ المقابلة للزاوية $B$', ['AC', '∠B']], ['$AB$ المجاورة للزاوية $B$', ['AB']]], '$tan B = AC/AB$ : ظل الزاوية $B$'),
            },
          ],
        },
        {
          kind: 'pick',
          page: 7,
          figure: TRI,
          q: '$B$ زاوية حادة في المثلث $ABC$ القائم في $A$ ، انسخ وأكمل باستعمال الشكل:\n$sin B = …/…$ و $cos B = …/…$ و $tan B = …/…$',
          tasks: [
            {
              q: '$sin B$ ، البسط: الضلع المقابلة للزاوية $B$',
              answer: 'AC',
              mark: 2,
              tag: 'method',
              why: 'المقابلة للزاوية $B$ هي الضلع التي لا تمر بالرأس $B$ (غير الوتر).',
              explain: ex(TRI, [['الزاوية $B$', ['∠B']], ['الضلع التي تقابلها (لا تمر بـ $B$): $AC$', ['AC']]]),
            },
            {
              q: '$sin B$ ، المقام: الوتر',
              answer: 'BC',
              mark: 1,
              result: '$sin B = AC/BC$',
              why: 'الوتر هو الضلع المقابلة للزاوية القائمة.',
              explain: ex(TRI, [['الزاوية القائمة $A$', ['∠A']], ['الضلع المقابلة لها هي الوتر $BC$', ['BC']]], '$sin B = AC/BC$'),
            },
            {
              q: '$cos B$ ، البسط: الضلع المجاورة للزاوية $B$',
              answer: 'AB',
              mark: 2,
              tag: 'method',
              why: 'المجاورة للزاوية $B$ تمر بالرأس $B$ وليست الوتر.',
              explain: ex(TRI, [['الضلعان المارّان بالرأس $B$ هما $BC$ و $AB$', ['∠B', 'BC', 'AB']], ['$BC$ هو الوتر، فالمجاورة هي $AB$', ['AB']]]),
            },
            {
              q: '$cos B$ ، المقام: الوتر',
              answer: 'BC',
              mark: 1,
              result: '$cos B = AB/BC$',
              why: 'التجيب = المجاورة ÷ الوتر.',
              explain: ex(TRI, [['الوتر يقابل الزاوية القائمة $A$', ['∠A', 'BC']]], '$cos B = AB/BC$'),
            },
            {
              q: '$tan B$ ، البسط: الضلع المقابلة للزاوية $B$',
              answer: 'AC',
              mark: 2,
              tag: 'method',
              why: 'الظل = المقابلة ÷ المجاورة.',
              explain: ex(TRI, [['المقابلة للزاوية $B$ هي $AC$', ['∠B', 'AC']]]),
            },
            {
              q: '$tan B$ ، المقام: الضلع المجاورة للزاوية $B$',
              answer: 'AB',
              mark: 2,
              result: '$tan B = AC/AB$',
              why: 'في الظل لا نستعمل الوتر: المقام هو المجاورة.',
              explain: ex(TRI, [['المجاورة للزاوية $B$ هي $AB$ (وليس الوتر $BC$)', ['∠B', 'AB']]], '$tan B = AC/AB$'),
            },
          ],
        },
        {
          kind: 'mcq',
          page: 7,
          figure: TRI,
          q: 'في المثلث $ABC$ القائم في $A$ : لماذا $sin B < 1$ و $cos B < 1$ ؟',
          options: ['لأن الوتر أطول أضلاع المثلث القائم', 'لأن الوتر أقصر أضلاع المثلث القائم', 'لأن النسب المثلثية ليس لها وحدات قياس', 'لأن $AC < AB$'],
          answer: 0,
          why: 'وتر المثلث القائم هو أطول أضلاعه، فالبسط أصغر من المقام.',
          explain: ex(
            TRI,
            [
              ['الوتر $BC$ أطول أضلاع المثلث القائم.', ['BC']],
              ['$AC < BC$ إذن $sin B = AC/BC < 1$', ['AC']],
              ['$BA < BC$ إذن $cos B = BA/BC < 1$', ['AB']],
            ],
            '$sin B < 1$ و $cos B < 1$',
          ),
        },
      ],
    },
    {
      title: 'تعلّم: تعريف وملاحظات',
      page: '8',
      hint: 'الجيب والتجيب والظل في مثلث قائم، وأين تقع قيمها',
      items: [
        {
          kind: 'complete',
          page: 8,
          figure: TRI_NAMED,
          q: 'تعريف: في مثلث قائم، أكمل:',
          lines: [
            ['تجيب زاوية حادة = طول ', { blank: 0 }, ' ÷ طول ', { blank: 1 }],
            ['جيب زاوية حادة = طول ', { blank: 2 }, ' ÷ طول ', { blank: 3 }],
            ['ظل زاوية حادة = طول ', { blank: 4 }, ' ÷ طول ', { blank: 5 }],
          ],
          tiles: ['الضلع المقابلة لتلك الزاوية', 'الضلع المجاورة لتلك الزاوية', 'الوتر'],
          blanks: [
            { answer: 'الضلع المجاورة لتلك الزاوية', mark: 2, why: 'التجيب = المجاورة ÷ الوتر.', explain: ex(TRI_NAMED, [['$cos B = BA/BC$', ['AB', '∠B']]], 'التجيب: المجاورة ÷ الوتر') },
            { answer: 'الوتر', mark: 1, why: 'الوتر مقام الجيب والتجيب.', explain: ex(TRI_NAMED, [['$cos B = BA/BC$', ['BC']]], 'التجيب: المجاورة ÷ الوتر') },
            { answer: 'الضلع المقابلة لتلك الزاوية', mark: 2, why: 'الجيب = المقابلة ÷ الوتر.', explain: ex(TRI_NAMED, [['$sin B = AC/BC$', ['AC', '∠B']]], 'الجيب: المقابلة ÷ الوتر') },
            { answer: 'الوتر', mark: 1, why: 'الوتر مقام الجيب والتجيب.', explain: ex(TRI_NAMED, [['$sin B = AC/BC$', ['BC']]], 'الجيب: المقابلة ÷ الوتر') },
            { answer: 'الضلع المقابلة لتلك الزاوية', mark: 2, why: 'الظل = المقابلة ÷ المجاورة.', explain: ex(TRI_NAMED, [['$tan B = AC/AB$', ['AC', '∠B']]], 'الظل: المقابلة ÷ المجاورة') },
            { answer: 'الضلع المجاورة لتلك الزاوية', mark: 2, why: 'الظل لا يستعمل الوتر.', explain: ex(TRI_NAMED, [['$tan B = AC/AB$', ['AB']]], 'الظل: المقابلة ÷ المجاورة') },
          ],
        },
        {
          kind: 'tf',
          page: 8,
          q: 'إذا كانت أطوال أضلاع المثلث القائم مقيسة بـ $cm$ فإن جيب إحدى زاويتيه الحادتين مقيس بـ $cm$ أيضاً.',
          answer: false,
          why: 'النسب المثلثية ليس لها وحدات قياس، لكون كلٍّ منها نسبة طولين.',
          explain: { kind: 'lines', lines: ['$sin B = AC/BC$', 'مثلاً: $(4 cm)/(5 cm) = 4/5$', 'الوحدة $cm$ في البسط والمقام تختصر.', 'النسب المثلثية ليس لها وحدات قياس.'] },
        },
        {
          kind: 'tf',
          page: 8,
          exam: { year: 2022, q: 'س2' },
          q: 'إذا كانت الزاوية $A$ تحقق $0° < A < 90°$ فإن $0 < sin A < 1$',
          answer: true,
          why: 'نستنتج من الملاحظتين ❷ و ❸ أن $0 < sin B < 1$ و $0 < cos B < 1$ لكل زاوية حادة.',
          explain: ex(
            TRI,
            [
              ['الجيب نسبة طولين، فهو موجب تماماً.', ['AC', 'BC']],
              ['المقابلة أقصر من الوتر، فالجيب أصغر من $1$', ['BC']],
            ],
            '$0 < sin A < 1$ : صح',
          ),
        },
        {
          kind: 'mcq',
          page: 8,
          q: 'أيّ من الأعداد الآتية يمكن أن يكون تجيب زاوية حادة؟',
          options: ['$5/4$', '$0$', '$3/5$', '$−3/5$'],
          answer: 2,
          why: 'للزاوية الحادة: $0 < cos B < 1$',
          explain: { kind: 'lines', lines: ['التجيب موجب تماماً: نستبعد $0$ و $−3/5$', 'التجيب أصغر من $1$ : نستبعد $5/4$', '$0 < 3/5 < 1$'] },
        },
      ],
    },
    {
      title: 'اكتساب معارف: كيف نحسب طول ضلع في مثلث قائم بمعرفة نسبة مثلثية؟',
      page: '8 – 9',
      hint: 'النسبة المعلومة تربط ضلعين: نعوّض المعلوم ونحسب المجهول',
      items: [
        {
          kind: 'exercise',
          page: 8,
          figure: EX1,
          q: '$ABC$ مثلث قائم في $B$ ، و $BC = 8$ و $sin BAC = 4/5$\nاحسب طول الوتر.',
          parts: [
            {
              q: 'احسب طول الوتر $AC$',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $B$ :',
                  choices: ['$sin BAC = BC/AC$', '$sin BAC = AB/AC$', '$sin BAC = BC/AB$', '$sin BAC = AC/BC$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'الجيب = المقابلة ÷ الوتر، والضلع المقابلة للزاوية $A$ هي $BC$',
                  explain: ex(EX1, [['الزاوية $BAC$', ['∠A']], ['المقابلة لها: $BC$', ['BC']], ['الوتر يقابل القائمة $B$ : $AC$', ['AC', '∠B']]], '$sin BAC = BC/AC$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$4/5 = 8/AC$', '$4/5 = AC/8$', '$5/4 = 8/AC$', '$4/5 = 8/AB$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  why: 'نضع $4/5$ مكان $sin BAC$ و $8$ مكان $BC$',
                  explain: { kind: 'lines', lines: ['$sin BAC = BC/AC$', '$sin BAC = 4/5$ و $BC = 8$', '$4/5 = 8/AC$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$AC = 10$', '$AC = 6.4$', '$AC = 6$', '$AC = 12$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  why: 'جداء الطرفين = جداء الوسطين: $4 × AC = 5 × 8$',
                  explain: { kind: 'lines', lines: ['$4/5 = 8/AC$', '$4 × AC = 5 × 8 = 40$', '$AC = 40 ÷ 4$', '$AC = 10$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          figure: EX2,
          q: '$EFG$ مثلث قائم في $E$ ، و $FG = 7.5$ و $cos EFG = 2/3$\nاحسب الطول $FE$',
          parts: [
            {
              q: 'احسب الطول $FE$',
              steps: [
                {
                  q: 'في المثلث $EFG$ القائم في $E$ :',
                  choices: ['$cos EFG = EF/FG$', '$cos EFG = EG/FG$', '$cos EFG = EF/EG$', '$cos EFG = FG/EF$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'التجيب = المجاورة ÷ الوتر، والمجاورة للزاوية $F$ هي $EF$',
                  explain: ex(EX2, [['الزاوية $EFG$', ['∠F']], ['المجاورة لها: $EF$', ['FE']], ['الوتر يقابل القائمة $E$ : $FG$', ['FG', '∠E']]], '$cos EFG = EF/FG$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$2/3 = EF/7.5$', '$2/3 = 7.5/EF$', '$2/3 = EG/7.5$', '$3/2 = EF/7.5$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  why: 'نضع $2/3$ مكان $cos EFG$ و $7.5$ مكان $FG$',
                  explain: { kind: 'lines', lines: ['$cos EFG = EF/FG$', '$2/3 = EF/7.5$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$EF = 5$', '$EF = 11.25$', '$EF = 2.5$', '$EF = 4.5$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  why: 'نضرب الطرفين بـ $7.5$',
                  explain: { kind: 'lines', lines: ['$2/3 = EF/7.5$', '$EF = 7.5 × 2/3$', '$EF = 15 ÷ 3$', '$EF = 5$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          figure: EX3,
          q: 'المثلث $KLM$ مثلث قائم في $M$ ، فيه $KM = 5.4$ و $tan MKL = 1/3$\nاحسب الطول $ML$',
          parts: [
            {
              q: 'احسب الطول $ML$',
              steps: [
                {
                  q: 'في المثلث $KLM$ القائم في $M$ :',
                  choices: ['$tan MKL = ML/KM$', '$tan MKL = KM/ML$', '$tan MKL = ML/KL$', '$tan MKL = KM/KL$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'الظل = المقابلة ÷ المجاورة.',
                  explain: ex(EX3, [['الزاوية $MKL$', ['∠K']], ['المقابلة لها: $ML$', ['ML']], ['المجاورة لها: $KM$', ['KM']]], '$tan MKL = ML/KM$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$1/3 = ML/5.4$', '$1/3 = 5.4/ML$', '$3 = ML/5.4$', '$1/3 = ML/KL$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  why: 'نضع $1/3$ مكان $tan MKL$ و $5.4$ مكان $KM$',
                  explain: { kind: 'lines', lines: ['$tan MKL = ML/KM$', '$1/3 = ML/5.4$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$ML = 1.8$', '$ML = 16.2$', '$ML = 1.6$', '$ML = 0.6$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  why: 'نقسم $5.4$ على $3$',
                  explain: { kind: 'lines', lines: ['$1/3 = ML/5.4$', '$ML = 5.4/3$', '$ML = 1.8$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2019, q: 'التمرين الثاني – حمص' },
          q: '$ABC$ مثلث قائم في $B$ ، إذا كان $cos A = 3/5$ وكان $AC = 10$ احسب $AB$',
          parts: [
            {
              q: 'احسب $AB$',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $B$ :',
                  choices: ['$cos A = AB/AC$', '$cos A = BC/AC$', '$cos A = AB/BC$', '$cos A = AC/AB$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'التجيب = المجاورة ÷ الوتر، والمجاورة للزاوية $A$ هي $AB$',
                  explain: ex(HOMS, [['الزاوية $A$', ['∠A']], ['المجاورة لها: $AB$', ['AB']], ['الوتر يقابل القائمة $B$ : $AC$', ['AC', '∠B']]], '$cos A = AB/AC$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$3/5 = AB/10$', '$3/5 = 10/AB$', '$3/5 = BC/10$', '$5/3 = AB/10$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$cos A = AB/AC$', '$3/5 = AB/10$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$AB = 6$', '$AB = 8$', '$AB = 50/3$', '$AB = 4$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  why: 'نضرب الطرفين بـ $10$',
                  explain: { kind: 'lines', lines: ['$3/5 = AB/10$', '$AB = 10 × 3/5$', '$AB = 6$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2022, q: 'التمرين الرابع' },
          figure: CONE,
          q: 'في الشكل المجاور المخروط رأسه $A$ وارتفاعه $AB = 6$ وقاعدته الدائرة التي مركزها $B$ ونصف قطرها $BC = 3$ (ومن الطلب الأول: $AC = 3√5$)',
          parts: [
            {
              q: 'احسب $tan ACB$',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $B$ :',
                  choices: ['$tan ACB = AB/BC$', '$tan ACB = BC/AB$', '$tan ACB = AB/AC$', '$tan ACB = BC/AC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الظل = المقابلة ÷ المجاورة، والمقابلة للزاوية $C$ هي الارتفاع $AB$',
                  explain: ex(CONE, [['الزاوية $ACB$', ['∠C']], ['المقابلة لها: $AB$', ['AB']], ['المجاورة لها: $BC$', ['BC']]], '$tan ACB = AB/BC$'),
                },
                {
                  q: 'إذن:',
                  choices: ['$tan ACB = 2$', '$tan ACB = 1/2$', '$tan ACB = 2/√5$', '$tan ACB = 1/√5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$tan ACB = AB/BC$', '$tan ACB = 6/3$', '$tan ACB = 2$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 9,
          exam: { year: 2019, q: 'التمرين الأول – دمشق' },
          figure: MNK,
          q: '$MNK$ مثلث قائم في $N$ ، و $NK = √2$ و $MN = 3√2$ (بعد كتابتهما بالشكل $a√2$)\n$tan M$ يساوي:',
          options: ['$3$', '$1/3$', '$1/√10$', '$3/√10$'],
          answer: 1,
          why: 'الظل = المقابلة ÷ المجاورة: المقابلة للزاوية $M$ هي $NK$ والمجاورة $MN$',
          explain: ex(
            MNK,
            [
              ['المقابلة للزاوية $M$ : $NK$', ['∠M', 'NK']],
              ['المجاورة للزاوية $M$ : $MN$', ['MN']],
              ['$tan M = NK/MN = √2/(3√2)$'],
            ],
            '$tan M = 1/3$',
          ),
        },
        {
          kind: 'mcq',
          page: 9,
          exam: { year: 2019, q: 'التمرين الأول – اللاذقية' },
          figure: LAT,
          q: '$ABC$ مثلث قائم في $C$ ، و $BC = 512$ و $AC = 384$\n$tan ABC$ مكتوباً بشكل كسر مختزل يساوي:',
          options: ['$4/3$', '$3/4$', '$3/5$', '$4/5$'],
          answer: 1,
          why: 'الظل = المقابلة ÷ المجاورة: $tan ABC = AC/BC$ ، ثم نختزل بالقاسم المشترك الأكبر $128$',
          explain: ex(
            LAT,
            [
              ['المقابلة للزاوية $B$ : $AC$', ['∠B', 'AC']],
              ['المجاورة للزاوية $B$ : $BC$', ['CB']],
              ['$tan ABC = AC/BC = 384/512$'],
              ['$384 ÷ 128 = 3$ و $512 ÷ 128 = 4$'],
            ],
            '$tan ABC = 3/4$',
          ),
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '9',
      hint: 'النسبة نفسها في المثلث الصغير والمثلث الكبير',
      items: [
        {
          kind: 'pick',
          page: 9,
          figure: CHK_SPLIT,
          q: 'في الشكل المرافق، $ABC$ مثلث قائم في $A$ فيه $[AD]$ ارتفاع.\nعبّر عن $sin B$ و $tan B$ في المثلث $ADB$ ، وعن $cos C$ في المثلث $ACD$',
          tasks: [
            {
              q: 'في $ADB$ : $sin B$ ، البسط (المقابلة للزاوية $B$)',
              answer: 'AD',
              mark: 2,
              tag: 'method',
              why: 'المثلث $ADB$ قائم في $D$ ، والضلع المقابلة للزاوية $B$ فيه هي $AD$',
              explain: ex(CHK_SPLIT, [['المثلث $ADB$ قائم في $D$', ['AD', 'BD', 'AB', '∠D']], ['المقابلة للزاوية $B$ فيه: $AD$', ['∠B', 'AD']]]),
            },
            {
              q: 'في $ADB$ : $sin B$ ، المقام (الوتر)',
              answer: 'AB',
              mark: 1,
              result: '$sin B = AD/AB$',
              why: 'وتر المثلث $ADB$ يقابل القائمة $D$',
              explain: ex(CHK_SPLIT, [['القائمة في $ADB$ عند $D$', ['∠D']], ['الوتر يقابلها: $AB$', ['AB']]], '$sin B = AD/AB$'),
            },
            {
              q: 'في $ADB$ : $tan B$ ، البسط (المقابلة للزاوية $B$)',
              answer: 'AD',
              mark: 2,
              tag: 'method',
              explain: ex(CHK_SPLIT, [['المقابلة للزاوية $B$ في $ADB$ : $AD$', ['∠B', 'AD']]]),
            },
            {
              q: 'في $ADB$ : $tan B$ ، المقام (المجاورة للزاوية $B$)',
              answer: 'BD',
              mark: 2,
              result: '$tan B = AD/BD$',
              why: 'المجاورة للزاوية $B$ في $ADB$ هي $BD$ ، أما $AB$ فهو الوتر.',
              explain: ex(CHK_SPLIT, [['المجاورة للزاوية $B$ في $ADB$ : $BD$', ['∠B', 'BD']]], '$tan B = AD/BD$'),
            },
            {
              q: 'في $ACD$ : $cos C$ ، البسط (المجاورة للزاوية $C$)',
              answer: 'CD',
              mark: 2,
              tag: 'method',
              why: 'المثلث $ACD$ قائم في $D$ ، والمجاورة للزاوية $C$ فيه هي $CD$',
              explain: ex(CHK_SPLIT, [['المثلث $ACD$ قائم في $D$', ['AD', 'DC', 'AC', '∠D']], ['المجاورة للزاوية $C$ فيه: $CD$', ['∠C', 'DC']]]),
            },
            {
              q: 'في $ACD$ : $cos C$ ، المقام (الوتر)',
              answer: 'AC',
              mark: 1,
              result: '$cos C = CD/AC$',
              explain: ex(CHK_SPLIT, [['وتر $ACD$ يقابل القائمة $D$ : $AC$', ['∠D', 'AC']]], '$cos C = CD/AC$'),
            },
          ],
        },
        {
          kind: 'pick',
          page: 9,
          figure: CHK_WHOLE,
          q: 'في الشكل نفسه: عبّر عن $sin B$ و $cos C$ و $tan B$ في المثلث $BAC$',
          tasks: [
            {
              q: '$sin B$ ، البسط (المقابلة للزاوية $B$)',
              answer: 'AC',
              mark: 2,
              tag: 'method',
              explain: ex(CHK_WHOLE, [['المثلث $BAC$ قائم في $A$', ['∠A']], ['المقابلة للزاوية $B$ : $AC$', ['∠B', 'AC']]]),
            },
            {
              q: '$sin B$ ، المقام (الوتر)',
              answer: 'BC',
              mark: 1,
              result: '$sin B = AC/BC$',
              explain: ex(CHK_WHOLE, [['وتر $BAC$ يقابل القائمة $A$ : $BC$', ['∠A', 'BC']]], '$sin B = AC/BC$'),
            },
            {
              q: '$cos C$ ، البسط (المجاورة للزاوية $C$)',
              answer: 'AC',
              mark: 2,
              tag: 'method',
              why: 'الضلع $AC$ مقابلة للزاوية $B$ ومجاورة للزاوية $C$ في آن واحد.',
              explain: ex(CHK_WHOLE, [['المجاورة للزاوية $C$ (غير الوتر): $AC$', ['∠C', 'AC']]]),
            },
            {
              q: '$cos C$ ، المقام (الوتر)',
              answer: 'BC',
              mark: 1,
              result: '$cos C = AC/BC$',
              explain: ex(CHK_WHOLE, [['الوتر $BC$', ['BC']]], '$cos C = AC/BC$'),
            },
            {
              q: '$tan B$ ، البسط (المقابلة للزاوية $B$)',
              answer: 'AC',
              mark: 2,
              tag: 'method',
              explain: ex(CHK_WHOLE, [['المقابلة للزاوية $B$ : $AC$', ['∠B', 'AC']]]),
            },
            {
              q: '$tan B$ ، المقام (المجاورة للزاوية $B$)',
              answer: 'AB',
              mark: 2,
              result: '$tan B = AC/AB$',
              explain: ex(CHK_WHOLE, [['المجاورة للزاوية $B$ في $BAC$ : $AB$', ['∠B', 'AB']]], '$tan B = AC/AB$'),
            },
          ],
        },
        {
          kind: 'mcq',
          page: 9,
          figure: CHK_WHOLE,
          q: 'في الشكل المرافق ($ABC$ قائم في $A$ و $[AD]$ ارتفاع)، إذا كانت $AC/BC = 2/3$ فإن النسبة $AD/AB$ تساوي:',
          options: ['$2/3$', '$3/2$', '$1/3$', '$4/9$'],
          answer: 0,
          why: 'النسبتان تساويان $sin B$ : الأولى في $BAC$ والثانية في $ADB$',
          explain: ex(
            CHK_WHOLE,
            [
              ['في $BAC$ : $sin B = AC/BC = 2/3$', ['∠B', 'AC', 'BC']],
              ['في $ADB$ : $sin B = AD/AB$', ['AD', 'AB']],
              ['الزاوية نفسها لها الجيب نفسه.'],
            ],
            '$AD/AB = 2/3$',
          ),
        },
        {
          kind: 'mcq',
          page: 9,
          figure: CHK_SPLIT,
          q: 'في الشكل نفسه، إذا كانت $AC/BC = 2/3$ فإن النسبة $CD/AC$ تساوي:',
          options: ['$3/2$', '$1/3$', '$2/3$', '$4/9$'],
          answer: 2,
          why: 'النسبتان تساويان $cos C$ : الأولى في $BAC$ والثانية في $ACD$',
          explain: ex(
            CHK_SPLIT,
            [
              ['في $BAC$ : $cos C = AC/BC = 2/3$', ['∠C', 'AC']],
              ['في $ACD$ : $cos C = CD/AC$', ['DC', 'AC']],
            ],
            '$CD/AC = 2/3$',
          ),
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2019, q: 'التمرين الرابع – طرطوس' },
          figure: TAR,
          q: 'تأمّل الشكل المجاور: $ABC$ مثلث قائم في $C$ ، و $CD$ يعامد $AB$',
          parts: [
            {
              q: 'اكتب النسبة المثلثية التي تعبّر عن $sin A$ من المثلث $ABC$',
              steps: [
                {
                  q: '$sin A = $',
                  choices: ['$CB/AB$', '$AC/AB$', '$CB/AC$', '$AB/CB$'],
                  answer: 0,
                  mark: 5,
                  why: 'في $ABC$ القائم في $C$ : المقابلة للزاوية $A$ هي $CB$ والوتر $AB$',
                  explain: ex(TAR, [['المثلث $ABC$ قائم في $C$', ['∠C']], ['المقابلة للزاوية $A$ : $CB$', ['∠A', 'CB']], ['الوتر: $AB$ (أي $AD$ و $DB$ معاً)', ['AD', 'DB']]], '$sin A = CB/AB$'),
                },
              ],
            },
            {
              q: 'اكتب النسبة المثلثية التي تعبّر عن $cos B$ من المثلث $DBC$',
              steps: [
                {
                  q: '$cos B = $',
                  choices: ['$BD/CB$', '$CD/CB$', '$CB/BD$', '$BD/CD$'],
                  answer: 0,
                  mark: 5,
                  why: 'في $DBC$ القائم في $D$ : المجاورة للزاوية $B$ هي $BD$ والوتر $CB$',
                  explain: ex(TAR, [['المثلث $DBC$ قائم في $D$', ['∠D', 'CD', 'DB', 'CB']], ['المجاورة للزاوية $B$ : $BD$', ['∠B', 'DB']], ['الوتر: $CB$', ['CB']]], '$cos B = BD/CB$'),
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2019, q: 'التمرين الثاني – السويداء' },
          figure: SUW,
          q: 'تأمّل الشكل المجاور: $ABC$ مثلث فيه $BC = 12$ ، $AC = 5$ ، $AB = 13$ و $CD ⊥ AB$ (وقد أثبتنا في الطلب الأول أنه قائم في $C$)',
          parts: [
            {
              q: 'احسب $sin B$ و $tan A$',
              steps: [
                {
                  q: '$sin B = $',
                  choices: ['$5/13$', '$12/13$', '$5/12$', '$13/5$'],
                  answer: 0,
                  mark: 5,
                  why: 'الجيب = المقابلة ÷ الوتر: $sin B = AC/AB$',
                  explain: ex(SUW, [['المقابلة للزاوية $B$ : $AC = 5$', ['∠B', 'CA']], ['الوتر: $AB = 13$', ['AB']]], '$sin B = 5/13$'),
                },
                {
                  q: '$tan A = $',
                  choices: ['$12/5$', '$5/12$', '$12/13$', '$5/13$'],
                  answer: 0,
                  mark: 5,
                  why: 'الظل = المقابلة ÷ المجاورة: $tan A = BC/AC$',
                  explain: ex(SUW, [['المقابلة للزاوية $A$ : $BC = 12$', ['∠A', 'CB']], ['المجاورة للزاوية $A$ : $AC = 5$', ['CA']]], '$tan A = 12/5$'),
                },
              ],
            },
            {
              q: 'بالاستفادة من $sin B$ احسب طول $CD$',
              steps: [
                {
                  q: 'في المثلث $BDC$ القائم في $D$ :',
                  choices: ['$sin B = CD/BC$', '$sin B = CD/AC$', '$sin B = BD/BC$', '$sin B = BC/CD$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'في $BDC$ : المقابلة للزاوية $B$ هي $CD$ والوتر $BC$',
                  explain: ex(SUW, [['المثلث $BDC$ قائم في $D$', ['∠D']], ['المقابلة للزاوية $B$ : $CD$', ['∠B', 'CD']], ['الوتر: $BC$', ['CB']]], '$sin B = CD/BC$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$5/13 = CD/12$', '$5/13 = 12/CD$', '$12/13 = CD/12$', '$5/13 = CD/5$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$sin B = 5/13$ و $BC = 12$', '$5/13 = CD/12$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$CD = 60/13$', '$CD = 156/5$', '$CD = 25/13$', '$CD = 144/13$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$5/13 = CD/12$', '$CD = 12 × 5/13$', '$CD = 60/13$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2019, q: 'التمرين الخامس – إدلب' },
          figure: IDL,
          q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $B$ فيه: $AB = 4$ ، $AC = 6$ ، $DE = 2$',
          parts: [
            {
              q: 'احسب $sin C$',
              steps: [
                {
                  q: '$sin C = $',
                  choices: ['$2/3$', '$3/2$', '$1/3$', '$√5/3$'],
                  answer: 0,
                  mark: 5,
                  why: 'في $ABC$ : $sin C = AB/AC$',
                  explain: ex(IDL, [['المقابلة للزاوية $C$ في $ABC$ : $AB = 4$', ['∠C', 'AB']], ['الوتر: $AC = 6$', ['AE', 'EC']], ['$sin C = 4/6$']], '$sin C = 2/3$'),
                },
              ],
            },
            {
              q: 'باستعمال النسب المثلثية، احسب طول $CD$',
              steps: [
                {
                  q: 'في المثلث $DEC$ القائم في $E$ :',
                  choices: ['$sin C = DE/CD$', '$sin C = CE/CD$', '$sin C = DE/CE$', '$sin C = CD/DE$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'في $DEC$ : المقابلة للزاوية $C$ هي $DE$ والوتر $CD$',
                  explain: ex(IDL, [['المثلث $DEC$ قائم في $E$', ['∠E']], ['المقابلة للزاوية $C$ : $DE$', ['∠C', 'DE']], ['الوتر: $CD$', ['DC']]], '$sin C = DE/CD$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$2/3 = 2/CD$', '$2/3 = CD/2$', '$3/2 = 2/CD$', '$2/3 = 2/CE$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$sin C = 2/3$ و $DE = 2$', '$2/3 = 2/CD$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$CD = 3$', '$CD = 4/3$', '$CD = 1$', '$CD = 6$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2/3 = 2/CD$', '$2 × CD = 3 × 2$', '$CD = 3$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 9,
          exam: { year: 2020, q: 'المسألة الثانية' },
          figure: P20,
          q: 'في الشكل المجاور: دائرة مركزها $O$ وقطرها $[CB]$ ، والمستقيم $(AC)$ مماس للدائرة في $C$ ، و $AB = 10$ و $AC = 2√5$ و $BC = 4√5$ ، والزاوية $CDB$ قائمة.\nاكتب عبارة $sin B$ في كل من المثلثين $ACB$ و $CDB$',
          tasks: [
            {
              q: 'في $ACB$ : البسط (المقابلة للزاوية $B$)',
              answer: 'AC',
              mark: 3,
              tag: 'method',
              why: 'المثلث $ACB$ قائم في $C$ (المماس عمودي على القطر).',
              explain: ex(P20, [['المثلث $ACB$ قائم في $C$', ['∠C']], ['المقابلة للزاوية $B$ : $AC$', ['∠B', 'AC']]]),
            },
            {
              q: 'في $ACB$ : المقام (الوتر)',
              answer: 'AB',
              mark: 2,
              result: '$sin B = AC/AB$',
              explain: ex(P20, [['الوتر يقابل القائمة $C$ : $AB$', ['∠C', 'AB']]], '$sin B = AC/AB$'),
            },
            {
              q: 'في $CDB$ : البسط (المقابلة للزاوية $B$)',
              answer: 'CD',
              mark: 3,
              tag: 'method',
              explain: ex(P20, [['المثلث $CDB$ قائم في $D$', ['∠D']], ['المقابلة للزاوية $B$ : $CD$', ['∠B', 'CD']]]),
            },
            {
              q: 'في $CDB$ : المقام (الوتر)',
              answer: 'BC',
              mark: 2,
              result: '$sin B = CD/BC$',
              explain: ex(P20, [['الوتر يقابل القائمة $D$ : $BC$', ['∠D', 'CB']]], '$sin B = CD/BC$'),
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2020, q: 'المسألة الثانية' },
          figure: P20,
          q: 'في الشكل السابق: $AB = 10$ و $AC = 2√5$ و $BC = 4√5$ ، و $sin B = AC/AB = CD/BC$\nاحسب الطولين $CD$ و $DB$',
          parts: [
            {
              q: 'احسب $CD$',
              steps: [
                {
                  q: 'نساوي العبارتين:',
                  choices: ['$CD/BC = AC/AB$', '$CD/BC = AB/AC$', '$CD/AB = AC/BC$', '$CD/AC = BC/AB$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'الزاوية $B$ نفسها في المثلثين، فلها الجيب نفسه.',
                  explain: ex(P20, [['$sin B = AC/AB$', ['AC', 'AB']], ['$sin B = CD/BC$', ['CD', 'CB']]], '$CD/BC = AC/AB$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$CD/4√5 = 2√5/10$', '$CD/10 = 2√5/4√5$', '$CD/2√5 = 4√5/10$', '$CD/4√5 = 10/2√5$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$CD/BC = AC/AB$', '$CD/4√5 = 2√5/10$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$CD = 4$', '$CD = 8$', '$CD = 2$', '$CD = 4√5$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$CD = 4√5 × 2√5 ÷ 10$', '$4√5 × 2√5 = 8 × 5 = 40$', '$CD = 40 ÷ 10 = 4$'] },
                },
              ],
            },
            {
              q: 'احسب $DB$',
              steps: [
                {
                  q: 'في المثلث $CDB$ القائم في $D$ (فيثاغورث):',
                  choices: ['$DB² = BC² − CD²$', '$DB² = BC² + CD²$', '$DB² = CD² − BC²$', '$DB = BC − CD$'],
                  answer: 0,
                  mark: 4,
                  tag: 'method',
                  why: 'مربع الوتر $BC$ يساوي مجموع مربعي الضلعين القائمين.',
                  explain: ex(P20, [['$BC² = CD² + DB²$', ['CB', 'CD', '∠D']]], '$DB² = BC² − CD²$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$DB² = 80 − 16 = 64$', '$DB² = 80 + 16 = 96$', '$DB² = 20 − 16 = 4$', '$DB² = 100 − 16 = 84$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$BC² = (4√5)² = 16 × 5 = 80$', '$CD² = 4² = 16$', '$DB² = 80 − 16 = 64$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$DB = 8$', '$DB = 64$', '$DB = 4√6$', '$DB = 2$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$DB² = 64$', '$DB = √64 = 8$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          exam: { year: 2021, q: 'التمرين الخامس' },
          figure: E21,
          q: 'تأمّل الشكل المرسوم جانباً: $OAB$ مثلث قائم في $A$ ، $AB = 6$ ، $DO = 13$ ، $DC = 12$ ، $OC = 5$ ، والمثلث $DOC$ قائم في $C$ (من الطلب الأول).\nاحسب $sin COD$ واستنتج الطول $OB$',
          parts: [
            {
              q: 'احسب $sin COD$',
              steps: [
                {
                  q: 'في المثلث $DOC$ القائم في $C$ : $sin COD = $',
                  choices: ['$12/13$', '$5/13$', '$12/5$', '$13/12$'],
                  answer: 0,
                  mark: 4,
                  why: 'الجيب = المقابلة ÷ الوتر: $sin COD = DC/DO$',
                  explain: ex(E21, [['الزاوية $COD$', ['∠COD']], ['المقابلة لها: $DC = 12$', ['DC']], ['الوتر يقابل القائمة $C$ : $DO = 13$', ['DO', '∠C']]], '$sin COD = 12/13$'),
                },
              ],
            },
            {
              q: 'استنتج الطول $OB$',
              steps: [
                {
                  q: 'الزاويتان $BOA$ و $COD$ متقابلتان بالرأس، وفي المثلث $OAB$ القائم في $A$ :',
                  choices: ['$sin BOA = AB/OB$', '$sin BOA = OA/OB$', '$sin BOA = AB/OA$', '$sin BOA = OB/AB$'],
                  answer: 0,
                  mark: 3,
                  tag: 'method',
                  why: 'المقابلة للزاوية $O$ في $OAB$ هي $AB$ والوتر $OB$',
                  explain: ex(E21, [['$BOA = COD$ (متقابلتان بالرأس)', ['∠BOA', '∠COD']], ['المقابلة لـ $BOA$ : $AB$', ['AB']], ['الوتر يقابل القائمة $A$ : $OB$', ['OB', '∠A']]], '$sin BOA = AB/OB$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$12/13 = 6/OB$', '$12/13 = OB/6$', '$5/13 = 6/OB$', '$12/13 = 6/OA$'],
                  answer: 0,
                  mark: 3,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$sin BOA = sin COD = 12/13$', '$12/13 = 6/OB$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$OB = 6.5$', '$OB = 72/13$', '$OB = 13$', '$OB = 2.5$'],
                  answer: 0,
                  mark: 3,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$12/13 = 6/OB$', '$12 × OB = 6 × 13 = 78$', '$OB = 78 ÷ 12 = 6.5$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '10',
      hint: 'اكتب النسبة في أكثر من مثلث، واحسب بعد إيجاد الوتر',
      items: [
        {
          kind: 'pick',
          page: 10,
          figure: TD1_WHOLE,
          q: 'تأمّل الشكل المرافق ($ABC$ قائم في $C$ و $[CH]$ ارتفاع):\nاكتب عبارتي $sin B$ و $cos B$ في المثلث $ABC$ ، وعبّر عن $tan A$ في المثلث نفسه.',
          tasks: [
            {
              q: '$sin B$ ، البسط',
              answer: 'AC',
              mark: 2,
              tag: 'method',
              explain: ex(TD1_WHOLE, [['$ABC$ قائم في $C$', ['∠C']], ['المقابلة للزاوية $B$ : $AC$', ['∠B', 'AC']]]),
            },
            {
              q: '$sin B$ ، المقام',
              answer: 'AB',
              mark: 1,
              result: '$sin B = AC/AB$',
              explain: ex(TD1_WHOLE, [['الوتر يقابل القائمة $C$ : $AB$', ['∠C', 'AB']]], '$sin B = AC/AB$'),
            },
            {
              q: '$cos B$ ، البسط',
              answer: 'BC',
              mark: 2,
              tag: 'method',
              explain: ex(TD1_WHOLE, [['المجاورة للزاوية $B$ : $BC$', ['∠B', 'BC']]]),
            },
            {
              q: '$cos B$ ، المقام',
              answer: 'AB',
              mark: 1,
              result: '$cos B = BC/AB$',
              explain: ex(TD1_WHOLE, [['الوتر: $AB$', ['AB']]], '$cos B = BC/AB$'),
            },
            {
              q: '$tan A$ ، البسط',
              answer: 'BC',
              mark: 2,
              tag: 'method',
              explain: ex(TD1_WHOLE, [['المقابلة للزاوية $A$ : $BC$', ['∠A', 'BC']]]),
            },
            {
              q: '$tan A$ ، المقام',
              answer: 'AC',
              mark: 2,
              result: '$tan A = BC/AC$',
              explain: ex(TD1_WHOLE, [['المجاورة للزاوية $A$ : $AC$', ['∠A', 'AC']]], '$tan A = BC/AC$'),
            },
          ],
        },
        {
          kind: 'pick',
          page: 10,
          figure: TD1_SPLIT,
          q: 'في الشكل نفسه: اكتب عبارتي $sin B$ و $cos B$ في المثلث $BHC$ ، ثم عبّر عن $tan A$ بطريقة ثانية في المثلث $AHC$',
          tasks: [
            {
              q: 'في $BHC$ : $sin B$ ، البسط',
              answer: 'CH',
              mark: 2,
              tag: 'method',
              why: 'المثلث $BHC$ قائم في $H$ ، والمقابلة للزاوية $B$ فيه هي $CH$',
              explain: ex(TD1_SPLIT, [['$BHC$ قائم في $H$', ['∠H', 'HB', 'BC', 'CH']], ['المقابلة للزاوية $B$ : $CH$', ['∠B', 'CH']]]),
            },
            {
              q: 'في $BHC$ : $sin B$ ، المقام',
              answer: 'BC',
              mark: 1,
              result: '$sin B = CH/BC$',
              explain: ex(TD1_SPLIT, [['وتر $BHC$ يقابل القائمة $H$ : $BC$', ['∠H', 'BC']]], '$sin B = CH/BC$'),
            },
            {
              q: 'في $BHC$ : $cos B$ ، البسط',
              answer: 'BH',
              mark: 2,
              tag: 'method',
              explain: ex(TD1_SPLIT, [['المجاورة للزاوية $B$ في $BHC$ : $BH$', ['∠B', 'HB']]]),
            },
            {
              q: 'في $BHC$ : $cos B$ ، المقام',
              answer: 'BC',
              mark: 1,
              result: '$cos B = BH/BC$',
              explain: ex(TD1_SPLIT, [['الوتر: $BC$', ['BC']]], '$cos B = BH/BC$'),
            },
            {
              q: 'في $AHC$ : $tan A$ ، البسط',
              answer: 'CH',
              mark: 2,
              tag: 'method',
              why: 'المثلث $AHC$ قائم في $H$ ، والمقابلة للزاوية $A$ فيه هي $CH$',
              explain: ex(TD1_SPLIT, [['$AHC$ قائم في $H$', ['∠H', 'AH', 'CA', 'CH']], ['المقابلة للزاوية $A$ : $CH$', ['∠A', 'CH']]]),
            },
            {
              q: 'في $AHC$ : $tan A$ ، المقام',
              answer: 'AH',
              mark: 2,
              result: '$tan A = CH/AH$',
              explain: ex(TD1_SPLIT, [['المجاورة للزاوية $A$ في $AHC$ : $AH$', ['∠A', 'AH']]], '$tan A = CH/AH$'),
            },
          ],
        },
        {
          kind: 'pick',
          page: 10,
          figure: DEF,
          q: '$DEF$ مثلث قائم في $E$\nما الطولان اللازمان لحساب كلٍّ من $cos D$ و $sin D$ و $tan D$ ؟ اكبس كلاً منهما بالترتيب (البسط ثم المقام).',
          tasks: [
            {
              q: '$cos D$ ، البسط',
              answer: 'DE',
              mark: 2,
              tag: 'method',
              explain: ex(DEF, [['المجاورة للزاوية $D$ : $DE$', ['∠D', 'DE']]]),
            },
            {
              q: '$cos D$ ، المقام',
              answer: 'DF',
              mark: 1,
              result: '$cos D = DE/DF$',
              explain: ex(DEF, [['الوتر يقابل القائمة $E$ : $DF$', ['∠E', 'FD']]], '$cos D = DE/DF$'),
            },
            {
              q: '$sin D$ ، البسط',
              answer: 'EF',
              mark: 2,
              tag: 'method',
              explain: ex(DEF, [['المقابلة للزاوية $D$ : $EF$', ['∠D', 'EF']]]),
            },
            {
              q: '$sin D$ ، المقام',
              answer: 'DF',
              mark: 1,
              result: '$sin D = EF/DF$',
              explain: ex(DEF, [['الوتر: $DF$', ['FD']]], '$sin D = EF/DF$'),
            },
            {
              q: '$tan D$ ، البسط',
              answer: 'EF',
              mark: 2,
              tag: 'method',
              explain: ex(DEF, [['المقابلة للزاوية $D$ : $EF$', ['∠D', 'EF']]]),
            },
            {
              q: '$tan D$ ، المقام',
              answer: 'DE',
              mark: 2,
              result: '$tan D = EF/DE$',
              explain: ex(DEF, [['المجاورة للزاوية $D$ : $DE$', ['∠D', 'DE']]], '$tan D = EF/DE$'),
            },
          ],
        },
        {
          kind: 'exercise',
          page: 10,
          figure: DEF_NUM,
          q: '$DEF$ مثلث قائم في $E$ ، وفيه $ED = 6 cm$ و $EF = 8 cm$',
          parts: [
            {
              q: 'احسب طول الوتر.',
              steps: [
                {
                  q: 'في المثلث $DEF$ القائم في $E$ (فيثاغورث):',
                  choices: ['$DF² = DE² + EF²$', '$DF² = EF² − DE²$', '$DF = DE + EF$', '$EF² = DE² + DF²$'],
                  answer: 0,
                  mark: 3,
                  tag: 'method',
                  explain: ex(DEF_NUM, [['الوتر $DF$ يقابل القائمة $E$', ['FD', '∠E']]], '$DF² = DE² + EF²$'),
                },
                {
                  q: 'نعوّض:',
                  choices: ['$DF² = 36 + 64 = 100$', '$DF² = 64 − 36 = 28$', '$DF² = 12 + 16 = 28$', '$DF² = 6 + 8 = 14$'],
                  answer: 0,
                  mark: 2,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$6² = 36$ و $8² = 64$', '$DF² = 36 + 64 = 100$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$DF = 10 cm$', '$DF = 14 cm$', '$DF = 100 cm$', '$DF = 50 cm$'],
                  answer: 0,
                  mark: 1,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$DF² = 100$', '$DF = √100 = 10 cm$'] },
                },
              ],
            },
            {
              q: 'احسب كلاً من $cos D$ و $sin D$',
              steps: [
                {
                  q: '$cos D = $',
                  choices: ['$3/5$', '$4/5$', '$4/3$', '$3/4$'],
                  answer: 0,
                  mark: 2,
                  why: 'التجيب = المجاورة ÷ الوتر: $cos D = DE/DF$',
                  explain: ex(DEF_NUM, [['$cos D = DE/DF = 6/10$', ['∠D', 'DE', 'FD']]], '$cos D = 3/5$'),
                },
                {
                  q: '$sin D = $',
                  choices: ['$4/5$', '$3/5$', '$4/3$', '$3/4$'],
                  answer: 0,
                  mark: 2,
                  why: 'الجيب = المقابلة ÷ الوتر: $sin D = EF/DF$',
                  explain: ex(DEF_NUM, [['$sin D = EF/DF = 8/10$', ['∠D', 'EF', 'FD']]], '$sin D = 4/5$'),
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 10,
          figure: TD3,
          q: '$ABC$ مثلث قائم في $B$ ، أجب باختيار الزاوية على الشكل:',
          tasks: [
            {
              q: 'ما الزاوية التي تجيبها يساوي $AB/AC$ ؟',
              answer: '∠BAC',
              mark: 4,
              why: '$AB$ مجاورة للزاوية $A$ و $AC$ الوتر، والتجيب = المجاورة ÷ الوتر.',
              explain: ex(TD3, [['$AC$ هو الوتر (يقابل القائمة $B$)', ['AC', '∠B']], ['$AB$ يمر بالرأس $A$ : مجاورة للزاوية $A$', ['AB', '∠A']]], '$cos A = AB/AC$'),
            },
            {
              q: 'ما الزاوية التي جيبها يساوي $AB/AC$ ؟',
              answer: '∠BCA',
              mark: 3,
              why: '$AB$ مقابلة للزاوية $C$ ، والجيب = المقابلة ÷ الوتر.',
              explain: ex(TD3, [['$AB$ لا يمر بالرأس $C$ : مقابلة للزاوية $C$', ['AB', '∠C']], ['$AC$ الوتر', ['AC']]], '$sin C = AB/AC$'),
            },
            {
              q: 'ما الزاوية التي ظلها يساوي $AB/BC$ ؟',
              answer: '∠BCA',
              mark: 3,
              why: '$AB$ مقابلة للزاوية $C$ و $BC$ مجاورة لها، والظل = المقابلة ÷ المجاورة.',
              explain: ex(TD3, [['$AB$ مقابلة للزاوية $C$', ['AB', '∠C']], ['$BC$ مجاورة للزاوية $C$', ['BC']]], '$tan C = AB/BC$'),
            },
          ],
        },
        {
          kind: 'exercise',
          page: 10,
          figure: CIR,
          q: 'في الشكل المرافق الدائرة $C$ التي طول قطرها $[MN]$ يساوي $12$ و $P$ نقطة منها تحقق $PMN = 30°$',
          parts: [
            {
              q: 'ما نوع المثلث $MPN$ ؟ استنتج قياس الزاوية $PNM$',
              steps: [
                {
                  q: 'المثلث $MPN$ :',
                  choices: ['قائم في $P$', 'قائم في $M$', 'متساوي الأضلاع', 'قائم في $N$'],
                  answer: 0,
                  mark: 2,
                  why: 'المثلث المرسوم في دائرة وأحد أضلاعه قطر لها قائم، ورأس القائمة يقابل القطر.',
                  explain: ex(CIR, [['$[MN]$ قطر الدائرة', ['MN', '○O']], ['$P$ على الدائرة، فالزاوية $MPN$ قائمة.', ['P', 'MP', 'PN']]], 'المثلث $MPN$ قائم في $P$'),
                },
                {
                  q: '$PNM = $',
                  choices: ['$60°$', '$30°$', '$90°$', '$120°$'],
                  answer: 0,
                  mark: 2,
                  why: 'مجموع زوايا المثلث $180°$',
                  explain: { kind: 'lines', lines: ['$PNM = 180° − 90° − 30°$', '$PNM = 60°$'] },
                },
              ],
            },
            {
              q: 'ما نوع المثلث $OPN$ ؟',
              steps: [
                {
                  q: 'المثلث $OPN$ :',
                  choices: ['متساوي الأضلاع', 'قائم في $O$', 'قائم في $P$', 'مختلف الأضلاع'],
                  answer: 0,
                  mark: 2,
                  why: '$OP = ON$ (نصفا قطر) وزاويته $N$ تساوي $60°$',
                  explain: ex(CIR, [['$OP = ON = 6$ نصفا قطر', ['OP', 'N']], ['متساوي الساقين وفيه زاوية $60°$ ، فهو متساوي الأضلاع.']], 'المثلث $OPN$ متساوي الأضلاع'),
                },
              ],
            },
            {
              q: 'احسب الطول $PN$ ، ثم استنتج $sin 30°$',
              steps: [
                {
                  q: '$PN = $',
                  choices: ['$6$', '$12$', '$3$', '$6√3$'],
                  answer: 0,
                  mark: 2,
                  why: 'المثلث $OPN$ متساوي الأضلاع، فـ $PN = ON = 6$',
                  explain: { kind: 'lines', lines: ['$ON = 12 ÷ 2 = 6$', '$PN = ON = 6$'] },
                },
                {
                  q: '$sin 30° = sin PMN = $',
                  choices: ['$PN/MN = 1/2$', '$PN/MP = 1/2$', '$MP/MN = 1/2$', '$PN/MN = 2$'],
                  answer: 0,
                  mark: 2,
                  why: 'في $MPN$ القائم في $P$ : المقابلة للزاوية $M$ هي $PN$ والوتر $MN$',
                  explain: ex(CIR, [['المقابلة للزاوية $M$ : $PN = 6$', ['∠M', 'PN']], ['الوتر: $MN = 12$', ['MN']], ['$sin PMN = 6/12$']], '$sin 30° = 1/2$'),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
