import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثالثة: تمرينات ومسائل (ص 54 – 59).
// النصوص والأرقام والأشكال مأخوذة من صفحات الكتاب نفسها؛ النقاط على الدوائر محسوبة بـ cos/sin ومقرّبة لرقمين.
// «إجابة صحيحة واحدة على الأقل» (تمرين 2) و«موافق أو غير موافق» (تمرين 3) صارت عبارات صح/غلط.
// تمارين الإنشاء بالمسطرة والمنقلة (6 و 9) ما إلها شكل امتحاني تفاعلي، فما انحطّت.

// ——— تمرين 1 (1): الأشكال الثلاثة (① يمين متل الكتاب) ———
const T1_1: Figure = {
  points: [
    { id: 'O1', x: 6, y: 0, label: 'O', at: 'n' },
    { id: 'A1', x: 5.59, y: -1.13, label: 'A', at: 's' },
    { id: 'B1', x: 6.6, y: 1.04, label: 'B', at: 'ne' },
    { id: 'C1', x: 7.04, y: -0.6, label: 'C', at: 'se' },
    { id: 'D1', x: 4.87, y: 0.41, label: 'D', at: 'nw' },
    { id: 'O2', x: 3, y: 0, label: 'O', at: 's' },
    { id: 'A2', x: 4.13, y: 0.41, label: 'A', at: 'e' },
    { id: 'B2', x: 1.87, y: -0.41, label: 'B', at: 'w' },
    { id: 'C2', x: 3.21, y: 1.18, label: 'C', at: 'n' },
    { id: 'O3', x: 0, y: 0, label: 'O', at: 'n' },
    { id: 'A3', x: 1.2, y: 0, label: 'A', at: 'e' },
    { id: 'B3', x: -1.2, y: 0, label: 'B', at: 'w' },
    { id: 'C3', x: 0.92, y: -0.77, label: 'C', at: 'se' },
  ],
  segments: [
    { from: 'A1', to: 'B1' },
    { from: 'B1', to: 'C1' },
    { from: 'D1', to: 'A1' },
    { from: 'D1', to: 'C1' },
    { from: 'C2', to: 'B2' },
    { from: 'C2', to: 'A2', label: '3' },
    { from: 'C2', to: 'O2', label: '3' },
    { from: 'B2', to: 'A2' },
    { from: 'B3', to: 'A3' },
    { from: 'B3', to: 'C3' },
    { from: 'C3', to: 'A3' },
    { from: 'O3', to: 'C3' },
  ],
  circles: [
    { center: 'O1', r: 1.2 },
    { center: 'O2', r: 1.2 },
    { center: 'O3', r: 1.2 },
  ],
  angles: [
    { at: 'D1', from: 'A1', to: 'C1', label: '40°' },
    { at: 'C3', from: 'A3', to: 'O3', label: '70°' },
  ],
  texts: [
    { x: 6, y: -1.85, text: '①' },
    { x: 3, y: -1.85, text: '②' },
    { x: 0, y: -1.85, text: '③' },
  ],
}

/** الشكل ③ مكبّراً للشرح: B و O و A على استقامة واحدة */
const T1_3: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'A', x: 3, y: 0, at: 'e' },
    { id: 'B', x: -3, y: 0, at: 'w' },
    { id: 'C', x: 2.3, y: -1.93, at: 'se' },
  ],
  segments: [
    { from: 'B', to: 'A' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'O', to: 'C' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'C', from: 'A', to: 'O', label: '70°' },
    { at: 'A', from: 'O', to: 'C' },
    { at: 'O', from: 'A', to: 'C' },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

// ——— تمرين 1 (2) ———
const T1_EF: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'E', x: -2.46, y: -1.72, at: 'sw' },
    { id: 'F', x: 2.4, y: -1.81, at: 'e' },
    { id: 'A', x: 1.03, y: 2.82, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'E' },
    { from: 'A', to: 'F' },
    { from: 'O', to: 'E' },
    { from: 'O', to: 'F' },
    { from: 'E', to: 'F' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'F', from: 'O', to: 'E', label: '36°' },
    { at: 'E', from: 'O', to: 'F' },
    { at: 'O', from: 'E', to: 'F' },
    { at: 'A', from: 'E', to: 'F' },
  ],
}

// ——— تمرين 1 (3) ———
const T1_IJK: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'I', x: -2.3, y: -1.93, at: 'w' },
    { id: 'K', x: 2.3, y: -1.93, at: 'e' },
    { id: 'J', x: 0, y: -3, at: 's' },
  ],
  segments: [
    { from: 'O', to: 'I' },
    { from: 'O', to: 'K' },
    { from: 'I', to: 'K' },
    { from: 'I', to: 'J' },
    { from: 'J', to: 'K' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'I', to: 'K', label: '100°' },
    { at: 'J', from: 'K', to: 'I' },
  ],
}

// ——— مسدس منتظم ———
const HEX_PTS: Figure['points'] = [
  { id: 'O', x: 0, y: 0, at: 'w' },
  { id: 'A', x: -1.5, y: 2.6, at: 'nw' },
  { id: 'B', x: 1.5, y: 2.6, at: 'ne' },
  { id: 'C', x: 3, y: 0, at: 'e' },
  { id: 'D', x: 1.5, y: -2.6, at: 'se' },
  { id: 'E', x: -1.5, y: -2.6, at: 'sw' },
  { id: 'F', x: -3, y: 0, at: 'w' },
]
const HEX_SIDES: Figure['segments'] = [
  { from: 'A', to: 'B' },
  { from: 'B', to: 'C' },
  { from: 'C', to: 'D' },
  { from: 'D', to: 'E' },
  { from: 'E', to: 'F' },
  { from: 'F', to: 'A' },
]
const HEX_D: Figure = {
  points: HEX_PTS,
  segments: [...HEX_SIDES!, { from: 'O', to: 'C' }, { from: 'O', to: 'D' }, { from: 'O', to: 'E' }],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'D', from: 'E', to: 'C' },
    { at: 'D', from: 'O', to: 'C' },
    { at: 'D', from: 'O', to: 'E' },
    { at: 'O', from: 'C', to: 'D' },
  ],
}
const HEX_ACE: Figure = {
  points: HEX_PTS,
  segments: [...HEX_SIDES!, { from: 'A', to: 'C', mark: 1 }, { from: 'C', to: 'E', mark: 1 }, { from: 'E', to: 'A', mark: 1 }],
  circles: [{ center: 'O', r: 3 }],
}

// ——— مربع في دائرة نصف قطرها 3 ———
const SQ3: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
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
    { from: 'A', to: 'C', label: '6 cm' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'B', from: 'A', to: 'C', right: true }],
}

// ——— تمرين 1 (7): المضلعات الثلاثة على الشبكة (③ معين، ② مثلث، ① مثمن) ———
const POLY: Figure = {
  points: [
    { id: 'R1', x: 0, y: 1, hide: true },
    { id: 'R2', x: 3, y: 2, hide: true },
    { id: 'R3', x: 6, y: 1, hide: true },
    { id: 'R4', x: 3, y: 0, hide: true },
    { id: 'T1', x: 8, y: 2.7, hide: true },
    { id: 'T2', x: 10.7, y: 1.98, hide: true },
    { id: 'T3', x: 8.73, y: 0.05, hide: true },
    { id: 'G1', x: 13, y: 0, hide: true },
    { id: 'G2', x: 14, y: 0, hide: true },
    { id: 'G3', x: 15, y: 1, hide: true },
    { id: 'G4', x: 15, y: 2, hide: true },
    { id: 'G5', x: 14, y: 3, hide: true },
    { id: 'G6', x: 13, y: 3, hide: true },
    { id: 'G7', x: 12, y: 2, hide: true },
    { id: 'G8', x: 12, y: 1, hide: true },
  ],
  segments: [
    { from: 'R1', to: 'R2', mark: 2 },
    { from: 'R2', to: 'R3', mark: 2 },
    { from: 'R3', to: 'R4', mark: 2 },
    { from: 'R4', to: 'R1', mark: 2 },
    { from: 'T1', to: 'T2', mark: 1 },
    { from: 'T2', to: 'T3', mark: 1 },
    { from: 'T3', to: 'T1', mark: 1 },
    { from: 'G1', to: 'G2' },
    { from: 'G2', to: 'G3' },
    { from: 'G3', to: 'G4' },
    { from: 'G4', to: 'G5' },
    { from: 'G5', to: 'G6' },
    { from: 'G6', to: 'G7' },
    { from: 'G7', to: 'G8' },
    { from: 'G8', to: 'G1' },
  ],
  texts: [
    { x: 3, y: -0.7, text: '③' },
    { x: 9.3, y: -0.7, text: '②' },
    { x: 13.5, y: -0.7, text: '①' },
  ],
}

// ——— تمرين 2 (1) ———
const T2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'ne' },
    { id: 'C', x: -0.52, y: 2.95, at: 'n' },
    { id: 'A', x: -2.84, y: -0.98, at: 'w' },
    { id: 'B', x: 2.62, y: -1.45, at: 'e' },
    { id: 'D', x: -0.26, y: -2.99, at: 's' },
  ],
  segments: [
    { from: 'C', to: 'A' },
    { from: 'C', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'B', to: 'D', label: '66°' },
    { at: 'C', from: 'D', to: 'A', label: '33°' },
    { at: 'O', from: 'A', to: 'D' },
    { at: 'C', from: 'D', to: 'B' },
  ],
}

// ——— مثلث متساوي الأضلاع في دائرة نصف قطرها 4، و H منتصف [AB] ———
const TRI4: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 4, at: 'n' },
    { id: 'B', x: -3.46, y: -2, at: 'sw' },
    { id: 'C', x: 3.46, y: -2, at: 'se' },
    { id: 'H', x: -1.73, y: 1, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'O', to: 'A', label: '4' },
    { from: 'O', to: 'H', dashed: true },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [
    { at: 'A', from: 'O', to: 'H', label: '30°' },
    { at: 'H', from: 'O', to: 'A', right: true },
  ],
}

// ——— تمرين 3 ———
const T3_2: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, hide: true },
    { id: 'B', x: -1.76, y: 2.43, at: 'nw' },
    { id: 'D', x: -2.82, y: -1.03, at: 'w' },
    { id: 'C', x: 2.6, y: -1.5, at: 'e' },
    { id: 'E', x: 2.3, y: 1.93, at: 'ne' },
    { id: 'A', x: 0.16, y: 0.7, at: 'n' },
  ],
  segments: [
    { from: 'B', to: 'D' },
    { from: 'D', to: 'C' },
    { from: 'C', to: 'E' },
    { from: 'E', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'D', to: 'E' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'E', to: 'C', label: '72°' },
    { at: 'D', from: 'E', to: 'C', label: '35°' },
  ],
}
const T3_3: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'B', x: -2, y: 0, at: 'w' },
    { id: 'C', x: 2, y: 0, at: 'e' },
    { id: 'A', x: 1, y: 1.73, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', label: '4 cm' },
  ],
  circles: [{ center: 'O', r: 2 }],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
}
const T3_4: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'A', x: -1.72, y: 2.46, at: 'n' },
    { id: 'B', x: -2.12, y: -2.12, at: 'sw' },
    { id: 'C', x: 2.12, y: -2.12, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'O', to: 'B', mark: 1 },
    { from: 'O', to: 'C', mark: 1 },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'C', from: 'A', to: 'B', label: '50°' },
    { at: 'B', from: 'A', to: 'C', label: '85°' },
    { at: 'A', from: 'B', to: 'C' },
    { at: 'O', from: 'B', to: 'C', right: true },
  ],
}

// ——— تمرين 4 ———
const T4_PTS: Figure['points'] = [
  { id: 'O', x: 0, y: 0, at: 'sw' },
  { id: 'A', x: -1.5, y: 2.6, at: 'nw' },
  { id: 'B', x: 1.5, y: -2.6, at: 's' },
  { id: 'C', x: 2.6, y: 1.5, at: 'ne' },
  { id: 'D', x: -2.6, y: -1.5, at: 'w' },
  { id: 'M', x: 2.9, y: -0.78, at: 'e' },
]
const T4: Figure = {
  points: T4_PTS,
  segments: [
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'C', to: 'A', right: true }],
}
const T4X: Figure = {
  points: T4_PTS,
  segments: [
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'M', to: 'A', dashed: true },
    { from: 'M', to: 'B', dashed: true },
    { from: 'M', to: 'C', dashed: true },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'C', to: 'A', right: true },
    { at: 'M', from: 'A', to: 'B' },
    { at: 'M', from: 'A', to: 'C' },
    { at: 'M', from: 'B', to: 'C' },
  ],
}

// ——— تمرين 5 ———
const T5: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, hide: true },
    { id: 'A', x: -2.3, y: 1.93, at: 'nw' },
    { id: 'C', x: -0.31, y: 2.98, at: 'n' },
    { id: 'B', x: -2.36, y: -1.85, at: 'sw' },
    { id: 'D', x: 2.7, y: -1.32, at: 'se' },
    { id: 'J', x: -1.09, y: 1.14, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'D', label: '58°' },
    { at: 'B', from: 'A', to: 'C', label: '22°' },
    { at: 'C', from: 'B', to: 'D' },
    { at: 'D', from: 'C', to: 'A' },
    { at: 'J', from: 'C', to: 'D' },
  ],
}

// ——— تمرين 7 ———
const T7: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'K', x: -1.93, y: 2.3, at: 'nw' },
    { id: 'L', x: 2.7, y: 1.32, at: 'ne' },
    { id: 'M', x: 2.7, y: -1.32, at: 'se' },
    { id: 'J', x: -2.95, y: -0.52, at: 'w' },
  ],
  segments: [
    { from: 'J', to: 'K' },
    { from: 'J', to: 'L' },
    { from: 'O', to: 'L' },
    { from: 'O', to: 'M' },
    { from: 'K', to: 'L' },
    { from: 'L', to: 'M' },
    { from: 'M', to: 'K' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'J', from: 'K', to: 'L', label: '52°' },
    { at: 'O', from: 'L', to: 'M', label: '52°' },
    { at: 'M', from: 'L', to: 'K' },
    { at: 'K', from: 'M', to: 'L' },
    { at: 'L', from: 'K', to: 'M' },
  ],
}

// ——— تمرين 8 ———
const T8: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -3, y: 0, at: 'w' },
    { id: 'C', x: 3, y: 0, at: 'e' },
    { id: 'E', x: 1.5, y: -2.6, at: 's' },
  ],
  segments: [
    { from: 'B', to: 'C' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'B', dashed: true },
    { from: 'E', to: 'C', dashed: true },
  ],
  circles: [{ center: 'A', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'E', label: '120°' },
    { at: 'A', from: 'C', to: 'E' },
    { at: 'C', from: 'E', to: 'B' },
    { at: 'B', from: 'C', to: 'E' },
  ],
}

// ——— تمرين 10 (الكتاب يطلب رسم الشكل) ———
const T10: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'E', x: -0.97, y: 3.88, at: 'n' },
    { id: 'K', x: -1.37, y: -3.76, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '8 cm' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'B' },
    { from: 'O', to: 'E' },
    { from: 'K', to: 'B' },
    { from: 'K', to: 'E' },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [
    { at: 'A', from: 'B', to: 'E', label: '52°' },
    { at: 'E', from: 'A', to: 'B' },
    { at: 'O', from: 'B', to: 'E' },
    { at: 'K', from: 'B', to: 'E' },
  ],
}

// ——— تمرين 11 ———
const T11: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'C', x: 4, y: 0, at: 'e' },
    { id: 'B', x: -1.37, y: 3.76, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'C' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'O', to: 'B', label: '4 cm' },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [
    { at: 'O', from: 'A', to: 'B', label: '70°' },
    { at: 'B', from: 'A', to: 'C' },
    { at: 'C', from: 'A', to: 'B' },
  ],
}

// ——— تمرين 12 ———
const T12: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, hide: true },
    { id: 'H', x: -4.5, y: 0, at: 'w' },
    { id: 'A', x: 4.5, y: 0, at: 'e' },
    { id: 'M', x: 2.25, y: 3.9, at: 'n' },
    { id: 'T', x: 1.9, y: -4.08, at: 's' },
  ],
  segments: [
    { from: 'H', to: 'A' },
    { from: 'H', to: 'M' },
    { from: 'M', to: 'A' },
    { from: 'M', to: 'T' },
    { from: 'H', to: 'T' },
  ],
  circles: [{ center: 'O', r: 4.5 }],
  angles: [
    { at: 'M', from: 'H', to: 'A' },
    { at: 'H', from: 'M', to: 'A' },
    { at: 'T', from: 'H', to: 'M' },
    { at: 'A', from: 'H', to: 'M' },
  ],
}

// ——— تمرين 13 (الكتاب يطلب رسم الشكل) ———
const T13: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 0, y: 3, at: 'n' },
    { id: 'A', x: -2.95, y: -0.52, at: 'w' },
    { id: 'C', x: 2.95, y: -0.52, at: 'e' },
    { id: 'D', x: 0, y: -3, at: 's' },
  ],
  segments: [
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'O', to: 'C' },
    { from: 'D', to: 'A' },
    { from: 'D', to: 'B' },
    { from: 'D', to: 'C' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'A', to: 'B', label: '100°' },
    { at: 'O', from: 'B', to: 'C', label: '100°' },
    { at: 'D', from: 'A', to: 'B' },
    { at: 'D', from: 'B', to: 'C' },
  ],
}

// ——— تمرين 14 (نصف الدائرة مرسومة كدائرة كاملة متقطعة) ———
const T14: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3, y: 0, at: 'w' },
    { id: 'B', x: 3, y: 0, at: 'e' },
    { id: 'D', x: 0, y: 3, at: 'n' },
    { id: 'C', x: 2.6, y: 1.5, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'O', to: 'C' },
    { from: 'D', to: 'B', dashed: true },
    { from: 'O', to: 'D', dashed: true },
  ],
  circles: [{ center: 'O', r: 3, dashed: true }],
  angles: [
    { at: 'A', from: 'B', to: 'D', label: '45°' },
    { at: 'O', from: 'B', to: 'C', label: '30°' },
    { at: 'D', from: 'A', to: 'B' },
    { at: 'O', from: 'C', to: 'D' },
    { at: 'O', from: 'B', to: 'D' },
  ],
}

// ——— تمرين 15: أضلاع المربع مقسومة أثلاثاً ———
const T15: Figure = {
  points: [
    { id: 'M', x: 0, y: 3, at: 'nw' },
    { id: 'N', x: 3, y: 3, at: 'ne' },
    { id: 'P', x: 3, y: 0, at: 'se' },
    { id: 'Q', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 1, y: 3, at: 'n' },
    { id: 'B', x: 2, y: 3, at: 'n' },
    { id: 'C', x: 3, y: 2, at: 'e' },
    { id: 'D', x: 3, y: 1, at: 'e' },
    { id: 'E', x: 2, y: 0, at: 's' },
    { id: 'F', x: 1, y: 0, at: 's' },
    { id: 'G', x: 0, y: 1, at: 'w' },
    { id: 'H', x: 0, y: 2, at: 'w' },
  ],
  segments: [
    { from: 'M', to: 'A', mark: 2 },
    { from: 'A', to: 'B', mark: 2 },
    { from: 'B', to: 'N', mark: 2 },
    { from: 'N', to: 'C', mark: 2 },
    { from: 'C', to: 'D', mark: 2 },
    { from: 'D', to: 'P', mark: 2 },
    { from: 'P', to: 'E', mark: 2 },
    { from: 'E', to: 'F', mark: 2 },
    { from: 'F', to: 'Q', mark: 2 },
    { from: 'Q', to: 'G', mark: 2 },
    { from: 'G', to: 'H', mark: 2 },
    { from: 'H', to: 'M', mark: 2 },
    { from: 'B', to: 'C' },
    { from: 'D', to: 'E' },
    { from: 'F', to: 'G' },
    { from: 'H', to: 'A' },
  ],
  fills: [{ pts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] }],
  angles: [
    { at: 'M', from: 'H', to: 'A', right: true },
    { at: 'N', from: 'B', to: 'C', right: true },
    { at: 'P', from: 'D', to: 'E', right: true },
    { at: 'Q', from: 'F', to: 'G', right: true },
  ],
}

// ——— مسألة 16 ———
const T16: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, hide: true },
    { id: 'A', x: -2.6, y: 1.5, at: 'nw' },
    { id: 'B', x: 0.52, y: 2.95, at: 'n' },
    { id: 'C', x: 2.98, y: 0.31, at: 'e' },
    { id: 'D', x: -1.03, y: -2.82, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'D', from: 'A', to: 'C', label: '72°' },
    { at: 'B', from: 'A', to: 'C' },
  ],
}

// ——— مسألة 17 ———
const T17_PTS: Figure['points'] = [
  { id: 'O', x: 0, y: 0, at: 's' },
  { id: 'A', x: -0.52, y: 2.95, at: 'n' },
  { id: 'C', x: 1.59, y: 2.54, at: 'ne' },
  { id: 'D', x: -2.95, y: -0.52, at: 'w' },
  { id: 'B', x: 2.54, y: -1.59, at: 'se' },
  { id: 'E', x: 0.33, y: 1.69, at: 's' },
]
const T17: Figure = {
  points: T17_PTS,
  segments: [
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'E', from: 'A', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'D', label: '69°' },
    { at: 'D', from: 'A', to: 'C' },
    { at: 'B', from: 'A', to: 'C' },
    { at: 'A', from: 'D', to: 'B' },
  ],
}
const T17F: Figure = {
  points: [...T17_PTS, { id: 'F', x: 2.07, y: 0.48, at: 'e' }, { id: 'H', x: -0.83, y: 2.5, at: 'nw' }],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'B', to: 'F', mark: 1 },
    { from: 'F', to: 'C', mark: 1 },
    { from: 'A', to: 'D' },
    { from: 'E', to: 'F', mark: 1 },
    { from: 'E', to: 'H' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'E', from: 'A', to: 'C', right: true },
    { at: 'C', from: 'B', to: 'D', label: '69°' },
    { at: 'B', from: 'A', to: 'C' },
    { at: 'D', from: 'A', to: 'C' },
    { at: 'E', from: 'C', to: 'F' },
    { at: 'E', from: 'D', to: 'H' },
    { at: 'H', from: 'D', to: 'E' },
  ],
}

// ——— مسألة 18 ———
const T18_PTS: Figure['points'] = [
  { id: 'O', x: 0, y: 0, at: 's' },
  { id: 'B', x: -0.52, y: 2.95, at: 'n' },
  { id: 'C', x: 1.93, y: 2.3, at: 'ne' },
  { id: 'D', x: -3, y: 0, at: 'w' },
  { id: 'E', x: 1.5, y: -2.6, at: 's' },
  { id: 'A', x: 0.04, y: 1.42, at: 'e' },
]
const T18_SEG: Figure['segments'] = [
  { from: 'B', to: 'E' },
  { from: 'D', to: 'C' },
  { from: 'O', to: 'B' },
  { from: 'O', to: 'C' },
  { from: 'O', to: 'D' },
  { from: 'O', to: 'E' },
]
const T18: Figure = {
  points: T18_PTS,
  segments: T18_SEG,
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'B', to: 'C', label: '50°' },
    { at: 'O', from: 'D', to: 'E', label: '120°' },
    { at: 'A', from: 'D', to: 'E' },
  ],
}
const T18X: Figure = {
  points: T18_PTS,
  segments: [...T18_SEG!, { from: 'B', to: 'D', dashed: true }],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'O', from: 'B', to: 'C', label: '50°' },
    { at: 'O', from: 'D', to: 'E', label: '120°' },
    { at: 'A', from: 'D', to: 'E' },
    { at: 'B', from: 'D', to: 'E' },
    { at: 'D', from: 'B', to: 'C' },
  ],
}

// ——— مسألة 19 ———
const PENT_PTS: Figure['points'] = [
  { id: 'G', x: 0, y: 0, at: 'n' },
  { id: 'A', x: 0, y: 3, at: 'n' },
  { id: 'B', x: -2.85, y: 0.93, at: 'w' },
  { id: 'C', x: -1.76, y: -2.43, at: 'sw' },
  { id: 'D', x: 1.76, y: -2.43, at: 'se' },
  { id: 'E', x: 2.85, y: 0.93, at: 'e' },
]
const PENT_SIDES: Figure['segments'] = [
  { from: 'A', to: 'B' },
  { from: 'B', to: 'C' },
  { from: 'C', to: 'D' },
  { from: 'D', to: 'E' },
  { from: 'E', to: 'A' },
]
const T19: Figure = {
  points: PENT_PTS,
  segments: [...PENT_SIDES!, { from: 'G', to: 'C' }, { from: 'G', to: 'D' }],
  circles: [{ center: 'G', r: 3 }],
  fills: [{ pts: ['A', 'B', 'C', 'D', 'E'] }],
  angles: [{ at: 'G', from: 'C', to: 'D' }],
}
const T19X: Figure = {
  points: PENT_PTS,
  segments: [...PENT_SIDES!, { from: 'G', to: 'C' }, { from: 'G', to: 'D' }, { from: 'G', to: 'A', mark: 1 }, { from: 'G', to: 'B', mark: 1 }],
  circles: [{ center: 'G', r: 3 }],
  fills: [{ pts: ['A', 'B', 'C', 'D', 'E'] }],
  angles: [
    { at: 'G', from: 'C', to: 'D' },
    { at: 'G', from: 'A', to: 'B' },
    { at: 'A', from: 'G', to: 'B' },
    { at: 'A', from: 'E', to: 'B' },
  ],
}

// ——— مسألة 20 ———
const T20: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 6, y: 0, at: 'se' },
    { id: 'C', x: 6, y: 3, at: 'ne' },
    { id: 'D', x: 0, y: 3, at: 'nw' },
    { id: 'O', x: 3, y: 1.5, at: 's' },
    { id: 'K', x: 1.2, y: 2.4, at: 'n' },
    { id: 'J', x: 4.8, y: 2.4, at: 'n' },
    { id: 'I', x: 3, y: 0, at: 's' },
    { id: 'P', x: 3, y: 6, label: '?', at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'A', to: 'K' },
    { from: 'B', to: 'J' },
    { from: 'O', to: 'I' },
    { from: 'K', to: 'P', dashed: true },
    { from: 'J', to: 'P', dashed: true },
    { from: 'O', to: 'P', dashed: true },
  ],
  angles: [
    { at: 'K', from: 'A', to: 'O', right: true },
    { at: 'J', from: 'B', to: 'O', right: true },
    { at: 'I', from: 'A', to: 'O', right: true },
  ],
}

// ——— مسألة 21 ———
const T21: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'B', x: -3, y: 0, at: 'w' },
    { id: 'C', x: 1.5, y: -2.6, at: 's' },
    { id: 'D', x: 3, y: 0, at: 'e' },
    { id: 'E', x: -3, y: 5.2, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'B', to: 'D' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'D' },
    { from: 'E', to: 'A' },
    { from: 'E', to: 'B' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [
    { at: 'A', from: 'B', to: 'D' },
    { at: 'D', from: 'A', to: 'B' },
    { at: 'C', from: 'A', to: 'B' },
    { at: 'B', from: 'E', to: 'A' },
  ],
}
const T21J: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'C', x: 1.5, y: -2.6, at: 's' },
    { id: 'D', x: 3, y: 0, at: 'n' },
    { id: 'I', x: 2.25, y: -1.3, at: 'n' },
    { id: 'J', x: 4.5, y: -2.6, at: 'se' },
  ],
  segments: [
    { from: 'O', to: 'C', mark: 1 },
    { from: 'O', to: 'D', mark: 1 },
    { from: 'C', to: 'J' },
    { from: 'D', to: 'J' },
    { from: 'O', to: 'J' },
    { from: 'C', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'I', from: 'O', to: 'D', right: true }],
}

export const geo_3_ex: LessonContent = {
  id: 'geo-3-ex',
  title: 'تمرينات ومسائل الوحدة الثالثة',
  pages: '54 – 59',
  unitKey: 'geometry-3',
  rules: {
    page: '43 – 52',
    lines: [
      'قياس الزاوية المحيطية يساوي نصف قياس الزاوية المركزية المشتركة معها بالقوس (ص 43)',
      'قياسا زاويتين محيطيتين مشتركتين بالقوس في دائرة متساويان (ص 43)',
      'الزاوية المركزية تقاس بالقوس المقابل لها، والمحيطية بنصف القوس المقابل لها (ص 43)',
      'الزاوية المحيطية التي تقابل قطراً قائمة (ص 40)',
      'المماس يعامد نصف القطر في نقطة التماس، والزاوية المماسية تقاس بنصف القوس الذي تقابله (ص 44 – 45)',
      'الزاويتان المتقابلتان في رباعي دائري متكاملتان (ص 48)',
      'المضلع المنتظم: أضلاعه متساوية وزواياه متساوية، وإذا كان $[AB]$ ضلعاً فيه ومركزه $O$ وعدد أضلاعه $n$ فإن $∠AOB = 360°/n$ (ص 52)',
    ],
  },
  sections: [
    // ——————————————————————————————————————————————
    {
      title: 'إجابة صحيحة واحدة من بين ثلاث',
      page: '54',
      hint: 'تمرين 1',
      items: [
        {
          kind: 'mcq',
          page: 54,
          figure: T1_1,
          q: 'يرمز $O$ إلى مركز الدائرة المرسومة. $∠ABC = 20°$ في الشكل:\n① $∠ADC = 40°$\n② $A$ و $B$ و $O$ على استقامة واحدة\n③ $A$ و $O$ و $B$ على استقامة واحدة و $∠ACO = 70°$',
          options: ['①', '②', '③'],
          answer: 2,
          why: 'في ③: $OA = OC$ فـ $∠AOC = 180° − 2 × 70° = 40°$ ، والمحيطية $∠ABC$ نصفها.',
          explain: {
            kind: 'figure',
            figure: T1_3,
            steps: [
              { text: 'في ① : $∠ABC$ و $∠ADC$ محيطيتان تقابلان القوس $AC$ نفسه، فـ $∠ABC = 40°$' },
              { text: 'في ② : $OC = CA = OA = 3$ فالمثلث $OCA$ متساوي الأضلاع و $∠AOC = 60°$ ، إذن $∠ABC = 30°$' },
              { text: 'في ③ : $OA = OC$ (نصفا قطر) فـ $∠OAC = ∠ACO = 70°$', hl: ['OC', '∠ACO', '∠OAC'] },
              { text: '$∠AOC = 180° − (70° + 70°) = 40°$', hl: ['∠AOC'] },
              { text: 'المحيطية $∠ABC$ نصف المركزية $∠AOC$', hl: ['∠ABC'] },
            ],
            result: '$∠ABC = 40° ÷ 2 = 20°$ ، الشكل ③',
          },
        },
        {
          kind: 'mcq',
          page: 54,
          figure: T1_EF,
          q: '$A$ و $E$ و $F$ ثلاث نقاط من دائرة مركزها $O$. $∠OFE = 36°$ ، إذن:',
          options: ['$∠EAF = 54°$', '$∠EAF = 72°$', '$∠EAF = 108°$'],
          answer: 0,
          why: 'المثلث $OEF$ متساوي الساقين فـ $∠EOF = 108°$ ، والمحيطية $∠EAF$ نصفها.',
          explain: {
            kind: 'figure',
            figure: T1_EF,
            steps: [
              { text: '$OE = OF$ (نصفا قطر) فـ $∠OEF = ∠OFE = 36°$', hl: ['OE', 'OF', '∠OFE', '∠OEF'] },
              { text: '$∠EOF = 180° − (36° + 36°) = 108°$', hl: ['∠EOF'] },
              { text: '$∠EAF$ محيطية تشترك مع $∠EOF$ بالقوس $EF$', hl: ['∠EAF'] },
            ],
            result: '$∠EAF = 108° ÷ 2 = 54°$',
          },
        },
        {
          kind: 'mcq',
          page: 54,
          figure: T1_IJK,
          q: '$I$ و $J$ و $K$ ثلاث نقاط من دائرة مركزها $O$. $∠IOK = 100°$ ، إذن:',
          options: ['$∠KJI = 100°$', '$∠KJI = 110°$', '$∠KJI = 130°$'],
          answer: 2,
          why: 'الزاوية $∠KJI$ تقابل القوس الكبير $IK$ الذي قياسه $360° − 100° = 260°$',
          explain: {
            kind: 'figure',
            figure: T1_IJK,
            steps: [
              { text: '$J$ على القوس الصغير $IK$ ، فالزاوية $∠KJI$ تقابل القوس الكبير $IK$ الذي لا يضم $J$', hl: ['∠KJI'] },
              { text: 'قياس القوس الكبير $IK$ : $360° − 100° = 260°$', hl: ['∠IOK'] },
              { text: 'المحيطية تقاس بنصف القوس المقابل لها' },
            ],
            result: '$∠KJI = 260° ÷ 2 = 130°$',
          },
        },
        {
          kind: 'mcq',
          page: 54,
          q: '$ABCDEF$ مسدس منتظم، فقياس الزاوية $∠EDC$ يساوي:',
          options: ['$60°$', '$120°$', '$135°$'],
          answer: 1,
          why: 'المسدس المنتظم مؤلف من ستة مثلثات متساوية الأضلاع، وزاويته $2 × 60° = 120°$',
          explain: {
            kind: 'figure',
            figure: HEX_D,
            steps: [
              { text: 'الزاوية المركزية $∠COD = 360°/6 = 60°$', hl: ['∠COD'] },
              { text: 'المثلثان $OCD$ و $ODE$ متساويا الأضلاع (طول ضلع المسدس = نصف القطر)', hl: ['OC', 'OD', 'OE', 'CD', 'DE'] },
              { text: '$∠ODC = ∠ODE = 60°$', hl: ['∠ODC', '∠ODE'] },
            ],
            result: '$∠EDC = 60° + 60° = 120°$',
            hl: ['∠EDC'],
          },
        },
        {
          kind: 'mcq',
          page: 54,
          q: 'النقطة $O$ هي مركز مثمن منتظم $[AB]$ أحد أضلاعه، فقياس الزاوية $∠AOB$ يساوي:',
          options: ['$30°$', '$45°$', '$60°$'],
          answer: 1,
          why: '$∠AOB = 360°/n$ و $n = 8$',
          explain: { kind: 'lines', lines: ['للمثمن ثمانية أضلاع: $n = 8$', '$∠AOB = 360°/n$', '$∠AOB = 360°/8 = 45°$'] },
        },
        {
          kind: 'mcq',
          page: 54,
          q: '$ABCD$ مربع مرسوم في دائرة نصف قطرها $3 cm$ ، فطول ضلع هذا المربع يساوي:',
          options: ['$3 cm$', '$4.2 cm$', '$3√2 cm$'],
          answer: 2,
          why: 'قطر المربع قطر للدائرة $6 cm$ ، والضلع $6/√2 = 3√2$ ، و $4.2$ قيمة تقريبية فقط.',
          explain: {
            kind: 'figure',
            figure: SQ3,
            steps: [
              { text: '$∠ABC = 90°$ محيطية فالقطر $[AC]$ قطر للدائرة: $AC = 2 × 3 = 6 cm$', hl: ['AC', '∠ABC'] },
              { text: 'فيثاغورث: $AB² + BC² = AC²$ أي $2AB² = 36$', hl: ['AB', 'BC'] },
              { text: '$AB² = 18$' },
            ],
            result: '$AB = √18 = 3√2 cm$',
          },
        },
        {
          kind: 'mcq',
          page: 54,
          figure: POLY,
          q: 'المضلّع المنتظم من بين المضلعات الآتية هو:',
          options: ['①', '②', '③'],
          answer: 1,
          why: 'المثلث ② أضلاعه الثلاثة متساوية فهو متساوي الأضلاع، أي منتظم.',
          explain: {
            kind: 'figure',
            figure: POLY,
            steps: [
              { text: '③ معين: أضلاعه متساوية لكن زواياه غير متساوية، فليس منتظماً.', hl: ['R1R2', 'R2R3', 'R3R4', 'R4R1'] },
              { text: '① على الشبكة: الأضلاع الأفقية والشاقولية طولها مربع واحد، والمائلة قطر مربع فهي أطول، فليس منتظماً.', hl: ['G1G2', 'G2G3'] },
              { text: '② أضلاعه الثلاثة متساوية (العلامات)، فهو مثلث متساوي الأضلاع.', hl: ['T1T2', 'T2T3', 'T3T1'] },
            ],
            result: 'المضلع المنتظم هو ②',
          },
        },
      ],
    },
    // ——————————————————————————————————————————————
    {
      title: 'إجابة صحيحة واحدة على الأقل',
      page: '55',
      hint: 'تمرين 2: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 55,
          figure: T2,
          q: '$A$ و $B$ و $C$ و $D$ أربع نقاط من دائرة مركزها $O$. $∠BOD = 66°$ و $∠DCA = 33°$ ، إذن: $∠AOD = 66°$',
          answer: true,
          why: 'المركزية $∠AOD$ ضعف المحيطية $∠DCA$ المشتركة معها بالقوس $AD$',
          explain: {
            kind: 'figure',
            figure: T2,
            steps: [
              { text: '$∠DCA$ محيطية تقابل القوس $AD$', hl: ['∠DCA'] },
              { text: 'المركزية المشتركة معها بالقوس $AD$ هي $∠AOD$', hl: ['∠AOD'] },
            ],
            result: '$∠AOD = 2 × 33° = 66°$ : صح',
          },
        },
        {
          kind: 'tf',
          page: 55,
          figure: T2,
          q: '$A$ و $B$ و $C$ و $D$ أربع نقاط من دائرة مركزها $O$. $∠BOD = 66°$ و $∠DCA = 33°$ ، إذن: $∠DCB = 33°$',
          answer: true,
          why: 'المحيطية $∠DCB$ نصف المركزية $∠BOD$ المشتركة معها بالقوس $BD$',
          explain: {
            kind: 'figure',
            figure: T2,
            steps: [
              { text: '$∠DCB$ محيطية تقابل القوس $BD$', hl: ['∠DCB'] },
              { text: 'المركزية المشتركة معها بالقوس $BD$ هي $∠BOD = 66°$', hl: ['∠BOD'] },
            ],
            result: '$∠DCB = 66° ÷ 2 = 33°$ : صح',
          },
        },
        {
          kind: 'tf',
          page: 55,
          figure: T2,
          q: '$A$ و $B$ و $C$ و $D$ أربع نقاط من دائرة مركزها $O$. $∠BOD = 66°$ و $∠DCA = 33°$ ، إذن: $[CD)$ هو المنصف الداخلي للزاوية $∠BCA$',
          answer: true,
          why: '$∠DCB = ∠DCA = 33°$',
          explain: {
            kind: 'figure',
            figure: T2,
            steps: [
              { text: '$∠DCB = 1/2 ∠BOD = 33°$', hl: ['∠DCB', '∠BOD'] },
              { text: '$∠DCA = 33°$ (معطى)', hl: ['∠DCA'] },
            ],
            result: '$[CD)$ يقسم $∠BCA$ إلى زاويتين متساويتين، فهو منصفها: صح',
          },
        },
        {
          kind: 'tf',
          page: 55,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة نصف قطرها $4 cm$ ، إذن الطول $AB$ بالسنتيمتر يساوي: $8 × cos 30°$',
          answer: true,
          why: '$AH = 4 cos 30°$ و $AB = 2AH$',
          explain: {
            kind: 'figure',
            figure: TRI4,
            steps: [
              { text: '$H$ منتصف $[AB]$ و $(OH) ⊥ (AB)$', hl: ['OH', '∠OHA'] },
              { text: '$(AO)$ منصف للزاوية $60°$ فـ $∠OAH = 30°$', hl: ['∠OAH'] },
              { text: '$AH = OA × cos 30° = 4 cos 30°$', hl: ['OA'] },
            ],
            result: '$AB = 2AH = 8 × cos 30° = 4√3$ : صح',
          },
        },
        {
          kind: 'tf',
          page: 55,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة نصف قطرها $4 cm$ ، إذن الطول $AB$ بالسنتيمتر يساوي: $8 × sin 60°$',
          answer: true,
          why: '$sin 60° = cos 30°$ ، فـ $8 sin 60° = 8 cos 30°$',
          explain: { kind: 'lines', lines: ['$AB = 8 × cos 30°$', '$cos 30° = √3/2 = sin 60°$', '$AB = 8 × sin 60° = 4√3$ : صح'] },
        },
        {
          kind: 'tf',
          page: 55,
          q: '$ABC$ مثلث متساوي الأضلاع مرسوم في دائرة نصف قطرها $4 cm$ ، إذن الطول $AB$ بالسنتيمتر يساوي: $8$',
          answer: false,
          why: '$8$ هو طول القطر، وضلع المثلث وتر أصغر منه: $AB = 4√3 ≈ 6.9$',
          explain: {
            kind: 'figure',
            figure: TRI4,
            steps: [
              { text: '$AB = 8 × cos 30° = 8 × √3/2$', hl: ['AB'] },
              { text: '$AB = 4√3 ≈ 6.9$' },
            ],
            result: '$8$ هو القطر وليس الضلع: غلط',
          },
        },
      ],
    },
    // ——————————————————————————————————————————————
    {
      title: 'قل إن كنت موافقاً أو غير موافق',
      page: '55',
      hint: 'تمرين 3: موافق = صح، غير موافق = غلط',
      items: [
        {
          kind: 'tf',
          page: 55,
          q: '$BDCE$ رباعي مرسوم في دائرة، قطراه متقاطعان في $A$ ، و $∠EAC = 72°$ و $∠EDC = 35°$. إذن $A$ هي مركز الدائرة.',
          answer: false,
          why: 'لو كانت $A$ المركز لكانت $∠EAC$ مركزية قياسها $2 × 35° = 70°$ لا $72°$',
          explain: {
            kind: 'figure',
            figure: T3_2,
            steps: [
              { text: '$∠EDC$ محيطية تقابل القوس $EC$', hl: ['∠EDC'] },
              { text: 'لو كانت $A$ المركز لكانت $∠EAC$ المركزية المشتركة معها بالقوس، أي $2 × 35° = 70°$', hl: ['∠EAC'] },
              { text: 'لكن $∠EAC = 72° ≠ 70°$' },
            ],
            result: '$A$ ليست المركز: غير موافق',
          },
        },
        {
          kind: 'tf',
          page: 55,
          q: '$ABC$ مثلث فيه $∠BAC = 90°$ و $BC = 4 cm$. إذن نصف قطر الدائرة المارة برؤوسه يساوي $4 cm$',
          answer: false,
          why: 'الزاوية المحيطية القائمة تقابل قطراً، فـ $[BC]$ قطر ونصف القطر $2 cm$',
          explain: {
            kind: 'figure',
            figure: T3_3,
            steps: [
              { text: '$∠BAC = 90°$ محيطية قائمة، فهي تقابل قطراً', hl: ['∠BAC'] },
              { text: '$[BC]$ قطر الدائرة المارة بالرؤوس، ومركزها منتصفه', hl: ['BC', 'O'] },
            ],
            result: 'نصف القطر $4 ÷ 2 = 2 cm$ : غير موافق',
          },
        },
        {
          kind: 'tf',
          page: 55,
          q: '$ABC$ مثلث فيه $∠ACB = 50°$ و $∠ABC = 85°$. $O$ مركز الدائرة المارة برؤوسه. إذن المثلث $OBC$ قائم الزاوية ومتساوي الساقين.',
          answer: true,
          why: '$∠BAC = 45°$ فالمركزية $∠BOC = 90°$ ، و $OB = OC$',
          explain: {
            kind: 'figure',
            figure: T3_4,
            steps: [
              { text: '$∠BAC = 180° − (50° + 85°) = 45°$', hl: ['∠BAC'] },
              { text: 'المركزية $∠BOC$ ضعف المحيطية $∠BAC$ : $∠BOC = 90°$', hl: ['∠BOC'] },
              { text: '$OB = OC$ (نصفا قطر)', hl: ['OB', 'OC'] },
            ],
            result: '$OBC$ قائم في $O$ ومتساوي الساقين: موافق',
          },
        },
        {
          kind: 'tf',
          page: 55,
          q: 'مسدس منتظم مرسوم في دائرة قطرها $5 cm$. محيط هذا المسدس يساوي $30 cm$',
          answer: false,
          why: 'ضلع المسدس المنتظم يساوي نصف القطر $2.5 cm$ ، فالمحيط $15 cm$',
          explain: { kind: 'lines', lines: ['نصف قطر الدائرة $5 ÷ 2 = 2.5 cm$', 'طول ضلع المسدس المنتظم = نصف القطر $= 2.5 cm$', 'المحيط $6 × 2.5 = 15 cm$ (و $30$ تأتي من أخذ الضلع مساوياً للقطر): غير موافق'] },
        },
        {
          kind: 'tf',
          page: 55,
          q: '$ABCDEF$ مسدس منتظم. إذن المثلث $ACE$ متساوي الأضلاع.',
          answer: true,
          why: 'كل ضلع من $[AC]$ و $[CE]$ و $[EA]$ يقابل قوسين من الأقواس الستة المتساوية.',
          explain: {
            kind: 'figure',
            figure: HEX_ACE,
            steps: [
              { text: 'رؤوس المسدس تقسم الدائرة إلى ستة أقواس متساوية، كل منها $60°$', hl: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'] },
              { text: 'كل من الأوتار $[AC]$ و $[CE]$ و $[EA]$ يحدد قوساً قياسه $120°$', hl: ['AC', 'CE', 'EA'] },
              { text: 'الأوتار التي تحدد أقواساً متساوية متساوية' },
            ],
            result: '$AC = CE = EA$ : موافق',
          },
        },
        {
          kind: 'tf',
          page: 55,
          q: 'للمخمس المنتظم خمسة محاور تناظرية.',
          answer: true,
          why: 'كل مستقيم يمر من رأس ومن منتصف الضلع المقابل له محور تناظر.',
          explain: { kind: 'lines', lines: ['المخمس المنتظم خمسة رؤوس متساوية البعد عن المركز.', 'المستقيم المار من رأس ومن المركز يمر من منتصف الضلع المقابل، وهو محور تناظر.', 'خمسة رؤوس ⇒ خمسة محاور: موافق'] },
        },
        {
          kind: 'tf',
          page: 55,
          q: 'للمسدس المنتظم ستة محاور تناظرية.',
          answer: true,
          why: 'ثلاثة محاور تمر برأسين متقابلين، وثلاثة تمر بمنتصفي ضلعين متقابلين.',
          explain: { kind: 'lines', lines: ['المستقيمات المارة برأسين متقابلين: $(AD)$ و $(BE)$ و $(CF)$ : ثلاثة محاور', 'المستقيمات المارة بمنتصفي ضلعين متقابلين: ثلاثة محاور', '$3 + 3 = 6$ : موافق'] },
        },
      ],
    },
    // ——————————————————————————————————————————————
    {
      title: 'تمارين',
      page: '55 – 57',
      hint: 'تمارين 4 – 15',
      items: [
        {
          kind: 'exercise',
          page: 55,
          figure: T4,
          q: '$[AB]$ و $[CD]$ قطران متعامدان في دائرة مركزها $O$. $M$ نقطة من القوس الصغرى $BC$. احسب قياس كل من:',
          parts: [
            {
              q: '$∠AMB$',
              steps: [
                {
                  q: '$∠AMB =$',
                  choices: ['$90°$', '$45°$', '$180°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                  explain: { kind: 'figure', figure: T4X, steps: [{ text: '$[AB]$ قطر', hl: ['AB'] }, { text: '$∠AMB$ محيطية تقابل القطر $[AB]$', hl: ['∠AMB'] }], result: '$∠AMB = 90°$' },
                },
              ],
            },
            {
              q: '$∠AMC$',
              steps: [
                {
                  q: '$∠AMC$ محيطية تقابل القوس $AC$ ، فهي تساوي:',
                  choices: ['$1/2 ∠AOC$', '$∠AOC$', '$2 ∠AOC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المحيطية نصف المركزية المشتركة معها بالقوس.',
                  explain: { kind: 'figure', figure: T4X, steps: [{ text: '$∠AMC$ تقابل القوس $AC$', hl: ['∠AMC'] }, { text: 'المركزية المشتركة معها $∠AOC$', hl: ['∠COA'] }], result: '$∠AMC = 1/2 ∠AOC$' },
                },
                {
                  q: '$∠AOC = 90°$ (القطران متعامدان)، إذن $∠AMC =$',
                  choices: ['$45°$', '$90°$', '$135°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: T4X, steps: [{ text: '$∠AOC = 90°$', hl: ['∠COA'] }], result: '$∠AMC = 90° ÷ 2 = 45°$', hl: ['∠AMC'] },
                },
              ],
            },
            {
              q: '$∠BMC$',
              steps: [
                {
                  q: '$∠BMC$ تقابل القوس $BC$ الذي لا يضم $M$ (القوس الكبرى)، وقياسه:',
                  choices: ['$270°$', '$90°$', '$180°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'القوس الصغرى $BC$ قياسها $90°$ ، فالكبرى $360° − 90°$',
                  explain: { kind: 'figure', figure: T4X, steps: [{ text: '$M$ على القوس الصغرى $BC$ ، فالزاوية $∠BMC$ تقابل القوس الأخرى', hl: ['∠BMC'] }, { text: 'القوس الصغرى $BC$ : $∠BOC = 90°$' }], result: 'القوس الكبرى $BC$ : $360° − 90° = 270°$' },
                },
                {
                  q: 'إذن $∠BMC =$',
                  choices: ['$135°$', '$45°$', '$270°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيطية تقاس بنصف القوس المقابل لها.',
                  explain: { kind: 'figure', figure: T4X, steps: [{ text: '$∠BMC = 270° ÷ 2$', hl: ['∠BMC'] }, { text: 'وللتحقق: $∠BMC = ∠BMA + ∠AMC = 90° + 45°$', hl: ['∠AMB', '∠AMC'] }], result: '$∠BMC = 135°$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 56,
          q: '$A$ و $B$ و $C$ و $D$ نقاط من دائرة. $∠ABC = 22°$ و $∠BAD = 58°$ ، والوتران $[AD]$ و $[BC]$ متقاطعان في $J$. اكبس على الشكل:',
          figure: T5,
          tasks: [
            {
              q: 'الزاوية المحيطية التي تقابل القوس $BD$ نفسه مع $∠BCD$',
              answer: '∠BAD',
              mark: 5,
              why: 'المحيطيتان المشتركتان بالقوس متساويتان.',
              explain: { kind: 'figure', figure: T5, steps: [{ text: '$∠BCD$ ضلعاها يمران بـ $B$ و $D$', hl: ['∠BCD'] }, { text: 'المحيطية الأخرى التي ضلعاها يمران بـ $B$ و $D$ رأسها $A$', hl: ['∠BAD'] }], result: '$∠BCD = ∠BAD$' },
              result: '$∠BCD = ∠BAD$',
            },
            {
              q: 'الزاوية المحيطية التي تقابل القوس $AC$ نفسه مع $∠CDA$',
              answer: '∠ABC',
              mark: 5,
              why: 'المحيطيتان المشتركتان بالقوس متساويتان.',
              explain: { kind: 'figure', figure: T5, steps: [{ text: '$∠CDA$ ضلعاها يمران بـ $C$ و $A$', hl: ['∠CDA'] }, { text: 'المحيطية الأخرى التي ضلعاها يمران بـ $A$ و $C$ رأسها $B$', hl: ['∠ABC'] }], result: '$∠CDA = ∠ABC$' },
              result: '$∠CDA = ∠ABC$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 56,
          figure: T5,
          q: '$A$ و $B$ و $C$ و $D$ نقاط من دائرة. نعلم أن $∠ABC = 22°$ و $∠BAD = 58°$. الوتران $[AD]$ و $[BC]$ متقاطعان في $J$. احسب قياس كل من:',
          parts: [
            {
              q: '$∠BCD$',
              steps: [
                {
                  q: '$∠BCD =$',
                  choices: ['$58°$', '$22°$', '$116°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$∠BCD$ و $∠BAD$ محيطيتان مشتركتان بالقوس $BD$',
                  explain: { kind: 'figure', figure: T5, steps: [{ text: '$∠BCD$ و $∠BAD$ تقابلان القوس $BD$', hl: ['∠BCD', '∠BAD'] }], result: '$∠BCD = ∠BAD = 58°$' },
                },
              ],
            },
            {
              q: '$∠CDA$',
              steps: [
                {
                  q: '$∠CDA =$',
                  choices: ['$22°$', '$58°$', '$44°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$∠CDA$ و $∠CBA$ محيطيتان مشتركتان بالقوس $AC$',
                  explain: { kind: 'figure', figure: T5, steps: [{ text: '$∠CDA$ و $∠ABC$ تقابلان القوس $AC$', hl: ['∠CDA', '∠ABC'] }], result: '$∠CDA = ∠ABC = 22°$' },
                },
              ],
            },
            {
              q: '$∠CJD$',
              steps: [
                {
                  q: 'في المثلث $CJD$ :',
                  choices: ['$∠CJD = 180° − (58° + 22°)$', '$∠CJD = 58° + 22°$', '$∠CJD = 180° − 58°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'مجموع زوايا المثلث $180°$ ، و $∠JCD = ∠BCD$ و $∠JDC = ∠ADC$',
                  explain: { kind: 'figure', figure: T5, steps: [{ text: '$∠JCD = ∠BCD = 58°$', hl: ['∠BCD'] }, { text: '$∠JDC = ∠CDA = 22°$', hl: ['∠CDA'] }], result: '$∠CJD = 180° − (58° + 22°)$', hl: ['∠CJD'] },
                },
                {
                  q: '$∠CJD =$',
                  choices: ['$100°$', '$80°$', '$122°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$58° + 22° = 80°$', '$180° − 80° = 100°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 56,
          q: '$J$ و $K$ و $L$ و $M$ نقاط من دائرة مركزها $O$ ، و $∠KJL = ∠LOM = 52°$. اكبس على الشكل:',
          figure: T7,
          tasks: [
            {
              q: 'زاوية محيطية تقابل القوس $KL$ نفسه مع $∠LMK$',
              answer: '∠KJL',
              mark: 5,
              why: 'المحيطيتان المشتركتان بالقوس متساويتان.',
              explain: { kind: 'figure', figure: T7, steps: [{ text: '$∠LMK$ ضلعاها يمران بـ $L$ و $K$', hl: ['∠LMK'] }, { text: 'و $∠KJL$ ضلعاها يمران بـ $K$ و $L$ أيضاً', hl: ['∠KJL'] }], result: '$∠LMK = ∠KJL$' },
              result: '$∠LMK = ∠KJL$',
            },
            {
              q: 'الزاوية المركزية المشتركة بالقوس $LM$ مع $∠LKM$',
              answer: '∠LOM',
              mark: 5,
              why: 'الزاوية المركزية رأسها المركز.',
              explain: { kind: 'figure', figure: T7, steps: [{ text: '$∠LKM$ تقابل القوس $LM$', hl: ['∠MKL'] }, { text: 'المركزية التي تقابل القوس $LM$ رأسها $O$', hl: ['∠LOM'] }], result: '$∠LKM = 1/2 ∠LOM$' },
              result: '$∠LKM = 1/2 ∠LOM$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 56,
          figure: T7,
          q: '$J$ و $K$ و $L$ و $M$ نقاط من دائرة مركزها $O$.\n$∠KJL = ∠LOM = 52°$\nاحسب قياسات زوايا المثلث $LMK$',
          parts: [
            {
              q: '$∠LMK$',
              steps: [
                {
                  q: '$∠LMK =$',
                  choices: ['$52°$', '$26°$', '$104°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$∠LMK$ و $∠KJL$ محيطيتان مشتركتان بالقوس $KL$',
                  explain: { kind: 'figure', figure: T7, steps: [{ text: '$∠LMK$ و $∠KJL$ تقابلان القوس $KL$', hl: ['∠LMK', '∠KJL'] }], result: '$∠LMK = 52°$' },
                },
              ],
            },
            {
              q: '$∠LKM$',
              steps: [
                {
                  q: '$∠LKM =$',
                  choices: ['$26°$', '$52°$', '$104°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيطية $∠LKM$ نصف المركزية $∠LOM$',
                  explain: { kind: 'figure', figure: T7, steps: [{ text: '$∠LKM$ و $∠LOM$ تشتركان بالقوس $LM$', hl: ['∠MKL', '∠LOM'] }], result: '$∠LKM = 52° ÷ 2 = 26°$' },
                },
              ],
            },
            {
              q: '$∠KLM$',
              steps: [
                {
                  q: 'مجموع زوايا المثلث $LMK$ :',
                  choices: ['$∠KLM = 180° − (52° + 26°)$', '$∠KLM = 52° + 26°$', '$∠KLM = 180° − 52°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: T7, steps: [{ text: '$∠LMK = 52°$ و $∠LKM = 26°$', hl: ['∠LMK', '∠MKL'] }], result: '$∠KLM = 180° − (52° + 26°)$', hl: ['∠KLM'] },
                },
                {
                  q: '$∠KLM =$',
                  choices: ['$102°$', '$78°$', '$128°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$52° + 26° = 78°$', '$180° − 78° = 102°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 56,
          figure: T8,
          q: '$[BC]$ قطر في دائرة مركزها $A$. $E$ نقطة من هذه الدائرة تحقّق $∠BAE = 120°$. احسب قياسات الزوايا الآتية:',
          parts: [
            {
              q: '$∠CAE$',
              steps: [
                {
                  q: '$∠CAE =$',
                  choices: ['$60°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$B$ و $A$ و $C$ على استقامة واحدة، فـ $∠BAE$ و $∠CAE$ متكاملتان.',
                  explain: { kind: 'figure', figure: T8, steps: [{ text: '$∠BAE + ∠CAE = 180°$', hl: ['∠BAE', '∠CAE'] }], result: '$∠CAE = 180° − 120° = 60°$' },
                },
              ],
            },
            {
              q: '$∠ECB$',
              steps: [
                {
                  q: '$∠ECB =$',
                  choices: ['$60°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيطية $∠ECB$ نصف المركزية $∠BAE$ المشتركة معها بالقوس $BE$',
                  explain: { kind: 'figure', figure: T8, steps: [{ text: '$∠ECB$ محيطية تقابل القوس $BE$', hl: ['∠ECB'] }, { text: 'المركزية المشتركة معها $∠BAE = 120°$', hl: ['∠BAE'] }], result: '$∠ECB = 120° ÷ 2 = 60°$' },
                },
              ],
            },
            {
              q: '$∠CBE$',
              steps: [
                {
                  q: '$∠CBE =$',
                  choices: ['$30°$', '$60°$', '$15°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيطية $∠CBE$ نصف المركزية $∠CAE$ المشتركة معها بالقوس $CE$',
                  explain: { kind: 'figure', figure: T8, steps: [{ text: '$∠CBE$ محيطية تقابل القوس $CE$', hl: ['∠CBE'] }, { text: 'المركزية المشتركة معها $∠CAE = 60°$', hl: ['∠CAE'] }, { text: 'وللتحقق: $∠BEC = 90°$ (تقابل القطر) و $90° + 60° + 30° = 180°$' }], result: '$∠CBE = 60° ÷ 2 = 30°$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 56,
          q: 'دائرة مركزها $O$ وقطرها $[AB]$ حيث $AB = 8 cm$. نضع على الدائرة نقطة $E$ تحقق $∠BAE = 52°$ ، ثم نضع على القوس $AB$ التي لا تضم $E$ نقطة $K$.',
          parts: [
            {
              q: 'أثبت أن المثلث $AEB$ قائم الزاوية.',
              steps: [
                {
                  q: 'الزاوية $∠AEB$ :',
                  choices: ['محيطية تقابل القطر $[AB]$ ، فهي قائمة', 'مركزية تقابل القطر $[AB]$', 'محيطية قياسها $52°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                  explain: { kind: 'figure', figure: T10, steps: [{ text: '$[AB]$ قطر و $E$ على الدائرة', hl: ['AB', 'E'] }, { text: '$∠AEB$ محيطية تقابل القطر', hl: ['∠AEB'] }], result: 'المثلث $AEB$ قائم في $E$' },
                },
              ],
            },
            {
              q: 'احسب قياس كلّ من $∠BOE$ و $∠BKE$',
              steps: [
                {
                  q: '$∠BOE$ و $∠BAE$ تشتركان بالقوس $BE$ ، إذن:',
                  choices: ['$∠BOE = 2 ∠BAE$', '$∠BOE = ∠BAE$', '$∠BOE = 1/2 ∠BAE$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المركزية ضعف المحيطية المشتركة معها بالقوس.',
                  explain: { kind: 'figure', figure: T10, steps: [{ text: '$∠BAE$ محيطية تقابل القوس $BE$', hl: ['∠BAE'] }, { text: '$∠BOE$ المركزية المشتركة معها', hl: ['∠BOE'] }], result: '$∠BOE = 2 ∠BAE$' },
                },
                {
                  q: '$∠BOE =$',
                  choices: ['$104°$', '$52°$', '$26°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠BOE = 2 × 52°$', '$∠BOE = 104°$'] },
                },
                {
                  q: '$∠BKE =$',
                  choices: ['$52°$', '$104°$', '$128°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$∠BKE$ و $∠BAE$ محيطيتان مشتركتان بالقوس $BE$',
                  explain: { kind: 'figure', figure: T10, steps: [{ text: '$K$ و $A$ خارج القوس $BE$ ، فـ $∠BKE$ و $∠BAE$ تقابلانه', hl: ['∠BKE', '∠BAE'] }, { text: 'أو: $∠BKE = 1/2 ∠BOE = 104° ÷ 2$', hl: ['∠BOE'] }], result: '$∠BKE = 52°$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          q: 'دائرة مركزها $O$ ونصف قطرها $4 cm$. $A$ و $B$ نقطتان منها تحققان $∠AOB = 70°$ ، و $C$ هي النقطة المقابلة قطرياً للنقطة $A$.',
          parts: [
            {
              q: 'أثبت أن المثلث $ABC$ قائم الزاوية.',
              steps: [
                {
                  q: 'الزاوية $∠ABC$ :',
                  choices: ['محيطية تقابل القطر $[AC]$ ، فهي قائمة', 'مركزية قياسها $70°$', 'محيطية قياسها $35°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                  explain: { kind: 'figure', figure: T11, steps: [{ text: '$C$ مقابلة قطرياً لـ $A$ ، فـ $[AC]$ قطر', hl: ['AC'] }, { text: '$∠ABC$ محيطية تقابل القطر', hl: ['∠ABC'] }], result: 'المثلث $ABC$ قائم في $B$' },
                },
              ],
            },
            {
              q: 'احسب قياس الزاوية $∠ACB$',
              steps: [
                {
                  q: '$∠ACB =$',
                  choices: ['$35°$', '$70°$', '$140°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المحيطية $∠ACB$ نصف المركزية $∠AOB$ المشتركة معها بالقوس $AB$',
                  explain: { kind: 'figure', figure: T11, steps: [{ text: '$∠ACB$ محيطية تقابل القوس $AB$', hl: ['∠ACB'] }, { text: 'المركزية المشتركة معها $∠AOB = 70°$', hl: ['∠AOB'] }], result: '$∠ACB = 70° ÷ 2 = 35°$' },
                },
              ],
            },
            {
              q: 'احسب الطول $AB$ مقرباً إلى أقرب ميليمتر.',
              steps: [
                {
                  q: 'في المثلث $ABC$ القائم في $B$ :',
                  choices: ['$AB = AC × sin ACB$', '$AB = AC × cos ACB$', '$AB = AC × tan ACB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الجيب = المقابل ÷ الوتر، و $[AB]$ يقابل الزاوية $C$',
                  explain: { kind: 'figure', figure: T11, steps: [{ text: 'الوتر $[AC]$ ، والضلع المقابل للزاوية $C$ هو $[AB]$', hl: ['AC', 'AB', '∠ACB'] }], result: '$sin ACB = AB/AC$' },
                },
                {
                  q: '$AC = 2 × 4 = 8 cm$ ، نعوّض:',
                  choices: ['$AB = 8 × sin 35°$', '$AB = 4 × sin 35°$', '$AB = 8 × sin 70°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AC$ قطر $= 8 cm$', '$∠ACB = 35°$', '$AB = 8 × sin 35°$'] },
                },
                {
                  q: '$AB ≈$',
                  choices: ['$4.6 cm$', '$2.3 cm$', '$7.5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$sin 35° ≈ 0.5736$', '$8 × 0.5736 ≈ 4.589$', '$AB ≈ 4.6 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          figure: T12,
          q: 'دائرة قطرها $AH = 9 cm$. و $M$ نقطة من الدائرة تحقق $AM = 4.5 cm$ ، و $T$ نقطة أخرى منها.',
          parts: [
            {
              q: 'تحقّق من أن المثلث $MAH$ قائم الزاوية.',
              steps: [
                {
                  q: 'الزاوية $∠HMA$ :',
                  choices: ['محيطية تقابل القطر $[AH]$ ، فهي قائمة', 'قياسها $60°$', 'مركزية تقابل القطر $[AH]$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                  explain: { kind: 'figure', figure: T12, steps: [{ text: '$[AH]$ قطر', hl: ['HA'] }, { text: '$∠HMA$ محيطية تقابله', hl: ['∠HMA'] }], result: 'المثلث $MAH$ قائم في $M$' },
                },
              ],
            },
            {
              q: 'احسب قياس الزاوية $∠MHA$',
              steps: [
                {
                  q: 'في المثلث $MAH$ القائم في $M$ :',
                  choices: ['$sin MHA = AM/AH = 4.5/9$', '$cos MHA = AM/AH = 4.5/9$', '$tan MHA = AM/AH = 4.5/9$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$[AM]$ يقابل الزاوية $H$ و $[AH]$ هو الوتر.',
                  explain: { kind: 'figure', figure: T12, steps: [{ text: 'الضلع المقابل للزاوية $H$ هو $[AM]$', hl: ['MA', '∠MHA'] }, { text: 'الوتر $[AH]$', hl: ['HA'] }], result: '$sin MHA = 4.5/9 = 1/2$' },
                },
                {
                  q: '$∠MHA =$',
                  choices: ['$30°$', '$60°$', '$45°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$sin MHA = 1/2$', '$sin 30° = 1/2$', '$∠MHA = 30°$'] },
                },
              ],
            },
            {
              q: 'ما قياس الزاوية $∠HTM$ ؟',
              steps: [
                {
                  q: '$∠HTM$ و $∠HAM$ محيطيتان تقابلان القوس $HM$ ، إذن:',
                  choices: ['$∠HTM = ∠HAM$', '$∠HTM = ∠MHA$', '$∠HTM = 2 ∠HAM$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المحيطيتان المشتركتان بالقوس متساويتان.',
                  explain: { kind: 'figure', figure: T12, steps: [{ text: '$∠HTM$ تقابل القوس $HM$', hl: ['∠HTM'] }, { text: '$∠HAM$ تقابل القوس نفسه', hl: ['∠HAM'] }], result: '$∠HTM = ∠HAM$' },
                },
                {
                  q: '$∠HAM = 90° − 30°$ ، إذن $∠HTM =$',
                  choices: ['$60°$', '$30°$', '$120°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['في المثلث القائم $MAH$ : $∠HAM = 90° − 30° = 60°$', '$∠HTM = ∠HAM = 60°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          q: 'دائرة مركزها $O$. نضع النقاط $A$ و $B$ و $C$ ، بهذا الترتيب، على الدائرة بحيث يكون $∠AOB = ∠BOC = 100°$ ، ثم نضع نقطة $D$ على القوس $AC$ التي لا تضم $B$.',
          parts: [
            {
              q: 'احسب قياس الزاوية $∠ADB$',
              steps: [
                {
                  q: '$∠ADB$ تقابل القوس $AB$ ، إذن:',
                  choices: ['$∠ADB = 1/2 ∠AOB$', '$∠ADB = ∠AOB$', '$∠ADB = 2 ∠AOB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المحيطية نصف المركزية المشتركة معها بالقوس.',
                  explain: { kind: 'figure', figure: T13, steps: [{ text: '$∠ADB$ محيطية تقابل القوس $AB$', hl: ['∠ADB'] }, { text: 'المركزية المشتركة معها $∠AOB$', hl: ['∠AOB'] }], result: '$∠ADB = 1/2 ∠AOB$' },
                },
                {
                  q: '$∠ADB =$',
                  choices: ['$50°$', '$100°$', '$80°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠ADB = 100° ÷ 2$', '$∠ADB = 50°$'] },
                },
              ],
            },
            {
              q: 'أثبت أن نصف المستقيم $[DB)$ منصف للزاوية $∠ADC$',
              steps: [
                {
                  q: '$∠BDC$ تقابل القوس $BC$ ، إذن $∠BDC =$',
                  choices: ['$50°$', '$100°$', '$25°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: T13, steps: [{ text: '$∠BDC$ محيطية والمركزية المشتركة معها $∠BOC = 100°$', hl: ['∠BDC', '∠BOC'] }], result: '$∠BDC = 100° ÷ 2 = 50°$' },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$∠ADB = ∠BDC = 50°$ ، فـ $[DB)$ منصف للزاوية $∠ADC$', '$∠ADB + ∠BDC = 180°$', '$∠ADB = 2 ∠BDC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'القوسان $AB$ و $BC$ متساويان فالمحيطيتان اللتان تقابلانهما متساويتان.',
                  explain: { kind: 'figure', figure: T13, steps: [{ text: '$∠ADB = 50°$ و $∠BDC = 50°$', hl: ['∠ADB', '∠BDC'] }], result: '$[DB)$ يقسم $∠ADC$ إلى زاويتين متساويتين' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          figure: T14,
          q: '$C$ و $D$ نقطتان من نصف دائرة مركزها $O$ وقطرها $[AB]$ تحقّقان $∠BOC = 30°$ و $∠BAD = 45°$.',
          parts: [
            {
              q: 'ما طبيعة المثلث $ADB$ ؟ اشرح إجابتك.',
              steps: [
                {
                  q: '$∠ADB$ تقابل القطر $[AB]$ ، فقياسها:',
                  choices: ['$90°$', '$45°$', '$135°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الزاوية المحيطية التي تقابل قطراً قائمة.',
                  explain: { kind: 'figure', figure: T14, steps: [{ text: '$[AB]$ قطر', hl: ['AB'] }, { text: '$∠ADB$ محيطية تقابله', hl: ['∠ADB'] }], result: '$∠ADB = 90°$' },
                },
                {
                  q: 'و $∠DAB = 45°$ ، إذن المثلث $ADB$ :',
                  choices: ['قائم في $D$ ومتساوي الساقين', 'قائم في $D$ فقط', 'متساوي الأضلاع'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$∠DBA = 180° − (90° + 45°) = 45° = ∠DAB$',
                  explain: { kind: 'figure', figure: T14, steps: [{ text: '$∠DBA = 180° − (90° + 45°) = 45°$', hl: ['∠BAD'] }, { text: 'زاويتا القاعدة متساويتان فـ $DA = DB$', hl: ['AD', 'DB'] }], result: '$ADB$ قائم ومتساوي الساقين' },
                },
              ],
            },
            {
              q: 'ما طبيعة المثلث $COD$ ؟ اشرح إجابتك.',
              steps: [
                {
                  q: '$∠BOD = 2 ∠BAD =$',
                  choices: ['$90°$', '$45°$', '$135°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المركزية ضعف المحيطية المشتركة معها بالقوس $BD$',
                  explain: { kind: 'figure', figure: T14, steps: [{ text: '$∠BAD = 45°$ و $∠BOD$ تشترك معها بالقوس $BD$', hl: ['∠BAD', '∠BOD'] }], result: '$∠BOD = 90°$' },
                },
                {
                  q: '$∠COD = ∠BOD − ∠BOC =$',
                  choices: ['$60°$', '$120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: T14, steps: [{ text: '$∠BOD = 90°$ و $∠BOC = 30°$', hl: ['∠BOD', '∠BOC'] }], result: '$∠COD = 90° − 30° = 60°$', hl: ['∠COD'] },
                },
                {
                  q: 'و $OC = OD$ ، إذن المثلث $COD$ :',
                  choices: ['متساوي الأضلاع', 'قائم في $O$', 'منفرج الزاوية'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مثلث متساوي الساقين فيه زاوية $60°$ هو متساوي الأضلاع.',
                  explain: { kind: 'figure', figure: T14, steps: [{ text: '$OC = OD$ (نصفا قطر)', hl: ['OC', 'OD'] }, { text: 'زاوية الرأس $60°$ فكل من زاويتي القاعدة $(180° − 60°) ÷ 2 = 60°$', hl: ['∠COD'] }], result: '$COD$ متساوي الأضلاع' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          figure: T15,
          q: '$MNPQ$ مربع، و $ABCDEFGH$ مثمن مشار إليه في الشكل المرافق (أضلاع المربع مقسومة إلى ثلاثة أجزاء متساوية).',
          parts: [
            {
              q: 'هل هذا المثمن منتظم؟ اشرح.',
              steps: [
                {
                  q: 'إذا كان طول ضلع المربع $3a$ :',
                  choices: ['$AB = a$ و $BC = a√2$', '$AB = BC = a$', '$AB = a$ و $BC = 2a$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$[BC]$ وتر المثلث القائم $BNC$ الذي ضلعاه القائمتان $a$',
                  explain: { kind: 'figure', figure: T15, steps: [{ text: '$AB = MN ÷ 3 = a$', hl: ['AB'] }, { text: 'المثلث $BNC$ قائم في $N$ و $BN = NC = a$', hl: ['BN', 'NC', '∠BNC'] }], result: '$BC = √(a² + a²) = a√2$', hl: ['BC'] },
                },
                {
                  q: 'إذن المثمن:',
                  choices: ['ليس منتظماً لأن أضلاعه غير متساوية', 'منتظم لأن زواياه متساوية', 'منتظم لأن رؤوسه على أضلاع المربع'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المضلع المنتظم أضلاعه متساوية وزواياه متساوية معاً.',
                  explain: { kind: 'lines', lines: ['$AB = a$ و $BC = a√2$ ، فـ $AB ≠ BC$', 'زوايا المثمن متساوية (كل منها $135°$) لكن ذلك لا يكفي', 'المثمن ليس منتظماً'] },
                },
              ],
            },
            {
              q: '$𝒜$ هي مساحة المربع $MNPQ$ و $𝒜′$ مساحة المثمن. اشرح لماذا $𝒜′ = 7/9 𝒜$',
              steps: [
                {
                  q: 'مساحة المثلثات الأربعة المقصوصة من زوايا المربع:',
                  choices: ['$4 × 1/2 a² = 2a²$', '$4 × a² = 4a²$', '$4 × 1/2 × (a√2)² = 4a²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'كل مثلث قائم ضلعاه القائمتان $a$ ، فمساحته $1/2 a²$',
                  explain: { kind: 'figure', figure: T15, steps: [{ text: 'المثلث $HMA$ قائم في $M$ و $MH = MA = a$', hl: ['HM', 'MA', '∠HMA'] }, { text: 'مساحته $1/2 a²$ ، والمثلثات الأربعة طبوقة' }], result: 'مساحتها معاً $2a²$' },
                },
                {
                  q: 'و $𝒜 = (3a)² = 9a²$ ، إذن:',
                  choices: ['$𝒜′ = 9a² − 2a² = 7a² = 7/9 𝒜$', '$𝒜′ = 9a² − 4a² = 5a² = 5/9 𝒜$', '$𝒜′ = 9a² − a² = 8a² = 8/9 𝒜$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$𝒜 = 9a²$', '$𝒜′ = 9a² − 2a² = 7a²$', '$𝒜′/𝒜 = 7a²/9a² = 7/9$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    // ——————————————————————————————————————————————
    {
      title: 'لإحراز تقدّم',
      page: '58 – 59',
      hint: 'مسائل 16 – 21',
      items: [
        {
          kind: 'exercise',
          page: 58,
          q: 'رباعي دائري: $ABCD$ رباعي دائري (رباعي مرسوم في دائرة) مركزها $O$. نعلم أن $∠ADC = 72°$. احسب قياس الزاوية $∠ABC$',
          parts: [
            {
              q: 'احسب $∠ABC$',
              steps: [
                {
                  q: '$∠ABC$ و $∠ADC$ زاويتان متقابلتان في رباعي دائري، إذن:',
                  choices: ['$∠ABC + ∠ADC = 180°$', '$∠ABC = ∠ADC$', '$∠ABC = 2 ∠ADC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الزاويتان المتقابلتان في رباعي دائري متكاملتان.',
                  explain: { kind: 'figure', figure: T16, steps: [{ text: '$B$ و $D$ رأسان متقابلان', hl: ['∠ADC', '∠ABC'] }], result: '$∠ABC + ∠ADC = 180°$' },
                },
                {
                  q: '$∠ABC =$',
                  choices: ['$108°$', '$72°$', '$144°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠ABC = 180° − 72°$', '$∠ABC = 108°$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 58,
          q: 'وتران متعامدان: $A$ و $B$ و $C$ و $D$ أربع نقاط من دائرة مركزها $O$ ، والوتران $[AB]$ و $[CD]$ متعامدان في $E$. اكبس على الشكل:',
          figure: T17,
          tasks: [
            {
              q: 'الزاوية المحيطية التي تقابل القوس $AC$ نفسه مع $∠ADC$',
              answer: '∠ABC',
              mark: 5,
              why: 'المحيطيتان المشتركتان بالقوس متساويتان.',
              explain: { kind: 'figure', figure: T17, steps: [{ text: '$∠ADC$ ضلعاها يمران بـ $A$ و $C$', hl: ['∠ADC'] }, { text: 'المحيطية الأخرى التي ضلعاها يمران بـ $A$ و $C$ رأسها $B$', hl: ['∠ABC'] }], result: '$∠ADC = ∠ABC$' },
              result: '$∠ADC = ∠ABC$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 58,
          figure: T17,
          q: 'وتران متعامدان: $A$ و $B$ و $C$ و $D$ أربع نقاط من دائرة مركزها $O$. الوتران $[AB]$ و $[CD]$ متعامدان في $E$ ، و $∠BCD = 69°$.',
          parts: [
            {
              q: 'احسب قياس الزاوية $∠ADC$',
              steps: [
                {
                  q: 'في المثلث $EBC$ القائم في $E$ :',
                  choices: ['$∠EBC = 90° − 69° = 21°$', '$∠EBC = 180° − 69° = 111°$', '$∠EBC = 69°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'الزاويتان الحادتان في المثلث القائم متتامتان.',
                  explain: { kind: 'figure', figure: T17, steps: [{ text: '$∠BEC = 90°$ و $∠BCE = 69°$', hl: ['∠BCD'] }, { text: '$∠EBC = ∠ABC$', hl: ['∠ABC'] }], result: '$∠ABC = 90° − 69° = 21°$' },
                },
                {
                  q: '$∠ADC = ∠ABC$ (تقابلان القوس $AC$) ، إذن $∠ADC =$',
                  choices: ['$21°$', '$69°$', '$42°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: T17, steps: [{ text: '$∠ADC$ و $∠ABC$ محيطيتان تقابلان القوس $AC$', hl: ['∠ADC', '∠ABC'] }], result: '$∠ADC = 21°$' },
                },
              ],
            },
            {
              q: 'ارسم المتوسط المتعلق بالضلع $[BC]$ في المثلث $EBC$ ، ولتكن $F$ نقطة تلاقيه مع $[BC]$. ما طبيعة المثلث $EFC$ ؟ استنتج قياس الزاوية $∠CEF$',
              steps: [
                {
                  q: 'طبيعة المثلث $EFC$ :',
                  choices: ['متساوي الساقين: $FE = FC$', 'متساوي الأضلاع', 'قائم في $F$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'في المثلث القائم، المتوسط المتعلق بالوتر يساوي نصف الوتر.',
                  explain: { kind: 'figure', figure: T17F, steps: [{ text: '$EBC$ قائم في $E$ و $F$ منتصف الوتر $[BC]$', hl: ['BF', 'FC'] }, { text: 'المتوسط المتعلق بالوتر نصفه: $FE = FB = FC$', hl: ['EF'] }], result: '$EFC$ متساوي الساقين رأسه $F$' },
                },
                {
                  q: '$∠CEF =$',
                  choices: ['$69°$', '$21°$', '$42°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'زاويتا القاعدة في المثلث المتساوي الساقين متساويتان.',
                  explain: { kind: 'figure', figure: T17F, steps: [{ text: '$FE = FC$ ، فـ $∠CEF = ∠ECF$', hl: ['∠CEF'] }, { text: '$∠ECF = ∠BCD = 69°$', hl: ['∠BCD'] }], result: '$∠CEF = 69°$' },
                },
              ],
            },
            {
              q: 'يقطع المستقيم $(EF)$ القطعة $[AD]$ في النقطة $H$. ما قياس $∠DEH$ ؟ استنتج قياس $∠DHE$ ودور المستقيم $(EH)$ في المثلث $ADE$',
              steps: [
                {
                  q: '$∠DEH =$',
                  choices: ['$69°$', '$21°$', '$90°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$∠DEH$ و $∠CEF$ متقابلتان بالرأس.',
                  explain: { kind: 'figure', figure: T17F, steps: [{ text: '$D$ و $E$ و $C$ على استقامة، و $H$ و $E$ و $F$ على استقامة', hl: ['∠CEF', '∠DEH'] }], result: '$∠DEH = ∠CEF = 69°$' },
                },
                {
                  q: 'في المثلث $DEH$ : $∠DHE = 180° − (69° + 21°) =$',
                  choices: ['$90°$', '$69°$', '$111°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$∠EDH = ∠ADC = 21°$',
                  explain: { kind: 'figure', figure: T17F, steps: [{ text: '$∠DEH = 69°$', hl: ['∠DEH'] }, { text: '$∠EDH = ∠ADC = 21°$', hl: ['∠ADC'] }], result: '$∠DHE = 90°$', hl: ['∠DHE'] },
                },
                {
                  q: 'إذن المستقيم $(EH)$ في المثلث $ADE$ :',
                  choices: ['ارتفاع', 'متوسط', 'منصف'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$(EH)$ يمر من الرأس $E$ ويعامد الضلع المقابل $[AD]$',
                  explain: { kind: 'figure', figure: T17F, steps: [{ text: '$∠DHE = 90°$ ، فـ $(EH) ⊥ (AD)$', hl: ['∠DHE', 'EH'] }], result: '$(EH)$ ارتفاع في المثلث $ADE$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 58,
          figure: T18,
          q: 'زاوية داخلية في دائرة: $E$ و $B$ و $C$ و $D$ أربع نقاط من دائرة مركزها $O$. $∠BOC = 50°$ و $∠DOE = 120°$. $(BE)$ و $(DC)$ متقاطعان في $A$.',
          parts: [
            {
              q: 'احسب قياس الزاوية $∠DAE$ (زاوية داخلية في الدائرة).',
              steps: [
                {
                  q: 'نرسم $[BD]$. في المثلث $ABD$ الزاوية $∠DAE$ خارجية، فهي تساوي:',
                  choices: ['$∠ABD + ∠ADB$', '$∠ABD − ∠ADB$', '$180° − ∠ABD$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الزاوية الخارجية في مثلث تساوي مجموع الزاويتين الداخليتين البعيدتين عنها.',
                  explain: { kind: 'figure', figure: T18X, steps: [{ text: '$B$ و $A$ و $E$ على استقامة، فـ $∠DAE$ خارجية للمثلث $ABD$', hl: ['∠DAE', 'BD'] }], result: '$∠DAE = ∠ABD + ∠ADB$' },
                },
                {
                  q: '$∠ABD = 1/2 ∠DOE$ و $∠ADB = 1/2 ∠BOC$ ، نعوّض:',
                  choices: ['$60° + 25°$', '$120° + 50°$', '$60° − 25°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: T18X, steps: [{ text: '$∠ABD = ∠DBE$ تقابل القوس $DE$ : $120° ÷ 2 = 60°$', hl: ['∠DBE', '∠DOE'] }, { text: '$∠ADB = ∠BDC$ تقابل القوس $BC$ : $50° ÷ 2 = 25°$', hl: ['∠BDC', '∠BOC'] }], result: '$∠DAE = 60° + 25°$' },
                },
                {
                  q: '$∠DAE =$',
                  choices: ['$85°$', '$170°$', '$35°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠DAE = 60° + 25°$', '$∠DAE = 85°$', 'أي $(120° + 50°) ÷ 2$'] },
                },
              ],
            },
            {
              q: 'اكتب نصاً بحساب قياس الزاوية الداخلية في الدائرة.',
              steps: [
                {
                  q: 'قياس الزاوية الداخلية في الدائرة يساوي:',
                  choices: [
                    'نصف مجموع قياسي القوسين المحصورين بين ضلعيها وامتداديهما',
                    'مجموع قياسي القوسين المحصورين بين ضلعيها وامتداديهما',
                    'نصف الفرق بين قياسي القوسين المحصورين بين ضلعيها وامتداديهما',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$∠DAE = 1/2 ∠DOE + 1/2 ∠BOC$', '$∠DAE = 1/2 (∠DOE + ∠BOC)$', 'نصف مجموع القوسين $DE$ و $BC$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 59,
          figure: T19,
          q: 'مخمّس منتظم ودائرة: $ABCDE$ مخمّس منتظم مركزه $G$.',
          parts: [
            {
              q: 'احسب قياس الزاوية $∠CGD$',
              steps: [
                {
                  q: '$∠CGD =$',
                  choices: ['$360°/5 = 72°$', '$180°/5 = 36°$', '$540°/5 = 108°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$∠CGD = 360°/n$ و $n = 5$',
                  explain: { kind: 'figure', figure: T19, steps: [{ text: '$[CD]$ ضلع و $G$ المركز', hl: ['CD', 'G'] }, { text: '$∠CGD = 360°/5$', hl: ['∠CGD'] }], result: '$∠CGD = 72°$' },
                },
              ],
            },
            {
              q: 'احسب قياس الزاوية $∠EAB$',
              steps: [
                {
                  q: 'المثلث $GAB$ متساوي الساقين و $∠AGB = 72°$ ، إذن $∠GAB =$',
                  choices: ['$54°$', '$72°$', '$36°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: T19X, steps: [{ text: '$GA = GB$ و $∠AGB = 72°$', hl: ['GA', 'GB', '∠AGB'] }], result: '$∠GAB = (180° − 72°) ÷ 2 = 54°$', hl: ['∠GAB'] },
                },
                {
                  q: '$[AG)$ منصف للزاوية $∠EAB$ ، إذن $∠EAB =$',
                  choices: ['$108°$', '$72°$', '$54°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: T19X, steps: [{ text: '$∠EAB = 2 × ∠GAB$', hl: ['∠EAB'] }], result: '$∠EAB = 2 × 54° = 108°$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 59,
          figure: T20,
          q: 'تأمّل مستطيلاً $ABCD$ يتقاطع قطراه في $O$ ، و $(AK) ⊥ (BD)$ و $(BJ) ⊥ (AC)$ و $(OI) ⊥ (AB)$.',
          parts: [
            {
              q: 'سمِّ كل رباعي دائري في الشكل مع التعليل.',
              steps: [
                {
                  q: 'الرباعي $AIOK$ دائري لأن:',
                  choices: ['$∠AIO + ∠AKO = 90° + 90° = 180°$', '$AI = IO$', '$∠IAK = ∠IOK$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'إذا تكاملت زاويتان متقابلتان في رباعي كان دائرياً.',
                  explain: { kind: 'figure', figure: T20, steps: [{ text: '$∠AIO = 90°$', hl: ['∠AIO'] }, { text: '$∠AKO = 90°$ ، وهما متقابلتان في $AIOK$', hl: ['∠AKO'] }], result: 'متكاملتان ⇒ $AIOK$ دائري' },
                },
                {
                  q: 'وبالطريقة نفسها الرباعي الدائري:',
                  choices: ['$BIOJ$', '$AKJD$', '$IBCO$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: T20, steps: [{ text: '$∠BIO = 90°$ و $∠BJO = 90°$ متقابلتان', hl: ['∠BJO'] }], result: '$BIOJ$ دائري' },
                },
                {
                  q: 'الرباعي $AKJB$ دائري لأن:',
                  choices: ['$∠AKB = ∠AJB = 90°$ و $K$ و $J$ في جهة واحدة من $[AB]$', '$∠KAB + ∠JBA = 180°$', '$AK = BJ$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'إذا تساوت زاويتان تنظران إلى $[AB]$ من جهة واحدة كانت النقاط الأربع على دائرة.',
                  explain: { kind: 'figure', figure: T20, steps: [{ text: '$∠AKB = 90°$', hl: ['∠AKO'] }, { text: '$∠AJB = 90°$', hl: ['∠BJO'] }, { text: '$K$ و $J$ في جهة واحدة من $[AB]$' }], result: '$A$ و $K$ و $J$ و $B$ على دائرة واحدة' },
                },
              ],
            },
            {
              q: 'أثبت أن المستقيمات $(BJ)$ و $(AK)$ و $(IO)$ تتلاقى في نقطة واحدة.',
              steps: [
                {
                  q: 'في المثلث $OAB$ ، المستقيمات $(AK)$ و $(BJ)$ و $(OI)$ هي:',
                  choices: ['ارتفاعاته، فهي تتلاقى في نقطة واحدة', 'متوسطاته', 'منصفات زواياه'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'ارتفاعات المثلث تتلاقى في نقطة واحدة.',
                  explain: {
                    kind: 'figure',
                    figure: T20,
                    steps: [
                      { text: '$(AK)$ يمر من $A$ ويعامد $(OB)$', hl: ['AK', '∠AKO'] },
                      { text: '$(BJ)$ يمر من $B$ ويعامد $(OA)$', hl: ['BJ', '∠BJO'] },
                      { text: '$(OI)$ يمر من $O$ ويعامد $(AB)$', hl: ['OI', '∠AIO'] },
                    ],
                    result: 'ارتفاعات المثلث $OAB$ تتلاقى في نقطة واحدة',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 59,
          figure: T21,
          q: 'العمل انطلاقاً من مثلث متساوي الأضلاع: $ABC$ مثلث متساوي الأضلاع، والنقطة $O$ هي مركز الدائرة المارة برؤوسه، والنقطة $D$ هي النقطة المقابلة قطرياً للنقطة $B$ في الدائرة.',
          parts: [
            {
              q: 'ما طبيعة المثلث $ABD$ ؟',
              steps: [
                {
                  q: 'المثلث $ABD$ :',
                  choices: ['قائم في $A$', 'متساوي الأضلاع', 'قائم في $D$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$∠BAD$ محيطية تقابل القطر $[BD]$',
                  explain: { kind: 'figure', figure: T21, steps: [{ text: '$[BD]$ قطر', hl: ['BD'] }, { text: '$∠BAD$ محيطية تقابله', hl: ['∠BAD'] }], result: '$ABD$ قائم في $A$' },
                },
              ],
            },
            {
              q: 'ما قياس الزاوية $∠ADB$ ؟ معللاً إجابتك.',
              steps: [
                {
                  q: '$∠ADB$ و $∠ACB$ تقابلان القوس $AB$ ، إذن:',
                  choices: ['$∠ADB = ∠ACB = 60°$', '$∠ADB = 2 ∠ACB = 120°$', '$∠ADB = 1/2 ∠ACB = 30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيطيتان المشتركتان بالقوس متساويتان، و $∠ACB = 60°$ في المثلث المتساوي الأضلاع.',
                  explain: { kind: 'figure', figure: T21, steps: [{ text: '$∠ACB = 60°$', hl: ['∠ACB'] }, { text: '$∠ADB$ تقابل القوس $AB$ نفسه', hl: ['∠ADB'] }], result: '$∠ADB = 60°$' },
                },
              ],
            },
            {
              q: '$(EB)$ و $(EA)$ مماسان للدائرة في $B$ و $A$. أثبت أن المثلث $EBA$ متساوي الأضلاع.',
              steps: [
                {
                  q: 'المماسان المرسومان من $E$ :',
                  choices: ['$EA = EB$', '$EA = AB$', '$(EA) ⊥ (EB)$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'من نقطة خارج الدائرة يُرسم مماسان طولاهما إلى نقطتي التماس متساويان.',
                  explain: { kind: 'figure', figure: T21, steps: [{ text: '$E$ خارج الدائرة، والمماسان يمسانها في $A$ و $B$', hl: ['EA', 'EB'] }], result: '$EA = EB$' },
                },
                {
                  q: 'الزاوية المماسية $∠EBA$ تساوي:',
                  choices: ['$∠ACB = 60°$', '$∠AOB = 120°$', '$30°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'الزاوية المماسية تقاس بنصف القوس الذي تقابله، كالمحيطية.',
                  explain: { kind: 'figure', figure: T21, steps: [{ text: '$∠EBA$ رأسها على الدائرة، ضلع مماس وضلع وتر $[BA]$', hl: ['∠EBA'] }, { text: 'تقابل القوس $AB$ مثل المحيطية $∠ACB$', hl: ['∠ACB'] }], result: '$∠EBA = 60°$' },
                },
                {
                  q: 'إذن المثلث $EBA$ :',
                  choices: ['متساوي الأضلاع: متساوي الساقين وفيه زاوية $60°$', 'قائم في $B$', 'متساوي الساقين فقط'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$EA = EB$ فـ $∠EAB = ∠EBA = 60°$', '$∠AEB = 180° − 120° = 60°$', '$EBA$ متساوي الأضلاع'] },
                },
              ],
            },
            {
              q: 'لتكن $I$ منتصف القطعة $[CD]$ ، ولتكن $J$ نظيرة $O$ بالنسبة إلى النقطة $I$. أثبت أن $(OJ)$ و $(DC)$ متعامدان.',
              steps: [
                {
                  q: 'القطعتان $[OJ]$ و $[CD]$ متناصفتان في $I$ ، إذن $OCJD$ :',
                  choices: ['متوازي أضلاع', 'مستطيل', 'شبه منحرف'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الرباعي الذي قطراه متناصفان متوازي أضلاع.',
                  explain: { kind: 'figure', figure: T21J, steps: [{ text: '$I$ منتصف $[CD]$ و $I$ منتصف $[OJ]$', hl: ['CD', 'OJ', 'I'] }], result: '$OCJD$ متوازي أضلاع' },
                },
                {
                  q: 'و $OC = OD$ (نصفا قطر) ، إذن $OCJD$ :',
                  choices: ['معين، فقطراه $(OJ)$ و $(DC)$ متعامدان', 'مستطيل، فقطراه متساويان', 'مربع'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'متوازي أضلاع فيه ضلعان متجاوران متساويان هو معين، وقطرا المعين متعامدان.',
                  explain: { kind: 'figure', figure: T21J, steps: [{ text: '$OC = OD$', hl: ['OC', 'OD'] }, { text: 'متوازي أضلاع بضلعين متجاورين متساويين: معين', hl: ['CJ', 'DJ'] }], result: 'قطرا المعين متعامدان: $(OJ) ⊥ (DC)$', hl: ['∠OID'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
