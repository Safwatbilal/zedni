import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثانية: تمرينات ومسائل (ص 33 – 38).
// النصوص والأرقام والأشكال مأخوذة من صفحات الكتاب نفسها، والأجوبة متطابقة مع دليل المعلم.
// «إجابة صحيحة واحدة على الأقل» (تمرين 2) و«موافق/غير موافق» (تمرين 3) صارت عبارات صح/غلط.
// التمرين 7 (تقسيم قطعة بلا مسطرة مدرّجة) إنشاء بالأدوات، فما إله شكل هون.

// ───────── تمرين 1 ─────────

/** تمرين 1 (1): (NS) و (MT) متقاطعان في A ، و TS ∥ NM */
const t1a: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'S', x: 7.25, y: 3.38, at: 'ne' },
    { id: 'N', x: -2.72, y: -1.27, at: 'w' },
    { id: 'T', x: 4.92, y: -3.44, at: 's' },
    { id: 'M', x: -1.84, y: 1.29, at: 'nw' },
  ],
  segments: [
    { from: 'N', to: 'A', label: '3 cm' },
    { from: 'A', to: 'S', label: '8 cm' },
    { from: 'M', to: 'A' },
    { from: 'A', to: 'T', label: '6 cm' },
    { from: 'T', to: 'S' },
    { from: 'N', to: 'M' },
  ],
}

/** تمرين 1 (2): (UF) ∥ (EV) */
const t1b: Figure = {
  points: [
    { id: 'A', x: 3.5, y: 3.74, at: 'n' },
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'V', x: 6, y: 0, at: 'se' },
    { id: 'U', x: 2.33, y: 2.49, at: 'w' },
    { id: 'F', x: 4.33, y: 2.49, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'U' },
    { from: 'U', to: 'E' },
    { from: 'A', to: 'F', label: '3 cm' },
    { from: 'F', to: 'V', label: '6 cm' },
    { from: 'U', to: 'F', label: '4 cm' },
    { from: 'E', to: 'V' },
  ],
}

/** تمرين 1 (3): E و F منتصفا [AB] و [AC] */
const t1c: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'nw' },
    { id: 'B', x: 0.8, y: 0, at: 'sw' },
    { id: 'C', x: 6, y: 0, at: 'se' },
    { id: 'E', x: 0.4, y: 1.5, at: 'w' },
    { id: 'F', x: 3, y: 1.5, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'E', mark: 1 },
    { from: 'E', to: 'B', mark: 1 },
    { from: 'A', to: 'F', mark: 2 },
    { from: 'F', to: 'C', mark: 2 },
    { from: 'B', to: 'C', label: '12 cm' },
    { from: 'E', to: 'F' },
  ],
}

// ───────── تمرين 2 ─────────

/** تمرين 2 (1): (FK) و (GH) متقاطعان في O ، و (FG) ∥ (HK) */
const t2a: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'F', x: -3, y: 1.5, at: 'nw' },
    { id: 'G', x: 2, y: 1.5, at: 'ne' },
    { id: 'H', x: -3, y: -2.25, at: 'sw' },
    { id: 'K', x: 4.5, y: -2.25, at: 'se' },
  ],
  segments: [
    { from: 'F', to: 'O' },
    { from: 'O', to: 'K' },
    { from: 'G', to: 'O' },
    { from: 'O', to: 'H' },
    { from: 'F', to: 'G' },
    { from: 'H', to: 'K' },
  ],
}

/** تمرين 2 (2): (CN) و (BM) متقاطعان في A */
const t2b: Figure = {
  points: [
    { id: 'A', x: 6, y: 4, at: 'ne' },
    { id: 'C', x: 0, y: 4, at: 'nw' },
    { id: 'N', x: 3.6, y: 4, at: 'n' },
    { id: 'B', x: 5, y: -2, at: 's' },
    { id: 'M', x: 5.6, y: 1.6, at: 'e' },
  ],
  segments: [
    { from: 'C', to: 'N', label: '6 cm' },
    { from: 'N', to: 'A', label: '4 cm' },
    { from: 'A', to: 'M', label: '3 cm' },
    { from: 'M', to: 'B', label: '4.5 cm' },
    { from: 'M', to: 'N' },
    { from: 'B', to: 'C' },
  ],
}

// ───────── تمرين 3 ─────────

/** تمرين 3 (1): شبه منحرف ABCD قاعدتاه [AB] و [DC] وقطراه متقاطعان في O */
const t3a: Figure = {
  points: [
    { id: 'A', x: 1.5, y: 2, at: 'nw' },
    { id: 'B', x: 3.5, y: 2, at: 'ne' },
    { id: 'C', x: 6, y: 0, at: 'se' },
    { id: 'D', x: 0, y: 0, at: 'sw' },
    { id: 'O', x: 2.63, y: 1.5, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'O' },
    { from: 'O', to: 'C' },
    { from: 'B', to: 'O' },
    { from: 'O', to: 'D' },
  ],
}

/** تمرين 3 (2): (RT) و (QS) عموديان على (VP) */
const t3b: Figure = {
  points: [
    { id: 'P', x: 6, y: 0, at: 'e' },
    { id: 'V', x: 0, y: 0, at: 'w' },
    { id: 'R', x: 0, y: 4, at: 'nw' },
    { id: 'T', x: 0, y: -3, at: 'sw' },
    { id: 'U', x: 3.5, y: 0, at: 'ne' },
    { id: 'Q', x: 3.5, y: 1.67, at: 'n' },
    { id: 'S', x: 3.5, y: -1.25, at: 's' },
  ],
  segments: [
    { from: 'R', to: 'V' },
    { from: 'V', to: 'T' },
    { from: 'Q', to: 'U' },
    { from: 'U', to: 'S' },
    { from: 'V', to: 'U' },
    { from: 'U', to: 'P' },
    { from: 'R', to: 'Q' },
    { from: 'Q', to: 'P' },
    { from: 'T', to: 'S' },
    { from: 'S', to: 'P' },
  ],
  angles: [
    { at: 'V', from: 'R', to: 'U', right: true },
    { at: 'U', from: 'Q', to: 'P', right: true },
  ],
}

/** تمرين 3 (3): (CE) و (BD) متقاطعان في A ، و (CB) ∥ (DE) */
const t3c: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 's' },
    { id: 'C', x: 2, y: 0, at: 'e' },
    { id: 'B', x: 1.4, y: 2.2, at: 'n' },
    { id: 'E', x: -2.4, y: 0, at: 'w' },
    { id: 'D', x: -1.68, y: -2.64, at: 's' },
  ],
  segments: [
    { from: 'E', to: 'A' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'A' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'B' },
    { from: 'D', to: 'E' },
  ],
}

// ───────── تمرينات 4 – 10 ─────────

/** تمرين 4: (BC) ∥ (B'C') */
const t4: Figure = {
  points: [
    { id: 'A', x: 0, y: 5, at: 'n' },
    { id: 'B', x: 0.68, y: 1.25, at: 'w' },
    { id: 'C', x: 3, y: 1.25, at: 'e' },
    { id: 'P', x: 0.9, y: 0, label: "B'", at: 'sw' },
    { id: 'Q', x: 4, y: 0, label: "C'", at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'P' },
    { from: 'A', to: 'C' },
    { from: 'C', to: 'Q' },
    { from: 'B', to: 'C', label: '1.5 cm' },
    { from: 'P', to: 'Q', label: '2 cm' },
  ],
  fills: [{ pts: ['A', 'B', 'C'] }],
}

/** تمرين 5: شبه منحرف ABCD قاعدتاه [AB] و [CD] وقطراه متقاطعان في O */
const t5: Figure = {
  points: [
    { id: 'A', x: -0.33, y: 3.87, at: 'nw' },
    { id: 'B', x: 3.67, y: 3.87, at: 'ne' },
    { id: 'C', x: 6.67, y: 0, at: 'se' },
    { id: 'D', x: 0, y: 0, at: 'sw' },
    { id: 'O', x: 2.29, y: 2.42, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '4' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'O', to: 'A', label: '3' },
    { from: 'O', to: 'C', label: '5' },
    { from: 'O', to: 'B', label: '2' },
    { from: 'O', to: 'D' },
  ],
}

/** تمرين 6: (AD) و (BC) متقاطعان في O */
const t6: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'A', x: -2.91, y: 0.72, at: 'nw' },
    { id: 'D', x: 8.73, y: -2.18, at: 'se' },
    { id: 'B', x: -2.4, y: 0, at: 'sw' },
    { id: 'C', x: 7, y: 0, at: 'ne' },
  ],
  segments: [
    { from: 'O', to: 'A', label: '3' },
    { from: 'O', to: 'D', label: '9' },
    { from: 'O', to: 'B', label: '2.4' },
    { from: 'O', to: 'C', label: '7' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
  ],
}

/** تمرين 8: الأشكال الأربعة، (BM) و (CN) متقاطعان في A */
const t8a: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'M', x: -12.35, y: 4.03, at: 'nw' },
    { id: 'B', x: 14.25, y: -4.65, at: 'se' },
    { id: 'N', x: -11.4, y: -3.72, at: 'sw' },
    { id: 'C', x: 13.3, y: 4.34, at: 'ne' },
  ],
  segments: [
    { from: 'M', to: 'A', label: '13' },
    { from: 'A', to: 'B', label: '15' },
    { from: 'N', to: 'A', label: '12' },
    { from: 'A', to: 'C', label: '14' },
    { from: 'M', to: 'N' },
    { from: 'B', to: 'C' },
  ],
}
const t8b: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 's' },
    { id: 'B', x: -1.75, y: 6.79, at: 'w' },
    { id: 'M', x: -3, y: 11.64, at: 'nw' },
    { id: 'C', x: 4.2, y: 7.27, at: 'e' },
    { id: 'N', x: 7.2, y: 12.47, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '7' },
    { from: 'B', to: 'M', label: '5' },
    { from: 'A', to: 'C', label: '8.4' },
    { from: 'C', to: 'N' },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'N' },
  ],
  texts: [{ x: 7.6, y: 7.5, text: 'AN = 14.4' }],
}
const t8c: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: 0.3, y: -2.99, at: 'e' },
    { id: 'M', x: 1, y: -9.95, at: 'se' },
    { id: 'C', x: -2.75, y: -4.18, at: 'w' },
    { id: 'N', x: -7.7, y: -11.69, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3' },
    { from: 'B', to: 'M', label: '7' },
    { from: 'A', to: 'C', label: '5' },
    { from: 'C', to: 'N', label: '9' },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'N' },
  ],
}
const t8d: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'M', x: -1.2, y: 7.91, at: 'nw' },
    { id: 'B', x: 0.75, y: -4.94, at: 'se' },
    { id: 'N', x: 11.04, y: 4.68, at: 'ne' },
    { id: 'C', x: -6.9, y: -2.93, at: 'sw' },
  ],
  segments: [
    { from: 'M', to: 'A', label: '8' },
    { from: 'A', to: 'B', label: '5' },
    { from: 'N', to: 'A', label: '12' },
    { from: 'A', to: 'C', label: '7.5' },
    { from: 'M', to: 'N' },
    { from: 'C', to: 'B' },
  ],
}

/** تمرين 9: مخروطان متقابلان بالرأس S ، (IB) ∥ (KA) */
const t9: Figure = {
  points: [
    { id: 'S', x: 0, y: 0, at: 'w' },
    { id: 'I', x: 0, y: 4, at: 'n' },
    { id: 'B', x: -3, y: 4, at: 'w' },
    { id: 'K', x: 0, y: -6, at: 's' },
    { id: 'A', x: 4.5, y: -6, at: 'e' },
  ],
  segments: [
    { from: 'I', to: 'B' },
    { from: 'B', to: 'S' },
    { from: 'S', to: 'A' },
    { from: 'K', to: 'A', label: '4.5' },
    { from: 'S', to: 'I', dashed: true, label: '4' },
    { from: 'S', to: 'K', dashed: true, label: '6' },
  ],
  angles: [{ at: 'K', from: 'S', to: 'A', right: true }],
}

/** تمرين 10: (JI) و (BC) متقاطعان في A ، و (IB) ∥ (JC) */
const t10: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'C', x: 4.9, y: 0, at: 's' },
    { id: 'B', x: 7, y: 0, at: 'e' },
    { id: 'I', x: 7.6, y: 2.94, at: 'ne' },
    { id: 'J', x: 5.32, y: 2.06, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'C', label: '4.9 cm' },
    { from: 'C', to: 'B' },
    { from: 'A', to: 'J' },
    { from: 'J', to: 'I' },
    { from: 'I', to: 'B', label: '3 cm' },
    { from: 'J', to: 'C' },
    { from: 'J', to: 'B' },
  ],
  angles: [
    { at: 'J', from: 'C', to: 'B' },
    { at: 'B', from: 'C', to: 'J' },
  ],
  texts: [{ x: 3.5, y: -0.9, text: 'AB = 7 cm' }],
}

// ───────── تمرين 11 ─────────

const t11a: Figure = {
  points: [
    { id: 'A', x: 2.5, y: 3.12, at: 'n' },
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'D', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0.83, y: 1.04, at: 'w' },
    { id: 'B', x: 3.5, y: 1.04, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'C', label: '4' },
    { from: 'C', to: 'E', label: '2' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'D' },
    { from: 'C', to: 'B', label: '4' },
    { from: 'E', to: 'D', label: 'x' },
  ],
}
const t11b: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 's' },
    { id: 'C', x: -1.99, y: -3, at: 'sw' },
    { id: 'B', x: 3.95, y: -3, at: 'se' },
    { id: 'E', x: 0.99, y: 1.5, at: 'ne' },
    { id: 'D', x: -1.98, y: 1.5, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'C', label: '4' },
    { from: 'A', to: 'E', label: '2' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'B', label: '6.6' },
    { from: 'D', to: 'E', label: 'x' },
  ],
}
const t11c: Figure = {
  points: [
    { id: 'A', x: 2, y: 4, at: 'n' },
    { id: 'E', x: 0, y: 0, at: 'sw' },
    { id: 'D', x: 6, y: 0, at: 'se' },
    { id: 'C', x: 1, y: 2, at: 'w' },
    { id: 'B', x: 4, y: 2, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'C', mark: 1 },
    { from: 'C', to: 'E', mark: 1 },
    { from: 'A', to: 'B', mark: 2 },
    { from: 'B', to: 'D', mark: 2 },
    { from: 'C', to: 'B', label: '4' },
    { from: 'E', to: 'D', label: 'x' },
  ],
}
const t11d: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 's' },
    { id: 'C', x: -4.24, y: -1.5, at: 'sw' },
    { id: 'B', x: 1.76, y: -1.5, at: 'se' },
    { id: 'E', x: 2.83, y: 1, at: 'ne' },
    { id: 'D', x: -1.17, y: 1, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'C', label: 'x' },
    { from: 'A', to: 'E', label: '3' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'B', label: '6' },
    { from: 'D', to: 'E', label: '4' },
  ],
}

// ───────── لإحراز تقدّم ─────────

/** تمرين 14: دائرتان متماستان داخلاً */
const t14: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'E', x: -2, y: 0, at: 'w' },
    { id: 'G', x: 2, y: 0, at: 'e' },
    { id: 'F', x: 0.68, y: 1.88, at: 'n' },
    { id: 'H', x: -0.66, y: 0.94, at: 'nw' },
    { id: 'K', x: -1, y: 0, hide: true },
  ],
  circles: [{ center: 'O', r: 2 }, { center: 'K', r: 1 }],
  segments: [
    { from: 'E', to: 'O' },
    { from: 'O', to: 'G' },
    { from: 'E', to: 'H' },
    { from: 'H', to: 'F' },
    { from: 'O', to: 'H' },
    { from: 'G', to: 'F' },
  ],
}

/** تمرين 15: دائرتان متماستان خارجاً في C */
const t15: Figure = {
  points: [
    { id: 'A', x: -6, y: 0, at: 'w' },
    { id: 'C', x: 0, y: 0, at: 'n' },
    { id: 'B', x: 4, y: 0, at: 'e' },
    { id: 'M', x: -4.5, y: -2.6, at: 's' },
    { id: 'N', x: 3, y: 1.73, at: 'n' },
    { id: 'P', x: -3, y: 0, hide: true },
    { id: 'Q', x: 2, y: 0, hide: true },
  ],
  circles: [{ center: 'P', r: 3 }, { center: 'Q', r: 2 }],
  segments: [
    { from: 'A', to: 'C' },
    { from: 'C', to: 'B' },
    { from: 'M', to: 'C' },
    { from: 'C', to: 'N' },
    { from: 'A', to: 'M' },
    { from: 'N', to: 'B' },
  ],
}

/** تمرين 16: (DE) ∥ (BC) ، و (BE) و (CD) متقاطعان في F */
const t16: Figure = {
  points: [
    { id: 'A', x: 1.6, y: 3, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 6, y: 0, at: 'se' },
    { id: 'D', x: 0.96, y: 1.8, at: 'w' },
    { id: 'E', x: 3.36, y: 1.8, at: 'ne' },
    { id: 'F', x: 2.4, y: 1.29, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'D', label: '2' },
    { from: 'D', to: 'B', label: '3' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'C' },
    { from: 'D', to: 'E' },
    { from: 'B', to: 'C' },
    { from: 'B', to: 'F', label: '4' },
    { from: 'F', to: 'E' },
    { from: 'D', to: 'F' },
    { from: 'F', to: 'C' },
  ],
}

/** تمرين 17: شبه منحرف ABCD ، ضلعاه المائلان يتقاطعان في O وقطراه في G */
const t17: Figure = {
  points: [
    { id: 'O', x: 4.5, y: 4.5, at: 'n' },
    { id: 'B', x: 1.5, y: 1.5, at: 'nw' },
    { id: 'A', x: 5.5, y: 1.5, at: 'ne' },
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'D', x: 6, y: 0, at: 'se' },
    { id: 'G', x: 3.3, y: 0.9, at: 's' },
  ],
  segments: [
    { from: 'O', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'O', to: 'A' },
    { from: 'A', to: 'D' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
    { from: 'A', to: 'G' },
    { from: 'G', to: 'C' },
    { from: 'B', to: 'G' },
    { from: 'G', to: 'D' },
  ],
  fills: [{ pts: ['A', 'B', 'C', 'D'] }],
}

/** تمرين 18: ABC قائم في A ، (EF) ∥ (AC) و (EH) ∥ (BC) */
const t18: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
    { id: 'E', x: 1.6, y: 0, at: 's' },
    { id: 'F', x: 1.6, y: 1.8, at: 'ne' },
    { id: 'H', x: 0, y: 1.2, at: 'w' },
  ],
  segments: [
    { from: 'A', to: 'E', label: 'x' },
    { from: 'E', to: 'B' },
    { from: 'A', to: 'H' },
    { from: 'H', to: 'C' },
    { from: 'C', to: 'F' },
    { from: 'F', to: 'B' },
    { from: 'E', to: 'F' },
    { from: 'E', to: 'H' },
  ],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
}

/** تمرين 19: E ، A ، C ، G على استقامة، و D ، A ، B ، F على استقامة */
const t19: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 's' },
    { id: 'C', x: 9.6, y: 0, at: 's' },
    { id: 'B', x: 9.6, y: 7.2, at: 'nw' },
    { id: 'G', x: 18, y: 0, at: 'se' },
    { id: 'F', x: 18, y: 13.5, at: 'ne' },
    { id: 'E', x: -5.2, y: 0, at: 'nw' },
    { id: 'D', x: -5.2, y: -3.9, at: 'sw' },
  ],
  segments: [
    { from: 'E', to: 'A' },
    { from: 'A', to: 'C', label: '9.6' },
    { from: 'C', to: 'G' },
    { from: 'D', to: 'A', label: '6.5' },
    { from: 'A', to: 'B', label: '12' },
    { from: 'B', to: 'F', label: '10.5' },
    { from: 'B', to: 'C', label: '7.2' },
    { from: 'F', to: 'G' },
    { from: 'D', to: 'E' },
  ],
  angles: [
    { at: 'E', from: 'D', to: 'A', right: true },
    { at: 'C', from: 'A', to: 'B', right: true },
    { at: 'B', from: 'A', to: 'C' },
  ],
  texts: [{ x: 9, y: -1.6, text: 'AG = 18' }],
}

/** تمرين 20: [BB'] متوسط، BM = ⅓BC ، (ME) ∥ (AN) و (MN) ∥ (AC) */
const t20: Figure = {
  points: [
    { id: 'A', x: 2.4, y: 5, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 6, y: 0, at: 'se' },
    { id: 'P', x: 4.2, y: 2.5, label: "B'", at: 'e' },
    { id: 'M', x: 2, y: 0, at: 's' },
    { id: 'N', x: 0.8, y: 1.67, at: 'w' },
    { id: 'E', x: 3.6, y: 3.33, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'N' },
    { from: 'N', to: 'B' },
    { from: 'B', to: 'M' },
    { from: 'M', to: 'C' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'P' },
    { from: 'P', to: 'C' },
    { from: 'B', to: 'P' },
    { from: 'N', to: 'E' },
    { from: 'M', to: 'N' },
    { from: 'M', to: 'E' },
  ],
}

export const geo_2_ex: LessonContent = {
  id: 'geo-2-ex',
  title: 'تمرينات ومسائل الوحدة الثانية',
  pages: '33 – 38',
  unitKey: 'geometry-2',
  rules: {
    page: '23 – 32',
    lines: [
      'مبرهنة النسب الثلاث: (d) و (d\') متقاطعان في $A$ ، و $B$ و $M$ من (d) ، و $C$ و $N$ من (d\') . إذا كان $(BC)$ و $(MN)$ متوازيين كان $AM/AB = AN/AC = MN/BC$ (ص 23)',
      'نتيجة: إذا كان $AM/AB ≠ AN/AC$ كان $(BC)$ و $(MN)$ غير متوازيين (ص 23)',
      'عكس المبرهنة: إذا كان $AM/AB = AN/AC$ وكان ترتيب $A$ ، $B$ ، $M$ على (d) مماثلاً لترتيب $A$ ، $C$ ، $N$ على (d\') ، كان $(BC)$ و $(MN)$ متوازيين (ص 26)',
      'القطعة الواصلة بين منتصفي ضلعين في مثلث توازي الضلع الثالثة وتساوي نصف طولها (ص 26)',
      'تشابه نسبته $k > 0$ يحافظ على قياسات الزوايا ويضرب الأطوال بالعدد $k$ : إذا كان $k > 1$ فهو تكبير، وإذا كان $0 < k < 1$ فهو تصغير (ص 31)',
      'تشابه نسبته $k$ يضرب مساحة السطح بـ $k²$ ويضرب حجم المجسّم بـ $k³$ (ص 32)',
    ],
  },
  sections: [
    // ═════════ تمرين 1 ═════════
    {
      title: 'إجابة صحيحة واحدة من بين ثلاث إجابات',
      page: '33 – 34',
      hint: 'تمرين 1',
      items: [
        {
          kind: 'mcq',
          page: 33,
          q: '$(NS)$ و $(MT)$ متقاطعان في $A$ ، و $(TS)$ و $(NM)$ متوازيان. الطول $AM$ يساوي:',
          figure: t1a,
          options: ['$1 cm$', '$2.25 cm$', '$4 cm$'],
          answer: 1,
          why: 'المثلثان $AMN$ و $ATS$ حالة نسب ثلاث: $AM/AT = AN/AS$',
          explain: {
            kind: 'figure',
            figure: t1a,
            steps: [
              { text: '$(TS) ∥ (NM)$ ، والمستقيمان $(NS)$ و $(MT)$ متقاطعان في $A$', hl: ['TS', 'NM'] },
              { text: '$AM/AT = AN/AS$', hl: ['AM', 'AT', 'AN', 'AS'] },
              { text: '$AM/6 = 3/8$' },
              { text: '$AM = (6 × 3) / 8 = 2.25$' },
            ],
            result: '$AM = 2.25 cm$',
          },
        },
        {
          kind: 'mcq',
          page: 33,
          q: 'في الشكل المرافق المستقيمان $(UF)$ و $(EV)$ متوازيان. الطول $EV$ يساوي:',
          figure: t1b,
          options: ['$6.75 cm$', '$8 cm$', '$12 cm$'],
          answer: 2,
          why: '$AF/AV = UF/EV$ ، و $AV = 3 + 6 = 9$ لا $6$',
          explain: {
            kind: 'figure',
            figure: t1b,
            steps: [
              { text: '$AV = AF + FV = 3 + 6 = 9$', hl: ['AF', 'FV'] },
              { text: '$(UF) ∥ (EV)$ : $AF/AV = UF/EV$', hl: ['UF', 'EV'] },
              { text: '$3/9 = 4/EV$' },
              { text: '$EV = (9 × 4) / 3 = 12$' },
            ],
            result: '$EV = 12 cm$',
          },
        },
        {
          kind: 'mcq',
          page: 33,
          q: 'في المثلث $ABC$ ، $E$ و $F$ هما منتصفا $[AB]$ و $[AC]$ على التوالي، فالطول $EF$ يساوي:',
          figure: t1c,
          options: ['$7.75 cm$', '$6 cm$', '$4.8 cm$'],
          answer: 1,
          why: 'القطعة الواصلة بين منتصفي ضلعين تساوي نصف طول الضلع الثالثة.',
          explain: {
            kind: 'figure',
            figure: t1c,
            steps: [
              { text: '$E$ منتصف $[AB]$ و $F$ منتصف $[AC]$', hl: ['E', 'F'] },
              { text: '$EF = BC/2$', hl: ['EF', 'BC'] },
              { text: '$EF = 12/2 = 6$' },
            ],
            result: '$EF = 6 cm$',
          },
        },
        {
          kind: 'mcq',
          page: 34,
          q: 'إذا ضربنا أطوال أضلاع مثلث بالعدد $3$ ، فإنّ قياسات زواياه:',
          options: ['تُضرب بالعدد $9$', 'تُضرب بالعدد $3$', 'لا تتغير'],
          answer: 2,
          why: 'التشابه يحافظ على قياسات الزوايا.',
          explain: { kind: 'lines', lines: ['ضرب الأطوال بـ $3$ تكبير نسبته $k = 3$', 'التكبير يضرب الأطوال بـ $3$', 'لكنه يحافظ على قياسات الزوايا', 'الزوايا لا تتغير'] },
        },
        {
          kind: 'mcq',
          page: 34,
          q: 'في المثلث $ABC$ ، $AB = 2 cm$ و $AC = 3 cm$ و $BC = 4.5 cm$ . وفي المثلث $DEF$ ، $DE = 6 cm$ و $DF = 9 cm$ و $EF = 13.5 cm$ . مساحة المثلث $DEF$ تساوي:',
          options: ['ثلاثة أمثال مساحة $ABC$', 'أربعة أمثال مساحة $ABC$', 'تسعة أمثال مساحة $ABC$'],
          answer: 2,
          why: 'نسبة التكبير $3$ ، والمساحة تُضرب بـ $3² = 9$',
          explain: { kind: 'lines', lines: ['$6/2 = 9/3 = 13.5/4.5 = 3$', 'فالمثلث $DEF$ تكبير لـ $ABC$ بنسبة $k = 3$', 'المساحة تُضرب بـ $k² = 9$', 'تسعة أمثال مساحة $ABC$'] },
        },
        {
          kind: 'mcq',
          page: 34,
          q: 'الأسطوانة $A$ نصف قطر قاعدتها $4 cm$ وارتفاعها $8 cm$ ، والأسطوانة $B$ نصف قطر قاعدتها $2 cm$ وارتفاعها $4 cm$ . حجم الأسطوانة $A$ يساوي:',
          options: ['مثلي حجم الأسطوانة $B$', 'أربعة أمثال حجم الأسطوانة $B$', 'ثمانية أمثال حجم الأسطوانة $B$'],
          answer: 2,
          why: 'الأسطوانة $A$ تكبير لـ $B$ بنسبة $2$ ، والحجم يُضرب بـ $2³ = 8$',
          explain: { kind: 'lines', lines: ['$4/2 = 8/4 = 2$ : تكبير بنسبة $k = 2$', 'الحجم يُضرب بـ $k³ = 2³ = 8$', 'تحقق: $π × 4² × 8 = 128π$ و $π × 2² × 4 = 16π$', '$128π = 8 × 16π$'] },
        },
      ],
    },

    // ═════════ تمرين 2 ═════════
    {
      title: 'إجابة صحيحة واحدة على الأقل من بين ثلاث إجابات',
      page: '34',
      hint: 'تمرين 2: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 34,
          q: 'المستقيمان $(FK)$ و $(GH)$ متقاطعان في $O$ ، والمستقيمان $(FG)$ و $(HK)$ متوازيان، إذن $OF/OK = OH/OG$',
          figure: t2a,
          answer: false,
          why: 'النسب الصحيحة $OF/OK = OG/OH = FG/KH$ ، والنسبة الثانية هنا مقلوبة.',
          explain: {
            kind: 'figure',
            figure: t2a,
            steps: [
              { text: 'المثلثان $OFG$ و $OKH$ حالة نسب ثلاث (الفراشة)', hl: ['FG', 'HK'] },
              { text: '$F$ يقابل $K$ ، و $G$ يقابل $H$', hl: ['OF', 'OK', 'OG', 'OH'] },
              { text: '$OF/OK = OG/OH = FG/KH$' },
            ],
            result: '$OH/OG$ مقلوب النسبة الصحيحة: غلط',
          },
        },
        {
          kind: 'tf',
          page: 34,
          q: 'المستقيمان $(FK)$ و $(GH)$ متقاطعان في $O$ ، والمستقيمان $(FG)$ و $(HK)$ متوازيان، إذن $OF/OK = FG/HK$',
          figure: t2a,
          answer: true,
          why: 'في المثلثين $OFG$ و $OKH$ : $OF/OK = FG/KH$',
          explain: {
            kind: 'figure',
            figure: t2a,
            steps: [
              { text: '$(FG) ∥ (HK)$', hl: ['FG', 'HK'] },
              { text: '$OF/OK = OG/OH = FG/KH$', hl: ['OF', 'OK'] },
            ],
            result: 'صح',
          },
        },
        {
          kind: 'tf',
          page: 34,
          q: 'المستقيمان $(FK)$ و $(GH)$ متقاطعان في $O$ ، والمستقيمان $(FG)$ و $(HK)$ متوازيان، إذن $OF/KO = GO/HO$',
          figure: t2a,
          answer: true,
          why: '$KO = OK$ و $GO = OG$ و $HO = OH$ ، فهي $OF/OK = OG/OH$',
          explain: {
            kind: 'figure',
            figure: t2a,
            steps: [
              { text: '$OF/OK = OG/OH$', hl: ['OF', 'OK', 'OG', 'OH'] },
              { text: 'وترتيب حرفي القطعة لا يغيّر طولها: $KO = OK$ ، $GO = OG$ ، $HO = OH$' },
            ],
            result: 'صح',
          },
        },
        {
          kind: 'tf',
          page: 34,
          q: 'المستقيمان $(CN)$ و $(BM)$ متقاطعان في $A$ (الأطوال على الشكل)، إذن $(MN)$ و $(BC)$ ليسا متوازيين.',
          figure: t2b,
          answer: false,
          why: '$AN/AC = AM/AB = 0.4$ والترتيب مماثل، فهما متوازيان.',
          explain: {
            kind: 'figure',
            figure: t2b,
            steps: [
              { text: '$AC = 4 + 6 = 10$ ، $AN/AC = 4/10 = 0.4$', hl: ['AN', 'NC'] },
              { text: '$AB = 3 + 4.5 = 7.5$ ، $AM/AB = 3/7.5 = 0.4$', hl: ['AM', 'MB'] },
              { text: 'ترتيب $A$ ، $N$ ، $C$ مماثل لترتيب $A$ ، $M$ ، $B$' },
            ],
            result: '$(MN) ∥ (BC)$ : العبارة غلط',
            hl: ['MN', 'BC'],
          },
        },
        {
          kind: 'tf',
          page: 34,
          q: 'المستقيمان $(CN)$ و $(BM)$ متقاطعان في $A$ (الأطوال على الشكل)، إذن الرباعي $BCNM$ شبه منحرف.',
          figure: t2b,
          answer: true,
          why: '$(MN) ∥ (BC)$ بعكس مبرهنة النسب الثلاث.',
          explain: {
            kind: 'figure',
            figure: t2b,
            steps: [
              { text: '$AN/AC = 4/10 = 0.4$ و $AM/AB = 3/7.5 = 0.4$' },
              { text: 'والترتيب مماثل، فـ $(MN) ∥ (BC)$', hl: ['MN', 'BC'] },
              { text: 'رباعي فيه ضلعان متوازيان: شبه منحرف' },
            ],
            result: 'صح',
          },
        },
        {
          kind: 'tf',
          page: 34,
          q: 'المستقيمان $(CN)$ و $(BM)$ متقاطعان في $A$ (الأطوال على الشكل)، إذن المثلث $ABC$ تكبير للمثلث $AMN$ .',
          figure: t2b,
          answer: true,
          why: '$(MN) ∥ (BC)$ ، فأضلاع $ABC$ متناسبة مع أضلاع $AMN$ بنسبة $2.5$',
          explain: {
            kind: 'figure',
            figure: t2b,
            steps: [
              { text: '$(MN) ∥ (BC)$ ، فـ $AB/AM = AC/AN = BC/MN$', hl: ['MN', 'BC'] },
              { text: '$AC/AN = 10/4 = 2.5 > 1$' },
            ],
            result: 'تكبير بنسبة $2.5$ : صح',
          },
        },
      ],
    },

    // ═════════ تمرين 3 ═════════
    {
      title: 'موافق أو غير موافق',
      page: '34 – 35',
      hint: 'تمرين 3: صح أم غلط',
      items: [
        {
          kind: 'tf',
          page: 34,
          q: '$ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، وقطراه متقاطعان في $O$ ، فالمثلثان $OAD$ و $OBC$ يشكّلان إحدى حالات تناسب النسب الثلاث.',
          figure: t3a,
          answer: false,
          why: 'الضلعان $[AD]$ و $[BC]$ غير متوازيين؛ الحالة هي المثلثان $OAB$ و $OCD$ لأن $(AB) ∥ (DC)$',
          explain: {
            kind: 'figure',
            figure: t3a,
            steps: [
              { text: 'في المثلثين $OAD$ و $OBC$ الضلعان $[AD]$ و $[BC]$ ليسا متوازيين', hl: ['DA', 'BC'] },
              { text: 'المتوازيان هما القاعدتان $(AB) ∥ (DC)$', hl: ['AB', 'CD'] },
              { text: 'فالحالة هي $OAB$ و $OCD$ : $OA/OC = OB/OD = AB/CD$' },
            ],
            result: 'غير موافق',
          },
        },
        {
          kind: 'tf',
          page: 34,
          q: 'في الشكل المرافق لدينا $UQ/VR = SQ/TR$',
          figure: t3b,
          answer: true,
          why: 'كل من النسبتين تساوي $PU/PV$ ، لأن $(QS) ∥ (RT)$',
          explain: {
            kind: 'figure',
            figure: t3b,
            steps: [
              { text: '$(QS)$ و $(RT)$ عموديان على $(VP)$ ، فهما متوازيان', hl: ['∠V', '∠U'] },
              { text: 'في $PUQ$ و $PVR$ : $UQ/VR = PU/PV$', hl: ['QU', 'RV'] },
              { text: 'في $PQS$ و $PRT$ : $SQ/TR = PQ/PR = PU/PV$', hl: ['QU', 'US', 'RV', 'VT'] },
            ],
            result: '$UQ/VR = SQ/TR$ : موافق',
          },
        },
        {
          kind: 'tf',
          page: 35,
          q: 'المستقيمان $(CE)$ و $(BD)$ متقاطعان في $A$ ، والمستقيمان $(CB)$ و $(DE)$ متوازيان، إذن $BD/AD = CE/AE$',
          figure: t3c,
          answer: true,
          why: '$AB/AD = AC/AE$ ، ونضيف $1$ إلى الطرفين: $BD/AD = CE/AE$',
          explain: {
            kind: 'figure',
            figure: t3c,
            steps: [
              { text: '$(CB) ∥ (DE)$ : $AB/AD = AC/AE$', hl: ['CB', 'DE'] },
              { text: '$A$ بين $B$ و $D$ : $BD = AB + AD$', hl: ['BA', 'AD'] },
              { text: '$BD/AD = AB/AD + 1$ و $CE/AE = AC/AE + 1$' },
            ],
            result: '$BD/AD = CE/AE$ : موافق',
          },
        },
        {
          kind: 'tf',
          page: 35,
          q: 'بعملية تكبير ضُربت مساحة مستطيل بالعدد $2.5$ ، فنسبة التكبير هي $1.25$ .',
          answer: false,
          why: 'المساحة تُضرب بـ $k²$ ، و $1.25² = 1.5625 ≠ 2.5$',
          explain: { kind: 'lines', lines: ['المساحة تُضرب بـ $k²$ لا بـ $2k$', '$k² = 2.5$', '$k = √2.5 ≈ 1.58$', '$1.25² = 1.5625 ≠ 2.5$ : غير موافق'] },
        },
      ],
    },

    // ═════════ تمرينات 4 – 10 ═════════
    {
      title: 'تمرينات ومسائل',
      page: '35 – 36',
      hint: 'التمرينات 4 – 10',
      items: [
        {
          kind: 'exercise',
          page: 35,
          q: "$B'$ و $C'$ نقطتان من نصفي المستقيمين $[AB)$ و $[AC)$ .\n$(BC)$ و $(B'C')$ متوازيان.\n$B'C' = 2 cm$ و $BC = 1.5 cm$\nمساحة المثلث $ABC$ تساوي $9 cm²$",
          figure: t4,
          parts: [
            {
              q: "احسب مساحة المثلث $AB'C'$ .",
              steps: [
                {
                  q: "المثلث $AB'C'$ تكبير للمثلث $ABC$ بنسبة:",
                  choices: ['$k = 4/3$', '$k = 3/4$', '$k = 0.5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: "$(BC) ∥ (B'C')$ ، فالنسبة $B'C'/BC$",
                  explain: {
                    kind: 'figure',
                    figure: t4,
                    steps: [
                      { text: "$(BC) ∥ (B'C')$ : $AB'/AB = AC'/AC = B'C'/BC$", hl: ['BC', 'PQ'] },
                      { text: "$B'C'/BC = 2/1.5 = 4/3$" },
                    ],
                    result: '$k = 4/3$',
                  },
                },
                {
                  q: 'المساحة تُضرب بـ:',
                  choices: ['$k² = 16/9$', '$k = 4/3$', '$k³ = 64/27$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'التشابه يضرب المساحة بـ $k²$',
                  explain: { kind: 'lines', lines: ['الأطوال تُضرب بـ $k$', 'المساحة تُضرب بـ $k²$', '$(4/3)² = 16/9$'] },
                },
                {
                  q: "مساحة $AB'C'$ :",
                  choices: ['$16 cm²$', '$12 cm²$', '$5.06 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ["$S(AB'C') = (16/9) × 9$", "$S(AB'C') = 16 cm²$"] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 35,
          q: '$ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[CD]$ ، وقطراه متقاطعان في $O$ . المثلثان $OAB$ و $OCD$ تشملهما مبرهنة النسب الثلاث لأن $(AB) ∥ (CD)$ . اكبس على الشكل الضلع المقابلة في المثلث $OCD$ :',
          figure: t5,
          tasks: [
            {
              q: 'تقابل $OA$ (على المستقيم $(AC)$ نفسه)',
              answer: 'OC',
              mark: 3,
              why: '$A$ و $C$ على المستقيم $(AC)$ المار بـ $O$',
              explain: { kind: 'figure', figure: t5, steps: [{ text: '$O$ و $A$ و $C$ على استقامة', hl: ['OA', 'OC'] }], result: '$OA/OC$' },
              result: '$OA/OC$',
            },
            {
              q: 'تقابل $OB$',
              answer: 'OD',
              mark: 3,
              why: '$B$ و $D$ على المستقيم $(BD)$ المار بـ $O$',
              explain: { kind: 'figure', figure: t5, steps: [{ text: '$O$ و $B$ و $D$ على استقامة', hl: ['OB', 'OD'] }], result: '$OA/OC = OB/OD$' },
              result: '$OA/OC = OB/OD$',
            },
            {
              q: 'تقابل $AB$',
              answer: 'CD',
              mark: 4,
              why: 'الضلعان المتوازيان: $(AB) ∥ (CD)$',
              explain: { kind: 'figure', figure: t5, steps: [{ text: 'القاعدتان متوازيتان', hl: ['AB', 'CD'] }], result: '$OA/OC = OB/OD = AB/CD$' },
              result: '$OA/OC = OB/OD = AB/CD$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 35,
          q: '$ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[CD]$ ، وقطراه متقاطعان في $O$ .\n$OA = 3 cm$ ، $OC = 5 cm$ ، $OB = 2 cm$ و $AB = 4 cm$',
          figure: t5,
          parts: [
            {
              q: 'احسب قيمة كلٍّ من الطولين $OD$ و $CD$ .',
              steps: [
                {
                  q: 'نكتب النسب الثلاث:',
                  choices: ['$OA/OC = OB/OD = AB/CD$', '$OA/OD = OB/OC = AB/CD$', '$OA/OB = OC/OD = AB/CD$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$(AB) ∥ (CD)$ ، و $A$ يقابل $C$ و $B$ يقابل $D$',
                  explain: { kind: 'figure', figure: t5, steps: [{ text: '$(AB) ∥ (CD)$', hl: ['AB', 'CD'] }, { text: '$OA/OC = OB/OD = AB/CD$', hl: ['OA', 'OC', 'OB', 'OD'] }] },
                },
                {
                  q: '$3/5 = 2/OD$ ، إذن:',
                  choices: ['$OD = 10/3 cm$', '$OD = 6/5 cm$', '$OD = 7.5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$3/5 = 2/OD$', '$3 × OD = 5 × 2$', '$OD = 10/3 ≈ 3.33 cm$'] },
                },
                {
                  q: '$3/5 = 4/CD$ ، إذن:',
                  choices: ['$CD = 20/3 cm$', '$CD = 12/5 cm$', '$CD = 6 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$3/5 = 4/CD$', '$3 × CD = 5 × 4$', '$CD = 20/3 ≈ 6.67 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 35,
          q: 'المستقيمان $(AD)$ و $(BC)$ متقاطعان في $O$ .\n$OA = 3 cm$ و $OD = 9 cm$ و $OB = 2.4 cm$ و $OC = 7 cm$',
          figure: t6,
          parts: [
            {
              q: 'أثبت أنّ المستقيمين $(AB)$ و $(CD)$ غير متوازيين.',
              steps: [
                {
                  q: '$OA/OD$ تساوي:',
                  choices: ['$1/3$', '$3$', '$12/35$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t6, steps: [{ text: '$OA/OD = 3/9 = 1/3$', hl: ['OA', 'OD'] }] },
                },
                {
                  q: '$OB/OC$ تساوي:',
                  choices: ['$12/35$', '$1/3$', '$35/12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t6, steps: [{ text: '$OB/OC = 2.4/7 = 24/70 = 12/35$', hl: ['OB', 'OC'] }] },
                },
                {
                  q: 'نستنتج:',
                  choices: ['$OA/OD ≠ OB/OC$ ، فـ $(AB)$ و $(CD)$ غير متوازيين', '$OA/OD = OB/OC$ ، فـ $(AB) ∥ (CD)$', 'لا يمكن الحكم'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'إذا لم تتساوَ النسبتان كان المستقيمان غير متوازيين.',
                  explain: { kind: 'lines', lines: ['$1/3 = 35/105$ و $12/35 = 36/105$', '$OA/OD ≠ OB/OC$', 'لو كانا متوازيين لتساوت النسبتان', '$(AB)$ و $(CD)$ غير متوازيين'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          q: 'في الشكل ①: المستقيمان $(BM)$ و $(CN)$ متقاطعان في $A$ .\n$AM = 13$ ، $AB = 15$ ، $AN = 12$ ، $AC = 14$',
          figure: t8a,
          parts: [
            {
              q: 'قل إن كان المستقيمان $(MN)$ و $(BC)$ متوازيين أم متقاطعين مع شرح إجابتك.',
              steps: [
                {
                  q: 'نقارن $AM/AB$ و $AN/AC$ بالضرب التقاطعي:',
                  choices: ['$13 × 14 = 182$ و $12 × 15 = 180$', '$13 × 15 = 195$ و $12 × 14 = 168$', '$13 × 12 = 156$ و $14 × 15 = 210$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$AM/AB = AN/AC$ يكافئ $AM × AC = AN × AB$',
                  explain: { kind: 'figure', figure: t8a, steps: [{ text: '$AM/AB = 13/15$', hl: ['MA', 'AB'] }, { text: '$AN/AC = 12/14$', hl: ['NA', 'AC'] }, { text: '$13 × 14 = 182$ و $15 × 12 = 180$' }] },
                },
                {
                  q: 'إذن:',
                  choices: ['$(MN)$ و $(BC)$ متقاطعان', '$(MN)$ و $(BC)$ متوازيان'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$AM/AB ≠ AN/AC$ فالمستقيمان غير متوازيين.',
                  explain: { kind: 'lines', lines: ['$182 ≠ 180$', '$AM/AB ≠ AN/AC$', '$(MN)$ و $(BC)$ متقاطعان'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          q: 'في الشكل ②: المستقيمان $(BM)$ و $(CN)$ متقاطعان في $A$ .\n$AB = 7$ ، $BM = 5$ ، $AC = 8.4$ ، $AN = 14.4$',
          figure: t8b,
          parts: [
            {
              q: 'قل إن كان المستقيمان $(MN)$ و $(BC)$ متوازيين أم متقاطعين مع شرح إجابتك.',
              steps: [
                {
                  q: '$AM$ يساوي:',
                  choices: ['$12$', '$2$', '$5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t8b, steps: [{ text: '$B$ بين $A$ و $M$ : $AM = AB + BM = 7 + 5 = 12$', hl: ['AB', 'BM'] }] },
                },
                {
                  q: '$AB/AM$ و $AC/AN$ :',
                  choices: ['$7/12 = 8.4/14.4$', '$7/12 ≠ 8.4/14.4$', '$7/5 = 8.4/14.4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$7 × 14.4 = 100.8$ و $12 × 8.4 = 100.8$',
                  explain: { kind: 'lines', lines: ['$7 × 14.4 = 100.8$', '$12 × 8.4 = 100.8$', '$AB/AM = AC/AN$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$(MN)$ و $(BC)$ متوازيان', '$(MN)$ و $(BC)$ متقاطعان'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'النسبتان متساويتان وترتيب $A$ ، $B$ ، $M$ مماثل لترتيب $A$ ، $C$ ، $N$',
                  explain: { kind: 'figure', figure: t8b, steps: [{ text: '$AB/AM = AC/AN$' }, { text: 'ترتيب $A$ ، $B$ ، $M$ مماثل لترتيب $A$ ، $C$ ، $N$', hl: ['A', 'B', 'M', 'C', 'N'] }], result: '$(MN) ∥ (BC)$', hl: ['MN', 'BC'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          q: 'في الشكل ③: المستقيمان $(BM)$ و $(CN)$ متقاطعان في $A$ .\n$AB = 3$ ، $BM = 7$ ، $AC = 5$ ، $CN = 9$',
          figure: t8c,
          parts: [
            {
              q: 'قل إن كان المستقيمان $(MN)$ و $(BC)$ متوازيين أم متقاطعين مع شرح إجابتك.',
              steps: [
                {
                  q: '$AB/AM$ و $AC/AN$ تساويان:',
                  choices: ['$3/10$ و $5/14$', '$3/7$ و $5/9$', '$3/10$ و $5/9$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$AM = 3 + 7 = 10$ و $AN = 5 + 9 = 14$',
                  explain: { kind: 'figure', figure: t8c, steps: [{ text: '$AM = AB + BM = 3 + 7 = 10$', hl: ['AB', 'BM'] }, { text: '$AN = AC + CN = 5 + 9 = 14$', hl: ['AC', 'CN'] }, { text: '$AB/AM = 3/10$ و $AC/AN = 5/14$' }] },
                },
                {
                  q: 'إذن:',
                  choices: ['$(MN)$ و $(BC)$ متقاطعان', '$(MN)$ و $(BC)$ متوازيان'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$3 × 14 = 42 ≠ 10 × 5 = 50$',
                  explain: { kind: 'lines', lines: ['$3 × 14 = 42$', '$10 × 5 = 50$', '$AB/AM ≠ AC/AN$', '$(MN)$ و $(BC)$ متقاطعان'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          q: 'في الشكل ④: المستقيمان $(BM)$ و $(CN)$ متقاطعان في $A$ .\n$AM = 8$ ، $AB = 5$ ، $AN = 12$ ، $AC = 7.5$',
          figure: t8d,
          parts: [
            {
              q: 'قل إن كان المستقيمان $(MN)$ و $(BC)$ متوازيين أم متقاطعين مع شرح إجابتك.',
              steps: [
                {
                  q: '$AB/AM$ و $AC/AN$ :',
                  choices: ['$5/8 = 7.5/12 = 0.625$', '$5/8 ≠ 7.5/12$', '$5/12 = 7.5/8$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t8d, steps: [{ text: '$AB/AM = 5/8 = 0.625$', hl: ['AB', 'MA'] }, { text: '$AC/AN = 7.5/12 = 0.625$', hl: ['AC', 'NA'] }] },
                },
                {
                  q: 'إذن:',
                  choices: ['$(MN)$ و $(BC)$ متوازيان', '$(MN)$ و $(BC)$ متقاطعان'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'النسبتان متساويتان، و $A$ بين $B$ و $M$ وبين $C$ و $N$ (ترتيب مماثل).',
                  explain: { kind: 'figure', figure: t8d, steps: [{ text: '$AB/AM = AC/AN$' }, { text: '$A$ بين $M$ و $B$ ، و $A$ بين $N$ و $C$ : الترتيب مماثل', hl: ['A'] }], result: '$(MN) ∥ (BC)$', hl: ['MN', 'CB'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          q: 'مخروطان دورانيان متقابلان بالرأس $S$ ، مركزا قاعدتيهما $I$ و $K$ ، ونصفا قطريهما $[IB]$ و $[KA]$ . المستقيمان $(AB)$ و $(KI)$ متقاطعان في $S$ ، والمستقيمان $(IB)$ و $(KA)$ متوازيان.\n$KS = 6 cm$ و $KA = 4.5 cm$ و $SI = 4 cm$',
          figure: t9,
          parts: [
            {
              q: 'احسب الطول $IB$ ، ثم الطول $SA$ .',
              steps: [
                {
                  q: 'من النسب الثلاث:',
                  choices: ['$SI/SK = IB/KA$', '$SI/SK = KA/IB$', '$SI/IB = KA/SK$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: t9, steps: [{ text: '$(IB) ∥ (KA)$', hl: ['IB', 'KA'] }, { text: '$SI/SK = SB/SA = IB/KA$', hl: ['SI', 'SK'] }] },
                },
                {
                  q: '$IB$ يساوي:',
                  choices: ['$3 cm$', '$6.75 cm$', '$5.33 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$4/6 = IB/4.5$', '$IB = (4 × 4.5) / 6$', '$IB = 3 cm$'] },
                },
                {
                  q: 'المثلث $SKA$ قائم في $K$ ، فـ $SA$ يساوي:',
                  choices: ['$7.5 cm$', '$10.5 cm$', '$4 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'مبرهنة فيثاغورث: $SA² = SK² + KA²$',
                  explain: { kind: 'figure', figure: t9, steps: [{ text: '$SA² = SK² + KA²$', hl: ['SK', 'KA', 'SA', '∠K'] }, { text: '$SA² = 36 + 20.25 = 56.25$' }], result: '$SA = 7.5 cm$' },
                },
              ],
            },
            {
              q: 'المخروط الذي مركز قاعدته $I$ تصغير للمخروط الذي مركز قاعدته $K$ ، وحجماهما $V_I$ و $V_K$ : ما معامل التصغير؟ احسب $V_K$ ثم استنتج $V_I$ .',
              steps: [
                {
                  q: 'معامل التصغير:',
                  choices: ['$2/3$', '$3/2$', '$4/9$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$SI/SK = IB/KA = 4/6 = 2/3$',
                  explain: { kind: 'lines', lines: ['$k = SI/SK = 4/6$', '$k = 2/3 < 1$ : تصغير'] },
                },
                {
                  q: '$V_K = (1/3) × π × KA² × SK$ يساوي:',
                  choices: ['$40.5π cm³$', '$121.5π cm³$', '$9π cm³$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$V_K = (1/3) × π × 4.5² × 6$', '$= (1/3) × π × 20.25 × 6$', '$V_K = 40.5π cm³$'] },
                },
                {
                  q: '$V_I = k³ × V_K$ يساوي:',
                  choices: ['$12π cm³$', '$27π cm³$', '$18π cm³$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'التصغير يضرب الحجم بـ $k³$',
                  explain: { kind: 'lines', lines: ['$k³ = (2/3)³ = 8/27$', '$V_I = (8/27) × 40.5π$', '$V_I = 12π cm³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          q: 'المستقيمان $(JI)$ و $(BC)$ متقاطعان في $A$ ، والمستقيمان $(IB)$ و $(JC)$ متوازيان.\n$AC = 4.9 cm$ ، $AB = 7 cm$ ، $IB = 3 cm$',
          figure: t10,
          parts: [
            {
              q: 'أثبت أنّ $∠CJB = ∠CBJ$ .',
              steps: [
                {
                  q: 'من النسب الثلاث في $ACJ$ و $ABI$ :',
                  choices: ['$JC = 2.1 cm$', '$JC = 4.29 cm$', '$JC = 1.5 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$AC/AB = JC/IB$',
                  explain: { kind: 'figure', figure: t10, steps: [{ text: '$(JC) ∥ (IB)$ : $AC/AB = JC/IB$', hl: ['JC', 'IB'] }, { text: '$4.9/7 = JC/3$' }, { text: '$JC = (4.9 × 3) / 7 = 2.1$' }], result: '$JC = 2.1 cm$' },
                },
                {
                  q: '$CB$ يساوي:',
                  choices: ['$2.1 cm$', '$11.9 cm$', '$3 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t10, steps: [{ text: '$CB = AB − AC = 7 − 4.9 = 2.1$', hl: ['CB'] }] },
                },
                {
                  q: 'نستنتج:',
                  choices: ['$CJ = CB$ ، فالمثلث $CJB$ متساوي الساقين وزاويتا قاعدته متساويتان', '$(JC) ∥ (IB)$ فالزاويتان متبادلتان', '$CJ ≠ CB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: t10, steps: [{ text: '$CJ = CB = 2.1 cm$', hl: ['JC', 'CB'] }, { text: 'المثلث $CJB$ متساوي الساقين رأسه $C$' }], result: '$∠CJB = ∠CBJ$', hl: ['∠J', '∠B'] },
                },
              ],
            },
          ],
        },
      ],
    },

    // ═════════ تمرينات 11 – 13 ═════════
    {
      title: 'احسب ذهنياً',
      page: '36 – 37',
      hint: 'التمرينات 11 – 13',
      items: [
        {
          kind: 'mcq',
          page: 36,
          q: 'الشكل ①: $(BD)$ و $(CE)$ متقاطعان في $A$ ، و $(BC)$ و $(DE)$ متوازيان. احسب ذهنياً الطول $x$ :',
          figure: t11a,
          options: ['$6$', '$4$', '$3$', '$8$'],
          answer: 0,
          why: '$AC/AE = CB/ED$ ، و $AE = 4 + 2 = 6$',
          explain: { kind: 'figure', figure: t11a, steps: [{ text: '$AE = 4 + 2 = 6$', hl: ['AC', 'CE'] }, { text: '$AC/AE = CB/ED$ : $4/6 = 4/x$', hl: ['CB', 'ED'] }], result: '$x = 6$' },
        },
        {
          kind: 'mcq',
          page: 36,
          q: 'الشكل ②: $(BD)$ و $(CE)$ متقاطعان في $A$ ، و $(BC)$ و $(DE)$ متوازيان. احسب ذهنياً الطول $x$ :',
          figure: t11b,
          options: ['$3.3$', '$13.2$', '$2.2$', '$3$'],
          answer: 0,
          why: '$AE/AC = DE/BC$ : $2/4 = x/6.6$',
          explain: { kind: 'figure', figure: t11b, steps: [{ text: '$AE/AC = DE/CB$', hl: ['AE', 'AC'] }, { text: '$2/4 = x/6.6$', hl: ['DE', 'CB'] }, { text: '$x = 6.6/2$' }], result: '$x = 3.3$' },
        },
        {
          kind: 'mcq',
          page: 36,
          q: 'الشكل ③: $(BD)$ و $(CE)$ متقاطعان في $A$ ، و $(BC)$ و $(DE)$ متوازيان. احسب ذهنياً الطول $x$ :',
          figure: t11c,
          options: ['$8$', '$2$', '$4$', '$6$'],
          answer: 0,
          why: '$C$ و $B$ منتصفا $[AE]$ و $[AD]$ ، فـ $CB = ED/2$',
          explain: { kind: 'figure', figure: t11c, steps: [{ text: '$C$ منتصف $[AE]$ و $B$ منتصف $[AD]$', hl: ['C', 'B'] }, { text: '$CB = ED/2$ ، فـ $ED = 2 × 4$', hl: ['CB', 'ED'] }], result: '$x = 8$' },
        },
        {
          kind: 'mcq',
          page: 36,
          q: 'الشكل ④: $(BD)$ و $(CE)$ متقاطعان في $A$ ، و $(BC)$ و $(DE)$ متوازيان. احسب ذهنياً الطول $x$ :',
          figure: t11d,
          options: ['$4.5$', '$8$', '$2$', '$2.25$'],
          answer: 0,
          why: '$AC/AE = CB/DE$ : $x/3 = 6/4$',
          explain: { kind: 'figure', figure: t11d, steps: [{ text: '$AC/AE = CB/ED$', hl: ['AC', 'AE'] }, { text: '$x/3 = 6/4 = 1.5$', hl: ['CB', 'DE'] }, { text: '$x = 3 × 1.5$' }], result: '$x = 4.5$' },
        },
        {
          kind: 'exercise',
          page: 37,
          q: 'مساحة المثلث $ABC$ تساوي $25 cm²$ وقياسا اثنتين من زواياه $65°$ و $80°$ . المثلث $EFG$ تكبير للمثلث $ABC$ بنسبة $2$ .',
          parts: [
            {
              q: 'احسب ذهنياً قياسات زوايا المثلث $EFG$ .',
              steps: [
                {
                  q: 'قياسات زوايا $EFG$ :',
                  choices: ['$65°$ و $80°$ و $35°$', '$130°$ و $160°$ و $70°$', '$65°$ و $80°$ و $45°$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'التكبير يحافظ على قياسات الزوايا، ومجموعها $180°$',
                  explain: { kind: 'lines', lines: ['الزاوية الثالثة: $180° − 65° − 80° = 35°$', 'التكبير يحافظ على الزوايا', '$65°$ و $80°$ و $35°$'] },
                },
              ],
            },
            {
              q: 'احسب ذهنياً مساحة المثلث $EFG$ .',
              steps: [
                {
                  q: 'مساحة $EFG$ :',
                  choices: ['$100 cm²$', '$50 cm²$', '$200 cm²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المساحة تُضرب بـ $k² = 4$',
                  explain: { kind: 'lines', lines: ['$k = 2$ ، $k² = 4$', '$S(EFG) = 4 × 25$', '$S(EFG) = 100 cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 37,
          q: 'حجم هرم يساوي $270 m³$ . حجم نموذج مصغر لهذا الهرم بمقياس $1/3$ يساوي:',
          options: ['$10 m³$', '$90 m³$', '$30 m³$', '$810 m³$'],
          answer: 0,
          why: 'الحجم يُضرب بـ $k³ = 1/27$',
          explain: { kind: 'lines', lines: ['$k = 1/3$ ، $k³ = 1/27$', '$V\' = 270 × 1/27$', '$V\' = 10 m³$'] },
        },
      ],
    },

    // ═════════ لإحراز تقدّم ═════════
    {
      title: 'لإحراز تقدّم',
      page: '37 – 38',
      hint: 'التمرينات 14 – 20',
      items: [
        {
          kind: 'exercise',
          page: 37,
          q: 'دائرتان متماستان داخلاً: $C₁$ دائرة مركزها $O$ و $[EG]$ قطر فيها، و $C₂$ هي الدائرة التي قطرها $[EO]$ . المستقيم المار بـ $E$ يقطع $C₂$ في $H$ و $C₁$ في $F$ .',
          figure: t14,
          parts: [
            {
              q: 'هل المستقيمان $(OH)$ و $(GF)$ متوازيان؟ علّل إجابتك.',
              steps: [
                {
                  q: 'المثلث $EHO$ مرسوم في نصف دائرة قطرها $[EO]$ ، والمثلث $EFG$ في نصف دائرة قطرها $[EG]$ ، فـ:',
                  choices: ['$(OH) ⊥ (EF)$ و $(GF) ⊥ (EF)$', '$OH = GF$', '$(OH) ⊥ (GF)$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'المثلث المرسوم في نصف دائرة وأحد أضلاعه قطرها قائم.',
                  explain: { kind: 'figure', figure: t14, steps: [{ text: '$[EO]$ قطر في $C₂$ : الزاوية $EHO$ قائمة', hl: ['EH', 'OH'] }, { text: '$[EG]$ قطر في $C₁$ : الزاوية $EFG$ قائمة', hl: ['HF', 'GF'] }] },
                },
                {
                  q: 'إذن:',
                  choices: ['$(OH) ∥ (GF)$', '$(OH)$ و $(GF)$ متقاطعان'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'مستقيمان عموديان على مستقيم واحد متوازيان.',
                  explain: { kind: 'figure', figure: t14, steps: [{ text: 'كلاهما عمودي على $(EF)$' }], result: '$(OH) ∥ (GF)$', hl: ['OH', 'GF'] },
                },
              ],
            },
            {
              q: 'إذا علمت أنّ $OH = 3 cm$ ، احسب $FG$ .',
              steps: [
                {
                  q: '$EO/EG = OH/GF$ و $EO/EG$ تساوي:',
                  choices: ['$1/2$', '$2$', '$1/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$O$ منتصف القطر $[EG]$',
                  explain: { kind: 'figure', figure: t14, steps: [{ text: '$O$ مركز $C₁$ فهو منتصف $[EG]$', hl: ['EO', 'OG'] }, { text: '$EO/EG = 1/2$' }] },
                },
                {
                  q: '$FG$ يساوي:',
                  choices: ['$6 cm$', '$1.5 cm$', '$3 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$1/2 = 3/FG$', '$FG = 6 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 37,
          q: 'دائرتان متماستان خارجاً: $C$ نقطة من $[AB]$ بحيث $CA = 6 cm$ و $CB = 4 cm$ . $C₁$ و $C₂$ دائرتان قطراهما على التوالي $[AC]$ و $[CB]$ . $M$ نقطة من $C₁$ و $N$ نقطة من $C₂$ ، والنقاط $M$ و $C$ و $N$ على استقامة واحدة. نعلم أنّ $AM = 3 cm$ .',
          figure: t15,
          parts: [
            {
              q: 'احسب $NB$ .',
              steps: [
                {
                  q: 'الزاويتان $AMC$ و $CNB$ قائمتان، فـ:',
                  choices: ['$(AM) ∥ (NB)$', '$(AM) ⊥ (NB)$', '$AM = NB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'كلا المستقيمين عمودي على $(MN)$',
                  explain: { kind: 'figure', figure: t15, steps: [{ text: '$[AC]$ قطر في $C₁$ : $(AM) ⊥ (MN)$', hl: ['AM', 'MC'] }, { text: '$[CB]$ قطر في $C₂$ : $(NB) ⊥ (MN)$', hl: ['NB', 'CN'] }], result: '$(AM) ∥ (NB)$' },
                },
                {
                  q: 'من النسب الثلاث:',
                  choices: ['$CA/CB = AM/BN$', '$CA/CB = BN/AM$', '$CA/AB = AM/BN$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t15, steps: [{ text: '$(AB)$ و $(MN)$ متقاطعان في $C$ ، و $(AM) ∥ (NB)$', hl: ['AM', 'NB'] }, { text: '$CA/CB = CM/CN = AM/BN$' }, { text: '$6/4 = 3/NB$' }] },
                },
                {
                  q: '$NB$ يساوي:',
                  choices: ['$2 cm$', '$4.5 cm$', '$8 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$6/4 = 3/NB$', '$NB = (4 × 3) / 6$', '$NB = 2 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 37,
          q: 'اثنتان من حالات تناسب النسب الثلاث: $(DE)$ و $(BC)$ متوازيان، و $(CD)$ و $(BE)$ متقاطعان في $F$ . اكبس على الشكل:',
          figure: t16,
          tasks: [
            {
              q: 'في المثلثين $ADE$ و $ABC$ : الضلع التي تقابل $DE$',
              answer: 'BC',
              mark: 3,
              why: '$(DE) ∥ (BC)$',
              explain: { kind: 'figure', figure: t16, steps: [{ text: 'المتوازيان $DE$ و $BC$', hl: ['DE', 'BC'] }, { text: '$AD/AB = AE/AC = DE/BC$', hl: ['AD', 'DB'] }] },
              result: '$DE/BC = AD/AB$',
            },
            {
              q: 'في المثلثين $FDE$ و $FCB$ : الضلع التي تقابل $EF$',
              answer: 'FB',
              mark: 3,
              why: '$E$ و $B$ على المستقيم $(BE)$ المار بـ $F$',
              explain: { kind: 'figure', figure: t16, steps: [{ text: '$(DC)$ و $(EB)$ متقاطعان في $F$ ، و $(DE) ∥ (CB)$', hl: ['DE', 'BC'] }, { text: '$F$ و $E$ و $B$ على استقامة', hl: ['FE', 'BF'] }], result: '$DE/BC = FE/FB$' },
              result: '$DE/BC = EF/FB$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 37,
          q: 'في الشكل المرافق، $(DE) ∥ (BC)$ ، و $(CD)$ و $(BE)$ متقاطعان في $F$ .\n$BF = 4 cm$ و $DB = 3 cm$ و $AD = 2 cm$',
          figure: t16,
          parts: [
            {
              q: 'استنتج أنّ $EF/4 = 2/5$ ، ثم احسب $EF$ .',
              steps: [
                {
                  q: '$DE/BC = AD/AB$ يساوي:',
                  choices: ['$2/5$', '$2/3$', '$3/5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$AB = AD + DB = 2 + 3 = 5$',
                  explain: { kind: 'figure', figure: t16, steps: [{ text: '$AB = AD + DB = 2 + 3 = 5$', hl: ['AD', 'DB'] }, { text: '$DE/BC = AD/AB = 2/5$' }] },
                },
                {
                  q: '$DE/BC = EF/FB$ ، إذن:',
                  choices: ['$EF/4 = 2/5$', '$4/EF = 2/5$', '$EF/4 = 2/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: t16, steps: [{ text: '$EF/FB = DE/BC = 2/5$', hl: ['FE', 'BF'] }, { text: '$FB = 4$' }], result: '$EF/4 = 2/5$' },
                },
                {
                  q: '$EF$ يساوي:',
                  choices: ['$1.6 cm$', '$10 cm$', '$2.67 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$EF/4 = 2/5$', '$EF = (2 × 4) / 5$', '$EF = 1.6 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 38,
          q: '$ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، ضلعاه المائلان متقاطعان في $O$ ، وقطراه متقاطعان في $G$ .\n$OB = 8 cm$ و $GC = 6 cm$ و $GA = 4 cm$',
          figure: t17,
          parts: [
            {
              q: 'وازن النسبتين $OB/OC$ و $GA/GC$ .',
              steps: [
                {
                  q: 'في المثلثين $OAB$ و $ODC$ ، وفي المثلثين $GAB$ و $GCD$ :',
                  choices: ['$OB/OC = AB/DC$ و $GA/GC = AB/CD$', '$OB/OC = GA/GC = 1$', '$OB/OC = DC/AB$ و $GA/GC = AB/CD$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$(AB) ∥ (DC)$ في الحالتين.',
                  explain: { kind: 'figure', figure: t17, steps: [{ text: 'الحالة الأولى: الرأس $O$ ، $OB/OC = AB/DC$', hl: ['OB', 'BC', 'AB', 'CD'] }, { text: 'الحالة الثانية (الفراشة): الرأس $G$ ، $GA/GC = AB/CD$', hl: ['AG', 'GC', 'AB', 'CD'] }] },
                },
                {
                  q: 'إذن:',
                  choices: ['$OB/OC = GA/GC = 2/3$', '$OB/OC = GA/GC = 3/2$', '$OB/OC ≠ GA/GC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['النسبتان تساويان $AB/CD$', '$GA/GC = 4/6 = 2/3$', '$OB/OC = GA/GC = 2/3$'] },
                },
              ],
            },
            {
              q: 'استنتج الطول $BC$ .',
              steps: [
                {
                  q: '$8/OC = 2/3$ ، إذن $OC$ يساوي:',
                  choices: ['$12 cm$', '$5.33 cm$', '$16 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$8/OC = 2/3$', '$2 × OC = 24$', '$OC = 12 cm$'] },
                },
                {
                  q: '$BC$ يساوي:',
                  choices: ['$4 cm$', '$20 cm$', '$12 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: t17, steps: [{ text: '$B$ بين $O$ و $C$', hl: ['OB', 'BC'] }, { text: '$BC = OC − OB = 12 − 8$' }], result: '$BC = 4 cm$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 38,
          q: '$ABC$ مثلث قائم في $A$ ، طولا ضلعيه القائمين $AB = 4 cm$ و $AC = 3 cm$ .\n$E$ نقطة على $[AB]$ ، و $(EF)$ يوازي $(AC)$ و $(EH)$ يوازي $(BC)$ . نرمز إلى الطول $AE$ بالرمز $x$ .',
          figure: t18,
          parts: [
            {
              q: 'احسب طول وتر هذا المثلث.',
              steps: [
                {
                  q: '$BC$ يساوي:',
                  choices: ['$5 cm$', '$7 cm$', '$√7 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'فيثاغورث: $BC² = AB² + AC²$',
                  explain: { kind: 'lines', lines: ['$BC² = 4² + 3² = 16 + 9 = 25$', '$BC = 5 cm$'] },
                },
              ],
            },
            {
              q: 'ما طبيعة الرباعي $EFCH$ ؟ احسب، بدلالة $x$ ، أطوال أضلاع هذا الرباعي.',
              steps: [
                {
                  q: 'طبيعة الرباعي $EFCH$ :',
                  choices: ['متوازي أضلاع', 'مستطيل', 'شبه منحرف فقط'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$(EF) ∥ (HC)$ و $(EH) ∥ (FC)$',
                  explain: { kind: 'figure', figure: t18, steps: [{ text: '$(EF) ∥ (AC)$ أي $(EF) ∥ (HC)$', hl: ['EF', 'HC'] }, { text: '$(EH) ∥ (BC)$ أي $(EH) ∥ (CF)$', hl: ['EH', 'CF'] }], result: 'كل ضلعين متقابلين متوازيان: متوازي أضلاع' },
                },
                {
                  q: 'في $BEF$ و $BAC$ : $BE/BA = EF/AC$ ، إذن $EF$ :',
                  choices: ['$3(4 − x)/4$', '$3x/4$', '$4(3 − x)/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t18, steps: [{ text: '$BE = 4 − x$', hl: ['EB'] }, { text: '$(4 − x)/4 = EF/3$', hl: ['EF'] }], result: '$EF = HC = 3(4 − x)/4$' },
                },
                {
                  q: 'في $AEH$ و $ABC$ : $AE/AB = EH/BC$ ، إذن $EH$ :',
                  choices: ['$5x/4$', '$4x/5$', '$3x/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: t18, steps: [{ text: '$(EH) ∥ (BC)$ : $AE/AB = EH/BC$', hl: ['AE', 'EH'] }, { text: '$x/4 = EH/5$' }], result: '$EH = FC = 5x/4$' },
                },
                {
                  q: 'أطوال أضلاع $EFCH$ :',
                  choices: ['$EF = HC = 3(4 − x)/4$ و $EH = FC = 5x/4$', '$EF = EH = 5x/4$', '$EF = HC = 3x/4$ و $EH = FC = 5x/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'في متوازي الأضلاع كل ضلعين متقابلين متساويان.',
                  explain: { kind: 'lines', lines: ['$EF = HC = 3(4 − x)/4$', '$EH = FC = 5x/4$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 38,
          q: 'وحدة القياس هي السنتيمتر. في الشكل المرافق\n$AB = 12$ و $AC = 9.6$ و $AD = 6.5$ و $BC = 7.2$\n$BF = 10.5$ و $AG = 18$',
          figure: t19,
          parts: [
            {
              q: 'احسب $AE$ .',
              steps: [
                {
                  q: '$(DE)$ و $(BC)$ عموديان على $(EG)$ ، فـ:',
                  choices: ['$AE/AC = AD/AB$', '$AE/AC = AB/AD$', '$AE/AD = AC/AB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: t19, steps: [{ text: '$(DE) ∥ (BC)$ لأنهما عموديان على $(EG)$', hl: ['DE', 'BC', '∠E', '∠C'] }, { text: '$AE/AC = AD/AB = DE/BC$', hl: ['EA', 'AC', 'DA', 'AB'] }] },
                },
                {
                  q: '$AE$ يساوي:',
                  choices: ['$5.2$', '$8.1$', '$17.7$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$AE/9.6 = 6.5/12$', '$AE = (9.6 × 6.5) / 12$', '$AE = 5.2$'] },
                },
              ],
            },
            {
              q: 'أثبت أنّ المستقيمين $(FG)$ و $(BC)$ متوازيان.',
              steps: [
                {
                  q: '$AB/AF$ و $AC/AG$ :',
                  choices: ['$12/22.5 = 9.6/18$', '$12/10.5 ≠ 9.6/18$', '$12/22.5 ≠ 9.6/18$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$AF = 12 + 10.5 = 22.5$ و $12 × 18 = 216 = 22.5 × 9.6$',
                  explain: { kind: 'figure', figure: t19, steps: [{ text: '$AF = AB + BF = 12 + 10.5 = 22.5$', hl: ['AB', 'BF'] }, { text: '$12 × 18 = 216$ و $22.5 × 9.6 = 216$' }], result: '$AB/AF = AC/AG$' },
                },
                {
                  q: 'إذن:',
                  choices: ['$(FG) ∥ (BC)$ بعكس مبرهنة النسب الثلاث', '$(FG)$ و $(BC)$ متقاطعان'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'النسبتان متساويتان، وترتيب $A$ ، $B$ ، $F$ مماثل لترتيب $A$ ، $C$ ، $G$',
                  explain: { kind: 'figure', figure: t19, steps: [{ text: '$AB/AF = AC/AG$' }, { text: 'ترتيب $A$ ، $B$ ، $F$ مماثل لترتيب $A$ ، $C$ ، $G$' }], result: '$(FG) ∥ (BC)$', hl: ['FG', 'BC'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 38,
          q: 'احسب $sin ABC$ : المثلث $ABC$ قائم في $C$ . اكبس على الشكل:',
          figure: t19,
          tasks: [
            {
              q: 'البسط: الضلع المقابلة للزاوية $ABC$',
              answer: 'AC',
              mark: 5,
              why: 'الجيب = المقابلة ÷ الوتر.',
              explain: { kind: 'figure', figure: t19, steps: [{ text: 'الزاوية $ABC$ رأسها $B$ ، والضلع المقابلة لها $AC$', hl: ['∠B', 'AC'] }], result: '$sin ABC = AC/…$' },
            },
            {
              q: 'المقام: الوتر',
              answer: 'AB',
              mark: 5,
              why: 'الوتر يقابل الزاوية القائمة $C$',
              explain: { kind: 'figure', figure: t19, steps: [{ text: 'الزاوية القائمة عند $C$ ، فالوتر $AB$', hl: ['∠C', 'AB'] }, { text: '$sin ABC = AC/AB = 9.6/12$' }], result: '$sin ABC = 0.8$' },
              result: '$sin ABC = AC/AB = 9.6/12 = 0.8$',
            },
          ],
        },
        {
          kind: 'exercise',
          page: 38,
          q: "$ABC$ مثلث فيه $[BB']$ متوسط، و $M$ نقطة من $[BC]$ تحقق $BM = 1/3 BC$ ، و $(ME) ∥ (AN)$ و $(MN) ∥ (AC)$ .",
          figure: t20,
          parts: [
            {
              q: 'أثبت أنّ $AN/AB = 2/3$ .',
              steps: [
                {
                  q: '$(MN) ∥ (AC)$ في المثلث $BAC$ ، إذن $BN/BA$ يساوي:',
                  choices: ['$BM/BC = 1/3$', '$MC/BC = 2/3$', '$BM/MC = 1/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: t20, steps: [{ text: '$(MN) ∥ (AC)$ : $BN/BA = BM/BC$', hl: ['MN', 'BN', 'BM'] }, { text: '$BM/BC = 1/3$' }] },
                },
                {
                  q: 'إذن $AN/AB$ :',
                  choices: ['$1 − 1/3 = 2/3$', '$1/3$', '$1 + 1/3 = 4/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$AN = AB − BN$', '$AN/AB = 1 − BN/AB = 1 − 1/3$', '$AN/AB = 2/3$'] },
                },
              ],
            },
            {
              q: "أثبت أنّ $AE/AB' = 2/3$ ، واستنتج أنّ $(NE) ∥ (BB')$ .",
              steps: [
                {
                  q: '$(ME) ∥ (AB)$ في المثلث $CAB$ ، إذن $CE/CA$ يساوي:',
                  choices: ['$CM/CB = 2/3$', '$BM/BC = 1/3$', '$CM/MB = 2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: t20, steps: [{ text: '$(ME) ∥ (AN)$ أي $(ME) ∥ (AB)$', hl: ['ME', 'AN', 'NB'] }, { text: '$CE/CA = CM/CB = 2/3$', hl: ['MC'] }], result: '$AE = 1/3 AC$' },
                },
                {
                  q: "$B'$ منتصف $[AC]$ ، أي $AC = 2AB'$ ، إذن $AE/AB'$ :",
                  choices: ['$2/3$', '$1/3$', '$1/6$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AE = 1/3 AC$', "$AE = 1/3 × 2AB' = 2/3 AB'$", "$AE/AB' = 2/3$"] },
                },
                {
                  q: 'في المثلث $ABB\'$ :',
                  choices: ["$AN/AB = AE/AB' = 2/3$ والترتيب مماثل، فـ $(NE) ∥ (BB')$", "$AN/AB ≠ AE/AB'$ ، فـ $(NE)$ و $(BB')$ متقاطعان"],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'عكس مبرهنة النسب الثلاث.',
                  explain: { kind: 'figure', figure: t20, steps: [{ text: "$AN/AB = 2/3$ و $AE/AB' = 2/3$", hl: ['AN', 'AE'] }, { text: "ترتيب $A$ ، $N$ ، $B$ مماثل لترتيب $A$ ، $E$ ، $B'$" }], result: "$(NE) ∥ (BB')$", hl: ['NE', 'BP'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
