import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الأولى: تمرينات ومسائل (ص 16 – 19).
// النصوص والأرقام والأشكال مأخوذة من صفحات الكتاب نفسها (مو بس من الملاحظات).
// «إجابة صحيحة واحدة على الأقل» (تمرين 2) و«موافق أم غير موافق» (تمرين 3) صارت عبارات صح/غلط.
// بنود الدورات بملفات الدروس geo-1-1 … geo-1-4، فما في هون قسم دورات.

// تمرين 1 (3): EDF قائم في E
const fDEF: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'nw' },
    { id: 'F', x: 5, y: 0, at: 'e' },
    { id: 'D', x: 0, y: -2.89, at: 'sw' },
  ],
  segments: [{ from: 'E', to: 'F', label: '5 cm' }, { from: 'E', to: 'D' }, { from: 'D', to: 'F' }],
  angles: [{ at: 'E', from: 'F', to: 'D', right: true }, { at: 'F', from: 'E', to: 'D', label: '30°' }],
}

// تمرين 1 (4): KLM قائم في K
const fKLM: Figure = {
  points: [
    { id: 'K', x: 0, y: 0, at: 'sw' },
    { id: 'L', x: 0, y: 2, at: 'nw' },
    { id: 'M', x: 2, y: 0, at: 'se' },
  ],
  segments: [{ from: 'K', to: 'L', label: '2' }, { from: 'L', to: 'M', label: '2√2' }, { from: 'K', to: 'M' }],
  angles: [{ at: 'K', from: 'M', to: 'L', right: true }],
}

// تمرين 1 (1) و (2): مثلثان قائمان للشرح
const fSIN: Figure = {
  points: [
    { id: 'I', x: 0, y: 0, at: 'sw' },
    { id: 'S', x: 4, y: 0, at: 'se' },
    { id: 'N', x: 0, y: 3, at: 'nw' },
  ],
  segments: [{ from: 'I', to: 'S' }, { from: 'I', to: 'N' }, { from: 'N', to: 'S' }],
  angles: [{ at: 'I', from: 'S', to: 'N', right: true }, { at: 'S', from: 'I', to: 'N' }],
}
const fTAN: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'T', x: 4, y: 0, at: 'se' },
    { id: 'N', x: 0, y: 3, at: 'nw' },
  ],
  segments: [{ from: 'A', to: 'T' }, { from: 'A', to: 'N' }, { from: 'N', to: 'T' }],
  angles: [{ at: 'A', from: 'T', to: 'N', right: true }, { at: 'T', from: 'A', to: 'N' }],
}

// تمرين 2 (1): RST قائم في S
const fRST: Figure = {
  points: [
    { id: 'T', x: -3, y: 0, at: 'w' },
    { id: 'S', x: 0, y: 0, at: 'ne' },
    { id: 'R', x: 0, y: -1.7, at: 'se' },
  ],
  segments: [{ from: 'T', to: 'S' }, { from: 'S', to: 'R' }, { from: 'T', to: 'R' }],
  angles: [{ at: 'S', from: 'T', to: 'R', right: true }, { at: 'T', from: 'S', to: 'R' }, { at: 'R', from: 'S', to: 'T' }],
}

// تمرين 2 (2): CAB قائم في A ، BC = 7 ، B = 58°
const fCAB: Figure = {
  points: [
    { id: 'C', x: -5.94, y: 0, at: 'w' },
    { id: 'A', x: 0, y: 0, at: 'ne' },
    { id: 'B', x: 0, y: -3.71, at: 'se' },
  ],
  segments: [{ from: 'C', to: 'A' }, { from: 'A', to: 'B' }, { from: 'C', to: 'B', label: '7 cm' }],
  angles: [{ at: 'A', from: 'C', to: 'B', right: true }, { at: 'B', from: 'A', to: 'C', label: '58°' }, { at: 'C', from: 'A', to: 'B' }],
}

// تمرين 2 (3): LPJ ، LP = 12 ، JLP = 30° ، O منتصف [LP] و OJ = OL = OP
const fLJP: Figure = {
  points: [
    { id: 'L', x: 0, y: 0, at: 'w' },
    { id: 'J', x: 10.39, y: 0, at: 'ne' },
    { id: 'P', x: 10.39, y: -6, at: 'se' },
    { id: 'O', x: 5.2, y: -3, at: 's' },
  ],
  segments: [
    { from: 'L', to: 'J' },
    { from: 'J', to: 'P' },
    { from: 'L', to: 'O', mark: 2 },
    { from: 'O', to: 'P', mark: 2 },
    { from: 'O', to: 'J', mark: 2 },
  ],
  angles: [{ at: 'L', from: 'J', to: 'O', label: '30°' }, { at: 'J', from: 'L', to: 'P' }, { at: 'P', from: 'J', to: 'O' }],
}

// تمرين 3 (3): [AB] قطر طوله 4.2 و AM = 3
const fAMB: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 4.2, y: 0, at: 'e' },
    { id: 'O', x: 2.1, y: 0, hide: true },
    { id: 'M', x: 2.14, y: 2.1, at: 'n' },
  ],
  segments: [{ from: 'A', to: 'B', label: '4.2 cm' }, { from: 'A', to: 'M', label: '3 cm' }, { from: 'M', to: 'B' }],
  circles: [{ center: 'O', r: 2.1 }],
  angles: [{ at: 'A', from: 'B', to: 'M' }, { at: 'M', from: 'A', to: 'B' }],
}

// تمرين 3 (4) و (5): الشكل (1) ، ABC وارتفاعه AH
const fAH: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 7, y: 0, at: 'se' },
    { id: 'A', x: 1.8, y: 2.6, at: 'n' },
    { id: 'H', x: 1.8, y: 0, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B', label: 'c' },
    { from: 'A', to: 'C', label: 'b' },
    { from: 'B', to: 'C', label: 'a' },
    { from: 'A', to: 'H' },
  ],
  angles: [{ at: 'H', from: 'C', to: 'A', right: true }, { at: 'C', from: 'B', to: 'A' }],
}

// تمرين 4: دائرة نصف قطرها 3 و AM = 5
const fCircle4: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3, y: 0, at: 'w' },
    { id: 'B', x: 3, y: 0, at: 'e' },
    { id: 'M', x: 1.17, y: 2.76, at: 'n' },
  ],
  segments: [{ from: 'A', to: 'B', label: '6 cm' }, { from: 'A', to: 'M', label: '5 cm' }, { from: 'M', to: 'B' }],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'M', from: 'A', to: 'B', right: true }],
}

// تمرين 5: CDL ، LD = 4 ، DC = 3.2 ، LC = 2.4
const fCDL: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 's' },
    { id: 'L', x: -2.18, y: 1.01, at: 'w' },
    { id: 'D', x: 1.35, y: 2.9, at: 'ne' },
  ],
  segments: [{ from: 'L', to: 'D', label: '4' }, { from: 'D', to: 'C', label: '3.2' }, { from: 'L', to: 'C', label: '2.4' }],
  angles: [{ at: 'L', from: 'C', to: 'D' }],
}
const fCDLright: Figure = { ...fCDL, angles: [{ at: 'C', from: 'L', to: 'D', right: true }, { at: 'L', from: 'C', to: 'D' }] }

// تمرين 6: IJK قائم في I
const fIJK: Figure = {
  points: [
    { id: 'I', x: 0, y: 0, at: 'sw' },
    { id: 'K', x: 12, y: 0, at: 'se' },
    { id: 'J', x: 0, y: 9, at: 'nw' },
    { id: 'Q', x: 6, y: 4.5, hide: true },
  ],
  segments: [{ from: 'I', to: 'K', label: '12 cm' }, { from: 'I', to: 'J', label: '9 cm' }, { from: 'J', to: 'K' }],
  angles: [{ at: 'I', from: 'K', to: 'J', right: true }],
}
const fIJKc: Figure = { ...fIJK, points: fIJK.points.map((p) => (p.id === 'Q' ? { ...p, hide: false, label: '' } : p)), circles: [{ center: 'Q', through: 'I' }] }

// تمرين 7: ABD قائم في B و CED قائم في E
const fABD: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'D', x: 6, y: 0, at: 'e' },
    { id: 'B', x: 2.67, y: 2.98, at: 'n' },
    { id: 'C', x: 3.76, y: 2, at: 'ne' },
    { id: 'E', x: 3.76, y: 0, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '4 cm' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'A', to: 'D', label: '6 cm' },
    { from: 'C', to: 'E', label: '2 cm' },
  ],
  angles: [{ at: 'B', from: 'A', to: 'C', right: true }, { at: 'E', from: 'C', to: 'D', right: true }, { at: 'D', from: 'C', to: 'A' }],
  fills: [{ pts: ['A', 'B', 'D'] }, { pts: ['C', 'E', 'D'] }],
}

// تمرين 8: TOC قائم في T (لا شكل في الكتاب، للشرح فقط)
const fTOC: Figure = {
  points: [
    { id: 'T', x: 0, y: 0, at: 'sw' },
    { id: 'O', x: 0.5, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 1.2, at: 'nw' },
  ],
  segments: [{ from: 'T', to: 'O' }, { from: 'T', to: 'C', label: '1.2 cm' }, { from: 'O', to: 'C', label: '1.3 cm' }],
  angles: [{ at: 'T', from: 'O', to: 'C', right: true }, { at: 'O', from: 'T', to: 'C' }],
}

// تمرين 9: FGH قائم في G ، FG = 3 ، FH = 6
const fFGH: Figure = {
  points: [
    { id: 'G', x: 0, y: 0, at: 'sw' },
    { id: 'F', x: 0, y: 3, at: 'nw' },
    { id: 'H', x: 5.2, y: 0, at: 'se' },
    { id: 'Q', x: 2.6, y: 1.5, hide: true },
  ],
  segments: [{ from: 'F', to: 'H', label: '6 cm' }, { from: 'F', to: 'G', label: '3 cm' }, { from: 'G', to: 'H' }],
  circles: [{ center: 'Q', r: 3, dashed: true }, { center: 'F', r: 3, dashed: true }],
  angles: [{ at: 'G', from: 'H', to: 'F', right: true }],
}

// تمرين 10: [AB] و [CD] متقاطعتان في O
const fAOB: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'C', x: -2.24, y: 0, at: 'w' },
    { id: 'A', x: -1.79, y: 0.89, at: 'n' },
    { id: 'D', x: 3, y: 0, at: 'e' },
    { id: 'B', x: 3, y: -1.5, at: 'se' },
  ],
  segments: [
    { from: 'C', to: 'A', label: '1 cm' },
    { from: 'A', to: 'O', label: '2 cm' },
    { from: 'O', to: 'B' },
    { from: 'C', to: 'O' },
    { from: 'O', to: 'D', label: '3 cm' },
    { from: 'D', to: 'B' },
  ],
  angles: [
    { at: 'A', from: 'C', to: 'O', right: true },
    { at: 'D', from: 'O', to: 'B', right: true },
    { at: 'O', from: 'A', to: 'C' },
    { at: 'O', from: 'D', to: 'B' },
  ],
}

// تمرين 11: زاوية xOy في مثلث قائم
const angleFig = (ax: number, by: number, adj?: string, opp?: string, hyp?: string): Figure => ({
  points: [
    { id: 'O', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: ax, y: 0, at: 's' },
    { id: 'B', x: ax, y: by, at: 'ne' },
    { id: 'X', x: ax + 1.5, y: 0, label: 'x', at: 'e' },
    { id: 'Y', x: ax * 1.3, y: by * 1.3, label: 'y', at: 'n' },
  ],
  segments: [
    { from: 'O', to: 'X' },
    { from: 'O', to: 'Y' },
    { from: 'A', to: 'B', label: opp },
    { from: 'O', to: 'A', label: adj },
    { from: 'O', to: 'B', label: hyp },
  ],
  angles: [{ at: 'A', from: 'O', to: 'B', right: true }, { at: 'O', from: 'X', to: 'Y' }],
})

// تمرين 12: ABC قائم في A ، B = 30° ، AB = 4
const fABC12: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 2.31, at: 'nw' },
  ],
  segments: [{ from: 'A', to: 'B', label: '4 cm' }, { from: 'A', to: 'C', dashed: true }, { from: 'B', to: 'C', dashed: true }],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }, { at: 'B', from: 'A', to: 'C', label: '30°' }],
}

// تمرين 13: الشجرة المكسورة
const fTree: Figure = {
  points: [
    { id: 'P', x: 0, y: 0, at: 'sw' },
    { id: 'S', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 2.31, at: 'nw' },
  ],
  segments: [{ from: 'P', to: 'S', label: '4 m' }, { from: 'P', to: 'C' }, { from: 'C', to: 'S' }],
  angles: [{ at: 'P', from: 'S', to: 'C', right: true }, { at: 'S', from: 'P', to: 'C', label: '30°' }],
}

// تمرين 14: واجهة المبنى
const fBuilding: Figure = {
  points: [
    { id: 'P', x: 0, y: 0, at: 's' },
    { id: 'B', x: 5, y: 0, at: 's' },
    { id: 'O', x: 0, y: 1.7, at: 'w' },
    { id: 'I', x: 5, y: 1.7, at: 'e' },
    { id: 'H', x: 5, y: 23, at: 'ne' },
  ],
  segments: [
    { from: 'P', to: 'B', label: '5 m' },
    { from: 'P', to: 'O', label: '1.7 m' },
    { from: 'O', to: 'I', dashed: true },
    { from: 'B', to: 'I' },
    { from: 'I', to: 'H' },
    { from: 'O', to: 'H', dashed: true },
  ],
  angles: [{ at: 'I', from: 'O', to: 'H', right: true }, { at: 'O', from: 'I', to: 'H', label: '76.8°' }, { at: 'P', from: 'B', to: 'O', right: true }],
}

// تمرين 15: ABC قائم في A
const fABC15: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'nw' },
    { id: 'C', x: 4, y: 0, at: 'ne' },
    { id: 'B', x: 0, y: -2, at: 'sw' },
  ],
  segments: [{ from: 'A', to: 'C' }, { from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
  angles: [{ at: 'A', from: 'C', to: 'B', right: true }, { at: 'B', from: 'A', to: 'C' }, { at: 'C', from: 'A', to: 'B', label: '90° − B' }],
}

// تمرين 16: ABC قائم في A (للشرح)
const fABC16: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 0, y: 3, at: 'nw' },
    { id: 'C', x: 5, y: 0, at: 'se' },
  ],
  segments: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' }],
  angles: [{ at: 'A', from: 'C', to: 'B', right: true }, { at: 'B', from: 'A', to: 'C' }, { at: 'C', from: 'A', to: 'B' }],
}

// تمرين 17: دائرة قطرها BC = 12 و BA = 6
const fCircle17: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'B', x: -6, y: 0, at: 'w' },
    { id: 'C', x: 6, y: 0, at: 'e' },
    { id: 'A', x: -3, y: 5.2, at: 'n' },
  ],
  segments: [{ from: 'B', to: 'C', label: '12 cm' }, { from: 'B', to: 'A', label: '6 cm' }, { from: 'A', to: 'C' }],
  circles: [{ center: 'O', r: 6 }],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }, { at: 'B', from: 'C', to: 'A' }],
}

export const geo_1_ex: LessonContent = {
  id: 'geo-1-ex',
  title: 'تمرينات ومسائل الوحدة الأولى',
  pages: '16 – 19',
  unitKey: 'geometry-1',
  rules: {
    page: '4 – 15',
    lines: [
      'في مثلث قائم: تجيب زاوية حادة = المجاورة ÷ الوتر، جيبها = المقابلة ÷ الوتر، ظلها = المقابلة ÷ المجاورة (ص 8)',
      'النسب المثلثية لزاوية حادة أعداد موجبة تماماً بلا وحدات، و $0 < sin B < 1$ و $0 < cos B < 1$ (ص 8)',
      '$cos²θ + sin²θ = 1$ و $sin θ/cos θ = tan θ$ (ص 11)',
      '$sin 30° = cos 60° = 1/2$ ، $sin 45° = cos 45° = √2/2$ ، $sin 60° = cos 30° = √3/2$ ، $tan 30° = √3/3$ ، $tan 45° = 1$ ، $tan 60° = √3$ (ص 14)',
      'إذا كان قياس إحدى زوايا مثلث قائم $30°$ فإن طول الضلع المقابل لها يساوي نصف طول الوتر (ص 14)',
    ],
  },
  sections: [
    {
      title: 'إجابة صحيحة واحدة من ثلاث',
      page: '16',
      hint: 'تمرين 1',
      items: [
        {
          kind: 'mcq',
          page: 16,
          q: 'في مثلث $SIN$ قائم في $I$ ، جيب الزاوية $S$ يساوي:',
          options: ['$NI/SI$', '$SI/NS$', '$NI/NS$'],
          answer: 2,
          why: 'الجيب = المقابلة ÷ الوتر، والوتر $NS$ يقابل الزاوية القائمة $I$',
          explain: {
            kind: 'figure',
            figure: fSIN,
            steps: [
              { text: 'الوتر يقابل الزاوية القائمة $I$ : $NS$', hl: ['NS', '∠I'] },
              { text: 'الضلع المقابلة للزاوية $S$ : $NI$', hl: ['NI', '∠S'] },
              { text: 'الجيب = المقابلة ÷ الوتر', hl: ['NI', 'NS'] },
            ],
            result: '$sin S = NI/NS$',
          },
        },
        {
          kind: 'mcq',
          page: 16,
          q: 'في مثلث $TAN$ قائم في $A$ ، ظل الزاوية $T$ يساوي:',
          options: ['$AN/AT$', '$TA/TN$', '$AN/TN$'],
          answer: 0,
          why: 'الظل = المقابلة ÷ المجاورة.',
          explain: {
            kind: 'figure',
            figure: fTAN,
            steps: [
              { text: 'الضلع المقابلة للزاوية $T$ : $AN$', hl: ['AN', '∠T'] },
              { text: 'الضلع المجاورة للزاوية $T$ (غير الوتر): $AT$', hl: ['AT'] },
              { text: 'الظل = المقابلة ÷ المجاورة، و $TN$ هو الوتر فلا يدخل في الظل', hl: ['TN'] },
            ],
            result: '$tan T = AN/AT$',
          },
        },
        {
          kind: 'mcq',
          page: 16,
          q: 'مع المعطيات المدونة في الشكل المرسوم جانباً، طول الضلع $DE$ هو:',
          figure: fDEF,
          options: ['$2.5$ cm', '$5√3$ cm', '$5/√3$ cm'],
          answer: 2,
          why: 'الظل = المقابلة ÷ المجاورة: $DE = EF × tan 30° = 5 × 1/√3$',
          explain: {
            kind: 'figure',
            figure: fDEF,
            steps: [
              { text: 'المثلث $DEF$ قائم في $E$ ، و $DE$ مقابلة للزاوية $F$', hl: ['DE', '∠F'] },
              { text: '$EF = 5$ مجاورة للزاوية $F$ ، و $EF$ ليس الوتر فلا نأخذ النصف', hl: ['EF'] },
              { text: '$tan 30° = DE/EF$ ، أي $DE = 5 × tan 30°$', hl: ['DE', 'EF'] },
              { text: '$tan 30° = 1/√3$', hl: ['∠F'] },
            ],
            result: '$DE = 5/√3$ cm',
          },
        },
        {
          kind: 'mcq',
          page: 16,
          q: 'مع المعطيات المدونة في الشكل المرسوم جانباً، قياس الزاوية $M$ هو:',
          figure: fKLM,
          options: ['$45°$', '$40°$', '$60°$'],
          answer: 0,
          why: '$sin M = KL/LM = 2/(2√2) = √2/2$ ، فـ $M = 45°$',
          explain: {
            kind: 'figure',
            figure: fKLM,
            steps: [
              { text: 'المثلث $KLM$ قائم في $K$ ، والوتر $LM = 2√2$', hl: ['LM'] },
              { text: '$KL = 2$ مقابلة للزاوية $M$', hl: ['KL'] },
              { text: '$sin M = KL/LM = 2/(2√2) = 1/√2 = √2/2$', hl: ['KL', 'LM'] },
              { text: 'من جدول الزوايا الشهيرة: $sin 45° = √2/2$' },
            ],
            result: '$M = 45°$',
          },
        },
      ],
    },
    {
      title: 'إجابة صحيحة واحدة على الأقل',
      page: '16',
      hint: 'تمرين 2: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 16,
          q: 'في مثلث $RST$ قائم في $S$ ، الطول $RT$ يساوي $ST × cos T$',
          figure: fRST,
          answer: false,
          why: '$cos T = ST/RT$ ، فـ $RT = ST/cos T$ وليس $ST × cos T$',
          explain: {
            kind: 'figure',
            figure: fRST,
            steps: [
              { text: '$RT$ هو الوتر لأنه يقابل الزاوية القائمة $S$', hl: ['RT', '∠S'] },
              { text: '$ST$ مجاورة للزاوية $T$ : $cos T = ST/RT$', hl: ['ST', '∠T'] },
              { text: '$ST = RT × cos T$ ، ومنه $RT = ST/cos T$' },
            ],
            result: '$ST × cos T$ أقصر من $ST$ ، والوتر أطول الأضلاع.',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: 'في مثلث $RST$ قائم في $S$ ، الطول $RT$ يساوي $ST/cos T$',
          figure: fRST,
          answer: true,
          why: '$cos T = ST/RT$ ، فـ $RT = ST/cos T$',
          explain: {
            kind: 'figure',
            figure: fRST,
            steps: [
              { text: '$ST$ مجاورة للزاوية $T$ و $RT$ الوتر', hl: ['ST', 'RT', '∠T'] },
              { text: '$cos T = ST/RT$' },
            ],
            result: '$RT = ST/cos T$',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: 'في مثلث $RST$ قائم في $S$ ، الطول $RT$ يساوي $ST/sin R$',
          figure: fRST,
          answer: true,
          why: '$ST$ مقابلة للزاوية $R$ : $sin R = ST/RT$',
          explain: {
            kind: 'figure',
            figure: fRST,
            steps: [
              { text: '$ST$ مقابلة للزاوية $R$ و $RT$ الوتر', hl: ['ST', 'RT', '∠R'] },
              { text: '$sin R = ST/RT$' },
            ],
            result: '$RT = ST/sin R$',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: 'مع المعطيات المدونة في الشكل المرسوم جانباً، الطول $AC$ يساوي $7 × cos 32°$',
          figure: fCAB,
          answer: true,
          why: '$C = 90° − 58° = 32°$ و $AC$ مجاورة للزاوية $C$',
          explain: {
            kind: 'figure',
            figure: fCAB,
            steps: [
              { text: 'المثلث قائم في $A$ ، فـ $C = 90° − 58° = 32°$', hl: ['∠C', '∠B'] },
              { text: '$AC$ مجاورة للزاوية $C$ والوتر $BC = 7$', hl: ['AC', 'BC'] },
              { text: '$cos 32° = AC/7$' },
            ],
            result: '$AC = 7 × cos 32°$',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: 'مع المعطيات المدونة في الشكل المرسوم جانباً، الطول $AC$ يساوي $7/sin 58°$',
          figure: fCAB,
          answer: false,
          why: '$sin 58° = AC/7$ ، فنضرب في $7$ ولا نقسم: $AC = 7 × sin 58°$',
          explain: {
            kind: 'figure',
            figure: fCAB,
            steps: [
              { text: '$AC$ مقابلة للزاوية $B$ ، والوتر $BC = 7$', hl: ['AC', 'BC', '∠B'] },
              { text: '$sin 58° = AC/7$' },
              { text: '$AC = 7 × sin 58°$ ، أما $7/sin 58°$ فأطول من الوتر' },
            ],
            result: 'العبارة غلط.',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: 'مع المعطيات المدونة في الشكل المرسوم جانباً، الطول $AC$ يساوي $7 × sin 58°$',
          figure: fCAB,
          answer: true,
          why: 'الجيب = المقابلة ÷ الوتر: $sin 58° = AC/7$',
          explain: {
            kind: 'figure',
            figure: fCAB,
            steps: [
              { text: '$AC$ مقابلة للزاوية $B$', hl: ['AC', '∠B'] },
              { text: 'الوتر $BC = 7$', hl: ['BC'] },
              { text: '$sin 58° = AC/7$' },
            ],
            result: '$AC = 7 × sin 58°$',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: '$LPJ$ مثلث فيه $LP = 12$ cm و $JLP = 30°$. $O$ نقطة من $[LP]$ تحقق $OL = OJ = OP$. إذن الزاوية $J$ قائمة ($J = 90°$).',
          figure: fLJP,
          answer: true,
          why: '$O$ منتصف $[LP]$ و $OJ = LP/2$ ، فالمثلث $LPJ$ قائم في $J$',
          explain: {
            kind: 'figure',
            figure: fLJP,
            steps: [
              { text: '$OL = OP$ ، فـ $O$ منتصف $[LP]$', hl: ['LO', 'OP'] },
              { text: '$OJ = OL = OP$ ، فـ $J$ على الدائرة التي قطرها $[LP]$', hl: ['OJ'] },
              { text: 'المثلث المرسوم في دائرة وأحد أضلاعه قطر فيها قائم', hl: ['∠J'] },
            ],
            result: '$J = 90°$',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: '$LPJ$ مثلث فيه $LP = 12$ cm و $JLP = 30°$. $O$ نقطة من $[LP]$ تحقق $OL = OJ = OP$. إذن $JP = 6$ cm.',
          figure: fLJP,
          answer: true,
          why: 'في المثلث القائم، الضلع المقابلة للزاوية $30°$ نصف الوتر: $JP = 12/2 = 6$',
          explain: {
            kind: 'figure',
            figure: fLJP,
            steps: [
              { text: 'المثلث $LPJ$ قائم في $J$ ، والوتر $LP = 12$', hl: ['∠J', 'LO', 'OP'] },
              { text: '$JP$ مقابلة للزاوية $L = 30°$', hl: ['JP', '∠L'] },
              { text: '$JP = LP × sin 30° = 12 × 1/2$' },
            ],
            result: '$JP = 6$ cm',
          },
        },
        {
          kind: 'tf',
          page: 16,
          q: '$LPJ$ مثلث فيه $LP = 12$ cm و $JLP = 30°$. $O$ نقطة من $[LP]$ تحقق $OL = OJ = OP$. إذن $P = 60°$.',
          figure: fLJP,
          answer: true,
          why: 'مجموع زوايا المثلث $180°$ : $P = 180° − 90° − 30° = 60°$',
          explain: {
            kind: 'figure',
            figure: fLJP,
            steps: [
              { text: '$J = 90°$ و $L = 30°$', hl: ['∠J', '∠L'] },
              { text: '$P = 180° − 90° − 30°$', hl: ['∠P'] },
            ],
            result: '$P = 60°$',
          },
        },
      ],
    },
    {
      title: 'موافق أم غير موافق',
      page: '17',
      hint: 'تمرين 3: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 17,
          q: 'جيب وتجيب زاوية حادة هما عددان محصوران بين الصفر والواحد.',
          answer: true,
          why: 'الوتر أطول الأضلاع، فـ $0 < sin B < 1$ و $0 < cos B < 1$',
          explain: {
            kind: 'figure',
            figure: fABC16,
            steps: [
              { text: 'الجيب والتجيب كل منهما ضلع قائمة ÷ الوتر', hl: ['AB', 'AC', 'BC'] },
              { text: 'الوتر $BC$ أطول الأضلاع، فكل نسبة أصغر من $1$', hl: ['BC'] },
              { text: 'وهما أطوال موجبة، فكل نسبة أكبر من $0$' },
            ],
            result: 'موافق: $0 < sin B < 1$ و $0 < cos B < 1$',
          },
        },
        {
          kind: 'tf',
          page: 17,
          q: 'ظل زاوية حادة هو عدد محصور بين الصفر والواحد.',
          answer: false,
          why: 'الظل = المقابلة ÷ المجاورة، وقد تكون المقابلة أطول: $tan 60° = √3 > 1$',
          explain: {
            kind: 'lines',
            lines: ['الظل = المقابلة ÷ المجاورة، وكلاهما ضلع قائمة', 'قد تكون المقابلة أطول من المجاورة', 'مثال: $tan 60° = √3 ≈ 1.73 > 1$', 'غير موافق'],
          },
        },
        {
          kind: 'tf',
          page: 17,
          q: 'في الشكل المرافق، $[AB]$ قطرٌ في الدائرة، $M$ نقطة منها، و $AB = 4.2$ cm و $AM = 3$ cm، إذن $cos A = 5/7$',
          figure: fAMB,
          answer: true,
          why: 'المثلث $AMB$ قائم في $M$ ، فـ $cos A = AM/AB = 3/4.2 = 5/7$',
          explain: {
            kind: 'figure',
            figure: fAMB,
            steps: [
              { text: '$[AB]$ قطر و $M$ على الدائرة، فالمثلث $AMB$ قائم في $M$', hl: ['∠M', 'AB'] },
              { text: '$AM$ مجاورة للزاوية $A$ والوتر $AB$', hl: ['AM', 'AB', '∠A'] },
              { text: '$cos A = 3/4.2 = 30/42$' },
            ],
            result: 'موافق: $cos A = 5/7$',
          },
        },
        {
          kind: 'tf',
          page: 17,
          q: 'في الشكل (1)، نضع $AB = c$ و $BC = a$ و $CA = b$. عندئذٍ $AH = b sin C$',
          figure: fAH,
          answer: true,
          why: 'في المثلث $AHC$ القائم في $H$ : $sin C = AH/AC = AH/b$',
          explain: {
            kind: 'figure',
            figure: fAH,
            steps: [
              { text: 'المثلث $AHC$ قائم في $H$ ، ووتره $AC = b$', hl: ['AC', '∠H'] },
              { text: '$AH$ مقابلة للزاوية $C$', hl: ['AH', '∠C'] },
              { text: '$sin C = AH/b$' },
            ],
            result: 'موافق: $AH = b sin C$',
          },
        },
        {
          kind: 'tf',
          page: 17,
          q: 'في الشكل (1)، مساحة المثلث $ABC$ هي $1/2 × a × b × sin C$',
          figure: fAH,
          answer: true,
          why: 'المساحة = نصف القاعدة × الارتفاع $= 1/2 × a × AH$ ، و $AH = b sin C$',
          explain: {
            kind: 'figure',
            figure: fAH,
            steps: [
              { text: 'القاعدة $BC = a$ والارتفاع $AH$', hl: ['BC', 'AH'] },
              { text: 'المساحة $= 1/2 × a × AH$' },
              { text: 'من العبارة السابقة $AH = b sin C$', hl: ['AC', '∠C'] },
            ],
            result: 'موافق: المساحة $= 1/2 × a × b × sin C$',
          },
        },
      ],
    },
    {
      title: 'تمارين',
      page: '17 – 18',
      hint: 'تمارين 4 – 8',
      items: [
        {
          kind: 'exercise',
          page: 17,
          q: 'دائرة مركزها $O$ ونصف قطرها $3$ cm، و $[AB]$ قطر في هذه الدائرة.',
          figure: fCircle4,
          parts: [
            {
              q: 'ضَعْ نقطة $M$ على الدائرة بحيث يكون $AM = 5$ cm.',
              steps: [
                {
                  q: 'نعيّن $M$ :',
                  choices: [
                    'تقاطع الدائرة مع الدائرة التي مركزها $A$ ونصف قطرها $5$ cm',
                    'تقاطع الدائرة مع الدائرة التي مركزها $O$ ونصف قطرها $5$ cm',
                    'على العمود على $[AB]$ في $A$ بحيث $AM = 5$ cm',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'النقاط التي تبعد $5$ cm عن $A$ تقع على دائرة مركزها $A$',
                  explain: {
                    kind: 'figure',
                    figure: fCircle4,
                    steps: [
                      { text: '$M$ على الدائرة الأصلية', hl: ['○O'] },
                      { text: 'و $AM = 5$ : $M$ على دائرة مركزها $A$ ونصف قطرها $5$', hl: ['AM'] },
                    ],
                    result: '$M$ نقطة تقاطع الدائرتين',
                  },
                },
              ],
            },
            {
              q: 'ما طبيعة المثلث $AMB$ ؟ اشرح.',
              steps: [
                {
                  q: 'المثلث $AMB$ :',
                  choices: ['قائم في $M$', 'قائم في $A$', 'متساوي الساقين'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المثلث المرسوم في دائرة وأحد أضلاعه قطر فيها قائم، والقائمة تقابل القطر.',
                  explain: {
                    kind: 'figure',
                    figure: fCircle4,
                    steps: [
                      { text: 'رؤوس المثلث $A$ و $M$ و $B$ على الدائرة', hl: ['○O'] },
                      { text: 'الضلع $[AB]$ قطر في الدائرة', hl: ['AB'] },
                      { text: 'فالزاوية المقابلة للقطر قائمة', hl: ['∠M'] },
                    ],
                    result: 'المثلث $AMB$ قائم في $M$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          q: '$CDL$ مثلث، أطوال أضلاعه كما في الشكل المرافق.',
          figure: fCDL,
          parts: [
            {
              q: 'أثبت أنّ هذا المثلث قائم الزاوية.',
              steps: [
                {
                  q: '$LD² = 4² = 16$ و $LC² + CD² =$',
                  choices: ['$2.4² + 3.2² = 5.76 + 10.24 = 16$', '$2.4 + 3.2 = 5.6$', '$2.4² + 3.2² = 4.8 + 6.4 = 11.2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'نقارن مربع أطول الأضلاع بمجموع مربعي الضلعين الآخرين.',
                  explain: { kind: 'lines', lines: ['أطول الأضلاع $LD = 4$ : $LD² = 16$', '$LC² = 2.4² = 5.76$', '$CD² = 3.2² = 10.24$', '$LC² + CD² = 16 = LD²$'] },
                },
                {
                  q: 'إذن المثلث $CDL$ :',
                  choices: ['قائم في $C$', 'قائم في $L$', 'قائم في $D$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'بعكس مبرهنة فيثاغورث، والقائمة تقابل الضلع الأطول $[LD]$',
                  explain: {
                    kind: 'figure',
                    figure: fCDLright,
                    steps: [
                      { text: '$LC² + CD² = LD²$', hl: ['LC', 'CD', 'LD'] },
                      { text: 'الزاوية القائمة تقابل $[LD]$ ، وهي الزاوية $C$', hl: ['∠C'] },
                    ],
                    result: '$CDL$ قائم في $C$',
                  },
                },
              ],
            },
            {
              q: 'احسب كلاً من النسب المثلثية $cos L$ و $sin L$ و $tan L$',
              steps: [
                {
                  q: '$cos L =$',
                  choices: ['$3/5$', '$4/5$', '$3/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'التجيب = المجاورة ÷ الوتر $= LC/LD = 2.4/4$',
                  explain: {
                    kind: 'figure',
                    figure: fCDLright,
                    steps: [
                      { text: 'المجاورة للزاوية $L$ : $LC = 2.4$', hl: ['LC', '∠L'] },
                      { text: 'الوتر $LD = 4$', hl: ['LD'] },
                      { text: '$cos L = 2.4/4 = 24/40$' },
                    ],
                    result: '$cos L = 3/5$',
                  },
                },
                {
                  q: '$sin L =$',
                  choices: ['$4/5$', '$3/5$', '$4/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'الجيب = المقابلة ÷ الوتر $= CD/LD = 3.2/4$',
                  explain: {
                    kind: 'figure',
                    figure: fCDLright,
                    steps: [
                      { text: 'المقابلة للزاوية $L$ : $CD = 3.2$', hl: ['CD', '∠L'] },
                      { text: 'الوتر $LD = 4$', hl: ['LD'] },
                      { text: '$sin L = 3.2/4 = 32/40$' },
                    ],
                    result: '$sin L = 4/5$',
                  },
                },
                {
                  q: '$tan L =$',
                  choices: ['$4/3$', '$3/4$', '$3/5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'الظل = المقابلة ÷ المجاورة $= CD/LC = 3.2/2.4$',
                  explain: {
                    kind: 'figure',
                    figure: fCDLright,
                    steps: [
                      { text: 'المقابلة $CD = 3.2$ والمجاورة $LC = 2.4$', hl: ['CD', 'LC'] },
                      { text: '$tan L = 3.2/2.4 = 32/24$' },
                    ],
                    result: '$tan L = 4/3$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          q: '$IJK$ مثلث قائم في $I$ ، فيه $IJ = 9$ cm و $IK = 12$ cm.',
          figure: fIJK,
          parts: [
            {
              q: 'احسب طول الوتر $[JK]$',
              steps: [
                {
                  q: 'بمبرهنة فيثاغورث:',
                  choices: ['$JK² = 9² + 12² = 225$', '$JK² = 12² − 9² = 63$', '$JK = 9 + 12 = 21$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مربع الوتر = مجموع مربعي ضلعي القائمة.',
                  explain: {
                    kind: 'figure',
                    figure: fIJK,
                    steps: [
                      { text: 'الوتر $JK$ يقابل القائمة $I$', hl: ['JK', '∠I'] },
                      { text: '$JK² = IJ² + IK² = 81 + 144$', hl: ['IJ', 'IK'] },
                    ],
                    result: '$JK² = 225$',
                  },
                },
                {
                  q: '$JK =$',
                  choices: ['$15$ cm', '$√63$ cm', '$21$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$JK² = 225$', '$JK = √225$', '$JK = 15$ cm'] },
                },
              ],
            },
            {
              q: 'عيّن مركز الدائرة المارة برؤوسه واحسب طول نصف قطرها.',
              steps: [
                {
                  q: 'مركز الدائرة المارة برؤوس المثلث القائم:',
                  choices: ['منتصف الوتر $[JK]$', 'الرأس $I$', 'منتصف $[IK]$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المثلث القائم مرسوم في الدائرة التي قطرها وتره.',
                  explain: {
                    kind: 'figure',
                    figure: fIJKc,
                    steps: [
                      { text: 'الزاوية $I$ قائمة، فالوتر $[JK]$ قطر في الدائرة المارة بالرؤوس', hl: ['JK', '∠I'] },
                      { text: 'مركزها منتصف $[JK]$', hl: ['○Q'] },
                    ],
                    result: 'المركز منتصف الوتر $[JK]$',
                  },
                },
                {
                  q: 'نصف قطرها:',
                  choices: ['$7.5$ cm', '$15$ cm', '$6$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'نصف القطر = نصف الوتر $= 15/2$',
                  explain: { kind: 'lines', lines: ['القطر $JK = 15$ cm', 'نصف القطر $= 15 ÷ 2$', '$7.5$ cm'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 17,
          q: 'تأمّل الشكل المرافق، ثم أجب.\n1. اكتب عبارة $sin D$ في كلٍّ من المثلثين القائمين $ABD$ و $CED$',
          figure: fABD,
          tasks: [
            {
              q: 'في $ABD$ : البسط، الضلع المقابلة للزاوية $D$',
              answer: 'AB',
              mark: 5,
              tag: 'method',
              why: 'في $ABD$ القائم في $B$ ، الضلع المقابلة للزاوية $D$ هي $[AB]$',
              explain: { kind: 'figure', figure: fABD, steps: [{ text: 'الزاوية $D$ في المثلث $ABD$', hl: ['∠D'] }, { text: 'الضلع التي لا تمر بـ $D$ : $AB$', hl: ['AB'] }], result: 'البسط $AB$' },
            },
            {
              q: 'المقام: وتر المثلث $ABD$',
              answer: 'AD',
              mark: 5,
              tag: 'method',
              why: 'الوتر يقابل الزاوية القائمة $B$',
              explain: { kind: 'figure', figure: fABD, steps: [{ text: 'القائمة في $B$', hl: ['∠B'] }, { text: 'الضلع المقابلة لها: $AD$', hl: ['AD'] }], result: '$sin D = AB/AD$' },
              result: '$sin D = AB/AD$',
            },
            {
              q: 'في $CED$ : البسط، الضلع المقابلة للزاوية $D$',
              answer: 'CE',
              mark: 5,
              tag: 'method',
              why: 'في $CED$ القائم في $E$ ، الضلع المقابلة للزاوية $D$ هي $[CE]$',
              explain: { kind: 'figure', figure: fABD, steps: [{ text: 'المثلث الصغير $CED$', hl: ['∠D', '∠E'] }, { text: 'الضلع التي لا تمر بـ $D$ : $CE$', hl: ['CE'] }], result: 'البسط $CE$' },
            },
            {
              q: 'المقام: وتر المثلث $CED$',
              answer: 'CD',
              mark: 5,
              tag: 'method',
              why: 'الوتر يقابل الزاوية القائمة $E$',
              explain: { kind: 'figure', figure: fABD, steps: [{ text: 'القائمة في $E$', hl: ['∠E'] }, { text: 'الضلع المقابلة لها: $CD$', hl: ['CD'] }], result: '$sin D = CE/CD$' },
              result: '$sin D = CE/CD$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          q: 'في الشكل المرافق: $ABD$ قائم في $B$ و $CED$ قائم في $E$ ، و $AB = 4$ cm و $CE = 2$ cm و $AD = 6$ cm.',
          figure: fABD,
          parts: [
            {
              q: 'استنتج الطول $CD$',
              steps: [
                {
                  q: 'نساوي عبارتي $sin D$ :',
                  choices: ['$4/6 = 2/CD$', '$4/6 = CD/2$', '$6/4 = 2/CD$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$sin D = AB/AD = CE/CD$',
                  explain: {
                    kind: 'figure',
                    figure: fABD,
                    steps: [
                      { text: '$sin D = AB/AD = 4/6$', hl: ['AB', 'AD'] },
                      { text: '$sin D = CE/CD = 2/CD$', hl: ['CE', 'CD'] },
                    ],
                    result: '$4/6 = 2/CD$',
                  },
                },
                {
                  q: '$CD =$',
                  choices: ['$3$ cm', '$4/3$ cm', '$12$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2/3 = 2/CD$', '$2 × CD = 2 × 3$', '$CD = 3$ cm'] },
                },
              ],
            },
            {
              q: 'احسب الأطوال $ED$ و $AE$ و $BC$',
              steps: [
                {
                  q: 'في $CED$ القائم في $E$ : $ED² = CD² − CE²$ ، إذن $ED =$',
                  choices: ['$√5$ cm', '$√13$ cm', '$1$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$ED² = 3² − 2² = 5$',
                  explain: {
                    kind: 'figure',
                    figure: fABD,
                    steps: [
                      { text: 'الوتر $CD = 3$ و $CE = 2$', hl: ['CD', 'CE'] },
                      { text: '$ED² = 9 − 4 = 5$' },
                    ],
                    result: '$ED = √5$ cm',
                  },
                },
                {
                  q: '$AE =$',
                  choices: ['$6 − √5$ cm', '$6 + √5$ cm', '$√31$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$E$ نقطة من $[AD]$ ، فـ $AE = AD − ED$',
                  explain: { kind: 'figure', figure: fABD, steps: [{ text: '$E$ على $[AD]$ ، فـ $AE + ED = AD = 6$', hl: ['AD'] }], result: '$AE = 6 − √5$ cm' },
                },
                {
                  q: 'في $ABD$ القائم في $B$ : $BD² = 6² − 4² = 20$ ، إذن $BC = BD − CD =$',
                  choices: ['$2√5 − 3$ cm', '$2√5 + 3$ cm', '$√20 − 2$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$BD = √20 = 2√5$ و $C$ نقطة من $[BD]$',
                  explain: {
                    kind: 'figure',
                    figure: fABD,
                    steps: [
                      { text: '$BD² = AD² − AB² = 36 − 16 = 20$', hl: ['AD', 'AB'] },
                      { text: '$BD = √20 = 2√5$' },
                      { text: '$C$ على $[BD]$ : $BC = BD − CD = 2√5 − 3$', hl: ['BC', 'CD'] },
                    ],
                    result: '$BC = 2√5 − 3$ cm',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 18,
          q: 'في المثلث $TOC$ القائم في $T$ : $TC = 1.2$ cm و $OC = 1.3$ cm.',
          parts: [
            {
              q: 'احسب الطول $TO$',
              steps: [
                {
                  q: 'بمبرهنة فيثاغورث، والوتر $OC$ :',
                  choices: ['$TO² = 1.3² − 1.2² = 0.25$', '$TO² = 1.3² + 1.2² = 3.13$', '$TO = 1.3 − 1.2 = 0.1$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الوتر $OC$ يقابل القائمة $T$ ، فضلع القائمة $TO² = OC² − TC²$',
                  explain: {
                    kind: 'figure',
                    figure: fTOC,
                    steps: [
                      { text: 'الوتر $OC$ يقابل القائمة $T$', hl: ['OC', '∠T'] },
                      { text: '$TO² = 1.69 − 1.44$', hl: ['TO'] },
                    ],
                    result: '$TO² = 0.25$',
                  },
                },
                {
                  q: '$TO =$',
                  choices: ['$0.5$ cm', '$0.05$ cm', '$0.25$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$TO² = 0.25$', '$TO = √0.25$', '$TO = 0.5$ cm'] },
                },
              ],
            },
            {
              q: 'احسب كلاً من النسب $cos O$ و $sin O$ و $tan O$. اكتب النواتج بكسور مختزلة.',
              steps: [
                {
                  q: '$cos O =$',
                  choices: ['$5/13$', '$12/13$', '$5/12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$cos O = TO/OC = 0.5/1.3 = 5/13$',
                  explain: { kind: 'figure', figure: fTOC, steps: [{ text: 'المجاورة $TO = 0.5$ والوتر $OC = 1.3$', hl: ['TO', 'OC', '∠O'] }, { text: '$0.5/1.3 = 5/13$' }], result: '$cos O = 5/13$' },
                },
                {
                  q: '$sin O =$',
                  choices: ['$12/13$', '$5/13$', '$13/12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$sin O = TC/OC = 1.2/1.3 = 12/13$',
                  explain: { kind: 'figure', figure: fTOC, steps: [{ text: 'المقابلة $TC = 1.2$ والوتر $OC = 1.3$', hl: ['TC', 'OC', '∠O'] }, { text: '$1.2/1.3 = 12/13$' }], result: '$sin O = 12/13$' },
                },
                {
                  q: '$tan O =$',
                  choices: ['$12/5$', '$5/12$', '$12/13$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$tan O = TC/TO = 1.2/0.5 = 12/5$',
                  explain: { kind: 'figure', figure: fTOC, steps: [{ text: 'المقابلة $TC = 1.2$ والمجاورة $TO = 0.5$', hl: ['TC', 'TO'] }, { text: '$1.2/0.5 = 12/5$' }], result: '$tan O = 12/5$' },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'لإحراز تقدّم',
      page: '18',
      hint: 'تمارين 9 – 12، منها إنشاء هندسي',
      items: [
        {
          kind: 'exercise',
          page: 18,
          q: 'ارسم مثلثاً $FGH$ قائم الزاوية في $G$ بحيث يكون $FH = 6$ cm و $FG = 3$ cm دون استعمال الكوس.',
          parts: [
            {
              q: 'خطوات الإنشاء بعد رسم $[FH]$ بطول $6$ cm',
              steps: [
                {
                  q: 'لتكون الزاوية في $G$ قائمة دون كوس، نرسم:',
                  choices: ['الدائرة التي قطرها $[FH]$ (مركزها منتصف $[FH]$ ونصف قطرها $3$ cm)', 'الدائرة التي مركزها $H$ ونصف قطرها $6$ cm', 'دائرة مركزها $G$ ونصف قطرها $3$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'كل مثلث رأسه على دائرة وضلعه المقابل قطر فيها قائم.',
                  explain: {
                    kind: 'figure',
                    figure: fFGH,
                    steps: [
                      { text: 'الوتر $[FH]$ قطر في الدائرة المارة برؤوس المثلث القائم', hl: ['FH'] },
                      { text: 'فالرأس $G$ على الدائرة التي قطرها $[FH]$', hl: ['○Q'] },
                    ],
                    result: '$G$ على الدائرة التي قطرها $[FH]$',
                  },
                },
                {
                  q: 'ثم نعيّن $G$ :',
                  choices: ['تقاطع هذه الدائرة مع الدائرة التي مركزها $F$ ونصف قطرها $3$ cm', 'منتصف $[FH]$', 'تقاطع هذه الدائرة مع الدائرة التي مركزها $H$ ونصف قطرها $3$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$FG = 3$ cm، فـ $G$ يبعد $3$ cm عن $F$',
                  explain: {
                    kind: 'figure',
                    figure: fFGH,
                    steps: [
                      { text: '$FG = 3$ : $G$ على الدائرة التي مركزها $F$ ونصف قطرها $3$', hl: ['○F', 'FG'] },
                      { text: 'و $G$ على الدائرة التي قطرها $[FH]$', hl: ['○Q'] },
                    ],
                    result: '$G$ نقطة تقاطع الدائرتين، و $FGH$ قائم في $G$',
                    hl: ['∠G'],
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 18,
          q: 'في الشكل المرافق، القطعتان $[AB]$ و $[CD]$ متقاطعتان في $O$.\n2. اكتب $tan AOC$ و $tan DOB$',
          figure: fAOB,
          tasks: [
            {
              q: '$tan AOC$ : البسط، الضلع المقابلة للزاوية $AOC$',
              answer: 'CA',
              mark: 5,
              tag: 'method',
              why: 'في $AOC$ القائم في $A$ ، الضلع المقابلة للزاوية $O$ هي $[CA]$',
              explain: { kind: 'figure', figure: fAOB, steps: [{ text: 'المثلث $AOC$ قائم في $A$', hl: ['∠A', '∠AOC'] }, { text: 'المقابلة للزاوية $O$ : $CA = 1$', hl: ['CA'] }], result: 'البسط $CA$' },
            },
            {
              q: 'المقام: الضلع المجاورة للزاوية $AOC$',
              answer: 'AO',
              mark: 5,
              tag: 'method',
              why: 'المجاورة ضلع القائمة الذي يمر بـ $O$',
              explain: { kind: 'figure', figure: fAOB, steps: [{ text: 'ضلع القائمة المار بـ $O$ : $OA = 2$', hl: ['AO'] }, { text: '$OC$ هو الوتر فلا يدخل في الظل', hl: ['CO'] }], result: '$tan AOC = AC/OA = 1/2$' },
              result: '$tan AOC = AC/OA = 1/2$',
            },
            {
              q: '$tan DOB$ : البسط، الضلع المقابلة للزاوية $DOB$',
              answer: 'DB',
              mark: 5,
              tag: 'method',
              why: 'في $DOB$ القائم في $D$ ، الضلع المقابلة للزاوية $O$ هي $[DB]$',
              explain: { kind: 'figure', figure: fAOB, steps: [{ text: 'المثلث $DOB$ قائم في $D$', hl: ['∠D', '∠DOB'] }, { text: 'المقابلة للزاوية $O$ : $DB$', hl: ['DB'] }], result: 'البسط $DB$' },
            },
            {
              q: 'المقام: الضلع المجاورة للزاوية $DOB$',
              answer: 'OD',
              mark: 5,
              tag: 'method',
              why: 'المجاورة ضلع القائمة الذي يمر بـ $O$',
              explain: { kind: 'figure', figure: fAOB, steps: [{ text: 'ضلع القائمة المار بـ $O$ : $OD = 3$', hl: ['OD'] }], result: '$tan DOB = DB/OD = DB/3$' },
              result: '$tan DOB = DB/OD = DB/3$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 18,
          q: 'في الشكل المرافق، القطعتان $[AB]$ و $[CD]$ متقاطعتان في $O$.',
          figure: fAOB,
          parts: [
            {
              q: 'اشرح لماذا $AOC = DOB$',
              steps: [
                {
                  q: 'الزاويتان $AOC$ و $DOB$ :',
                  choices: ['متقابلتان بالرأس', 'متتامتان', 'متكاملتان'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'الزاويتان المتقابلتان بالرأس متقايستان.',
                  explain: {
                    kind: 'figure',
                    figure: fAOB,
                    steps: [
                      { text: '$[AB]$ و $[CD]$ متقاطعتان في $O$', hl: ['AO', 'OB', 'CO', 'OD'] },
                      { text: 'الزاويتان رأسهما $O$ وضلعاهما على استقامة', hl: ['∠AOC', '∠DOB'] },
                    ],
                    result: 'متقابلتان بالرأس، إذن $AOC = DOB$',
                  },
                },
              ],
            },
            {
              q: 'باعتماد $tan AOC$ و $tan DOB$ ، اشرح لماذا $DB/3 = 1/2$ ، ثم احسب إذن الطول $DB$',
              steps: [
                {
                  q: 'لأن $AOC = DOB$ :',
                  choices: ['$tan DOB = tan AOC$ ، أي $DB/3 = 1/2$', '$tan DOB = tan AOC$ ، أي $DB/3 = 2/1$', '$DB/3 = 1/√5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'زاويتان متقايستان لهما الظل نفسه.',
                  explain: { kind: 'lines', lines: ['$tan AOC = AC/OA = 1/2$', '$tan DOB = DB/OD = DB/3$', '$AOC = DOB$ ، إذن $DB/3 = 1/2$'] },
                },
                {
                  q: '$DB =$',
                  choices: ['$1.5$ cm', '$6$ cm', '$2/3$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$DB/3 = 1/2$', '$DB = 3 × 1/2$', '$DB = 1.5$ cm'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 18,
          q: 'إنشاء هندسي: لرسم الزاوية $xOy$ المحققة للشرط $cos xOy = 2/3$ بالفرجار والكوس المدرج، نرسم مثلثاً قائماً فيه:',
          options: ['المجاورة للزاوية $2$ cm والوتر $3$ cm', 'المقابلة للزاوية $2$ cm والوتر $3$ cm', 'المجاورة للزاوية $2$ cm والمقابلة $3$ cm'],
          answer: 0,
          why: 'التجيب = المجاورة ÷ الوتر.',
          explain: {
            kind: 'figure',
            figure: angleFig(2, 2.24, '2 cm', undefined, '3 cm'),
            steps: [
              { text: 'على $Ox$ نأخذ $OA = 2$ cm', hl: ['OA'] },
              { text: 'نرسم بالكوس العمود على $Ox$ في $A$', hl: ['∠A'] },
              { text: 'بالفرجار: دائرة مركزها $O$ ونصف قطرها $3$ cm تقطع العمود في $B$', hl: ['OB'] },
              { text: 'نصف المستقيم $[OB)$ هو $Oy$', hl: ['∠O'] },
            ],
            result: '$cos xOy = OA/OB = 2/3$',
          },
        },
        {
          kind: 'mcq',
          page: 18,
          q: 'إنشاء هندسي: لرسم الزاوية $xOy$ المحققة للشرط $sin xOy = 5/6$ ، نرسم مثلثاً قائماً فيه:',
          options: ['المجاورة للزاوية $5$ cm والوتر $6$ cm', 'المقابلة للزاوية $5$ cm والوتر $6$ cm', 'المقابلة للزاوية $5$ cm والمجاورة $6$ cm'],
          answer: 1,
          why: 'الجيب = المقابلة ÷ الوتر.',
          explain: {
            kind: 'figure',
            figure: angleFig(3.32, 5, undefined, '5 cm', '6 cm'),
            steps: [
              { text: 'نرسم زاوية قائمة رأسها $A$ ، ونأخذ على أحد ضلعيها $AB = 5$ cm', hl: ['AB', '∠A'] },
              { text: 'بالفرجار: دائرة مركزها $B$ ونصف قطرها $6$ cm تقطع الضلع الآخر في $O$', hl: ['OB'] },
              { text: '$AB$ مقابلة للزاوية $O$ و $OB$ الوتر', hl: ['∠O'] },
            ],
            result: '$sin xOy = AB/OB = 5/6$',
          },
        },
        {
          kind: 'mcq',
          page: 18,
          q: 'إنشاء هندسي: لرسم الزاوية $xOy$ المحققة للشرط $tan xOy = 2/5$ ، نرسم مثلثاً قائماً فيه:',
          options: ['المقابلة للزاوية $5$ cm والمجاورة $2$ cm', 'المقابلة للزاوية $2$ cm والوتر $5$ cm', 'المقابلة للزاوية $2$ cm والمجاورة $5$ cm'],
          answer: 2,
          why: 'الظل = المقابلة ÷ المجاورة، ولا نحتاج إلى الفرجار.',
          explain: {
            kind: 'figure',
            figure: angleFig(5, 2, '5 cm', '2 cm'),
            steps: [
              { text: 'على $Ox$ نأخذ $OA = 5$ cm', hl: ['OA'] },
              { text: 'نرسم العمود في $A$ ونأخذ عليه $AB = 2$ cm', hl: ['AB', '∠A'] },
              { text: 'نصف المستقيم $[OB)$ هو $Oy$', hl: ['∠O'] },
            ],
            result: '$tan xOy = AB/OA = 2/5$',
          },
        },
        {
          kind: 'mcq',
          page: 18,
          q: 'إنشاء هندسي: باستعمال كوس مدرّج ومنقلة ارسم مثلثاً $ABC$ قائم الزاوية في $A$ بحيث يكون $ABC = 30°$ و $AB = 4$ cm. بعد رسم $[AB]$ نعيّن $C$ :',
          options: [
            'تقاطع العمود على $[AB]$ في $A$ مع نصف مستقيم يصنع زاوية $30°$ مع $[BA]$ في $B$',
            'على العمود على $[AB]$ في $A$ بحيث $AC = 2$ cm',
            'تقاطع العمود على $[AB]$ في $B$ مع نصف مستقيم يصنع زاوية $30°$ مع $[AB]$ في $A$',
          ],
          answer: 0,
          why: 'القائمة في $A$ (بالكوس) والزاوية $30°$ في $B$ (بالمنقلة).',
          explain: {
            kind: 'figure',
            figure: fABC12,
            steps: [
              { text: 'نرسم $[AB]$ بطول $4$ cm', hl: ['AB'] },
              { text: 'بالكوس: العمود على $[AB]$ في $A$', hl: ['AC', '∠A'] },
              { text: 'بالمنقلة: زاوية $30°$ رأسها $B$', hl: ['BC', '∠B'] },
              { text: '$AC = 2$ cm خطأ: الضلع المقابلة لـ $30°$ نصف الوتر $BC$ لا نصف $AB$' },
            ],
            result: '$C$ نقطة تقاطع الضلعين',
          },
        },
      ],
    },
    {
      title: 'لإحراز تقدّم (تتمة)',
      page: '19',
      hint: 'تمارين 13 – 17',
      items: [
        {
          kind: 'exercise',
          page: 19,
          q: 'حساب ارتفاع شجرة: الشكل المرافق تصوير لشجرة انكسرت بفعل عاصفة. تأمّل المعطيات المدونة على الشكل، ثم احسب ارتفاع الشجرة عن الأرض قبل العاصفة.',
          figure: fTree,
          parts: [
            {
              q: 'احسب ارتفاع الشجرة قبل العاصفة.',
              steps: [
                {
                  q: 'ارتفاع الشجرة قبل العاصفة يساوي:',
                  choices: ['$PC + CS$', '$PC$', '$PS + PC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الجذع القائم $PC$ والجزء المكسور $CS$ كانا معاً الشجرة.',
                  explain: {
                    kind: 'figure',
                    figure: fTree,
                    steps: [
                      { text: 'الجزء الباقي واقفاً: $PC$', hl: ['PC'] },
                      { text: 'الجزء المكسور الملقى: $CS$', hl: ['CS'] },
                    ],
                    result: 'الارتفاع $= PC + CS$',
                  },
                },
                {
                  q: 'في المثلث $PCS$ القائم في $P$ : $PC = PS × tan 30°$ ، إذن:',
                  choices: ['$PC = 4/√3$ m', '$PC = 2$ m', '$PC = 4√3$ m'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$PC$ مقابلة للزاوية $S$ و $PS$ مجاورة لها، و $tan 30° = 1/√3$',
                  explain: {
                    kind: 'figure',
                    figure: fTree,
                    steps: [
                      { text: '$tan 30° = PC/PS$', hl: ['PC', 'PS', '∠S'] },
                      { text: '$PC = 4 × 1/√3$' },
                      { text: '$PC = 2$ خطأ: $PS$ ليس الوتر' },
                    ],
                    result: '$PC = 4/√3 ≈ 2.31$ m',
                  },
                },
                {
                  q: '$cos 30° = PS/CS$ ، إذن:',
                  choices: ['$CS = 8/√3$ m', '$CS = 2√3$ m', '$CS = 8$ m'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$CS = 4/cos 30° = 4 ÷ √3/2 = 8/√3$',
                  explain: {
                    kind: 'figure',
                    figure: fTree,
                    steps: [
                      { text: '$PS$ مجاورة للزاوية $S$ و $CS$ الوتر', hl: ['PS', 'CS', '∠S'] },
                      { text: '$CS = PS/cos 30° = 4 ÷ √3/2$' },
                      { text: '$= 4 × 2/√3$' },
                    ],
                    result: '$CS = 8/√3 ≈ 4.62$ m',
                  },
                },
                {
                  q: 'ارتفاع الشجرة قبل العاصفة:',
                  choices: ['$12/√3 = 4√3 ≈ 6.93$ m', '$4 + 4/√3 ≈ 6.31$ m', '$8/√3 ≈ 4.62$ m'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$PC + CS = 4/√3 + 8/√3$', '$= 12/√3 = 12√3/3$', '$= 4√3 ≈ 6.93$ m'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 19,
          q: 'قياس ارتفاع واجهة مبنى: لقياس الارتفاع $HB$ لواجهة مبنىً، قام مهندسٌ بالآتي:\n• اتخذ نقطة $P$ في مستوي قاعدة المبنى على مسافة $5$ m عن النقطة $B$ ($BP = 5$ m).\n• وضع جهاز رصده في النقطة $O$ على ارتفاع $1.7$ m عن قاعدة المبنى ($OP = 1.7$ m)، فوجد منها $IOH = 76.8°$.\nاحسب قيمة تقريبية لارتفاع هذا المبنى. (علماً أن $tan 76.8° ≈ 4.26$)',
          figure: fBuilding,
          parts: [
            {
              q: 'احسب قيمة تقريبية لارتفاع المبنى.',
              steps: [
                {
                  q: 'ارتفاع المبنى:',
                  choices: ['$HB = BI + IH = 1.7 + IH$', '$HB = IH$', '$HB = IH − 1.7$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الجهاز على ارتفاع $1.7$ m، فـ $BI = OP = 1.7$',
                  explain: {
                    kind: 'figure',
                    figure: fBuilding,
                    steps: [
                      { text: '$BI = OP = 1.7$ m', hl: ['BI', 'PO'] },
                      { text: '$IH$ فوق مستوى الجهاز', hl: ['IH'] },
                    ],
                    result: '$HB = 1.7 + IH$',
                  },
                },
                {
                  q: 'في $OIH$ القائم في $I$ : $OI = PB = 5$ و $tan 76.8° = IH/OI$ ، إذن:',
                  choices: ['$IH ≈ 5 × 4.26 = 21.3$ m', '$IH ≈ 5/4.26 ≈ 1.17$ m', '$IH ≈ 4.26$ m'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$IH$ مقابلة للزاوية $O$ و $OI$ مجاورة لها.',
                  explain: {
                    kind: 'figure',
                    figure: fBuilding,
                    steps: [
                      { text: '$OI = PB = 5$ m', hl: ['OI', 'PB'] },
                      { text: '$tan 76.8° = IH/5$', hl: ['IH', '∠O'] },
                      { text: '$IH = 5 × tan 76.8° ≈ 5 × 4.26$' },
                    ],
                    result: '$IH ≈ 21.3$ m',
                  },
                },
                {
                  q: 'ارتفاع المبنى تقريباً:',
                  choices: ['$HB ≈ 23$ m', '$HB ≈ 21.3$ m', '$HB ≈ 19.6$ m'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$HB = 1.7 + IH$', '$≈ 1.7 + 21.3$', '$HB ≈ 23$ m'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 19,
          q: 'متممة زاوية: $ABC$ مثلث قائم في $A$.\n1. اكتب عبارتي $cos B$ و $sin C$',
          figure: fABC15,
          tasks: [
            {
              q: '$cos B$ : البسط، الضلع المجاورة للزاوية $B$',
              answer: 'AB',
              mark: 5,
              tag: 'method',
              why: 'المجاورة ضلع القائمة الذي يمر بـ $B$',
              explain: { kind: 'figure', figure: fABC15, steps: [{ text: 'ضلعا الزاوية $B$ : $BA$ و $BC$', hl: ['∠B'] }, { text: '$BC$ الوتر، فالمجاورة $AB$', hl: ['AB'] }], result: 'البسط $AB$' },
            },
            {
              q: 'المقام: الوتر',
              answer: 'BC',
              mark: 5,
              tag: 'method',
              why: 'الوتر يقابل الزاوية القائمة $A$',
              explain: { kind: 'figure', figure: fABC15, steps: [{ text: 'القائمة في $A$ ، والضلع المقابلة لها $BC$', hl: ['∠A', 'BC'] }], result: '$cos B = AB/BC$' },
              result: '$cos B = AB/BC$',
            },
            {
              q: '$sin C$ : البسط، الضلع المقابلة للزاوية $C$',
              answer: 'AB',
              mark: 5,
              tag: 'method',
              why: 'المقابلة للزاوية $C$ هي الضلع التي لا تمر بـ $C$',
              explain: { kind: 'figure', figure: fABC15, steps: [{ text: 'الزاوية $C$', hl: ['∠C'] }, { text: 'الضلع التي لا تمر بـ $C$ : $AB$', hl: ['AB'] }], result: 'البسط $AB$' },
            },
            {
              q: 'المقام: الوتر',
              answer: 'BC',
              mark: 5,
              tag: 'method',
              why: 'الوتر يقابل الزاوية القائمة $A$',
              explain: { kind: 'figure', figure: fABC15, steps: [{ text: 'الوتر $BC$', hl: ['BC'] }], result: '$sin C = AB/BC$' },
              result: '$sin C = AB/BC$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 19,
          q: 'متممة زاوية: $ABC$ مثلث قائم في $A$ ، فيه $cos B = AB/BC$ و $sin C = AB/BC$',
          figure: fABC15,
          parts: [
            {
              q: 'اشرح، إذن، لماذا $cos B = sin(90° − B)$',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $A$ ، قياس الزاوية $C$ :',
                  choices: ['$90° − B$', '$180° − B$', '$B$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الزاويتان الحادتان في المثلث القائم متتامتان: $B + C = 90°$',
                  explain: { kind: 'figure', figure: fABC15, steps: [{ text: '$A + B + C = 180°$ و $A = 90°$', hl: ['∠A'] }, { text: '$B + C = 90°$', hl: ['∠B', '∠C'] }], result: '$C = 90° − B$' },
                },
                {
                  q: 'إذن:',
                  choices: ['$cos B = sin C = sin(90° − B)$', '$cos B = cos C = cos(90° − B)$', '$cos B = tan C = tan(90° − B)$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'العبارتان $cos B$ و $sin C$ كلتاهما $AB/BC$',
                  explain: { kind: 'lines', lines: ['$cos B = AB/BC$', '$sin C = AB/BC$', '$cos B = sin C$ و $C = 90° − B$', '$cos B = sin(90° − B)$'] },
                },
              ],
            },
            {
              q: 'أثبت بشرحٍ مماثل أنّ $sin B = cos(90° − B)$',
              steps: [
                {
                  q: '$sin B = AC/BC$ ، وهي أيضاً:',
                  choices: ['$cos C = cos(90° − B)$', '$sin C = sin(90° − B)$', '$tan C = tan(90° − B)$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$AC$ مقابلة للزاوية $B$ ومجاورة للزاوية $C$',
                  explain: {
                    kind: 'figure',
                    figure: fABC15,
                    steps: [
                      { text: '$AC$ مقابلة للزاوية $B$ : $sin B = AC/BC$', hl: ['AC', '∠B'] },
                      { text: '$AC$ مجاورة للزاوية $C$ : $cos C = AC/BC$', hl: ['AC', '∠C'] },
                      { text: '$C = 90° − B$' },
                    ],
                    result: '$sin B = cos(90° − B)$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 19,
          q: 'في كلٍّ من الحالات الآتية، $ABC$ مثلثٌ قائمٌ في $A$. احسب:',
          parts: [
            {
              q: 'الطول $AB$ في حالة $BC = 7$ cm و $sin C = 0.4$',
              steps: [
                {
                  q: '$AB$ مقابلة للزاوية $C$ ، فنكتب:',
                  choices: ['$sin C = AB/BC$', '$sin C = BC/AB$', '$sin C = AB/AC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الجيب = المقابلة ÷ الوتر.',
                  explain: { kind: 'figure', figure: fABC16, steps: [{ text: 'المقابلة للزاوية $C$ : $AB$', hl: ['AB', '∠C'] }, { text: 'الوتر $BC$', hl: ['BC'] }], result: '$sin C = AB/BC$' },
                },
                {
                  q: '$AB =$',
                  choices: ['$2.8$ cm', '$17.5$ cm', '$4.2$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$AB = BC × sin C$', '$= 7 × 0.4$', '$AB = 2.8$ cm'] },
                },
              ],
            },
            {
              q: 'الطول $AC$ في حالة $AB = 8$ cm و $tan B = 0.5$',
              steps: [
                {
                  q: '$AC$ مقابلة للزاوية $B$ و $AB$ مجاورة لها، فنكتب:',
                  choices: ['$tan B = AC/AB$', '$tan B = AB/AC$', '$tan B = AC/BC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الظل = المقابلة ÷ المجاورة.',
                  explain: { kind: 'figure', figure: fABC16, steps: [{ text: 'المقابلة للزاوية $B$ : $AC$', hl: ['AC', '∠B'] }, { text: 'المجاورة لها: $AB$', hl: ['AB'] }], result: '$tan B = AC/AB$' },
                },
                {
                  q: '$AC =$',
                  choices: ['$4$ cm', '$16$ cm', '$7.5$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$AC = AB × tan B$', '$= 8 × 0.5$', '$AC = 4$ cm'] },
                },
              ],
            },
            {
              q: 'الطول $BC$ في حالة $AB = 3.2$ cm و $cos B = 0.4$',
              steps: [
                {
                  q: '$AB$ مجاورة للزاوية $B$ و $BC$ الوتر، فنكتب:',
                  choices: ['$cos B = AB/BC$', '$cos B = BC/AB$', '$cos B = AC/BC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'التجيب = المجاورة ÷ الوتر.',
                  explain: { kind: 'figure', figure: fABC16, steps: [{ text: 'المجاورة للزاوية $B$ : $AB$', hl: ['AB', '∠B'] }, { text: 'الوتر $BC$', hl: ['BC'] }], result: '$cos B = AB/BC$' },
                },
                {
                  q: '$BC =$',
                  choices: ['$8$ cm', '$1.28$ cm', '$0.8$ cm'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'نقسم على التجيب: $BC = AB/cos B$',
                  explain: { kind: 'lines', lines: ['$BC = AB/cos B$', '$= 3.2/0.4$', '$BC = 8$ cm'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 19,
          q: 'دائرة أحد أقطارها $[BC]$ طوله $12$ cm.',
          figure: fCircle17,
          parts: [
            {
              q: 'ارسم هذه الدائرة وضَع عليها نقطة $A$ تحقق $BA = 6$ cm',
              steps: [
                {
                  q: 'نعيّن $A$ :',
                  choices: ['تقاطع الدائرة مع الدائرة التي مركزها $B$ ونصف قطرها $6$ cm', 'منتصف $[BC]$', 'تقاطع الدائرة مع العمود على $[BC]$ في $B$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$A$ على الدائرة ويبعد $6$ cm عن $B$',
                  explain: { kind: 'figure', figure: fCircle17, steps: [{ text: '$A$ على الدائرة', hl: ['○O'] }, { text: '$BA = 6$ : $A$ على دائرة مركزها $B$ ونصف قطرها $6$', hl: ['BA'] }], result: '$A$ نقطة تقاطع الدائرتين' },
                },
              ],
            },
            {
              q: 'ما طبيعة المثلث $ABC$ ؟ برّر إجابتك.',
              steps: [
                {
                  q: 'المثلث $ABC$ :',
                  choices: ['قائم في $A$', 'متساوي الأضلاع', 'قائم في $B$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المثلث المرسوم في دائرة وأحد أضلاعه قطر فيها قائم، والقائمة تقابل القطر $[BC]$',
                  explain: {
                    kind: 'figure',
                    figure: fCircle17,
                    steps: [
                      { text: '$A$ و $B$ و $C$ على الدائرة', hl: ['○O'] },
                      { text: '$[BC]$ قطر', hl: ['BC'] },
                    ],
                    result: '$ABC$ قائم في $A$',
                    hl: ['∠A'],
                  },
                },
              ],
            },
            {
              q: 'احسب قياس الزاوية $ABC$',
              steps: [
                {
                  q: '$AB$ مجاورة للزاوية $B$ و $BC$ الوتر:',
                  choices: ['$cos ABC = 6/12 = 1/2$', '$sin ABC = 6/12 = 1/2$', '$tan ABC = 6/12 = 1/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'التجيب = المجاورة ÷ الوتر.',
                  explain: { kind: 'figure', figure: fCircle17, steps: [{ text: 'المجاورة $BA = 6$', hl: ['BA', '∠B'] }, { text: 'الوتر $BC = 12$', hl: ['BC'] }], result: '$cos ABC = 1/2$' },
                },
                {
                  q: '$ABC =$',
                  choices: ['$60°$', '$30°$', '$45°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$cos 60° = 1/2$',
                  explain: { kind: 'lines', lines: ['$cos ABC = 1/2$', 'من جدول الزوايا الشهيرة: $cos 60° = 1/2$', '$ABC = 60°$'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
