import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثالثة، الدرس 2: الرباعي الدائري (ص 47 – 50).

// شكل النشاط ص 47: دائرة مركزها O ، و $∠BAD = 60°$ ، و F على امتداد [BC]
const f47: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'nw' },
    { id: 'A', x: -0.52, y: 2.95, at: 'n' },
    { id: 'E', x: -2.6, y: 1.5, at: 'w' },
    { id: 'B', x: 2.95, y: -0.52, at: 'e' },
    { id: 'D', x: -1.93, y: -2.3, at: 'sw' },
    { id: 'C', x: 1.03, y: -2.82, at: 's' },
    { id: 'F', x: 0.17, y: -3.85, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'E', to: 'B' },
    { from: 'E', to: 'D' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'D' },
    { from: 'C', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'C', to: 'F' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'D', label: '60°' },
    { at: 'E', from: 'B', to: 'D' },
    { at: 'O', from: 'B', to: 'D' },
    { at: 'C', from: 'B', to: 'D' },
    { at: 'C', from: 'D', to: 'F' },
  ],
}

// شكل الإثبات ص 47: الحالة ① (A و E في جهة واحدة من BD) والحالة ③ (X على امتداد [DC])
const f47x: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'nw' },
    { id: 'A', x: -0.52, y: 2.95, at: 'n' },
    { id: 'E', x: -2.6, y: 1.5, at: 'w' },
    { id: 'B', x: 2.95, y: -0.52, at: 'e' },
    { id: 'D', x: -1.93, y: -2.3, at: 'sw' },
    { id: 'C', x: 1.03, y: -2.82, at: 's' },
    { id: 'X', x: 2.51, y: -3.08, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'E', to: 'B' },
    { from: 'E', to: 'D' },
    { from: 'B', to: 'D' },
    { from: 'C', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'C', to: 'X', dashed: true },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'D' },
    { at: 'E', from: 'B', to: 'D' },
    { at: 'C', from: 'B', to: 'D' },
    { at: 'C', from: 'B', to: 'X' },
  ],
}

// عكس الخاصة ص 48: A و C في جهة واحدة من (BD)
const f48: Figure = {
  points: [
    { id: 'A', x: -0.52, y: 2.95, at: 'n' },
    { id: 'C', x: -2.6, y: 1.5, at: 'w' },
    { id: 'B', x: 3, y: 0, at: 'e' },
    { id: 'D', x: -1.72, y: -2.46, at: 'sw' },
    { id: 'O', x: 0, y: 0, hide: true },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'B', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'D' },
    { at: 'C', from: 'B', to: 'D' },
    { at: 'D', from: 'A', to: 'B' },
  ],
}

// مثال ص 49: رباعي دائري ABCD فيه $∠A = 70°$
const fEx1: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'A', x: 1.03, y: 2.82, at: 'n' },
    { id: 'B', x: 2.3, y: -1.93, at: 'se' },
    { id: 'C', x: -1.03, y: -2.82, at: 's' },
    { id: 'D', x: -3, y: 0, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'D', label: '70°' },
    { at: 'B', from: 'A', to: 'C' },
    { at: 'C', from: 'B', to: 'D' },
    { at: 'D', from: 'A', to: 'C' },
  ],
}

// مثال ص 49: ABEF فيه $∠B = ∠F = 90°$ ، AF = 3 ، FE = 4
const fABEF: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'nw' },
    { id: 'B', x: 4.35, y: 2.36, at: 'ne' },
    { id: 'E', x: 4, y: 0, at: 'se' },
    { id: 'F', x: 0, y: 0, at: 'sw' },
    { id: 'M', x: 2, y: 1.5, at: 'n', label: 'I' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'E' },
    { from: 'E', to: 'F', label: '4' },
    { from: 'F', to: 'A', label: '3' },
    { from: 'A', to: 'E', dashed: true },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'E', right: true },
    { at: 'F', from: 'E', to: 'A', right: true },
  ],
}

// مثال ص 49: EFGH فيه $∠GEF = ∠GHF$
const fEFGH: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'H', x: -1.93, y: 2.3, at: 'nw' },
    { id: 'E', x: 1.93, y: 2.3, at: 'ne' },
    { id: 'G', x: -2.82, y: -1.03, at: 'w' },
    { id: 'F', x: 2.82, y: -1.03, at: 'e' },
  ],
  segments: [
    { from: 'H', to: 'E' },
    { from: 'E', to: 'F' },
    { from: 'F', to: 'G' },
    { from: 'G', to: 'H' },
    { from: 'G', to: 'E' },
    { from: 'H', to: 'F' },
  ],
  circles: [{ center: 'O', r: 3, dashed: true }],
  angles: [
    { at: 'E', from: 'G', to: 'F' },
    { at: 'H', from: 'G', to: 'F' },
  ],
}

// تحقّق من فهمك ص 50: ABC متساوي الساقين رأسه A و $∠A = 120°$ ، G المركز، MB و MC مماسان
const fMBGC: Figure = {
  points: [
    { id: 'G', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 2, at: 'n' },
    { id: 'B', x: -1.73, y: 1, at: 'w' },
    { id: 'C', x: 1.73, y: 1, at: 'e' },
    { id: 'M', x: 0, y: 4, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'G', to: 'B' },
    { from: 'G', to: 'C' },
    { from: 'M', to: 'B' },
    { from: 'M', to: 'C' },
  ],
  circles: [{ center: 'G', r: 2 }],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: '120°' },
    { at: 'B', from: 'G', to: 'M', right: true },
    { at: 'C', from: 'M', to: 'G', right: true },
    { at: 'G', from: 'B', to: 'C' },
    { at: 'M', from: 'B', to: 'C' },
  ],
}

// تدرّب ① ص 50: AB = 12 قطر، $∠BAC = 30°$ ، (AD) مماس في A ، E منتصف [AD]
const fT1: Figure = {
  points: [
    { id: 'A', x: -6, y: 0, at: 'w' },
    { id: 'B', x: 6, y: 0, at: 'e' },
    { id: 'G', x: 0, y: 0, at: 's' },
    { id: 'C', x: 3, y: 5.2, at: 'e' },
    { id: 'D', x: -6, y: 20.78, at: 'n' },
    { id: 'E', x: -6, y: 10.39, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'C', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'A', to: 'E', mark: 1 },
    { from: 'E', to: 'D', mark: 1 },
    { from: 'G', to: 'C' },
    { from: 'C', to: 'E' },
  ],
  circles: [{ center: 'G', r: 6 }],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: '30°' },
    { at: 'C', from: 'A', to: 'D', right: true },
    { at: 'A', from: 'E', to: 'G', right: true },
    { at: 'C', from: 'G', to: 'E' },
    { at: 'A', from: 'C', to: 'E' },
  ],
}

// تدرّب ③ ص 50: (BE) و (DH) مماسان للدائرة C(O, 6) و $∠BOD = 60°$
const fT3: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 6, y: 0, at: 's' },
    { id: 'D', x: 3, y: 5.2, at: 'n' },
    { id: 'E', x: 6, y: 3.46, at: 'ne' },
    { id: 'H', x: 12, y: 0, at: 'e' },
  ],
  segments: [
    { from: 'O', to: 'D', label: '6' },
    { from: 'O', to: 'B' },
    { from: 'B', to: 'H' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'H' },
    { from: 'B', to: 'E' },
    { from: 'O', to: 'E', dashed: true },
  ],
  circles: [{ center: 'O', r: 6 }],
  angles: [
    { at: 'O', from: 'B', to: 'D', label: '60°' },
    { at: 'B', from: 'O', to: 'E', right: true },
    { at: 'D', from: 'E', to: 'O', right: true },
    { at: 'O', from: 'B', to: 'E' },
  ],
}

// دورة 2026 (المسألة الثانية): دائرة O نصف قطرها 4 ، مماسان (AB) و (CH) ، $∠AOC = 60°$
const f2026: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'A', x: 2, y: 3.46, at: 'n' },
    { id: 'C', x: 4, y: 0, at: 's' },
    { id: 'B', x: 8, y: 0, at: 'e' },
    { id: 'H', x: 4, y: 2.31, at: 'ne' },
  ],
  segments: [
    { from: 'O', to: 'A' },
    { from: 'O', to: 'C' },
    { from: 'C', to: 'B' },
    { from: 'A', to: 'H' },
    { from: 'H', to: 'B' },
    { from: 'C', to: 'H' },
    { from: 'O', to: 'H', dashed: true },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [
    { at: 'O', from: 'C', to: 'A', label: '60°' },
    { at: 'A', from: 'O', to: 'H', right: true },
    { at: 'C', from: 'H', to: 'O', right: true },
  ],
}

// دورة 2023 (المسألة الثانية): نصف دائرة قطرها AB = 8 ، MAB متساوي الساقين قائم في A ، I منتصف [MB]
const f2023: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'N', x: 2, y: -3.46, at: 'se' },
    { id: 'M', x: -4, y: 8, at: 'n' },
    { id: 'I', x: 0, y: 4, at: 'ne' },
    { id: 'H', x: -4, y: 4, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'N' },
    { from: 'N', to: 'B' },
    { from: 'M', to: 'H', mark: 2 },
    { from: 'H', to: 'A', mark: 2 },
    { from: 'M', to: 'I', mark: 1 },
    { from: 'I', to: 'B', mark: 1 },
    { from: 'A', to: 'I' },
    { from: 'H', to: 'I', dashed: true },
  ],
  circles: [{ center: 'O', r: 4, dashed: true }],
  angles: [
    { at: 'A', from: 'B', to: 'M', right: true },
    { at: 'N', from: 'A', to: 'B' },
    { at: 'I', from: 'A', to: 'B' },
  ],
}

// دورة 2020 (المسألة الثانية): قطر [CB] ، (AC) مماس في C ، (NO) ⊥ (CB)
const f2020: Figure = {
  points: [
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'O', x: 4.47, y: 0, at: 's' },
    { id: 'B', x: 8.94, y: 0, at: 'e' },
    { id: 'A', x: 0, y: 4.47, at: 'n' },
    { id: 'D', x: 1.79, y: 3.58, at: 'ne' },
    { id: 'N', x: 4.47, y: 2.24, at: 'ne' },
  ],
  segments: [
    { from: 'C', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'N' },
    { from: 'N', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'N', to: 'O' },
  ],
  circles: [{ center: 'O', r: 4.47 }],
  angles: [
    { at: 'C', from: 'O', to: 'A', right: true },
    { at: 'D', from: 'C', to: 'N' },
    { at: 'O', from: 'N', to: 'C', right: true },
  ],
}

// دورة 2021 (التمرين الخامس): (DA) و (CB) يتقاطعان في O ، OAB قائم في A ، DOC قائم في C
const f2021: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'C', x: 5, y: 0, at: 'se' },
    { id: 'D', x: 5, y: 12, at: 'n' },
    { id: 'A', x: -0.96, y: -2.31, at: 's' },
    { id: 'B', x: -6.5, y: 0, at: 'w' },
  ],
  segments: [
    { from: 'D', to: 'O', label: '13' },
    { from: 'O', to: 'A' },
    { from: 'B', to: 'O' },
    { from: 'O', to: 'C', label: '5' },
    { from: 'D', to: 'C', label: '12' },
    { from: 'A', to: 'B', label: '6' },
    { from: 'B', to: 'D', dashed: true },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'D', right: true },
    { at: 'C', from: 'D', to: 'B', right: true },
  ],
}

// دورة 2019 – حماة (التمرين الخامس): ABC قائم في B ومتساوي الساقين، ADC قائم في D ، CD = 4
const f2019: Figure = {
  points: [
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'C', x: 4, y: 0, at: 'e' },
    { id: 'B', x: 0, y: 4, at: 'n' },
    { id: 'D', x: 2, y: 3.46, at: 'ne' },
    { id: 'K', x: 0, y: 0, hide: true },
  ],
  segments: [
    { from: 'A', to: 'C' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'D', to: 'C', label: '4' },
  ],
  circles: [{ center: 'K', r: 4, dashed: true }],
  angles: [
    { at: 'B', from: 'A', to: 'C', right: true },
    { at: 'D', from: 'A', to: 'C', right: true },
    { at: 'A', from: 'D', to: 'C' },
  ],
}

export const geo_3_2: LessonContent = {
  id: 'geo-3-2',
  title: 'الرباعي الدائري',
  pages: '47 – 50',
  unitKey: 'geometry-3',
  rules: {
    page: '48',
    lines: [
      'الرباعي الدائري هو رباعي تقع رؤوسه على دائرة.',
      'الزاويتان المتقابلتان في رباعي دائري متكاملتان.',
      'الزاوية الخارجية في رباعي دائري تساوي الزاوية المقابلة لمجاورتها.',
      'إذا كانت $A$ و $B$ و $C$ و $D$ على دائرة واحدة، و $A$ و $C$ في جهة واحدة بالنسبة إلى $(BD)$ ، كانت $∠BCD = ∠BAD$',
      'العكس: إذا تساوت $∠BAD$ و $∠BCD$ ، و $A$ و $C$ في جهة واحدة بالنسبة إلى $(BD)$ ، كان الرباعي $ABDC$ دائرياً.',
      'العكس: إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
    ],
  },
  sections: [
    {
      title: 'نشاط: نقاط تقع على دائرة واحدة',
      page: '47',
      hint: 'دراسة تجريبية بـ ∠BAD = 60°، ثم إثبات أن المتقابلتين متكاملتان',
      items: [
        {
          kind: 'mcq',
          page: 47,
          q: 'في الشكل المجاور: النقاط $A$ و $B$ و $C$ و $D$ و $E$ على دائرة مركزها $O$ ، و $∠BAD = 60°$\nما قياس الزاوية $∠BED$ ؟',
          figure: f47,
          options: ['$120°$', '$60°$', '$30°$', '$90°$'],
          answer: 1,
          why: 'الزاويتان المحيطيتان المشتركتان بقوس من دائرة متساويتان.',
          explain: {
            kind: 'figure',
            figure: f47,
            steps: [
              { text: '$∠BAD$ محيطية تحصر القوس $BD$', hl: ['∠BAD'] },
              { text: '$∠BED$ محيطية تحصر القوس $BD$ نفسه', hl: ['∠BED'] },
              { text: 'إذن $∠BED = ∠BAD = 60°$', hl: ['∠BAD', '∠BED'] },
            ],
            result: '$∠BED = 60°$',
          },
        },
        {
          kind: 'complete',
          page: 47,
          q: 'في الشكل نفسه ( $∠BAD = 60°$ )، أكمل قياس الزاوية $∠BOD$ :',
          figure: f47,
          lines: [
            ['$∠BOD$ المباشرة $= $', { blank: 0 }],
            ['$∠BOD$ المنعكسة $= $', { blank: 1 }],
          ],
          tiles: ['$120°$', '$240°$', '$60°$', '$30°$', '$300°$'],
          blanks: [
            {
              answer: '$120°$',
              mark: 5,
              why: 'قياس الزاوية المحيطية يساوي نصف قياس المركزية المشتركة معها بالقوس.',
              explain: {
                kind: 'figure',
                figure: f47,
                steps: [
                  { text: '$∠BAD$ محيطية و $∠BOD$ مركزية تحصران القوس $BD$', hl: ['∠BAD', '∠BOD'] },
                  { text: '$∠BOD = 2 × 60° = 120°$', hl: ['∠BOD'] },
                ],
              },
            },
            {
              answer: '$240°$',
              mark: 5,
              why: 'المباشرة والمنعكسة معاً تساويان دورة كاملة $360°$',
              explain: { kind: 'lines', lines: ['$∠BOD$ المنعكسة $= 360° − ∠BOD$', '$= 360° − 120°$', '$= 240°$'] },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 47,
          q: 'في الشكل نفسه ( $∠BAD = 60°$ )، استنتج قياس الزاوية المحيطية $∠BCD$',
          figure: f47,
          options: ['$60°$', '$240°$', '$90°$', '$120°$'],
          answer: 3,
          why: '$∠BCD$ تشترك مع المركزية المنعكسة $∠BOD$ بالقوس، فهي نصفها.',
          explain: {
            kind: 'figure',
            figure: f47,
            steps: [
              { text: 'النقطة $C$ في الجهة الأخرى من $(BD)$ ، فـ $∠BCD$ تحصر القوس $BD$ الذي يضم $A$', hl: ['∠BCD'] },
              { text: 'المركزية المشتركة معها بالقوس هي $∠BOD$ المنعكسة $= 240°$', hl: ['∠BOD'] },
              { text: '$∠BCD = 240° ÷ 2 = 120°$', hl: ['∠BCD'] },
            ],
            result: '$∠BCD = 120°$',
          },
        },
        {
          kind: 'tf',
          page: 47,
          q: 'في الشكل نفسه: $∠BAD + ∠BCD = 180°$',
          figure: f47,
          answer: true,
          why: 'الزاويتان المتقابلتان في رباعي دائري متكاملتان.',
          explain: {
            kind: 'figure',
            figure: f47,
            steps: [
              { text: '$∠BAD = 60°$', hl: ['∠BAD'] },
              { text: '$∠BCD = 120°$', hl: ['∠BCD'] },
              { text: '$60° + 120° = 180°$ ، فهما متكاملتان', hl: ['∠BAD', '∠BCD'] },
            ],
          },
        },
        {
          kind: 'mcq',
          page: 47,
          q: 'تقع النقطة $F$ على امتداد $[BC]$ . ما قياس الزاوية $∠DCF$ ؟ (في الشكل نفسه)',
          figure: f47,
          options: ['$60°$', '$120°$', '$30°$', '$180°$'],
          answer: 0,
          why: 'الزاوية الخارجية في رباعي دائري تساوي الزاوية المقابلة لمجاورتها.',
          explain: {
            kind: 'figure',
            figure: f47,
            steps: [
              { text: '$∠DCF$ و $∠BCD$ متجاورتان على استقامة واحدة', hl: ['∠DCF', '∠BCD'] },
              { text: '$∠DCF = 180° − 120° = 60°$', hl: ['∠DCF'] },
              { text: 'وهي تساوي $∠BAD$', hl: ['∠DCF', '∠BAD'] },
            ],
            result: '$∠DCF = ∠BAD = 60°$',
          },
        },
        {
          kind: 'complete',
          page: 47,
          q: 'إثبات: $A$ و $C$ في جهتين مختلفتين بالنسبة إلى $(BD)$ ، و $∠BAD = x$ . أكمل:',
          lines: [
            ['$∠BOD = $', { blank: 0 }],
            ['$∠BOD$ المنعكسة $= $', { blank: 1 }],
            ['$∠BCD = 1/2 (360° − 2x) = $', { blank: 2 }],
            ['$∠BAD + ∠BCD = x + (180° − x) = $', { blank: 3 }],
          ],
          tiles: ['$2x$', '$x/2$', '$360° − 2x$', '$180° − 2x$', '$180° − x$', '$180°$', '$360°$'],
          blanks: [
            {
              answer: '$2x$',
              mark: 3,
              why: 'المركزية ضعف المحيطية المشتركة معها بالقوس.',
              explain: { kind: 'lines', lines: ['$∠BAD$ محيطية و $∠BOD$ مركزية تشتركان بالقوس $BD$', '$∠BOD = 2x$'] },
            },
            {
              answer: '$360° − 2x$',
              mark: 2,
              explain: { kind: 'lines', lines: ['المباشرة + المنعكسة $= 360°$', 'المنعكسة $= 360° − 2x$'] },
            },
            {
              answer: '$180° − x$',
              mark: 3,
              why: '$∠BCD$ محيطية تشترك مع المركزية المنعكسة $∠BOD$ بالقوس.',
              explain: { kind: 'lines', lines: ['$∠BCD = 1/2 (360° − 2x)$', '$= 180° − x$'] },
            },
            {
              answer: '$180°$',
              mark: 2,
              explain: { kind: 'lines', lines: ['$x + 180° − x = 180°$', 'فالزاويتان $∠BAD$ و $∠BCD$ متكاملتان.'] },
            },
          ],
        },
        {
          kind: 'pick',
          page: 47,
          q: 'في الشكل المجاور: $A$ و $B$ و $C$ و $D$ و $E$ على دائرة، و $X$ على امتداد $[DC]$ . اكبس على الزاوية المطلوبة:',
          figure: f47x,
          tasks: [
            {
              q: 'زاوية محيطية تساوي $∠BAD$ لأنها تشترك معها بالقوس $BD$ ( $A$ و $E$ في جهة واحدة من $(BD)$ )',
              answer: '∠BED',
              mark: 4,
              why: 'الزاويتان المحيطيتان المشتركتان بقوس من دائرة متساويتان.',
              result: '$∠BED = ∠BAD$',
            },
            {
              q: 'الزاوية التي تكمّل $∠BAD$ ( $A$ و $C$ في جهتين مختلفتين من $(BD)$ )',
              answer: '∠BCD',
              mark: 3,
              why: 'الزاويتان المتقابلتان في رباعي دائري متكاملتان.',
              result: '$∠BAD + ∠BCD = 180°$',
            },
            {
              q: 'الزاوية الخارجية عند $C$ التي تساوي $∠BAD$',
              answer: '∠BCX',
              mark: 3,
              why: '$∠BCX$ و $∠BAD$ كلتاهما تكمل الزاوية $∠BCD$',
              explain: {
                kind: 'figure',
                figure: f47x,
                steps: [
                  { text: '$∠BCX + ∠BCD = 180°$ (على استقامة واحدة)', hl: ['∠BCX', '∠BCD'] },
                  { text: '$∠BAD + ∠BCD = 180°$ (متقابلتان في رباعي دائري)', hl: ['∠BAD', '∠BCD'] },
                  { text: 'إذن $∠BCX = ∠BAD$', hl: ['∠BCX', '∠BAD'] },
                ],
              },
              result: '$∠BCX = ∠BAD$',
            },
          ],
        },
      ],
    },
    {
      title: 'تعلّم: تعريف وخواص',
      page: '48',
      hint: 'المتقابلتان متكاملتان، والخارجية تساوي المقابلة لمجاورتها، والعكس',
      items: [
        {
          kind: 'tf',
          page: 48,
          q: 'المستطيل رباعي دائري.',
          answer: true,
          why: 'قطرا المستطيل متناصفان ومتساويان، فرؤوسه متساوية البعد عن نقطة تلاقي قطريه.',
          explain: { kind: 'lines', lines: ['قطرا المستطيل $ABCD$ متناصفان ومتساويان في نقطة $O$', '$OA = OB = OC = OD$', 'إذن رؤوسه على دائرة مركزها $O$'] },
        },
        {
          kind: 'tf',
          page: 48,
          q: 'كل متوازي أضلاع هو رباعي دائري.',
          answer: false,
          why: 'قطرا متوازي الأضلاع متناصفان وغير متساويين في الحالة العامة، فرؤوسه غير متساوية البعد عن نقطة تلاقي قطريه.',
          explain: { kind: 'lines', lines: ['في متوازي الأضلاع: $∠A + ∠C = 2∠A$', 'وهذا لا يساوي $180°$ إلا إذا كانت $∠A = 90°$', 'إذن متوازي الأضلاع عموماً ليس دائرياً (والمستطيل حالة خاصة).'] },
        },
        {
          kind: 'complete',
          page: 48,
          q: 'أكمل خواص الرباعي الدائري:',
          lines: [
            ['الزاويتان المتقابلتان في رباعي دائري ', { blank: 0 }],
            ['الزاوية الخارجية في رباعي دائري تساوي ', { blank: 1 }],
          ],
          tiles: ['متكاملتان', 'متتامّتان', 'متساويتان', 'الزاوية المقابلة لمجاورتها', 'الزاوية المجاورة لها', 'نصف الزاوية المقابلة'],
          blanks: [
            {
              answer: 'متكاملتان',
              mark: 5,
              why: 'مجموعهما $180°$',
              explain: { kind: 'figure', figure: fEx1, steps: [{ text: '$∠A + ∠C = 180°$', hl: ['∠A', '∠C'] }, { text: '$∠B + ∠D = 180°$', hl: ['∠B', '∠D'] }] },
            },
            {
              answer: 'الزاوية المقابلة لمجاورتها',
              mark: 5,
              explain: {
                kind: 'figure',
                figure: f47x,
                steps: [
                  { text: 'الخارجية $∠BCX$ تجاور $∠BCD$', hl: ['∠BCX', '∠BCD'] },
                  { text: 'المقابلة لـ $∠BCD$ هي $∠BAD$ ، و $∠BCX = ∠BAD$', hl: ['∠BCX', '∠BAD'] },
                ],
              },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 48,
          exam: { year: 2019, q: 'س1 – الرقة' },
          q: 'في الرباعي الدائري مجموع الزاويتين المتقابلتين يساوي:',
          options: ['$100°$', '$180°$', '$90°$'],
          answer: 1,
          why: 'الزاويتان المتقابلتان في رباعي دائري متكاملتان.',
          explain: { kind: 'figure', figure: fEx1, steps: [{ text: '$∠A$ و $∠C$ متقابلتان', hl: ['∠A', '∠C'] }, { text: '$∠A + ∠C = 180°$', hl: ['∠A', '∠C'] }] },
        },
        {
          kind: 'mcq',
          page: 48,
          q: 'أيّ مما يلي يكفي لإثبات أن الرباعي $ABCD$ دائري؟',
          options: ['$∠A + ∠B = 180°$', '$AB = CD$', '$∠A + ∠C = 180°$', '$∠A = ∠C$'],
          answer: 2,
          why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
          explain: { kind: 'figure', figure: fEx1, steps: [{ text: '$∠A$ و $∠B$ متجاورتان وليستا متقابلتين', hl: ['∠A', '∠B'] }, { text: '$∠A$ و $∠C$ متقابلتان، فإذا تكاملتا كان الرباعي دائرياً', hl: ['∠A', '∠C'] }] },
        },
        {
          kind: 'pick',
          page: 48,
          q: 'في الشكل المجاور: $A$ و $C$ في جهة واحدة بالنسبة إلى $(BD)$ . لإثبات أن الرباعي $ABDC$ دائري:',
          figure: f48,
          tasks: [
            {
              q: 'اكبس على الزاوية التي يجب أن تساوي $∠BAD$',
              answer: '∠BCD',
              mark: 10,
              why: 'إذا تساوت $∠BAD$ و $∠BCD$ و $A$ و $C$ في جهة واحدة من $(BD)$ كان $ABDC$ دائرياً.',
              explain: {
                kind: 'figure',
                figure: f48,
                steps: [
                  { text: '$∠BAD$ تقابل الضلع $[BD]$ من الرأس $A$', hl: ['∠BAD', 'BD'] },
                  { text: '$∠BCD$ تقابل الضلع $[BD]$ نفسه من الرأس $C$ في الجهة نفسها', hl: ['∠BCD', 'BD'] },
                ],
              },
              result: '$∠BAD = ∠BCD$ ⇐ $ABDC$ دائري',
            },
          ],
        },
      ],
    },
    {
      title: 'مثال',
      page: '49',
      hint: 'زاوية من مقابلتها، وإثبات أن أربع نقاط على دائرة واحدة',
      items: [
        {
          kind: 'mcq',
          page: 49,
          q: 'في الشكل المجاور: $ABCD$ رباعي دائري و $∠A = 70°$ . قياس الزاوية $∠C$ هو:',
          figure: fEx1,
          options: ['$70°$', '$110°$', '$20°$', '$290°$'],
          answer: 1,
          why: 'الزاويتان $∠A$ و $∠C$ متقابلتان في رباعي دائري فهما متكاملتان.',
          explain: {
            kind: 'figure',
            figure: fEx1,
            steps: [
              { text: '$∠A$ و $∠C$ متقابلتان', hl: ['∠A', '∠C'] },
              { text: '$∠A + ∠C = 180°$', hl: ['∠A', '∠C'] },
              { text: '$∠C = 180° − 70° = 110°$', hl: ['∠C'] },
            ],
            result: '$∠C = 110°$',
          },
        },
        {
          kind: 'pick',
          page: 49,
          q: 'في الشكل المجاور: $ABCD$ رباعي دائري و $∠A = 70°$ ، اكبس على الزاوية المقابلة لـ $∠A$',
          figure: fEx1,
          tasks: [
            {
              q: 'الزاوية المقابلة لـ $∠A$',
              answer: '∠BCD',
              mark: 10,
              why: 'في الرباعي $ABCD$ الرأس المقابل لـ $A$ هو $C$ (لا يشتركان بضلع)، فالزاوية المقابلة هي $∠BCD$ ، وهما متكاملتان لأن الرباعي دائري.',
              result: '$∠A + ∠C = 180°$ ⇐ $∠C = 110°$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 49,
          q: 'في الشكل المجاور لدينا رباعي $ABEF$ فيه $∠B = ∠F = 90°$ و $AF = 3$ و $FE = 4$',
          figure: fABEF,
          parts: [
            {
              q: 'أثبت أن النقاط $A, B, E, F$ تقع على دائرة واحدة.',
              steps: [
                {
                  q: '$∠B + ∠F =$',
                  choices: ['$180°$', '$90°$', '$360°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: fABEF, steps: [{ text: '$∠B + ∠F = 90° + 90° = 180°$', hl: ['∠B', '∠F'] }] },
                },
                {
                  q: 'إذن الرباعي $ABEF$ دائري لأن:',
                  choices: ['$∠B$ و $∠F$ متقابلتان ومتكاملتان', '$∠B$ و $∠F$ قائمتان متجاورتان', '$AF ≠ FE$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                  explain: { kind: 'figure', figure: fABEF, steps: [{ text: '$∠B$ و $∠F$ متقابلتان في $ABEF$', hl: ['∠B', '∠F'] }, { text: 'وهما متكاملتان، فالرباعي دائري.', hl: ['∠B', '∠F'] }] },
                },
              ],
            },
            {
              q: 'عيّن مركز هذه الدائرة وطول نصف قطرها.',
              steps: [
                {
                  q: 'مركز الدائرة:',
                  choices: ['منتصف الوتر $[AE]$', 'منتصف $[FE]$', 'النقطة $F$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المثلث $AFE$ قائم في $F$ ، فمركز الدائرة المارة برؤوسه منتصف الوتر $[AE]$',
                  explain: { kind: 'figure', figure: fABEF, steps: [{ text: 'الدائرة المارة بـ $A, B, E, F$ هي نفسها المارة بـ $A, F, E$', hl: ['∠F'] }, { text: '$AFE$ قائم في $F$ ، فمركزها منتصف الوتر $[AE]$', hl: ['AE', 'M'] }] },
                },
                {
                  q: '$AE =$',
                  choices: ['$5$', '$7$', '$25$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'مبرهنة فيثاغورث في المثلث $AFE$',
                  explain: { kind: 'lines', lines: ['$AE² = AF² + FE²$', '$= 9 + 16 = 25$', '$AE = 5$'] },
                },
                {
                  q: '$R =$',
                  choices: ['$5/2$', '$5$', '$7/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'نصف القطر نصف طول القطر $[AE]$',
                  explain: { kind: 'lines', lines: ['$R = AE/2$', '$= 5/2$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 49,
          q: 'في الشكل المجاور: $EFGH$ رباعي فيه $∠GEF = ∠GHF$ . الدائرة المارة بالنقاط $E, G, F$ تمر من $H$ لأن:',
          figure: fEFGH,
          options: [
            '$∠GEF + ∠GHF = 180°$',
            '$∠GEF$ و $∠GHF$ متساويتان، و $E$ و $H$ في جهة واحدة بالنسبة إلى $(FG)$',
            '$EG = HF$',
          ],
          answer: 1,
          why: 'إذا تساوت زاويتان تقابلان القطعة نفسها من جهة واحدة كان الرباعي دائرياً.',
          explain: {
            kind: 'figure',
            figure: fEFGH,
            steps: [
              { text: 'بثلاث نقاط $E, G, F$ لا تقع على استقامة واحدة تمر دائرة واحدة.', hl: ['E', 'G', 'F'] },
              { text: '$∠GEF = ∠GHF$ وتقعان في جهة واحدة من $(FG)$', hl: ['∠GEF', '∠GHF', 'FG'] },
              { text: 'إذن $EFGH$ دائري، والدائرة تمر بـ $H$', hl: ['H'] },
            ],
          },
        },
        {
          kind: 'exercise',
          page: 49,
          exam: { year: 2021, q: 'التمرين الخامس' },
          q: 'تأمّل الشكل المرسوم جانباً: $OAB$ مثلث قائم (في $A$)، $AB = 6$ ، $DO = 13$ ، $DC = 12$ ، $OC = 5$ ، وقد أثبتنا أن $DOC$ مثلث قائم في $C$',
          figure: f2021,
          parts: [
            {
              q: 'أثبت أن النقاط $A$ ، $B$ ، $C$ ، $D$ تنتمي إلى دائرة واحدة، عيّن مركزها.',
              steps: [
                {
                  q: 'الزاويتان المتساويتان:',
                  choices: ['$∠BAD = ∠BCD = 90°$', '$∠ABC = ∠ADC$', '$∠AOB = ∠COD$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: {
                    kind: 'figure',
                    figure: f2021,
                    steps: [
                      { text: '$OAB$ قائم في $A$ ، و $D$ على المستقيم $(AO)$ ، إذن $∠BAD = 90°$', hl: ['∠BAD'] },
                      { text: '$DOC$ قائم في $C$ ، و $B$ على المستقيم $(CO)$ ، إذن $∠BCD = 90°$', hl: ['∠BCD'] },
                    ],
                  },
                },
                {
                  q: 'التعليل:',
                  choices: [
                    'زاويتان متساويتان تقعان في جهة واحدة بالنسبة للقطعة $BD$',
                    'زاويتان متقابلتان بالرأس',
                    'زاويتان متجاورتان متكاملتان',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'إذا تساوت $∠BAD$ و $∠BCD$ و $A$ و $C$ في جهة واحدة من $(BD)$ كانت النقاط الأربع على دائرة واحدة.',
                  explain: { kind: 'figure', figure: f2021, steps: [{ text: '$A$ و $C$ في جهة واحدة من $(BD)$', hl: ['A', 'C', 'BD'] }, { text: 'و $∠BAD = ∠BCD$ ، فالنقاط الأربع على دائرة واحدة.', hl: ['∠BAD', '∠BCD'] }] },
                },
                {
                  q: 'مركز الدائرة:',
                  choices: ['منتصف الوتر المشترك $[BD]$', 'النقطة $O$', 'منتصف $[AC]$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المثلثان $BAD$ و $BCD$ قائمان ووترهما المشترك $[BD]$ هو قطر الدائرة.',
                  explain: { kind: 'figure', figure: f2021, steps: [{ text: '$∠BAD = 90°$ ، فـ $[BD]$ قطر', hl: ['∠BAD', 'BD'] }, { text: 'المركز منتصف $[BD]$', hl: ['BD'] }] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 49,
          exam: { year: 2019, q: 'التمرين الخامس – حماة' },
          q: 'في الشكل المرسوم جانباً: $ABC$ مثلث قائم في $B$ ومتساوي الساقين، و $ADC$ مثلث قائم في $D$ ، وفيه $CD = 4$ و $CB = AB = 4√2$ ، وقد وجدنا $∠CAD = 30°$',
          figure: f2019,
          parts: [
            {
              q: 'أثبت أن $ABDC$ رباعي دائري، واستنتج قياس القوس $CD$ من الدائرة المارة برؤوس الرباعي $ABDC$',
              steps: [
                {
                  q: 'الرباعي $ABDC$ دائري لأن:',
                  choices: [
                    '$∠D = ∠B = 90°$ زاويتان متساويتان تقعان في جهة واحدة بالنسبة للقطعة $AC$',
                    '$∠D + ∠B = 180°$ زاويتان متقابلتان متكاملتان',
                    '$AB = CB$',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$∠B$ و $∠D$ متجاورتان في $ABDC$ وليستا متقابلتين، فنستعمل تساوي زاويتين من جهة واحدة.',
                  explain: {
                    kind: 'figure',
                    figure: f2019,
                    steps: [
                      { text: '$∠ABC = 90°$ و $∠ADC = 90°$', hl: ['∠ABC', '∠ADC'] },
                      { text: 'وتقعان في جهة واحدة بالنسبة إلى $AC$', hl: ['AC', 'B', 'D'] },
                      { text: 'إذن $ABDC$ دائري.' },
                    ],
                  },
                },
                {
                  q: 'قياس القوس $CD$ :',
                  choices: ['$60°$', '$30°$', '$120°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الزاوية المحيطية تقاس بنصف القوس المقابل لها.',
                  explain: { kind: 'figure', figure: f2019, steps: [{ text: '$∠CAD$ محيطية تقابل القوس $CD$', hl: ['∠CAD'] }, { text: 'القوس $CD = 2 × 30° = 60°$' }] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '50',
      hint: 'مماسان من نقطة ورباعي دائري',
      items: [
        {
          kind: 'pick',
          page: 50,
          q: '$ABC$ مثلث متساوي الساقين، قياس زاوية رأسه $A$ يساوي $120°$ ، $G$ مركز الدائرة المارة برؤوسه، ويتقاطع في $M$ مماسا الدائرة في $B$ و $C$ . لإثبات أن $MBGC$ دائري، اكبس:',
          figure: fMBGC,
          tasks: [
            {
              q: 'الزاوية القائمة عند $B$ في الرباعي $MBGC$',
              answer: '∠GBM',
              mark: 5,
              why: 'المماس يعامد نصف القطر في نقطة التماس.',
              result: '$∠GBM = 90°$',
            },
            {
              q: 'الزاوية المقابلة لها في الرباعي $MBGC$',
              answer: '∠MCG',
              mark: 5,
              why: 'المماس $(MC)$ يعامد نصف القطر $[GC]$',
              result: '$∠GBM + ∠GCM = 180°$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 50,
          q: '$ABC$ مثلث متساوي الساقين، قياس زاوية رأسه $A$ يساوي $120°$ ، $G$ مركز الدائرة المارة برؤوسه، ويتقاطع في النقطة $M$ مماسا الدائرة في $B$ و $C$',
          figure: fMBGC,
          parts: [
            {
              q: 'أثبت أن الرباعي $MBGC$ دائري.',
              steps: [
                {
                  q: '$∠GBM$ و $∠GCM$ :',
                  choices: ['كلٌّ منهما $90°$', 'كلٌّ منهما $60°$', 'كلٌّ منهما $120°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: 'المماس يعامد نصف القطر في نقطة التماس.',
                  explain: {
                    kind: 'figure',
                    figure: fMBGC,
                    steps: [
                      { text: '$(MB)$ مماس في $B$ ، إذن $(MB) ⊥ (GB)$', hl: ['MB', 'GB', '∠GBM'] },
                      { text: '$(MC)$ مماس في $C$ ، إذن $(MC) ⊥ (GC)$', hl: ['MC', 'GC', '∠GCM'] },
                    ],
                  },
                },
                {
                  q: 'إذن $MBGC$ دائري لأن:',
                  choices: ['$∠GBM + ∠GCM = 180°$ زاويتان متقابلتان متكاملتان', '$MB = MC$', '$∠BGC = 2∠BAC$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                  explain: { kind: 'figure', figure: fMBGC, steps: [{ text: '$∠GBM$ و $∠GCM$ متقابلتان في $MBGC$', hl: ['∠GBM', '∠GCM'] }, { text: '$90° + 90° = 180°$ ، فالرباعي دائري.', hl: ['∠GBM', '∠GCM'] }] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '50',
      hint: 'مماس ومساحة، وتر مشترك، مماسان ودائرة جديدة',
      items: [
        {
          kind: 'exercise',
          page: 50,
          q: '$ABC$ مثلث قائم في $C$ ومرسوم في الدائرة، فيه $AB = 12$ و $∠BAC = 30°$ . مماس الدائرة في النقطة $A$ يتقاطع مع المستقيم $(BC)$ في النقطة $D$',
          figure: fT1,
          parts: [
            {
              q: 'احسب مساحة المثلث $ACD$',
              steps: [
                {
                  q: '$AC = AB × cos 30° =$',
                  choices: ['$6√3$', '$6$', '$12√3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'في المثلث $ABC$ القائم في $C$ : $cos A = AC/AB$',
                  explain: { kind: 'lines', lines: ['$cos 30° = AC/AB$', '$AC = 12 × √3/2$', '$AC = 6√3$'] },
                },
                {
                  q: '$∠CAD =$',
                  choices: ['$60°$', '$30°$', '$90°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المماس $(AD)$ يعامد القطر $[AB]$',
                  explain: { kind: 'figure', figure: fT1, steps: [{ text: '$∠BAD = 90°$ (المماس يعامد نصف القطر)', hl: ['∠EAG'] }, { text: '$∠CAD = 90° − 30° = 60°$', hl: ['∠CAE'] }] },
                },
                {
                  q: 'المثلث $ACD$ قائم في $C$ ، إذن $CD = AC × tan 60° =$',
                  choices: ['$18$', '$6$', '$6√3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$∠ACD = 90°$ لأن $∠ACB = 90°$ و $D$ على $(BC)$', '$tan 60° = CD/AC$', '$CD = 6√3 × √3 = 18$'] },
                },
                {
                  q: 'مساحة $ACD$ :',
                  choices: ['$54√3$', '$108√3$', '$54$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مساحة المثلث القائم = نصف جداء ضلعي القائمة.',
                  explain: { kind: 'lines', lines: ['$S = 1/2 × AC × CD$', '$= 1/2 × 6√3 × 18$', '$= 54√3$'] },
                },
              ],
            },
            {
              q: 'لتكن $E$ منتصف القطعة $[AD]$ ، و $G$ مركز الدائرة. أثبت أن المستقيم $(CE)$ مماس للدائرة.',
              steps: [
                {
                  q: '$CE = EA$ لأن:',
                  choices: [
                    '$[CE]$ متوسط متعلق بالوتر في المثلث $ACD$ القائم في $C$ ، فطوله نصف الوتر',
                    '$E$ مركز الدائرة',
                    '$(CE) ∥ (AB)$',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: fT1, steps: [{ text: '$ACD$ قائم في $C$ و $E$ منتصف الوتر $[AD]$', hl: ['∠ACD', 'AE', 'ED'] }, { text: '$EC = EA = ED$', hl: ['CE', 'AE'] }] },
                },
                {
                  q: 'المثلثان $GAE$ و $GCE$ طبوقان ( $GA = GC$ ، $EA = EC$ ، $GE$ مشترك)، إذن:',
                  choices: ['$∠GCE = ∠GAE = 90°$', '$∠GCE = 60°$', '$∠GCE = ∠CAE$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$(CE) ⊥ (GC)$ في النقطة $C$ من الدائرة، فهو مماس لها.',
                  explain: {
                    kind: 'figure',
                    figure: fT1,
                    steps: [
                      { text: '$∠GAE = 90°$ لأن $(AD)$ مماس', hl: ['∠GAE'] },
                      { text: 'من التطابق: $∠GCE = ∠GAE = 90°$', hl: ['∠GCE'] },
                      { text: '$(CE)$ عمودي على نصف القطر $[GC]$ في $C$ ، فهو مماس.', hl: ['CE', 'GC'] },
                    ],
                  },
                },
              ],
            },
            {
              q: 'أثبت أن الرباعي $AGCE$ رباعي دائري.',
              steps: [
                {
                  q: 'لأن:',
                  choices: ['$∠GAE + ∠GCE = 90° + 90° = 180°$ متقابلتان متكاملتان', '$GA = GC$', '$∠GAE = ∠CAE$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                  explain: { kind: 'figure', figure: fT1, steps: [{ text: '$∠GAE$ و $∠GCE$ متقابلتان في $AGCE$', hl: ['∠GAE', '∠GCE'] }, { text: 'مجموعهما $180°$ ، فالرباعي دائري.', hl: ['∠GAE', '∠GCE'] }] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 50,
          q: '$ABE$ و $DBE$ مثلثان قائمان (في $A$ وفي $D$) ، $[BE]$ وتر مشترك لهما. النقاط $A$ و $D$ و $B$ و $E$ على دائرة واحدة مركزها:',
          options: ['منتصف $[AD]$', 'منتصف $[BE]$', 'النقطة $A$'],
          answer: 1,
          why: 'مركز الدائرة المارة برؤوس مثلث قائم هو منتصف وتره، والوتر $[BE]$ مشترك.',
          explain: {
            kind: 'lines',
            lines: [
              '$ABE$ قائم في $A$ ← $A$ على الدائرة التي قطرها $[BE]$',
              '$DBE$ قائم في $D$ ← $D$ على الدائرة نفسها',
              'في الحالتين ( $A$ و $D$ في جهة واحدة أو جهتين من $(BE)$ ): المركز منتصف $[BE]$',
            ],
          },
        },
        {
          kind: 'exercise',
          page: 50,
          q: 'في الشكل المرسوم جانباً: $(BE)$ و $(DH)$ مماسان للدائرة $C(O, 6)$ في النقطتين $B$ و $D$ على التوالي، و $∠BOD = 60°$',
          figure: fT3,
          parts: [
            {
              q: 'احسب $DH$',
              steps: [
                {
                  q: 'في المثلث $ODH$ القائم في $D$ :',
                  choices: ['$tan 60° = DH/OD$', '$sin 60° = DH/OD$', '$cos 60° = DH/OD$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الظل = المقابل ÷ المجاور.',
                  explain: { kind: 'figure', figure: fT3, steps: [{ text: '$∠ODH = 90°$ (مماس)', hl: ['∠ODE'] }, { text: '$DH$ مقابل الزاوية $∠DOH$ و $OD$ مجاور لها', hl: ['DE', 'EH', 'OD'] }] },
                },
                {
                  q: '$DH =$',
                  choices: ['$6√3$', '$3√3$', '$12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$DH = 6 × tan 60°$', '$= 6√3$'] },
                },
              ],
            },
            {
              q: 'أثبت أن النقاط $O$ و $B$ و $E$ و $D$ واقعة على دائرة واحدة $C\'$ ، عيّن مركزها.',
              steps: [
                {
                  q: 'الرباعي $OBED$ دائري لأن:',
                  choices: ['$∠OBE + ∠ODE = 90° + 90° = 180°$ متقابلتان متكاملتان', '$OB = OD$', '$∠BOD = 60°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  explain: { kind: 'figure', figure: fT3, steps: [{ text: '$∠OBE = 90°$ و $∠ODE = 90°$ (المماس يعامد نصف القطر)', hl: ['∠OBE', '∠ODE'] }, { text: 'متقابلتان مجموعهما $180°$ ، فالرباعي دائري.' }] },
                },
                {
                  q: 'مركز $C\'$ :',
                  choices: ['منتصف $[OE]$', 'منتصف $[BD]$', 'النقطة $O$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المثلث $OBE$ قائم في $B$ ، فمركز الدائرة المارة برؤوسه منتصف وتره $[OE]$',
                  explain: { kind: 'figure', figure: fT3, steps: [{ text: '$∠OBE = 90°$ ، فـ $[OE]$ قطر في $C\'$', hl: ['∠OBE', 'OE'] }] },
                },
              ],
            },
            {
              q: 'احسب طول نصف قطر الدائرة $C\'$',
              steps: [
                {
                  q: '$∠BOE =$',
                  choices: ['$30°$', '$60°$', '$45°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المثلثان $OBE$ و $ODE$ طبوقان ( $EB = ED$ مماسان من نقطة واحدة)، فـ $(OE)$ ينصف $∠BOD$',
                  explain: { kind: 'figure', figure: fT3, steps: [{ text: '$∠BOE = 60° ÷ 2 = 30°$', hl: ['∠BOE'] }] },
                },
                {
                  q: '$OE = OB ÷ cos 30° =$',
                  choices: ['$4√3$', '$3√3$', '$12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$cos 30° = OB/OE$', '$OE = 6 ÷ (√3/2) = 12/√3$', '$OE = 4√3$'] },
                },
                {
                  q: 'نصف قطر $C\'$ :',
                  choices: ['$2√3$', '$4√3$', '$3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$R\' = OE/2$', '$= 4√3/2 = 2√3$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 50,
          exam: { year: 2026, q: 'س9' },
          q: 'في الشكل المرسوم جانباً: الدّائرة التي مركزها $O$ ونصف قطرها يساوي $4$ لها مماسّان $(AB)$ ، $(CH)$ في النّقطتين $A$ ، $C$ على الترتيب وقياس الزاوية $∠AOC = 60°$ ، وقد وجدنا $OH = 8√3/3$',
          figure: f2026,
          parts: [
            {
              q: 'أثبت أنّ $AHCO$ رباعيّ دائري، ثمّ عيّن مركز الدّائرة المارّة برؤوسه واحسب طول نصف قطرها.',
              steps: [
                {
                  q: '$∠HCO =$',
                  choices: ['$90°$', '$60°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المماس $(CH)$ يعامد نصف القطر $[OC]$',
                  explain: { kind: 'figure', figure: f2026, steps: [{ text: '$(CH)$ مماس في $C$ ، إذن $(CH) ⊥ (OC)$', hl: ['CH', 'OC', '∠HCO'] }] },
                },
                {
                  q: 'التعليل:',
                  choices: [
                    '$∠OAH + ∠HCO = 90° + 90° = 180°$ زاويتان متقابلتان متكاملتان',
                    '$∠OAH = ∠HCO$ زاويتان متجاورتان',
                    '$OA = OC$',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                  explain: { kind: 'figure', figure: f2026, steps: [{ text: '$∠OAH = 90°$ لأن $(AB)$ مماس', hl: ['∠OAH'] }, { text: '$∠OAH$ و $∠HCO$ متقابلتان مجموعهما $180°$', hl: ['∠OAH', '∠HCO'] }] },
                },
                {
                  q: 'مركز الدّائرة المارّة برؤوسه:',
                  choices: ['منتصف $[OH]$', 'منتصف $[AC]$', 'النقطة $O$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المثلث $OCH$ قائم في $C$ ، فمركز الدائرة منتصف وتره $[OH]$',
                  explain: { kind: 'figure', figure: f2026, steps: [{ text: '$∠HCO = 90°$ ، فـ $[OH]$ قطر', hl: ['∠HCO', 'OH'] }, { text: 'المركز منتصف $[OH]$', hl: ['OH'] }] },
                },
                {
                  q: 'نصف القطر:',
                  choices: ['$4√3/3$', '$8√3/3$', '$2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$R = OH/2$', '$= (8√3/3) ÷ 2$', '$= 4√3/3$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 50,
          exam: { year: 2023, q: 'المسألة الثانية' },
          q: 'في الشكل المرسوم جانباً: نصف دائرة مركزها $O$ ، قطرها $[AB]$ طوله $8$ ، $MAB$ مثلث متساوي الساقين وقائم في $A$ ، $I$ منتصف $[MB]$ ، $H$ منتصف $[MA]$ ، و $N$ على نصف الدائرة.',
          figure: f2023,
          parts: [
            {
              q: 'أثبت أنّ $ANBI$ رباعي دائري.',
              steps: [
                {
                  q: 'الزاويتان $∠ANB$ و $∠AIB$ :',
                  choices: ['كلٌّ منهما $90°$', 'كلٌّ منهما $45°$', '$∠ANB = 90°$ و $∠AIB = 45°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: {
                    kind: 'figure',
                    figure: f2023,
                    steps: [
                      { text: '$∠ANB$ محيطية تحصر نصف دائرة، إذن $∠ANB = 90°$', hl: ['∠ANB'] },
                      { text: '$[AI]$ متوسط في المثلث $MAB$ متساوي الساقين، فهو ارتفاع: $∠AIB = 90°$', hl: ['AI', '∠AIB'] },
                    ],
                  },
                },
                {
                  q: 'إذن $ANBI$ دائري لأن:',
                  choices: ['$∠ANB$ و $∠AIB$ متقابلتان متكاملتان', '$∠ANB$ و $∠AIB$ متجاورتان متساويتان', '$AN = BI$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                  explain: { kind: 'figure', figure: f2023, steps: [{ text: '$∠ANB$ و $∠AIB$ متقابلتان في $ANBI$', hl: ['∠ANB', '∠AIB'] }, { text: '$90° + 90° = 180°$ ، فالرباعي دائري.' }] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 50,
          exam: { year: 2020, q: 'المسألة الثانية' },
          q: 'في الشكل المجاور: لدينا دائرة مركزها $O$ وقطرها $[CB]$ والمستقيم $(AC)$ مماس للدائرة في النقطة $C$ ، والمستقيم $(CB)$ عمودي على المستقيم $(NO)$ ، و $(AB)$ يقطع الدائرة في $D$',
          figure: f2020,
          parts: [
            {
              q: 'أثبت أنّ الرباعي $CDNO$ دائري، وعيّن مركز الدائرة المارّة برؤوسه.',
              steps: [
                {
                  q: '$∠CDN =$',
                  choices: ['$90°$', '$45°$', '$180°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$∠CDB$ محيطية تحصر نصف دائرة، و $N$ على $[DB]$',
                  explain: { kind: 'figure', figure: f2020, steps: [{ text: '$[CB]$ قطر، و $∠CDB$ محيطية تحصر نصف دائرة ← $90°$', hl: ['CB', '∠CDN'] }] },
                },
                {
                  q: 'الرباعي $CDNO$ دائري لأن:',
                  choices: ['$∠CDN + ∠CON = 90° + 90° = 180°$ متقابلتان متكاملتان', '$OC = ON$', '$∠ACD = ∠CBD$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان الرباعي دائرياً.',
                  explain: { kind: 'figure', figure: f2020, steps: [{ text: '$∠CON = 90°$ لأن $(NO) ⊥ (CB)$', hl: ['∠CON'] }, { text: '$∠CDN$ و $∠CON$ متقابلتان مجموعهما $180°$', hl: ['∠CDN', '∠CON'] }] },
                },
                {
                  q: 'مركز الدائرة المارّة برؤوسه:',
                  choices: ['منتصف $[CN]$', 'منتصف $[DO]$', 'النقطة $O$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المثلث $CON$ قائم في $O$ ، فمركز الدائرة منتصف وتره $[CN]$',
                  explain: { kind: 'figure', figure: { ...f2020, segments: [...(f2020.segments ?? []), { from: 'C', to: 'N', dashed: true }] }, steps: [{ text: '$∠CON = 90°$ ، فـ $[CN]$ قطر', hl: ['∠CON', 'CN'] }, { text: 'المركز منتصف $[CN]$', hl: ['CN'] }] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
