import type { iconName } from '@/assets/icons/iconRenderer/types'
import type { Figure } from '@/module/lesson/types'

// دليل الهندسة: «شو المطلوب بالسؤال؟ ← شو بستعمل؟» بترتيب مكثفات الأساتذة، والصياغة من قواعد الكتاب (rules بكل درس).
// lesson = الدرس يلي بيعلّم القاعدة بالكتاب (بلاها = من صفوف سابقة). figure = رسمة صغيرة جنب القاعدة.

export type GuideRule = { title: string; text: string; figure?: Figure; lesson?: string; table?: 'famous' }
export type GuideGroup = { id: string; title: string; hint: string; icon: iconName; rules: GuideRule[] }

const BLUE = 'var(--ink-blue)'

// ——— الرسومات ———
const circle = (r = 3) => [{ center: 'O', r }]

const fArc: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'A', x: -2.6, y: -1.5, at: 'sw' },
    { id: 'B', x: 2.6, y: -1.5, at: 'se' },
    { id: 'M', x: -0.8, y: 2.89, at: 'n' },
  ],
  segments: [
    { from: 'M', to: 'A' },
    { from: 'M', to: 'B' },
    { from: 'O', to: 'A', color: BLUE },
    { from: 'O', to: 'B', color: BLUE },
  ],
  circles: circle(),
  angles: [
    { at: 'M', from: 'A', to: 'B', label: 'α' },
    { at: 'O', from: 'A', to: 'B', label: '2α', color: BLUE },
  ],
}

const fSum: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4.4, y: 0, at: 'se' },
    { id: 'C', x: 1.2, y: 2.4, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: '60°' },
    { at: 'B', from: 'C', to: 'A', label: '30°' },
    { at: 'C', from: 'A', to: 'B', label: '?' },
  ],
}

const fSemi: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'B', x: -3, y: 0, at: 'w' },
    { id: 'C', x: 3, y: 0, at: 'e' },
    { id: 'A', x: 1.2, y: 2.75, at: 'n' },
  ],
  segments: [
    { from: 'B', to: 'C' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
  ],
  circles: circle(),
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
}

const f30: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 3.46, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 2, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C', label: 'a', color: BLUE },
    { from: 'B', to: 'C', label: '2a' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'B', from: 'C', to: 'A', label: '30°' },
  ],
}

const fIso: Figure = {
  points: [
    { id: 'A', x: 0, y: 2.6, at: 'n' },
    { id: 'B', x: -1.6, y: 0, at: 'sw' },
    { id: 'C', x: 1.6, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B', mark: 1 },
    { from: 'A', to: 'C', mark: 1 },
    { from: 'B', to: 'C' },
  ],
  angles: [
    { at: 'B', from: 'C', to: 'A', label: 'α' },
    { at: 'C', from: 'A', to: 'B', label: 'α' },
  ],
}

const fTangent: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'w' },
    { id: 'A', x: 2.5, y: 0, at: 'se' },
    { id: 'T', x: 2.5, y: 2.3, at: 'e', hide: true },
    { id: 'U', x: 2.5, y: -2.3, at: 'e', hide: true },
  ],
  segments: [
    { from: 'O', to: 'A', color: BLUE },
    { from: 'T', to: 'U' },
  ],
  circles: circle(2.5),
  angles: [{ at: 'A', from: 'O', to: 'T', right: true }],
}

const fMedian: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: -1.5, y: 0, at: 'sw' },
    { id: 'C', x: 1.5, y: 0, at: 'se' },
    { id: 'H', x: 0, y: 0, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B', mark: 2 },
    { from: 'A', to: 'C', mark: 2 },
    { from: 'B', to: 'H', mark: 1 },
    { from: 'H', to: 'C', mark: 1 },
    { from: 'A', to: 'H', color: BLUE },
  ],
  angles: [{ at: 'H', from: 'C', to: 'A', right: true }],
}

const fEqui: Figure = {
  points: [
    { id: 'A', x: 0, y: 2.6, at: 'n' },
    { id: 'B', x: -1.5, y: 0, at: 'sw' },
    { id: 'C', x: 1.5, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'B', mark: 1 },
    { from: 'A', to: 'C', mark: 1 },
    { from: 'B', to: 'C', mark: 1 },
  ],
  angles: [{ at: 'B', from: 'C', to: 'A', label: '60°' }],
}

const fRegular: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: -2.85, y: 0.93, at: 'w' },
    { id: 'C', x: -1.76, y: -2.43, at: 'sw' },
    { id: 'D', x: 1.76, y: -2.43, at: 'se' },
    { id: 'E', x: 2.85, y: 0.93, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'A' },
    { from: 'O', to: 'A', color: BLUE },
    { from: 'O', to: 'B', color: BLUE },
  ],
  circles: circle(),
  angles: [{ at: 'O', from: 'A', to: 'B', label: '360°/n', color: BLUE }],
}

const fSupp: Figure = {
  points: [
    { id: 'P', x: -3, y: 0, hide: true },
    { id: 'Q', x: 3, y: 0, hide: true },
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'R', x: 1.6, y: 2, hide: true },
  ],
  segments: [
    { from: 'P', to: 'Q' },
    { from: 'O', to: 'R' },
  ],
  angles: [
    { at: 'O', from: 'Q', to: 'R', label: '45°' },
    { at: 'O', from: 'R', to: 'P', label: '135°', color: BLUE },
  ],
}

const fVert: Figure = {
  points: [
    { id: 'A', x: -3, y: 1.5, hide: true },
    { id: 'C', x: 3, y: -1.5, hide: true },
    { id: 'B', x: -3, y: -1.5, hide: true },
    { id: 'D', x: 3, y: 1.5, hide: true },
    { id: 'O', x: 0, y: 0, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
  ],
  angles: [
    { at: 'O', from: 'A', to: 'B', label: 'α' },
    { at: 'O', from: 'D', to: 'C', label: 'α' },
  ],
}

/** مستقيمان متوازيان (أزرق) وقاطع */
const parallels = (angles: Figure['angles']): Figure => ({
  points: [
    { id: 'P', x: -3, y: 1.5, hide: true },
    { id: 'Q', x: 3, y: 1.5, hide: true },
    { id: 'R', x: -3, y: -1.5, hide: true },
    { id: 'S', x: 3, y: -1.5, hide: true },
    { id: 'T', x: 2.2, y: 2.5, hide: true },
    { id: 'U', x: -2.2, y: -2.5, hide: true },
    { id: 'M', x: 1.32, y: 1.5, hide: true },
    { id: 'N', x: -1.32, y: -1.5, hide: true },
  ],
  segments: [
    { from: 'P', to: 'Q', color: BLUE },
    { from: 'R', to: 'S', color: BLUE },
    { from: 'T', to: 'U' },
  ],
  angles,
})
const fAlt = parallels([
  { at: 'M', from: 'P', to: 'N', label: 'α' },
  { at: 'N', from: 'S', to: 'M', label: 'α' },
])
const fCorr = parallels([
  { at: 'M', from: 'Q', to: 'T', label: 'α' },
  { at: 'N', from: 'S', to: 'M', label: 'α' },
])

const fPyth: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '4' },
    { from: 'A', to: 'C', label: '3' },
    { from: 'B', to: 'C', label: '5', color: BLUE },
  ],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
}

const fTrig: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: 'مجاور' },
    { from: 'A', to: 'C', label: 'مقابل' },
    { from: 'B', to: 'C', label: 'وتر', color: BLUE },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'B', from: 'C', to: 'A', label: 'B' },
  ],
}

const fThales: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: -2.4, y: -1, at: 'sw' },
    { id: 'C', x: 2.6, y: -1, at: 'se' },
    { id: 'M', x: -1.2, y: 1, at: 'w' },
    { id: 'N', x: 1.3, y: 1, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', color: BLUE },
    { from: 'M', to: 'N', color: BLUE },
  ],
}

const fRadii: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'sw' },
    { id: 'A', x: 2.5, y: 0, at: 'e' },
    { id: 'B', x: -1.25, y: 2.17, at: 'nw' },
  ],
  segments: [
    { from: 'O', to: 'A', label: 'r', mark: 1 },
    { from: 'O', to: 'B', label: 'r', mark: 1 },
  ],
  circles: circle(2.5),
}

const fHalfHyp: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 0, y: 3, at: 'nw' },
    { id: 'M', x: 2, y: 1.5, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'M', mark: 1 },
    { from: 'M', to: 'C', mark: 1 },
    { from: 'A', to: 'M', mark: 1, color: BLUE },
  ],
  angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
}

const fMid: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'n' },
    { id: 'B', x: -2, y: 0, at: 'sw' },
    { id: 'C', x: 2, y: 0, at: 'se' },
    { id: 'M', x: -1, y: 1.5, at: 'w' },
    { id: 'N', x: 1, y: 1.5, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'M', mark: 1 },
    { from: 'M', to: 'B', mark: 1 },
    { from: 'A', to: 'N', mark: 2 },
    { from: 'N', to: 'C', mark: 2 },
    { from: 'B', to: 'C', label: '10' },
    { from: 'M', to: 'N', label: '5', color: BLUE },
  ],
}

const fBow: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -3, y: 1.6, at: 'nw' },
    { id: 'C', x: -3, y: -1.6, at: 'sw' },
    { id: 'D', x: 3, y: -1.6, at: 'se' },
    { id: 'E', x: 3, y: 1.6, at: 'ne' },
  ],
  segments: [
    { from: 'B', to: 'D' },
    { from: 'C', to: 'E' },
    { from: 'B', to: 'C' },
    { from: 'D', to: 'E' },
  ],
  angles: [
    { at: 'A', from: 'B', to: 'C', label: 'α', color: BLUE },
    { at: 'A', from: 'D', to: 'E', label: 'α', color: BLUE },
  ],
}

const fPerp2: Figure = {
  points: [
    { id: 'P', x: -3, y: 0, hide: true },
    { id: 'Q', x: 3, y: 0, hide: true },
    { id: 'A', x: -1.5, y: 0, hide: true },
    { id: 'B', x: -1.5, y: 2.5, hide: true },
    { id: 'C', x: 1.5, y: 0, hide: true },
    { id: 'D', x: 1.5, y: 2.5, hide: true },
  ],
  segments: [
    { from: 'P', to: 'Q' },
    { from: 'A', to: 'B', color: BLUE },
    { from: 'C', to: 'D', color: BLUE },
  ],
  angles: [
    { at: 'A', from: 'C', to: 'B', right: true },
    { at: 'C', from: 'Q', to: 'D', right: true },
  ],
}

const fTrap: Figure = {
  points: [
    { id: 'A', x: -1.5, y: 2, at: 'nw' },
    { id: 'B', x: 1.8, y: 2, at: 'ne' },
    { id: 'C', x: 3, y: 0, at: 'se' },
    { id: 'D', x: -3, y: 0, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B', color: BLUE },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D', color: BLUE },
    { from: 'D', to: 'A' },
  ],
}

const fCycOpp: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, hide: true },
    { id: 'A', x: -2.6, y: 1.5, at: 'nw' },
    { id: 'B', x: 1.5, y: 2.6, at: 'ne' },
    { id: 'C', x: 2.6, y: -1.5, at: 'se' },
    { id: 'D', x: -1.5, y: -2.6, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
  ],
  circles: [{ center: 'O', r: 3, dashed: true }],
  angles: [
    { at: 'A', from: 'D', to: 'B', label: 'α' },
    { at: 'C', from: 'B', to: 'D', label: 'β', color: BLUE },
  ],
}

const fCycSame: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, hide: true },
    { id: 'B', x: -2.6, y: -1.5, at: 'sw' },
    { id: 'D', x: 2.6, y: -1.5, at: 'se' },
    { id: 'A', x: -1, y: 2.83, at: 'n' },
    { id: 'C', x: 1.8, y: 2.4, at: 'ne' },
  ],
  segments: [
    { from: 'B', to: 'D' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'D' },
    { from: 'C', to: 'B' },
    { from: 'C', to: 'D' },
  ],
  circles: [{ center: 'O', r: 3, dashed: true }],
  angles: [
    { at: 'A', from: 'B', to: 'D', label: 'α' },
    { at: 'C', from: 'B', to: 'D', label: 'α', color: BLUE },
  ],
}

const fCycRight: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'B', x: -3, y: 0, at: 'w' },
    { id: 'C', x: 3, y: 0, at: 'e' },
    { id: 'A', x: -1.2, y: 2.75, at: 'n' },
    { id: 'D', x: 1.5, y: -2.6, at: 's' },
  ],
  segments: [
    { from: 'B', to: 'C', color: BLUE },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'D', to: 'B' },
    { from: 'D', to: 'C' },
  ],
  circles: [{ center: 'O', r: 3, dashed: true }],
  angles: [
    { at: 'A', from: 'B', to: 'C', right: true },
    { at: 'D', from: 'C', to: 'B', right: true },
  ],
}

const fSimilar: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 2, y: 0, at: 'se' },
    { id: 'C', x: 0.6, y: 1.4, at: 'n' },
    { id: 'D', x: 3.2, y: 0, label: 'A′', at: 'sw' },
    { id: 'E', x: 7.2, y: 0, label: 'B′', at: 'se' },
    { id: 'F', x: 4.4, y: 2.8, label: 'C′', at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'A' },
    { from: 'D', to: 'E', color: BLUE },
    { from: 'E', to: 'F', color: BLUE },
    { from: 'F', to: 'D', color: BLUE },
  ],
}

// ——— المجموعات ———
export const GUIDE: GuideGroup[] = [
  {
    id: 'angle',
    title: 'لحساب قياس زاوية',
    hint: 'المطلوب قياس زاوية بالدرجات',
    icon: 'compass_outlined',
    rules: [
      { title: 'المحيطية والمركزية', text: 'المركزية تقاس بالقوس المقابل لها، والمحيطية والمماسية تقاسان بنصف القوس الذي تقابلانه. المحيطيتان المشتركتان بالقوس متساويتان.', figure: fArc, lesson: 'geo-3-1' },
      { title: 'محيطية تحصر نصف دائرة', text: 'الزاوية المحيطية التي تقابل قطراً قياسها $90°$', figure: fSemi, lesson: 'geo-3-1' },
      { title: 'المماس ونصف القطر', text: 'المماس عمودي على نصف القطر في نقطة التماس: الزاوية بينهما $90°$', figure: fTangent, lesson: 'geo-3-1' },
      { title: 'مجموع زوايا المثلث', text: 'إذا عُلم قياس زاويتين في مثلث فالثالثة $= 180° −$ مجموعهما.', figure: fSum },
      { title: 'الضلع يساوي نصف الوتر', text: 'في مثلث قائم: الزاوية المقابلة لضلع طوله نصف طول الوتر قياسها $30°$', figure: f30, lesson: 'geo-1-4' },
      { title: 'المثلث المتساوي الساقين', text: 'زاويتا القاعدة متساويتان.', figure: fIso },
      { title: 'المثلث المتساوي الأضلاع', text: 'كل زاوية من زواياه قياسها $60°$', figure: fEqui },
      { title: 'المتوسط في مثلث متساوي الساقين', text: 'المتوسط المتعلق بالقاعدة (وفي المتساوي الأضلاع كل متوسط) هو ارتفاع أيضاً: يصنع زاوية $90°$', figure: fMedian },
      { title: 'الزاوية المركزية في مضلع منتظم', text: 'إذا كان $[AB]$ ضلعاً في مضلع منتظم مركزه $O$ وعدد أضلاعه $n$ كان $∠AOB = 360°/n$', figure: fRegular, lesson: 'geo-3-3' },
      { title: 'زاويتان متجاورتان على مستقيم', text: 'متكاملتان: مجموعهما $180°$', figure: fSupp },
      { title: 'متقابلتان بالرأس', text: 'متساويتان.', figure: fVert },
      { title: 'متبادلتان داخلياً', text: 'مستقيمان متوازيان وقاطع: المتبادلتان داخلياً متساويتان.', figure: fAlt },
      { title: 'متناظرتان', text: 'مستقيمان متوازيان وقاطع: المتناظرتان متساويتان.', figure: fCorr },
      { title: 'في الرباعي الدائري', text: 'الزاويتان المتقابلتان متكاملتان ( $α + β = 180°$ )، والزاوية الخارجية تساوي الزاوية المقابلة لمجاورتها.', figure: fCycOpp, lesson: 'geo-3-2' },
    ],
  },
  {
    id: 'length',
    title: 'لحساب طول ضلع',
    hint: 'المطلوب طول قطعة مستقيمة',
    icon: 'number_line_outlined',
    rules: [
      { title: 'فيثاغورث', text: 'في المثلث القائم في $A$ : $BC² = AB² + AC²$ ، إذا عُلم طولا ضلعين وطُلب الثالث.', figure: fPyth },
      { title: 'النسب المثلثية', text: 'نعرف ضلعاً وزاوية حادة في مثلث قائم: المقابل والوتر ← الجيب؛ المجاور والوتر ← التجيب؛ ضلعا القائمة ← الظل.', figure: fTrig, lesson: 'geo-1-4' },
      { title: 'المقابل للزاوية 30°', text: 'في مثلث قائم: الضلع المقابل للزاوية $30°$ يساوي نصف طول الوتر.', figure: f30, lesson: 'geo-1-4' },
      { title: 'النسبة نفسها في مثلثين', text: 'إذا اشترك مثلثان قائمان بزاوية $A$ (أو تقابلت بالرأس) كان $sin A$ و $cos A$ و $tan A$ نفسها في المثلثين.', figure: fBow, lesson: 'geo-1-2' },
      { title: 'مبرهنة النسب الثلاث', text: 'إذا كان $(MN) ∥ (BC)$ كان $AM/AB = AN/AC = MN/BC$ . لا تستعملها إن لم يوجد توازٍ.', figure: fThales, lesson: 'geo-2-1' },
      { title: 'منتصفا ضلعين', text: 'القطعة الواصلة بين منتصفي ضلعين في مثلث توازي الضلع الثالثة وتساوي نصف طولها.', figure: fMid, lesson: 'geo-2-2' },
      { title: 'المتوسط المتعلق بالوتر', text: 'في المثلث القائم: المتوسط المتعلق بالوتر يساوي نصف طول الوتر.', figure: fHalfHyp },
      { title: 'أنصاف الأقطار', text: 'أنصاف أقطار الدائرة متساوية. وطول ضلع المسدس المنتظم يساوي نصف قطر الدائرة المارة برؤوسه.', figure: fRadii, lesson: 'geo-3-3' },
      { title: 'المثلث المتساوي الأضلاع والساقين', text: 'أضلاع المتساوي الأضلاع متساوية، وساقا المتساوي الساقين متساويتان.', figure: fIso },
      { title: 'نسبة التشابه', text: 'تشابه نسبته $k$ يضرب الأطوال بالعدد $k$', figure: fSimilar, lesson: 'geo-2-3' },
    ],
  },
  {
    id: 'right',
    title: 'لإثبات أن مثلثاً قائم',
    hint: 'أو أن مستقيمين متعامدان',
    icon: 'right_angle_outlined',
    rules: [
      { title: 'محيطية تقابل قطراً', text: 'مثلث تقع رؤوسه على دائرة وأحد أضلاعه قطر فيها: هو قائم، ووتره ذلك القطر.', figure: fSemi, lesson: 'geo-3-1' },
      { title: 'مجموع زوايا المثلث', text: 'إذا كان مجموع زاويتين $90°$ كانت الثالثة $90°$', figure: fSum },
      { title: 'عكس فيثاغورث', text: 'إذا كان $BC² = AB² + AC²$ كان المثلث قائماً في $A$', figure: fPyth },
      { title: 'المماس ونصف القطر', text: 'المماس عمودي على نصف القطر في نقطة التماس.', figure: fTangent, lesson: 'geo-3-1' },
      { title: 'المتوسط في متساوي الساقين', text: 'المتوسط المتعلق بالقاعدة عمودي عليها.', figure: fMedian },
      { title: 'متوسط يساوي نصف الضلع', text: 'إذا كان طول متوسط في مثلث يساوي نصف طول الضلع المقابل له كان المثلث قائماً، ووتره تلك الضلع.', figure: fHalfHyp },
    ],
  },
  {
    id: 'parallel',
    title: 'لإثبات التوازي',
    hint: 'المطلوب أن مستقيمين متوازيان',
    icon: 'menu_outlined',
    rules: [
      { title: 'عمودان على مستقيم واحد', text: 'المستقيمان العموديان على مستقيم واحد متوازيان.', figure: fPerp2 },
      { title: 'عكس مبرهنة النسب الثلاث', text: 'إذا كان $AM/AB = AN/AC$ وكان ترتيب النقاط متماثلاً على المستقيمين، كان $(MN) ∥ (BC)$ . وإذا لم تتساوَ النسبتان فهما غير متوازيين.', figure: fThales, lesson: 'geo-2-2' },
      { title: 'زاويتان متساويتان', text: 'إذا تساوت زاويتان متبادلتان داخلياً أو خارجياً، أو متناظرتان، كان المستقيمان متوازيين.', figure: fAlt },
      { title: 'منتصفا ضلعين', text: 'القطعة الواصلة بين منتصفي ضلعين في مثلث توازي الضلع الثالثة.', figure: fMid, lesson: 'geo-2-2' },
      { title: 'شبه المنحرف', text: 'في شبه المنحرف ضلعان متوازيان دائماً.', figure: fTrap },
    ],
  },
  {
    id: 'cyclic',
    title: 'لإثبات أن رباعياً دائري',
    hint: 'أو أن نقاطاً تقع على دائرة واحدة',
    icon: 'circle_outlined',
    rules: [
      { title: 'زاويتان متقابلتان متكاملتان', text: 'إذا تكاملت زاويتان متقابلتان في رباعي ( $α + β = 180°$ ) كان الرباعي دائرياً.', figure: fCycOpp, lesson: 'geo-3-2' },
      { title: 'زاويتان متساويتان في جهة واحدة', text: 'إذا تساوت $∠BAD$ و $∠BCD$ ، و $A$ و $C$ في جهة واحدة بالنسبة إلى $(BD)$ ، كان الرباعي دائرياً.', figure: fCycSame, lesson: 'geo-3-2' },
      { title: 'زاويتان قائمتان على ضلع مشترك', text: 'إذا كانت $∠BAC = ∠BDC = 90°$ كانت النقاط الأربع على دائرة واحدة، مركزها منتصف الوتر المشترك $[BC]$', figure: fCycRight, lesson: 'geo-3-2' },
    ],
  },
  {
    id: 'similar',
    title: 'التشابه',
    hint: 'نسبة التشابه، والمساحات والحجوم',
    icon: 'copy_outlined',
    rules: [
      { title: 'متى يتشابه مثلثان؟', text: 'إذا تناسبت أطوال الأضلاع المتقابلة في مثلثين كانا متشابهين: أحدهما مصغّر أو مكبّر عن الآخر أو مطابق له.', figure: fSimilar, lesson: 'geo-2-3' },
      { title: 'حساب نسبة التشابه', text: 'في مبرهنة النسب الثلاث نحسب $k$ من إحدى النسب الثلاث. في التصغير نضع الضلع الصغيرة في البسط، وفي التكبير نضع الكبيرة في البسط.', figure: fThales, lesson: 'geo-2-3' },
      { title: 'التكبير والتصغير', text: 'إذا كانت $k > 1$ فالتشابه تكبير، وإذا كانت $0 < k < 1$ فهو تصغير. والتشابه يحافظ على قياسات الزوايا.', lesson: 'geo-2-3' },
      { title: 'المساحات والحجوم', text: 'تشابه نسبته $k$ يضرب المساحة بالعدد $k²$ ، والحجم بالعدد $k³$', lesson: 'geo-2-3' },
    ],
  },
  {
    id: 'trig',
    title: 'النسب المثلثية والتناسب',
    hint: 'جيب وتجيب وظل، والنسب الشهيرة',
    icon: 'triangle_outlined',
    rules: [
      { title: 'تعريف النسب', text: 'الجيب = المقابل ÷ الوتر: $sin B = AC/BC$\nالتجيب = المجاور ÷ الوتر: $cos B = AB/BC$\nالظل = المقابل ÷ المجاور: $tan B = AC/AB$', figure: fTrig, lesson: 'geo-1-2' },
      { title: 'علاقتان مهمتان', text: '$cos² θ + sin² θ = 1$ : لحساب $sin$ بمعرفة $cos$ أو العكس. و $tan θ = sin θ / cos θ$', lesson: 'geo-1-3' },
      { title: 'النسب الشهيرة', text: 'تستعمل لحساب أطوال الأضلاع في مثلث فيه زاوية شهيرة.', table: 'famous', lesson: 'geo-1-4' },
      { title: 'ملاحظات', text: 'لزاوية حادة: $0 < sin A < 1$ و $0 < cos A < 1$ ، وإذا كان مجموع زاويتين $90°$ كان جيب إحداهما تجيب الأخرى.', lesson: 'geo-1-2' },
      { title: 'خواص التناسب', text: 'إذا كان $a/b = c/d$ كان $a × d = b × c$ ، ويمكن قلب النسبتين، ومبادلة الطرفين أو الوسطين، وتثبيت المقامين (أو البسطين) والجمع أو الطرح: $(a + b)/b = (c + d)/d$', lesson: 'geo-1-1' },
    ],
  },
]
