import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الرابعة، الدرس 2: الكرة (ص 66 – 69).

type Pt = Figure['points'][number]
type Sg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100

/**
 * دائرة مرسومة على الكرة بالمنظور (قطع ناقص متل رسم الكتاب): نقاط مخفية متتالية،
 * والجزء الخلفي (back) متقطّع والأمامي متصل.
 */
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
/** دائرة أفقية: نصفها العلوي خلفي */
const upper = (t: number) => Math.sin(t) > 0
/** دائرة شاقولية: نصفها الأيمن خلفي */
const right = (t: number) => Math.cos(t) > 0
/** دائرة شاقولية: نصفها الأيسر خلفي */
const left = (t: number) => Math.cos(t) < 0

/** يضم الدوائر المرسومة بالمنظور إلى الشكل */
const withRings = (f: Figure, ...rings: { points: Pt[]; segments: Sg[] }[]): Figure => ({
  ...f,
  points: [...f.points, ...rings.flatMap((r) => r.points)],
  segments: [...(f.segments ?? []), ...rings.flatMap((r) => r.segments)],
})

const RED = '#b03a3a'
const BLUE = '#2f6fb5'
const GREEN = '#3c8d5a'

/** شكل النشاط ص 66: سطح كروي مركزه G ونصف قطره 2.5 ، و C₃ دائرة مركزها I على بعد 1 من G */
const fig66: Figure = withRings(
  {
    points: [
      { id: 'G', x: 0, y: 0, at: 'se' },
      { id: 'N', x: 0, y: 2.5, at: 'n' },
      { id: 'S', x: 0, y: -2.5, at: 's' },
      { id: 'A', x: -2.5, y: 0, at: 'w' },
      { id: 'B', x: 2.5, y: 0, at: 'e' },
      { id: 'I', x: 0, y: 1, at: 'nw' },
      { id: 'J', x: 2.29, y: 1, at: 'e' },
    ],
    segments: [
      { from: 'N', to: 'I', dashed: true },
      { from: 'I', to: 'G', dashed: true },
      { from: 'G', to: 'S', dashed: true },
      { from: 'A', to: 'G', dashed: true },
      { from: 'G', to: 'B', dashed: true },
      { from: 'I', to: 'J', dashed: true },
      { from: 'G', to: 'J', dashed: true },
    ],
    circles: [{ center: 'G', r: 2.5 }],
    angles: [{ at: 'I', from: 'G', to: 'J', right: true }],
    texts: [
      { x: -2.05, y: 2.0, text: 'C' },
      { x: -1.3, y: -1.05, text: 'C₁' },
      { x: 1.15, y: -1.75, text: 'C₂' },
      { x: -1.55, y: 0.35, text: 'C₃' },
    ],
  },
  ring('e', 0, 0, 2.5, 0.6, upper, RED),
  ring('m', 0, 0, 0.9, 2.5, left, BLUE),
  ring('g', 0, 1, 2.29, 0.5, upper, GREEN),
)

/** شكل «تعلّم» ص 67: الكرة W مركزها O وأقطارها AA′ و BB′ و CC′ */
const fig67: Figure = withRings(
  {
    points: [
      { id: 'O', x: 0, y: 0, at: 'sw' },
      { id: 'A', x: -2.5, y: 0, at: 'w' },
      { id: 'P', x: 2.5, y: 0, at: 'e', label: 'A′' },
      { id: 'B', x: 0, y: 2.5, at: 'n' },
      { id: 'Q', x: 0, y: -2.5, at: 's', label: 'B′' },
      { id: 'C', x: 1.92, y: 0.39, at: 'ne' },
      { id: 'R', x: -1.92, y: -0.39, at: 'sw', label: 'C′' },
    ],
    segments: [
      { from: 'A', to: 'P', dashed: true },
      { from: 'B', to: 'Q', dashed: true },
      { from: 'C', to: 'R', dashed: true },
    ],
    circles: [{ center: 'O', r: 2.5 }],
    texts: [
      { x: 1.5, y: -0.95, text: 'C₁' },
      { x: -1.15, y: -1.5, text: 'C₂' },
      { x: -2.05, y: 1.95, text: 'W' },
    ],
  },
  ring('e', 0, 0, 2.5, 0.6, upper, RED),
  ring('m', 0, 0, 0.8, 2.5, right, BLUE),
)

/** علبة ص 68: متوازي مستطيلات 8 × 4 × 4 فيها كرتان نصف قطر كل منهما 2 */
const figBox: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, hide: true },
    { id: 'B', x: 8, y: 0, hide: true },
    { id: 'C', x: 8, y: 4, hide: true },
    { id: 'D', x: 0, y: 4, hide: true },
    { id: 'E', x: 1.6, y: 1.2, hide: true },
    { id: 'F', x: 9.6, y: 1.2, hide: true },
    { id: 'G', x: 9.6, y: 5.2, hide: true },
    { id: 'H', x: 1.6, y: 5.2, hide: true },
    { id: 'K', x: 2.8, y: 2.6, hide: true },
    { id: 'L', x: 6.8, y: 2.6, hide: true },
  ],
  segments: [
    { from: 'A', to: 'B', label: '8 cm' },
    { from: 'B', to: 'C', label: '4 cm' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'B', to: 'F', label: '4 cm' },
    { from: 'F', to: 'G' },
    { from: 'C', to: 'G' },
    { from: 'G', to: 'H' },
    { from: 'D', to: 'H' },
    { from: 'A', to: 'E', dashed: true },
    { from: 'E', to: 'F', dashed: true },
    { from: 'E', to: 'H', dashed: true },
  ],
  circles: [
    { center: 'K', r: 2 },
    { center: 'L', r: 2 },
  ],
}

/** تدرّب ② ص 68: A و B متقابلتان قطرياً، و C على الدائرة الكبرى المارة بهما */
const fig68: Figure = withRings(
  {
    points: [
      { id: 'O', x: 0, y: 0, at: 'e' },
      { id: 'A', x: -0.31, y: -2.35, at: 'sw' },
      { id: 'B', x: 0.31, y: 2.35, at: 'ne' },
      { id: 'C', x: -0.74, y: 1.43, at: 'w' },
    ],
    segments: [
      { from: 'A', to: 'B', dashed: true },
      { from: 'A', to: 'C', dashed: true },
      { from: 'C', to: 'B', dashed: true },
    ],
    circles: [{ center: 'O', r: 2.5 }],
  },
  ring('m', 0, 0, 0.9, 2.5, right, BLUE),
)

/** الدائرة الكبرى بأبعادها التامة: نصف قطرها 2.5 ، و AC = 4 ، فـ C = (0.7 , 2.4) */
const circleABC: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -2.5, y: 0, at: 'w' },
    { id: 'B', x: 2.5, y: 0, at: 'e' },
    { id: 'C', x: 0.7, y: 2.4, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C', label: '4 cm' },
    { from: 'C', to: 'B' },
  ],
  circles: [{ center: 'O', r: 2.5 }],
  angles: [
    { at: 'C', from: 'A', to: 'B' },
    { at: 'A', from: 'C', to: 'B' },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

/** تدرّب ③ ص 69 (والشكل نفسه في دورة 2019): سطح كروي مركزه O ، قطراه NS و AB */
const sphereNSAB = (rightMark: boolean): Figure =>
  withRings(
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
      angles: rightMark ? [{ at: 'O', from: 'A', to: 'N', right: true }] : [],
    },
    ring('e', 0, 0, 5, 1.2, upper),
    ring('m', 0, 0, 1.6, 5, right, GREEN),
  )
const fig69 = sphereNSAB(true)
const figExamNSAB = sphereNSAB(false)

/** الرباعي ANBS بأبعاده التامة: قطراه NS و AB متساويان (10) ومتعامدان ومتناصفان */
const squareANBS: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'se' },
    { id: 'A', x: -5, y: 0, at: 'w' },
    { id: 'N', x: 0, y: 5, at: 'n' },
    { id: 'B', x: 5, y: 0, at: 'e' },
    { id: 'S', x: 0, y: -5, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'N' },
    { from: 'N', to: 'B' },
    { from: 'B', to: 'S' },
    { from: 'S', to: 'A' },
    { from: 'N', to: 'O', dashed: true, label: '5', mark: 1 },
    { from: 'O', to: 'S', dashed: true, mark: 1 },
    { from: 'A', to: 'O', dashed: true, label: '5', mark: 1 },
    { from: 'O', to: 'B', dashed: true, mark: 1 },
  ],
  angles: [{ at: 'O', from: 'B', to: 'N', right: true }],
}

/** دورة 2019 الرقة: كرة مركزها O ، A على الكرة و OA = 4 ، O′ على القطر الشاقولي و OO′ = 3 */
const figRaqqa: Figure = withRings(
  {
    points: [
      { id: 'O', x: 0, y: 0, at: 'w' },
      { id: 'P', x: 0, y: 3, at: 'nw', label: 'O′' },
      { id: 'A', x: 4, y: 0, at: 'e' },
      { id: 'T', x: 0, y: 4, hide: true },
      { id: 'U', x: 0, y: -4, hide: true },
    ],
    segments: [
      { from: 'T', to: 'P', dashed: true },
      { from: 'P', to: 'O', dashed: true, label: '3' },
      { from: 'O', to: 'U', dashed: true },
      { from: 'O', to: 'A', label: '4' },
      { from: 'P', to: 'A', dashed: true },
    ],
    circles: [{ center: 'O', r: 4 }],
    angles: [{ at: 'O', from: 'A', to: 'P', right: true }],
  },
  ring('e', 0, 0, 4, 0.8, upper),
  ring('s', 0, 3, 2.65, 0.55, upper),
)

export const geo_4_2: LessonContent = {
  id: 'geo-4-2',
  title: 'الكرة',
  pages: '66 – 69',
  unitKey: 'geometry-4',
  rules: {
    page: '67',
    lines: [
      'السطح الكروي ذو المركز $O$ ونصف القطر $R$ هو مجموعة نقاط الفراغ $M$ التي تحقق $OM = R$',
      'المجسم الكروي ذو المركز $O$ ونصف القطر $R$ هو مجموعة نقاط الفراغ $M$ التي تحقق $OM ≤ R$',
      'مساحة سطح كرة نصف قطرها $R$ : $S = 4πR²$',
      'حجم كرة نصف قطرها $R$ : $V = 4/3 πR³$',
      'قطر الكرة قطعة مستقيمة منتصفها مركز الكرة وطرفاها نقطتان من الكرة، وطوله $2R$',
      'الدائرة الكبرى دائرة واقعة على الكرة وقطرها يساوي قطر الكرة',
      'طرفا قطر الكرة نقطتان متقابلتان قطرياً',
    ],
  },
  sections: [
    {
      title: 'نشاط: استنتاج مساحة سطح الكرة وحجمها',
      page: '66',
      hint: 'الأسطوانة التي تحوي الكرة: ارتفاعها 2R ونصف قطر قاعدتها R',
      items: [
        {
          kind: 'complete',
          page: 66,
          q: 'أكمل:',
          lines: [
            ['كرة القدم شكل كروي مجوّف، له في الرياضيات شكل', { blank: 0 }],
            ['كرة البلياردو شكل كروي مليء، له في الرياضيات شكل', { blank: 1 }],
          ],
          tiles: ['سطح كروي', 'مجسم كروي', 'دائرة', 'قرص'],
          blanks: [
            { answer: 'سطح كروي', mark: 5, why: 'المجوّف: النقاط على بعد $R$ من المركز فقط.', explain: { kind: 'lines', lines: ['كرة القدم مجوّفة: نقاطها على سطحها فقط', 'كل نقطة منها $M$ تحقق $OM = R$', 'فهي سطح كروي'] } },
            { answer: 'مجسم كروي', mark: 5, why: 'المليء: نقاطه على السطح وداخله.', explain: { kind: 'lines', lines: ['كرة البلياردو مليئة: نقاطها على سطحها وفي داخلها', 'كل نقطة منها $M$ تحقق $OM ≤ R$', 'فهي مجسم كروي'] } },
          ],
        },
        {
          kind: 'complete',
          page: 66,
          q: 'نُقش على مدفن أرخميدس أسطوانة بداخلها كرة نصف قطرها $R$ تمس قاعدتيها وجوانبها. أكمل بدلالة $R$ :',
          lines: [
            ['ارتفاع الأسطوانة $=$', { blank: 0 }],
            ['نصف قطر قاعدة الأسطوانة $=$', { blank: 1 }],
            ['المساحة الجانبية للأسطوانة $= 2π × R × 2R =$', { blank: 2 }],
          ],
          tiles: ['$2R$', '$R$', '$4πR²$', '$2πR²$', '$R/2$', '$πR²$'],
          blanks: [
            { answer: '$2R$', mark: 5, why: 'الكرة تمس القاعدتين، فالارتفاع يساوي قطر الكرة.', explain: { kind: 'lines', lines: ['الكرة تمس قاعدتي الأسطوانة', 'فارتفاع الأسطوانة يساوي قطر الكرة', '$h = 2R$'] } },
            { answer: '$R$', mark: 5, why: 'الكرة تمس جوانب الأسطوانة، فنصف قطر القاعدة يساوي نصف قطر الكرة.', explain: { kind: 'lines', lines: ['الكرة تمس السطح الجانبي للأسطوانة', 'فنصف قطر القاعدة $= R$'] } },
            {
              answer: '$4πR²$',
              mark: 10,
              why: 'المساحة الجانبية = محيط القاعدة × الارتفاع، وهي (بمقولة أرخميدس) مساحة سطح الكرة $S = 4πR²$',
              explain: { kind: 'lines', lines: ['المساحة الجانبية = محيط القاعدة × الارتفاع', '$2πR × 2R = 4πR²$', 'أرخميدس: مساحة سطح الكرة = المساحة الجانبية للأسطوانة', '$S = 4πR²$'] },
            },
          ],
        },
        {
          kind: 'complete',
          page: 66,
          q: 'دوّن أرخميدس: «حجم تلك الكرة يساوي ثلثي حجم الأسطوانة التي تحوي الكرة». أكمل:',
          lines: [
            ['حجم الأسطوانة $= πR² × 2R =$', { blank: 0 }],
            ['حجم الكرة $V = 2/3 × 2πR³ =$', { blank: 1 }],
          ],
          tiles: ['$2πR³$', '$πR³$', '$4πR³$', '$4/3 πR³$', '$2/3 πR³$'],
          blanks: [
            { answer: '$2πR³$', mark: 5, why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع.', explain: { kind: 'lines', lines: ['مساحة القاعدة: $πR²$', 'الارتفاع: $2R$', '$πR² × 2R = 2πR³$'] } },
            { answer: '$4/3 πR³$', mark: 10, why: 'حجم الكرة ثلثا حجم الأسطوانة.', explain: { kind: 'lines', lines: ['$V = 2/3 × 2πR³$', '$2/3 × 2 = 4/3$', '$V = 4/3 πR³$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 66,
          q: 'في الشكل: سطح كروي مركزه $G$ ونصف قطره $2.5$ cm ، والدوائر $C$ و $C₁$ و $C₂$ مركزها $G$ ، و $C₃$ مركزها $I$ . أيّ الدوائر الأربع تمتلك أصغر نصف قطر؟',
          figure: fig66,
          options: ['$C₃$', '$C$', '$C₁$', '$C₂$'],
          answer: 0,
          why: 'الدوائر التي مركزها مركز الكرة $G$ نصف قطرها $2.5$ ، أما $C₃$ فمركزها $I$ ليس مركز الكرة فهي أصغر.',
          explain: {
            kind: 'figure',
            figure: fig66,
            steps: [
              { text: '$C$ و $C₁$ و $C₂$ مركزها $G$ : نصف قطر كلٍّ منها $GB = 2.5$', hl: ['GB'] },
              { text: '$C₃$ مركزها $I$ ونصف قطرها $IJ$', hl: ['IJ'] },
              { text: 'في المثلث القائم $GIJ$ : الضلع $IJ$ أصغر من الوتر $GJ = 2.5$', hl: ['IJ', 'GJ'] },
            ],
            result: 'أصغرها نصف قطر: $C₃$',
          },
        },
        {
          kind: 'mcq',
          page: 66,
          q: 'في الشكل نفسه: أيّ الدوائر دوائر كبرى في السطح الكروي؟ وما طول نصف قطر كلٍّ منها؟',
          figure: fig66,
          options: ['$C$ و $C₁$ و $C₂$ ، ونصف قطر كلٍّ منها $2.5$ cm', '$C$ و $C₁$ و $C₂$ ، ونصف قطر كلٍّ منها $5$ cm', '$C₁$ فقط ، ونصف قطرها $2.5$ cm', '$C₃$ ، ونصف قطرها $1.5$ cm'],
          answer: 0,
          why: 'الدائرة الكبرى واقعة على الكرة وقطرها يساوي قطر الكرة، أي مركزها مركز الكرة.',
          explain: {
            kind: 'figure',
            figure: fig66,
            steps: [
              { text: 'الدوائر $C$ و $C₁$ و $C₂$ مركزها $G$ مركز الكرة', hl: ['G'] },
              { text: 'قطر كلٍّ منها يساوي قطر الكرة $AB = 5$', hl: ['AG', 'GB'] },
              { text: 'فهي دوائر كبرى، ونصف قطر كلٍّ منها $5 ÷ 2 = 2.5$ cm', hl: ['GB'] },
            ],
            result: 'دوائر كبرى: $C$ و $C₁$ و $C₂$ ، ونصف القطر $2.5$ cm',
          },
        },
        {
          kind: 'pick',
          page: 66,
          q: '$I$ مركز الدائرة $C₃$ و $J$ نقطة منها. المثلث $GIJ$ قائم في $I$ . اكبس على الشكل:',
          figure: fig66,
          tasks: [
            {
              q: 'نصف قطر الكرة (الوتر في المثلث $GIJ$ )',
              answer: 'GJ',
              mark: 3,
              why: '$J$ نقطة من الكرة، فبعدها عن المركز $G$ يساوي نصف القطر.',
              explain: { kind: 'figure', figure: fig66, steps: [{ text: '$J$ نقطة من السطح الكروي', hl: ['J'] }, { text: 'فبعدها عن المركز $GJ = R = 2.5$', hl: ['GJ'] }] },
              result: '$GJ = 2.5$ cm',
            },
            {
              q: 'بُعد مركز الكرة عن مركز الدائرة $C₃$',
              answer: 'GI',
              mark: 3,
              explain: { kind: 'figure', figure: fig66, steps: [{ text: 'مركز الكرة $G$ ومركز $C₃$ هو $I$', hl: ['G', 'I'] }, { text: 'البعد بينهما $GI$', hl: ['GI'] }] },
              result: '$GI = GN − IN$',
            },
            {
              q: 'نصف قطر الدائرة $C₃$',
              answer: 'IJ',
              mark: 3,
              explain: { kind: 'figure', figure: fig66, steps: [{ text: '$I$ مركز $C₃$ و $J$ نقطة منها', hl: ['I', 'J'] }, { text: 'نصف قطرها $IJ$', hl: ['IJ'] }] },
              result: '$GJ² = GI² + IJ²$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 66,
          q: 'سطح كروي مركزه $G$ ونصف قطره $2.5$ cm ، $[NS]$ أحد أقطاره، و $I$ نقطة من $[NS]$ تحقق $IN = 1.5$ cm .\nاحسب طول نصف قطر الدائرة $C₃$ التي مركزها $I$ ( $J$ نقطة منها).',
          figure: fig66,
          parts: [
            {
              q: 'احسب $GI$',
              steps: [
                {
                  q: '$GI = GN − IN =$',
                  choices: ['$2.5 − 1.5 = 1$ cm', '$2.5 + 1.5 = 4$ cm', '$5 − 1.5 = 3.5$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$GN$ نصف قطر الكرة $2.5$ cm',
                  explain: { kind: 'figure', figure: fig66, steps: [{ text: '$GN = R = 2.5$', hl: ['NI', 'IG'] }, { text: '$IN = 1.5$', hl: ['NI'] }, { text: '$GI = 2.5 − 1.5 = 1$', hl: ['IG'] }], result: '$GI = 1$ cm' },
                },
              ],
            },
            {
              q: 'احسب $IJ$ نصف قطر الدائرة $C₃$',
              steps: [
                {
                  q: 'المثلث $GIJ$ قائم في $I$ ، حسب فيثاغورث:',
                  choices: ['$GJ² = GI² + IJ²$', '$IJ² = GI² + GJ²$', '$GI² = GJ² + IJ²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مربع الوتر يساوي مجموع مربعي الضلعين القائمين، والوتر $GJ$ يقابل القائمة $I$',
                  explain: { kind: 'figure', figure: fig66, steps: [{ text: 'الزاوية القائمة في $I$', hl: ['∠GIJ'] }, { text: 'الوتر يقابلها: $GJ$', hl: ['GJ'] }, { text: '$GJ² = GI² + IJ²$', hl: ['GJ', 'IG', 'IJ'] }] },
                },
                {
                  q: '$IJ² =$',
                  choices: ['$2.5² − 1² = 5.25$', '$2.5² + 1² = 7.25$', '$2.5 − 1 = 1.5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$IJ² = GJ² − GI²$', '$IJ² = 6.25 − 1$', '$IJ² = 5.25$'] },
                },
                {
                  q: 'نصف قطر $C₃$ :',
                  choices: ['$IJ = √5.25 = √21/2 ≈ 2.29$ cm', '$IJ = √7.25 ≈ 2.69$ cm', '$IJ = 1.5$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$IJ = √5.25$', '$5.25 = 21/4$', '$IJ = √21/2 ≈ 2.29$ cm'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تعلّم',
      page: '67',
      hint: 'السطح الكروي OM = R ، والمجسم الكروي OM ≤ R ، والمساحة 4πR² ، والحجم أربعة أثلاث πR³',
      items: [
        {
          kind: 'tf',
          page: 67,
          exam: { year: 2019, q: 'السؤال الثاني – ريف دمشق' },
          q: 'المجسم الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ من الفراغ التي تحقق $OM > R$',
          figure: figExamNSAB,
          answer: false,
          why: 'المجسم الكروي: $OM ≤ R$ ، أما $OM > R$ فهي النقاط خارج الكرة.',
          explain: { kind: 'lines', lines: ['السطح الكروي: $OM = R$', 'المجسم الكروي: $OM ≤ R$ (السطح وداخله)', '$OM > R$ : نقاط خارج الكرة'] },
        },
        {
          kind: 'tf',
          page: 67,
          exam: { year: 2019, q: 'السؤال الثاني – ريف دمشق' },
          q: 'السطح الكروي ذو المركز $O$ ونصف قطره $R$ هو مجموعة النقاط $M$ من الفراغ التي تحقق $OM = R$',
          figure: figExamNSAB,
          answer: true,
          why: 'تعريف السطح الكروي: نقاط الفراغ التي بعدها عن المركز يساوي $R$',
          explain: { kind: 'figure', figure: figExamNSAB, steps: [{ text: 'كل نقطة من السطح الكروي بعدها عن $O$ يساوي $R$', hl: ['N', 'S', 'A', 'B'] }, { text: '$ON = OS = OA = OB = R$', hl: ['NS', 'AB'] }], result: 'السطح الكروي: $OM = R$' },
        },
        {
          kind: 'mcq',
          page: 67,
          exam: { year: 2019, q: 'السؤال الأول – الحسكة' },
          q: 'السطح الكروي ذو المركز $O$ ونصف القطر $R$ هو مجموعة نقاط الفراغ $M$ التي تحقق:',
          options: ['$OM < R$', '$OM = R$', '$OM > R$'],
          answer: 1,
          mark: 15,
          why: 'نقاط السطح الكروي بعدها عن المركز يساوي نصف القطر.',
          explain: { kind: 'lines', lines: ['$OM < R$ : نقطة داخل الكرة', '$OM = R$ : نقطة على السطح الكروي', '$OM > R$ : نقطة خارج الكرة'] },
        },
        {
          kind: 'mcq',
          page: 67,
          exam: { year: 2019, q: 'السؤال الأول – دمشق' },
          q: 'في الفراغ مجموعة النقاط التي مسافاتها متساوية وتساوي $5$ عن نقطة ثابتة $O$ هي:',
          options: ['مجسم كروي', 'كرة', 'دائرة'],
          answer: 1,
          mark: 15,
          why: 'النقاط $M$ التي تحقق $OM = 5$ تشكّل سطحاً كروياً (كرة)، والمجسم الكروي يحوي داخلها أيضاً.',
          explain: { kind: 'lines', lines: ['النقاط $M$ تحقق $OM = 5$', 'هذا تعريف السطح الكروي (الكرة) الذي مركزه $O$ ونصف قطره $5$', 'المجسم الكروي $OM ≤ 5$ ، والدائرة في مستوٍ فقط'] },
        },
        {
          kind: 'tf',
          page: 67,
          exam: { year: 2019, q: 'السؤال الثاني – حلب' },
          q: 'مساحة السطح الكروي تعطى بالعلاقة $S = 4πR²$',
          figure: figExamNSAB,
          answer: true,
          why: 'دستور مساحة سطح كرة نصف قطرها $R$',
          explain: { kind: 'lines', lines: ['مساحة سطح الكرة = المساحة الجانبية للأسطوانة التي تحويها', '$2πR × 2R = 4πR²$'] },
        },
        {
          kind: 'tf',
          page: 67,
          exam: { year: 2019, q: 'السؤال الثاني – ريف دمشق' },
          q: 'حجم الكرة يُعطى بالعلاقة $V = 4π/3 R³$',
          figure: figExamNSAB,
          answer: true,
          why: 'دستور حجم كرة نصف قطرها $R$ : $V = 4/3 πR³$',
          explain: { kind: 'lines', lines: ['$V = 4/3 πR³$', '$4π/3 R³$ هي العبارة نفسها'] },
        },
        {
          kind: 'tf',
          page: 67,
          exam: { year: 2019, q: 'السؤال الثاني – حماة' },
          q: 'حجم الكرة يعطى بالعلاقة $V = 4πR³$',
          figure: figExamNSAB,
          answer: false,
          why: 'حجم الكرة $V = 4/3 πR³$ ، و $4π$ يخص المساحة $4πR²$',
          explain: { kind: 'lines', lines: ['حجم الكرة: $V = 4/3 πR³$', 'مساحة سطحها: $S = 4πR²$', '$4πR³$ ليست دستوراً للكرة'] },
        },
        {
          kind: 'pick',
          page: 67,
          q: 'في الشكل: $[AA′]$ و $[BB′]$ و $[CC′]$ أقطار في الكرة $W$ التي مركزها $O$ . اكبس على الشكل:',
          figure: fig67,
          tasks: [
            {
              q: 'النقطة المقابلة قطرياً للنقطة $A$',
              answer: 'P',
              mark: 3,
              why: 'طرفا قطر الكرة نقطتان متقابلتان قطرياً.',
              explain: { kind: 'figure', figure: fig67, steps: [{ text: '$[AA′]$ قطر: منتصفه $O$ وطرفاه على الكرة', hl: ['AP', 'O'] }, { text: 'فالنقطتان $A$ و $A′$ متقابلتان قطرياً', hl: ['A', 'P'] }] },
              result: '$A$ و $A′$ متقابلتان قطرياً',
            },
            {
              q: 'النقطة المقابلة قطرياً للنقطة $C$',
              answer: 'R',
              mark: 3,
              explain: { kind: 'figure', figure: fig67, steps: [{ text: '$[CC′]$ قطر يمر بالمركز $O$', hl: ['CR', 'O'] }, { text: 'فالنقطتان $C$ و $C′$ متقابلتان قطرياً', hl: ['C', 'R'] }] },
              result: '$C$ و $C′$ متقابلتان قطرياً',
            },
            {
              q: 'النقطة المقابلة قطرياً للنقطة $B′$',
              answer: 'B',
              mark: 3,
              explain: { kind: 'figure', figure: fig67, steps: [{ text: '$[BB′]$ قطر يمر بالمركز $O$', hl: ['BQ', 'O'] }, { text: 'فالنقطتان $B$ و $B′$ متقابلتان قطرياً', hl: ['B', 'Q'] }] },
              result: '$B$ و $B′$ متقابلتان قطرياً، وطول كل قطر $2R$',
            },
          ],
        },
      ],
    },
    {
      title: 'اكتساب معارف: كيف نحسب مساحة سطح كروي؟',
      page: '67',
      hint: 'نحسب نصف القطر أولاً ثم نعوّض في S = 4πR²',
      items: [
        {
          kind: 'exercise',
          page: 67,
          q: 'كرة قطرها $60$ cm . احسب مساحة سطحها بالسنتيمترات المربعة.',
          parts: [
            {
              q: 'احسب مساحة سطح الكرة.',
              steps: [
                {
                  q: 'نصف قطر الكرة:',
                  choices: ['$R = 60/2 = 30$ cm', '$R = 60$ cm', '$R = 2 × 60 = 120$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'طول نصف قطر الكرة يساوي نصف طول قطرها: $R = d/2$',
                  explain: { kind: 'lines', lines: ['القطر $= 2R$', '$R = 60 ÷ 2 = 30$ cm'] },
                },
                {
                  q: 'الدستور:',
                  choices: ['$S = 4π × R²$', '$S = 4/3 π × R³$', '$S = π × R²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'دستور مساحة سطح كروي.',
                  explain: { kind: 'lines', lines: ['مساحة سطح كرة نصف قطرها $R$ :', '$S = 4πR²$'] },
                },
                {
                  q: 'المساحة:',
                  choices: ['$S = 4π × 30² = 3600π$ cm²', '$S = 4π × 60² = 14400π$ cm²', '$S = 4π × 30 = 120π$ cm²'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$30² = 900$', '$4 × 900 = 3600$', '$S = 3600π$ cm²'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'اكتساب معارف: كيف نحسب حجم كرة؟',
      page: '68',
      hint: 'حجم العلبة ناقص حجمي الكرتين',
      items: [
        {
          kind: 'exercise',
          page: 68,
          q: 'علبة بشكل متوازي المستطيلات، أبعادها $4$ cm ، $4$ cm ، $8$ cm ، تحوي كرتين متساويتين نصف قطر كلٍّ منهما $2$ cm تمسان أوجه العلبة.\nاحسب حجم الفراغ المحصور بين الكرتين والعلبة.',
          figure: figBox,
          parts: [
            {
              q: 'احسب حجم العلبة $V$',
              steps: [
                {
                  q: '$V =$',
                  choices: ['$4 × 4 × 8 = 128$ cm³', '$4 + 4 + 8 = 16$ cm³', '$4 × 8 = 32$ cm³'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: 'حجم متوازي المستطيلات = جداء أبعاده الثلاثة.',
                  explain: { kind: 'figure', figure: figBox, steps: [{ text: 'الأبعاد: $8$ و $4$ و $4$', hl: ['AB', 'BC', 'BF'] }, { text: '$V = 4 × 4 × 8 = 128$ cm³' }] },
                },
              ],
            },
            {
              q: 'احسب حجم إحدى الكرتين $V′$',
              steps: [
                {
                  q: '$V′ =$',
                  choices: ['$4/3 π × 2³ = 32/3 π$ cm³', '$4/3 π × 2² = 16/3 π$ cm³', '$4π × 2² = 16π$ cm³'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: 'حجم الكرة $V = 4/3 πR³$',
                  explain: { kind: 'lines', lines: ['$V′ = 4/3 π × R³$', '$2³ = 8$', '$V′ = 4/3 × 8 π = 32/3 π$ cm³'] },
                },
              ],
            },
            {
              q: 'احسب حجم الفراغ.',
              steps: [
                {
                  q: 'حجم الفراغ المحصور بين الكرتين والعلبة:',
                  choices: ['$V − 2V′ = 128 − 64/3 π$ cm³', '$V − V′ = 128 − 32/3 π$ cm³', '$V + 2V′ = 128 + 64/3 π$ cm³'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'العلبة فيها كرتان، فنطرح حجمي الكرتين.',
                  explain: { kind: 'lines', lines: ['$2V′ = 2 × 32/3 π = 64/3 π$', 'الفراغ $= V − 2V′$', '$= (128 − 64/3 π)$ cm³'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '68',
      hint: 'المساحة 4πR² ، والحجم أربعة أثلاث πR³',
      items: [
        {
          kind: 'mcq',
          page: 68,
          q: 'مساحة سطح كروي نصف قطره $7.5$ cm :',
          options: ['$225π$ cm²', '$56.25π$ cm²', '$30π$ cm²', '$900π$ cm²'],
          answer: 0,
          why: '$S = 4πR²$',
          explain: { kind: 'lines', lines: ['$S = 4π × 7.5²$', '$7.5² = 56.25$', '$4 × 56.25 = 225$', '$S = 225π$ cm²'] },
        },
        {
          kind: 'mcq',
          page: 68,
          q: 'حجم كرة نصف قطرها $24$ m :',
          options: ['$18432π$ m³', '$13824π$ m³', '$2304π$ m³', '$55296π$ m³'],
          answer: 0,
          why: '$V = 4/3 πR³$',
          explain: { kind: 'lines', lines: ['$V = 4/3 π × 24³$', '$24³ = 13824$', '$13824 ÷ 3 = 4608$', '$4608 × 4 = 18432$', '$V = 18432π$ m³'] },
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '68 – 69',
      hint: 'قارن بعد النقطة عن المركز بنصف القطر، والزاوية المحيطية التي تقابل قطراً قائمة',
      items: [
        {
          kind: 'complete',
          page: 68,
          q: '$W$ الكرة التي مركزها $O$ ونصف قطرها $5$ cm . ما وضع كلٍّ من النقاط الآتية بالنسبة إلى الكرة $W$ ؟',
          lines: [
            ['$OA = 3$ cm : النقطة $A$', { blank: 0 }],
            ['$OB = 5$ cm : النقطة $B$', { blank: 1 }],
            ['$OC = 7$ cm : النقطة $C$', { blank: 2 }],
          ],
          tiles: ['داخل الكرة', 'على الكرة', 'خارج الكرة'],
          blanks: [
            { answer: 'داخل الكرة', mark: 5, why: '$OA < R$', explain: { kind: 'lines', lines: ['$OA = 3$ و $R = 5$', '$3 < 5$', 'فالنقطة $A$ داخل الكرة'] } },
            { answer: 'على الكرة', mark: 5, why: '$OB = R$', explain: { kind: 'lines', lines: ['$OB = 5 = R$', 'فالنقطة $B$ على السطح الكروي'] } },
            { answer: 'خارج الكرة', mark: 5, why: '$OC > R$', explain: { kind: 'lines', lines: ['$OC = 7$ و $R = 5$', '$7 > 5$', 'فالنقطة $C$ خارج الكرة'] } },
          ],
        },
        {
          kind: 'pick',
          page: 68,
          q: '$A$ و $B$ نقطتان متقابلتان قطرياً على سطح كروي مركزه $O$ ونصف قطره $2.5$ cm ، و $C$ نقطة من الدائرة الكبرى المارة بـ $A$ و $B$ ، $AC = 4$ cm . هذه الدائرة مرسومة بأبعادها التامة. اكبس على الشكل:',
          figure: circleABC,
          tasks: [
            {
              q: 'الزاوية القائمة في المثلث $ABC$',
              answer: '∠ACB',
              mark: 5,
              why: 'الزاوية المحيطية التي تحصر نصف دائرة (تقابل قطراً) قائمة.',
              explain: { kind: 'figure', figure: circleABC, steps: [{ text: '$[AB]$ قطر في الدائرة الكبرى', hl: ['AB'] }, { text: '$C$ على الدائرة: الزاوية $ACB$ محيطية تحصر نصف دائرة', hl: ['∠ACB'] }], result: 'الزاوية $ACB$ قائمة' },
              result: 'المثلث $ABC$ قائم في $C$',
            },
            {
              q: 'وتر المثلث $ABC$',
              answer: 'AB',
              mark: 5,
              why: 'الوتر يقابل الزاوية القائمة.',
              explain: { kind: 'figure', figure: circleABC, steps: [{ text: 'القائمة في $C$', hl: ['∠ACB'] }, { text: 'الوتر يقابلها: $AB = 2R = 5$ cm', hl: ['AB'] }] },
              result: '$AB = 2 × 2.5 = 5$ cm',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 68,
          q: '$A$ و $B$ نقطتان متقابلتان قطرياً على سطح كروي $W$ مركزه $O$ ونصف قطره $2.5$ cm ، و $C$ نقطة من الدائرة الكبرى المارة بالنقطتين $A$ و $B$ ، مع العلم أن $AC = 4$ cm .\nما طبيعة المثلث $ABC$ ؟ احسب الطول $BC$',
          figure: fig68,
          parts: [
            {
              q: 'ما طبيعة المثلث $ABC$ ؟',
              steps: [
                {
                  q: 'المثلث $ABC$ :',
                  choices: ['قائم في $C$ لأن $[AB]$ قطر في الدائرة الكبرى', 'متساوي الساقين لأن $OA = OB$', 'قائم في $A$ لأن $AC = 4$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'كل مثلث مرسوم في دائرة وأحد أضلاعه قطر فيها قائم.',
                  explain: { kind: 'figure', figure: circleABC, steps: [{ text: '$A$ و $B$ و $C$ على الدائرة الكبرى نفسها', hl: ['A', 'B', 'C'] }, { text: '$[AB]$ قطر فيها', hl: ['AB'] }, { text: 'فالزاوية $ACB$ قائمة', hl: ['∠ACB'] }], result: '$ABC$ قائم في $C$' },
                },
              ],
            },
            {
              q: 'احسب الطول $BC$',
              steps: [
                {
                  q: 'طول الوتر $AB$ :',
                  choices: ['$AB = 2 × 2.5 = 5$ cm', '$AB = 2.5$ cm', '$AB = 4$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'قطر الكرة $2R$',
                  explain: { kind: 'lines', lines: ['$[AB]$ قطر في الكرة', '$AB = 2R = 2 × 2.5 = 5$ cm'] },
                },
                {
                  q: 'حسب فيثاغورث في $ABC$ القائم في $C$ :',
                  choices: ['$BC² = AB² − AC² = 25 − 16 = 9$', '$BC² = AB² + AC² = 25 + 16 = 41$', '$BC² = AC² − AB² = 16 − 25$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: circleABC, steps: [{ text: '$AB² = AC² + BC²$', hl: ['AB', 'AC', 'CB'] }, { text: '$BC² = 5² − 4² = 25 − 16 = 9$', hl: ['CB'] }] },
                },
                {
                  q: '$BC =$',
                  choices: ['$3$ cm', '$9$ cm', '$√41$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$BC² = 9$', '$BC = √9 = 3$ cm'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 69,
          q: 'سطح كروي مركزه $O$ ونصف قطره $5$ cm . $[AB]$ و $[NS]$ قطران متعامدان في هذا السطح.',
          figure: fig69,
          parts: [
            {
              q: 'ما طبيعة الرباعي $ANBS$ ؟',
              steps: [
                {
                  q: 'قطرا الرباعي $[AB]$ و $[NS]$ :',
                  choices: ['متناصفان في $O$ ومتساويان طول كلٍّ منهما $10$ cm', 'متناصفان فقط وغير متساويين', 'متساويان فقط وغير متناصفين'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'كل قطر في الكرة منتصفه المركز وطوله $2R$',
                  explain: { kind: 'figure', figure: squareANBS, steps: [{ text: '$O$ منتصف $[AB]$ ومنتصف $[NS]$', hl: ['AO', 'OB', 'NO', 'OS'] }, { text: '$AB = NS = 2R = 10$ cm' }] },
                },
                {
                  q: 'الرباعي $ANBS$ :',
                  choices: ['مربع', 'مستطيل غير مربع', 'معين غير مربع'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'رباعي قطراه متناصفان ومتساويان ومتعامدان مربع.',
                  explain: { kind: 'figure', figure: squareANBS, steps: [{ text: 'قطران متناصفان: متوازي أضلاع', hl: ['O'] }, { text: 'ومتساويان: مستطيل', hl: ['AO', 'OB', 'NO', 'OS'] }, { text: 'ومتعامدان: مربع', hl: ['∠BON'] }], result: '$ANBS$ مربع' },
                },
              ],
            },
            {
              q: 'ارسم $ANBS$ بأبعاده التامة: احسب طول ضلعه.',
              steps: [
                {
                  q: 'في المثلث $AON$ القائم في $O$ :',
                  choices: ['$AN² = 5² + 5² = 50$ ، $AN = 5√2$ cm', '$AN = 5 + 5 = 10$ cm', '$AN² = 10² + 10² = 200$ ، $AN = 10√2$ cm'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'فيثاغورث في المثلث $AON$ القائم في $O$ ، و $OA = ON = 5$',
                  explain: { kind: 'figure', figure: squareANBS, steps: [{ text: '$OA = ON = 5$', hl: ['AO', 'NO'] }, { text: '$AN² = 25 + 25 = 50$', hl: ['AN'] }, { text: '$AN = √50 = 5√2$ cm', hl: ['AN'] }], result: 'مربع ضلعه $5√2 ≈ 7.07$ cm وقطره $10$ cm' },
                },
              ],
            },
          ],
        },
        {
          kind: 'tf',
          page: 69,
          exam: { year: 2019, q: 'السؤال الثاني – ريف دمشق' },
          q: 'في الشكل: كرة مركزها $O$ ، و $[NS]$ و $[AB]$ قطران فيها. الرباعي $ANBS$ متوازي أضلاع.',
          figure: figExamNSAB,
          answer: true,
          why: 'قطراه $[AB]$ و $[NS]$ متناصفان في المركز $O$',
          explain: { kind: 'figure', figure: figExamNSAB, steps: [{ text: '$O$ منتصف القطر $[NS]$', hl: ['NS', 'O'] }, { text: '$O$ منتصف القطر $[AB]$', hl: ['AB', 'O'] }, { text: 'رباعي قطراه متناصفان متوازي أضلاع' }], result: '$ANBS$ متوازي أضلاع' },
        },
        {
          kind: 'complete',
          page: 69,
          q: 'كرة قطرها $d$ . أكمل بدلالة $d$ :',
          lines: [
            ['حجم الكرة $V =$', { blank: 0 }],
            ['مساحة سطح الكرة $S =$', { blank: 1 }],
          ],
          tiles: ['$1/6 πd³$', '$4/3 πd³$', '$2/3 πd³$', '$πd²$', '$4πd²$', '$2πd²$'],
          blanks: [
            { answer: '$1/6 πd³$', mark: 10, why: 'نعوّض $R = d/2$ في $V = 4/3 πR³$', explain: { kind: 'lines', lines: ['$R = d/2$', '$R³ = d³/8$', '$V = 4/3 π × d³/8$', '$4/3 × 1/8 = 4/24 = 1/6$', '$V = 1/6 πd³$'] } },
            { answer: '$πd²$', mark: 10, why: 'نعوّض $R = d/2$ في $S = 4πR²$', explain: { kind: 'lines', lines: ['$R² = d²/4$', '$S = 4π × d²/4$', '$S = πd²$'] } },
          ],
        },
        {
          kind: 'exercise',
          page: 69,
          q: 'لدينا مخروط وأسطوانة وكرة: نصف قطر الكرة $R$ يساوي نصف قطر قاعدة المخروط ويساوي نصف قطر قاعدة الأسطوانة، وارتفاع المخروط $2R$ يساوي ارتفاع الأسطوانة.',
          parts: [
            {
              q: 'احسب بدلالة $R$ القيمة التامة لحجم كل من هذه المجسمات.',
              steps: [
                {
                  q: 'حجم المخروط $= 1/3 × πR² × 2R =$',
                  choices: ['$2/3 πR³$', '$2πR³$', '$1/3 πR³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'حجم المخروط $= 1/3 Sh$',
                  explain: { kind: 'lines', lines: ['$S = πR²$ و $h = 2R$', '$V = 1/3 × πR² × 2R$', '$V = 2/3 πR³$'] },
                },
                {
                  q: 'حجم الأسطوانة $= πR² × 2R =$',
                  choices: ['$2πR³$', '$4πR³$', '$2/3 πR³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع.',
                  explain: { kind: 'lines', lines: ['$πR² × 2R = 2πR³$'] },
                },
                {
                  q: 'حجم الكرة:',
                  choices: ['$4/3 πR³$', '$4πR²$', '$4πR³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$V = 4/3 πR³$'] },
                },
              ],
            },
            {
              q: 'جد علاقة بين حجوم هذه المجسمات.',
              steps: [
                {
                  q: 'العلاقة:',
                  choices: ['حجم المخروط + حجم الكرة = حجم الأسطوانة', 'حجم المخروط = حجم الكرة', 'حجم الكرة = حجم الأسطوانة'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2/3 πR³ + 4/3 πR³ = 6/3 πR³$', '$= 2πR³$', 'وهو حجم الأسطوانة'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 69,
          q: 'كرة نصف قطرها $R$ سنتيمتر. قيمة $R$ التي تجعل العدد الدال على حجم الكرة مساوياً العدد الدال على مساحة سطحها:',
          options: ['$R = 3$', '$R = 1$', '$R = 4$', '$R = 1/3$'],
          answer: 0,
          why: 'نحل المعادلة $4/3 πR³ = 4πR²$',
          explain: { kind: 'lines', lines: ['$4/3 πR³ = 4πR²$', 'نقسم الطرفين على $4πR²$ :', '$R/3 = 1$', '$R = 3$'] },
        },
        {
          kind: 'exercise',
          page: 69,
          q: 'نعتبر أن نصف قطر الكرة الأرضية يساوي $6400$ km ، والشمس مجسم كروي نصف قطرها يساوي $109$ أمثال نصف قطر الكرة الأرضية.',
          parts: [
            {
              q: 'احسب حجم الكرة الأرضية بالكيلومترات المكعبة.',
              steps: [
                {
                  q: '$V = 4/3 π × 6400³ ≈$',
                  choices: ['$1.1 × 10¹²$ km³', '$5.1 × 10⁸$ km³', '$3.5 × 10¹¹$ km³'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$V = 4/3 πR³$',
                  explain: { kind: 'lines', lines: ['$6400³ = 262144000000$', '$× 4/3 ≈ 349525333333$', '$× π ≈ 1.098 × 10¹²$', '$V ≈ 1.1 × 10¹²$ km³'] },
                },
              ],
            },
            {
              q: 'أكمل: «حجم الشمس يساوي …… أمثال حجم الأرض»',
              steps: [
                {
                  q: 'نصف قطر الشمس $109R$ ، فحجمها $4/3 π × (109R)³$ ، والنسبة:',
                  choices: ['$109³$', '$109$', '$109²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الحجم يتناسب مع مكعب نصف القطر.',
                  explain: { kind: 'lines', lines: ['حجم الشمس $= 4/3 π × 109³ × R³$', 'حجم الأرض $= 4/3 π × R³$', 'النسبة $= 109³$'] },
                },
                {
                  q: '$109³ =$',
                  choices: ['$1295029$', '$11881$', '$327$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$109² = 11881$', '$11881 × 109 = 1295029$', 'حجم الشمس يساوي $1295029$ أمثال حجم الأرض'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'tf',
          page: 69,
          exam: { year: 2019, q: 'السؤال الثاني – الرقة' },
          q: 'تأمّل المجسم الكروي المرسوم جانباً: مركزه $O$ ، و $OO′ = 3$ ، و $OA = 4$ . طول $O′A$ يساوي $5$',
          figure: figRaqqa,
          answer: true,
          why: 'فيثاغورث في المثلث $O′OA$ القائم في $O$',
          explain: { kind: 'figure', figure: figRaqqa, steps: [{ text: 'المثلث $O′OA$ قائم في $O$', hl: ['∠AOP'] }, { text: '$O′A² = 3² + 4² = 9 + 16 = 25$', hl: ['PO', 'OA', 'PA'] }, { text: '$O′A = √25 = 5$', hl: ['PA'] }], result: '$O′A = 5$ : صح' },
        },
        {
          kind: 'tf',
          page: 69,
          exam: { year: 2019, q: 'السؤال الثاني – الرقة' },
          q: 'في الشكل نفسه: حجم الكرة يساوي $64π/3$',
          figure: figRaqqa,
          answer: false,
          why: 'نصف قطر الكرة $OA = 4$ ، و $V = 4/3 π × 4³ = 256π/3$',
          explain: { kind: 'figure', figure: figRaqqa, steps: [{ text: '$A$ على الكرة: $R = OA = 4$', hl: ['OA'] }, { text: '$V = 4/3 π × 4³ = 4/3 π × 64$' }, { text: '$V = 256π/3$' }], result: '$256π/3 ≠ 64π/3$ : غلط' },
        },
      ],
    },
  ],
}
