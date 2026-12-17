import type { Figure, LessonContent, PickTask } from '../types'

// الهندسة، الوحدة الثانية، الدرس 1: مبرهنة النسب الثلاث (ص 22 – 24)، مع «انطلاقة نشطة» الوحدة (ص 21).

// ---------- الأشكال ----------

// ص 21 الشكل (1): مثلث ABC و (MN) ∥ (BC)
const F21a: Figure = {
  points: [
    { id: 'A', x: 2, y: 3, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 4.5, y: 1, at: 'e' },
    { id: 'M', x: 1.4, y: 2.1, at: 'nw' },
    { id: 'N', x: 2.75, y: 2.4, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'M' },
    { from: 'A', to: 'N' },
    { from: 'M', to: 'N', color: '#2b4fb8' },
  ],
}

// ص 21 الشكل (2): AM = 2 ، AB = 6 ، AN = 1.6
const F21b: Figure = {
  points: [
    { id: 'A', x: 1.5, y: 4, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 3.5, y: 1.2, at: 'e' },
    { id: 'M', x: 1, y: 2.67, at: 'w' },
    { id: 'N', x: 2.17, y: 3.07, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'M', label: '2 cm' },
    { from: 'M', to: 'B' },
    { from: 'A', to: 'N', label: '1.6 cm' },
    { from: 'N', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'N', color: '#c0392b' },
  ],
}

// ص 21 الشكل (3): (RM) ∥ (TE) ، AR = 18 ، RT = 7 ، RM = 27
const F21c: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'R', x: 3.31, y: 1.44, at: 'n' },
    { id: 'T', x: 4.6, y: 2, at: 'ne' },
    { id: 'M', x: 4.32, y: -0.72, at: 's' },
    { id: 'E', x: 6, y: -1, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'R', label: '18' },
    { from: 'R', to: 'T', label: '7' },
    { from: 'A', to: 'M' },
    { from: 'M', to: 'E' },
    { from: 'R', to: 'M', label: '27', color: '#c0392b' },
    { from: 'T', to: 'E' },
  ],
}

// ص 22 النشاط: (BB′) ∥ (CC′) ، و D من الخطوة (f)
const F22: Figure = {
  points: [
    { id: 'A', x: 3, y: 6, at: 'n' },
    { id: 'B', x: 1.8, y: 3.6, at: 'w' },
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'B2', x: 3.8, y: 4, label: 'B′', at: 'ne' },
    { id: 'C2', x: 5, y: 1, label: 'C′', at: 'e' },
    { id: 'D', x: 2, y: 0.4, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'B2' },
    { from: 'B2', to: 'C2' },
    { from: 'B', to: 'B2', color: '#c0392b' },
    { from: 'C', to: 'D', color: '#c0392b' },
    { from: 'D', to: 'C2', color: '#c0392b' },
    { from: 'B2', to: 'D', dashed: true },
  ],
}

// ص 23 الحالة 1: MN بين A و BC (الضلع الطويل يُرسم أولاً، والقصير فوقه)
const T1: Figure = {
  points: [
    { id: 'A', x: 2, y: 5, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 5, y: 0, at: 'se' },
    { id: 'M', x: 1.2, y: 3, at: 'w' },
    { id: 'N', x: 3.2, y: 3, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', color: '#c0392b' },
    { from: 'A', to: 'M' },
    { from: 'A', to: 'N' },
    { from: 'M', to: 'N', color: '#2b4fb8' },
  ],
}

// ص 23 الحالة 2: BC بين A و MN
const T2: Figure = {
  points: [
    { id: 'A', x: 2, y: 5, at: 'n' },
    { id: 'B', x: 1.2, y: 3, at: 'w' },
    { id: 'C', x: 3.2, y: 3, at: 'e' },
    { id: 'M', x: 0, y: 0, at: 'sw' },
    { id: 'N', x: 5, y: 0, at: 'se' },
  ],
  segments: [
    { from: 'A', to: 'M' },
    { from: 'A', to: 'N' },
    { from: 'M', to: 'N', color: '#2b4fb8' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C', color: '#c0392b' },
  ],
}

// ص 23 الحالة 3: A بين المستقيمين المتوازيين (شكل «الفراشة»)
const T3: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'e' },
    { id: 'B', x: -3, y: -2.4, at: 'sw' },
    { id: 'C', x: 1.5, y: -2.4, at: 'se' },
    { id: 'M', x: 1.8, y: 1.44, at: 'ne' },
    { id: 'N', x: -0.9, y: 1.44, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'M' },
    { from: 'A', to: 'N' },
    { from: 'B', to: 'C', color: '#c0392b' },
    { from: 'M', to: 'N', color: '#2b4fb8' },
  ],
}

// ص 24 المثال: (AB) ∥ (CD) ، OA = 3 ، OB = 3.6 ، OC = 2.4
const FEx: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 's' },
    { id: 'A', x: -2.46, y: 1.72, at: 'nw' },
    { id: 'B', x: -3.46, y: -0.99, at: 'sw' },
    { id: 'C', x: 1.97, y: -1.38, at: 'se' },
    { id: 'D', x: 2.77, y: 0.79, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'O', label: '3 cm' },
    { from: 'O', to: 'C', label: '2.4 cm' },
    { from: 'B', to: 'O', label: '3.6 cm' },
    { from: 'O', to: 'D' },
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
  ],
}

// ص 24 تحقّق من فهمك: (AB) و (CD) متقاطعان في I ، (AD) ∥ (CB)
const FCheck: Figure = {
  points: [
    { id: 'I', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 1.6, at: 'nw' },
    { id: 'B', x: 2, y: -0.8, at: 'se' },
    { id: 'D', x: -2.4, y: -1.6, at: 'sw' },
    { id: 'C', x: 1.2, y: 0.8, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'I' },
    { from: 'I', to: 'B' },
    { from: 'D', to: 'I' },
    { from: 'I', to: 'C' },
    { from: 'A', to: 'D', color: '#c0392b' },
    { from: 'C', to: 'B', color: '#c0392b' },
  ],
  fills: [{ pts: ['A', 'I', 'D'], color: '#e4e4e4' }, { pts: ['I', 'C', 'B'], color: '#f7ef8f' }],
}

// ص 24 تدرّب 1: (EF) ∥ (BC)
const FTr1: Figure = {
  points: [
    { id: 'A', x: 0, y: 3, at: 'nw' },
    { id: 'B', x: 1, y: 0, at: 'sw' },
    { id: 'C', x: 7, y: 0, at: 'se' },
    { id: 'E', x: 0.6, y: 1.2, at: 'w' },
    { id: 'F', x: 4.2, y: 1.2, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'E' },
    { from: 'A', to: 'F' },
    { from: 'E', to: 'F', color: '#c0392b' },
  ],
}

// ص 24 تدرّب 2: (FI) ∥ (GJ) ، EF = 2 ، EG = 5 ، EI = 3.6 ، GJ = 6
const FTr2: Figure = {
  points: [
    { id: 'E', x: 0, y: 5, at: 'nw' },
    { id: 'G', x: 1.5, y: 0, at: 'sw' },
    { id: 'J', x: 7, y: 0, at: 'se' },
    { id: 'F', x: 0.6, y: 3, at: 'w' },
    { id: 'I', x: 2.8, y: 3, at: 'ne' },
  ],
  segments: [
    { from: 'E', to: 'F', label: '2' },
    { from: 'F', to: 'G' },
    { from: 'E', to: 'I', label: '3.6' },
    { from: 'I', to: 'J' },
    { from: 'G', to: 'J', label: '6' },
    { from: 'F', to: 'I', color: '#c0392b' },
  ],
  texts: [{ x: -0.7, y: 1.6, text: 'EG = 5' }],
}

// دورة 2026 التمرين الرابع: شبه منحرف ABCD قاعدتاه AB و DC ، H تقاطع القطرين
const F26: Figure = {
  points: [
    { id: 'H', x: 0, y: 0, at: 'e' },
    { id: 'A', x: -2, y: 1.5, at: 'nw' },
    { id: 'B', x: 1.5, y: 1.5, at: 'ne' },
    { id: 'C', x: 4, y: -3, at: 'se' },
    { id: 'D', x: -3, y: -3, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'H', label: '4' },
    { from: 'H', to: 'C', label: '8' },
    { from: 'B', to: 'H' },
    { from: 'H', to: 'D' },
  ],
}

// دورة 2021 التمرين الثالث: شبه منحرف قطراه متعامدان في O
const F21x: Figure = {
  points: [
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'A', x: -2.12, y: -2.12, at: 'sw' },
    { id: 'B', x: 2.83, y: -2.83, at: 'se' },
    { id: 'C', x: 4.24, y: 4.24, at: 'ne' },
    { id: 'D', x: -5.66, y: 5.66, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'O', label: '3' },
    { from: 'O', to: 'C' },
    { from: 'B', to: 'O', label: '4' },
    { from: 'O', to: 'D', label: '8' },
  ],
  angles: [{ at: 'O', from: 'B', to: 'C', right: true }],
}

// دورة 2025 التمرين الثالث: F, O, N على استقامة ، R, O, M على استقامة
const F25: Figure = {
  points: [
    { id: 'F', x: -2, y: 0, at: 's' },
    { id: 'O', x: 0, y: 0, at: 'n' },
    { id: 'N', x: 8, y: 0, at: 'ne' },
    { id: 'M', x: 8, y: -6, at: 'se' },
    { id: 'R', x: -2, y: 1.5, at: 'nw' },
  ],
  segments: [
    { from: 'F', to: 'O', label: '2' },
    { from: 'O', to: 'N', label: '8' },
    { from: 'F', to: 'R' },
    { from: 'R', to: 'O' },
    { from: 'O', to: 'M', label: 'x + 4' },
    { from: 'M', to: 'N', label: 'x' },
  ],
  angles: [
    { at: 'F', from: 'R', to: 'O', right: true },
    { at: 'N', from: 'O', to: 'M', right: true },
  ],
}

// دورة 2022 المسألة الثانية: دائرتان متماستان داخلاً في A ، [AB] قطر الكبيرة و [AM] قطر الصغيرة
const F22x: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 12, y: 0, at: 'e' },
    { id: 'O', x: 6, y: 0, at: 's' },
    { id: 'P', x: 2, y: 0, label: 'O′', at: 's' },
    { id: 'M', x: 4, y: 0, at: 's' },
    { id: 'C', x: 9, y: 5.2, at: 'ne' },
    { id: 'E', x: 3, y: 1.73, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'M' },
    { from: 'M', to: 'B' },
    { from: 'A', to: 'E' },
    { from: 'E', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'E', color: '#c0392b' },
  ],
  circles: [{ center: 'O', r: 6 }, { center: 'P', r: 2 }],
  angles: [
    { at: 'C', from: 'A', to: 'B', right: true },
    { at: 'E', from: 'A', to: 'M', right: true },
  ],
}

// دورة 2020 التمرين الأول: المثلث ACE ، B من [AC] و D من [AE]
const F20: Figure = {
  points: [
    { id: 'A', x: 7.3, y: 5.76, at: 'n' },
    { id: 'C', x: 0, y: 0, at: 'sw' },
    { id: 'E', x: 9, y: 0, at: 'se' },
    { id: 'B', x: 4.87, y: 3.84, at: 'nw' },
    { id: 'D', x: 7.87, y: 3.84, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3.1' },
    { from: 'B', to: 'C', label: '6.2' },
    { from: 'A', to: 'D', label: '2' },
    { from: 'D', to: 'E', label: '4' },
    { from: 'B', to: 'D', label: '3', color: '#c0392b' },
    { from: 'C', to: 'E' },
  ],
}

// دورة 2019 (دمشق) التمرين الرابع: F رأس ، B على [FD] ، A على [FE] ، (AB) ∥ (ED)
const F19d: Figure = {
  points: [
    { id: 'F', x: 1, y: 5, at: 'n' },
    { id: 'D', x: 0, y: 0, at: 'sw' },
    { id: 'E', x: 6, y: 0, at: 'se' },
    { id: 'B', x: 0.75, y: 3.75, at: 'w' },
    { id: 'A', x: 2.25, y: 3.75, at: 'e' },
  ],
  segments: [
    { from: 'F', to: 'B', label: 'x − 3' },
    { from: 'B', to: 'D', label: '2x − 3' },
    { from: 'F', to: 'A', label: '2' },
    { from: 'A', to: 'E', label: '6' },
    { from: 'A', to: 'B', color: '#c0392b' },
    { from: 'D', to: 'E' },
  ],
}

// دورة 2019 (السويداء) التمرين الخامس: [BF] و [AC] متقاطعان في M ، (CF) ∥ (AB)
const F19s: Figure = {
  points: [
    { id: 'M', x: 0, y: 0, at: 's' },
    { id: 'A', x: -3.6, y: 1.75, at: 'nw' },
    { id: 'B', x: -5.21, y: -2.98, at: 'sw' },
    { id: 'C', x: 1.8, y: -0.88, at: 'se' },
    { id: 'F', x: 2.6, y: 1.49, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'M', label: '4' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'B', to: 'M', label: '6' },
    { from: 'M', to: 'F' },
    { from: 'A', to: 'B', label: '5' },
    { from: 'C', to: 'F' },
  ],
}

// دورة 2019 (حلب) التمرين الثالث: C رأس ، M على [CB] ، N على [CA] ، (AB) ∥ (NM)
const F19h: Figure = {
  points: [
    { id: 'C', x: 1, y: 6.71, at: 'n' },
    { id: 'A', x: 0, y: 0, at: 'sw' },
    { id: 'B', x: 3, y: 0, at: 'se' },
    { id: 'M', x: 2.4, y: 2.01, at: 'e' },
    { id: 'N', x: 0.3, y: 2.01, at: 'w' },
  ],
  segments: [
    { from: 'C', to: 'N' },
    { from: 'N', to: 'A' },
    { from: 'C', to: 'M' },
    { from: 'M', to: 'B', label: '2.1' },
    { from: 'A', to: 'B', label: '3' },
    { from: 'N', to: 'M', color: '#c0392b' },
  ],
}

// دورة 2018 التمرين الرابع: N من [AB] و M من [AC] ، (MN) ∥ (BC)
const F18: Figure = {
  points: [
    { id: 'A', x: 0.5, y: 3.97, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 5, y: 0, at: 'se' },
    { id: 'N', x: 0.17, y: 1.32, at: 'w' },
    { id: 'M', x: 3.5, y: 1.32, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'N', label: 'x + 1' },
    { from: 'N', to: 'B' },
    { from: 'A', to: 'M', label: 'y' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'N', to: 'M', label: '2x', color: '#c0392b' },
    { from: 'B', to: 'C', label: '5' },
  ],
}

// ---------- «اكتب النسب الثلاث» بالكبس على الشكل ----------
// first: المثلث الذي أضلاعه في البسط، second: الذي أضلاعه في المقام، apex: الرأس المشترك.
// كل نسبة: n البسط، d المقام، line المستقيم الذي يحملهما (بلا line = الضلعان المتوازيان).
type Pair = { n: string; d: string; line?: string }
const ratioTasks = (fig: Figure, first: string, second: string, apex: string, pairs: Pair[], mark = 5): PickTask[] => {
  const tasks: PickTask[] = []
  let chain = ''
  for (const p of pairs) {
    const whyN = p.line ? `$${p.n}$ ضلع المثلث $${first}$ الواقع على المستقيم $${p.line}$` : `$${p.n}$ هو الضلع الذي لا يمر بـ $${apex}$ في المثلث $${first}$`
    const whyD = p.line ? `يقابله في المثلث $${second}$ الضلع $${p.d}$ على المستقيم نفسه` : `$(${p.n}) ∥ (${p.d})$ ، فالضلع $${p.d}$ يقابل $${p.n}$`
    chain = chain ? `${chain} = ${p.n}/${p.d}` : `${p.n}/${p.d}`
    tasks.push({
      q: p.line ? `البسط: ضلع المثلث $${first}$ على المستقيم $${p.line}$` : `البسط: ضلع المثلث $${first}$ الذي لا يمر بـ $${apex}$`,
      answer: p.n,
      mark,
      why: whyN,
      explain: {
        kind: 'figure',
        figure: fig,
        steps: [
          { text: `المثلثان $${first}$ و $${second}$ رأسهما المشترك $${apex}$`, hl: [apex] },
          { text: whyN, hl: [p.n] },
        ],
        result: `البسط: $${p.n}$`,
      },
    })
    tasks.push({
      q: p.line ? `المقام: ضلع المثلث $${second}$ على المستقيم نفسه` : `المقام: الضلع الموازي له في المثلث $${second}$`,
      answer: p.d,
      mark,
      why: whyD,
      result: `$${chain}$`,
      explain: {
        kind: 'figure',
        figure: fig,
        steps: [
          { text: whyN, hl: [p.n] },
          { text: whyD, hl: [p.n, p.d] },
        ],
        result: `$${p.n}/${p.d}$`,
      },
    })
  }
  return tasks
}

export const geo_2_1: LessonContent = {
  id: 'geo-2-1',
  title: 'مبرهنة النسب الثلاث',
  pages: '22 – 24',
  unitKey: 'geometry-2',
  rules: {
    page: '23',
    lines: [
      '$(d)$ و $(d′)$ مستقيمان متقاطعان في $A$ ، والنقطتان $B$ و $M$ من $(d)$ ، والنقطتان $C$ و $N$ من $(d′)$ مختلفة عن $A$',
      'إذا كان $(BC)$ و $(MN)$ متوازيين كان $AM/AB = AN/AC = MN/BC$',
      'للمبرهنة ثلاث حالات: $(MN)$ بين $A$ و $(BC)$ ، أو $(BC)$ بين $A$ و $(MN)$ ، أو $A$ بين المستقيمين المتوازيين.',
      'نرتب الحروف في جدول: $A M N$ فوق $A B C$ ، بحيث تقع النقاط التي تنتمي إلى مستقيم واحد في عمود واحد.',
      'نتيجة مهمة: إذا كان $AM/AB ≠ AN/AC$ كان المستقيمان $(BC)$ و $(MN)$ غير متوازيين.',
    ],
  },
  sections: [
    // ---------- ص 21 ----------
    {
      title: 'انطلاقة نشطة',
      page: '21',
      hint: 'جدول التناسب، حساب طول، تساوي نسبتين، الضرب التقاطعي',
      items: [
        {
          kind: 'mcq',
          page: 21,
          figure: F21a,
          q: 'تحليل شكل: في الشكل، $ABC$ مثلث، و $M$ نقطة من $[AB]$ و $N$ نقطة من $[AC]$ ، والمستقيمان $(MN)$ و $(BC)$ متوازيان. الجدول التناسبي هو:',
          options: ['$AM/AC = AN/AB = MN/BC$', '$AM/AB = AN/AC = MN/BC$', '$AM/MB = AN/NC = MN/BC$'],
          answer: 1,
          why: 'نقابل كل ضلع من المثلث $AMN$ بالضلع الذي على المستقيم نفسه من المثلث $ABC$ ، والضلع كاملاً لا جزءه.',
          explain: {
            kind: 'figure',
            figure: F21a,
            steps: [
              { text: '$AM$ و $AB$ على المستقيم نفسه: $AM/AB$', hl: ['AM', 'AB'] },
              { text: '$AN$ و $AC$ على المستقيم نفسه: $AN/AC$', hl: ['AN', 'AC'] },
              { text: 'والضلعان المتوازيان: $MN/BC$', hl: ['MN', 'BC'] },
            ],
            result: '$AM/AB = AN/AC = MN/BC$',
          },
        },
        {
          kind: 'mcq',
          page: 21,
          figure: F21b,
          q: 'استعمال التناسب: في الشكل $AM = 2 cm$ و $AN = 1.6 cm$ و $AB = 6 cm$ و $(MN) ∥ (BC)$. الطول $AC$ يساوي:',
          options: ['$5.6 cm$', '$4.6 cm$', '$4.8 cm$'],
          answer: 2,
          why: '$AM/AB = AN/AC$ ، ثم الضرب التقاطعي.',
          explain: {
            kind: 'figure',
            figure: F21b,
            steps: [
              { text: '$AM/AB = AN/AC$', hl: ['AM', 'AN'] },
              { text: '$2/6 = 1.6/AC$' },
              { text: '$AC = 6 × 1.6 ÷ 2$' },
            ],
            result: '$AC = 4.8 cm$',
          },
        },
        {
          kind: 'mcq',
          page: 21,
          figure: F21c,
          q: 'تساوي نسبتين: في الشكل $(RM) ∥ (TE)$ و $AR = 18$ و $RT = 7$ و $RM = 27$. إذن:',
          options: ['$18/25 = 27/TE$', '$18/7 = 27/TE$', '$18/25 = TE/27$'],
          answer: 0,
          why: 'المقام هو الضلع كاملاً: $AT = AR + RT = 25$ لا $RT$',
          explain: {
            kind: 'figure',
            figure: F21c,
            steps: [
              { text: '$AT = AR + RT = 18 + 7 = 25$', hl: ['AR', 'RT'] },
              { text: '$AR/AT = RM/TE$', hl: ['RM', 'TE'] },
            ],
            result: '$18/25 = 27/TE$',
          },
        },
        {
          kind: 'mcq',
          page: 21,
          q: 'استعمال مساواة الضرب التقاطعي: من المساواة $2/3 = 5/AB$ يمكننا أن نستنتج:',
          options: ['$2 × 5 = 3 × AB$ و $AB = 2 × 5/3$', '$2 × AB = 3 × 5$ و $AB = 3 × 5/2$', '$2 × AB = 3 × 5$ و $AB = 3 × 5 − 2$'],
          answer: 1,
          why: 'جداء الطرفين يساوي جداء الوسطين، ثم نقسم على $2$',
          explain: { kind: 'lines', lines: ['$2/3 = 5/AB$', '$2 × AB = 3 × 5$', '$AB = 15/2 = 7.5$'] },
        },
      ],
    },

    // ---------- ص 22 ----------
    {
      title: 'نشاط: استعمال المساحات في إثبات مبرهنة النسب الثلاث',
      page: '22',
      hint: 'مثلثات لها القاعدة نفسها والارتفاع نفسه، ثم نسب المساحات',
      items: [
        {
          kind: 'mcq',
          page: 22,
          figure: F22,
          q: 'في الشكل $(BB′) ∥ (CC′)$. لماذا تتساوى مساحتا المثلثين $BCC′$ و $B′CC′$؟',
          options: [
            'لأن لهما القاعدة $[CC′]$ نفسها والارتفاع $h$ نفسه',
            'لأن $BC = B′C′$',
            'لأن المثلثين متطابقان',
            'لأن $B$ و $B′$ على بعدين مختلفين من $(CC′)$',
          ],
          answer: 0,
          why: 'مساحة المثلث نصف جداء القاعدة بالارتفاع، والمستقيمان المتوازيان تفصل بينهما المسافة $h$ نفسها.',
          explain: {
            kind: 'figure',
            figure: F22,
            steps: [
              { text: 'القاعدة المشتركة $[CC′]$', hl: ['CD', 'DC2'] },
              { text: '$B$ و $B′$ على مستقيم يوازي $(CC′)$ ، فبعدهما عنه $h$ نفسه', hl: ['BB2'] },
            ],
            result: '$S(BCC′) = S(B′CC′)$',
          },
        },
        {
          kind: 'complete',
          page: 22,
          q: 'أكمل الخطوة (b):',
          lines: [
            ['$S(ACC′) − S(BCC′) = S(ACC′) − $', { blank: 0 }],
            ['إذن $S(ABC′) = $', { blank: 1 }],
          ],
          tiles: ['$S(B′CC′)$', '$S(AB′C)$', '$S(ABC)$', '$S(AB′C′)$'],
          blanks: [
            {
              answer: '$S(B′CC′)$',
              mark: 5,
              why: 'من الخطوة (a): $S(BCC′) = S(B′CC′)$',
              explain: { kind: 'lines', lines: ['$S(BCC′) = S(B′CC′)$', 'نطرح كلاً منهما من $S(ACC′)$'] },
            },
            {
              answer: '$S(AB′C)$',
              mark: 5,
              why: 'المثلث $ACC′$ ناقص $BCC′$ يبقى $ABC′$ ، وناقص $B′CC′$ يبقى $AB′C$',
              explain: { kind: 'lines', lines: ['$S(ACC′) − S(BCC′) = S(ABC′)$', '$S(ACC′) − S(B′CC′) = S(AB′C)$', '$S(ABC′) = S(AB′C)$'] },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 22,
          q: 'للمثلثين $ABC′$ و $ACC′$ الارتفاع $C′M$ نفسه (والقاعدتان $[AB]$ و $[AC]$ على مستقيم واحد). إذن $S(ABC′)/S(ACC′)$ يساوي:',
          options: ['$AB/AC$', '$AC/AB$', '$BC/AC$', '$AB/BC$'],
          answer: 0,
          why: 'إذا تساوى ارتفاعا مثلثين كانت نسبة مساحتيهما نسبة قاعدتيهما.',
          explain: {
            kind: 'lines',
            lines: ['$S(ABC′) = ½ × AB × C′M$', '$S(ACC′) = ½ × AC × C′M$', 'نختصر $½ × C′M$', '$S(ABC′)/S(ACC′) = AB/AC$'],
          },
        },
        {
          kind: 'mcq',
          page: 22,
          q: 'الخطوة (e): من ❶ $AB′/AC′ = AB/AC$ نجد $(AC′ − AB′)/AC′ = (AC − AB)/AC$ ، أي:',
          options: ['$B′C′/AC′ = BC/AC$', '$B′C′/AC′ = AB/AC′$', '$AC′/B′C′ = BC/AC$', '$B′C′/AC = BC/AC′$'],
          answer: 0,
          why: '$AC′ − AB′ = B′C′$ و $AC − AB = BC$',
          explain: {
            kind: 'figure',
            figure: F22,
            steps: [
              { text: '$AC′ − AB′ = B′C′$', hl: ['B2C2'] },
              { text: '$AC − AB = BC$', hl: ['BC'] },
            ],
            result: '❷ $B′C′/AC′ = BC/AC$',
          },
        },
        {
          kind: 'tf',
          page: 22,
          figure: F22,
          q: 'الخطوة (f): نرسم من $B′$ المستقيم الموازي لـ $(AB)$ فيقطع $(C′C)$ في $D$. عندئذ $CD = BB′$',
          answer: true,
          why: 'الرباعي $BB′DC$ متوازي أضلاع: $(BB′) ∥ (CD)$ و $(B′D) ∥ (BC)$',
          explain: {
            kind: 'figure',
            figure: F22,
            steps: [
              { text: '$(BB′) ∥ (CC′)$', hl: ['BB2', 'CD'] },
              { text: '$(B′D) ∥ (AB)$', hl: ['B2D', 'BC'] },
              { text: '$BB′DC$ متوازي أضلاع، فضلعاه المتقابلان متساويان', hl: ['BB2', 'CD'] },
            ],
            result: '$CD = BB′$',
          },
        },
        {
          kind: 'complete',
          page: 22,
          q: 'من ❶ و ❸ و $CD = BB′$ نستنتج النتيجة ❹:',
          lines: [
            ['$AB′/AC′ = AB/AC = $', { blank: 0 }],
            ['وتسمى هذه النتيجة مبرهنة النسب الثلاث أو ', { blank: 1 }],
          ],
          tiles: ['$BB′/CC′$', '$CC′/BB′$', '$BB′/BC$', 'مبرهنة تالس', 'مبرهنة فيثاغورث'],
          blanks: [
            {
              answer: '$BB′/CC′$',
              mark: 5,
              why: '❸ $AB′/AC′ = CD/CC′$ ، ونضع $BB′$ مكان $CD$',
              explain: { kind: 'lines', lines: ['❸ $AB′/AC′ = CD/CC′$', '$CD = BB′$', '❹ $AB′/AC′ = AB/AC = BB′/CC′$'] },
            },
            {
              answer: 'مبرهنة تالس',
              mark: 5,
              why: 'تسمى النتيجة ❹ مبرهنة النسب الثلاث أو مبرهنة تالس.',
              explain: { kind: 'lines', lines: ['النتيجة ❹: $AB′/AC′ = AB/AC = BB′/CC′$', 'مبرهنة النسب الثلاث = مبرهنة تالس'] },
            },
          ],
        },
      ],
    },

    // ---------- ص 23 ----------
    {
      title: 'تعلّم: نص مبرهنة النسب الثلاث وحالاتها الثلاث',
      page: '23',
      hint: 'اكتب النسب الثلاث بالكبس على الشكل، في الحالات الثلاث',
      items: [
        {
          kind: 'pick',
          page: 23,
          q: 'الحالة الأولى: $(MN) ∥ (BC)$. اكتب النسب الثلاث المتساوية للمثلثين $AMN$ و $ABC$ (اكبس على الضلع كاملاً).',
          figure: T1,
          tasks: ratioTasks(T1, 'AMN', 'ABC', 'A', [
            { n: 'AM', d: 'AB', line: '(AB)' },
            { n: 'AN', d: 'AC', line: '(AC)' },
            { n: 'MN', d: 'BC' },
          ]),
        },
        {
          kind: 'pick',
          page: 23,
          q: 'الحالة الثانية: $(BC)$ بين $A$ و $(MN)$ ، و $(MN) ∥ (BC)$. اكتب النسب الثلاث المتساوية للمثلثين $AMN$ و $ABC$',
          figure: T2,
          tasks: ratioTasks(T2, 'AMN', 'ABC', 'A', [
            { n: 'AM', d: 'AB', line: '(AM)' },
            { n: 'AN', d: 'AC', line: '(AN)' },
            { n: 'MN', d: 'BC' },
          ]),
        },
        {
          kind: 'pick',
          page: 23,
          q: 'الحالة الثالثة: $(BM)$ و $(CN)$ متقاطعان في $A$ ، و $(MN) ∥ (BC)$. اكتب النسب الثلاث المتساوية للمثلثين $AMN$ و $ABC$',
          figure: T3,
          tasks: ratioTasks(T3, 'AMN', 'ABC', 'A', [
            { n: 'AM', d: 'AB', line: '(BM)' },
            { n: 'AN', d: 'AC', line: '(CN)' },
            { n: 'MN', d: 'BC' },
          ]),
        },
        {
          kind: 'complete',
          page: 23,
          q: 'أكمل جدول التناسب: في الصف الأول أطوال أضلاع $AMN$ ، وفي الثاني أطوال أضلاع $ABC$',
          lines: [[{ blank: 0, den: 'AB' }, ' $=$ ', { blank: 1, den: 'AC' }, ' $=$ ', { blank: 2, den: 'BC' }]],
          tiles: ['$AM$', '$AN$', '$MN$', '$MB$', '$NC$'],
          blanks: [
            { answer: '$AM$', mark: 4, why: '$AM$ و $AB$ في عمود واحد لأن $A$ و $M$ و $B$ على مستقيم واحد.', explain: { kind: 'figure', figure: T1, steps: [{ text: '$A$ و $M$ و $B$ على $(d)$', hl: ['AM', 'AB'] }], result: '$AM/AB$' } },
            { answer: '$AN$', mark: 3, why: '$A$ و $N$ و $C$ على مستقيم واحد.', explain: { kind: 'figure', figure: T1, steps: [{ text: '$A$ و $N$ و $C$ على $(d′)$', hl: ['AN', 'AC'] }], result: '$AN/AC$' } },
            { answer: '$MN$', mark: 3, why: 'الضلعان المتوازيان: $(MN) ∥ (BC)$', explain: { kind: 'figure', figure: T1, steps: [{ text: '$(MN) ∥ (BC)$', hl: ['MN', 'BC'] }], result: '$MN/BC$' } },
          ],
        },
        {
          kind: 'tf',
          page: 23,
          figure: T1,
          q: 'في الشكل $(MN) ∥ (BC)$ ، إذن $AM/MB = MN/BC$',
          answer: false,
          why: 'المقام هو الضلع كاملاً $AB$ لا الجزء $MB$: $AM/AB = MN/BC$',
          explain: {
            kind: 'figure',
            figure: T1,
            steps: [
              { text: 'المثلث $ABC$ ضلعه $AB$ كاملاً، و $MB$ ليس ضلعاً في أي من المثلثين', hl: ['AB'] },
              { text: '$AM/AB = MN/BC$', hl: ['AM', 'AB', 'MN', 'BC'] },
            ],
            result: '$AM/MB ≠ MN/BC$',
          },
        },
        {
          kind: 'mcq',
          page: 23,
          q: 'نتيجة مهمة: $(BM)$ و $(CN)$ متقاطعان في $A$ ، وكان $AM/AB ≠ AN/AC$. عندئذ المستقيمان $(BC)$ و $(MN)$:',
          options: ['غير متوازيين', 'متوازيان', 'متعامدان', 'لا يمكن الحكم عليهما'],
          answer: 0,
          why: 'لو كانا متوازيين لتساوت النسبتان حسب مبرهنة النسب الثلاث.',
          explain: {
            kind: 'lines',
            lines: ['لو كان $(MN) ∥ (BC)$ لكان $AM/AB = AN/AC$', 'لكن $AM/AB ≠ AN/AC$', 'إذن $(BC)$ و $(MN)$ غير متوازيين'],
          },
        },
      ],
    },

    // ---------- ص 24 ----------
    {
      title: 'اكتساب معارف: كيف نستعمل مبرهنة النسب الثلاث؟',
      page: '24',
      hint: 'نبرّر الحالة، نكتب النسب الثلاث، ثم نعوّض ونحسب',
      items: [
        {
          kind: 'mcq',
          page: 24,
          figure: FEx,
          q: 'مثال: في الشكل $(AB) ∥ (CD)$. نبدأ بشرح لماذا يشكّل المثلثان $OAB$ و $OCD$ إحدى حالات النسب الثلاث:',
          options: [
            '$(AC)$ و $(BD)$ متقاطعان في $O$ ، و $(AB) ∥ (CD)$',
            '$(AB)$ و $(CD)$ متقاطعان في $O$',
            'لأن $OA = OB$',
            'لأن المثلثين قائمان',
          ],
          answer: 0,
          why: 'نحتاج مستقيمين متقاطعين في $O$ ، ومستقيمين متوازيين يقطعانهما.',
          explain: {
            kind: 'figure',
            figure: FEx,
            steps: [
              { text: '$(AC)$ و $(BD)$ متقاطعان في $O$', hl: ['AO', 'OC', 'BO', 'OD'] },
              { text: '$(AB) ∥ (CD)$', hl: ['AB', 'CD'] },
            ],
            result: 'مبرهنة النسب الثلاث مطبقة على $OAB$ و $OCD$',
          },
        },
        {
          kind: 'pick',
          page: 24,
          q: 'اكتب النسب الثلاث المتساوية للمثلثين $OAB$ و $OCD$',
          figure: FEx,
          tasks: ratioTasks(FEx, 'OAB', 'OCD', 'O', [
            { n: 'OA', d: 'OC', line: '(AC)' },
            { n: 'OB', d: 'OD', line: '(BD)' },
            { n: 'AB', d: 'CD' },
          ]),
        },
        {
          kind: 'exercise',
          page: 24,
          figure: FEx,
          q: 'في الشكل $(AB) ∥ (CD)$ و $OA = 3 cm$ و $OB = 3.6 cm$ و $OC = 2.4 cm$',
          parts: [
            {
              q: 'احسب الطول $OD$',
              steps: [
                {
                  q: 'نختار النسبتين اللتين فيهما $OD$ وأطوال معلومة:',
                  choices: ['$OA/OC = OB/OD$', '$OA/OD = OB/OC$', '$OA/OC = OD/OB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'من النسب الثلاث: $OA/OC = OB/OD = AB/CD$',
                  explain: { kind: 'figure', figure: FEx, steps: [{ text: '$OA/OC$', hl: ['AO', 'OC'] }, { text: '$OB/OD$', hl: ['BO', 'OD'] }], result: '$OA/OC = OB/OD$' },
                },
                {
                  q: 'نعوّض الأطوال المعلومة:',
                  choices: ['$3/2.4 = 3.6/OD$', '$2.4/3 = 3.6/OD$', '$3/2.4 = OD/3.6$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$OA = 3$ ، $OC = 2.4$ ، $OB = 3.6$', '$3/2.4 = 3.6/OD$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$OD = 2.88 cm$', '$OD = 4.5 cm$', '$OD = 3.2 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'الضرب التقاطعي: $3 × OD = 3.6 × 2.4$',
                  explain: { kind: 'lines', lines: ['$3 × OD = 3.6 × 2.4$', '$OD = 1.2 × 2.4$', '$OD = 2.88 cm$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 24,
          q: 'تحقّق من فهمك: $(AB)$ و $(CD)$ متقاطعان في $I$ ، و $(AD) ∥ (CB)$. اكتب ثلاث نسب متساوية للمثلثين $IBC$ و $IAD$',
          figure: FCheck,
          tasks: ratioTasks(FCheck, 'IBC', 'IAD', 'I', [
            { n: 'IB', d: 'IA', line: '(AB)' },
            { n: 'IC', d: 'ID', line: '(CD)' },
            { n: 'BC', d: 'AD' },
          ]),
        },
        {
          kind: 'pick',
          page: 24,
          exam: { year: 2026, q: 'التمرين الرابع' },
          q: 'في الشكل $ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، و $H$ نقطة تقاطع قطريه، وفيه $AH = 4$ و $BD = 9$ و $CH = 8$\nاكتب النسب الثلاث المتساوية للمثلثين المتشابهين $CHD$ و $BHA$',
          figure: F26,
          tasks: ratioTasks(F26, 'CHD', 'BHA', 'H', [
            { n: 'HC', d: 'HA', line: '(AC)' },
            { n: 'HD', d: 'HB', line: '(BD)' },
            { n: 'DC', d: 'AB' },
          ]),
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2026, q: 'التمرين الرابع' },
          figure: F26,
          q: 'في الشكل $ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، و $H$ نقطة تقاطع قطريه، وفيه $AH = 4$ و $BD = 9$ و $CH = 8$\n(من الطلب الأول: $HC/HA = HD/HB = DC/AB$)',
          parts: [
            {
              q: 'احسب $DH$',
              steps: [
                {
                  q: 'اختيار النسب:',
                  choices: ['$HD/HB = HC/HA$', '$HD/HA = HC/HB$', '$HD/HC = HA/HB$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'نأخذ النسبة التي فيها $HD$ والنسبة التي طولاها معلومان.',
                  explain: { kind: 'figure', figure: F26, steps: [{ text: '$HD/HB$', hl: ['HD', 'BH'] }, { text: '$HC/HA$ : الطولان معلومان', hl: ['HC', 'AH'] }], result: '$HD/HB = HC/HA$' },
                },
                {
                  q: 'التعويض:',
                  choices: ['$HD/HB = 8/4 = 2$', '$HD/HB = 4/8 = 1/2$', '$HD/HB = 8/9$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$HC = 8$ و $HA = 4$', '$HD/HB = 8/4 = 2$'] },
                },
                {
                  q: 'تثبيت المقام: $H$ تقع على $[BD]$ و $BD = 9$ ، إذن:',
                  choices: ['$HB = 9 − HD$', '$HB = 9 + HD$', '$HB = 9$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$HB + HD = BD$',
                  explain: { kind: 'figure', figure: F26, steps: [{ text: '$HB + HD = BD = 9$', hl: ['BH', 'HD'] }], result: '$HB = 9 − HD$' },
                },
                {
                  q: 'نعوّض في $HD/HB = 2$ :',
                  choices: ['$HD = 2(9 − HD)$', '$HD = 2 × 9$', '$HD = 9 − 2HD$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$HD/(9 − HD) = 2$', '$HD = 2(9 − HD)$', '$HD = 18 − 2HD$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['$DH = 6$', '$DH = 4.5$', '$DH = 18$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$HD = 18 − 2HD$', '$3HD = 18$', '$HD = 6$'] },
                },
              ],
            },
            {
              q: 'استنتج $BH$',
              steps: [
                {
                  q: '$BH = BD − DH$ :',
                  choices: ['$BH = 3$', '$BH = 4.5$', '$BH = 15$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'وللتحقق: $DH/BH = 6/3 = 2$',
                  explain: { kind: 'lines', lines: ['$BH = 9 − 6$', '$BH = 3$', 'تحقق: $6/3 = 2 = 8/4$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2021, q: 'التمرين الثالث' },
          figure: F21x,
          q: 'في الشكل $ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، و $O$ نقطة تقاطع قطريه المتعامدين، وفيه $OA = 3$ و $OB = 4$ و $OD = 8$',
          parts: [
            {
              q: 'احسب الطول $AB$ ، ثم اكتب النسب الثلاث المتساوية للمثلثين المتشابهين $AOB$ و $COD$',
              steps: [
                {
                  q: 'المثلث $AOB$ قائم في $O$ ، فحسب فيثاغورث:',
                  choices: ['$AB = 5$', '$AB = 7$', '$AB = √7$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'القطران متعامدان، فالمثلث $AOB$ قائم في $O$',
                  explain: { kind: 'lines', lines: ['$AB² = OA² + OB²$', '$AB² = 9 + 16 = 25$', '$AB = 5$'] },
                },
                {
                  q: 'النسب الثلاث المتساوية:',
                  choices: ['$OA/OC = OB/OD = AB/CD$', '$OA/OD = OB/OC = AB/CD$', '$OA/OB = OC/OD = AB/CD$'],
                  answer: 0,
                  mark: 15,
                  tag: 'method',
                  why: '$(AC)$ و $(BD)$ متقاطعان في $O$ و $(AB) ∥ (DC)$',
                  explain: {
                    kind: 'figure',
                    figure: F21x,
                    steps: [
                      { text: '$OA/OC$ على $(AC)$', hl: ['AO', 'OC'] },
                      { text: '$OB/OD$ على $(BD)$', hl: ['BO', 'OD'] },
                      { text: '$AB/CD$ : القاعدتان المتوازيتان', hl: ['AB', 'DC'] },
                    ],
                    result: '$OA/OC = OB/OD = AB/CD$',
                  },
                },
              ],
            },
            {
              q: 'احسب الطولين $OC$ و $CD$',
              steps: [
                {
                  q: 'نعوّض في $OA/OC = OB/OD$ :',
                  choices: ['$3/OC = 4/8$', '$3/OC = 8/4$', '$OC/3 = 4/8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$OA = 3$ ، $OB = 4$ ، $OD = 8$', '$3/OC = 4/8$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$OC = 6$', '$OC = 1.5$', '$OC = 10.67$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$4 × OC = 3 × 8$', '$OC = 24/4$', '$OC = 6$'] },
                },
                {
                  q: 'نعوّض في $OB/OD = AB/CD$ :',
                  choices: ['$4/8 = 5/CD$', '$4/8 = CD/5$', '$8/4 = 5/CD$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$OB = 4$ ، $OD = 8$ ، $AB = 5$', '$4/8 = 5/CD$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$CD = 10$', '$CD = 2.5$', '$CD = 9$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$4 × CD = 5 × 8$', '$CD = 40/4$', '$CD = 10$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2025, q: 'التمرين الثالث' },
          figure: F25,
          q: 'في الشكل المثلث $ORF$ قائم في $F$ وفيه $FO = 2$ ، والمثلث $OMN$ قائم في $N$ ، $ON = 8$ ، $MN = x$ ، $OM = x + 4$\n(من الطلب الأول: $x = 6$)',
          parts: [
            {
              q: 'علّل لماذا $MN ∥ FR$ ، ثم اكتب النسب الثلاث للمثلثين $ORF$ و $MON$ ، واحسب الطول $OR$',
              steps: [
                {
                  q: 'التعليل:',
                  choices: ['$(MN)$ و $(FR)$ عموديان على المستقيم نفسه $(FN)$', '$MN = FR$', '$(MN)$ و $(FR)$ يمران بالنقطة $O$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                  explain: {
                    kind: 'figure',
                    figure: F25,
                    steps: [
                      { text: '$(FR) ⊥ (FN)$ لأن $ORF$ قائم في $F$', hl: ['∠RFO', 'FR'] },
                      { text: '$(MN) ⊥ (FN)$ لأن $OMN$ قائم في $N$', hl: ['∠ONM', 'MN'] },
                    ],
                    result: '$(MN) ∥ (FR)$',
                  },
                },
                {
                  q: 'النسب الثلاث:',
                  choices: ['$OR/OM = OF/ON = RF/MN$', '$OR/ON = OF/OM = RF/MN$', '$OR/OM = OF/ON = MN/RF$'],
                  answer: 0,
                  mark: 15,
                  tag: 'method',
                  why: '$(RM)$ و $(FN)$ متقاطعان في $O$ و $(RF) ∥ (MN)$',
                  explain: {
                    kind: 'figure',
                    figure: F25,
                    steps: [
                      { text: '$R$ و $O$ و $M$ على استقامة: $OR/OM$', hl: ['RO', 'OM'] },
                      { text: '$F$ و $O$ و $N$ على استقامة: $OF/ON$', hl: ['FO', 'ON'] },
                      { text: 'المتوازيان: $RF/MN$', hl: ['FR', 'MN'] },
                    ],
                    result: '$OR/OM = OF/ON = RF/MN$',
                  },
                },
                {
                  q: 'نعوّض في $OR/OM = OF/ON$ ($OM = x + 4 = 10$):',
                  choices: ['$OR/10 = 2/8$', '$OR/6 = 2/8$', '$OR/10 = 8/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$OM = 6 + 4 = 10$', '$OR/10 = 2/8$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$OR = 5/2$', '$OR = 40$', '$OR = 3/2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$8 × OR = 2 × 10$', '$OR = 20/8$', '$OR = 5/2 = 2.5$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2022, q: 'المسألة الثانية' },
          figure: F22x,
          q: 'في الشكل دائرتان متماستان داخلاً في $A$: الكبيرة مركزها $O$ وقطرها $[AB]$ ، والصغيرة مركزها $O′$ وقطرها $AM = 4$ ، و $[AC]$ يقطع الصغيرة في $E$\n(من الطلب الأول: $∠ACB = 90°$ و $AB = 12$ و $BC = 6$)',
          parts: [
            {
              q: 'بيّن أن مبرهنة النسب الثلاث تشمل المثلثين $ABC$ و $AME$ ، ثم اكتب النسب الثلاث المتساوية، واحسب الطول $ME$',
              steps: [
                {
                  q: '$∠AEM = 90°$ لأنها محيطية تقابل نصف دائرة، و $∠ACB = 90°$ ، إذن:',
                  choices: ['$(ME) ∥ (BC)$ لأنهما عموديان على $(AC)$', '$(ME) ⊥ (BC)$', '$ME = BC$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'المستقيمان العموديان على مستقيم واحد متوازيان.',
                  explain: {
                    kind: 'figure',
                    figure: F22x,
                    steps: [
                      { text: '$(ME) ⊥ (AC)$', hl: ['∠AEM', 'ME'] },
                      { text: '$(BC) ⊥ (AC)$', hl: ['∠ACB', 'BC'] },
                    ],
                    result: '$(ME) ∥ (BC)$',
                  },
                },
                {
                  q: 'النسب الثلاث المتساوية:',
                  choices: ['$AM/AB = AE/AC = ME/BC$', '$AM/AC = AE/AB = ME/BC$', '$AM/MB = AE/EC = ME/BC$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  explain: {
                    kind: 'figure',
                    figure: F22x,
                    steps: [
                      { text: '$AM/AB$ على $(AB)$', hl: ['AM', 'MB'] },
                      { text: '$AE/AC$ على $(AC)$', hl: ['AE', 'EC'] },
                      { text: '$ME/BC$ : المتوازيان', hl: ['ME', 'BC'] },
                    ],
                    result: '$AM/AB = AE/AC = ME/BC$',
                  },
                },
                {
                  q: 'نعوّض في $AM/AB = ME/BC$ :',
                  choices: ['$4/12 = ME/6$', '$4/8 = ME/6$', '$4/12 = 6/ME$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AM = 4$ ، $AB = 12$ ، $BC = 6$', '$4/12 = ME/6$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$ME = 2$', '$ME = 3$', '$ME = 18$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$ME = 6 × 4 ÷ 12$', '$ME = 2$'] },
                },
              ],
            },
          ],
        },
      ],
    },

    // ---------- ص 24 تدرّب + الدورات ----------
    {
      title: 'تدرّب',
      page: '24',
      hint: 'أكمل النسب، ثم احسب الأطوال كما في الدورات',
      items: [
        {
          kind: 'complete',
          page: 24,
          figure: FTr1,
          q: '$ABC$ مثلث، $E$ نقطة من $[AB]$ و $F$ نقطة من $[AC]$. إذا علمت أن $(EF) ∥ (BC)$ ، انسخ وأكمل:',
          lines: [['$AE/$', { blank: 0 }, ' $=$ ', { blank: 1, den: 'AC' }, ' $=$ ', { blank: 2, den: 'BC' }]],
          tiles: ['$AB$', '$AF$', '$EF$', '$EB$', '$FC$'],
          blanks: [
            { answer: '$AB$', mark: 4, why: 'المقام هو الضلع كاملاً $AB$ لا $EB$', explain: { kind: 'figure', figure: FTr1, steps: [{ text: '$A$ و $E$ و $B$ على مستقيم واحد', hl: ['AE', 'AB'] }], result: '$AE/AB$' } },
            { answer: '$AF$', mark: 3, explain: { kind: 'figure', figure: FTr1, steps: [{ text: '$A$ و $F$ و $C$ على مستقيم واحد', hl: ['AF', 'AC'] }], result: '$AF/AC$' } },
            { answer: '$EF$', mark: 3, why: '$(EF) ∥ (BC)$', explain: { kind: 'figure', figure: FTr1, steps: [{ text: 'الضلعان المتوازيان', hl: ['EF', 'BC'] }], result: '$EF/BC$' } },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          figure: FTr2,
          q: 'في الشكل المستقيمان $(FI)$ و $(GJ)$ متوازيان، و $EF = 2$ و $EG = 5$ و $EI = 3.6$ و $GJ = 6$',
          parts: [
            {
              q: 'ما المثلثان اللذان أطوال أضلاعهما في حالة تناسب؟',
              steps: [
                {
                  q: 'المثلثان:',
                  choices: ['$EFI$ و $EGJ$', '$EFI$ و $FGJ$', '$FIJ$ و $EGJ$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$(FG)$ و $(IJ)$ متقاطعان في $E$ ، و $(FI) ∥ (GJ)$',
                  explain: {
                    kind: 'figure',
                    figure: FTr2,
                    steps: [
                      { text: 'الرأس المشترك $E$', hl: ['E'] },
                      { text: '$(FI) ∥ (GJ)$', hl: ['FI', 'GJ'] },
                    ],
                    result: '$EF/EG = EI/EJ = FI/GJ$',
                  },
                },
              ],
            },
            {
              q: 'احسب كلاً من الطولين $EJ$ و $FI$',
              steps: [
                {
                  q: 'نعوّض في $EF/EG = EI/EJ$ :',
                  choices: ['$2/5 = 3.6/EJ$', '$2/3 = 3.6/EJ$', '$5/2 = 3.6/EJ$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$EG = 5$ هو الضلع كاملاً',
                  explain: { kind: 'lines', lines: ['$EF = 2$ ، $EG = 5$ ، $EI = 3.6$', '$2/5 = 3.6/EJ$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$EJ = 9$', '$EJ = 1.44$', '$EJ = 5.4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2 × EJ = 5 × 3.6$', '$EJ = 18/2$', '$EJ = 9$'] },
                },
                {
                  q: 'نعوّض في $EF/EG = FI/GJ$ :',
                  choices: ['$2/5 = FI/6$', '$2/5 = 6/FI$', '$2/3 = FI/6$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$EF = 2$ ، $EG = 5$ ، $GJ = 6$', '$2/5 = FI/6$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$FI = 2.4$', '$FI = 15$', '$FI = 4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$5 × FI = 2 × 6$', '$FI = 12/5$', '$FI = 2.4$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2020, q: 'التمرين الأول' },
          figure: F20,
          q: 'في الشكل المثلث $ACE$ فيه: $AB = 3.1$ ، $CB = 6.2$ و $AD = 2$ و $DE = 4$ و $BD = 3$\n(من الطلب الأول: $(BD) ∥ (CE)$)',
          parts: [
            {
              q: 'اكتب النسب الثلاث المتساوية في المثلثين $BAD$ و $CAE$ ، احسب الطول $CE$',
              steps: [
                {
                  q: 'النسب الثلاث:',
                  choices: ['$AB/AC = AD/AE = BD/CE$', '$AB/BC = AD/DE = BD/CE$', '$AB/AE = AD/AC = BD/CE$'],
                  answer: 0,
                  mark: 15,
                  tag: 'method',
                  why: 'المقام هو الضلع كاملاً: $AC = 9.3$ و $AE = 6$',
                  explain: {
                    kind: 'figure',
                    figure: F20,
                    steps: [
                      { text: '$AB/AC$', hl: ['AB', 'BC'] },
                      { text: '$AD/AE$', hl: ['AD', 'DE'] },
                      { text: '$BD/CE$', hl: ['BD', 'CE'] },
                    ],
                    result: '$AB/AC = AD/AE = BD/CE$',
                  },
                },
                {
                  q: 'نعوّض في $AD/AE = BD/CE$ ($AE = 2 + 4 = 6$):',
                  choices: ['$2/6 = 3/CE$', '$2/4 = 3/CE$', '$2/6 = CE/3$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AE = AD + DE = 6$', '$2/6 = 3/CE$'] },
                },
                {
                  q: 'إذن:',
                  choices: ['$CE = 9$', '$CE = 6$', '$CE = 1$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$1/3 = 3/CE$', '$CE = 3 × 3$', '$CE = 9$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2019, q: 'التمرين الرابع (دمشق)' },
          figure: F19d,
          q: 'في الشكل $(AB) ∥ (ED)$ ، $BF = x − 3$ ، $DB = 2x − 3$ ، $AE = 6$ ، $AF = 2$',
          parts: [
            {
              q: 'احسب قيمة $x$ ثم أوجد طول $BD$',
              steps: [
                {
                  q: 'من مبرهنة النسب الثلاث في المثلثين $FBA$ و $FDE$:',
                  choices: ['$FB/FD = FA/FE$', '$FB/BD = FA/FE$', '$FB/FD = FA/AE$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: {
                    kind: 'figure',
                    figure: F19d,
                    steps: [
                      { text: '$FB/FD$', hl: ['FB', 'BD'] },
                      { text: '$FA/FE$', hl: ['FA', 'AE'] },
                    ],
                    result: '$FB/FD = FA/FE = BA/DE$',
                  },
                },
                {
                  q: '$FD = (x − 3) + (2x − 3)$ و $FE = 2 + 6$ ، فنعوّض:',
                  choices: ['$(x − 3)/(3x − 6) = 2/8$', '$(x − 3)/(3x − 6) = 6/8$', '$(x − 3)/(3x − 6) = 2/6$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$FD = 3x − 6$', '$FE = 8$', '$(x − 3)/(3x − 6) = 2/8$'] },
                },
                {
                  q: 'الضرب التقاطعي $8(x − 3) = 2(3x − 6)$ يعطي:',
                  choices: ['$x = 6$', '$x = 3$', '$x = 18/7$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$8x − 24 = 6x − 12$', '$2x = 12$', '$x = 6$'] },
                },
                {
                  q: 'إذن $BD = 2x − 3$ :',
                  choices: ['$BD = 9$', '$BD = 3$', '$BD = 12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$BD = 2 × 6 − 3$', '$BD = 9$', 'تحقق: $3/12 = 2/8$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2019, q: 'التمرين الخامس (السويداء)' },
          figure: F19s,
          q: 'في الشكل $BM = 6$ ، $(CF) ∥ (AB)$ ، و $CM = 2$ و $AM = 4$ و $AB = 5$',
          parts: [
            {
              q: 'اكتب النسب الثلاث في المثلثين $AMB$ و $CMF$',
              steps: [
                {
                  q: 'النسب الثلاث:',
                  choices: ['$MC/MA = MF/MB = CF/BA$', '$MC/MB = MF/MA = CF/BA$', '$MC/MA = MF/MB = BA/CF$'],
                  answer: 0,
                  mark: 15,
                  tag: 'method',
                  why: '$(AC)$ و $(BF)$ متقاطعان في $M$ و $(CF) ∥ (AB)$',
                  explain: {
                    kind: 'figure',
                    figure: F19s,
                    steps: [
                      { text: '$MC/MA$ على $(AC)$', hl: ['MC', 'AM'] },
                      { text: '$MF/MB$ على $(BF)$', hl: ['MF', 'BM'] },
                      { text: '$CF/BA$ : المتوازيان', hl: ['CF', 'AB'] },
                    ],
                    result: '$MC/MA = MF/MB = CF/BA$',
                  },
                },
              ],
            },
            {
              q: 'احسب طول كلٍّ من $FC$ و $MF$',
              steps: [
                {
                  q: 'نعوّض: $2/4 = MF/6 = CF/5$ ، إذن:',
                  choices: ['$MF = 3$', '$MF = 12$', '$MF = 4/3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2/4 = MF/6$', '$MF = 6 × 2 ÷ 4$', '$MF = 3$'] },
                },
                {
                  q: 'و:',
                  choices: ['$FC = 5/2$', '$FC = 10$', '$FC = 8/5$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2/4 = CF/5$', '$CF = 5 × 2 ÷ 4$', '$CF = 5/2 = 2.5$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2019, q: 'التمرين الثالث (حلب)' },
          figure: F19h,
          q: 'في الشكل $(AB) ∥ (NM)$ و $(BM)$ و $(AN)$ متقاطعان في $C$ ، حيث $AB = 3$ ، $MB = 2.1$ ، $BC = 7$',
          parts: [
            {
              q: 'احسب $MN$ واستنتج نوع المثلث $MNB$',
              steps: [
                {
                  q: 'من مبرهنة النسب الثلاث:',
                  choices: ['$CN/CA = CM/CB = NM/AB$', '$CN/NA = CM/MB = NM/AB$', '$CN/CA = CM/CB = AB/NM$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  explain: {
                    kind: 'figure',
                    figure: F19h,
                    steps: [
                      { text: '$CN/CA$', hl: ['CN', 'NA'] },
                      { text: '$CM/CB$', hl: ['CM', 'MB'] },
                      { text: '$NM/AB$', hl: ['NM', 'AB'] },
                    ],
                    result: '$CN/CA = CM/CB = NM/AB$',
                  },
                },
                {
                  q: '$CM = CB − MB$ :',
                  choices: ['$CM = 4.9$', '$CM = 9.1$', '$CM = 2.1$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$CM = 7 − 2.1$', '$CM = 4.9$'] },
                },
                {
                  q: 'نعوّض في $CM/CB = NM/AB$ :',
                  choices: ['$NM = 2.1$', '$NM = 4.29$', '$NM = 0.9$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$4.9/7 = NM/3$', '$NM = 3 × 4.9 ÷ 7$', '$NM = 2.1$'] },
                },
                {
                  q: 'نوع المثلث $MNB$:',
                  choices: ['متساوي الساقين', 'متساوي الأضلاع', 'قائم في $M$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$NM = MB = 2.1$',
                  explain: { kind: 'figure', figure: F19h, steps: [{ text: '$NM = 2.1$ و $MB = 2.1$', hl: ['NM', 'MB'] }], result: '$MNB$ متساوي الساقين رأسه $M$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          exam: { year: 2018, q: 'التمرين الرابع' },
          figure: F18,
          q: '$ABC$ مثلث فيه النقطة $N$ من $[AB]$ والنقطة $M$ من $[AC]$. إذا علمت أن $MN ∥ BC$ و $AM = y$ ، $MC = 2$ ، $AB = 4$ ، $AN = x + 1$ ، $BC = 5$ ، $NM = 2x$',
          parts: [
            {
              q: 'اكتب النسب الثلاث.',
              steps: [
                {
                  q: 'النسب الثلاث:',
                  choices: ['$AN/AB = AM/AC = NM/BC$', '$AN/NB = AM/MC = NM/BC$', '$AN/AC = AM/AB = NM/BC$'],
                  answer: 0,
                  mark: 15,
                  tag: 'method',
                  explain: {
                    kind: 'figure',
                    figure: F18,
                    steps: [
                      { text: '$AN/AB$', hl: ['AN', 'NB'] },
                      { text: '$AM/AC$', hl: ['AM', 'MC'] },
                      { text: '$NM/BC$', hl: ['NM', 'BC'] },
                    ],
                    result: '$AN/AB = AM/AC = NM/BC$',
                  },
                },
              ],
            },
            {
              q: 'احسب قيمة كلٍّ من $x$ و $y$',
              steps: [
                {
                  q: 'من $AN/AB = NM/BC$ :',
                  choices: ['$(x + 1)/4 = 2x/5$', '$(x + 1)/4 = 5/2x$', '$(x + 1)/5 = 2x/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AN = x + 1$ ، $AB = 4$', '$NM = 2x$ ، $BC = 5$', '$(x + 1)/4 = 2x/5$'] },
                },
                {
                  q: '$5(x + 1) = 8x$ ، إذن:',
                  choices: ['$x = 5/3$', '$x = 5/13$', '$x = 3/5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$5x + 5 = 8x$', '$3x = 5$', '$x = 5/3$'] },
                },
                {
                  q: 'عندئذ $NM/BC = 2x/5 = 2/3$ ، ومن $AM/AC = 2/3$ حيث $AC = y + 2$ :',
                  choices: ['$y = 4$', '$y = 2$', '$y = 4/3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2x/5 = (2 × 5/3)/5 = 2/3$', '$y/(y + 2) = 2/3$', '$3y = 2y + 4$', '$y = 4$'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
