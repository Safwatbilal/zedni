import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الأولى، الدرس 4: نسب زوايا شهيرة (ص 13 – 15).

// الشكل (1) ص 13: مثلث قائم في A متساوي الساقين، زاويتاه 45°
const fig45: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 3, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: 'x', mark: 1 },
    { from: 'A', to: 'C', label: 'x', mark: 1 },
    { from: 'B', to: 'C' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'B', from: 'A', to: 'C', label: '45°' },
    { at: 'C', from: 'A', to: 'B', label: '45°' },
  ],
}

// ص 13 – 14: مثلث قائم في A ، B = 30° ، O منتصف الوتر ومركز الدائرة المارة برؤوسه
const fig3060: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 5.2, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
    { id: 'O', x: 2.6, y: 1.5, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B', label: 'x√3' },
    { from: 'A', to: 'C', label: 'x' },
    { from: 'B', to: 'C' },
    { from: 'O', to: 'A' },
  ],
  circles: [{ center: 'O', through: 'A' }],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'B', from: 'A', to: 'C', label: '30°' },
    { at: 'C', from: 'A', to: 'B', label: '60°' },
  ],
}

// مثال ص 14: ABC قائم في B ، BAC = 60° ، BC = 8 cm
const figEx1: Figure = {
  points: [
    { id: 'A', x: 0, y: 4.62, at: 'nw' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 8, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C', label: '8 cm' },
    { from: 'A', to: 'C' },
  ],
  angles: [
    { at: 'B', from: 'C', to: 'A', right: true },
    { at: 'A', from: 'B', to: 'C', label: '60°' },
  ],
}

// مثال ص 15: EFG قائم في E ، EFG = 60°
const figEx2: Figure = {
  points: [
    { id: 'E', x: 1, y: 1.73, at: 'n' },
    { id: 'F', x: 0, y: 0, at: 'w' },
    { id: 'G', x: 4, y: 0, at: 'e' },
  ],
  segments: [
    { from: 'E', to: 'F' },
    { from: 'F', to: 'G' },
    { from: 'E', to: 'G' },
  ],
  angles: [
    { at: 'E', from: 'F', to: 'G', right: true },
    { at: 'F', from: 'G', to: 'E', label: '60°' },
  ],
}

// مثال ص 15: KLM قائم في M ، MKL = 30° ، KM = 7√3 m
const figEx3: Figure = {
  points: [
    { id: 'K', x: 0, y: 0, at: 'w' },
    { id: 'L', x: 12.12, y: 7, at: 'ne' },
    { id: 'M', x: 12.12, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'K', to: 'M', label: '7√3 m' },
    { from: 'M', to: 'L' },
    { from: 'K', to: 'L' },
  ],
  angles: [
    { at: 'M', from: 'K', to: 'L', right: true },
    { at: 'K', from: 'M', to: 'L', label: '30°' },
  ],
}

// تحقّق من فهمك ص 15: مربع ABCD طول ضلعه 1
const figSquare: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 1, y: 0, at: 'se' },
    { id: 'C', x: 1, y: 1, at: 'ne' },
    { id: 'D', x: 0, y: 1, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '1' },
    { from: 'B', to: 'C', label: '1' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'C' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'B', to: 'C' },
  ],
}

// تدرّب ① ص 15: ABC متساوي الأضلاع طول ضلعه 1 ، AH و BI ارتفاعان يتقاطعان في O
const figEqui: Figure = {
  points: [
    { id: 'A', x: 0.5, y: 0.87, at: 'n' },
    { id: 'B', x: 1, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'H', x: 0.5, y: 0, at: 's' },
    { id: 'I', x: 0.25, y: 0.43, at: 'nw' },
    { id: 'O', x: 0.5, y: 0.29, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'A', to: 'H' },
    { from: 'B', to: 'I' },
  ],
  angles: [
    { at: 'H', from: 'B', to: 'A', right: true },
    { at: 'I', from: 'A', to: 'B', right: true },
    { at: 'B', from: 'H', to: 'A' },
    { at: 'B', from: 'H', to: 'O' },
  ],
}

// تدرّب ② ص 15: EFG قائم في E ، EF = 2 cm ، G = 30°
const figEFG: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'F', x: 0, y: 2, at: 'nw' },
    { id: 'G', x: 3.46, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'E', to: 'F', label: '2 cm' },
    { from: 'E', to: 'G' },
    { from: 'F', to: 'G' },
  ],
  angles: [
    { at: 'E', from: 'G', to: 'F', right: true },
    { at: 'G', from: 'E', to: 'F', label: '30°' },
  ],
}

// دورة 2025: ABC قائم في A ، BC = 10 ، ACB = 60°
const fig2025: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 8.66, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 5, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', label: '10' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'C', from: 'A', to: 'B', label: '60°' },
  ],
}

// دورة 2021 (المسألة الثانية): المثلث KBA قائم في B ، AK = 10 ، AKB = 60°
const fig2021: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'K', x: 0, y: 5, at: 'nw' },
    { id: 'A', x: 8.66, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'B', to: 'K' },
    { from: 'B', to: 'A' },
    { from: 'A', to: 'K', label: '10' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'K', right: true },
    { at: 'K', from: 'B', to: 'A', label: '60°' },
    { at: 'A', from: 'K', to: 'B' },
  ],
}

// دورة 2022 (المسألة الثانية): AB قطر طوله 12 ، ABC قائم في C ، BAC = 30°
const fig2022: Figure = {
  points: [
    { id: 'A', x: -6, y: 0, at: 'w' },
    { id: 'B', x: 6, y: 0, at: 'e' },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'C', x: 3, y: 5.2, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '12' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
  ],
  circles: [{ center: 'O', r: 6 }],
  angles: [
    { at: 'C', from: 'A', to: 'B', right: true },
    { at: 'A', from: 'B', to: 'C', label: '30°' },
  ],
}

// دورة 2026 (السؤال العاشر): مخروط وأسطوانة بقاعدة مشتركة مركزها H ، HN = 6 ، HMN = 30° (مقطع بالمحور)
const fig2026: Figure = {
  points: [
    { id: 'H', x: 0, y: 0, at: 's' },
    { id: 'N', x: 6, y: 0, at: 'se' },
    { id: 'P', x: -6, y: 0, hide: true },
    { id: 'M', x: 0, y: 10.39, at: 'n' },
    { id: 'B', x: 6, y: 10.39, at: 'ne' },
    { id: 'Q', x: -6, y: 10.39, hide: true },
  ],
  segments: [
    { from: 'P', to: 'H' },
    { from: 'H', to: 'N', label: '6' },
    { from: 'Q', to: 'M' },
    { from: 'M', to: 'B' },
    { from: 'Q', to: 'P' },
    { from: 'B', to: 'N' },
    { from: 'M', to: 'H', dashed: true },
    { from: 'M', to: 'N' },
    { from: 'M', to: 'P' },
  ],
  angles: [
    { at: 'H', from: 'N', to: 'M', right: true },
    { at: 'M', from: 'H', to: 'N', label: '30°' },
    { at: 'M', from: 'N', to: 'B' },
  ],
}

export const geo_1_4: LessonContent = {
  id: 'geo-1-4',
  title: 'نسب زوايا شهيرة',
  pages: '13 – 15',
  unitKey: 'geometry-1',
  rules: {
    page: '13 – 14',
    lines: [
      '$sin 45° = cos 45° = √2/2$ و $tan 45° = 1$',
      '$sin 30° = 1/2$ ، $cos 30° = √3/2$ ، $tan 30° = √3/3$',
      '$sin 60° = √3/2$ ، $cos 60° = 1/2$ ، $tan 60° = √3$',
      'المثلث القائم الذي قياسا زاويتيه الحادتين $30°$ و $60°$ نسميه المثلث الثلاثيني الستيني',
      'إذا كان قياس إحدى زوايا مثلث قائم $30°$ فإنّ طول الضلع المقابل لهذه الزاوية يساوي نصف طول الوتر',
      'نعرف الضلع المقابل والمطلوب الوتر ← الجيب؛ نعرف الوتر والمطلوب المجاور ← التجيب؛ نعرف ضلع قائمة والمطلوب الأخرى ← الظل',
    ],
  },
  sections: [
    {
      title: 'نشاط: استنتاج النسب المثلثية للزوايا 30 و 45 و 60',
      page: '13',
      hint: 'مثلث قائم متساوي الساقين للزاوية 45، ونصف مثلث متساوي الأضلاع للزاويتين 30 و 60',
      items: [
        {
          kind: 'mcq',
          page: 13,
          q: 'في الشكل (1): $ABC$ قائم في $A$ و $AB = AC = x$ ، باستعمال مبرهنة فيثاغورث يكون $BC$ :',
          figure: fig45,
          options: ['$2x$', '$x√2$', '$2x²$'],
          answer: 1,
          why: 'مبرهنة فيثاغورث: $BC² = AB² + AC²$',
          explain: {
            kind: 'figure',
            figure: fig45,
            steps: [
              { text: 'المثلث قائم في $A$ فالوتر $BC$', hl: ['BC', '∠A'] },
              { text: '$BC² = AB² + AC² = x² + x² = 2x²$', hl: ['AB', 'AC'] },
              { text: '$BC = √(2x²) = x√2$', hl: ['BC'] },
            ],
            result: '$BC = x√2$',
          },
        },
        {
          kind: 'pick',
          page: 13,
          q: 'لحساب $sin 45°$ نكتب $sin 45° = sin B$ في الشكل (1). اكبس على الضلعين:',
          figure: fig45,
          tasks: [
            {
              q: 'البسط: الضلع المقابل للزاوية $B$',
              answer: 'AC',
              mark: 5,
              why: 'الضلع المقابل للزاوية $B$ هو الضلع الذي لا يمر برأسها.',
              explain: { kind: 'figure', figure: fig45, steps: [{ text: 'الزاوية $B$ ضلعاها $BA$ و $BC$', hl: ['∠B'] }, { text: 'الضلع المقابل لها هو $AC$', hl: ['AC'] }] },
              result: '$sin B = AC/…$',
            },
            {
              q: 'المقام: الوتر',
              answer: 'BC',
              mark: 5,
              why: 'الوتر هو الضلع المقابل للزاوية القائمة.',
              explain: { kind: 'figure', figure: fig45, steps: [{ text: 'الزاوية القائمة عند $A$', hl: ['∠A'] }, { text: 'الضلع المقابل لها هو الوتر $BC$', hl: ['BC'] }] },
              result: '$sin 45° = sin B = AC/BC$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 13,
          q: '$sin 45° = sin B = AC/BC = x/(x√2)$ يساوي:',
          options: ['$√2/2$', '$√2$', '$1/2$'],
          answer: 0,
          why: '$1/√2 = √2/2$ بضرب البسط والمقام بـ $√2$',
          explain: { kind: 'lines', lines: ['$sin 45° = x/(x√2)$', '$= 1/√2$', '$= √2/(√2 × √2)$', '$= √2/2$'] },
        },
        {
          kind: 'mcq',
          page: 13,
          q: 'بأسلوب مماثل في الشكل (1): $tan 45°$ يساوي',
          options: ['$√2/2$', '$1$', '$√3$'],
          answer: 1,
          why: 'الظل = المقابل ÷ المجاور، والضلعان القائمان متساويان.',
          explain: {
            kind: 'figure',
            figure: fig45,
            steps: [
              { text: '$tan B = AC/AB$', hl: ['AC', 'AB', '∠B'] },
              { text: '$= x/x$', hl: ['AC', 'AB'] },
            ],
            result: '$tan 45° = 1$',
          },
        },
        {
          kind: 'mcq',
          page: 13,
          exam: { year: 2026, q: 'السؤال الأول' },
          q: '$ABC$ مثلّث قائم الزاوية في $A$ ومتساوي الساقين ($AB = AC$) فإنّ $sin C$ تساوي',
          options: ['$√2/2$', '$√3/2$', '$1/2$', '$1/√3$'],
          answer: 0,
          why: 'المثلث القائم المتساوي الساقين زاويتاه الحادتان $45°$ ، و $sin 45° = √2/2$',
          explain: {
            kind: 'figure',
            figure: fig45,
            steps: [
              { text: 'المثلث قائم ومتساوي الساقين فزاويتاه الحادتان متساويتان', hl: ['AB', 'AC'] },
              { text: '$C = 90° ÷ 2 = 45°$', hl: ['∠C'] },
              { text: '$sin C = sin 45° = √2/2$', hl: ['AB', 'BC'] },
            ],
            result: '$sin C = √2/2$',
          },
        },
        {
          kind: 'pick',
          page: 13,
          q: '$ABC$ قائم في $A$ و $B = 30°$ ، و $O$ مركز الدائرة المارة برؤوسه. لحساب $sin 30° = sin B$ اكبس على الضلعين:',
          figure: fig3060,
          tasks: [
            {
              q: 'البسط: الضلع المقابل للزاوية $B$',
              answer: 'AC',
              mark: 5,
              why: 'الضلع المقابل للزاوية $B$ لا يمر برأسها.',
              explain: { kind: 'figure', figure: fig3060, steps: [{ text: 'الزاوية $B$ قياسها $30°$', hl: ['∠B'] }, { text: 'الضلع المقابل لها $AC$', hl: ['AC'] }] },
              result: '$sin B = AC/…$',
            },
            {
              q: 'المقام: الوتر',
              answer: 'BC',
              mark: 5,
              why: 'الوتر يقابل الزاوية القائمة.',
              explain: { kind: 'figure', figure: fig3060, steps: [{ text: 'القائمة عند $A$ ، والوتر يقابلها', hl: ['∠A', 'BC'] }] },
              result: '$sin 30° = sin B = AC/BC$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 13,
          q: 'المثلث $OAC$ متساوي الأضلاع فيكون $AC = CO = 1/2 BC$. نضع $AC = x$ فيكون $BC = 2x$ ، وباستعمال مبرهنة فيثاغورث يكون $AB$ :',
          figure: fig3060,
          options: ['$x√3$', '$x√5$', '$3x$'],
          answer: 0,
          why: 'مبرهنة فيثاغورث: $AB² = BC² − AC²$',
          explain: {
            kind: 'figure',
            figure: fig3060,
            steps: [
              { text: '$OA = OC$ (نصفا قطر) و $C = 60°$ فالمثلث $OAC$ متساوي الأضلاع', hl: ['OA', '∠C'] },
              { text: '$AC = CO = 1/2 BC$ ، فإذا كان $AC = x$ فإنّ $BC = 2x$', hl: ['AC', 'BC'] },
              { text: '$AB² = (2x)² − x² = 4x² − x² = 3x²$', hl: ['AB'] },
            ],
            result: '$AB = x√3$',
          },
        },
        {
          kind: 'mcq',
          page: 13,
          q: 'من الشكل السابق ($AC = x$ ، $BC = 2x$ ، $AB = x√3$): $cos 30° = cos B$ يساوي',
          figure: fig3060,
          options: ['$1/2$', '$√3/2$', '$√3/3$'],
          answer: 1,
          why: 'التجيب = المجاور ÷ الوتر.',
          explain: {
            kind: 'figure',
            figure: fig3060,
            steps: [
              { text: 'المجاور للزاوية $B$ هو $AB$ ، والوتر $BC$', hl: ['∠B', 'AB', 'BC'] },
              { text: '$cos B = AB/BC = (x√3)/(2x)$', hl: ['AB', 'BC'] },
            ],
            result: '$cos 30° = √3/2$',
          },
        },
        {
          kind: 'mcq',
          page: 13,
          q: 'من الشكل السابق: $tan 30° = tan B = AC/AB = x/(x√3)$ يساوي',
          options: ['$√3$', '$√3/3$', '$√3/2$'],
          answer: 1,
          why: '$1/√3 = √3/3$ بضرب البسط والمقام بـ $√3$',
          explain: { kind: 'lines', lines: ['$tan 30° = x/(x√3)$', '$= 1/√3$', '$= √3/(√3 × √3)$', '$= √3/3$'] },
        },
      ],
    },
    {
      title: 'تعلّم',
      page: '14',
      hint: 'احفظ الجدول، والضلع المقابل للزاوية 30 نصف الوتر',
      items: [
        {
          kind: 'complete',
          page: 14,
          q: 'أكمل سطر الجيب من جدول النسب المثلثية لزوايا شهيرة:',
          lines: [
            ['$sin 30° = $', { blank: 0 }],
            ['$sin 45° = $', { blank: 1 }],
            ['$sin 60° = $', { blank: 2 }],
          ],
          tiles: ['$1/2$', '$√2/2$', '$√3/2$', '$√3$', '$1$'],
          blanks: [
            { answer: '$1/2$', mark: 5, why: 'الضلع المقابل للزاوية $30°$ نصف الوتر.', explain: { kind: 'lines', lines: ['$sin 30° = AC/BC$', '$= x/(2x)$', '$= 1/2$'] } },
            { answer: '$√2/2$', mark: 5, why: '$sin 45° = x/(x√2) = 1/√2$', explain: { kind: 'lines', lines: ['$sin 45° = x/(x√2)$', '$= 1/√2$', '$= √2/2$'] } },
            { answer: '$√3/2$', mark: 5, why: '$sin 60° = AB/BC$ في المثلث الثلاثيني الستيني.', explain: { kind: 'figure', figure: fig3060, steps: [{ text: '$sin 60° = sin C = AB/BC$', hl: ['∠C', 'AB', 'BC'] }, { text: '$= (x√3)/(2x)$' }], result: '$sin 60° = √3/2$' } },
          ],
        },
        {
          kind: 'complete',
          page: 14,
          q: 'أكمل سطر التجيب من جدول النسب المثلثية لزوايا شهيرة:',
          lines: [
            ['$cos 30° = $', { blank: 0 }],
            ['$cos 45° = $', { blank: 1 }],
            ['$cos 60° = $', { blank: 2 }],
          ],
          tiles: ['$√3/2$', '$√2/2$', '$1/2$', '$√3/3$', '$2$'],
          blanks: [
            { answer: '$√3/2$', mark: 5, why: '$cos 30° = AB/BC = (x√3)/(2x)$', explain: { kind: 'figure', figure: fig3060, steps: [{ text: '$cos 30° = cos B = AB/BC$', hl: ['∠B', 'AB', 'BC'] }, { text: '$= (x√3)/(2x)$' }], result: '$cos 30° = √3/2$' } },
            { answer: '$√2/2$', mark: 5, why: '$sin 45° = cos 45°$ لأن الضلعين القائمين متساويان.', explain: { kind: 'lines', lines: ['$cos 45° = AB/BC = x/(x√2)$', '$= 1/√2 = √2/2$'] } },
            { answer: '$1/2$', mark: 5, why: '$cos 60° = AC/BC$ والضلع $AC$ نصف الوتر.', explain: { kind: 'figure', figure: fig3060, steps: [{ text: '$cos 60° = cos C = AC/BC$', hl: ['∠C', 'AC', 'BC'] }, { text: '$= x/(2x)$' }], result: '$cos 60° = 1/2$' } },
          ],
        },
        {
          kind: 'complete',
          page: 14,
          q: 'أكمل سطر الظل من جدول النسب المثلثية لزوايا شهيرة:',
          lines: [
            ['$tan 30° = $', { blank: 0 }],
            ['$tan 45° = $', { blank: 1 }],
            ['$tan 60° = $', { blank: 2 }],
          ],
          tiles: ['$√3/3$', '$1$', '$√3$', '$√2/2$', '$1/2$'],
          blanks: [
            { answer: '$√3/3$', mark: 5, why: '$tan 30° = 1/√3 = √3/3$', explain: { kind: 'lines', lines: ['$tan 30° = AC/AB = x/(x√3)$', '$= 1/√3 = √3/3$'] } },
            { answer: '$1$', mark: 5, why: 'الضلعان القائمان متساويان في المثلث القائم المتساوي الساقين.', explain: { kind: 'lines', lines: ['$tan 45° = AC/AB = x/x$', '$= 1$'] } },
            { answer: '$√3$', mark: 5, why: '$tan 60° = AB/AC = (x√3)/x$', explain: { kind: 'figure', figure: fig3060, steps: [{ text: '$tan 60° = tan C = AB/AC$', hl: ['∠C', 'AB', 'AC'] }, { text: '$= (x√3)/x$' }], result: '$tan 60° = √3$' } },
          ],
        },
        {
          kind: 'tf',
          page: 14,
          q: 'إذا كان قياس إحدى زوايا مثلث قائم $30°$ فإنّ طول الضلع المقابل لهذه الزاوية يساوي نصف طول الوتر.',
          answer: true,
          why: 'هذه قاعدة الكتاب: «إذا كان قياس إحدى زوايا مثلث قائم $30°$ فإنّ طول الضلع المقابل لهذه الزاوية يساوي نصف طول الوتر». في الشكل: $AC = x$ يقابل $B = 30°$ والوتر $BC = 2x$',
          explain: { kind: 'figure', figure: fig3060, steps: [{ text: '$B = 30°$ والضلع المقابل لها $AC = x$', hl: ['∠B', 'AC'] }, { text: 'الوتر $BC = 2x$', hl: ['BC'] }], result: '$AC = 1/2 BC$' },
        },
        {
          kind: 'tf',
          page: 14,
          q: 'في المثلث الثلاثيني الستيني: الضلع المقابل للزاوية $60°$ يساوي نصف طول الوتر.',
          answer: false,
          why: 'نصف الوتر هو الضلع المقابل للزاوية $30°$ ، أما المقابل للزاوية $60°$ فطوله $x√3$',
          explain: { kind: 'figure', figure: fig3060, steps: [{ text: 'المقابل للزاوية $60°$ هو $AB = x√3$', hl: ['∠C', 'AB'] }, { text: 'المقابل للزاوية $30°$ هو $AC = x$', hl: ['∠B', 'AC'] }], result: 'نصف الوتر يقابل الزاوية $30°$' },
        },
        {
          kind: 'mcq',
          page: 14,
          exam: { year: 2025, q: 'السؤال الأول' },
          q: '$ABC$ مثلث قائم في $A$ فيه $BC = 10$ ، $ACB = 60°$ ، فإن طول الضلع $AC$',
          figure: fig2025,
          options: ['$5$', '$5√3$', '$6$', '$8$'],
          answer: 0,
          why: '$B = 30°$ والضلع المقابل لها $AC$ يساوي نصف الوتر.',
          explain: {
            kind: 'figure',
            figure: fig2025,
            steps: [
              { text: '$B = 180° − (90° + 60°) = 30°$', hl: ['∠C', '∠A'] },
              { text: 'الضلع المقابل للزاوية $B$ هو $AC$', hl: ['AC'] },
              { text: '$AC = 1/2 BC = 1/2 × 10$', hl: ['BC'] },
            ],
            result: '$AC = 5$',
          },
        },
        {
          kind: 'mcq',
          page: 14,
          exam: { year: 2021, q: 'المسألة الثانية' },
          q: 'في المثلث القائم $KBA$ (القائم في $B$): $AK = 10$ و $AKB = 60°$ ، احسب الطول $BK$',
          figure: fig2021,
          options: ['$5$', '$5√3$', '$20$'],
          answer: 0,
          why: 'الضلع المقابل للزاوية $30°$ يساوي نصف الوتر.',
          explain: {
            kind: 'figure',
            figure: fig2021,
            steps: [
              { text: '$A = 180° − (90° + 60°) = 30°$', hl: ['∠A'] },
              { text: 'الضلع المقابل للزاوية $A$ هو $BK$ ، والوتر $AK$', hl: ['BK', 'AK'] },
              { text: '$BK = 1/2 AK = 1/2 × 10$' },
            ],
            result: '$BK = 5$',
          },
        },
        {
          kind: 'mcq',
          page: 14,
          exam: { year: 2023, q: 'السؤال الأول' },
          q: 'ناتج $sin 45° + cos 45°$ يساوي',
          options: ['$2$', '$√2$', '$1$', '$√2/2$'],
          answer: 1,
          mark: 15,
          why: '$sin 45° = cos 45° = √2/2$',
          explain: { kind: 'lines', lines: ['$sin 45° = √2/2$ و $cos 45° = √2/2$', '$√2/2 + √2/2 = 2√2/2$', '$= √2$'] },
        },
        {
          kind: 'mcq',
          page: 14,
          q: 'ناتج $sin 30° + cos 60°$ يساوي',
          options: ['$1$', '$1/2$', '$√3$'],
          answer: 0,
          why: '$sin 30° = cos 60° = 1/2$ من الجدول.',
          explain: { kind: 'lines', lines: ['$sin 30° = 1/2$ و $cos 60° = 1/2$', '$1/2 + 1/2 = 1$'] },
        },
      ],
    },
    {
      title: 'اكتساب معارف',
      page: '14 – 15',
      hint: 'حدّد الضلع المعلوم والمطلوب بالنسبة للزاوية، ثم اختر الجيب أو التجيب أو الظل',
      items: [
        {
          kind: 'pick',
          page: 14,
          q: 'كيف نحسب طول الوتر بمعرفة طول ضلع قائمة وقياس زاوية حادة؟\n$ABC$ مثلث قائم في $B$ ، $BC = 8 cm$ و $BAC = 60°$. اكبس على:',
          figure: figEx1,
          tasks: [
            {
              q: 'الضلع الذي نعرف طوله (يقابل الزاوية $A$)',
              answer: 'BC',
              mark: 5,
              why: 'الضلع الذي نعرف طوله يقابل الزاوية، لذلك نستعمل تعريف الجيب.',
              explain: { kind: 'figure', figure: figEx1, steps: [{ text: '$BC = 8 cm$ لا يمر برأس الزاوية $A$ فهو مقابل لها', hl: ['BC', '∠A'] }] },
              result: 'المعلوم: المقابل $BC$',
            },
            {
              q: 'الضلع المطلوب: الوتر',
              answer: 'AC',
              mark: 5,
              why: 'الوتر يقابل الزاوية القائمة $B$',
              explain: { kind: 'figure', figure: figEx1, steps: [{ text: 'القائمة عند $B$ ، والوتر يقابلها', hl: ['∠B', 'AC'] }] },
              result: 'المقابل والوتر ← الجيب: $sin A = BC/AC$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 14,
          q: '$ABC$ مثلث قائم في $B$ ، $BC = 8 cm$ و $BAC = 60°$. احسب الطول $AC$.',
          figure: figEx1,
          parts: [
            {
              q: 'احسب $AC$',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $B$ :',
                  choices: ['$sin A = BC/AC$', '$cos A = BC/AC$', '$tan A = BC/AC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الجيب = المقابل ÷ الوتر.',
                  explain: { kind: 'figure', figure: figEx1, steps: [{ text: '$BC$ مقابل للزاوية $A$', hl: ['BC', '∠A'] }, { text: '$AC$ الوتر', hl: ['AC'] }], result: '$sin A = BC/AC$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$√3/2 = 8/AC$', '$1/2 = 8/AC$', '$√3 = 8/AC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$sin 60° = √3/2$',
                  explain: { kind: 'lines', lines: ['$sin 60° = 8/AC$', '$sin 60° = √3/2$', '$√3/2 = 8/AC$'] },
                },
                {
                  q: 'ومنها:',
                  choices: ['$AC = 16/√3$', '$AC = 8√3/2$', '$AC = 16$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'جداء الطرفين = جداء الوسطين.',
                  explain: { kind: 'lines', lines: ['$√3/2 = 8/AC$', '$√3 × AC = 2 × 8$', '$AC = 16/√3$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 14,
          q: 'كيف نحسب طول ضلع قائمة بمعرفة طول الوتر وقياس زاوية حادة؟\n$EFG$ مثلث قائم في $E$ و $EFG = 60°$ ، والمطلوب $FE$. اكبس على:',
          figure: figEx2,
          tasks: [
            {
              q: 'الضلع الذي نعرف طوله: الوتر',
              answer: 'FG',
              mark: 5,
              why: 'الوتر يقابل الزاوية القائمة $E$',
              explain: { kind: 'figure', figure: figEx2, steps: [{ text: 'القائمة عند $E$ ، والوتر يقابلها', hl: ['∠E', 'FG'] }] },
              result: 'المعلوم: الوتر $FG$',
            },
            {
              q: 'الضلع المطلوب: المجاور للزاوية $F$',
              answer: 'EF',
              mark: 5,
              why: 'نبحث عن طول الضلع المجاور للزاوية، لذلك نستعمل تعريف التجيب.',
              explain: { kind: 'figure', figure: figEx2, steps: [{ text: 'ضلعا الزاوية $F$ هما $FE$ و $FG$ ، و $FG$ الوتر', hl: ['∠F', 'FG'] }, { text: 'فالمجاور $FE$', hl: ['EF'] }] },
              result: 'المجاور والوتر ← التجيب: $cos F = EF/FG$',
            },
          ],
        },
        {
          kind: 'mcq',
          page: 15,
          q: '$EFG$ مثلث قائم في $E$ و $EFG = 60°$ ، من $cos 60° = EF/FG$ نستنتج أنّ:',
          figure: figEx2,
          options: ['$EF = 1/2 FG$', '$EF = 2FG$', '$EF = √3/2 FG$'],
          answer: 0,
          why: '$cos 60° = 1/2$ ، وأيضاً $G = 30°$ والضلع المقابل لها نصف الوتر.',
          explain: {
            kind: 'figure',
            figure: figEx2,
            steps: [
              { text: '$cos F = EF/FG$', hl: ['∠F', 'EF', 'FG'] },
              { text: '$1/2 = EF/FG$' },
              { text: 'تحقق: $G = 30°$ والمقابل لها $EF$', hl: ['EF'] },
            ],
            result: '$EF = 1/2 FG$',
          },
        },
        {
          kind: 'pick',
          page: 15,
          q: 'كيف نحسب طول ضلع قائمة بمعرفة قياس زاوية حادة وطول الضلع القائمة الأخرى؟\n$KLM$ مثلث قائم في $M$ ، $KM = 7√3 m$ و $MKL = 30°$. اكبس على:',
          figure: figEx3,
          tasks: [
            {
              q: 'الضلع المطلوب $ML$ مقابل للزاوية $K$ ، فاكبس على الضلع الذي نعرف طوله (المجاور لها)',
              answer: 'KM',
              mark: 5,
              why: 'الضلع الذي نعرف طوله ضلع قائمة، ونبحث عن طول الضلع القائمة الأخرى، فنستعمل تعريف الظل.',
              explain: { kind: 'figure', figure: figEx3, steps: [{ text: 'ضلعا الزاوية $K$ هما $KM$ و $KL$ ، و $KL$ الوتر', hl: ['∠K', 'KL'] }, { text: 'المجاور المعلوم $KM = 7√3 m$', hl: ['KM'] }] },
              result: '$tan K = ML/KM$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 15,
          q: '$KLM$ مثلث قائم في $M$ ، $KM = 7√3 m$ و $MKL = 30°$. احسب الطول $ML$.',
          figure: figEx3,
          parts: [
            {
              q: 'احسب $ML$',
              steps: [
                {
                  q: 'في المثلث $KLM$ القائم في $M$ :',
                  choices: ['$tan K = ML/KM$', '$sin K = ML/KM$', '$tan K = KM/ML$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الظل = المقابل ÷ المجاور.',
                  explain: { kind: 'figure', figure: figEx3, steps: [{ text: 'المقابل للزاوية $K$ هو $ML$', hl: ['∠K', 'ML'] }, { text: 'المجاور هو $KM$', hl: ['KM'] }], result: '$tan K = ML/KM$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$1/√3 = ML/(7√3)$', '$√3 = ML/(7√3)$', '$1/2 = ML/(7√3)$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$tan 30° = 1/√3 = √3/3$',
                  explain: { kind: 'lines', lines: ['$tan 30° = ML/(7√3)$', '$tan 30° = 1/√3$', '$1/√3 = ML/(7√3)$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$ML = 7$', '$ML = 21$', '$ML = 7√3/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'جداء الطرفين = جداء الوسطين.',
                  explain: { kind: 'lines', lines: ['$1/√3 = ML/(7√3)$', '$√3 × ML = 7√3$', '$ML = 7$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '15',
      hint: 'القطر يقسم المربع إلى مثلثين قائمين متساويي الساقين',
      items: [
        {
          kind: 'mcq',
          page: 15,
          q: '$ABCD$ مربع طول ضلعه $1$. ما قياس الزاوية $BAC$ ؟',
          figure: figSquare,
          options: ['$45°$', '$30°$', '$60°$'],
          answer: 0,
          why: 'المثلث $ABC$ قائم في $B$ ومتساوي الساقين، فزاويتاه الحادتان $45°$',
          explain: {
            kind: 'figure',
            figure: figSquare,
            steps: [
              { text: 'المثلث $ABC$ قائم في $B$', hl: ['∠B'] },
              { text: '$AB = BC = 1$ فهو متساوي الساقين', hl: ['AB', 'BC'] },
              { text: '$BAC = 90° ÷ 2$', hl: ['∠A'] },
            ],
            result: '$BAC = 45°$',
          },
        },
        {
          kind: 'mcq',
          page: 15,
          q: '$ABCD$ مربع طول ضلعه $1$. احسب طول قطر المربع $AC$',
          figure: figSquare,
          options: ['$2$', '$√2$', '$√2/2$'],
          answer: 1,
          why: '$cos 45° = AB/AC$ أو مبرهنة فيثاغورث: $AC² = 1² + 1²$',
          explain: {
            kind: 'figure',
            figure: figSquare,
            steps: [
              { text: '$AC² = AB² + BC²$', hl: ['AB', 'BC', 'AC'] },
              { text: '$AC² = 1 + 1 = 2$' },
            ],
            result: '$AC = √2$',
          },
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '15',
      hint: 'في المثلث المتساوي الأضلاع: الارتفاع يقسمه إلى مثلثين ثلاثينيين ستينيين',
      items: [
        {
          kind: 'exercise',
          page: 15,
          q: '$AH$ و $BI$ ارتفاعان في مثلث $ABC$ متساوي الأضلاع، طول ضلعه $1$ ، يتقاطعان في $O$.',
          figure: figEqui,
          parts: [
            {
              q: 'ما قياس الزاوية $ABH$ ؟ احسب طول $AH$',
              steps: [
                {
                  q: 'قياس الزاوية $ABH$ :',
                  choices: ['$60°$', '$30°$', '$45°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'زوايا المثلث المتساوي الأضلاع قياس كل منها $60°$',
                  explain: { kind: 'figure', figure: figEqui, steps: [{ text: '$ABH$ هي زاوية المثلث $ABC$ عند $B$', hl: ['∠ABH'] }, { text: '$180° ÷ 3 = 60°$' }], result: '$ABH = 60°$' },
                },
                {
                  q: 'في المثلث $ABH$ القائم في $H$ :',
                  choices: ['$sin B = AH/AB$', '$cos B = AH/AB$', '$tan B = AH/AB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الجيب = المقابل ÷ الوتر.',
                  explain: { kind: 'figure', figure: figEqui, steps: [{ text: '$AH$ مقابل للزاوية $B$', hl: ['AH', '∠ABH'] }, { text: '$AB$ الوتر', hl: ['AB'] }], result: '$sin B = AH/AB$' },
                },
                {
                  q: '$sin 60° = AH/1$ إذن:',
                  choices: ['$AH = √3/2$', '$AH = 1/2$', '$AH = √3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$sin 60° = √3/2$',
                  explain: { kind: 'lines', lines: ['$sin 60° = AH/1$', '$AH = sin 60°$', '$AH = √3/2$'] },
                },
              ],
            },
            {
              q: 'استنتج مساحة المثلّث $ABC$',
              steps: [
                {
                  q: 'المساحة:',
                  choices: ['$1/2 × BC × AH$', '$BC × AH$', '$1/2 × AB × BC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مساحة المثلث = نصف القاعدة × الارتفاع.',
                  explain: { kind: 'figure', figure: figEqui, steps: [{ text: 'القاعدة $BC$ والارتفاع $AH$', hl: ['BC', 'AH'] }], result: '$S = 1/2 × BC × AH$' },
                },
                {
                  q: '$S = 1/2 × 1 × √3/2$ =',
                  choices: ['$√3/4$', '$√3/2$', '$1/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S = 1/2 × 1 × √3/2$', '$S = √3/4$'] },
                },
              ],
            },
            {
              q: 'ما قياس الزاوية $OBH$ ؟ احسب طول $OH$',
              steps: [
                {
                  q: 'قياس الزاوية $OBH$ :',
                  choices: ['$30°$', '$60°$', '$45°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'في المثلث $BIC$ القائم في $I$: $C = 60°$ فتكون $IBC = 90° − 60° = 30°$',
                  explain: {
                    kind: 'figure',
                    figure: figEqui,
                    steps: [
                      { text: 'المثلث $BIC$ قائم في $I$ و $C = 60°$', hl: ['BI', 'BC'] },
                      { text: '$IBC = 180° − (90° + 60°) = 30°$', hl: ['∠OBH'] },
                    ],
                    result: '$OBH = 30°$',
                  },
                },
                {
                  q: 'في المثلث $OBH$ القائم في $H$ ، و $BH = 1/2$ :',
                  choices: ['$tan 30° = OH/BH$', '$sin 30° = OH/BH$', '$tan 30° = BH/OH$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'نعرف ضلع قائمة ($BH$) والمطلوب الضلع القائمة الأخرى، فنستعمل الظل.',
                  explain: { kind: 'figure', figure: figEqui, steps: [{ text: '$H$ منتصف $BC$ (الارتفاع في المتساوي الأضلاع متوسط) فـ $BH = 1/2$', hl: ['BC'] }, { text: '$OH$ مقابل للزاوية $OBH$ و $BH$ مجاور لها', hl: ['∠OBH'] }], result: '$tan 30° = OH/BH$' },
                },
                {
                  q: '$√3/3 = OH/(1/2)$ إذن:',
                  choices: ['$OH = √3/6$', '$OH = √3/3$', '$OH = 1/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$OH = 1/2 × tan 30°$', '$OH = 1/2 × √3/3$', '$OH = √3/6$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 15,
          q: 'تأمّل الشكل المرافق ($EFG$ قائم في $E$ ، $EF = 2 cm$ ، $G = 30°$)، ثم:',
          figure: figEFG,
          parts: [
            {
              q: 'احسب الطول $FG$ بطريقتين.',
              steps: [
                {
                  q: 'الطريقة الأولى: الضلع المقابل للزاوية $30°$ نصف الوتر، إذن:',
                  choices: ['$FG = 2 × EF = 4 cm$', '$FG = 1/2 × EF = 1 cm$', '$FG = 2√3 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$EF$ يقابل الزاوية $G = 30°$ فهو نصف الوتر $FG$',
                  explain: { kind: 'figure', figure: figEFG, steps: [{ text: '$EF$ مقابل للزاوية $G = 30°$', hl: ['EF', '∠G'] }, { text: '$EF = 1/2 FG$ ⇐ $FG = 2 × 2$', hl: ['FG'] }], result: '$FG = 4 cm$' },
                },
                {
                  q: 'الطريقة الثانية: $sin G = EF/FG$ ، أي:',
                  choices: ['$1/2 = 2/FG$', '$√3/2 = 2/FG$', '$1/2 = FG/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$sin 30° = 1/2$ والجيب = المقابل ÷ الوتر.',
                  explain: { kind: 'figure', figure: figEFG, steps: [{ text: '$sin G = EF/FG$', hl: ['∠G', 'EF', 'FG'] }, { text: '$1/2 = 2/FG$' }] },
                },
                {
                  q: 'ومنها:',
                  choices: ['$FG = 4 cm$', '$FG = 1 cm$', '$FG = 3 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$1/2 = 2/FG$', '$FG = 2 × 2$', '$FG = 4 cm$'] },
                },
              ],
            },
            {
              q: 'احسب الطول $EG$',
              steps: [
                {
                  q: 'نعرف ضلع القائمة $EF$ والمطلوب $EG$ :',
                  choices: ['$tan G = EF/EG$', '$tan G = EG/EF$', '$cos G = EF/EG$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الظل = المقابل ÷ المجاور.',
                  explain: { kind: 'figure', figure: figEFG, steps: [{ text: 'المقابل للزاوية $G$ هو $EF$', hl: ['EF', '∠G'] }, { text: 'المجاور هو $EG$', hl: ['EG'] }], result: '$tan G = EF/EG$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$1/√3 = 2/EG$', '$√3 = 2/EG$', '$1/2 = 2/EG$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$tan 30° = 1/√3$',
                  explain: { kind: 'lines', lines: ['$tan 30° = 2/EG$', '$1/√3 = 2/EG$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$EG = 2√3 cm$', '$EG = 2√3/3 cm$', '$EG = 4√3 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'تحقق بفيثاغورث: $EG² = 4² − 2² = 12$',
                  explain: { kind: 'lines', lines: ['$EG = 2√3$', 'تحقق: $EG² = FG² − EF² = 16 − 4 = 12$', '$EG = √12 = 2√3 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 14,
          exam: { year: 2022, q: 'المسألة الثانية' },
          q: 'دائرة قطرها $AB = 12$ ، و $C$ نقطة منها فيها $BAC = 30°$ و $ACB = 90°$. احسب الطولين $BC$ و $AC$.',
          figure: fig2022,
          parts: [
            {
              q: 'احسب $BC$',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $C$ ، $BC$ يقابل الزاوية $30°$ :',
                  choices: ['$BC = 1/2 AB = 6$', '$BC = 2AB = 24$', '$BC = 6√3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الضلع المقابل للزاوية $30°$ يساوي نصف الوتر.',
                  explain: { kind: 'figure', figure: fig2022, steps: [{ text: '$BC$ مقابل للزاوية $A = 30°$', hl: ['BC', '∠A'] }, { text: 'الوتر $AB = 12$', hl: ['AB'] }], result: '$BC = 6$' },
                },
              ],
            },
            {
              q: 'احسب $AC$',
              steps: [
                {
                  q: 'مبرهنة فيثاغورث:',
                  choices: ['$AC² = AB² − BC²$', '$AC² = AB² + BC²$', '$AC = AB − BC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مربع الوتر = مجموع مربعي الضلعين القائمين.',
                  explain: { kind: 'figure', figure: fig2022, steps: [{ text: '$AB² = AC² + BC²$', hl: ['AB', 'AC', 'BC'] }], result: '$AC² = AB² − BC²$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$AC² = 144 − 36 = 108$', '$AC² = 144 + 36 = 180$', '$AC² = 12 − 6 = 6$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AC² = 12² − 6²$', '$AC² = 144 − 36 = 108$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$AC = 6√3$', '$AC = 3√6$', '$AC = 6√2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$√108 = √(36 × 3) = 6√3$ ، أو $cos 30° = AC/AB$',
                  explain: { kind: 'sqrt', c: 108 },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 14,
          exam: { year: 2026, q: 'السؤال العاشر (المسألة الثالثة)' },
          q: 'في الشّكل المجاور لدينا مخروط وأسطوانة يشتركان بالقاعدة التي مركزها $H$ ونصف قطرها $HN = 6$ وقياس الزّاوية $HMN = 30°$ ورأس المخروط $M$ هو مركز القاعدة الثّانية للأسطوانة.',
          figure: fig2026,
          parts: [
            {
              q: 'احسب طول $MN$ ثمّ استنتج طول $MH$.',
              steps: [
                {
                  q: 'في المثلث $MHN$ القائم في $H$ ، $HN$ يقابل الزاوية $30°$ :',
                  choices: ['$HN = 1/2 MN$', '$MN = 1/2 HN$', '$HN = 1/2 MH$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الضلع المقابل للزاوية $30°$ يساوي نصف الوتر.',
                  explain: { kind: 'figure', figure: fig2026, steps: [{ text: '$HN$ مقابل للزاوية $HMN = 30°$', hl: ['HN', '∠HMN'] }, { text: 'الوتر $MN$ يقابل القائمة $H$', hl: ['MN'] }], result: '$HN = 1/2 MN$' },
                },
                {
                  q: 'إذن:',
                  choices: ['$MN = 12$', '$MN = 3$', '$MN = 6√3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$6 = 1/2 MN$', '$MN = 2 × 6 = 12$'] },
                },
                {
                  q: 'لاستنتاج $MH$ :',
                  choices: ['$MH² = MN² − HN²$', '$MH² = MN² + HN²$', '$MH = MN − HN$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مبرهنة فيثاغورث في المثلث $MHN$ القائم في $H$',
                  explain: { kind: 'figure', figure: fig2026, steps: [{ text: '$MN² = MH² + HN²$', hl: ['MN', 'MH', 'HN'] }], result: '$MH² = MN² − HN²$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$MH² = 144 − 36$', '$MH² = 144 + 36$', '$MH² = 12 − 6$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$MH² = 12² − 6²$', '$MH² = 144 − 36$'] },
                },
                {
                  q: '$MH² = 108$',
                  choices: ['$MH = 6√3$', '$MH = 3√6$', '$MH = 9√3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$√108 = √(36 × 3) = 6√3$',
                  explain: { kind: 'sqrt', c: 108 },
                },
              ],
            },
            {
              q: 'احسب $sin(NMB)$.',
              steps: [
                {
                  q: 'في المثلث $MBN$ القائم في $B$ ($NB = MH = 6√3$):',
                  choices: ['$sin NMB = NB/MN = 6√3/12 = √3/2$', '$sin NMB = MB/MN = 6/12 = 1/2$', '$sin NMB = NB/MB = √3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الجيب = المقابل ÷ الوتر، و $NMB = 90° − 30° = 60°$',
                  explain: {
                    kind: 'figure',
                    figure: fig2026,
                    steps: [
                      { text: 'المقابل للزاوية $NMB$ هو $NB = MH = 6√3$', hl: ['BN', '∠NMB'] },
                      { text: 'الوتر $MN = 12$', hl: ['MN'] },
                      { text: '$sin NMB = 6√3/12$' },
                    ],
                    result: '$sin NMB = √3/2$',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
