import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الرابعة، الدرس 1: تذكرة بالمجسّمات (ص 62 – 65).
// المجسمات مرسومة بالمنظور المائل متل الكتاب: الأحرف المخفية متقطّعة، ودائرة القاعدة إهليلج.

type FPoint = Figure['points'][number]
type FSeg = NonNullable<Figure['segments']>[number]
const r2 = (v: number) => Math.round(v * 100) / 100

/**
 * إهليلج (دائرة القاعدة بالمنظور المائل) من نقاط مخفية id0 … id31.
 * id0 طرفه اليميني و id16 طرفه اليساري. back = النصف الخلفي (العلوي) متقطّع.
 */
function ellipse(id: string, cx: number, cy: number, rx: number, ry: number, back = true) {
  const n = 32
  const points: FPoint[] = []
  const segments: FSeg[] = []
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    points.push({ id: `${id}${i}`, x: r2(cx + rx * Math.cos(t)), y: r2(cy + ry * Math.sin(t)), hide: true })
    segments.push({ from: `${id}${i}`, to: `${id}${(i + 1) % n}`, dashed: back && Math.sin((2 * Math.PI * (i + 0.5)) / n) > 0 })
  }
  return { points, segments }
}
/** نقطة على الإهليلج بزاوية deg */
const onEll = (cx: number, cy: number, rx: number, ry: number, deg: number) => ({
  x: r2(cx + rx * Math.cos((deg * Math.PI) / 180)),
  y: r2(cy + ry * Math.sin((deg * Math.PI) / 180)),
})

/** نشاط ص 62: مكعب ABCDEFGH حرفه x ومركزه M، والهرم M − ABCD */
const cube: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 5.6, y: 1.2, at: 'e' },
    { id: 'D', x: 1.6, y: 1.2, at: 'w' },
    { id: 'E', x: 0, y: 4, at: 'w' },
    { id: 'F', x: 4, y: 4, at: 'e' },
    { id: 'G', x: 5.6, y: 5.2, at: 'ne' },
    { id: 'H', x: 1.6, y: 5.2, at: 'nw' },
    { id: 'M', x: 2.8, y: 2.6, at: 'n' },
    { id: 'O', x: 2.8, y: 0.6, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'F' },
    { from: 'F', to: 'E' },
    { from: 'E', to: 'A' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'G', label: 'x' },
    { from: 'G', to: 'F' },
    { from: 'E', to: 'H' },
    { from: 'H', to: 'G' },
    { from: 'A', to: 'D', dashed: true },
    { from: 'D', to: 'C', dashed: true },
    { from: 'D', to: 'H', dashed: true },
    { from: 'A', to: 'C', dashed: true },
    { from: 'B', to: 'D', dashed: true },
    { from: 'M', to: 'A', dashed: true },
    { from: 'M', to: 'B', dashed: true },
    { from: 'M', to: 'C', dashed: true },
    { from: 'M', to: 'D', dashed: true },
    { from: 'A', to: 'G', dashed: true },
    { from: 'O', to: 'M', dashed: true, color: '#d9441e' },
  ],
  fills: [{ pts: ['A', 'B', 'C', 'D'] }],
}

/** ص 62 و 64: المخروط الدوراني المتولّد من دوران المثلث EOM القائم في O حول (OE) */
const coneBase = ellipse('b', 0, 0, 3, 0.8)
const coneM = onEll(0, 0, 3, 0.8, 304)
const cone: Figure = {
  points: [
    ...coneBase.points,
    { id: 'E', x: 0, y: 5, at: 'n' },
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'M', ...coneM, at: 'se' },
  ],
  segments: [
    ...coneBase.segments,
    { from: 'E', to: 'b0' },
    { from: 'E', to: 'b16' },
    { from: 'E', to: 'O', dashed: true },
    { from: 'O', to: 'M' },
    { from: 'E', to: 'M' },
  ],
  angles: [{ at: 'O', from: 'E', to: 'M', right: true }],
  fills: [{ pts: ['E', 'O', 'M'], color: '#cfe3f3' }],
}

/** ص 63: الهرم ABCD رأسه E وارتفاعه [EH] */
const pyramid: Figure = {
  points: [
    { id: 'A', x: 0.6, y: 0, at: 'sw' },
    { id: 'B', x: 5, y: 0, at: 'se' },
    { id: 'C', x: 3.6, y: 1.6, at: 'ne' },
    { id: 'D', x: -1.2, y: 1.4, at: 'w' },
    { id: 'E', x: 1.8, y: 5.2, at: 'n' },
    { id: 'H', x: 2, y: 0.8, at: 's' },
  ],
  segments: [
    { from: 'D', to: 'A' },
    { from: 'A', to: 'B' },
    { from: 'E', to: 'D' },
    { from: 'E', to: 'A' },
    { from: 'E', to: 'B' },
    { from: 'D', to: 'C', dashed: true },
    { from: 'C', to: 'B', dashed: true },
    { from: 'E', to: 'C', dashed: true },
    { from: 'E', to: 'H', dashed: true, color: '#d9441e' },
  ],
  angles: [{ at: 'H', from: 'E', to: 'B', right: true }],
  fills: [{ pts: ['D', 'A', 'B', 'C'], color: '#eef0f2' }],
}

/** أسطوانة دورانية (دورة 2020): نصف قطر قاعدتها 3 وارتفاعها 4 */
const cylBot = ellipse('b', 0, 0, 3, 0.8)
const cylTop = ellipse('t', 0, 4, 3, 0.8, false)
const cyl2020: Figure = {
  points: [...cylBot.points, ...cylTop.points, { id: 'O', x: 0, y: 0, at: 's' }, { id: 'Q', x: 0, y: 4, label: 'O′', at: 'n' }, { id: 'M', x: 3, y: 0, at: 'e' }],
  segments: [
    ...cylBot.segments,
    ...cylTop.segments,
    { from: 'M', to: 't0' },
    { from: 'b16', to: 't16' },
    { from: 'O', to: 'Q', dashed: true, label: 'h = 4' },
    { from: 'O', to: 'M', label: 'r = 3' },
  ],
}

/** دورة 2026 المسألة الثالثة: مخروط رأسه M داخل أسطوانة، القاعدة المشتركة مركزها H و HN = 6 و ∠HMN = 30° */
const h26 = 6 * Math.sqrt(3)
const b26 = ellipse('b', 0, 0, 6, 1.6)
const t26 = ellipse('t', 0, h26, 6, 1.6, false)
const fig2026: Figure = {
  points: [
    ...b26.points,
    ...t26.points,
    { id: 'H', x: 0, y: 0, at: 's' },
    { id: 'N', x: 6, y: 0, at: 'e' },
    { id: 'M', x: 0, y: r2(h26), at: 'n' },
    { id: 'B', x: 6, y: r2(h26), at: 'e' },
  ],
  segments: [
    ...b26.segments,
    ...t26.segments,
    { from: 'N', to: 'B' },
    { from: 'b16', to: 't16' },
    { from: 'M', to: 'N' },
    { from: 'M', to: 'b16' },
    { from: 'M', to: 'H', dashed: true },
    { from: 'H', to: 'N', label: '6' },
  ],
  angles: [
    { at: 'H', from: 'M', to: 'N', right: true },
    { at: 'M', from: 'H', to: 'N', label: '30°' },
  ],
}

/** دورة 2022 التمرين الرابع: مخروط رأسه A وارتفاعه AB = 6 ونصف قطر قاعدته BC = 3 */
const b22 = ellipse('b', 0, 0, 3, 0.8)
const fig2022: Figure = {
  points: [...b22.points, { id: 'A', x: 0, y: 6, at: 'n' }, { id: 'B', x: 0, y: 0, at: 'sw' }, { id: 'C', x: 3, y: 0, at: 'e' }],
  segments: [
    ...b22.segments,
    { from: 'A', to: 'C' },
    { from: 'A', to: 'b16' },
    { from: 'A', to: 'B', dashed: true, label: '6' },
    { from: 'B', to: 'C', label: '3' },
  ],
  angles: [{ at: 'B', from: 'A', to: 'C', right: true }],
}

export const geo_4_1: LessonContent = {
  id: 'geo-4-1',
  title: 'تذكرة بالمجسّمات',
  pages: '62 – 65',
  unitKey: 'geometry-4',
  rules: {
    page: '63 – 64',
    lines: [
      'المساحة الجانبية للموشور القائم أو للأسطوانة الدورانية = محيط القاعدة × الارتفاع.',
      'المساحة الكلية = المساحة الجانبية + ضعفي مساحة القاعدة.',
      'حجم الموشور أو الأسطوانة = مساحة القاعدة × الارتفاع.',
      'حجم متوازي المستطيلات: $V = x × y × z$ ، وحجم المكعب: $V = x³$',
      'الهرم المنتظم: قاعدته مضلع منتظم مركزه $O$ ، وارتفاعه $[EO]$',
      'حجم الهرم: $V = 1/3 S h$',
      'حجم المخروط الدوراني: $V = 1/3 S h$ ، حيث $S = πr²$ مساحة قاعدته.',
    ],
  },
  sections: [
    {
      title: 'نشاط: صيغة حجم هرم في حالة خاصة وتوليد المخروط',
      page: '62',
      hint: 'المكعب = 6 أهرامات طبوقة، ودوران مثلث قائم يولّد مخروطاً',
      items: [
        {
          kind: 'pick',
          page: 62,
          q: '$ABCDEFGH$ مكعب طول حرفه $x$ ، و $M$ مركزه. اكبس على الشكل:',
          figure: cube,
          tasks: [
            {
              q: 'رأس الهرم $M − ABCD$',
              answer: 'M',
              mark: 5,
              why: 'الرأس نقطة لا تنتمي إلى القاعدة وتشترك فيها كل الأوجه الجانبية.',
              explain: { kind: 'figure', figure: cube, steps: [{ text: 'قاعدة الهرم المربع $ABCD$', hl: ['AB', 'BC', 'CD', 'DA'] }, { text: 'الأوجه الجانبية تلتقي في $M$', hl: ['MA', 'MB', 'MC', 'MD', 'M'] }], result: 'الرأس: $M$', hl: ['M'] },
              result: 'الرأس: $M$',
            },
            {
              q: 'ارتفاع الهرم $M − ABCD$',
              answer: 'OM',
              mark: 5,
              why: 'الارتفاع هو العمود النازل من الرأس على مستوي القاعدة.',
              explain: { kind: 'figure', figure: cube, steps: [{ text: '$O$ مركز المربع $ABCD$', hl: ['O'] }, { text: '$[OM]$ عمودي على مستوي القاعدة', hl: ['OM'] }], result: 'الارتفاع: $[OM]$', hl: ['OM'] },
              result: 'الارتفاع: $[OM]$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 62,
          figure: cube,
          q: 'في المكعب السابق، طول الارتفاع $OM$ يساوي:',
          options: ['$x$', '$x/2$', '$x/3$', '$2x$'],
          answer: 1,
          why: 'في المثلث $ACG$: $O$ منتصف $[AC]$ و $M$ منتصف $[AG]$ ، إذن $OM = 1/2 CG$',
          explain: {
            kind: 'figure',
            figure: cube,
            steps: [
              { text: '$M$ مركز المكعب، فهو منتصف القطر $[AG]$', hl: ['AG', 'M'] },
              { text: '$O$ مركز المربع، فهو منتصف $[AC]$', hl: ['AC', 'O'] },
              { text: 'القطعة الواصلة بين منتصفي ضلعين في المثلث $ACG$ تساوي نصف الضلع الثالث', hl: ['OM', 'CG'] },
            ],
            result: '$OM = 1/2 CG = x/2$',
            hl: ['OM'],
          },
        },
        {
          kind: 'complete',
          page: 62,
          q: 'أكمل (حجم المكعب $x³$ ، و $S = x²$ مساحة المربع $ABCD$ ، و $h = OM$):',
          lines: [
            ['يحوي المكعب ', { blank: 0 }, ' أهرامات طبوقة مثل الهرم $M − ABCD$'],
            ['إذن $V = $', { blank: 1 }, '$ × S × x$'],
            ['وبما أن $x = 2h$ يكون $V = $', { blank: 2 }, '$ × S × h$'],
          ],
          tiles: ['$4$', '$6$', '$8$', '$1/6$', '$1/3$', '$1/2$'],
          blanks: [
            { answer: '$6$', mark: 3, why: 'لكل وجه من أوجه المكعب الستة هرم رأسه $M$', explain: { kind: 'lines', lines: ['للمكعب $6$ أوجه', 'كل وجه قاعدة لهرم رأسه المركز $M$', 'عدد الأهرامات $6$'] } },
            { answer: '$1/6$', mark: 3, why: 'حجم الهرم سدس حجم المكعب.', explain: { kind: 'lines', lines: ['$6V = x³$', '$V = 1/6 × x² × x$', '$V = 1/6 × S × x$'] } },
            { answer: '$1/3$', mark: 4, why: 'نعوّض $x = 2h$', explain: { kind: 'lines', lines: ['$V = 1/6 × S × x$', '$V = 1/6 × S × 2h$', '$V = 1/3 × S × h$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 62,
          figure: cone,
          q: 'مثلث $EMO$ قائم الزاوية في $O$ ، ثبّتنا الضلع $[EO]$ على قلم ودوّرناه دورة كاملة حول المحور $(EO)$. الخط الذي ترسمه النقطة $M$ هو:',
          options: ['دائرة مركزها $O$', 'دائرة مركزها $E$', 'قطعة مستقيمة', 'نصف دائرة'],
          answer: 0,
          why: 'تبقى $M$ على البعد $OM$ نفسه من $O$ في مستوٍ عمودي على المحور.',
          explain: {
            kind: 'figure',
            figure: cone,
            steps: [
              { text: '$O$ ثابتة على المحور، والبعد $OM$ لا يتغير أثناء الدوران', hl: ['OM'] },
              { text: 'ترسم $M$ دائرة مركزها $O$ ونصف قطرها $OM$ ، وهي دائرة قاعدة المخروط', hl: ['M', 'O'] },
            ],
            result: 'دائرة مركزها $O$ ، ودوران المثلث يولّد مخروطاً دورانياً.',
          },
        },
      ],
    },
    {
      title: 'تعلّم: الموشور والأسطوانة',
      page: '63',
      hint: 'الجانبية = محيط القاعدة × الارتفاع، الحجم = مساحة القاعدة × الارتفاع',
      items: [
        {
          kind: 'mcq',
          page: 63,
          q: 'المساحة الجانبية للموشور القائم أو للأسطوانة الدورانية تساوي:',
          options: ['محيط القاعدة × الارتفاع', 'مساحة القاعدة × الارتفاع', 'محيط القاعدة × الارتفاع + ضعفي مساحة القاعدة', '$1/3$ × مساحة القاعدة × الارتفاع'],
          answer: 0,
          why: 'المساحة الجانبية = محيط القاعدة × الارتفاع، ومساحة القاعدة × الارتفاع هي الحجم.',
          explain: { kind: 'lines', lines: ['السطح الجانبي إذا فُرد صار مستطيلاً', 'بعداه: محيط القاعدة والارتفاع', 'المساحة الجانبية = محيط القاعدة × الارتفاع'] },
        },
        {
          kind: 'exercise',
          page: 63,
          q: 'أسطوانة دورانية ارتفاعها $40 cm$ ، طول نصف قطر قاعدتها $7.5 cm$',
          parts: [
            {
              q: 'أوجد مساحتها الجانبية.',
              steps: [
                {
                  q: 'القانون:',
                  choices: ['$S_L = 2πr × h$', '$S_L = πr² × h$', '$S_L = πr × h$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'محيط القاعدة $2πr$ مضروباً بالارتفاع.',
                  explain: { kind: 'lines', lines: ['محيط القاعدة $= 2πr$', '$S_L = 2πr × h$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$600π cm²$', '$300π cm²$', '$2250π cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S_L = 2π × 7.5 × 40$', '$= 15π × 40$', '$= 600π cm²$'] },
                },
              ],
            },
            {
              q: 'أوجد مساحتها الكلية.',
              steps: [
                {
                  q: 'المساحة الكلية:',
                  choices: ['$S_T = 600π + 2 × π × 7.5²$', '$S_T = 600π + π × 7.5²$', '$S_T = 600π + 2 × π × 7.5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المساحة الكلية = الجانبية + ضعفي مساحة القاعدة.',
                  explain: { kind: 'lines', lines: ['للأسطوانة قاعدتان', 'مساحة القاعدة $= πr² = π × 7.5²$', '$S_T = 600π + 2 × π × 7.5²$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$712.5π cm²$', '$656.25π cm²$', '$615π cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$7.5² = 56.25$', '$2 × 56.25 = 112.5$', '$S_T = 600π + 112.5π = 712.5π cm²$'] },
                },
              ],
            },
            {
              q: 'أوجد حجمها.',
              steps: [
                {
                  q: 'القانون:',
                  choices: ['$V = πr² × h$', '$V = 2πr × h$', '$V = 1/3 πr² × h$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع.',
                  explain: { kind: 'lines', lines: ['مساحة القاعدة $= πr²$', '$V = πr² × h$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$2250π cm³$', '$750π cm³$', '$600π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = π × (7.5)² × 40$', '$= 56.25π × 40$', '$= 2250π cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 63,
          exam: { year: 2026, q: 'س1' },
          q: 'لدينا متوازي مستطيلات أبعاده الثلاثة $5cm, 4cm, 3cm$ فإنّ حجمه مقدّراً بـ $cm³$:',
          options: ['$12$', '$18$', '$27$', '$60$'],
          answer: 3,
          why: 'حجم متوازي المستطيلات $V = x × y × z$',
          explain: { kind: 'lines', lines: ['$V = x × y × z$', '$V = 5 × 4 × 3$', '$V = 60 cm³$'] },
        },
        {
          kind: 'tf',
          page: 63,
          exam: { year: 2023, q: 'س2' },
          q: 'حجم مكعب طول حرفه $4cm$ يساوي $16 cm³$',
          answer: false,
          why: 'حجم المكعب $x³$ لا $x²$',
          explain: { kind: 'lines', lines: ['$V = x³$', '$V = 4³ = 4 × 4 × 4$', '$V = 64 cm³$ ، و $16$ هي مساحة وجه واحد.'] },
        },
        {
          kind: 'tf',
          page: 63,
          exam: { year: 2024, q: 'س2' },
          q: '$AECDBHGF$ متوازي مستطيلات فيه $HE = 1$ ، $EC = 4$ ، $HB = 3$ (أبعاده الثلاثة)، عندئذ: حجم متوازي المستطيلات يساوي $24$',
          answer: false,
          why: 'الحجم جداء الأبعاد الثلاثة.',
          explain: { kind: 'lines', lines: ['$V = x × y × z$', '$V = 4 × 3 × 1$', '$V = 12$'] },
        },
        {
          kind: 'complete',
          page: 63,
          exam: { year: 2024, q: 'س3' },
          q: 'أسطوانة دورانية ارتفاعها $h = 4cm$ ونصف قطر قاعدتها $r = 3cm$ ، عندئذ:',
          lines: [
            ['حجمها $V = $', { blank: 0 }, '$ cm³$'],
            ['ومساحة سطحها الجانبي $S_L = $', { blank: 1 }, '$ cm²$'],
          ],
          tiles: ['$36π$', '$24π$', '$12π$', '$48π$', '$9π$'],
          blanks: [
            { answer: '$36π$', mark: 5, why: 'الحجم = مساحة القاعدة × الارتفاع.', explain: { kind: 'lines', lines: ['$V = πr² × h$', '$V = π × 3² × 4$', '$V = 36π cm³$'] } },
            { answer: '$24π$', mark: 5, why: 'الجانبية = محيط القاعدة × الارتفاع.', explain: { kind: 'lines', lines: ['$S_L = 2πr × h$', '$S_L = 2π × 3 × 4$', '$S_L = 24π cm²$'] } },
          ],
        },
        {
          kind: 'complete',
          page: 63,
          exam: { year: 2025, q: 'س3' },
          q: 'أكمل:',
          lines: [['أسطوانة دورانية ارتفاعها $h = 6cm$ ونصف قطر قاعدتها $r = 4cm$ ، عندئذ حجمها $V = $', { blank: 0 }, '$ cm³$']],
          tiles: ['$96π$', '$48π$', '$32π$', '$144π$'],
          blanks: [
            { answer: '$96π$', mark: 10, why: 'الحجم = مساحة القاعدة × الارتفاع، ونصف القطر يُربّع.', explain: { kind: 'lines', lines: ['$V = πr² × h$', '$V = π × 4² × 6$', '$V = 16π × 6 = 96π cm³$'] } },
          ],
        },
        {
          kind: 'exercise',
          page: 63,
          exam: { year: 2020, q: 'التمرين الخامس' },
          figure: cyl2020,
          q: 'في الشكل المجاور: أسطوانة نصف قطر قاعدتها $r = 3$ وارتفاعها $h = 4$ ، المطلوب:',
          parts: [
            {
              q: 'احسب محيط قاعدة الأسطوانة، ومساحتها الجانبية.',
              steps: [
                {
                  q: 'محيط القاعدة:',
                  choices: ['$P = 2πr = 6π$', '$P = πr² = 9π$', '$P = πr = 3π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'محيط الدائرة $2πr$',
                  explain: { kind: 'figure', figure: cyl2020, steps: [{ text: 'نصف قطر القاعدة $r = 3$', hl: ['OM'] }, { text: '$P = 2πr = 2π × 3$' }], result: '$P = 6π$' },
                },
                {
                  q: 'المساحة الجانبية:',
                  choices: ['$S_L = 24π$', '$S_L = 36π$', '$S_L = 12π$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'محيط القاعدة × الارتفاع.',
                  explain: { kind: 'figure', figure: cyl2020, steps: [{ text: '$S_L = P × h$' }, { text: '$S_L = 6π × 4$', hl: ['OQ'] }], result: '$S_L = 24π$' },
                },
              ],
            },
            {
              q: 'احسب مساحة قاعدة الأسطوانة، ثم احسب حجمها.',
              steps: [
                {
                  q: 'مساحة القاعدة:',
                  choices: ['$S = πr² = 9π$', '$S = 2πr = 6π$', '$S = πr² = 6π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مساحة القرص $πr²$',
                  explain: { kind: 'figure', figure: cyl2020, steps: [{ text: '$S = πr²$', hl: ['OM'] }, { text: '$S = π × 3²$' }], result: '$S = 9π$' },
                },
                {
                  q: 'الحجم:',
                  choices: ['$V = 36π$', '$V = 12π$', '$V = 24π$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'مساحة القاعدة × الارتفاع، بلا $1/3$ (هذه أسطوانة لا مخروط).',
                  explain: { kind: 'figure', figure: cyl2020, steps: [{ text: '$V = S × h$' }, { text: '$V = 9π × 4$', hl: ['OQ'] }], result: '$V = 36π$' },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تعلّم: الهرم',
      page: '63 – 64',
      hint: 'الرأس، القاعدة، الارتفاع العمودي، والحجم ثلث جداء مساحة القاعدة بالارتفاع',
      items: [
        {
          kind: 'pick',
          page: 63,
          q: 'في الهرم المجاور الذي قاعدته $ABCD$ ، اكبس على الشكل:',
          figure: pyramid,
          tasks: [
            {
              q: 'رأس الهرم',
              answer: 'E',
              mark: 5,
              why: 'الرأس نقطة لا تنتمي إلى القاعدة، وتشترك فيها الأوجه الجانبية.',
              explain: { kind: 'figure', figure: pyramid, steps: [{ text: 'الأوجه الجانبية مثلثات قواعدها أضلاع $ABCD$', hl: ['EA', 'EB', 'EC', 'ED'] }, { text: 'تشترك كلها بالنقطة $E$', hl: ['E'] }], result: 'رأس الهرم: $E$', hl: ['E'] },
              result: 'الرأس: $E$',
            },
            {
              q: 'ارتفاع الهرم',
              answer: 'EH',
              mark: 5,
              why: 'ارتفاع الهرم هو العمود $[EH]$ من رأسه على مستوي قاعدته.',
              explain: { kind: 'figure', figure: pyramid, steps: [{ text: 'الحرف $[EA]$ ليس عمودياً على القاعدة، فليس ارتفاعاً', hl: ['EA'] }, { text: '$[EH]$ عمودي على مستوي القاعدة و $H$ نقطة من القاعدة', hl: ['EH', '∠H'] }], result: 'الارتفاع: $[EH]$', hl: ['EH'] },
              result: 'الارتفاع: $[EH]$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 64,
          q: 'نقول إنّ هرماً رأسه $E$ هو هرم منتظم، إذا كانت:',
          options: ['قاعدته مضلعاً منتظماً مركزه $O$ ، وارتفاعه $[EO]$', 'أوجهه الجانبية مثلثات', 'قاعدته مستطيلاً، وارتفاعه أي حرف جانبي', 'ارتفاعه يساوي طول ضلع قاعدته'],
          answer: 0,
          why: 'شرطا الهرم المنتظم: قاعدة مضلع منتظم مركزه $O$ ، والارتفاع $[EO]$',
          explain: { kind: 'lines', lines: ['① قاعدته مضلع منتظم مركزه $O$ (مثلث متساوي الأضلاع أو مربع أو …)', '② ارتفاعه $[EO]$ الواصل بين الرأس ومركز القاعدة', 'كل هرم أوجهه الجانبية مثلثات، فهذا لا يكفي.'] },
        },
        {
          kind: 'mcq',
          page: 64,
          q: 'حجم الهرم $V$ الذي مساحة قاعدته $S$ وارتفاعه $h$ يساوي:',
          options: ['$V = 1/3 S h$', '$V = S h$', '$V = 1/2 S h$', '$V = 3 S h$'],
          answer: 0,
          why: 'حجم الهرم ثلث جداء مساحة قاعدته بارتفاعه.',
          explain: { kind: 'lines', lines: ['من النشاط: المكعب = $6$ أهرامات، و $x = 2h$', '$V = 1/6 × S × 2h$', '$V = 1/3 S h$ ، و $S h$ هو حجم الموشور.'] },
        },
      ],
    },
    {
      title: 'تعلّم: المخروط الدوراني',
      page: '64',
      hint: 'الارتفاع [EO]، المولّد [EM]، والحجم ثلث مساحة القاعدة × الارتفاع',
      items: [
        {
          kind: 'pick',
          page: 64,
          q: 'المخروط الدوراني المجاور رأسه $E$ ومركز قاعدته $O$ ، اكبس على الشكل:',
          figure: cone,
          tasks: [
            {
              q: 'ارتفاع المخروط',
              answer: 'EO',
              mark: 4,
              why: 'ارتفاع المخروط القطعة $[EO]$ بين الرأس ومركز القاعدة، وهي عمودية على القاعدة.',
              explain: { kind: 'figure', figure: cone, steps: [{ text: '$(EO)$ عمودي على مستوي القاعدة', hl: ['EO', '∠O'] }], result: 'الارتفاع: $[EO]$', hl: ['EO'] },
              result: 'الارتفاع: $h = EO$',
            },
            {
              q: 'المولّد',
              answer: 'EM',
              mark: 3,
              why: 'المولّد يصل الرأس بنقطة من دائرة القاعدة.',
              explain: { kind: 'figure', figure: cone, steps: [{ text: '$M$ نقطة من دائرة القاعدة', hl: ['M'] }, { text: '$[EM]$ وتر المثلث القائم $EOM$', hl: ['EM'] }], result: 'المولّد: $[EM]$', hl: ['EM'] },
              result: 'المولّد: $[EM]$',
            },
            {
              q: 'نصف قطر القاعدة',
              answer: 'OM',
              mark: 3,
              why: 'نصف القطر يصل المركز $O$ بنقطة من دائرة القاعدة.',
              explain: { kind: 'figure', figure: cone, steps: [{ text: 'القرص المتولد من دوران $[OM]$ هو القاعدة', hl: ['OM'] }], result: 'نصف القطر: $r = OM$', hl: ['OM'] },
              result: 'نصف القطر: $r = OM$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 64,
          q: 'مخروط دوراني ارتفاعه $h = 4 cm$ ونصف قطر قاعدته $r = 1.5 cm$ ، حجمه:',
          options: ['$3π cm³$', '$9π cm³$', '$4π cm³$', '$12π cm³$'],
          answer: 0,
          why: '$V = 1/3 (πr²) h$ ، ولا ننسى $1/3$',
          explain: {
            kind: 'figure',
            figure: cone,
            steps: [
              { text: '$S = πr² = π × 1.5² = 2.25π$', hl: ['OM'] },
              { text: '$V = 1/3 × 2.25π × 4$', hl: ['EO'] },
            ],
            result: '$V = 3π cm³$',
          },
        },
        {
          kind: 'tf',
          page: 64,
          exam: { year: 2019, q: 'س2 – دمشق' },
          q: 'مخروط دوراني ارتفاعه $h = 2 cm$ ونصف قطر قاعدته $r = 3 cm$: إذا تغيّر الارتفاع وأصبح $h = 1 cm$ فإن حجم المخروط الجديد يساوي نصف حجم المخروط الأصلي.',
          answer: true,
          why: 'الحجم $1/3 S h$ يتناسب مع الارتفاع عندما تبقى القاعدة نفسها.',
          explain: { kind: 'lines', lines: ['$S = π × 3² = 9π$', 'الأصلي: $V = 1/3 × 9π × 2 = 6π cm³$', 'الجديد: $V = 1/3 × 9π × 1 = 3π cm³$', '$3π$ نصف $6π$'] },
        },
        {
          kind: 'tf',
          page: 64,
          exam: { year: 2019, q: 'س2 – حمص' },
          q: 'أسطوانة دورانية ارتفاعها $h = 4$ ونصف قطر قاعدتها $r = 1$ ، وبداخلها مخروط دوراني له القاعدة والارتفاع نفساهما: حجم المخروط يساوي ثلث حجم الأسطوانة.',
          answer: true,
          why: 'للمخروط $1/3 S h$ وللأسطوانة $S h$ بنفس $S$ و $h$',
          explain: { kind: 'lines', lines: ['الأسطوانة: $V = π × 1² × 4 = 4π$', 'المخروط: $V = 1/3 × π × 1² × 4 = 4π/3$', '$4π/3$ ثلث $4π$'] },
        },
        {
          kind: 'exercise',
          page: 64,
          exam: { year: 2022, q: 'التمرين الرابع' },
          figure: fig2022,
          q: 'في الشكل المجاور المخروط رأسه $A$ وارتفاعه $AB = 6$ وقاعدته الدائرة التي مركزها $B$ ونصف قطرها $BC = 3$',
          parts: [
            {
              q: 'احسب $S$ مساحة قاعدة المخروط، ثم احسب حجمه $V$',
              steps: [
                {
                  q: 'قانون مساحة الدائرة:',
                  choices: ['$S = πr²$', '$S = 2πr$', '$S = πd²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: fig2022, steps: [{ text: 'القاعدة قرص نصف قطره $BC$', hl: ['BC'] }], result: '$S = πr²$' },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$S = 9π$', '$S = 6π$', '$S = 36π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: fig2022, steps: [{ text: '$S = π × 3²$', hl: ['BC'] }], result: '$S = 9π$' },
                },
                {
                  q: 'قانون حجم المخروط:',
                  choices: ['$V = 1/3 S h$', '$V = S h$', '$V = 1/2 S h$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'حجم المخروط ثلث جداء مساحة قاعدته بارتفاعه.',
                  explain: { kind: 'lines', lines: ['$V = 1/3 S h$'] },
                },
                {
                  q: 'التعويض:',
                  choices: ['$V = 1/3 × 9π × 6$', '$V = 1/3 × 9π × 3$', '$V = 9π × 6$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'الارتفاع $AB = 6$ ، لا نصف القطر.',
                  explain: { kind: 'figure', figure: fig2022, steps: [{ text: '$S = 9π$' }, { text: '$h = AB = 6$', hl: ['AB'] }], result: '$V = 1/3 × 9π × 6$' },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$V = 18π$', '$V = 54π$', '$V = 9π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = 1/3 × 54π$', '$V = 18π$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 64,
          exam: { year: 2025, q: 'التمرين الرابع' },
          q: 'مخروط دوراني ارتفاعه $SO_1 = 12cm$ ونصف قطر قاعدته $6cm$',
          parts: [
            {
              q: 'احسب حجم المخروط الذي مركز قاعدته $O_1$',
              steps: [
                {
                  q: 'القانون:',
                  choices: ['$V = 1/3 πr² h$', '$V = πr² h$', '$V = 1/3 × 2πr × h$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'lines', lines: ['$S = πr²$', '$V = 1/3 S h = 1/3 πr² h$'] },
                },
                {
                  q: 'التعويض:',
                  choices: ['$V = 1/3 × π × 6² × 12$', '$V = 1/3 × π × 12² × 6$', '$V = 1/3 × π × 6 × 12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'نربّع نصف القطر $6$ ونضرب بالارتفاع $12$',
                  explain: { kind: 'lines', lines: ['$r = 6$ ، $h = SO_1 = 12$', '$V = 1/3 × π × 6² × 12$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$V = 144π cm³$', '$V = 432π cm³$', '$V = 288π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$6² = 36$', '$V = 1/3 × 36π × 12 = 12π × 12$', '$V = 144π cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 64,
          exam: { year: 2026, q: 'المسألة الثالثة' },
          figure: fig2026,
          q: 'في الشّكل المجاور لدينا مخروط وأسطوانة يشتركان بالقاعدة التي مركزها $H$ ونصف قطرها $HN = 6$ وقياس الزّاوية $HMN = 30°$ ورأس المخروط $M$ هو مركز القاعدة الثّانية للأسطوانة.\n(من الطلب الأول: $MH = 6√3$)',
          parts: [
            {
              q: 'جد مساحة قاعدة المخروط ثمّ حجمه.',
              steps: [
                {
                  q: 'قانون مساحة القاعدة:',
                  choices: ['$S = πr²$', '$S = 2πr$', '$S = πr² h$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: fig2026, steps: [{ text: 'القاعدة قرص مركزه $H$ ونصف قطره $HN$', hl: ['HN'] }], result: '$S = πr²$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$S = π × 6²$', '$S = 2π × 6$', '$S = π × (6√3)²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: fig2026, steps: [{ text: '$r = HN = 6$', hl: ['HN'] }], result: '$S = π × 6²$' },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$S = 36π$', '$S = 12π$', '$S = 108π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$6² = 36$', '$S = 36π$'] },
                },
                {
                  q: 'قانون حجم المخروط:',
                  choices: ['$V_1 = 1/3 S h$', '$V_1 = S h$', '$V_1 = 1/3 S r$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'lines', lines: ['حجم المخروط $= 1/3 ×$ مساحة القاعدة $×$ الارتفاع'] },
                },
                {
                  q: 'التعويض:',
                  choices: ['$V_1 = 1/3 × 36π × 6√3$', '$V_1 = 1/3 × 36π × 6$', '$V_1 = 1/3 × 36π × 12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'الارتفاع $MH = 6√3$ ، و $MN = 12$ مولّد لا ارتفاع.',
                  explain: { kind: 'figure', figure: fig2026, steps: [{ text: 'الارتفاع $MH = 6√3$ عمودي على القاعدة', hl: ['MH', '∠H'] }, { text: '$[MN]$ مولّد مائل، ليس ارتفاعاً', hl: ['MN'] }], result: '$V_1 = 1/3 × 36π × 6√3$' },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$V_1 = 72√3π$', '$V_1 = 216√3π$', '$V_1 = 72π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$1/3 × 36π = 12π$', '$V_1 = 12π × 6√3$', '$V_1 = 72√3π$'] },
                },
              ],
            },
            {
              q: 'احسب حجم الأسطوانة، واستنتج حجم الجزء المحصور بين المخروط والأسطوانة.',
              steps: [
                {
                  q: 'قانون حجم الأسطوانة:',
                  choices: ['$V_2 = S h$', '$V_2 = 1/3 S h$', '$V_2 = 2πr h$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'lines', lines: ['حجم الأسطوانة = مساحة القاعدة × الارتفاع'] },
                },
                {
                  q: 'التعويض:',
                  choices: ['$V_2 = 36π × 6√3$', '$V_2 = 36π × 12$', '$V_2 = 12π × 6√3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'للأسطوانة القاعدة نفسها والارتفاع نفسه $MH$',
                  explain: { kind: 'figure', figure: fig2026, steps: [{ text: 'القاعدة نفسها: $S = 36π$', hl: ['HN'] }, { text: 'الارتفاع نفسه: $MH = NB = 6√3$', hl: ['MH', 'NB'] }], result: '$V_2 = 36π × 6√3$' },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$V_2 = 216√3π$', '$V_2 = 72√3π$', '$V_2 = 216π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$36 × 6 = 216$', '$V_2 = 216√3π$'] },
                },
                {
                  q: 'حجم الجزء المحصور:',
                  choices: ['$V_2 − V_1$', '$V_2 + V_1$', '$V_1 − V_2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المخروط داخل الأسطوانة، فنطرح حجمه من حجمها.',
                  explain: { kind: 'lines', lines: ['الجزء المحصور = الأسطوانة بعد نزع المخروط', '$V = V_2 − V_1$'] },
                },
                {
                  q: 'التعويض:',
                  choices: ['$216√3π − 72√3π$', '$216√3π + 72√3π$', '$216√3π − 72π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$V_2 = 216√3π$ ، $V_1 = 72√3π$', '$V = 216√3π − 72√3π$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$144√3π$', '$288√3π$', '$144π$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'حجم المخروط ثلث حجم الأسطوانة، فالباقي ثلثاها.',
                  explain: { kind: 'lines', lines: ['$216 − 72 = 144$', '$V = 144√3π$', 'تحقّق: ثلثا $216√3π$ هما $144√3π$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '64',
      hint: 'هرم قاعدته مربع، ومخروط نعطى قطر قاعدته',
      items: [
        {
          kind: 'exercise',
          page: 64,
          q: 'احسب حجم هرم ارتفاعه $15 cm$ ، وقاعدته مربع طول ضلعه $12 cm$',
          parts: [
            {
              q: 'احسب حجم الهرم.',
              steps: [
                {
                  q: 'مساحة القاعدة:',
                  choices: ['$S = 12² = 144 cm²$', '$S = 4 × 12 = 48 cm²$', '$S = 12 × 15 = 180 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'مساحة المربع = مربع ضلعه.',
                  explain: { kind: 'lines', lines: ['القاعدة مربع ضلعه $12$', '$S = 12 × 12 = 144 cm²$'] },
                },
                {
                  q: 'الحجم:',
                  choices: ['$V = 720 cm³$', '$V = 2160 cm³$', '$V = 1080 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$V = 1/3 S h$ ، و $2160$ هو $S h$ بلا $1/3$',
                  explain: { kind: 'lines', lines: ['$V = 1/3 S h$', '$V = 1/3 × 144 × 15$', '$V = 48 × 15 = 720 cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 64,
          q: 'مخروط دوراني ارتفاعه $12 cm$ وطول قطر قاعدته $20 cm$',
          parts: [
            {
              q: 'احسب مساحة القاعدة وحجمه.',
              steps: [
                {
                  q: 'نصف قطر القاعدة:',
                  choices: ['$r = 10 cm$', '$r = 20 cm$', '$r = 6 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'طول نصف القطر يساوي نصف طول القطر: $r = d/2$',
                  explain: { kind: 'lines', lines: ['$r = d/2$', '$r = 20/2 = 10 cm$'] },
                },
                {
                  q: 'مساحة القاعدة:',
                  choices: ['$S = 100π cm²$', '$S = 400π cm²$', '$S = 20π cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'نربّع نصف القطر لا القطر.',
                  explain: { kind: 'lines', lines: ['$S = πr²$', '$S = π × 10²$', '$S = 100π cm²$'] },
                },
                {
                  q: 'الحجم:',
                  choices: ['$V = 400π cm³$', '$V = 1200π cm³$', '$V = 1600π cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = 1/3 S h$', '$V = 1/3 × 100π × 12$', '$V = 400π cm³$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '65',
      hint: 'أسطوانة، مكعب، موشور، مخروط، هرم',
      items: [
        {
          kind: 'exercise',
          page: 65,
          q: 'أسطوانة دورانية، ارتفاعها $h = 10 dm$ ونصف قطر قاعدتها $r = 3 dm$',
          parts: [
            {
              q: 'احسب محيط قاعدة الأسطوانة.',
              steps: [
                {
                  q: 'المحيط:',
                  choices: ['$6π dm$', '$9π dm$', '$3π dm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$P = 2πr$', '$P = 2π × 3 = 6π dm$'] },
                },
              ],
            },
            {
              q: 'احسب مساحة قاعدة الأسطوانة.',
              steps: [
                {
                  q: 'المساحة:',
                  choices: ['$9π dm²$', '$6π dm²$', '$36π dm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S = πr²$', '$S = π × 3² = 9π dm²$'] },
                },
              ],
            },
            {
              q: 'احسب حجم الأسطوانة.',
              steps: [
                {
                  q: 'الحجم:',
                  choices: ['$90π dm³$', '$30π dm³$', '$60π dm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الحجم = مساحة القاعدة × الارتفاع.',
                  explain: { kind: 'lines', lines: ['$V = S × h$', '$V = 9π × 10$', '$V = 90π dm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'complete',
          page: 65,
          q: 'مكعب طول حرفه $6 cm$ ، أكمل:',
          lines: [
            ['حجمه $V = $', { blank: 0 }, '$ cm³$'],
            ['ومساحة سطحه $= $', { blank: 1 }, '$ cm²$'],
          ],
          tiles: ['$216$', '$36$', '$18$', '$144$', '$72$'],
          blanks: [
            { answer: '$216$', mark: 5, why: 'حجم المكعب $x³$', explain: { kind: 'lines', lines: ['$V = 6³$', '$V = 6 × 6 × 6 = 216 cm³$'] } },
            { answer: '$216$', mark: 5, why: 'للمكعب $6$ أوجه، مساحة كل منها $x²$', explain: { kind: 'lines', lines: ['مساحة وجه واحد $= 6² = 36 cm²$', 'للمكعب $6$ أوجه', '$6 × 36 = 216 cm²$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 65,
          q: 'المساحة الجانبية لموشور قائم قاعدته مثلث أطوال أضلاعه $12cm$ ، $10cm$ ، $8cm$ وارتفاعه $14cm$ تساوي:',
          options: ['$420 cm²$', '$840 cm²$', '$140 cm²$', '$3360 cm²$'],
          answer: 0,
          why: 'المساحة الجانبية = محيط القاعدة × الارتفاع.',
          explain: { kind: 'lines', lines: ['محيط القاعدة $= 12 + 10 + 8 = 30 cm$', '$S_L = 30 × 14$', '$S_L = 420 cm²$'] },
        },
        {
          kind: 'mcq',
          page: 65,
          figure: cone,
          q: 'وعاء بهيئة مخروط دوراني، ارتفاعه $OE = 100 mm$ ونصف قطر قاعدته $OM = 50 mm$ ، حجمه:',
          options: ['$250000π/3 mm³$', '$250000π mm³$', '$5000π/3 mm³$', '$1000000π/3 mm³$'],
          answer: 0,
          why: '$V = 1/3 πr² h$ مع $r = OM = 50$',
          explain: {
            kind: 'figure',
            figure: cone,
            steps: [
              { text: '$S = π × 50² = 2500π mm²$', hl: ['OM'] },
              { text: '$V = 1/3 × 2500π × 100$', hl: ['EO'] },
            ],
            result: '$V = 250000π/3 mm³$',
          },
        },
        {
          kind: 'mcq',
          page: 65,
          q: 'هرم ارتفاعه $36 m$ وحجمه $156 m³$ ، مساحة قاعدته:',
          options: ['$13 m²$', '$4.33 m²$', '$39 m²$', '$5616 m²$'],
          answer: 0,
          why: 'من $V = 1/3 S h$ نجد $S = 3V / h$',
          explain: { kind: 'lines', lines: ['$156 = 1/3 × S × 36$', '$156 = 12 S$', '$S = 156 ÷ 12 = 13 m²$'] },
        },
        {
          kind: 'mcq',
          page: 65,
          q: 'المساحة الجانبية لأسطوانة دورانية محيط قاعدتها $12 cm$ وارتفاعها $22 cm$ تساوي:',
          options: ['$264 cm²$', '$264π cm²$', '$132 cm²$', '$528π cm²$'],
          answer: 0,
          why: 'المحيط معطى، فلا نضرب بـ $2π$ مرة أخرى.',
          explain: { kind: 'lines', lines: ['$S_L = $ محيط القاعدة $×$ الارتفاع', '$S_L = 12 × 22$', '$S_L = 264 cm²$'] },
        },
        {
          kind: 'exercise',
          page: 65,
          q: 'احسب حجم هرم ارتفاعه $21 cm$ ، وقاعدته $MNP$ مثلث قائم في $M$ وفيه $MN = 15 cm$ و $NP = 25 cm$',
          parts: [
            {
              q: 'احسب حجم الهرم.',
              steps: [
                {
                  q: 'الضلع $MP$ (فيثاغورث في المثلث $MNP$):',
                  choices: ['$MP = 20 cm$', '$MP = 10 cm$', '$MP = √850 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$NP$ هو الوتر لأنه يقابل الزاوية القائمة $M$',
                  explain: { kind: 'lines', lines: ['$NP² = MN² + MP²$', '$625 = 225 + MP²$', '$MP² = 400$', '$MP = 20 cm$'] },
                },
                {
                  q: 'مساحة القاعدة:',
                  choices: ['$S = 150 cm²$', '$S = 300 cm²$', '$S = 187.5 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مساحة المثلث القائم نصف جداء ضلعي القائمة.',
                  explain: { kind: 'lines', lines: ['$S = 1/2 × MN × MP$', '$S = 1/2 × 15 × 20$', '$S = 150 cm²$'] },
                },
                {
                  q: 'الحجم:',
                  choices: ['$V = 1050 cm³$', '$V = 3150 cm³$', '$V = 2100 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = 1/3 S h$', '$V = 1/3 × 150 × 21$', '$V = 50 × 21 = 1050 cm³$'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
