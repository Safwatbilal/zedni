import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الرابعة: تمرينات ومسائل (ص 78 – 84).
// النصوص والأرقام والأشكال مأخوذة من صفحات الكتاب نفسها (مو بس من الملاحظات).
// «إجابة صحيحة واحدة على الأقل» (تمرين 2) و«موافق أم غير موافق» (تمرين 3) صارت عبارات صح/غلط.
// ما في بنود دورات بهالملف.

// تمرين 1 (1): متوازي المستطيلات، الوجه الأمامي ABFE
const fBox1: Figure = {
  points: [
    { id: 'A', x: 0, y: 5, at: 'w' },
    { id: 'B', x: 6, y: 5, at: 'ne' },
    { id: 'F', x: 6, y: 0, at: 'se' },
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'D', x: 1.6, y: 6.2, at: 'nw' },
    { id: 'C', x: 7.6, y: 6.2, at: 'ne' },
    { id: 'G', x: 7.6, y: 1.2, at: 'e' },
    { id: 'H', x: 1.6, y: 1.2, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '6 cm' },
    { from: 'B', to: 'F' },
    { from: 'F', to: 'E' },
    { from: 'E', to: 'A', label: '5 cm' },
    { from: 'A', to: 'D', label: '4 cm' },
    { from: 'D', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'G' },
    { from: 'F', to: 'G' },
    { from: 'E', to: 'H', dashed: true },
    { from: 'H', to: 'G', dashed: true },
    { from: 'H', to: 'D', dashed: true },
  ],
  fills: [{ pts: ['A', 'B', 'F', 'E'] }],
}

// تمرين 1 (3): مقطع المخروط بمستوي يحوي محوره
const fCone3: Figure = {
  points: [
    { id: 'S', x: 0, y: 4.8, at: 'n' },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'M', x: -2, y: 0, at: 'w' },
    { id: 'M2', x: 2, y: 0, hide: true },
    { id: 'J', x: 0, y: 1.2, at: 'e' },
    { id: 'I', x: -1.5, y: 1.2, at: 'w' },
  ],
  segments: [
    { from: 'S', to: 'M' },
    { from: 'S', to: 'M2' },
    { from: 'O', to: 'M', label: '20 cm' },
    { from: 'O', to: 'M2', dashed: true },
    { from: 'S', to: 'J', dashed: true },
    { from: 'J', to: 'O', dashed: true },
    { from: 'J', to: 'I' },
  ],
}

// تمرين 1 (5): كرة نصف قطرها 5 والنقاط M و N و P
const fMNP: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'M', x: 1.8, y: 2.4, at: 'e' },
    { id: 'N', x: -3, y: 4, at: 'nw' },
    { id: 'P', x: -5.6, y: -4.2, at: 'sw' },
  ],
  segments: [
    { from: 'O', to: 'M', label: '3' },
    { from: 'O', to: 'N', label: '5' },
    { from: 'O', to: 'P', label: '7' },
  ],
  circles: [{ center: 'O', r: 5 }],
}

// تمرين 1 (6): مستوٍ على بعد 4 cm من مركز كرة نصف قطرها 4 cm
const fTan: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'T', x: 0, y: 4, at: 'n' },
    { id: 'P1', x: -4.5, y: 4, hide: true },
    { id: 'P2', x: 4.5, y: 4, hide: true },
  ],
  segments: [
    { from: 'O', to: 'T', label: '4 cm' },
    { from: 'P1', to: 'P2' },
  ],
  circles: [{ center: 'O', r: 4 }],
  texts: [{ x: 4.2, y: 4.5, text: '(P)' }],
}

// تمرين 2 (1): المكعب والهرم BCDG، والمقطع الموازي لـ ABCD
const cubePts: Figure['points'] = [
  { id: 'A', x: 0, y: 2, at: 'w' },
  { id: 'B', x: 0, y: 0, at: 'sw' },
  { id: 'C', x: 2, y: 0, at: 'se' },
  { id: 'D', x: 2, y: 2, at: 'n' },
  { id: 'E', x: 0.9, y: 2.8, at: 'nw' },
  { id: 'F', x: 0.9, y: 0.8, at: 'w' },
  { id: 'G', x: 2.9, y: 0.8, at: 'e' },
  { id: 'H', x: 2.9, y: 2.8, at: 'ne' },
]
const cubeSegs: NonNullable<Figure['segments']> = [
  { from: 'A', to: 'B' },
  { from: 'B', to: 'C' },
  { from: 'C', to: 'D' },
  { from: 'D', to: 'A' },
  { from: 'A', to: 'E' },
  { from: 'E', to: 'H' },
  { from: 'H', to: 'D' },
  { from: 'H', to: 'G' },
  { from: 'G', to: 'C' },
  { from: 'B', to: 'F', dashed: true },
  { from: 'F', to: 'G', dashed: true },
  { from: 'F', to: 'E', dashed: true },
  { from: 'B', to: 'D' },
  { from: 'D', to: 'G' },
  { from: 'B', to: 'G', dashed: true },
]
const fCube: Figure = { points: cubePts, segments: cubeSegs, fills: [{ pts: ['B', 'C', 'D'] }] }
const fCubeCut: Figure = {
  points: [
    ...cubePts,
    { id: 'P', x: 1.45, y: 0.4, hide: true },
    { id: 'Q', x: 2.45, y: 0.4, hide: true },
    { id: 'R', x: 2.45, y: 1.4, hide: true },
  ],
  segments: [...cubeSegs, { from: 'P', to: 'Q', color: '#2563eb' }, { from: 'Q', to: 'R', color: '#2563eb' }, { from: 'R', to: 'P', color: '#2563eb' }],
  fills: [{ pts: ['B', 'C', 'D'] }, { pts: ['P', 'Q', 'R'] }],
}

// تمرين 2 (2): قطر AB في سطح كروي
const fDiam: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -2.5, y: 0, at: 'w' },
    { id: 'B', x: 2.5, y: 0, at: 'e' },
  ],
  segments: [{ from: 'A', to: 'O' }, { from: 'O', to: 'B' }],
  circles: [{ center: 'O', r: 2.5 }],
}

// تمرين 2 (3): B و C على سطح كروي مركزه A ، و I منتصف BC
const fABC: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 2.82, y: 1.03, at: 'ne' },
    { id: 'C', x: 1.5, y: -2.6, at: 'se' },
    { id: 'I', x: 2.16, y: -0.79, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B', mark: 1 },
    { from: 'A', to: 'C', mark: 1 },
    { from: 'B', to: 'I', mark: 2 },
    { from: 'I', to: 'C', mark: 2 },
    { from: 'A', to: 'I', dashed: true },
  ],
  circles: [{ center: 'A', r: 3 }],
  angles: [{ at: 'I', from: 'A', to: 'B', right: true }],
}

// تمرين 4: متوازي المستطيلات، I منتصف AD
const fBox4: Figure = {
  points: [
    { id: 'D', x: 0, y: 2, at: 'w' },
    { id: 'A', x: 8, y: 2, at: 'n' },
    { id: 'B', x: 8, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'H', x: 1.5, y: 3.2, at: 'nw' },
    { id: 'E', x: 9.5, y: 3.2, at: 'ne' },
    { id: 'F', x: 9.5, y: 1.2, at: 'e' },
    { id: 'G', x: 1.5, y: 1.2, hide: true },
    { id: 'I', x: 4, y: 2, at: 's' },
  ],
  segments: [
    { from: 'D', to: 'I', mark: 1 },
    { from: 'I', to: 'A', mark: 1 },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'H' },
    { from: 'H', to: 'E' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'F' },
    { from: 'B', to: 'F' },
    { from: 'I', to: 'E', color: '#2563eb' },
  ],
  angles: [{ at: 'A', from: 'I', to: 'E', right: true }],
}

// تمرين 5: مقطع المخروط (R = 6) في منتصف الارتفاع، بمستوي يحوي المحور
const fCone5: Figure = {
  points: [
    { id: 'S', x: 0, y: 5, at: 'n' },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'M', x: 3, y: 0, hide: true },
    { id: 'M2', x: -3, y: 0, hide: true },
    { id: 'I', x: 0, y: 2.5, at: 'w' },
    { id: 'K', x: 1.5, y: 2.5, hide: true },
  ],
  segments: [
    { from: 'S', to: 'M' },
    { from: 'S', to: 'M2' },
    { from: 'O', to: 'M', label: '6 cm' },
    { from: 'O', to: 'M2', dashed: true },
    { from: 'S', to: 'I', dashed: true, mark: 1 },
    { from: 'I', to: 'O', dashed: true, mark: 1 },
    { from: 'I', to: 'K' },
  ],
}

// تمرين 9: المثلث IGJ القائم في G (في الوجه BCGF)
const fIGJ: Figure = {
  points: [
    { id: 'G', x: 0, y: 0, at: 'se' },
    { id: 'I', x: -4, y: 0, at: 'sw' },
    { id: 'J', x: 0, y: 3.5, at: 'ne' },
  ],
  segments: [
    { from: 'I', to: 'G', label: '4 cm' },
    { from: 'G', to: 'J', label: '3.5 cm' },
    { from: 'I', to: 'J' },
  ],
  angles: [{ at: 'G', from: 'I', to: 'J', right: true }],
}

// تمرين 10: قاعدة الأسطوانة، AOB = 90°
const fBase10: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -2.12, y: 2.12, at: 'nw' },
    { id: 'B', x: 2.12, y: 2.12, at: 'ne' },
  ],
  segments: [
    { from: 'O', to: 'A', label: '3' },
    { from: 'O', to: 'B', label: '3' },
    { from: 'A', to: 'B' },
  ],
  circles: [{ center: 'O', r: 3 }],
  angles: [{ at: 'O', from: 'A', to: 'B', right: true }],
}

// تمرين 11: قاعدة الأسطوانة والوتر AB
const fBase11: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -8, y: 6, at: 'w' },
    { id: 'B', x: 8, y: 6, at: 'e' },
    { id: 'H', x: 0, y: 6, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'H' },
    { from: 'H', to: 'B' },
    { from: 'O', to: 'H', label: '6' },
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
  ],
  circles: [{ center: 'O', through: 'A' }],
  angles: [{ at: 'H', from: 'O', to: 'B', right: true }],
}

// تمرين 13: الهرم SABC داخل ستة مكعبات حرف كل منها 1 cm
const fBlock: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 2, y: 0, at: 's' },
    { id: 'C', x: 2.5, y: 0.5, at: 'e' },
    { id: 'S', x: 2, y: 3, at: 'n' },
    { id: 'T', x: 0, y: 3, hide: true },
    { id: 'U', x: 0.5, y: 3.5, hide: true },
    { id: 'V', x: 2.5, y: 3.5, hide: true },
    { id: 'X1', x: 0, y: 1, hide: true },
    { id: 'X2', x: 0, y: 2, hide: true },
    { id: 'X3', x: 2, y: 2, hide: true },
    { id: 'X4', x: 1, y: 0, hide: true },
    { id: 'X5', x: 1, y: 3, hide: true },
    { id: 'I', x: 0.67, y: 1, at: 'nw' },
    { id: 'J', x: 2, y: 1, at: 'sw' },
    { id: 'K', x: 2.33, y: 1.33, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'X4' },
    { from: 'X4', to: 'B' },
    { from: 'A', to: 'X1' },
    { from: 'X1', to: 'X2' },
    { from: 'X2', to: 'T' },
    { from: 'T', to: 'X5' },
    { from: 'X5', to: 'S' },
    { from: 'X4', to: 'X5' },
    { from: 'X2', to: 'X3' },
    { from: 'X1', to: 'I' },
    { from: 'T', to: 'U' },
    { from: 'U', to: 'V' },
    { from: 'V', to: 'S' },
    { from: 'V', to: 'C' },
    { from: 'S', to: 'A', color: '#dc2626' },
    { from: 'S', to: 'J', color: '#dc2626' },
    { from: 'J', to: 'B', color: '#dc2626' },
    { from: 'S', to: 'C', color: '#dc2626' },
    { from: 'B', to: 'C', color: '#dc2626' },
    { from: 'A', to: 'C', dashed: true, color: '#dc2626' },
    { from: 'I', to: 'J', color: '#2563eb' },
    { from: 'J', to: 'K', color: '#2563eb' },
    { from: 'I', to: 'K', dashed: true, color: '#2563eb' },
  ],
}

// تمرين 15: المثلث ADH القائم في D (الوجه العلوي)
const fADH: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'D', x: 8, y: 0, at: 'se' },
    { id: 'H', x: 8, y: 6, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'D', label: '8 cm' },
    { from: 'D', to: 'H', label: '6 cm' },
    { from: 'A', to: 'H' },
  ],
  angles: [{ at: 'D', from: 'A', to: 'H', right: true }],
}

// تمرين 18: ABC قائم في A والدائرة المارة برؤوسه
const fRot: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 0, y: 2, at: 'nw' },
    { id: 'C', x: 4, y: 0, at: 'se' },
    { id: 'M', x: 2, y: 1, hide: true },
  ],
  segments: [
    { from: 'A', to: 'B', label: '2 cm' },
    { from: 'A', to: 'C', label: '4 cm' },
    { from: 'B', to: 'C' },
  ],
  circles: [{ center: 'M', through: 'A' }],
  angles: [{ at: 'A', from: 'C', to: 'B', right: true }],
}

// تمرين 19: الكرة الأرضية، N القطب الشمالي و E على خط الاستواء
const fEarth: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'se' },
    { id: 'N', x: 0, y: 4, at: 'n' },
    { id: 'S', x: 0, y: -4, at: 's' },
    { id: 'E', x: -4, y: 0, at: 'w' },
    { id: 'W', x: 4, y: 0, hide: true },
  ],
  segments: [
    { from: 'N', to: 'O', dashed: true },
    { from: 'O', to: 'S', dashed: true },
    { from: 'E', to: 'O', dashed: true },
    { from: 'O', to: 'W', dashed: true, color: '#dc2626' },
    { from: 'N', to: 'E' },
  ],
  circles: [{ center: 'O', r: 4 }],
  angles: [{ at: 'O', from: 'E', to: 'N', right: true }],
}

// تمرين 20: سطح كروي R = 12 ومقطع نصف قطره 8 (الرسم بمقياس النصف)
const fOIJ: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'I', x: 4.47, y: 0, at: 'se' },
    { id: 'J', x: 4.47, y: 4, at: 'ne' },
    { id: 'J2', x: 4.47, y: -4, hide: true },
  ],
  segments: [
    { from: 'O', to: 'I', dashed: true },
    { from: 'I', to: 'J', label: '8 cm' },
    { from: 'I', to: 'J2', color: '#2563eb' },
    { from: 'O', to: 'J', dashed: true, label: '12 cm' },
  ],
  circles: [{ center: 'O', through: 'J' }],
  angles: [{ at: 'I', from: 'O', to: 'J', right: true }],
}

// تمرين 24: متوازي المستطيلات والمقطع IJKL
const fBox24: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 15, y: 0, at: 'se' },
    { id: 'F', x: 15, y: 8, at: 'ne' },
    { id: 'E', x: 0, y: 8, at: 'w' },
    { id: 'C', x: 18, y: 2.4, at: 'e' },
    { id: 'G', x: 18, y: 10.4, at: 'ne' },
    { id: 'H', x: 3, y: 10.4, at: 'nw' },
    { id: 'D', x: 3, y: 2.4, at: 's' },
    { id: 'J', x: 12, y: 8, at: 's' },
    { id: 'I', x: 0, y: 1.6, at: 'w' },
    { id: 'K', x: 15, y: 10.4, at: 'n' },
    { id: 'L', x: 3, y: 4, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '15 cm' },
    { from: 'B', to: 'F' },
    { from: 'F', to: 'J', label: '3' },
    { from: 'J', to: 'E', label: '12 cm' },
    { from: 'E', to: 'I' },
    { from: 'I', to: 'A' },
    { from: 'B', to: 'C', label: '6 cm' },
    { from: 'C', to: 'G', label: '8 cm' },
    { from: 'G', to: 'K' },
    { from: 'K', to: 'H' },
    { from: 'H', to: 'E' },
    { from: 'F', to: 'G' },
    { from: 'A', to: 'D', dashed: true },
    { from: 'D', to: 'C', dashed: true },
    { from: 'D', to: 'L', dashed: true },
    { from: 'L', to: 'H', dashed: true },
    { from: 'A', to: 'F', color: '#dc2626' },
    { from: 'I', to: 'J', color: '#2563eb' },
    { from: 'J', to: 'K', color: '#2563eb' },
    { from: 'K', to: 'L', color: '#2563eb', dashed: true },
    { from: 'L', to: 'I', color: '#2563eb', dashed: true },
    { from: 'I', to: 'K', dashed: true },
  ],
  fills: [{ pts: ['I', 'J', 'K', 'L'] }],
  angles: [{ at: 'J', from: 'I', to: 'K', right: true }, { at: 'I', from: 'J', to: 'K' }],
}

// تمرين 25: مقطع الجذع، المربع ABCD داخل القرص
const fLog: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -14.14, y: 14.14, at: 'nw' },
    { id: 'B', x: 14.14, y: 14.14, at: 'ne' },
    { id: 'C', x: 14.14, y: -14.14, at: 'se' },
    { id: 'D', x: -14.14, y: -14.14, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'O', dashed: true, label: '20 cm' },
    { from: 'O', to: 'C', dashed: true },
  ],
  circles: [{ center: 'O', r: 20 }],
  fills: [{ pts: ['A', 'B', 'C', 'D'] }],
}

// تمرين 26: المخروط والمقطعان (الرسم بمقياس الثلث)
const fCone26: Figure = {
  points: [
    { id: 'S', x: 0, y: 12, at: 'n' },
    { id: 'J', x: 0, y: 7, at: 'w' },
    { id: 'I', x: 0, y: 4, at: 'w' },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'J1', x: 1.67, y: 7, hide: true },
    { id: 'I1', x: 2.67, y: 4, hide: true },
    { id: 'M', x: 4, y: 0, hide: true },
    { id: 'M2', x: -4, y: 0, hide: true },
  ],
  segments: [
    { from: 'S', to: 'M' },
    { from: 'S', to: 'M2' },
    { from: 'M2', to: 'O', dashed: true },
    { from: 'O', to: 'M', label: 'R' },
    { from: 'S', to: 'J', dashed: true, label: '15' },
    { from: 'J', to: 'I', dashed: true },
    { from: 'I', to: 'O', dashed: true, label: '12' },
    { from: 'J', to: 'J1', label: '5' },
    { from: 'I', to: 'I1', label: '8' },
  ],
}

// تمرين 27: قرن البوظة (المخروط مقلوب)
const fIce: Figure = {
  points: [
    { id: 'S', x: 0, y: 0, at: 's' },
    { id: 'O', x: 0, y: 12, at: 'n' },
    { id: 'A', x: -5, y: 12, at: 'w' },
    { id: 'B', x: 5, y: 12, at: 'e' },
    { id: 'I', x: 0, y: 9.6, at: 'w' },
    { id: 'I1', x: 4, y: 9.6, hide: true },
  ],
  segments: [
    { from: 'S', to: 'A' },
    { from: 'S', to: 'B' },
    { from: 'A', to: 'O' },
    { from: 'O', to: 'B', label: '5' },
    { from: 'S', to: 'I', dashed: true },
    { from: 'I', to: 'O', dashed: true },
    { from: 'I', to: 'I1' },
  ],
  angles: [{ at: 'O', from: 'S', to: 'A', right: true }],
}

export const geo_4_ex: LessonContent = {
  id: 'geo-4-ex',
  title: 'تمرينات ومسائل الوحدة الرابعة',
  pages: '78 – 84',
  unitKey: 'geometry-4',
  rules: {
    page: '63 – 73',
    lines: [
      'حجم الموشور أو الأسطوانة = مساحة القاعدة × الارتفاع، وحجم الهرم أو المخروط $V = 1/3 S h$ (ص 63 – 64)',
      'مساحة السطح الكروي $S = 4πR²$ ، وحجم الكرة $V = 4/3 πR³$ (ص 67)',
      'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أوجهه مستطيل يطابق ذلك الوجه، وبمستوٍ يوازي أحد أحرفه مستطيل أحد بعديه يساوي ذلك الحرف (ص 71)',
      'مقطع الأسطوانة بمستوٍ يوازي قاعدتها دائرة تطابق القاعدة، وبمستوٍ يوازي محورها مستطيل أحد بعديه يساوي ارتفاعها (ص 71)',
      'مقطع المخروط أو الهرم بمستوٍ يوازي قاعدته تصغير للقاعدة نسبته $k = SI/SO$ ، فتُضرب المساحة في $k²$ والحجم في $k³$ (ص 72 – 75)',
      'مقطع الكرة بمستوٍ دائرة مركزها $I$ المسقط العمودي لـ $O$ ، و $R² = OI² + r²$ ؛ وإذا مرّ المستوي بالمركز فالمقطع دائرة كبرى، وإذا مسّ الكرة فالمقطع نقطة (ص 72 – 73)',
    ],
  },
  sections: [
    {
      title: 'إجابة صحيحة واحدة من ثلاث',
      page: '78',
      hint: 'تمرين 1',
      items: [
        {
          kind: 'mcq',
          page: 78,
          q: 'ليكن متوازي المستطيلات $ABCDEFGH$ الذي فيه $AB = 6 cm$ و $AD = 4 cm$ و $AE = 5 cm$ . مقطع هذا المجسم بمستوٍ يوازي الوجه $ABFE$ هو',
          figure: fBox1,
          options: ['مستطيل مساحته $24 cm²$', 'مستطيل مساحته $30 cm²$', 'مستطيل مساحته $20 cm²$'],
          answer: 1,
          why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أوجهه مستطيل يطابق ذلك الوجه.',
          explain: {
            kind: 'figure',
            figure: fBox1,
            steps: [
              { text: 'المقطع يوازي الوجه $ABFE$ فهو مستطيل يطابقه', hl: ['AB', 'BF', 'EF', 'AE'] },
              { text: 'بعداه $AB = 6 cm$ و $AE = 5 cm$ (لا $AD$)', hl: ['AB', 'AE'] },
            ],
            result: 'المساحة $6 × 5 = 30 cm²$',
          },
        },
        {
          kind: 'mcq',
          page: 78,
          q: 'أسطوانة دورانية، طول قطر قاعدتها $6 cm$ وارتفاعها $8 cm$ . مقطع هذه الأسطوانة بمستوٍ يوازي قاعدتها هو',
          options: ['دائرة مساحتها $9π cm²$', 'دائرة مساحتها $36π cm²$', 'دائرة مساحتها $48 cm²$'],
          answer: 0,
          why: 'مقطع الأسطوانة بمستوٍ يوازي قاعدتها يطابق القاعدة، ونصف قطرها نصف القطر $6$',
          explain: { kind: 'lines', lines: ['المقطع يطابق القاعدة', 'نصف القطر $6 ÷ 2 = 3 cm$', 'المساحة $π × 3² = 9π cm²$'] },
        },
        {
          kind: 'mcq',
          page: 78,
          q: 'مخروط دوراني، نصف قطر قاعدته $OM = 20 cm$ ، وارتفاعه $OS = 48 cm$ . $J$ نقطة من ارتفاعه $[OS]$ تحقق $SJ = 36 cm$ . مقطع هذا المخروط بمستوٍ يمر بالنقطة $J$ ويوازي قاعدته هو قرص دائري نصف قطره $JI$ يساوي',
          figure: fCone3,
          options: ['$20 cm$', '$15 cm$', '$10 cm$'],
          answer: 1,
          why: 'المقطع تصغير للقاعدة نسبته $k = SJ/SO$',
          explain: {
            kind: 'figure',
            figure: fCone3,
            steps: [
              { text: 'نسبة التصغير $k = SJ/SO$', hl: ['SJ', 'SO'] },
              { text: '$k = 36/48 = 3/4$' },
              { text: '$JI = 3/4 × OM = 3/4 × 20$', hl: ['JI', 'OM'] },
            ],
            result: '$JI = 15 cm$',
          },
        },
        {
          kind: 'mcq',
          page: 78,
          q: 'في الفراغ، مجموعة النقاط التي مسافاتها متساوية وتساوي $5 cm$ عن نقطة ثابتة $O$ ، هي',
          options: ['دائرة', 'كرة', 'مجسم كروي'],
          answer: 1,
          why: 'السطح الكروي ذو المركز $O$ ونصف القطر $R$ هو مجموعة نقاط الفراغ $M$ التي تحقق $OM = R$',
          explain: { kind: 'lines', lines: ['النقاط تحقق $OM = 5$ تماماً (لا $OM ≤ 5$)', 'في المستوي تكون دائرة، أما في الفراغ فهي سطح كروي', 'فهي كرة مركزها $O$ ونصف قطرها $5 cm$'] },
        },
        {
          kind: 'mcq',
          page: 78,
          q: 'كرة مركزها $O$ ونصف قطرها $5 cm$ . $M$ و $N$ و $P$ ثلاث نقاط تحقق $OM = 3 cm$ و $ON = 5 cm$ و $OP = 7 cm$ . النقطة التي تنتمي إلى الكرة هي',
          options: ['$M$', '$N$', '$P$'],
          answer: 1,
          why: 'النقطة تنتمي إلى الكرة إذا كان بعدها عن المركز يساوي نصف القطر.',
          explain: {
            kind: 'figure',
            figure: fMNP,
            steps: [
              { text: '$OM = 3 < 5$ : $M$ داخل الكرة', hl: ['OM'] },
              { text: '$OP = 7 > 5$ : $P$ خارج الكرة', hl: ['OP'] },
              { text: '$ON = 5$ : $N$ على الكرة', hl: ['ON', '○O'] },
            ],
            result: 'النقطة $N$',
          },
        },
        {
          kind: 'mcq',
          page: 78,
          q: 'كرة مركزها $O$ وقطرها $8 cm$ . مقطع هذه الكرة بمستوٍ يبعد عن $O$ بمقدار $4 cm$ هو',
          options: ['دائرة نصف قطرها $3 cm$', 'قرص دائري نصف قطره $3 cm$', 'نقطة'],
          answer: 2,
          why: 'إذا كان بعد المستوي عن المركز يساوي نصف القطر فالمستوي يمس الكرة والمقطع نقطة.',
          explain: {
            kind: 'figure',
            figure: fTan,
            steps: [
              { text: 'نصف القطر $8 ÷ 2 = 4 cm$', hl: ['○O'] },
              { text: 'بعد المستوي عن $O$ يساوي $4 cm$ أيضاً', hl: ['OT'] },
              { text: '$r² = 4² − 4² = 0$ : المستوي يمس الكرة في $T$', hl: ['T'] },
            ],
            result: 'المقطع نقطة',
          },
        },
        {
          kind: 'mcq',
          page: 78,
          q: 'كرة نصف قطرها $6 cm$ . حجمها يساوي',
          options: ['$12π cm³$', '$144π cm³$', '$288π cm³$'],
          answer: 2,
          why: 'حجم الكرة $V = 4/3 πR³$',
          explain: { kind: 'lines', lines: ['$V = 4/3 πR³$', '$= 4/3 × π × 6³ = 4/3 × 216π$', '$= 288π cm³$', '($144π$ هي مساحة السطح $4πR²$)'] },
        },
      ],
    },
    {
      title: 'إجابة صحيحة واحدة على الأقل',
      page: '79',
      hint: 'تمرين 2: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 79,
          q: '$ABCDEFGH$ مكعب. مقطع الهرم $BCDG$ بمستوٍ يوازي الوجه $ABCD$ هو مربع.',
          figure: fCube,
          answer: false,
          why: 'المقطع تصغير لقاعدة الهرم $BCD$ وهي مثلث، لا مربع.',
          explain: {
            kind: 'figure',
            figure: fCubeCut,
            steps: [
              { text: 'الهرم $BCDG$ رأسه $G$ وقاعدته $BCD$ في الوجه $ABCD$', hl: ['BC', 'CD', 'BD', 'G'] },
              { text: 'المقطع الموازي للقاعدة تصغير لها', hl: ['PQ', 'QR', 'PR'] },
            ],
            result: 'المقطع مثلث، فالعبارة غلط',
          },
        },
        {
          kind: 'tf',
          page: 79,
          q: '$ABCDEFGH$ مكعب. مقطع الهرم $BCDG$ بمستوٍ يوازي الوجه $ABCD$ هو مثلث قائم ومتساوي الساقين.',
          figure: fCube,
          answer: true,
          why: 'المقطع تصغير للمثلث $BCD$ القائم في $C$ والمتساوي الساقين ($CB = CD$).',
          explain: {
            kind: 'figure',
            figure: fCubeCut,
            steps: [
              { text: '$BCD$ نصف مربع: قائم في $C$ و $CB = CD$', hl: ['BC', 'CD'] },
              { text: 'المقطع تصغير له فيحفظ الزوايا ونسب الأضلاع', hl: ['PQ', 'QR', 'PR'] },
            ],
            result: 'المقطع مثلث قائم ومتساوي الساقين: صح',
          },
        },
        {
          kind: 'tf',
          page: 79,
          q: '$ABCDEFGH$ مكعب. مقطع الهرم $BCDG$ بمستوٍ يوازي الوجه $ABCD$ هو تصغير للمثلث $BCD$ .',
          figure: fCube,
          answer: true,
          why: 'مقطع الهرم بمستوٍ يوازي قاعدته تصغير للقاعدة.',
          explain: {
            kind: 'figure',
            figure: fCubeCut,
            steps: [
              { text: 'المستوي يوازي $ABCD$ فهو يوازي قاعدة الهرم $BCD$', hl: ['BC', 'CD', 'BD'] },
              { text: 'وأضلاع المقطع توازي مقابلاتها في القاعدة', hl: ['PQ', 'QR', 'PR'] },
            ],
            result: 'صح',
          },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'القطعة المستقيمة $[AB]$ هي قطر في سطح كروي، إذن توجد على هذا السطح دائرة واحدة قطرها $[AB]$ .',
          answer: false,
          why: 'كل مستوٍ يحوي $(AB)$ يمر بالمركز ويقطع السطح بدائرة كبرى قطرها $[AB]$ ، وهذه المستويات لا نهائية.',
          explain: {
            kind: 'figure',
            figure: fDiam,
            steps: [
              { text: 'منتصف $[AB]$ هو المركز $O$', hl: ['AO', 'OB', 'O'] },
              { text: 'كل مستوٍ يحوي $(AB)$ يقطع السطح بدائرة كبرى قطرها $[AB]$', hl: ['○O'] },
              { text: 'ويوجد عدد لا نهائي من هذه المستويات (كخطوط الطول بين القطبين)' },
            ],
            result: 'غلط',
          },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'القطعة المستقيمة $[AB]$ هي قطر في سطح كروي، إذن الدائرة التي قطرها $[AB]$ هي دائرة كبرى في هذا السطح.',
          answer: true,
          why: 'الدائرة الكبرى دائرة على الكرة قطرها يساوي قطر الكرة.',
          explain: { kind: 'figure', figure: fDiam, steps: [{ text: '$AB = 2R$ قطر الكرة', hl: ['AO', 'OB'] }, { text: 'فالدائرة التي قطرها $[AB]$ مركزها $O$ ونصف قطرها $R$', hl: ['○O'] }], result: 'دائرة كبرى: صح' },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'القطعة المستقيمة $[AB]$ هي قطر في سطح كروي، إذن $A$ و $B$ متقابلتان قطرياً.',
          answer: true,
          why: 'طرفا قطر الكرة نقطتان متقابلتان قطرياً.',
          explain: { kind: 'figure', figure: fDiam, steps: [{ text: '$A$ و $B$ على الكرة ومنتصف $[AB]$ هو المركز', hl: ['A', 'B', 'O'] }], result: 'متقابلتان قطرياً: صح' },
        },
        {
          kind: 'tf',
          page: 79,
          q: '$C$ و $B$ نقطتان من سطح كروي مركزه $A$ . النقطة $I$ هي منتصف $[BC]$ ، إذن المستقيمان $(AI)$ و $(BC)$ متعامدان.',
          answer: true,
          why: '$AB = AC = R$ فالمثلث $ABC$ متساوي الساقين، ومتوسطه $[AI]$ عمودي على القاعدة.',
          explain: {
            kind: 'figure',
            figure: fABC,
            steps: [
              { text: '$AB = AC$ لأنهما نصفا قطر', hl: ['AB', 'AC'] },
              { text: '$I$ منتصف $[BC]$', hl: ['BI', 'IC'] },
              { text: 'متوسط المثلث المتساوي الساقين ارتفاع فيه', hl: ['AI', '∠I'] },
            ],
            result: '$(AI) ⊥ (BC)$ : صح',
          },
        },
        {
          kind: 'tf',
          page: 79,
          q: '$C$ و $B$ نقطتان من سطح كروي مركزه $A$ . النقطة $I$ هي منتصف $[BC]$ ، إذن المستقيم $(AI)$ هو محور القطعة $[BC]$ .',
          answer: true,
          why: '$(AI)$ يمر بمنتصف $[BC]$ ويعامدها.',
          explain: {
            kind: 'figure',
            figure: fABC,
            steps: [
              { text: '$(AI)$ يمر بمنتصف $[BC]$', hl: ['I', 'BI', 'IC'] },
              { text: 'و $(AI) ⊥ (BC)$ لأن $AB = AC$', hl: ['AI', '∠I'] },
            ],
            result: 'هو محور $[BC]$ : صح',
          },
        },
        {
          kind: 'tf',
          page: 79,
          q: '$C$ و $B$ نقطتان من سطح كروي مركزه $A$ . النقطة $I$ هي منتصف $[BC]$ ، إذن $A$ و $B$ متقابلتان قطرياً.',
          answer: false,
          why: '$A$ هي المركز وليست نقطة من السطح.',
          explain: { kind: 'figure', figure: fABC, steps: [{ text: '$A$ مركز السطح الكروي', hl: ['A'] }, { text: 'النقطتان المتقابلتان قطرياً كلتاهما على السطح', hl: ['○A'] }], result: 'غلط' },
        },
      ],
    },
    {
      title: 'موافق أم غير موافق',
      page: '79',
      hint: 'تمرين 3: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 79,
          q: 'مقطع مكعب بمستوٍ يوازي أحد أحرفه يمكن أن يكون مربعاً.',
          answer: true,
          why: 'مقطع المكعب بمستوٍ يوازي أحد أوجهه مربع، وهذا المستوي يوازي أحد أحرف هذا الوجه.',
          explain: { kind: 'lines', lines: ['المقطع الموازي لحرف مستطيل أحد بعديه يساوي ذلك الحرف', 'إذا كان المستوي يوازي أحد الأوجه فالمقطع يطابق الوجه', 'فهو مربع، ويوازي أحد أحرف ذلك الوجه: موافق'] },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'مقطع أسطوانة بمستوٍ يوازي محورها، يمكن أن يكون مربعاً.',
          answer: true,
          why: 'المقطع مستطيل أحد بعديه الارتفاع، فإذا ساوى البعد الآخر الارتفاع كان مربعاً.',
          explain: { kind: 'lines', lines: ['المقطع مستطيل أحد بعديه يساوي ارتفاع الأسطوانة', 'مثلاً: إذا كان الارتفاع يساوي قطر القاعدة', 'فالمقطع المار بالمحور مربع: موافق'] },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'سطح كروي قطره $8 cm$ ، يقطعه مستوٍ $(P)$ على مسافة $8 cm$ من مركزه. $(P)$ مماس للكرة.',
          answer: false,
          why: 'يكون المستوي مماساً إذا كان بعده عن المركز يساوي نصف القطر $4 cm$ ، و $8 > 4$',
          explain: { kind: 'lines', lines: ['$R = 8 ÷ 2 = 4 cm$', 'بعد المستوي $8 cm > 4 cm$', 'المستوي لا يلاقي الكرة أصلاً: غير موافق'] },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'نقطع مخروطاً بمستوٍ يوازي قاعدته، فكانت مساحة المقطع نصف مساحة قاعدة المخروط. نستنتج أنّ المستوي القاطع يقطع ارتفاع المخروط في منتصفه.',
          answer: false,
          why: 'نسبة المساحتين $k²$ ، فـ $k² = 1/2$ يعطي $k = 1/√2$ لا $1/2$',
          explain: { kind: 'lines', lines: ['$S′/S = k² = 1/2$', '$k = 1/√2 ≈ 0.71$', 'لو كان في المنتصف لكان $k = 1/2$ والمساحة ربع القاعدة', 'غير موافق'] },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'نصف قطر كرة يساوي ثلاثة أمثال نصف قطر كرة أخرى، إذن مساحة سطح الكرة الكبرى تساوي ستة أمثال مساحة سطح الكرة الصغرى.',
          answer: false,
          why: 'المساحة تتناسب مع مربع نصف القطر: $3² = 9$',
          explain: { kind: 'lines', lines: ['$S₂ = 4π(3R₁)²$', '$= 9 × 4πR₁²$', '$= 9S₁$ : تسعة أمثال لا ستة', 'غير موافق'] },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'بنقطة $M$ من كرة مركزها $O$ ، يمر مستقيم واحد عمودي على $(OM)$ .',
          answer: false,
          why: 'كل مستقيم يمر بـ $M$ في المستوي المماس عمودي على $(OM)$ ، وهي لا نهائية.',
          explain: { kind: 'lines', lines: ['المستقيمات العمودية على $(OM)$ في $M$ تقع كلها في مستوٍ واحد', 'وفي هذا المستوي عدد لا نهائي من المستقيمات المارة بـ $M$', 'غير موافق'] },
        },
        {
          kind: 'tf',
          page: 79,
          q: 'بنقطة $M$ من كرة مركزها $O$ ، يمر مستوٍ واحد عمودي على $(OM)$ .',
          answer: true,
          why: 'يمر بنقطة مستوٍ وحيد عمودي على مستقيم معلوم، وهو المستوي المماس للكرة في $M$',
          explain: { kind: 'lines', lines: ['المستوي العمودي على $(OM)$ في $M$ وحيد', 'وهو المستوي المماس للكرة في $M$', 'موافق'] },
        },
      ],
    },
    {
      title: 'تمرينات ومسائل',
      page: '80 – 81',
      hint: 'تمارين 4 – 13',
      items: [
        {
          kind: 'pick',
          page: 80,
          q: 'أبعاد متوازي المستطيلات في الشكل المرافق هي: $HE = 8 cm$ و $BF = 3 cm$ و $CD = 2 cm$ . النقطة $I$ هي منتصف $[AD]$ . لحساب الطول $IE$ اكبس على الشكل:',
          figure: fBox4,
          tasks: [
            {
              q: 'الزاوية القائمة في المثلث $IAE$',
              answer: '∠IAE',
              mark: 5,
              tag: 'method',
              why: 'الحرف $[AE]$ عمودي على الوجه $ABCD$ فهو عمودي على $(AD)$',
              explain: { kind: 'figure', figure: fBox4, steps: [{ text: '$[AE]$ حرف عمودي على الوجه الأمامي', hl: ['AE'] }, { text: 'فهو عمودي على $[AI]$ في $A$', hl: ['IA', '∠IAE'] }], result: 'المثلث $IAE$ قائم في $A$' },
              result: 'المثلث $IAE$ قائم في $A$',
            },
            {
              q: 'وتر المثلث $IAE$',
              answer: 'IE',
              mark: 5,
              tag: 'method',
              why: 'الوتر يقابل الزاوية القائمة.',
              explain: { kind: 'figure', figure: fBox4, steps: [{ text: 'الزاوية القائمة عند $A$', hl: ['∠IAE'] }, { text: 'الضلع المقابل لها $[IE]$', hl: ['IE'] }] },
              result: '$IE² = IA² + AE²$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 80,
          q: 'أبعاد متوازي المستطيلات في الشكل المرافق هي: $HE = 8 cm$ و $BF = 3 cm$ و $CD = 2 cm$ . النقطة $I$ هي منتصف $[AD]$ . نقطع هذا المجسم بمستوٍ يوازي الحرف $[AB]$ ويحوي القطعة $[IE]$ .',
          figure: fBox4,
          parts: [
            {
              q: '1. احسب الطول $IE$ .',
              steps: [
                {
                  q: 'أطوال ضلعي القائمة:',
                  choices: ['$IA = 4 cm$ و $AE = 3 cm$', '$IA = 8 cm$ و $AE = 3 cm$', '$IA = 4 cm$ و $AE = 2 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$AD = HE = 8$ و $I$ منتصفه، و $AE = BF = 3$',
                  explain: { kind: 'figure', figure: fBox4, steps: [{ text: '$AD = HE = 8$ فـ $IA = 4$', hl: ['IA', 'HE'] }, { text: '$AE = BF = 3$', hl: ['AE', 'BF'] }] },
                },
                {
                  q: '$IE = $',
                  choices: ['$5 cm$', '$7 cm$', '$√73 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مبرهنة فيثاغورث في المثلث $IAE$ القائم في $A$',
                  explain: { kind: 'lines', lines: ['$IE² = IA² + AE²$', '$= 4² + 3² = 16 + 9 = 25$', '$IE = 5 cm$'] },
                },
              ],
            },
            {
              q: '2. المقطع الذي نرسمه بأبعاده التامة هو:',
              steps: [
                {
                  q: 'طبيعة المقطع وبعداه:',
                  choices: ['مستطيل بعداه $5 cm$ و $2 cm$', 'مستطيل بعداه $5 cm$ و $3 cm$', 'مربع طول ضلعه $5 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه مستطيل أحد بعديه يساوي ذلك الحرف $AB = CD = 2$',
                  explain: { kind: 'figure', figure: fBox4, steps: [{ text: 'المستوي يوازي الحرف $[AB]$ فالمقطع مستطيل أحد بعديه $AB = CD = 2 cm$', hl: ['AB'] }, { text: 'وبعده الآخر $IE = 5 cm$', hl: ['IE'] }], result: 'مستطيل $5 cm × 2 cm$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 80,
          q: 'مخروط دوراني رأسه $S$ ومركز قاعدته $O$ ونصف قطرها $6 cm$ . ثمة مستوٍ يوازي قاعدة المخروط ويمر بالنقطة $I$ منتصف $[SO]$ . مقطع هذا المخروط بهذا المستوي هو',
          options: ['قرص دائري مركزه $I$ ونصف قطره $3 cm$', 'قرص دائري مركزه $I$ ونصف قطره $6 cm$', 'قرص دائري مركزه $I$ ونصف قطره $1.5 cm$', 'مثلث متساوي الساقين'],
          answer: 0,
          why: 'المقطع تصغير لقاعدة المخروط نسبته $k = SI/SO = 1/2$',
          explain: {
            kind: 'figure',
            figure: fCone5,
            steps: [
              { text: '$I$ منتصف $[SO]$ : $k = SI/SO = 1/2$', hl: ['SI', 'IO'] },
              { text: '$r′ = k × 6 = 1/2 × 6$', hl: ['IK', 'OM'] },
            ],
            result: 'قرص مركزه $I$ ونصف قطره $3 cm$',
          },
        },
        {
          kind: 'complete',
          page: 80,
          q: 'نقطع هرماً بمستوٍ يوازي قاعدته. ما طبيعة المقطع في كلٍ من الحالات الآتية:',
          lines: [
            ['① قاعدة الهرم مثلث متساوي الأضلاع: المقطع ', { blank: 0 }],
            ['② قاعدة الهرم مثلث قائم: المقطع ', { blank: 1 }],
            ['③ قاعدة الهرم مربع: المقطع ', { blank: 2 }],
          ],
          tiles: ['مثلث متساوي الأضلاع', 'مثلث قائم', 'مربع', 'مستطيل', 'نقطة'],
          blanks: [
            { answer: 'مثلث متساوي الأضلاع', mark: 5, why: 'مقطع الهرم بمستوٍ يوازي قاعدته تصغير للقاعدة.', explain: { kind: 'lines', lines: ['المقطع تصغير للقاعدة', 'والتصغير يحفظ تساوي الأضلاع', 'مثلث متساوي الأضلاع'] } },
            { answer: 'مثلث قائم', mark: 5, why: 'التصغير يحفظ قياسات الزوايا.', explain: { kind: 'lines', lines: ['المقطع تصغير للقاعدة', 'والتصغير يحفظ الزاوية القائمة', 'مثلث قائم'] } },
            { answer: 'مربع', mark: 5, why: 'تصغير المربع مربع.', explain: { kind: 'lines', lines: ['المقطع تصغير للقاعدة', 'أضلاعه متساوية وزواياه قائمة', 'مربع'] } },
          ],
        },
        {
          kind: 'exercise',
          page: 80,
          q: '$ABCDEFGH$ متوازي المستطيلات، أبعاده: $AE = 4 cm$ و $EF = 8 cm$ و $FG = 6 cm$ . احسب، في كل حالة، محيط ومساحة مقطع هذا المجسم:',
          parts: [
            {
              q: '① بمستوٍ يوازي الوجه $ABCD$ .',
              steps: [
                {
                  q: 'بعدا المقطع:',
                  choices: ['$8 cm$ و $6 cm$', '$8 cm$ و $4 cm$', '$6 cm$ و $4 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المقطع يطابق الوجه $ABCD$ : $AB = EF = 8$ و $BC = FG = 6$',
                  explain: { kind: 'lines', lines: ['المقطع مستطيل يطابق $ABCD$', '$AB = EF = 8 cm$', '$BC = FG = 6 cm$'] },
                },
                {
                  q: 'المحيط والمساحة:',
                  choices: ['$28 cm$ و $48 cm²$', '$14 cm$ و $48 cm²$', '$28 cm$ و $24 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['المحيط $2 × (8 + 6) = 28 cm$', 'المساحة $8 × 6 = 48 cm²$'] },
                },
              ],
            },
            {
              q: '② بمستوٍ يوازي الوجه $ADHE$ .',
              steps: [
                {
                  q: 'المحيط والمساحة:',
                  choices: ['$20 cm$ و $24 cm²$', '$24 cm$ و $32 cm²$', '$20 cm$ و $48 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المقطع يطابق $ADHE$ : $AD = FG = 6$ و $AE = 4$',
                  explain: { kind: 'lines', lines: ['بعداه $AD = 6 cm$ و $AE = 4 cm$', 'المحيط $2 × (6 + 4) = 20 cm$', 'المساحة $6 × 4 = 24 cm²$'] },
                },
              ],
            },
            {
              q: '③ بمستوٍ يوازي الوجه $ABFE$ .',
              steps: [
                {
                  q: 'المحيط والمساحة:',
                  choices: ['$24 cm$ و $32 cm²$', '$28 cm$ و $48 cm²$', '$12 cm$ و $32 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المقطع يطابق $ABFE$ : $AB = 8$ و $AE = 4$',
                  explain: { kind: 'lines', lines: ['بعداه $AB = 8 cm$ و $AE = 4 cm$', 'المحيط $2 × (8 + 4) = 24 cm$', 'المساحة $8 × 4 = 32 cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 81,
          q: '$ABCDEFGH$ متوازي المستطيلات، فيه: $AE = 5 cm$ و $EF = 7 cm$ و $FG = 6 cm$ . $I$ نقطة من الحرف $[FG]$ تحقق $IG = 4 cm$ . $J$ نقطة من الحرف $[CG]$ تحقق $JG = 3.5 cm$ . $IJKL$ مقطعٌ لهذا المجسّم بمستوٍ يوازي الحرف $[AB]$ .',
          parts: [
            {
              q: '1. ما طبيعة المقطع $IJKL$ ؟ جد بعديه.',
              steps: [
                {
                  q: 'طبيعة المقطع:',
                  choices: ['مستطيل', 'مربع', 'متوازي أضلاع غير مستطيل'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه مستطيل أحد بعديه يساوي ذلك الحرف.',
                  explain: { kind: 'lines', lines: ['المستوي يوازي الحرف $[AB]$', 'فالمقطع مستطيل أحد بعديه $AB = EF = 7 cm$'] },
                },
                {
                  q: 'البعد $IJ$ :',
                  choices: ['$IJ = √28.25 ≈ 5.3 cm$', '$IJ = 7.5 cm$', '$IJ = √3.75 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المثلث $IGJ$ قائم في $G$',
                  explain: {
                    kind: 'figure',
                    figure: fIGJ,
                    steps: [
                      { text: 'المثلث $IGJ$ قائم في $G$', hl: ['∠G'] },
                      { text: '$IJ² = IG² + GJ² = 16 + 12.25$', hl: ['IG', 'GJ'] },
                    ],
                    result: '$IJ = √28.25 ≈ 5.3 cm$',
                    hl: ['IJ'],
                  },
                },
                {
                  q: 'البعد الآخر $JK$ :',
                  choices: ['$7 cm$', '$6 cm$', '$5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$JK$ يوازي الحرف $[AB]$ ويساويه.',
                  explain: { kind: 'lines', lines: ['$[JK]$ يوازي $[AB]$', '$JK = AB = EF = 7 cm$', 'المقطع مستطيل بعداه $√28.25 cm$ و $7 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 81,
          q: 'الشكل المرافق يمثّل أسطوانة دورانية ارتفاعها $7 cm$ ونصف قطر قاعدتها $3 cm$ ومركزا قاعدتيها $O$ و $O′$ . $ABCD$ هو مقطع هذه الأسطوانة بمستوٍ يوازي محورها $(O′O)$ .',
          parts: [
            {
              q: '1. ما طبيعة هذا المقطع؟',
              steps: [
                {
                  q: 'المقطع:',
                  choices: ['مستطيل أحد بعديه $7 cm$', 'دائرة نصف قطرها $3 cm$', 'مربع طول ضلعه $7 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مقطع الأسطوانة بمستوٍ يوازي محورها مستطيل أحد بعديه يساوي ارتفاع الأسطوانة.',
                  explain: { kind: 'lines', lines: ['المستوي يوازي المحور $(O′O)$', 'فالمقطع مستطيل', 'أحد بعديه $AD = 7 cm$ ارتفاع الأسطوانة'] },
                },
              ],
            },
            {
              q: '2. و 3. نعلم أنّ $AOB = 90°$ ، احسب الطول $AB$ .',
              steps: [
                {
                  q: '$AB = $',
                  choices: ['$3√2 cm$', '$6 cm$', '$3 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المثلث $AOB$ قائم في $O$ ومتساوي الساقين ($OA = OB = 3$).',
                  explain: {
                    kind: 'figure',
                    figure: fBase10,
                    steps: [
                      { text: '$OA = OB = 3$ والزاوية $O$ قائمة', hl: ['OA', 'OB', '∠O'] },
                      { text: '$AB² = 3² + 3² = 18$', hl: ['AB'] },
                    ],
                    result: '$AB = √18 = 3√2 cm$ ، والمقطع مستطيل بعداه $3√2 cm$ و $7 cm$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 81,
          q: 'الشكل المرافق قرص دائري يمثل قاعدة أسطوانة دورانية ارتفاعها $11 cm$ . مركز هذه القاعدة هو النقطة $O$ . $H$ نقطة تحقق $OH = 6 cm$ . $ABCD$ هو مقطع هذه الأسطوانة بمستوٍ يمر بالنقطة $H$ ويوازي محور الأسطوانة. نعلم أنّ $AB = 16 cm$ ، احسب نصف قطر قاعدة الأسطوانة.',
          figure: fBase11,
          parts: [
            {
              q: 'احسب نصف قطر القاعدة.',
              steps: [
                {
                  q: '$AH = $',
                  choices: ['$8 cm$', '$16 cm$', '$6 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'العمود من المركز على وتر ينصّفه.',
                  explain: { kind: 'figure', figure: fBase11, steps: [{ text: '$OA = OB$ فالمثلث $OAB$ متساوي الساقين و $(OH) ⊥ (AB)$', hl: ['OA', 'OB', '∠H'] }, { text: 'فـ $H$ منتصف $[AB]$', hl: ['AH', 'HB'] }], result: '$AH = 16 ÷ 2 = 8 cm$' },
                },
                {
                  q: 'نصف القطر $OA = $',
                  choices: ['$10 cm$', '$14 cm$', '$√28 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'فيثاغورث في المثلث $OHA$ القائم في $H$',
                  explain: { kind: 'lines', lines: ['$OA² = OH² + AH²$', '$= 6² + 8² = 36 + 64 = 100$', '$OA = 10 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 81,
          q: 'قُطع مخروط دوراني، نصف قطر قاعدته $15 cm$ ، بمستوٍ يوازي قاعدته ويقسم ارتفاعه، بدءاً من رأس المخروط، بنسبة $1/3$ . احسب، بالسنتيمترات المربعة، مساحة المقطع.',
          parts: [
            {
              q: 'احسب مساحة المقطع.',
              steps: [
                {
                  q: 'نصف قطر المقطع:',
                  choices: ['$5 cm$', '$10 cm$', '$45 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المقطع تصغير للقاعدة نسبته $k = 1/3$',
                  explain: { kind: 'lines', lines: ['$k = SI/SO = 1/3$', '$r′ = 1/3 × 15 = 5 cm$'] },
                },
                {
                  q: 'مساحة المقطع:',
                  choices: ['$25π cm²$', '$75π cm²$', '$225π cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S′ = π × 5² = 25π cm²$', 'أو: $S′ = k² × S = 1/9 × 225π = 25π cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 81,
          q: '$SABC$ هرم رأسه $S$ محتوى في ستة مكعبات طبوقة طول حرف كل منها $1 cm$ مرصوفة وفق الشكل المرافق. مقطع هذا الهرم بمستوٍ يوازي قاعدته هو المثلث $IJK$ .',
          figure: fBlock,
          parts: [
            {
              q: '1. احسب حجم الهرم $SABC$ .',
              steps: [
                {
                  q: 'مساحة القاعدة $ABC$ :',
                  choices: ['$1 cm²$', '$2 cm²$', '$3 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$ABC$ قائم في $B$ و $AB = 2$ و $BC = 1$',
                  explain: { kind: 'figure', figure: fBlock, steps: [{ text: '$AB = 2 cm$ (مكعبان) و $BC = 1 cm$', hl: ['AB', 'BC'] }, { text: 'المثلث قائم في $B$ : $1/2 × 2 × 1$' }], result: '$S = 1 cm²$' },
                },
                {
                  q: 'حجم الهرم $SABC$ :',
                  choices: ['$1 cm³$', '$3 cm³$', '$2 cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'حجم الهرم $V = 1/3 S h$ والارتفاع $SB = 3$',
                  explain: { kind: 'lines', lines: ['الارتفاع $SB = 3 cm$ (ثلاثة مكعبات)', '$V = 1/3 × 1 × 3 = 1 cm³$'] },
                },
              ],
            },
            {
              q: '2. احسب مساحة المثلث $IJK$ .',
              steps: [
                {
                  q: 'نسبة التصغير $k = SJ/SB$ :',
                  choices: ['$2/3$', '$1/3$', '$3/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المقطع على ارتفاع $1 cm$ من القاعدة، فـ $SJ = 2$',
                  explain: { kind: 'figure', figure: fBlock, steps: [{ text: '$JB = 1$ و $SB = 3$', hl: ['JB'] }, { text: '$SJ = 3 − 1 = 2$', hl: ['SJ'] }], result: '$k = 2/3$' },
                },
                {
                  q: 'مساحة $IJK$ :',
                  choices: ['$4/9 cm²$', '$2/3 cm²$', '$8/27 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'المساحة تُضرب في $k²$',
                  explain: { kind: 'lines', lines: ['$S′ = k² × S$', '$= (2/3)² × 1 = 4/9 cm²$'] },
                },
              ],
            },
            {
              q: '3. احسب حجم الهرم $SIJK$ .',
              steps: [
                {
                  q: '$V′ = $',
                  choices: ['$8/27 cm³$', '$4/9 cm³$', '$2/3 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الحجم يُضرب في $k³$',
                  explain: { kind: 'lines', lines: ['$V′ = k³ × V$', '$= (2/3)³ × 1 = 8/27 cm³$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تمرينات ومسائل (تتمة)',
      page: '82 – 83',
      hint: 'تمارين 14 – 24',
      items: [
        {
          kind: 'exercise',
          page: 82,
          q: 'قطعنا هرماً منتظماً $SABCD$ بمستوٍ يوازي قاعدته، فوجدنا أنَّ المقطع هو مربع $EFGH$ مساحته تساوي $9/25$ من مساحة المربع $ABCD$ .',
          parts: [
            {
              q: '1. المربّع $EFGH$ تصغيرٌ للمربع $ABCD$ . ما نسبة هذا التصغير؟',
              steps: [
                {
                  q: '$k = $',
                  choices: ['$3/5$', '$9/25$', '$27/125$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'نسبة المساحتين $k²$',
                  explain: { kind: 'lines', lines: ['$k² = 9/25$', '$k = √(9/25) = 3/5$'] },
                },
              ],
            },
            {
              q: '2. نعلم أنَّ حجم الهرم $SABCD$ هو $125 cm³$ . ما حجم الهرم $SEFGH$ ؟',
              steps: [
                {
                  q: '$V′ = $',
                  choices: ['$27 cm³$', '$45 cm³$', '$75 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الحجم يُضرب في $k³$',
                  explain: { kind: 'lines', lines: ['$V′ = k³ × V$', '$= (3/5)³ × 125 = 27/125 × 125$', '$= 27 cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 82,
          q: '$ABCDEFGH$ متوازي المستطيلات، أبعاده: $AB = 5 cm$ و $AD = 8 cm$ و $AE = 6 cm$ . نقطع هذا المجسم بمستوٍ يحوي $A$ و $H$ ويوازي الحرف $[AB]$ . احسب أبعاد المقطع.',
          parts: [
            {
              q: 'احسب أبعاد المقطع.',
              steps: [
                {
                  q: '$AH = $',
                  choices: ['$10 cm$', '$14 cm$', '$√28 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: 'المثلث $ADH$ قائم في $D$ و $DH = AE = 6$',
                  explain: { kind: 'figure', figure: fADH, steps: [{ text: 'المثلث $ADH$ قائم في $D$', hl: ['∠D'] }, { text: '$AH² = 8² + 6² = 64 + 36 = 100$', hl: ['AD', 'DH'] }], result: '$AH = 10 cm$', hl: ['AH'] },
                },
                {
                  q: 'أبعاد المقطع:',
                  choices: ['مستطيل بعداه $10 cm$ و $5 cm$', 'مستطيل بعداه $8 cm$ و $5 cm$', 'مستطيل بعداه $10 cm$ و $6 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المقطع مستطيل أحد بعديه يساوي الحرف $AB$',
                  explain: { kind: 'lines', lines: ['المستوي يوازي الحرف $[AB]$', 'فالمقطع مستطيل بعداه $AH = 10 cm$ و $AB = 5 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 82,
          q: 'مخروط دوراني، نصف قطر قاعدته $9 cm$ . قُطع بمستوٍ يوازي قاعدته وقطع ارتفاعه في نقطة تقسم الارتفاع بنسبة $2/1$ بدءاً من رأس المخروط. احسب مساحة المقطع.',
          parts: [
            {
              q: 'احسب مساحة المقطع.',
              steps: [
                {
                  q: 'نسبة التصغير $k = SI/SO$ :',
                  choices: ['$2/3$', '$2$', '$1/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$SI = 2 × IO$ فـ $SO = 3 × IO$',
                  explain: { kind: 'lines', lines: ['$SI/IO = 2/1$', '$SO = SI + IO = 3 × IO$', '$k = SI/SO = 2/3$'] },
                },
                {
                  q: 'نصف قطر المقطع:',
                  choices: ['$6 cm$', '$3 cm$', '$4.5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$r′ = k × 9$', '$= 2/3 × 9 = 6 cm$'] },
                },
                {
                  q: 'مساحة المقطع:',
                  choices: ['$36π cm²$', '$54π cm²$', '$12π cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S′ = π × 6²$', '$= 36π cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 82,
          q: 'يدور قرص دائري (مركزه $O$ ونصف قطره $5 cm$) حول أحد أقطاره. صف المجسم الحاصل.',
          options: ['مجسم كروي مركزه $O$ ونصف قطره $5 cm$', 'أسطوانة نصف قطر قاعدتها $5 cm$', 'دائرة مركزها $O$ ونصف قطرها $5 cm$', 'مجسم كروي مركزه $O$ ونصف قطره $10 cm$'],
          answer: 0,
          why: 'كل نقطة من القرص تبقى على بعد لا يتجاوز $5 cm$ عن $O$ ، فنحصل على $OM ≤ 5$',
          explain: { kind: 'lines', lines: ['المحور قطر يمر بالمركز $O$ فيبقى $O$ ثابتاً', 'نقاط القرص تحقق $OM ≤ 5$ وتملأ بدورانها كل هذه النقاط', 'المجسم الحاصل مجسم كروي مركزه $O$ ونصف قطره $5 cm$'] },
        },
        {
          kind: 'pick',
          page: 82,
          q: 'ارسم مثلثاً $ABC$ قائم الزاوية في $A$ ، طولا ضلعيه القائمتين $AB = 2 cm$ و $AC = 4 cm$ ، ثم ارسم الدائرة المارة برؤوس هذا المثلث. حول أي ضلع من أضلاع المثلث علينا أن ندور الشكل كي نحصل على سطح كروي؟ اكبس على الشكل:',
          figure: fRot,
          tasks: [
            {
              q: 'الزاوية القائمة في المثلث',
              answer: '∠CAB',
              mark: 5,
              tag: 'method',
              why: 'المثلث قائم في $A$',
              explain: { kind: 'figure', figure: fRot, steps: [{ text: 'الزاوية القائمة عند $A$', hl: ['∠A'] }, { text: 'الزاوية المحيطية القائمة تحصر نصف دائرة', hl: ['○M'] }] },
              result: 'الزاوية $A$ قائمة فـ $[BC]$ قطر في الدائرة المارة بالرؤوس',
            },
            {
              q: 'الضلع الذي ندوّر حوله الشكل',
              answer: 'BC',
              mark: 10,
              tag: 'result',
              why: 'دوران دائرة حول أحد أقطارها يولّد سطحاً كروياً، و $[BC]$ قطر الدائرة.',
              explain: {
                kind: 'figure',
                figure: fRot,
                steps: [
                  { text: 'الوتر $[BC]$ قطر في الدائرة، طوله $√(4 + 16) = 2√5$', hl: ['BC'] },
                  { text: 'دوران الدائرة حول قطرها يعطي سطحاً كروياً نصف قطره $√5$', hl: ['○M'] },
                ],
                result: 'ندوّر حول الوتر $[BC]$',
              },
              result: 'ندوّر حول $[BC]$ فنحصل على سطح كروي نصف قطره $√5 cm$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 82,
          q: 'الشكل المرافق تمثيل للكرة الأرضية التي نصف قطرها $6 400 km$ . $N$ و $S$ يرمزان على التوالي إلى القطبين الشمالي والجنوبي. $E$ نقطة من خط الاستواء. احسب المسافة بين النقطتين $N$ و $E$ .',
          figure: fEarth,
          parts: [
            {
              q: 'احسب المسافة $NE$ .',
              steps: [
                {
                  q: 'طبيعة المثلث $NOE$ :',
                  choices: ['قائم في $O$ ومتساوي الساقين', 'متساوي الأضلاع', 'قائم في $E$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'محور القطبين $(NS)$ عمودي على مستوي خط الاستواء، و $ON = OE = R$',
                  explain: { kind: 'figure', figure: fEarth, steps: [{ text: '$(NS)$ عمودي على مستوي خط الاستواء', hl: ['NO', '∠O'] }, { text: '$ON = OE = 6 400 km$', hl: ['NO', 'EO'] }] },
                },
                {
                  q: '$NE = $',
                  choices: ['$6 400√2 km$', '$12 800 km$', '$6 400 km$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'فيثاغورث في المثلث $NOE$',
                  explain: { kind: 'lines', lines: ['$NE² = ON² + OE² = 2 × 6 400²$', '$NE = 6 400√2$', '$≈ 9 051 km$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 83,
          q: '$W$ سطح كروي مركزه $O$ ونصف قطره $12 cm$ . قُطع هذا السطح بمستوٍ $(P)$ ، فكان المقطع الدائرة التي مركزها $I$ ونصف قطرها $8 cm$ . لحساب المسافة $OI$ اكبس على الشكل:',
          figure: fOIJ,
          tasks: [
            {
              q: 'الزاوية القائمة في المثلث $OIJ$',
              answer: '∠OIJ',
              mark: 5,
              tag: 'method',
              why: '$I$ مركز المقطع هو المسقط العمودي لـ $O$ على المستوي.',
              explain: { kind: 'figure', figure: fOIJ, steps: [{ text: '$(OI)$ عمودي على مستوي المقطع', hl: ['OI'] }, { text: 'فهو عمودي على $[IJ]$', hl: ['IJ', '∠I'] }] },
              result: 'المثلث $OIJ$ قائم في $I$',
            },
            {
              q: 'الضلع الذي يساوي نصف قطر الكرة',
              answer: 'OJ',
              mark: 5,
              tag: 'method',
              why: '$J$ نقطة من السطح الكروي.',
              explain: { kind: 'figure', figure: fOIJ, steps: [{ text: '$J$ على السطح الكروي', hl: ['J', '○O'] }, { text: 'فـ $OJ = R = 12 cm$ وهو الوتر', hl: ['OJ'] }] },
              result: '$OI² = OJ² − IJ²$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 83,
          q: '$W$ سطح كروي مركزه $O$ ونصف قطره $12 cm$ . قُطع هذا السطح بمستوٍ $(P)$ ، فكان المقطع الدائرة التي مركزها $I$ ونصف قطرها $8 cm$ . احسب المسافة $OI$ .',
          parts: [
            {
              q: 'احسب $OI$ .',
              steps: [
                {
                  q: '$OI² = $',
                  choices: ['$144 − 64 = 80$', '$144 + 64 = 208$', '$12 − 8 = 4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'فيثاغورث في المثلث $OIJ$ القائم في $I$',
                  explain: { kind: 'lines', lines: ['$OJ² = OI² + IJ²$', '$OI² = 12² − 8²$', '$= 144 − 64 = 80$'] },
                },
                {
                  q: '$OI = $',
                  choices: ['$4√5 cm$', '$2√5 cm$', '$80 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$OI = √80$', '$= √(16 × 5) = 4√5 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 83,
          q: 'احسب مساحة سطح كروي في كلٍ من الحالات الآتية:',
          parts: [
            {
              q: '① طول قطره $10 cm$ .',
              steps: [
                {
                  q: '$S = $',
                  choices: ['$100π cm²$', '$400π cm²$', '$500π/3 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$S = 4πR²$ مع $R = 5$',
                  explain: { kind: 'lines', lines: ['$R = 10 ÷ 2 = 5 cm$', '$S = 4π × 5²$', '$= 100π cm²$'] },
                },
              ],
            },
            {
              q: '② محيط دائرة كبرى فيه $28π cm$ .',
              steps: [
                {
                  q: 'نصف القطر:',
                  choices: ['$14 cm$', '$28 cm$', '$7 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'نصف قطر الدائرة الكبرى يساوي نصف قطر الكرة.',
                  explain: { kind: 'lines', lines: ['$2πR = 28π$', '$R = 14 cm$'] },
                },
                {
                  q: '$S = $',
                  choices: ['$784π cm²$', '$196π cm²$', '$3136π cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S = 4π × 14²$', '$= 4 × 196π = 784π cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 83,
          q: 'احسب حجم كرة في كلٍ من الحالات الآتية:',
          parts: [
            {
              q: '① طول قطرها $10 cm$ .',
              steps: [
                {
                  q: '$V = $',
                  choices: ['$500π/3 cm³$', '$4000π/3 cm³$', '$100π cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$V = 4/3 πR³$ مع $R = 5$',
                  explain: { kind: 'lines', lines: ['$R = 5 cm$', '$V = 4/3 × π × 125$', '$= 500π/3 cm³$'] },
                },
              ],
            },
            {
              q: '② طول دائرة كبرى فيها $14π cm$ .',
              steps: [
                {
                  q: '$V = $',
                  choices: ['$1372π/3 cm³$', '$196π cm³$', '$10976π/3 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$2πR = 14π$ فـ $R = 7$',
                  explain: { kind: 'lines', lines: ['$2πR = 14π$ ← $R = 7 cm$', '$V = 4/3 × π × 343$', '$= 1372π/3 cm³$'] },
                },
              ],
            },
            {
              q: '③ مساحة دائرة كبرى فيها $36π cm²$ .',
              steps: [
                {
                  q: '$V = $',
                  choices: ['$288π cm³$', '$144π cm³$', '$7776π cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$πR² = 36π$ فـ $R = 6$',
                  explain: { kind: 'lines', lines: ['$πR² = 36π$ ← $R = 6 cm$', '$V = 4/3 × π × 216$', '$= 288π cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 83,
          q: 'في الشكل المرافق، الدحلات الثلاث متماسة وتمس السطح الجانبي للأنبوبة الأسطوانية التي نصف قطر قاعدتها يساوي $2.1 cm$ وارتفاعها يساوي $12.6 cm$ . كما أنَّ الكرة السفلى تمس قاعدة الأنبوبة والعليا تمس سطحها. احسب بالسنتيمتر المكعب حجم الفراغ بين الأنبوبة والدحل.',
          parts: [
            {
              q: 'احسب حجم الفراغ.',
              steps: [
                {
                  q: 'حجم الأنبوبة:',
                  choices: ['$55.566π cm³$', '$26.46π cm³$', '$18.522π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'حجم الأسطوانة = مساحة القاعدة × الارتفاع.',
                  explain: { kind: 'lines', lines: ['$V₁ = π × 2.1² × 12.6$', '$= π × 4.41 × 12.6$', '$= 55.566π cm³$'] },
                },
                {
                  q: 'حجم الدحلات الثلاث (نصف قطر كل منها $2.1 cm$):',
                  choices: ['$37.044π cm³$', '$12.348π cm³$', '$52.92π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'قطر الدحلة $12.6 ÷ 3 = 4.2$ فنصف قطرها $2.1$',
                  explain: { kind: 'lines', lines: ['$2.1³ = 9.261$', 'حجم دحلة: $4/3 × 9.261π = 12.348π$', 'الثلاث: $3 × 12.348π = 37.044π cm³$'] },
                },
                {
                  q: 'حجم الفراغ:',
                  choices: ['$18.522π ≈ 58.19 cm³$', '$37.044π ≈ 116.38 cm³$', '$43.218π ≈ 135.77 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = 55.566π − 37.044π$', '$= 18.522π$', '$≈ 58.19 cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 83,
          q: 'ربط المراحل: $ABCDEFGH$ متوازي المستطيلات فيه $AB = 15 cm$ و $BC = 6 cm$ و $CG = 8 cm$ . $J$ نقطة من $[EF]$ تُحقّق $EJ = 12 cm$ . $IJKL$ هو مقطع $ABCDEFGH$ بمستوٍ يوازي الحرف $[FG]$ كما أنَّ $(IJ)$ و $(AF)$ متوازيان.',
          figure: fBox24,
          parts: [
            {
              q: '1. ما طبيعة المقطع $IJKL$ ؟ احسب مساحته.',
              steps: [
                {
                  q: 'طبيعة المقطع:',
                  choices: ['مستطيل', 'مربع', 'شبه منحرف'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'مقطع متوازي المستطيلات بمستوٍ يوازي أحد أحرفه مستطيل أحد بعديه يساوي ذلك الحرف.',
                  explain: { kind: 'figure', figure: fBox24, steps: [{ text: 'المستوي يوازي الحرف $[FG]$', hl: ['FG'] }, { text: 'فالمقطع مستطيل و $JK = FG = BC = 6 cm$', hl: ['JK'] }] },
                },
                {
                  q: '$AF = $',
                  choices: ['$17 cm$', '$23 cm$', '$√161 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'فيثاغورث في المثلث $ABF$ القائم في $B$',
                  explain: { kind: 'lines', lines: ['$BF = CG = 8 cm$', '$AF² = 15² + 8² = 225 + 64 = 289$', '$AF = 17 cm$'] },
                },
                {
                  q: '$IJ = $',
                  choices: ['$13.6 cm$', '$12 cm$', '$3.4 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'مبرهنة النسب الثلاث في المثلث $EAF$ لأن $(IJ) ∥ (AF)$',
                  explain: {
                    kind: 'figure',
                    figure: fBox24,
                    steps: [
                      { text: '$(IJ) ∥ (AF)$ في المثلث $EAF$', hl: ['IJ', 'AF'] },
                      { text: '$IJ/AF = EJ/EF = 12/15 = 4/5$', hl: ['EJ', 'JF'] },
                      { text: '$IJ = 4/5 × 17$' },
                    ],
                    result: '$IJ = 13.6 cm$',
                  },
                },
                {
                  q: 'مساحة المقطع:',
                  choices: ['$81.6 cm²$', '$102 cm²$', '$72 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$S = IJ × JK$', '$= 13.6 × 6 = 81.6 cm²$'] },
                },
              ],
            },
            {
              q: '2. احسب قياس الزاوية $JIK$ إلى أقرب درجة.',
              steps: [
                {
                  q: '$tan JIK = $',
                  choices: ['$6/13.6$', '$13.6/6$', '$6/17$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'المثلث $IJK$ قائم في $J$ ، والظل = المقابل ÷ المجاور.',
                  explain: { kind: 'figure', figure: fBox24, steps: [{ text: 'المثلث $IJK$ قائم في $J$', hl: ['∠J'] }, { text: 'المقابل للزاوية $I$ هو $JK = 6$ والمجاور $IJ = 13.6$', hl: ['JK', 'IJ', '∠I'] }], result: '$tan JIK = 6/13.6 ≈ 0.44$' },
                },
                {
                  q: 'قياس $JIK$ إلى أقرب درجة:',
                  choices: ['$24°$', '$66°$', '$21°$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$tan JIK ≈ 0.441$', 'من الحاسبة: $JIK ≈ 23.8°$', 'إلى أقرب درجة: $24°$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'لإحراز تقدّم',
      page: '84',
      hint: 'مسائل 25 – 27',
      items: [
        {
          kind: 'exercise',
          page: 84,
          q: 'جذع شجرة أسطواني ارتفاعه $6 m$ وقاعدته قرص دائري مركزه $O$ ونصف قطره $20 cm$ . نريد أن نفتح مجرىً في هذا الجذع بهيئة متوازي المستطيلات ارتفاعه $6 m$ وقاعدته $ABCD$ مربع مركزه $O$ وطول قطره $40 cm$ .',
          figure: fLog,
          parts: [
            {
              q: '1. احسب القيمة التامة لحجم جذع الشجرة.',
              steps: [
                {
                  q: '$V = $',
                  choices: ['$240 000π cm³$', '$2 400π cm³$', '$960 000π cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'نوحّد الوحدات: $6 m = 600 cm$',
                  explain: { kind: 'lines', lines: ['$6 m = 600 cm$', '$V = π × 20² × 600$', '$= 240 000π cm³$ ($= 0.24π m³$)'] },
                },
              ],
            },
            {
              q: '2. احسب مساحة المربع $ABCD$ .',
              steps: [
                {
                  q: 'المساحة:',
                  choices: ['$800 cm²$', '$1 600 cm²$', '$400 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'قطرا المربع متساويان ومتعامدان، فمساحته نصف مربع قطره.',
                  explain: { kind: 'figure', figure: fLog, steps: [{ text: 'قطر المربع $AC = 40 cm$', hl: ['AO', 'OC'] }, { text: 'مساحة المربع $= AC²/2 = 1600/2$' }], result: '$800 cm²$' },
                },
              ],
            },
            {
              q: '3. احسب حجم المجرى.',
              steps: [
                {
                  q: 'حجم المجرى:',
                  choices: ['$480 000 cm³$', '$4 800 cm³$', '$240 000 cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = 800 × 600$', '$= 480 000 cm³$ ($= 0.48 m³$)'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 84,
          q: 'مخروط ومقاطع: في الشكل المرافق، $(C)$ مخروط رأسه $S$ وقاعدته الدائرة التي مركزها $O$ . قُطع هذا المخروط بمستويين يوازيان مستوي قاعدته. فكان المقطع بأحد المستويين الدائرة $(C₁)$ التي مركزها $I$ ونصف قطرها $8 cm$ ، وبالمستوي الآخر، كان المقطع الدائرة $(C₂)$ التي مركزها $J$ ونصف قطرها $5 cm$ . نعلم أيضاً أنَّ $OI = 12 cm$ و $SJ = 15 cm$ .',
          figure: fCone26,
          parts: [
            {
              q: '1. احسب الطول $SI$ ، ثم استنتج كلاً من $JI$ و $SO$ ارتفاع المخروط $(C)$ .',
              steps: [
                {
                  q: '$SI = $',
                  choices: ['$24 cm$', '$9.375 cm$', '$18 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'المقطعان تصغير بالنسبة نفسها: $SJ/SI = 5/8$',
                  explain: { kind: 'figure', figure: fCone26, steps: [{ text: '$SJ/SI = 5/8$', hl: ['SJ', 'JJ1', 'II1'] }, { text: '$SI = 15 × 8/5$' }], result: '$SI = 24 cm$' },
                },
                {
                  q: '$JI$ و $SO$ :',
                  choices: ['$JI = 9 cm$ و $SO = 36 cm$', '$JI = 9 cm$ و $SO = 27 cm$', '$JI = 39 cm$ و $SO = 36 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$JI = SI − SJ = 24 − 15 = 9 cm$', '$SO = SI + IO = 24 + 12 = 36 cm$'] },
                },
              ],
            },
            {
              q: '2. احسب نصف قطر قاعدة المخروط $(C)$ ، استنتج حجمه.',
              steps: [
                {
                  q: 'نصف قطر القاعدة $R$ :',
                  choices: ['$12 cm$', '$20 cm$', '$16 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$R/8 = SO/SI = 36/24$',
                  explain: { kind: 'lines', lines: ['$8/R = SI/SO = 24/36 = 2/3$', '$R = 8 × 3/2 = 12 cm$'] },
                },
                {
                  q: 'حجم $(C)$ :',
                  choices: ['$1728π cm³$', '$5184π cm³$', '$576π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V = 1/3 × π × 12² × 36$', '$= 1/3 × 144 × 36π$', '$= 1728π cm³$'] },
                },
              ],
            },
            {
              q: '3. و 4. احسب حجم المخروط الذي قاعدته الدائرة التي مركزها $J$ ، ثم الذي قاعدته الدائرة التي مركزها $I$ .',
              steps: [
                {
                  q: 'حجم المخروط ذي القاعدة $(C₂)$ :',
                  choices: ['$125π cm³$', '$375π cm³$', '$25π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V₂ = 1/3 × π × 5² × 15$', '$= 125π cm³$'] },
                },
                {
                  q: 'حجم المخروط ذي القاعدة $(C₁)$ :',
                  choices: ['$512π cm³$', '$1536π cm³$', '$256π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$V₁ = 1/3 × π × 8² × 24$', '$= 512π cm³$'] },
                },
              ],
            },
            {
              q: '5. احسب حجم جذع المخروط الذي قاعدتاه الدائرتان $(C₁)$ و $(C₂)$ .',
              steps: [
                {
                  q: 'حجم الجذع:',
                  choices: ['$387π cm³$', '$637π cm³$', '$1216π cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الجذع = المخروط الكبير ذو القاعدة $(C₁)$ ناقص المخروط الصغير ذي القاعدة $(C₂)$',
                  explain: { kind: 'lines', lines: ['$V = V₁ − V₂$', '$= 512π − 125π$', '$= 387π cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 84,
          q: 'قرن بوظة بهيئة مخروط دوراني $(C)$ ، ارتفاعه $SO = 12 cm$ وقطر قاعدته $AB = 10 cm$ .',
          figure: fIce,
          parts: [
            {
              q: '1. احسب باللترات سعة هذا القرن، واحسب طول المولد $[SA]$ .',
              steps: [
                {
                  q: 'السعة:',
                  choices: ['$100π cm³ ≈ 0.314 L$', '$400π cm³ ≈ 1.257 L$', '$300π cm³ ≈ 0.942 L$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'نصف القطر $10 ÷ 2 = 5$ و $1 L = 1000 cm³$',
                  explain: { kind: 'lines', lines: ['$V = 1/3 × π × 5² × 12$', '$= 100π cm³ ≈ 314.16 cm³$', '$≈ 0.314 L$'] },
                },
                {
                  q: '$SA = $',
                  choices: ['$13 cm$', '$17 cm$', '$√119 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'فيثاغورث في المثلث $SOA$ القائم في $O$',
                  explain: { kind: 'figure', figure: fIce, steps: [{ text: 'المثلث $SOA$ قائم في $O$', hl: ['∠O'] }, { text: '$SA² = 12² + 5² = 144 + 25 = 169$', hl: ['SI', 'IO', 'AO'] }], result: '$SA = 13 cm$' },
                },
              ],
            },
            {
              q: '2. إذا كان $51.2%$ من البوظة هي من الشوكولا ممثلة بالمخروط $(C₁)$ الذي رأسه $S$ وقاعدته الدائرة التي مركزها $I$ ، والباقي من الفريز:\n① احسب باللترات سعة المخروط $(C₁)$ .\n② المخروط $(C₁)$ تصغير للمخروط $(C)$ بنسبة $k$ . اشرح لماذا $k³ = 0.512$ . تحقق من أنَّ $k = 0.8$ .\n③ استنتج كلاً من ارتفاع المخروط $(C₁)$ ونصف قطر قاعدته.',
              steps: [
                {
                  q: 'سعة $(C₁)$ :',
                  choices: ['$51.2π cm³ ≈ 0.161 L$', '$48.8π cm³ ≈ 0.153 L$', '$80π cm³ ≈ 0.251 L$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$V₁ = 51.2% × 100π$', '$= 51.2π cm³ ≈ 160.85 cm³$', '$≈ 0.161 L$'] },
                },
                {
                  q: 'لماذا $k³ = 0.512$ ؟',
                  choices: ['لأن $V₁ = k³ × V$ و $V₁/V = 0.512$', 'لأن $V₁ = k × V$', 'لأن مساحة القاعدة تُضرب في $k³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'في التصغير بنسبة $k$ يُضرب الحجم في $k³$',
                  explain: { kind: 'lines', lines: ['$V₁ = k³ × V$', '$k³ = V₁/V = 51.2π/100π = 0.512$', 'تحقق: $0.8³ = 0.8 × 0.8 × 0.8 = 0.512$ فـ $k = 0.8$'] },
                },
                {
                  q: 'ارتفاع $(C₁)$ ونصف قطر قاعدته:',
                  choices: ['$9.6 cm$ و $4 cm$', '$9.6 cm$ و $8 cm$', '$6.144 cm$ و $2.56 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'figure', figure: fIce, steps: [{ text: '$SI = k × SO = 0.8 × 12$', hl: ['SI'] }, { text: '$r₁ = k × 5 = 0.8 × 5$', hl: ['II1'] }], result: '$SI = 9.6 cm$ و $r₁ = 4 cm$' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
