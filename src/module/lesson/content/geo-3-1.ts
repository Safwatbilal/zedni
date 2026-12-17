import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثالثة، الدرس 1: زوايا محيطية وزوايا مركزية (ص 40 – 46).
// كل النقاط على الدوائر محسوبة بـ cos/sin (نصف القطر 3 ما لم يُذكر غيره).

// ص 40: A و B و M على الدائرة، N داخلها، P خارجها
const F40: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'A', x: -2.46, y: -1.72, at: 'sw' },
    { id: 'B', x: 1.72, y: -2.46, at: 'se' },
    { id: 'M', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'N', x: 0.4, y: 1.3, at: 'n' },
    { id: 'P', x: 0.9, y: 4.3, at: 'n' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'M', to: 'A' },
    { from: 'M', to: 'B' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'N', to: 'A', dashed: true },
    { from: 'N', to: 'B', dashed: true },
    { from: 'P', to: 'A', dashed: true },
    { from: 'P', to: 'B', dashed: true },
  ],
  angles: [
    { at: 'M', from: 'A', to: 'B' },
    { at: 'O', from: 'A', to: 'B' },
    { at: 'N', from: 'A', to: 'B' },
    { at: 'P', from: 'A', to: 'B' },
  ],
}

// ص 40 (4): [AB] قطر و M على الدائرة
const F40d: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3, y: 0, at: 'w' },
    { id: 'B', x: 3, y: 0, at: 'e' },
    { id: 'M', x: -1.5, y: 2.6, at: 'nw' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'M', to: 'A' },
    { from: 'M', to: 'B' },
  ],
  angles: [
    { at: 'M', from: 'B', to: 'A' },
  ],
}

// ص 40 (تطبيق): ABC = 32° ، القوس AC = 64°
const F40t: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3, y: 0, at: 'w' },
    { id: 'C', x: -1.32, y: 2.7, at: 'n' },
    { id: 'B', x: 2.9, y: 0.78, at: 'e' },
    { id: 'D', x: 1.03, y: -2.82, at: 'se' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'B', to: 'A' },
    { from: 'B', to: 'C' },
    { from: 'D', to: 'A' },
    { from: 'D', to: 'C' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'C' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C', label: '32°' },
    { at: 'O', from: 'A', to: 'C' },
    { at: 'D', from: 'A', to: 'C' },
  ],
}

// ص 43: M و N على الدائرة، الزوايا AMB و ANB و AOB
const F43: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'M', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'N', x: -2.6, y: 1.5, at: 'nw' },
    { id: 'A', x: -0.52, y: -2.95, at: 's' },
    { id: 'B', x: 2.9, y: -0.78, at: 'e' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'M', to: 'A' },
    { from: 'M', to: 'B' },
    { from: 'N', to: 'A' },
    { from: 'N', to: 'B' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
  ],
  angles: [
    { at: 'M', from: 'A', to: 'B' },
    { at: 'N', from: 'A', to: 'B' },
    { at: 'O', from: 'A', to: 'B' },
  ],
}

// ص 44: وتران متساويان AB = CD
const F44: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'A', x: 2.6, y: 1.5, at: 'ne' },
    { id: 'B', x: -0.52, y: 2.95, at: 'n' },
    { id: 'C', x: -2.95, y: -0.52, at: 'w' },
    { id: 'D', x: -0.52, y: -2.95, at: 's' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'B', mark: 1 },
    { from: 'C', to: 'D', mark: 1 },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'C' },
    { from: 'O', to: 'D' },
  ],
  angles: [
    { at: 'O', from: 'A', to: 'B' },
    { at: 'O', from: 'C', to: 'D' },
  ],
}

// ص 45: الزاوية المماسية CBE ، COB = 100°
const F45: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'C', x: 2.12, y: 2.12, at: 'n' },
    { id: 'B', x: 1.72, y: -2.46, at: 's' },
    { id: 'A', x: -2.99, y: 0.26, at: 'w' },
    { id: 'E', x: 3.03, y: -1.54, at: 'e' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'C' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'B' },
    { from: 'O', to: 'C' },
    { from: 'O', to: 'B' },
    { from: 'B', to: 'E' },
  ],
  angles: [
    { at: 'B', from: 'C', to: 'E' },
    { at: 'A', from: 'C', to: 'B' },
    { at: 'O', from: 'C', to: 'B' },
  ],
}

// ص 45 (اكتساب معارف): BMC = 31° ، AOB = 84°
const F45m: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'A', x: -1.03, y: -2.82, at: 'sw' },
    { id: 'B', x: 2.7, y: -1.32, at: 'e' },
    { id: 'C', x: 2.43, y: 1.76, at: 'ne' },
    { id: 'M', x: -1.93, y: 2.3, at: 'nw' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'M', to: 'B' },
    { from: 'M', to: 'C' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
  ],
  angles: [
    { at: 'M', from: 'B', to: 'C', label: '31°' },
    { at: 'O', from: 'A', to: 'B', label: '84°' },
    { at: 'C', from: 'A', to: 'B' },
    { at: 'A', from: 'B', to: 'C' },
    { at: 'B', from: 'C', to: 'A' },
  ],
}

// 2020 المسألة الثانية: [CB] قطر، (AC) مماس في C ، D على [AB] والدائرة، NO ⊥ CB
const F2020: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'C', x: -3, y: 0, at: 'w' },
    { id: 'B', x: 3, y: 0, at: 'e' },
    { id: 'A', x: -3, y: 3, at: 'nw' },
    { id: 'D', x: -1.8, y: 2.4, at: 'n' },
    { id: 'N', x: 0, y: 1.5, at: 'ne' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'C', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'N', to: 'O' },
  ],
  angles: [
    { at: 'C', from: 'A', to: 'D' },
    { at: 'B', from: 'C', to: 'D' },
    { at: 'D', from: 'C', to: 'B' },
  ],
}

// 2023 التمرين الثاني: ADE متساوي الأضلاع في دائرة مركزها O ، (CD) و (CE) مماسان (نصف القطر 2)
const F2023: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'D', x: 0, y: 2, at: 'n' },
    { id: 'E', x: 1.73, y: -1, at: 'se' },
    { id: 'A', x: -1.73, y: -1, at: 'sw' },
    { id: 'C', x: 3.46, y: 2, at: 'ne' },
  ],
  circles: [{ center: 'O', r: 2 }],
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
  angles: [
    { at: 'O', from: 'E', to: 'D' },
    { at: 'D', from: 'C', to: 'E' },
    { at: 'E', from: 'D', to: 'C' },
    { at: 'C', from: 'E', to: 'D' },
  ],
}

// 2019 ريف دمشق التمرين الثالث: KLJ = 50° ، I منتصف القوس KJ
const FRD: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'L', x: 0, y: 3, at: 'n' },
    { id: 'K', x: -2.3, y: -1.93, at: 'sw' },
    { id: 'J', x: 2.3, y: -1.93, at: 'se' },
    { id: 'I', x: 0, y: -3, at: 's' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'L', to: 'K' },
    { from: 'L', to: 'J' },
    { from: 'K', to: 'J' },
    { from: 'K', to: 'I' },
    { from: 'I', to: 'J' },
    { from: 'O', to: 'I' },
    { from: 'O', to: 'J' },
  ],
  angles: [
    { at: 'L', from: 'K', to: 'J', label: '50°' },
    { at: 'O', from: 'I', to: 'J' },
    { at: 'K', from: 'J', to: 'I' },
    { at: 'J', from: 'I', to: 'K' },
    { at: 'I', from: 'K', to: 'J' },
  ],
}

// 2026 التمرين الثاني: دائرة قطرها AB = 10 ، BM = 5 (نصف القطر 5)
const F2026: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -5, y: 0, at: 'w' },
    { id: 'B', x: 5, y: 0, at: 'e' },
    { id: 'M', x: 2.5, y: 4.33, at: 'ne' },
    { id: 'N', x: 3.83, y: -3.21, at: 'se' },
  ],
  circles: [{ center: 'O', r: 5 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'M' },
    { from: 'M', to: 'B', label: '5' },
    { from: 'A', to: 'N' },
    { from: 'M', to: 'N' },
  ],
  angles: [
    { at: 'M', from: 'A', to: 'B' },
    { at: 'B', from: 'M', to: 'A' },
    { at: 'N', from: 'A', to: 'M' },
  ],
}

// ص 46 تحقّق من فهمك: الأشكال الأربعة
const chk = (vx: number, vy: number, p: [number, number], q: [number, number]): Figure => ({
  points: [
    { id: 'O', x: 0, y: -0.4, at: 's' },
    { id: 'V', x: vx, y: vy, hide: true },
    { id: 'P', x: p[0], y: p[1], hide: true },
    { id: 'Q', x: q[0], y: q[1], hide: true },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'V', to: 'P', color: '#d9441e' },
    { from: 'V', to: 'Q', color: '#d9441e' },
  ],
  angles: [{ at: 'V', from: 'P', to: 'Q', color: '#d9441e' }],
})
// مركز الدائرة (0, −0.4) ، نصف القطر 3
const CHK1 = chk(0, -0.4, [-3, -0.4], [1.5, -3])
const CHK2 = chk(1.6, 1.8, [-2.9, 0.38], [3, -0.4])
const CHK3 = chk(3.6, 3.4, [-2.95, 0.12], [2.98, -0.06])
const CHK4 = chk(1.5, 2.2, [-2.82, 0.63], [3, -0.4])

// ص 46 تدرّب ①: خمس نقاط على دائرة
const T1: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'E', x: -2.6, y: 1.5, at: 'nw' },
    { id: 'A', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'D', x: 3, y: 0, at: 'e' },
    { id: 'B', x: 1.93, y: -2.3, at: 'se' },
    { id: 'C', x: 0, y: -3, at: 's' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'B', to: 'A' },
    { from: 'B', to: 'C' },
    { from: 'D', to: 'A' },
    { from: 'D', to: 'C' },
    { from: 'E', to: 'A' },
    { from: 'E', to: 'C' },
  ],
  angles: [
    { at: 'B', from: 'A', to: 'C' },
    { at: 'D', from: 'A', to: 'C' },
    { at: 'E', from: 'A', to: 'C' },
  ],
}

// ص 46 تدرّب ① (4): المركزية DOE والمحيطيات
const T1b: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'E', x: -2.6, y: 1.5, at: 'nw' },
    { id: 'A', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'D', x: 3, y: 0, at: 'e' },
    { id: 'B', x: 1.93, y: -2.3, at: 'se' },
    { id: 'C', x: 0, y: -3, at: 's' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'O', to: 'D' },
    { from: 'O', to: 'E' },
    { from: 'A', to: 'D' },
    { from: 'A', to: 'E' },
    { from: 'B', to: 'D' },
    { from: 'B', to: 'E' },
  ],
  angles: [
    { at: 'O', from: 'D', to: 'E' },
    { at: 'A', from: 'D', to: 'E' },
    { at: 'B', from: 'D', to: 'E' },
  ],
}

// ص 46 تدرّب ②: BAC = 65°
const T2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'A', x: -1.72, y: 2.46, at: 'nw' },
    { id: 'B', x: -1.72, y: -2.46, at: 'sw' },
    { id: 'C', x: 2.99, y: 0.26, at: 'e' },
  ],
  circles: [{ center: 'O', r: 3 }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'C' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: '65°' },
    { at: 'O', from: 'B', to: 'C' },
    { at: 'B', from: 'O', to: 'C' },
    { at: 'C', from: 'B', to: 'O' },
  ],
}

// ص 46 تدرّب ③: [BC] قطر، A المركز، BAE = 120° ، (CM) و (ED) مماسان
const T3: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -3, y: 0, at: 'w' },
    { id: 'C', x: 3, y: 0, at: 'e' },
    { id: 'E', x: 1.5, y: -2.6, at: 's' },
    { id: 'M', x: 3, y: 3, at: 'n' },
    { id: 'D', x: 2.89, y: -1.8, at: 'e' },
  ],
  circles: [{ center: 'A', r: 3 }],
  segments: [
    { from: 'B', to: 'C' },
    { from: 'A', to: 'E' },
    { from: 'B', to: 'E' },
    { from: 'C', to: 'E' },
    { from: 'C', to: 'M' },
    { from: 'E', to: 'D' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'E', label: '120°' },
    { at: 'A', from: 'E', to: 'C' },
    { at: 'B', from: 'C', to: 'E' },
    { at: 'C', from: 'E', to: 'B' },
    { at: 'E', from: 'C', to: 'D' },
    { at: 'C', from: 'B', to: 'M' },
  ],
}

export const geo_3_1: LessonContent = {
  id: 'geo-3-1',
  title: 'زوايا محيطية وزوايا مركزية',
  pages: '40 – 46',
  unitKey: 'geometry-3',
  rules: {
    page: '43 – 45',
    lines: [
      'إذا كانت $A$ و $B$ و $M$ من دائرة مركزها $O$ ، فإن $∠AMB$ زاوية محيطية تقابل القوس $AB$ الذي لا يضم $M$ ، و $∠AOB$ زاوية مركزية تشترك معها بالقوس $AB$',
      'قياس الزاوية المحيطية في دائرة يساوي نصف قياس الزاوية المركزية المشتركة معها بالقوس.',
      'قياسا زاويتين محيطيتين مشتركتين بالقوس، في دائرة، متساويان.',
      'الزاوية المركزية تقاس بالقوس المقابل لها، والمحيطية تقاس بنصف القوس المقابل لها.',
      'الوتران المتساويان في دائرة يحددان قوسين متساويين، وبالعكس.',
      'مماس الدائرة في النقطة $A$ هو المستقيم المرسوم من $A$ والعمودي على $(OA)$',
      'الزاوية المماسية تقاس بنصف القوس الذي تقابله.',
    ],
  },
  sections: [
    {
      title: 'نشاط 1: تعرّف الزاوية المحيطية والمركزية وقياساتها',
      page: '40',
      hint: 'رأس المحيطية على الدائرة، ورأس المركزية في المركز',
      items: [
        {
          kind: 'pick',
          page: 40,
          q: 'دائرة مركزها $O$ ، و $A$ و $B$ و $M$ ثلاث نقاط منها، $N$ نقطة داخلها و $P$ نقطة خارجها.',
          figure: F40,
          tasks: [
            {
              q: 'اكبس الزاوية المحيطية التي تحصر القوس $AB$',
              answer: '∠AMB',
              mark: 5,
              why: 'رأسها $M$ على الدائرة وضلعاها وتران.',
              result: '$∠AMB$ محيطية',
              explain: {
                kind: 'figure',
                figure: F40,
                steps: [
                  { text: 'الزاوية المحيطية رأسها نقطة من الدائرة.', hl: ['M'] },
                  { text: 'ضلعاها $[MA]$ و $[MB]$ وتران في الدائرة.', hl: ['MA', 'MB'] },
                  { text: 'رأس $∠ANB$ داخل الدائرة، ورأس $∠APB$ خارجها، فليستا محيطيتين.', hl: ['N', 'P'] },
                ],
                result: '$∠AMB$ زاوية محيطية تحصر القوس $AB$',
                hl: ['∠AMB'],
              },
            },
            {
              q: 'اكبس الزاوية المركزية التي تحصر القوس $AB$',
              answer: '∠AOB',
              mark: 5,
              why: 'رأسها مركز الدائرة $O$',
              result: '$∠AOB$ مركزية، تشترك مع $∠AMB$ بالقوس $AB$',
              explain: {
                kind: 'figure',
                figure: F40,
                steps: [
                  { text: 'الزاوية المركزية رأسها مركز الدائرة.', hl: ['O'] },
                  { text: 'ضلعاها نصفا القطرين $[OA]$ و $[OB]$', hl: ['OA', 'OB'] },
                ],
                result: '$∠AOB$ مركزية تحصر القوس $AB$',
                hl: ['∠AOB'],
              },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 40,
          q: 'في الشكل المجاور، لماذا الزاوية $∠ANB$ ليست محيطية؟',
          figure: F40,
          options: ['لأن رأسها $N$ داخل الدائرة وليس عليها', 'لأن رأسها ليس مركز الدائرة', 'لأنها أكبر من $∠AMB$', 'لأن ضلعيها لا يمران بـ $A$ و $B$'],
          answer: 0,
          why: 'رأس الزاوية المحيطية نقطة من الدائرة.',
          explain: {
            kind: 'figure',
            figure: F40,
            steps: [
              { text: 'رأس الزاوية المحيطية يجب أن يكون على الدائرة، مثل $M$', hl: ['M', '∠AMB'] },
              { text: '$N$ داخل الدائرة، ليست عليها.', hl: ['N', '∠ANB'] },
            ],
            result: '$∠ANB$ ليست محيطية لأن رأسها داخل الدائرة.',
          },
        },
        {
          kind: 'mcq',
          page: 40,
          q: 'في الشكل المجاور $[AB]$ قطر في الدائرة. ما نوع الزاوية $∠BMA$ وما قياسها؟',
          figure: F40d,
          options: ['محيطية، قياسها $90°$', 'مركزية، قياسها $180°$', 'محيطية، قياسها $180°$', 'محيطية، قياسها $45°$'],
          answer: 0,
          why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
          explain: {
            kind: 'figure',
            figure: F40d,
            steps: [
              { text: 'رأسها $M$ على الدائرة، فهي محيطية تحصر نصف الدائرة.', hl: ['M', '∠BMA'] },
              { text: 'الزاوية المركزية المشتركة معها بالقوس هي $∠AOB = 180°$ (مستقيمة).', hl: ['AB'] },
              { text: '$∠BMA = 1/2 × 180° = 90°$', hl: ['∠BMA'] },
            ],
            result: '$∠BMA$ محيطية قائمة: $90°$',
          },
        },
        {
          kind: 'pick',
          page: 40,
          q: 'تطبيق: في الشكل المرافق، النقاط $A$ و $B$ و $C$ و $D$ من الدائرة التي مركزها $O$ ، و $∠ABC = 32°$',
          figure: F40t,
          tasks: [
            {
              q: 'اكبس الزاوية المركزية التي تشترك مع $∠ABC$ بالقوس.',
              answer: '∠AOC',
              mark: 5,
              tag: 'method',
              why: '$∠ABC$ تحصر القوس $AC$ ، والمركزية التي تحصره رأسها $O$',
              result: '$∠AOC = 2 × 32° = 64°$',
              explain: {
                kind: 'figure',
                figure: F40t,
                steps: [
                  { text: '$∠ABC$ محيطية تحصر القوس $AC$', hl: ['∠ABC'] },
                  { text: 'المركزية التي تحصر القوس نفسه: $∠AOC$', hl: ['OA', 'OC'] },
                  { text: 'المحيطية نصف المركزية، إذن $∠AOC = 2 × 32° = 64°$', hl: ['∠AOC'] },
                ],
                result: '$∠AOC = 64°$',
              },
            },
            {
              q: 'اكبس الزاوية المحيطية الأخرى التي تشترك مع $∠ABC$ بالقوس.',
              answer: '∠ADC',
              mark: 5,
              tag: 'method',
              why: 'قياسا زاويتين محيطيتين مشتركتين بالقوس متساويان.',
              result: '$∠ADC = ∠ABC = 32°$',
              explain: {
                kind: 'figure',
                figure: F40t,
                steps: [
                  { text: '$∠ADC$ رأسها $D$ على الدائرة وتحصر القوس $AC$ أيضاً.', hl: ['∠ADC'] },
                  { text: 'محيطيتان مشتركتان بالقوس $AC$ ، فهما متساويتان.', hl: ['∠ABC', '∠ADC'] },
                ],
                result: '$∠ADC = 32°$',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'نشاط 2: المستقيم المماس لدائرة',
      page: '41',
      hint: 'مماس: نقطة مشتركة واحدة، قاطع: نقطتان، خارج الدائرة: ولا نقطة',
      items: [
        {
          kind: 'complete',
          page: 41,
          q: 'دائرة مركزها $O$ ونصف قطرها $2 cm$ ، و $[AB]$ قطر فيها. أكمل:',
          lines: [
            ['المستقيم $(d₁)$ العمودي على $(AB)$ ويبعد $3 cm$ عن $O$ ', { blank: 0 }],
            ['المستقيم $(d₂)$ العمودي على $(AB)$ ويبعد $0.5 cm$ عن $O$ ', { blank: 1 }],
            ['المستقيم $(d)$ العمودي على $(AB)$ في النقطة $B$ ', { blank: 2 }],
          ],
          tiles: ['يقع خارج الدائرة', 'قاطع للدائرة', 'مماس للدائرة', 'قطر في الدائرة'],
          blanks: [
            { answer: 'يقع خارج الدائرة', mark: 4, why: 'بعده عن المركز $3 > 2$ ، فلا يشترك مع الدائرة بأية نقطة.', explain: { kind: 'lines', lines: ['بعد $(d₁)$ عن $O$ هو $3 cm$', '$3 > 2$ (نصف القطر)', 'لا نقاط مشتركة: يقع خارج الدائرة'] } },
            { answer: 'قاطع للدائرة', mark: 3, why: 'بعده عن المركز $0.5 < 2$ ، فيشترك مع الدائرة بنقطتين.', explain: { kind: 'lines', lines: ['بعد $(d₂)$ عن $O$ هو $0.5 cm$', '$0.5 < 2$', 'نقطتان مشتركتان: قاطع'] } },
            { answer: 'مماس للدائرة', mark: 3, why: 'يعامد نصف القطر $[OB]$ في $B$ ، فيشترك مع الدائرة بالنقطة $B$ فقط.', explain: { kind: 'lines', lines: ['بعد $(d)$ عن $O$ هو $OB = 2 cm$ = نصف القطر', 'يشترك مع الدائرة بالنقطة $B$ فقط', '$(d)$ مماس، و $B$ نقطة التماس'] } },
          ],
        },
        {
          kind: 'tf',
          page: 41,
          q: 'من نقطة $M$ خارج دائرة مركزها $O$ رسمنا مماسين للدائرة في النقطتين $A$ و $B$ ، فيكون $MA = MB$',
          answer: true,
          why: 'المثلثان $AMO$ و $BMO$ طبوقان، فـ $MA = MB$',
          explain: { kind: 'lines', lines: ['$OA = OB$ (نصفا قطر)، و $[OM]$ مشترك', '$∠OAM = ∠OBM = 90°$ (المماس يعامد نصف القطر)', 'المثلثان $AMO$ و $BMO$ طبوقان', '$MA = MB$'] },
        },
      ],
    },
    {
      title: 'نشاط 3: الوضع النسبي لدائرتين',
      page: '42 – 43',
      hint: 'قارن بُعد المركزين مع مجموع نصفي القطرين والفرق بينهما',
      items: [
        {
          kind: 'mcq',
          page: 42,
          q: 'في الشكل المجاور دائرتان مركزاهما $O′$ و $O$ ونصفا قطريهما $R′$ و $R$ ، وهما متماستان خارجاً. أي العلاقات صحيحة؟',
          figure: {
            points: [
              { id: 'P', x: 0, y: 0, label: 'O′', at: 'n' },
              { id: 'O', x: 4, y: 0, at: 'n' },
            ],
            circles: [{ center: 'P', r: 3 }, { center: 'O', r: 1 }],
            segments: [{ from: 'P', to: 'O' }],
          },
          options: ['$OO′ = R + R′$', '$OO′ = R′ − R$', '$OO′ > R + R′$', '$OO′ < R′ − R$'],
          answer: 0,
          why: 'الدائرتان متماستان خارجاً إذا كان $OO′ = R + R′$',
          explain: { kind: 'lines', lines: ['نقطة التماس تقع على $[OO′]$', '$OO′ = R′ + R$'] },
        },
        {
          kind: 'complete',
          page: 43,
          q: 'أكمل حسب مستقيم الأعداد الذي يمثل قيم الطول $OO′$ (حيث $R < R′$):',
          lines: [
            ['متماستان خارجاً: $OO′$ ', { blank: 0 }, ' $R′ + R$'],
            ['متباعدتان خارجاً: $OO′$ ', { blank: 1 }, ' $R′ + R$'],
            ['متماستان داخلاً: $OO′ = $', { blank: 2 }],
            ['متباعدتان داخلاً: $OO′$ ', { blank: 3 }, ' $R′ − R$'],
          ],
          tiles: ['$=$', '$>$', '$<$', '$R′ − R$', '$R′ + R$'],
          blanks: [
            { answer: '$=$', mark: 3, why: 'نقطة التماس على $[OO′]$', explain: { kind: 'lines', lines: ['$OO′ = R′ + R$'] } },
            { answer: '$>$', mark: 2, why: 'المركزان أبعد من مجموع نصفي القطرين.', explain: { kind: 'lines', lines: ['$OO′ > R′ + R$'] } },
            { answer: '$R′ − R$', mark: 3, why: 'الصغيرة داخل الكبيرة وتمسها من الداخل.', explain: { kind: 'lines', lines: ['$OO′ = R′ − R$'] } },
            { answer: '$<$', mark: 2, why: 'الصغيرة داخل الكبيرة ولا تمسها.', explain: { kind: 'lines', lines: ['$OO′ < R′ − R$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 43,
          q: 'متى تكون الدائرتان متقاطعتين؟',
          options: ['$R′ − R < OO′ < R′ + R$', '$OO′ = R′ + R$', '$OO′ > R′ + R$', '$OO′ < R′ − R$'],
          answer: 0,
          why: 'المتقاطعتان بين حالتي التماس الداخلي والخارجي على مستقيم الأعداد.',
          explain: { kind: 'lines', lines: ['$OO′ < R′ − R$ : متباعدتان داخلاً', '$OO′ > R′ + R$ : متباعدتان خارجاً', 'بينهما تماماً: $R′ − R < OO′ < R′ + R$ متقاطعتان'] },
        },
      ],
    },
    {
      title: 'تعلّم: الزاوية المحيطية والزاوية المركزية',
      page: '43 – 44',
      hint: 'المحيطية نصف المركزية المشتركة معها بالقوس',
      items: [
        {
          kind: 'pick',
          page: 43,
          q: 'في الشكل المرافق: دائرة مركزها $O$ ، و $A$ و $B$ و $M$ و $N$ نقاط منها.',
          figure: F43,
          tasks: [
            {
              q: 'اكبس الزاوية المركزية التي تشترك مع $∠AMB$ بالقوس $AB$',
              answer: '∠AOB',
              mark: 5,
              why: 'قياس الزاوية المحيطية يساوي نصف قياس المركزية المشتركة معها بالقوس.',
              result: '$∠AMB = 1/2 ∠AOB$',
              explain: {
                kind: 'figure',
                figure: F43,
                steps: [
                  { text: '$∠AMB$ تحصر القوس $AB$ الذي لا يضم $M$', hl: ['∠AMB'] },
                  { text: 'المركزية التي تحصر القوس نفسه رأسها $O$', hl: ['∠AOB'] },
                ],
                result: '$∠AMB = 1/2 ∠AOB$',
              },
            },
            {
              q: 'اكبس زاوية محيطية أخرى تحصر القوس $AB$',
              answer: '∠ANB',
              mark: 5,
              why: 'قياسا زاويتين محيطيتين مشتركتين بالقوس متساويان.',
              result: '$∠AMB = ∠ANB$',
              explain: {
                kind: 'figure',
                figure: F43,
                steps: [
                  { text: 'رأس $∠ANB$ على الدائرة، وتحصر القوس $AB$', hl: ['∠ANB'] },
                  { text: 'كلتاهما نصف $∠AOB$', hl: ['∠AMB', '∠ANB', '∠AOB'] },
                ],
                result: '$∠AMB = ∠ANB$',
              },
            },
          ],
        },
        {
          kind: 'tf',
          page: 43,
          q: 'قياس الزاوية المحيطية في دائرة يساوي قياس الزاوية المركزية المشتركة معها بالقوس.',
          answer: false,
          why: 'قياس المحيطية يساوي نصف قياس المركزية المشتركة معها بالقوس.',
          explain: {
            kind: 'figure',
            figure: F43,
            steps: [
              { text: '$∠AMB$ و $∠AOB$ مشتركتان بالقوس $AB$', hl: ['∠AMB', '∠AOB'] },
              { text: 'المحيطية نصف المركزية: $∠AMB = 1/2 ∠AOB$' },
            ],
            result: 'العبارة غلط.',
          },
        },
        {
          kind: 'complete',
          page: 43,
          q: 'أكمل:',
          lines: [
            ['الزاوية المركزية تقاس ', { blank: 0 }],
            ['والزاوية المحيطية تقاس ', { blank: 1 }],
          ],
          tiles: ['بالقوس المقابل لها', 'بنصف القوس المقابل لها', 'بضعف القوس المقابل لها'],
          blanks: [
            { answer: 'بالقوس المقابل لها', mark: 5, why: 'نرمز إلى قياس المركزية $∠BOC$ بقياس القوس $BC$', explain: { kind: 'lines', lines: ['$∠BOC = $ القوس $BC$'] } },
            { answer: 'بنصف القوس المقابل لها', mark: 5, why: 'المحيطية نصف المركزية المشتركة معها بالقوس.', explain: { kind: 'lines', lines: ['$∠BAC = 1/2 ∠BOC$', '$∠BAC = 1/2$ القوس $BC$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 43,
          exam: { year: 2019, q: 'س1' },
          q: 'دائرة مركزها $O$ ، $BC$ قوس منها قياسه $40°$ فإن قياس الزاوية المركزية $∠BOC$ يساوي:',
          options: ['$20°$', '$40°$', '$80°$'],
          answer: 1,
          why: 'الزاوية المركزية تقاس بالقوس المقابل لها.',
          explain: { kind: 'lines', lines: ['$∠BOC = $ القوس $BC$', '$∠BOC = 40°$', '($20°$ هو قياس محيطية تقابل هذا القوس)'] },
        },
        {
          kind: 'mcq',
          page: 44,
          q: 'في الشكل المرافق $AB = CD$ ، إذن:',
          figure: F44,
          options: ['القوس $AB$ = القوس $CD$', 'القوس $AB$ = ضعف القوس $CD$', '$∠AOB = 1/2 ∠COD$', '$∠AOB + ∠COD = 180°$'],
          answer: 0,
          why: 'الوتران المتساويان في دائرة يحددان قوسين متساويين.',
          explain: {
            kind: 'figure',
            figure: F44,
            steps: [
              { text: 'الوتران $[AB]$ و $[CD]$ متساويان.', hl: ['AB', 'CD'] },
              { text: 'فيحددان قوسين متساويين، ومن ثم $∠AOB = ∠COD$', hl: ['∠AOB', '∠COD'] },
            ],
            result: 'القوس $AB$ = القوس $CD$',
          },
        },
        {
          kind: 'tf',
          page: 44,
          q: 'المستقيم المار من مركز دائرة ويعامد وتراً فيها يمر من منتصف ذلك الوتر.',
          answer: true,
          why: 'المستقيم المار من مركز دائرة ويعامد وتراً فيها يمر من منتصف ذلك الوتر، وكذلك المستقيم المار من مركز دائرة ومن منتصف وتر فيها يعامد ذلك الوتر.',
          explain: { kind: 'lines', lines: ['$OB = OC$ (نصفا قطر)، فالمثلث $OBC$ متساوي الساقين', 'العمود من $O$ على الوتر $[BC]$ يقسمه نصفين'] },
        },
      ],
    },
    {
      title: 'تعلّم: المماس والزاوية المماسية',
      page: '44 – 45',
      hint: 'المماس يعامد نصف القطر، والمماسية نصف القوس الذي تقابله',
      items: [
        {
          kind: 'mcq',
          page: 44,
          q: 'مماس الدائرة التي مركزها $O$ في نقطة $A$ منها هو المستقيم المرسوم من $A$ و:',
          options: ['العمودي على $(OA)$', 'الموازي لـ $(OA)$', 'المار من $O$', 'العمودي على $(OA)$ في $O$'],
          answer: 0,
          why: 'مماس الدائرة في $A$ يعامد نصف القطر $[OA]$',
          explain: { kind: 'lines', lines: ['المماس يشترك مع الدائرة بنقطة واحدة $A$', 'وهو عمودي على نصف القطر $[OA]$ في $A$'] },
        },
        {
          kind: 'tf',
          page: 44,
          q: 'بعد مركز الدائرة عن مماس لها يساوي قطرها.',
          answer: false,
          why: 'بعد مركز الدائرة عن مماس لها يساوي نصف قطرها.',
          explain: { kind: 'lines', lines: ['المماس في $A$ عمودي على $[OA]$', 'بعد $O$ عن المماس $= OA$ = نصف القطر'] },
        },
        {
          kind: 'pick',
          page: 45,
          q: 'في الشكل المرافق دائرة مركزها $O$ ، و $(BE)$ مماس لها في $B$ ، و $∠COB = 100°$',
          figure: F45,
          tasks: [
            {
              q: 'اكبس الزاوية المماسية.',
              answer: '∠CBE',
              mark: 4,
              why: 'رأسها على الدائرة، وأحد ضلعيها وتر والآخر مماس.',
              result: '$∠CBE$ مماسية تقابل القوس $BC$',
              explain: {
                kind: 'figure',
                figure: F45,
                steps: [
                  { text: 'رأسها $B$ على الدائرة.', hl: ['B'] },
                  { text: 'ضلع وتر $[BC]$ وضلع على المماس $(BE)$', hl: ['CB', 'BE'] },
                ],
                result: '$∠CBE$ زاوية مماسية',
                hl: ['∠CBE'],
              },
            },
            {
              q: 'اكبس الزاوية المحيطية التي تشترك معها بالقوس $BC$',
              answer: '∠CAB',
              mark: 3,
              why: 'تعامل الزاوية المماسية معاملة المحيطية من حيث القياس.',
              result: '$∠CBE = ∠CAB$',
              explain: {
                kind: 'figure',
                figure: F45,
                steps: [{ text: 'رأس $∠CAB$ على الدائرة، وتحصر القوس $BC$', hl: ['∠CAB'] }],
                result: '$∠CBE = ∠CAB$',
              },
            },
            {
              q: 'اكبس الزاوية المركزية التي تشترك معهما بالقوس $BC$',
              answer: '∠COB',
              mark: 3,
              why: 'الزاوية المركزية تقاس بالقوس المقابل لها.',
              result: '$∠CBE = ∠CAB = 1/2 ∠COB = 50°$',
              explain: {
                kind: 'figure',
                figure: F45,
                steps: [
                  { text: '$∠COB = 100°$ ، إذن القوس $BC = 100°$', hl: ['∠COB'] },
                  { text: '$∠CBE = ∠CAB = 1/2 × 100° = 50°$', hl: ['∠CBE', '∠CAB'] },
                ],
                result: '$∠CBE = ∠CAB = 50°$',
              },
            },
          ],
        },
        {
          kind: 'pick',
          page: 45,
          exam: { year: 2020, q: 'المسألة الثانية' },
          q: 'في الشكل المجاور: لدينا دائرة مركزها $O$ وقطرها $[CB]$ والمستقيم $(AC)$ مماس للدائرة في النقطة $C$\nبيّن أن قياس الزاوية $∠ACD$ يساوي قياس الزاوية $∠CBD$',
          figure: F2020,
          tasks: [
            {
              q: 'اكبس الزاوية المماسية التي رأسها $C$',
              answer: '∠ACD',
              mark: 5,
              why: 'ضلعها $[CD]$ وتر، وضلعها $(CA)$ مماس.',
              result: '$∠ACD$ مماسية تقابل القوس $CD$',
              explain: {
                kind: 'figure',
                figure: F2020,
                steps: [
                  { text: '$(AC)$ مماس في $C$ ، و $[CD]$ وتر.', hl: ['AC', 'CD'] },
                  { text: 'فالزاوية بينهما مماسية تقابل القوس $CD$', hl: ['∠ACD'] },
                ],
                result: '$∠ACD$ مماسية',
              },
            },
            {
              q: 'اكبس الزاوية المحيطية التي تقابل القوس $CD$ نفسه.',
              answer: '∠CBD',
              mark: 5,
              why: 'المماسية والمحيطية اللتان تحصران القوس نفسه متساويتان.',
              result: '$∠ACD = ∠CBD$ (مماسية ومحيطية تحصران القوس $CD$)',
              explain: {
                kind: 'figure',
                figure: F2020,
                steps: [
                  { text: 'رأس $∠CBD$ على الدائرة، وتحصر القوس $CD$', hl: ['∠CBD'] },
                  { text: 'المماسية تقاس بنصف القوس، والمحيطية كذلك.', hl: ['∠ACD', '∠CBD'] },
                ],
                result: '$∠ACD = ∠CBD = 1/2$ القوس $CD$',
              },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 45,
          exam: { year: 2023, q: 'التمرين الثاني' },
          q: 'في الشكل المرسوم جانباً: $ADE$ مثلث متساوي الأضلاع طول ضلعه $3$ ، مرسوم في دائرة مركزها $O$ ، وليكن $(CD)$ و $(CE)$ مماسين للدائرة.\n(من الطلب الأول: $∠DOE = 120°$ ، والقوس $DE = 120°$)',
          figure: F2023,
          parts: [
            {
              q: 'احسب قياسات زوايا المثلث $DEC$',
              steps: [
                {
                  q: 'الزاوية $∠CDE$ هي:',
                  choices: ['مماسية تقابل القوس $DE$', 'محيطية تقابل القوس $DE$', 'مركزية تقابل القوس $DE$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'رأسها على الدائرة، وأحد ضلعيها وتر والآخر مماس.',
                  explain: {
                    kind: 'figure',
                    figure: F2023,
                    steps: [
                      { text: '$(CD)$ مماس في $D$ ، و $[DE]$ وتر.', hl: ['CD', 'DE'] },
                      { text: 'فالزاوية $∠CDE$ مماسية.', hl: ['∠CDE'] },
                    ],
                    result: 'الزاوية المماسية تقاس بنصف القوس الذي تقابله.',
                  },
                },
                {
                  q: '$∠CDE = $',
                  choices: ['$60°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'الزاوية المماسية تقاس بنصف القوس الذي تقابله.',
                  explain: {
                    kind: 'figure',
                    figure: F2023,
                    steps: [
                      { text: 'القوس $DE = ∠DOE = 120°$', hl: ['∠DOE'] },
                      { text: '$∠CDE = 1/2 × 120° = 60°$', hl: ['∠CDE'] },
                    ],
                    result: '$∠CDE = 60°$',
                  },
                },
                {
                  q: '$∠CED = $',
                  choices: ['$60°$', '$120°$', '$90°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مماسية أخرى تقابل القوس $DE$ نفسه.',
                  explain: {
                    kind: 'figure',
                    figure: F2023,
                    steps: [{ text: '$∠CED$ مماسية تقابل القوس $DE$', hl: ['∠CED'] }, { text: '$∠CED = 1/2 × 120° = 60°$' }],
                    result: '$∠CED = 60°$',
                  },
                },
                {
                  q: '$∠DCE = $',
                  choices: ['$60°$', '$120°$', '$240°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مجموع قياسات زوايا المثلث $180°$',
                  explain: {
                    kind: 'figure',
                    figure: F2023,
                    steps: [{ text: '$∠DCE = 180° − (60° + 60°)$', hl: ['∠DCE'] }, { text: '$∠DCE = 60°$' }],
                    result: 'المثلث $DEC$ متساوي الأضلاع.',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'اكتساب معارف: كيف يتم التعامل مع الزوايا المحيطية والزوايا المركزية؟',
      page: '45',
      hint: 'نبحث عن القوس المقابل، ثم عن المركزية أو المحيطية المقابلة له',
      items: [
        {
          kind: 'pick',
          page: 45,
          q: 'مثال: $A$ و $B$ و $C$ و $M$ تنتمي إلى دائرة مركزها $O$ ، $∠BMC = 31°$ و $∠AOB = 84°$',
          figure: F45m,
          tasks: [
            {
              q: 'لحساب $∠ACB$: اكبس الزاوية المركزية التي تقابل القوس نفسه.',
              answer: '∠AOB',
              mark: 5,
              why: '$∠ACB$ و $∠AOB$ مشتركتان بالقوس $AB$',
              result: '$∠ACB = 1/2 ∠AOB$',
              explain: {
                kind: 'figure',
                figure: F45m,
                steps: [
                  { text: '$∠ACB$ تقابل القوس $AB$', hl: ['∠ACB'] },
                  { text: 'المركزية المقابلة للقوس $AB$ هي $∠AOB$', hl: ['∠AOB'] },
                ],
                result: '$∠ACB = 1/2 ∠AOB$',
              },
            },
            {
              q: 'لحساب $∠BAC$: اكبس الزاوية المحيطية التي تقابل القوس نفسه.',
              answer: '∠BMC',
              mark: 5,
              why: '$∠BAC$ و $∠BMC$ محيطيتان مشتركتان بالقوس $BC$',
              result: '$∠BAC = ∠BMC$',
              explain: {
                kind: 'figure',
                figure: F45m,
                steps: [
                  { text: '$∠BAC$ تقابل القوس $BC$', hl: ['∠BAC'] },
                  { text: 'و $∠BMC$ تقابل القوس $BC$ أيضاً.', hl: ['∠BMC'] },
                ],
                result: '$∠BAC = ∠BMC$',
              },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 45,
          q: '$A$ و $B$ و $C$ و $M$ تنتمي إلى دائرة مركزها $O$ ، $∠BMC = 31°$ و $∠AOB = 84°$\nاحسب قياسات زوايا المثلث $ABC$',
          figure: F45m,
          parts: [
            {
              q: 'احسب $∠ACB$',
              steps: [
                {
                  q: 'المحيطية $∠ACB$ والمركزية $∠AOB$ مشتركتان بالقوس $AB$ ، إذن:',
                  choices: ['$∠ACB = 1/2 ∠AOB$', '$∠ACB = ∠AOB$', '$∠ACB = 2∠AOB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'قياس المحيطية نصف قياس المركزية المشتركة معها بالقوس.',
                  explain: { kind: 'figure', figure: F45m, steps: [{ text: 'القوس $AB$ تقابله $∠ACB$ و $∠AOB$', hl: ['∠ACB', '∠AOB'] }], result: '$∠ACB = 1/2 ∠AOB$' },
                },
                {
                  q: '$∠ACB = $',
                  choices: ['$42°$', '$84°$', '$168°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠ACB = 1/2 × 84°$', '$∠ACB = 42°$'] },
                },
              ],
            },
            {
              q: 'احسب $∠BAC$',
              steps: [
                {
                  q: 'المحيطيتان $∠BAC$ و $∠BMC$ مشتركتان بالقوس $BC$ ، إذن:',
                  choices: ['$∠BAC = ∠BMC$', '$∠BAC = 2∠BMC$', '$∠BAC = 1/2 ∠BMC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'قياسا زاويتين محيطيتين مشتركتين بالقوس متساويان.',
                  explain: { kind: 'figure', figure: F45m, steps: [{ text: 'القوس $BC$ تقابله $∠BAC$ و $∠BMC$', hl: ['∠BAC', '∠BMC'] }], result: '$∠BAC = ∠BMC$' },
                },
                {
                  q: '$∠BAC = $',
                  choices: ['$31°$', '$62°$', '$15.5°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠BAC = ∠BMC = 31°$'] },
                },
              ],
            },
            {
              q: 'احسب $∠ABC$',
              steps: [
                {
                  q: 'نعلم أن مجموع قياسات زوايا المثلث $180°$ ، إذن:',
                  choices: ['$∠ABC + 42° + 31° = 180°$', '$∠ABC + 42° + 31° = 360°$', '$∠ABC = 42° + 31°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$∠ABC + ∠BCA + ∠CAB = 180°$', '$∠ABC + 42° + 31° = 180°$'] },
                },
                {
                  q: '$∠ABC = $',
                  choices: ['$107°$', '$73°$', '$287°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠ABC + 73° = 180°$', '$∠ABC = 180° − 73°$', '$∠ABC = 107°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 43,
          exam: { year: 2019, q: 'التمرين الثالث' },
          q: 'في الشكل المجاور، الدائرة $C$ مركزها $O$ ، فيها $∠KLJ = 50°$ ، و $I$ منتصف القوس $KJ$ (الذي لا يحوي $L$).',
          figure: FRD,
          parts: [
            {
              q: 'احسب قياس القوس $KJ$ وقياس الزاوية $∠IOJ$',
              steps: [
                {
                  q: 'المحيطية $∠KLJ$ تقابل القوس $KJ$ ، إذن القوس $KJ$ = ',
                  choices: ['$2 × 50° = 100°$', '$1/2 × 50° = 25°$', '$50°$', '$180° − 50° = 130°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                  explain: {
                    kind: 'figure',
                    figure: FRD,
                    steps: [
                      { text: '$∠KLJ$ محيطية تقابل القوس $KJ$', hl: ['∠KLJ'] },
                      { text: '$∠KLJ = 1/2$ القوس $KJ$' },
                    ],
                    result: 'القوس $KJ = 2 × 50° = 100°$',
                  },
                },
                {
                  q: '$∠IOJ = $',
                  choices: ['$50°$', '$100°$', '$25°$', '$130°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$I$ منتصف القوس $KJ$ ، والمركزية تقاس بالقوس المقابل لها.',
                  explain: {
                    kind: 'figure',
                    figure: FRD,
                    steps: [
                      { text: '$I$ منتصف القوس $KJ$: القوس $IJ = 1/2 × 100° = 50°$', hl: ['I'] },
                      { text: '$∠IOJ$ مركزية تقابل القوس $IJ$', hl: ['∠IOJ'] },
                    ],
                    result: '$∠IOJ = 50°$',
                  },
                },
              ],
            },
            {
              q: 'احسب قياسات زوايا المثلث $KIJ$',
              steps: [
                {
                  q: '$∠IKJ = $',
                  choices: ['$25°$', '$50°$', '$100°$', '$130°$'],
                  answer: 0,
                  mark: 10,
                  why: 'محيطية تقابل القوس $IJ$ الذي قياسه $50°$',
                  explain: {
                    kind: 'figure',
                    figure: FRD,
                    steps: [
                      { text: '$∠IKJ$ محيطية تقابل القوس $IJ = 50°$', hl: ['∠JKI'] },
                      { text: '$∠IKJ = 1/2 × 50°$' },
                    ],
                    result: '$∠IKJ = 25°$',
                  },
                },
                {
                  q: '$∠IJK = $',
                  choices: ['$25°$', '$50°$', '$65°$', '$130°$'],
                  answer: 0,
                  mark: 10,
                  why: 'محيطية تقابل القوس $KI$ الذي قياسه $50°$',
                  explain: {
                    kind: 'figure',
                    figure: FRD,
                    steps: [
                      { text: '$∠IJK$ محيطية تقابل القوس $KI = 50°$', hl: ['∠IJK'] },
                      { text: '$∠IJK = 1/2 × 50°$' },
                    ],
                    result: '$∠IJK = 25°$',
                  },
                },
                {
                  q: '$∠KIJ = $',
                  choices: ['$130°$', '$50°$', '$100°$', '$155°$'],
                  answer: 0,
                  mark: 10,
                  why: 'مجموع قياسات زوايا المثلث $180°$',
                  explain: {
                    kind: 'figure',
                    figure: FRD,
                    steps: [{ text: '$∠KIJ = 180° − (25° + 25°)$', hl: ['∠KIJ'] }],
                    result: '$∠KIJ = 130°$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 43,
          exam: { year: 2026, q: 'التمرين الثاني' },
          q: '$C$ دائرة قطرها $AB = 10$ ولتكن النقطتان $M$ و $N$ من الدائرة بحيث $BM = 5$\n(من الطلب الثاني بالنسب المثلثية: $cos ∠MBA = 5/10$ ، إذن $∠MBA = 60°$)',
          figure: F2026,
          parts: [
            {
              q: 'تحقّق أن المثلث $AMB$ قائم الزاوية.',
              steps: [
                {
                  q: 'المثلث $AMB$ قائم في $M$ لأن:',
                  choices: ['$∠AMB$ محيطية تحصر نصف دائرة', '$∠AMB$ مركزية تحصر نصف دائرة', '$BM = 1/2 AB$ فقط', '$∠AMB$ محيطية تحصر القوس $MB$'],
                  answer: 0,
                  mark: 20,
                  tag: 'method',
                  why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                  explain: {
                    kind: 'figure',
                    figure: F2026,
                    steps: [
                      { text: '$[AB]$ قطر، و $M$ على الدائرة.', hl: ['AB', 'M'] },
                      { text: '$∠AMB$ محيطية تقابل نصف الدائرة، فهي نصف $180°$', hl: ['∠AMB'] },
                    ],
                    result: '$∠AMB = 90°$ ، فالمثلث $AMB$ قائم في $M$',
                  },
                },
              ],
            },
            {
              q: 'استنتج قياس الزاوية $∠ANM$ وقياس القوس $MB$',
              steps: [
                {
                  q: 'الزاويتان $∠ANM$ و $∠ABM$:',
                  choices: ['محيطيتان تحصران القوس $AM$ ، فهما متساويتان', 'مركزية ومحيطية، فـ $∠ANM = 2∠ABM$', 'متكاملتان', 'محيطيتان تحصران القوس $MB$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'قياسا زاويتين محيطيتين مشتركتين بالقوس متساويان.',
                  explain: {
                    kind: 'figure',
                    figure: F2026,
                    steps: [
                      { text: '$∠ANM$ رأسها $N$ على الدائرة وتحصر القوس $AM$', hl: ['∠ANM'] },
                      { text: '$∠ABM$ تحصر القوس $AM$ نفسه.', hl: ['∠MBA'] },
                    ],
                    result: '$∠ANM = ∠ABM$',
                  },
                },
                {
                  q: '$∠ANM = $',
                  choices: ['$60°$', '$30°$', '$120°$', '$90°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠ANM = ∠ABM$', '$∠ANM = 60°$'] },
                },
                {
                  q: 'لحساب القوس $MB$ نستعمل المحيطية $∠MAB$ التي تقابله:',
                  choices: ['$∠MAB = 180° − (90° + 60°) = 30°$ ، والقوس $MB = 2 × 30°$', 'القوس $MB = 2 × ∠MBA = 120°$', 'القوس $MB = 1/2 × 30°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                  explain: {
                    kind: 'figure',
                    figure: F2026,
                    steps: [
                      { text: 'في المثلث $AMB$: $∠MAB = 180° − (90° + 60°) = 30°$', hl: ['AM', 'AB'] },
                      { text: '$∠MAB$ محيطية تقابل القوس $MB$ ، فالقوس ضعفها.', hl: ['MB'] },
                    ],
                    result: 'القوس $MB = 2 × 30°$',
                  },
                },
                {
                  q: 'القوس $MB = $',
                  choices: ['$60°$', '$30°$', '$15°$', '$120°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['القوس $MB = 2 × 30°$', 'القوس $MB = 60°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 43,
          exam: { year: 2023, q: 'المسألة الثانية' },
          q: 'نصف دائرة مركزها $O$ ، قطرها $[AB]$ طوله $8$ ، فيها القوس $AN$ = $2 ×$ القوس $NB$',
          parts: [
            {
              q: 'احسب قياس القوس $NB$ وقياس الزاوية $∠NAB$',
              steps: [
                {
                  q: 'قياس نصف الدائرة $180°$ ، إذن:',
                  choices: ['$2x + x = 180°$ حيث $x$ = القوس $NB$', '$2x + x = 360°$ حيث $x$ = القوس $NB$', '$2x = 180°$ حيث $x$ = القوس $NB$'],
                  answer: 0,
                  mark: 12,
                  tag: 'method',
                  why: 'القوسان $AN$ و $NB$ يكوّنان نصف الدائرة.',
                  explain: { kind: 'lines', lines: ['القوس $AN$ + القوس $NB = 180°$', '$2x + x = 180°$', '$3x = 180°$'] },
                },
                {
                  q: 'القوس $NB = $',
                  choices: ['$60°$', '$90°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 12,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$3x = 180°$', '$x = 60°$', 'القوس $NB = 60°$'] },
                },
                {
                  q: '$∠NAB = $',
                  choices: ['$30°$', '$60°$', '$120°$', '$90°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                  explain: { kind: 'lines', lines: ['$∠NAB$ محيطية تقابل القوس $NB$', '$∠NAB = 1/2 × 60°$', '$∠NAB = 30°$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '46',
      hint: 'انظر إلى رأس الزاوية: في المركز، على الدائرة، أم غير ذلك؟',
      items: [
        {
          kind: 'mcq',
          page: 46,
          q: 'الشكل ①: $O$ مركز الدائرة. الزاوية المشار إليها:',
          figure: CHK1,
          options: ['مركزية', 'محيطية', 'ليست مركزية وليست محيطية'],
          answer: 0,
          why: 'رأسها مركز الدائرة.',
          explain: { kind: 'figure', figure: CHK1, steps: [{ text: 'رأس الزاوية هو المركز $O$', hl: ['∠PVQ'] }], result: 'زاوية مركزية.' },
        },
        {
          kind: 'mcq',
          page: 46,
          q: 'الشكل ②: $O$ مركز الدائرة. الزاوية المشار إليها:',
          figure: CHK2,
          options: ['مركزية', 'محيطية', 'ليست مركزية وليست محيطية'],
          answer: 2,
          why: 'رأسها داخل الدائرة، لا في المركز ولا على الدائرة.',
          explain: { kind: 'figure', figure: CHK2, steps: [{ text: 'رأس الزاوية داخل الدائرة وليس عليها.', hl: ['∠PVQ'] }, { text: 'وليس هو المركز $O$' }], result: 'ليست مركزية وليست محيطية.' },
        },
        {
          kind: 'mcq',
          page: 46,
          q: 'الشكل ③: $O$ مركز الدائرة. الزاوية المشار إليها:',
          figure: CHK3,
          options: ['مركزية', 'محيطية', 'ليست مركزية وليست محيطية'],
          answer: 2,
          why: 'رأسها خارج الدائرة.',
          explain: { kind: 'figure', figure: CHK3, steps: [{ text: 'رأس الزاوية خارج الدائرة.', hl: ['∠PVQ'] }], result: 'ليست مركزية وليست محيطية.' },
        },
        {
          kind: 'mcq',
          page: 46,
          q: 'الشكل ④: $O$ مركز الدائرة. الزاوية المشار إليها:',
          figure: CHK4,
          options: ['مركزية', 'محيطية', 'ليست مركزية وليست محيطية'],
          answer: 1,
          why: 'رأسها على الدائرة وضلعاها وتران.',
          explain: { kind: 'figure', figure: CHK4, steps: [{ text: 'رأس الزاوية على الدائرة، وضلعاها وتران.', hl: ['∠PVQ'] }], result: 'زاوية محيطية.' },
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '46',
      hint: 'حدّد القوس الذي تقابله كل زاوية قبل الحساب',
      items: [
        {
          kind: 'pick',
          page: 46,
          q: '① $A$ و $B$ و $C$ و $D$ و $E$ نقاط من دائرة مركزها $O$',
          figure: T1,
          tasks: [
            {
              q: 'اكبس زاوية محيطية أخرى تقابل القوس الذي تقابله $∠ABC$',
              answer: '∠ADC',
              mark: 10,
              why: '$D$ على القوس نفسه الذي عليه $B$ ، فـ $∠ADC$ تقابل القوس $AC$ الذي لا يضم $B$',
              result: '$∠ADC$ و $∠ABC$ تقابلان القوس نفسه.',
              explain: {
                kind: 'figure',
                figure: T1,
                steps: [
                  { text: '$∠ABC$ تقابل القوس $AC$ الذي لا يضم $B$ (عليه $E$)', hl: ['∠ABC', 'E'] },
                  { text: 'فرأس المحيطية الأخرى يجب أن يكون على القوس الآخر، مثل $D$', hl: ['D'] },
                  { text: 'أما $∠AEC$ فرأسها على القوس المقابل نفسه، فلا تقابله.', hl: ['∠AEC'] },
                ],
                result: '$∠ADC$',
                hl: ['∠ADC'],
              },
            },
          ],
        },
        {
          kind: 'tf',
          page: 46,
          q: 'في الشكل المجاور، الزاوية المحيطية $∠AEC$ تقابل القوس نفسه الذي تقابله $∠ABC$',
          figure: T1,
          answer: false,
          why: '$E$ تقع على القوس $AC$ الذي تقابله $∠ABC$ ، فـ $∠AEC$ تقابل القوس الآخر الذي يضم $B$',
          explain: {
            kind: 'figure',
            figure: T1,
            steps: [
              { text: '$∠ABC$ تقابل القوس $AC$ الذي لا يضم $B$ ، وعليه النقطة $E$', hl: ['∠ABC'] },
              { text: '$∠AEC$ تقابل القوس $AC$ الذي لا يضم $E$ ، وعليه $B$ و $D$', hl: ['∠AEC'] },
            ],
            result: 'تقابلان قوسين مختلفين: العبارة غلط.',
          },
        },
        {
          kind: 'pick',
          page: 46,
          q: '① (4) في الشكل المجاور، الزاوية المركزية $∠DOE$',
          figure: T1b,
          tasks: [
            {
              q: 'اكبس الزاوية المحيطية التي تشترك مع المركزية $∠DOE$ بالقوس نفسه.',
              answer: '∠DBE',
              mark: 10,
              why: '$∠DOE$ تقابل القوس $DE$ الذي عليه $A$ ، فرأس المحيطية على القوس الآخر.',
              result: '$∠DBE = 1/2 ∠DOE$',
              explain: {
                kind: 'figure',
                figure: T1b,
                steps: [
                  { text: '$∠DOE$ تقابل القوس $DE$ الذي يمر بـ $A$', hl: ['∠DOE', 'A'] },
                  { text: '$∠DAE$ رأسها على هذا القوس نفسه، فلا تقابله.', hl: ['∠DAE'] },
                  { text: '$∠DBE$ رأسها $B$ على القوس الآخر، فتقابل القوس $DE$ نفسه.', hl: ['∠DBE'] },
                ],
                result: '$∠DBE$ (وكذلك أي زاوية رأسها $B$ أو $C$)',
              },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 46,
          q: '② $A$ و $B$ و $C$ ثلاث نقاط من دائرة مركزها $O$ ، نعلم أن $∠BAC = 65°$',
          figure: T2,
          parts: [
            {
              q: 'احسب قياس $∠BOC$',
              steps: [
                {
                  q: 'المركزية $∠BOC$ والمحيطية $∠BAC$ مشتركتان بالقوس $BC$ ، إذن:',
                  choices: ['$∠BOC = 2∠BAC$', '$∠BOC = ∠BAC$', '$∠BOC = 1/2 ∠BAC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المحيطية نصف المركزية المشتركة معها بالقوس.',
                  explain: { kind: 'figure', figure: T2, steps: [{ text: 'القوس $BC$ تقابله $∠BAC$ و $∠BOC$', hl: ['∠BAC', '∠BOC'] }], result: '$∠BOC = 2∠BAC$' },
                },
                {
                  q: '$∠BOC = $',
                  choices: ['$130°$', '$65°$', '$32.5°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠BOC = 2 × 65°$', '$∠BOC = 130°$'] },
                },
              ],
            },
            {
              q: 'احسب قياس $∠OBC$ و $∠OCB$',
              steps: [
                {
                  q: 'المثلث $OBC$:',
                  choices: ['متساوي الساقين لأن $OB = OC$ (نصفا قطر)', 'متساوي الأضلاع', 'قائم في $O$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: T2, steps: [{ text: '$OB = OC$ نصفا قطر في الدائرة.', hl: ['OB', 'OC'] }], result: 'فزاويتا القاعدة $∠OBC$ و $∠OCB$ متساويتان.' },
                },
                {
                  q: '$∠OBC = ∠OCB = $',
                  choices: ['$25°$', '$50°$', '$65°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مجموع قياسات زوايا المثلث $180°$',
                  explain: { kind: 'lines', lines: ['$∠OBC + ∠OCB = 180° − 130° = 50°$', '$∠OBC = ∠OCB = 50° ÷ 2$', '$∠OBC = ∠OCB = 25°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 46,
          q: '③ $[BC]$ قطر في دائرة مركزها $A$ ، و $E$ نقطة من هذه الدائرة تحقق $∠BAE = 120°$ ، و $(CM)$ و $(ED)$ مماسان للدائرة.',
          figure: T3,
          parts: [
            {
              q: 'احسب قياسات الزوايا $∠CAE$ و $∠CBE$ و $∠ECB$',
              steps: [
                {
                  q: '$∠CAE = $',
                  choices: ['$60°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  why: '$∠BAE$ و $∠CAE$ متجاورتان على القطر، فهما متكاملتان.',
                  explain: { kind: 'figure', figure: T3, steps: [{ text: '$[BC]$ قطر: $∠BAE + ∠CAE = 180°$', hl: ['BC'] }, { text: '$∠CAE = 180° − 120°$', hl: ['∠EAC'] }], result: '$∠CAE = 60°$' },
                },
                {
                  q: '$∠CBE = $',
                  choices: ['$30°$', '$60°$', '$120°$'],
                  answer: 0,
                  mark: 5,
                  why: 'المحيطية $∠CBE$ نصف المركزية $∠CAE$ المشتركة معها بالقوس $CE$',
                  explain: { kind: 'figure', figure: T3, steps: [{ text: '$∠CBE$ و $∠CAE$ تقابلان القوس $CE$', hl: ['∠CBE', '∠EAC'] }, { text: '$∠CBE = 1/2 × 60°$' }], result: '$∠CBE = 30°$' },
                },
                {
                  q: '$∠ECB = $',
                  choices: ['$60°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  why: 'المحيطية $∠ECB$ نصف المركزية $∠BAE$ المشتركة معها بالقوس $BE$',
                  explain: { kind: 'figure', figure: T3, steps: [{ text: '$∠ECB$ و $∠BAE$ تقابلان القوس $BE$', hl: ['∠ECB', '∠BAE'] }, { text: '$∠ECB = 1/2 × 120°$' }], result: '$∠ECB = 60°$' },
                },
              ],
            },
            {
              q: 'احسب قياس الزاوية المماسية $∠CED$ وقياس $∠BCM$',
              steps: [
                {
                  q: '$∠CED = $',
                  choices: ['$30°$', '$60°$', '$90°$'],
                  answer: 0,
                  mark: 5,
                  why: 'الزاوية المماسية تقاس بنصف القوس الذي تقابله.',
                  explain: { kind: 'figure', figure: T3, steps: [{ text: '$∠CED$ مماسية تقابل القوس $CE$ الذي قياسه $∠CAE = 60°$', hl: ['∠CED', '∠EAC'] }, { text: '$∠CED = 1/2 × 60°$' }], result: '$∠CED = 30°$' },
                },
                {
                  q: '$∠BCM = $',
                  choices: ['$90°$', '$60°$', '$180°$'],
                  answer: 0,
                  mark: 5,
                  why: 'مماس الدائرة يعامد نصف القطر في نقطة التماس.',
                  explain: { kind: 'figure', figure: T3, steps: [{ text: '$(CM)$ مماس في $C$ ، و $[AC]$ نصف قطر.', hl: ['CM'] }], result: '$∠BCM = 90°$' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
