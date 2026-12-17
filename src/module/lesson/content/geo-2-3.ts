import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثانية، الدرس 3: التشابه (ص 29 – 33).

/** نشاط ص 29 ①: ABC مع (M₂N₂) ∥ (BC) ، و AM₁ = 2 ، AN₁ = 3.5 */
const f29: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 's' },
    { id: 'B', x: 4, y: 0, at: 'se' },
    { id: 'C', x: 5.38, y: 2.67, at: 'ne' },
    { id: 'M1', label: 'M₁', x: 2, y: 0, at: 's' },
    { id: 'N1', label: 'N₁', x: 3.14, y: 1.56, at: 'nw' },
    { id: 'M2', label: 'M₂', x: -1, y: 0, at: 'nw' },
    { id: 'N2', label: 'N₂', x: -1.35, y: -0.67, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '4 cm' },
    { from: 'A', to: 'C', label: '6 cm' },
    { from: 'B', to: 'C' },
    { from: 'M1', to: 'N1', color: 'blue' },
    { from: 'A', to: 'M2', color: 'blue' },
    { from: 'A', to: 'N2', color: 'blue' },
    { from: 'M2', to: 'N2', color: 'blue' },
  ],
}

/** نشاط ص 29 ②: HMN و ABC */
const fHMN: Figure = {
  points: [
    { id: 'H', x: 0, y: 0, at: 'sw' },
    { id: 'M', x: 2, y: 0, at: 'se' },
    { id: 'N', x: 2.69, y: 1.33, at: 'n' },
    { id: 'A', x: 4.5, y: 0, at: 'sw' },
    { id: 'B', x: 8.5, y: 0, at: 'se' },
    { id: 'C', x: 9.88, y: 2.67, at: 'ne' },
  ],
  segments: [
    { from: 'H', to: 'M', label: '2 cm' },
    { from: 'M', to: 'N', label: '1.5 cm' },
    { from: 'N', to: 'H', label: '3 cm' },
    { from: 'A', to: 'B', label: '4 cm' },
    { from: 'B', to: 'C', label: '3 cm' },
    { from: 'A', to: 'C', label: '6 cm' },
  ],
}

/** نشاط ص 30 ④: A₄M₄N₄ و A₃M₃N₃ و ABC */
const f30: Figure = {
  points: [
    { id: 'N4', label: 'N₄', x: -10, y: 3, at: 'nw' },
    { id: 'A4', label: 'A₄', x: -7.2, y: 3, at: 'ne' },
    { id: 'M4', label: 'M₄', x: -9.92, y: -0.2, at: 'sw' },
    { id: 'A3', label: 'A₃', x: -5.78, y: 2.49, at: 'nw' },
    { id: 'M3', label: 'M₃', x: -4.5, y: 0, at: 'sw' },
    { id: 'N3', label: 'N₃', x: -2.4, y: 0, at: 'se' },
    { id: 'A', x: -1, y: 0, at: 'sw' },
    { id: 'B', x: 3, y: 0, at: 'se' },
    { id: 'C', x: 4.38, y: 2.67, at: 'ne' },
  ],
  segments: [
    { from: 'N4', to: 'A4', label: '2.8 cm' },
    { from: 'N4', to: 'M4', label: '3.2 cm' },
    { from: 'A4', to: 'M4', label: '4.2 cm' },
    { from: 'A3', to: 'M3', label: '2.8 cm' },
    { from: 'M3', to: 'N3', label: '2.1 cm' },
    { from: 'A3', to: 'N3', label: '4.2 cm' },
    { from: 'A', to: 'B', label: '4 cm' },
    { from: 'B', to: 'C', label: '3 cm' },
    { from: 'A', to: 'C', label: '6 cm' },
  ],
}

/** نشاط ص 30: EFG تصغير للمثلث ABC */
const fEFG: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'ne' },
    { id: 'F', x: -2.95, y: -0.52, at: 'w' },
    { id: 'G', x: -3.62, y: -2.67, at: 'sw' },
    { id: 'A', x: 1.5, y: -2.67, at: 'sw' },
    { id: 'B', x: 5.5, y: -2.67, at: 'se' },
    { id: 'C', x: 6.88, y: 0, at: 'ne' },
  ],
  segments: [
    { from: 'E', to: 'F', label: '3 cm' },
    { from: 'E', to: 'G', label: '4.5 cm' },
    { from: 'F', to: 'G' },
    { from: 'A', to: 'B', label: '4 cm' },
    { from: 'B', to: 'C', label: '3 cm' },
    { from: 'A', to: 'C', label: '6 cm' },
  ],
}

/** مثال ص 31: ABC تكبير للمثلث EFG بنسبة 1.5 */
const f31: Figure = {
  points: [
    { id: 'E', x: 0, y: 0, at: 'w' },
    { id: 'F', x: 2, y: 0, at: 'se' },
    { id: 'G', x: 2.25, y: 1.3, at: 'n' },
    { id: 'A', x: 3.5, y: 0, at: 'sw' },
    { id: 'B', x: 6.5, y: 0, at: 'se' },
    { id: 'C', x: 6.88, y: 1.95, at: 'ne' },
  ],
  segments: [
    { from: 'E', to: 'F', label: '2 cm' },
    { from: 'E', to: 'G', label: '2.6 cm' },
    { from: 'F', to: 'G' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'C' },
  ],
  angles: [
    { at: 'G', from: 'E', to: 'F', label: '53°' },
    { at: 'A', from: 'B', to: 'C', label: '30°' },
    { at: 'E', from: 'F', to: 'G' },
    { at: 'C', from: 'A', to: 'B' },
  ],
}

/** تدرّب ص 32 ②: ABC ارتفاعه AH ، و (EF) ∥ (AC) */
const fBEF: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 4, y: 0, at: 'se' },
    { id: 'A', x: 1.4, y: 1.5, at: 'n' },
    { id: 'H', x: 1.4, y: 0, at: 's' },
    { id: 'F', x: 2.8, y: 0, at: 's' },
    { id: 'E', x: 0.98, y: 1.05, at: 'nw' },
  ],
  segments: [
    { from: 'B', to: 'C' },
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'H' },
    { from: 'E', to: 'F' },
  ],
  angles: [{ at: 'H', from: 'A', to: 'C', right: true }],
}

/** تدرّب ص 33 ③: (AB) و (CD) متقاطعان في O ، و (AC) ∥ (BD) */
const f33: Figure = {
  points: [
    { id: 'A', x: -0.94, y: 2.85, at: 'nw' },
    { id: 'C', x: 2.81, y: 2.85, at: 'ne' },
    { id: 'O', x: 0, y: 0, at: 'e' },
    { id: 'B', x: 1.51, y: -4.56, at: 'se' },
    { id: 'D', x: -4.49, y: -4.56, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'O', label: '3' },
    { from: 'O', to: 'C', label: '4' },
    { from: 'O', to: 'B', label: '4.8' },
    { from: 'D', to: 'B', label: '6' },
    { from: 'D', to: 'O' },
    { from: 'A', to: 'C' },
  ],
}

/** دورة 2021: شبه منحرف ABCD قطراه متعامدان في O */
const f21: Figure = {
  points: [
    { id: 'A', x: -1.8, y: -2.4, at: 'sw' },
    { id: 'B', x: 3.2, y: -2.4, at: 'se' },
    { id: 'C', x: 3.6, y: 4.8, at: 'ne' },
    { id: 'D', x: -6.4, y: 4.8, at: 'nw' },
    { id: 'O', x: 0, y: 0, at: 'n' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'D', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'O', to: 'A', label: '3' },
    { from: 'O', to: 'B', label: '4' },
    { from: 'O', to: 'D', label: '8' },
    { from: 'O', to: 'C' },
  ],
  angles: [{ at: 'O', from: 'A', to: 'B', right: true }],
}

/** دورة 2024: مخروطان متقابلان بالرأس S */
const f24: Figure = {
  points: [
    { id: 'S', x: 0, y: 0, at: 'e' },
    { id: 'I', x: 0, y: 4, at: 'n' },
    { id: 'A', x: -3, y: 4, at: 'nw' },
    { id: 'P', x: 3, y: 4, hide: true },
    { id: 'K', x: 0, y: -8, at: 's' },
    { id: 'B', x: 6, y: -8, at: 'se' },
    { id: 'Q', x: -6, y: -8, hide: true },
  ],
  segments: [
    { from: 'I', to: 'A', label: '3' },
    { from: 'I', to: 'P', dashed: true },
    { from: 'K', to: 'B', label: '6' },
    { from: 'K', to: 'Q', dashed: true },
    { from: 'A', to: 'S' },
    { from: 'S', to: 'B' },
    { from: 'P', to: 'S' },
    { from: 'S', to: 'Q' },
    { from: 'I', to: 'S', dashed: true },
    { from: 'S', to: 'K', dashed: true, label: '8' },
  ],
  angles: [
    { at: 'I', from: 'S', to: 'A', right: true },
    { at: 'K', from: 'S', to: 'B', right: true },
  ],
}

/** دورة 2019 (حماة): [BE] و [CD] يتقاطعان في A */
const fHama: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'e' },
    { id: 'E', x: -9, y: 12, at: 'nw' },
    { id: 'D', x: 6.48, y: 8.64, at: 'ne' },
    { id: 'B', x: 15, y: -20, at: 'se' },
    { id: 'C', x: -10.8, y: -14.4, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'E', label: '15' },
    { from: 'A', to: 'D', label: '10.8' },
    { from: 'A', to: 'B', label: '25' },
    { from: 'A', to: 'C', label: '18' },
    { from: 'E', to: 'D' },
    { from: 'C', to: 'B' },
  ],
}

/** دورة 2019 (الرقة): (CB) ∥ (DE) */
const fRaqqa: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'e' },
    { id: 'B', x: 2.91, y: 0.72, at: 'ne' },
    { id: 'C', x: 2.7, y: -3.6, at: 'se' },
    { id: 'D', x: -4.85, y: -1.2, at: 'sw' },
    { id: 'E', x: -4.5, y: 6, at: 'nw' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3' },
    { from: 'A', to: 'D', label: '5' },
    { from: 'A', to: 'C', label: 'x' },
    { from: 'A', to: 'E', label: 'x + 3' },
    { from: 'C', to: 'B' },
    { from: 'D', to: 'E' },
  ],
}

/** دورة 2019 (السويداء): (CF) ∥ (AB) */
const fSweida: Figure = {
  points: [
    { id: 'M', x: 0, y: 0, at: 's' },
    { id: 'A', x: -4, y: 0, at: 'w' },
    { id: 'B', x: -3.38, y: -4.96, at: 'sw' },
    { id: 'C', x: 2, y: 0, at: 'e' },
    { id: 'F', x: 1.69, y: 2.48, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'M', label: '4' },
    { from: 'M', to: 'C', label: '2' },
    { from: 'A', to: 'B', label: '5' },
    { from: 'B', to: 'M', label: '6' },
    { from: 'M', to: 'F' },
    { from: 'C', to: 'F' },
  ],
}

export const geo_2_3: LessonContent = {
  id: 'geo-2-3',
  title: 'التشابه',
  pages: '29 – 33',
  unitKey: 'geometry-2',
  rules: {
    page: '29 – 32',
    lines: [
      'إذا تناسبت أطوال الأضلاع المتقابلة في مثلثين، قلنا إن المثلثين متشابهان ويكون أحدهما مصغّراً أو مكبّراً عن الآخر أو مطابقاً له.',
      'خاصة 1: تشابه نسبته $k > 0$ يحافظ على قياسات الزوايا، ويضرب الأطوال بالعدد $k$',
      'إذا كانت نسبة التشابه $k > 1$ يؤول التشابه إلى تكبير الشكل، وإذا كانت $0 < k < 1$ يؤول إلى تصغير الشكل.',
      'خاصة 2: تشابه نسبته $k > 0$ تُضرب مساحة السطح بالعدد $k²$ ، ويُضرب حجم المجسم بالعدد $k³$',
    ],
  },
  sections: [
    {
      title: 'نشاط: استنتاج نسبة التشابه',
      page: '29 – 30',
      hint: 'الأضلاع المتقابلة، معامل التكبير ومعامل التصغير',
      items: [
        {
          kind: 'complete',
          page: 29,
          q: 'أكمل:',
          lines: [['إذا ', { blank: 0 }, ' أطوال الأضلاع ', { blank: 1 }, ' في مثلثين، قلنا إن المثلثين ', { blank: 2 }]],
          tiles: ['تناسبت', 'تساوت', 'المتقابلة', 'المتجاورة', 'متشابهان', 'متطابقان'],
          blanks: [
            { answer: 'تناسبت', mark: 4, why: 'المطلوب تساوي النسب لا تساوي الأطوال.', explain: { kind: 'lines', lines: ['$HM/AB = NM/CB = NH/CA$', 'النسب متساوية، والأطوال نفسها مختلفة.'] } },
            { answer: 'المتقابلة', mark: 3, why: 'نقارن كل ضلع بالضلع المقابل له في المثلث الآخر.', explain: { kind: 'lines', lines: ['نرتّب الرؤوس المتقابلة في جدول.', 'ثم نقسم كل ضلع على مقابله.'] } },
            { answer: 'متشابهان', mark: 3, why: 'المثلثان المتشابهان أحدهما مصغّر أو مكبّر عن الآخر أو مطابق له.', explain: { kind: 'lines', lines: ['أضلاع متناسبة ← مثلثان متشابهان', 'المتطابقان حالة خاصة نسبتها $1$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 29,
          q: 'في الشكل المجاور $(M₂N₂) ∥ (BC)$ . لماذا $AM₂/AB = M₂N₂/CB = N₂A/CA$ ؟',
          figure: f29,
          options: ['لأن $AB = 4 cm$ و $AC = 6 cm$', 'لأن $(M₂N₂) ∥ (BC)$ والمستقيمان $(M₂B)$ و $(N₂C)$ متقاطعان في $A$ ، فهي إحدى حالات النسب الثلاث', 'لأن $M₂$ و $N₂$ في الجهة الأخرى من $A$'],
          answer: 1,
          why: 'التوازي مع تقاطع المستقيمين في $A$ هو شرط مبرهنة النسب الثلاث.',
          explain: {
            kind: 'figure',
            figure: f29,
            steps: [
              { text: '$M₂$ و $B$ على مستقيم واحد يمر بـ $A$', hl: ['AB', 'AM2'] },
              { text: '$N₂$ و $C$ على مستقيم آخر يمر بـ $A$', hl: ['AC', 'AN2'] },
              { text: '$(M₂N₂) ∥ (BC)$ : حالة «الفراشة» من حالات النسب الثلاث', hl: ['M2N2', 'BC'] },
            ],
            result: '$AM₂/AB = AN₂/AC = M₂N₂/BC$',
          },
        },
        {
          kind: 'mcq',
          page: 29,
          q: 'في الشكل المجاور $AM₁ = 2 cm$ و $AN₁ = 3.5 cm$ . هل المثلثان $ABC$ و $AM₁N₁$ متشابهان؟',
          figure: f29,
          options: ['نعم، لأن $M₁$ من $[AB]$ و $N₁$ من $[AC]$', 'نعم، لأن $AM₁/AB = 1/2$', 'لا، لأن $AM₁/AB ≠ AN₁/AC$'],
          answer: 2,
          why: 'المثلثان متشابهان فقط إذا تساوت نسب الأضلاع المتقابلة كلها.',
          explain: {
            kind: 'figure',
            figure: f29,
            steps: [
              { text: '$AM₁/AB = 2/4 = 1/2 = 6/12$', hl: ['AB', 'M1'] },
              { text: '$AN₁/AC = 3.5/6 = 7/12$', hl: ['AC', 'N1'] },
              { text: '$6/12 ≠ 7/12$', hl: ['M1N1'] },
            ],
            result: 'النسبتان غير متساويتين، فالمثلثان غير متشابهين.',
          },
        },
        {
          kind: 'pick',
          page: 29,
          q: 'تأمّل المثلثين $HMN$ و $ABC$ ، واكتب النسب $HM/AB$ و $NM/CB$ و $NH/CA$ . اكبس على الضلع المقابل في المثلث $ABC$ :',
          figure: fHMN,
          tasks: [
            {
              q: 'الضلع المقابل لـ $HM$',
              answer: 'AB',
              mark: 4,
              result: '$HM/AB = 2/4 = 0.5$',
              explain: { kind: 'figure', figure: fHMN, steps: [{ text: '$HM$ أصغر من $NH$ وأكبر من $MN$ ، ومقابلها الضلع المتوسطة في $ABC$ : $AB$', hl: ['HM', 'AB'] }], result: '$HM/AB = 2/4$' },
            },
            {
              q: 'الضلع المقابل لـ $NM$',
              answer: 'BC',
              mark: 3,
              result: '$NM/CB = 1.5/3 = 0.5$',
              explain: { kind: 'figure', figure: fHMN, steps: [{ text: '$NM$ أصغر أضلاع $HMN$ ، ومقابلها أصغر أضلاع $ABC$ : $CB$', hl: ['MN', 'BC'] }], result: '$NM/CB = 1.5/3$' },
            },
            {
              q: 'الضلع المقابل لـ $NH$',
              answer: 'AC',
              mark: 3,
              result: '$NH/CA = 3/6 = 0.5$',
              explain: { kind: 'figure', figure: fHMN, steps: [{ text: '$NH$ أكبر أضلاع $HMN$ ، ومقابلها أكبر أضلاع $ABC$ : $CA$', hl: ['NH', 'AC'] }], result: '$NH/CA = 3/6$' },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 29,
          q: 'أطوال أضلاع المثلث $ABC$ تنتج عن أطوال الأضلاع المقابلة لها في المثلث $HMN$ بضربها بالعدد $2$ . فالمثلث $ABC$ :',
          figure: fHMN,
          options: ['تكبير للمثلث $HMN$ ومعامل التكبير $2$', 'تصغير للمثلث $HMN$ ومعامل التصغير $2$', 'تكبير للمثلث $HMN$ ومعامل التكبير $1/2$'],
          answer: 0,
          why: 'أطوال $ABC$ أكبر، فهو تكبير، ومعامل التكبير هو العدد الذي ضربنا به.',
          explain: { kind: 'lines', lines: ['$AB = 2 × HM = 2 × 2 = 4$', '$CB = 2 × NM = 2 × 1.5 = 3$', '$CA = 2 × NH = 2 × 3 = 6$', 'معامل التكبير $2$'] },
        },
        {
          kind: 'mcq',
          page: 29,
          q: 'المثلث $HMN$ تصغير للمثلث $ABC$ . ما هو معامل التصغير؟',
          figure: fHMN,
          options: ['$2$', '$1/2$', '$1.5$'],
          answer: 1,
          why: 'معامل التصغير = ضلع المثلث الصغير ÷ مقابله في المثلث الكبير.',
          explain: { kind: 'lines', lines: ['$HM/AB = 2/4 = 1/2$', '$HM = 1/2 × AB$', 'معامل التصغير $1/2$ (أي $0.5$)'] },
        },
        {
          kind: 'tf',
          page: 29,
          q: 'في المثلثين المتشابهين $HMN$ و $ABC$ تكون الزوايا المتقابلة متساوية في القياس.',
          figure: fHMN,
          answer: true,
          why: 'التشابه يحافظ على قياسات الزوايا.',
          explain: { kind: 'figure', figure: fHMN, steps: [{ text: 'مقابل الزاوية $H$ هو الزاوية $A$ ، ومقابل $M$ هو $B$ ، ومقابل $N$ هو $C$', hl: ['H', 'A'] }, { text: 'بالقياس نجد كل زاويتين متقابلتين متساويتين.', hl: ['M', 'B', 'N', 'C'] }], result: 'الزوايا المتقابلة متساوية.' },
        },
        {
          kind: 'mcq',
          page: 30,
          q: 'أيّ المثلثين $A₃M₃N₃$ و $A₄M₄N₄$ تصغير للمثلث $ABC$ ؟',
          figure: f30,
          options: ['$A₃M₃N₃$', '$A₄M₄N₄$', 'كلاهما'],
          answer: 0,
          why: 'نرتّب الأضلاع تصاعدياً في كل مثلث ونقارن النسب.',
          explain: {
            kind: 'lines',
            lines: [
              'أضلاع $ABC$ تصاعدياً: $3$ ، $4$ ، $6$',
              '$A₃M₃N₃$ : $2.1/3 = 0.7$ ، $2.8/4 = 0.7$ ، $4.2/6 = 0.7$ ← تصغير بمعامل $0.7$',
              '$A₄M₄N₄$ : $2.8/3 ≈ 0.93$ ، $3.2/4 = 0.8$ ، $4.2/6 = 0.7$ ← النسب غير متساوية',
              'إذن $A₃M₃N₃$ وحده تصغير للمثلث $ABC$',
            ],
          },
        },
        {
          kind: 'pick',
          page: 30,
          q: 'لدينا المثلث $EFG$ تصغير للمثلث $ABC$ . أكمل جدول الأضلاع المتقابلة وجدول الرؤوس المتقابلة بالكبس على الشكل:',
          figure: fEFG,
          tasks: [
            {
              q: 'الضلع المقابل لـ $EF$ في المثلث $ABC$',
              answer: 'AB',
              mark: 3,
              result: '$EF ↔ AB$',
              explain: { kind: 'figure', figure: fEFG, steps: [{ text: 'الضلع المتوسطة في $EFG$ هي $EF = 3$ ، ويقابلها الضلع المتوسطة في $ABC$', hl: ['EF', 'AB'] }], result: '$EF/AB = 3/4$' },
            },
            {
              q: 'الضلع المقابل لـ $EG$ في المثلث $ABC$',
              answer: 'AC',
              mark: 3,
              result: '$EG ↔ AC$',
              explain: { kind: 'figure', figure: fEFG, steps: [{ text: 'أكبر أضلاع $EFG$ هي $EG = 4.5$ ، ويقابلها أكبر أضلاع $ABC$ : $AC = 6$', hl: ['EG', 'AC'] }], result: '$EG/AC = 4.5/6 = 3/4$' },
            },
            {
              q: 'الضلع المقابل لـ $FG$ في المثلث $ABC$',
              answer: 'BC',
              mark: 2,
              result: '$FG ↔ BC$',
              explain: { kind: 'figure', figure: fEFG, steps: [{ text: 'الضلع الباقية في $EFG$ تقابل الضلع الباقية في $ABC$', hl: ['FG', 'BC'] }] },
            },
            {
              q: 'الرأس المقابل للرأس $G$ في المثلث $ABC$',
              answer: 'C',
              mark: 2,
              result: '$E ↔ A$ ، $F ↔ B$ ، $G ↔ C$',
              why: 'الرأس $G$ يقع بين الضلعين $EG$ و $FG$ ، فيقابله الرأس الواقع بين مقابليهما $AC$ و $BC$',
              explain: { kind: 'figure', figure: fEFG, steps: [{ text: '$G$ مشترك بين $EG$ و $FG$', hl: ['EG', 'FG', 'G'] }, { text: 'مقابلاهما $AC$ و $BC$ ، والرأس المشترك بينهما $C$', hl: ['AC', 'BC', 'C'] }] },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 30,
          figure: fEFG,
          q: 'المثلث $EFG$ تصغير للمثلث $ABC$ ، فيه $EF = 3 cm$ و $EG = 4.5 cm$ ، و $AB = 4 cm$ و $AC = 6 cm$ و $BC = 3 cm$',
          parts: [
            {
              q: 'اكتب النسب الثلاث المتساوية واستنتج معامل التصغير.',
              steps: [
                {
                  q: 'النسب الثلاث المتساوية:',
                  choices: ['$EF/AB = EG/AC = FG/BC$', '$EF/AC = EG/AB = FG/BC$', '$AB/EF = EG/AC = BC/FG$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: 'كل ضلع من $EFG$ فوق مقابله من $ABC$ ، وبالترتيب نفسه في النسب الثلاث.',
                  explain: { kind: 'figure', figure: fEFG, steps: [{ text: '$EF ↔ AB$', hl: ['EF', 'AB'] }, { text: '$EG ↔ AC$', hl: ['EG', 'AC'] }, { text: '$FG ↔ BC$', hl: ['FG', 'BC'] }], result: '$EF/AB = EG/AC = FG/BC$' },
                },
                {
                  q: 'معامل التصغير:',
                  choices: ['$4/3$', '$3/4$', '$1/2$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  why: 'معامل التصغير = ضلع الصغير ÷ مقابله في الكبير.',
                  explain: { kind: 'lines', lines: ['$EF/AB = 3/4$', '$EG/AC = 4.5/6 = 3/4$', 'معامل التصغير $3/4$'] },
                },
              ],
            },
            {
              q: 'احسب الطول $GF$',
              steps: [
                {
                  q: 'نعوّض:',
                  choices: ['$FG/3 = 3/4$', '$FG/4 = 3/4$', '$3/FG = 3/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: 'مقابل $FG$ هو $BC = 3$',
                  explain: { kind: 'lines', lines: ['$FG/BC = 3/4$', '$FG/3 = 3/4$'] },
                },
                {
                  q: 'الطول $GF$ :',
                  choices: ['$4 cm$', '$9/4 cm$', '$3 cm$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$FG = 3 × 3/4$', '$FG = 9/4 = 2.25 cm$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تعلّم: خاصة 1',
      page: '31',
      hint: 'الزوايا لا تتغير، والأطوال تُضرب بنسبة التشابه k',
      items: [
        {
          kind: 'complete',
          page: 31,
          q: 'أكمل:',
          lines: [
            ['تشابه نسبته $k > 0$ يحافظ على ', { blank: 0 }, ' ، ويضرب ', { blank: 1 }, ' بالعدد $k$'],
            ['إذا كانت $k > 1$ يؤول التشابه إلى ', { blank: 2 }, ' الشكل.'],
            ['إذا كانت $0 < k < 1$ يؤول التشابه إلى ', { blank: 3 }, ' الشكل.'],
          ],
          tiles: ['قياسات الزوايا', 'الأطوال', 'المساحات', 'تكبير', 'تصغير'],
          blanks: [
            { answer: 'قياسات الزوايا', mark: 3, why: 'الزوايا المتقابلة في شكلين متشابهين متساوية.', explain: { kind: 'lines', lines: ['$∠BAC = ∠B′A′C′$', 'الزاوية لا تتغير بالتكبير ولا بالتصغير.'] } },
            { answer: 'الأطوال', mark: 3, why: 'كل طول يُضرب بنسبة التشابه.', explain: { kind: 'lines', lines: ['$A′B′/AB = A′C′/AC = B′C′/BC = k$', '$A′B′ = k × AB$'] } },
            { answer: 'تكبير', mark: 2, explain: { kind: 'lines', lines: ['$k = 2.5 > 1$', 'الأطوال تكبر: تكبير.'] } },
            { answer: 'تصغير', mark: 2, explain: { kind: 'lines', lines: ['$k = 0.5$ ، و $0 < 0.5 < 1$', 'الأطوال تصغر: تصغير.'] } },
          ],
        },
        {
          kind: 'tf',
          page: 31,
          q: 'التشابه الذي نسبته $k$ يضرب قياسات الزوايا بالعدد $k$',
          answer: false,
          why: 'التشابه يحافظ على قياسات الزوايا، ويضرب الأطوال فقط بالعدد $k$',
          explain: { kind: 'lines', lines: ['الأطوال: $A′B′ = k × AB$', 'الزوايا: $∠A′ = ∠A$ دون ضرب.'] },
        },
        {
          kind: 'pick',
          page: 31,
          q: 'المثلث $ABC$ تكبير للمثلث $EFG$ بنسبة $1.5$ ، مع $∠ABC = ∠EFG$ . جدول الرؤوس المتقابلة: $E ↔ A$ ، $F ↔ B$ ، $G ↔ C$ . اكبس على الزاوية المقابلة:',
          figure: f31,
          tasks: [
            {
              q: 'الزاوية في $EFG$ المقابلة للزاوية $∠CAB$',
              answer: '∠FEG',
              mark: 5,
              result: '$∠FEG = ∠CAB$',
              explain: { kind: 'figure', figure: f31, steps: [{ text: 'الرأس $A$ يقابل الرأس $E$', hl: ['A', 'E'] }, { text: 'فالزاوية $∠CAB$ تقابل $∠FEG$', hl: ['∠A', '∠E'] }] },
            },
            {
              q: 'الزاوية في $ABC$ المقابلة للزاوية $∠EGF$',
              answer: '∠ACB',
              mark: 5,
              result: '$∠ACB = ∠EGF$',
              explain: { kind: 'figure', figure: f31, steps: [{ text: 'الرأس $G$ يقابل الرأس $C$', hl: ['G', 'C'] }, { text: 'فالزاوية $∠EGF$ تقابل $∠ACB$', hl: ['∠G', '∠C'] }] },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 31,
          q: 'المثلث $ABC$ تكبير للمثلث $EFG$ بنسبة $1.5$ ، مع $∠ABC = ∠EFG$ . ما قياس الزاوية $∠FEG$ ؟',
          figure: f31,
          options: ['$45°$', '$20°$', '$30°$', '$53°$'],
          answer: 2,
          why: 'التشابه يحافظ على قياسات الزوايا، و $∠FEG$ تقابل $∠CAB$',
          explain: { kind: 'figure', figure: f31, steps: [{ text: '$E ↔ A$', hl: ['E', 'A'] }, { text: '$∠CAB = 30°$', hl: ['∠A'] }], result: '$∠FEG = 30°$', hl: ['∠E'] },
        },
        {
          kind: 'mcq',
          page: 31,
          q: 'في المثال نفسه، ما قياس الزاوية $∠ACB$ ؟',
          figure: f31,
          options: ['$53°$', '$79.5°$', '$30°$', '$35.3°$'],
          answer: 0,
          why: 'الزوايا لا تُضرب بنسبة التشابه.',
          explain: { kind: 'figure', figure: f31, steps: [{ text: '$G ↔ C$', hl: ['G', 'C'] }, { text: '$∠EGF = 53°$', hl: ['∠G'] }, { text: 'لا نضرب: $53 × 1.5$ خطأ، الزاوية لا تتغير.' }], result: '$∠ACB = 53°$', hl: ['∠C'] },
        },
        {
          kind: 'exercise',
          page: 31,
          figure: f31,
          q: 'المثلث $ABC$ تكبير للمثلث $EFG$ بنسبة $1.5$ ، مع $∠ABC = ∠EFG$ ، و $EF = 2 cm$ و $EG = 2.6 cm$',
          parts: [
            {
              q: 'احسب الطولين $AB$ و $AC$',
              steps: [
                {
                  q: 'من تشابه المثلثين $ABC$ و $EFG$ :',
                  choices: ['$AB/EF = BC/FG = AC/EG = 1.5$', '$AB/EG = BC/FG = AC/EF = 1.5$', '$EF/AB = FG/BC = EG/AC = 1.5$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$ABC$ هو المكبَّر، فأضلاعه في البسط، ونسبة التكبير $1.5$',
                  explain: { kind: 'figure', figure: f31, steps: [{ text: '$AB ↔ EF$', hl: ['AB', 'EF'] }, { text: '$AC ↔ EG$', hl: ['AC', 'EG'] }], result: '$AB/EF = BC/FG = AC/EG = 1.5$' },
                },
                {
                  q: 'نعوّض:',
                  choices: ['$AB/2 = AC/2.6 = 1.5$', '$AB/2.6 = AC/2 = 1.5$', '$2/AB = 2.6/AC = 1.5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$EF = 2$ ، $EG = 2.6$', '$AB/2 = AC/2.6 = 1.5/1$'] },
                },
                {
                  q: 'الطول $AB$ :',
                  choices: ['$3 cm$', '$4/3 cm$', '$3.5 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$AB/2 = 1.5/1$', '$AB = 2 × 1.5 = 3 cm$'] },
                },
                {
                  q: 'الطول $AC$ :',
                  choices: ['$3.9 cm$', '$4.1 cm$', '$1.7 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$AC/2.6 = 1.5/1$', '$AC = 2.6 × 1.5 = 3.9 cm$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تعلّم: خاصة 2',
      page: '32',
      hint: 'المساحة تُضرب بـ k² والحجم بـ k³',
      items: [
        {
          kind: 'complete',
          page: 32,
          q: 'أكمل: تشابه نسبته $k > 0$',
          lines: [
            ['تُضرب مساحة السطح بالعدد ', { blank: 0 }],
            ['ويُضرب حجم المجسم بالعدد ', { blank: 1 }],
          ],
          tiles: ['$k$', '$k²$', '$k³$', '$2k$', '$3k$'],
          blanks: [
            { answer: '$k²$', mark: 5, why: 'المساحة طول × طول، وكل طول يُضرب بـ $k$', explain: { kind: 'lines', lines: ['$(k × a) × (k × b) = k² × ab$'] } },
            { answer: '$k³$', mark: 5, why: 'الحجم طول × طول × طول.', explain: { kind: 'lines', lines: ['$(k × a)(k × b)(k × c) = k³ × abc$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 32,
          q: 'هرم $F$ حجمه $V$ ومساحة قاعدته $S$ . الهرم $F′$ تصغير للهرم $F$ بنسبة $k = 0.5$ ، حجمه $V′$ . فإن:',
          options: ['$V′ = 0.5 × V$', '$V′ = (0.5)² × V$', '$V′ = (0.5)³ × V$'],
          answer: 2,
          why: 'حسب الخاصة 2 يُضرب الحجم بـ $k³$',
          explain: { kind: 'lines', lines: ['$k = 0.5$', '$V′ = k³ × V$', '$V′ = (0.5)³ × V = 0.125 V$'] },
        },
        {
          kind: 'mcq',
          page: 32,
          q: 'لدى بائع مرطبات عبوات بوظة بسعتين مختلفتين. سعة العبوة الكبيرة $12$ cl، أما العبوة الصغيرة فهي تصغير للعبوة الكبيرة بنسبة $75%$ . سعة العبوة الصغيرة تقريباً:',
          options: ['$9$ cl', '$6.75$ cl', '$5$ cl'],
          answer: 2,
          why: 'السعة حجم، فتُضرب بـ $k³$ لا بـ $k$',
          explain: { kind: 'lines', lines: ['$k = 75% = 0.75$', '$V′ = (0.75)³ × 12$', '$V′ = 0.421875 × 12 ≈ 5$ cl'] },
        },
        {
          kind: 'exercise',
          page: 32,
          exam: { year: 2019, q: 'التمرين الرابع – حماة' },
          figure: fHama,
          q: 'في الشكل المجاور: $AE = 15$ و $AD = 10.8$ ، $AB = 25$ و $AC = 18$ ، و $(ED) ∥ (CB)$ (الطلب الأول). والمطلوب:',
          parts: [
            {
              q: '2) المثلث $ABC$ تكبير للمثلث $AED$ ، عيّن معامل التكبير.',
              steps: [
                {
                  q: 'معامل التكبير $K$ :',
                  choices: ['$K = AE/AB = 3/5$', '$K = AB/AE = 5/3$', '$K = AB/AC = 25/18$'],
                  answer: 1,
                  mark: 10,
                  tag: 'method',
                  why: 'معامل التكبير = ضلع المكبَّر ÷ مقابله في الأصل.',
                  explain: { kind: 'figure', figure: fHama, steps: [{ text: '$AB$ في $ABC$ تقابل $AE$ في $AED$', hl: ['AB', 'AE'] }, { text: '$K = AB/AE = 25/15 = 5/3$' }, { text: 'وكذلك $AC/AD = 18/10.8 = 5/3$', hl: ['AC', 'AD'] }], result: '$K = 5/3$' },
                },
              ],
            },
            {
              q: '3) إذا علمت أن مساحة المثلث $AED$ تساوي $45$ ، استنتج مساحة المثلث $ABC$',
              steps: [
                {
                  q: 'نستعمل:',
                  choices: ['$S(ABC) = K × S(AED)$', '$S(ABC) = K² × S(AED)$', '$S(ABC) = K³ × S(AED)$'],
                  answer: 1,
                  mark: 5,
                  tag: 'method',
                  why: 'المساحة تُضرب بمربع معامل التكبير.',
                  explain: { kind: 'lines', lines: ['خاصة 2: تُضرب مساحة السطح بالعدد $K²$'] },
                },
                {
                  q: 'نعوّض:',
                  choices: ['$S(ABC) = 25/9 × 45$', '$S(ABC) = 5/3 × 45$', '$S(ABC) = 9/25 × 45$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$K² = (5/3)² = 25/9$', '$S(ABC) = 25/9 × 45$'] },
                },
                {
                  q: 'مساحة $ABC$ :',
                  choices: ['$75$', '$125$', '$16.2$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$45 ÷ 9 = 5$', '$25 × 5 = 125$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 32,
          exam: { year: 2019, q: 'التمرين الرابع – الرقة' },
          figure: fRaqqa,
          q: 'في الشكل المرسوم جانباً: $(CB) ∥ (DE)$ ، $AC = x$ و $AE = x + 3$ و $AB = 3$ و $AD = 5$ ، والمطلوب:',
          parts: [
            {
              q: '2) إذا كانت مساحة المثلث $ADE$ تساوي $15$ ، احسب مساحة المثلث $ABC$',
              steps: [
                {
                  q: 'المثلث $ABC$ تصغير للمثلث $ADE$ بنسبة:',
                  choices: ['$k = 3/5$', '$k = 5/3$', '$k = 3/8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'معامل التصغير = ضلع الصغير ÷ مقابله في الكبير.',
                  explain: { kind: 'figure', figure: fRaqqa, steps: [{ text: '$AB$ تقابل $AD$', hl: ['AB', 'AD'] }], result: '$k = AB/AD = 3/5$' },
                },
                {
                  q: 'نعوّض:',
                  choices: ['$S(ABC) = 3/5 × 15$', '$S(ABC) = (3/5)² × 15$', '$S(ABC) = (5/3)² × 15$'],
                  answer: 1,
                  mark: 5,
                  tag: 'sub',
                  why: 'المساحة تُضرب بـ $k²$',
                  explain: { kind: 'lines', lines: ['$S(ABC) = k² × S(ADE)$', '$S(ABC) = 9/25 × 15$'] },
                },
                {
                  q: 'مساحة $ABC$ :',
                  choices: ['$9$', '$27/5$', '$125/3$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$9/25 × 15 = 135/25$', '$= 27/5 = 5.4$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 32,
          exam: { year: 2024, q: 'التمرين الثالث' },
          figure: f24,
          q: 'مخروطان دورانيان متقابلان بالرأس $S$ ، مركزا قاعدتيهما $I$ و $K$ ونصفا قطريهما $IA$ و $KB$ ، المستقيمان $(IA)$ و $(KB)$ متوازيان، $IA = 3$ ، $KS = 8$ ، $KB = 6$ ، المطلوب:',
          parts: [
            {
              q: '1) علّل تشابه المثلثين $SIA$ و $SKB$ واكتب نسب التشابه.',
              steps: [
                {
                  q: 'التعليل:',
                  choices: ['$(IA) ∥ (KB)$ و $(AB)$ و $(IK)$ متقاطعان في $S$ ، فهي إحدى حالات النسب الثلاث', 'لأن $IA = 3$ و $KB = 6$', 'لأن المخروطين متساويان'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: f24, steps: [{ text: '$(IA) ∥ (KB)$', hl: ['IA', 'KB'] }, { text: '$I$ و $K$ على المحور، و $A$ و $B$ على مستقيم يمر بـ $S$', hl: ['AS', 'SB', 'S'] }], result: 'المثلثان متشابهان (حالة الفراشة).' },
                },
                {
                  q: 'نسب التشابه:',
                  choices: ['$SI/SK = SA/SB = IA/KB$', '$SI/SB = SA/SK = IA/KB$', '$SI/IK = SA/AB = IA/KB$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'figure', figure: f24, steps: [{ text: '$SI ↔ SK$', hl: ['IS', 'SK'] }, { text: '$SA ↔ SB$', hl: ['AS', 'SB'] }, { text: '$IA ↔ KB$', hl: ['IA', 'KB'] }], result: '$SI/SK = SA/SB = IA/KB = 3/6 = 1/2$' },
                },
              ],
            },
            {
              q: '2) احسب الأطوال $SB$ و $SI$ و $SA$',
              steps: [
                {
                  q: '$SB$ (فيثاغورث في $SKB$ القائم في $K$):',
                  choices: ['$SB = 10$', '$SB = 14$', '$SB = 7$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$SB² = SK² + KB² = 64 + 36 = 100$', '$SB = 10$'] },
                },
                {
                  q: '$SI$ :',
                  choices: ['$SI = 4$', '$SI = 16$', '$SI = 2$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$SI/SK = IA/KB = 1/2$',
                  explain: { kind: 'lines', lines: ['$SI/8 = 3/6$', '$SI = 8 × 1/2 = 4$'] },
                },
                {
                  q: '$SA$ :',
                  choices: ['$SA = 20$', '$SA = 5$', '$SA = 6$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  why: '$SA/SB = 1/2$',
                  explain: { kind: 'lines', lines: ['$SA/10 = 1/2$', '$SA = 5$'] },
                },
              ],
            },
            {
              q: '3) المخروط الذي مركز قاعدته $I$ وحجمه $v₁$ هو تصغير المخروط الذي مركز قاعدته $K$ وحجمه $v₂$ ، احسب النسبة $v₁/v₂$',
              steps: [
                {
                  q: 'النسبة $v₁/v₂$ :',
                  choices: ['$1/2$', '$1/4$', '$1/8$'],
                  answer: 2,
                  mark: 10,
                  tag: 'result',
                  why: 'الحجم يُضرب بـ $k³$',
                  explain: { kind: 'lines', lines: ['$k = 1/2$', '$v₁/v₂ = k³ = (1/2)³$', '$= 1/8$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '32',
      hint: 'رتّب الأضلاع تصاعدياً ثم قارن النسب',
      items: [
        {
          kind: 'exercise',
          page: 32,
          q: '$ABC$ و $EFG$ مثلثان فيهما $AB = 5 cm$ ، $AC = 8 cm$ ، $BC = 6.5 cm$ و $EF = 1 cm$ ، $EG = 1.6 cm$ ، $FG = 1.2 cm$ . هل المثلث $EFG$ تصغير للمثلث $ABC$ ؟ علّل إجابتك.',
          parts: [
            {
              q: 'نرتّب الأضلاع تصاعدياً ونقارن.',
              steps: [
                {
                  q: 'الأضلاع المتقابلة (بالترتيب التصاعدي):',
                  choices: ['$1 ↔ 5$ ، $1.2 ↔ 6.5$ ، $1.6 ↔ 8$', '$1 ↔ 5$ ، $1.6 ↔ 6.5$ ، $1.2 ↔ 8$', '$1.6 ↔ 5$ ، $1.2 ↔ 6.5$ ، $1 ↔ 8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'الأصغر يقابل الأصغر، والأكبر يقابل الأكبر.',
                  explain: { kind: 'lines', lines: ['$ABC$ : $5$ ، $6.5$ ، $8$', '$EFG$ : $1$ ، $1.2$ ، $1.6$'] },
                },
                {
                  q: 'النسب:',
                  choices: ['$5/1 = 5$ ، $6.5/1.2 ≈ 5.42$ ، $8/1.6 = 5$', '$5/1 = 5$ ، $6.5/1.2 = 5$ ، $8/1.6 = 5$', '$5/1 = 5$ ، $6.5/1.6 ≈ 4.06$ ، $8/1.2 ≈ 6.67$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$5 ÷ 1 = 5$', '$6.5 ÷ 1.2 ≈ 5.42$', '$8 ÷ 1.6 = 5$'] },
                },
                {
                  q: 'النتيجة:',
                  choices: ['نعم، $EFG$ تصغير للمثلث $ABC$ بنسبة $1/5$', 'لا، لأن $5 ≠ 6.5/1.2$ فالأضلاع غير متناسبة', 'نعم، لأن نسبتين متساويتان'],
                  answer: 1,
                  mark: 10,
                  tag: 'result',
                  why: 'يجب أن تتساوى النسب الثلاث كلها.',
                  explain: { kind: 'lines', lines: ['$5 = 5$ لكن $5.42 ≠ 5$', 'الأضلاع غير متناسبة', '$EFG$ ليس تصغيراً للمثلث $ABC$'] },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '32 – 33',
      hint: 'الأطوال × k ، المساحات × k² ، الحجوم × k³',
      items: [
        {
          kind: 'exercise',
          page: 32,
          q: 'ارسم مستطيلاً $ABCD$ بعداه $AB = 4 cm$ و $AD = 3 cm$ ، ثم ارسم تصغيراً $A′B′C′D′$ للمستطيل $ABCD$ نسبته $4/5$',
          parts: [
            {
              q: 'بعدا $A′B′C′D′$',
              steps: [
                {
                  q: '$A′B′$ و $A′D′$ :',
                  choices: ['$A′B′ = 3.2 cm$ و $A′D′ = 2.4 cm$', '$A′B′ = 5 cm$ و $A′D′ = 3.75 cm$', '$A′B′ = 3.2 cm$ و $A′D′ = 2.2 cm$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الأطوال تُضرب بنسبة التصغير $4/5 = 0.8$',
                  explain: { kind: 'lines', lines: ['$A′B′ = 4 × 0.8 = 3.2$', '$A′D′ = 3 × 0.8 = 2.4$'] },
                },
              ],
            },
            {
              q: '① محيط $A′B′C′D′$ (بطريقتين)',
              steps: [
                {
                  q: 'الطريقة الأولى (من البعدين الجديدين):',
                  choices: ['$2 × (3.2 + 2.4) = 11.2 cm$', '$3.2 × 2.4 = 7.68 cm$', '$3.2 + 2.4 = 5.6 cm$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['محيط المستطيل = $2 ×$ (الطول + العرض)', '$2 × 5.6 = 11.2 cm$'] },
                },
                {
                  q: 'الطريقة الثانية (بالخاصة 1):',
                  choices: ['$(4/5)² × 14 = 8.96 cm$', '$4/5 × 14 = 11.2 cm$', '$4/5 × 12 = 9.6 cm$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  why: 'المحيط طول، فيُضرب بـ $k$',
                  explain: { kind: 'lines', lines: ['محيط $ABCD = 2 × (4 + 3) = 14$', '$4/5 × 14 = 11.2 cm$'] },
                },
              ],
            },
            {
              q: '② مساحة $A′B′C′D′$ (بطريقتين)',
              steps: [
                {
                  q: 'الطريقة الأولى:',
                  choices: ['$3.2 × 2.4 = 7.68 cm²$', '$3.2 × 2.4 = 6.68 cm²$', '$4 × 3 = 12 cm²$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$3.2 × 2.4 = 7.68$'] },
                },
                {
                  q: 'الطريقة الثانية (بالخاصة 2):',
                  choices: ['$4/5 × 12 = 9.6 cm²$', '$(4/5)² × 12 = 7.68 cm²$', '$(4/5)³ × 12 = 6.144 cm²$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  why: 'المساحة تُضرب بـ $k²$',
                  explain: { kind: 'lines', lines: ['مساحة $ABCD = 4 × 3 = 12$', '$(4/5)² = 16/25 = 0.64$', '$0.64 × 12 = 7.68 cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 32,
          figure: fBEF,
          q: 'في الشكل المرافق، $[AH]$ ارتفاع للمثلث $ABC$ . $E$ نقطة من $[AB]$ و $F$ نقطة من $[BC]$ و $(EF) ∥ (AC)$ . نعلم أن $AH = 1.5 cm$ و $BC = 4 cm$ و $BF = 2.8 cm$',
          parts: [
            {
              q: 'احسب مساحة المثلث $ABC$',
              steps: [
                {
                  q: 'مساحة $ABC$ :',
                  choices: ['$6 cm²$', '$3 cm²$', '$5.5 cm²$'],
                  answer: 1,
                  mark: 10,
                  tag: 'result',
                  why: 'مساحة المثلث = نصف القاعدة × الارتفاع.',
                  explain: { kind: 'figure', figure: fBEF, steps: [{ text: 'القاعدة $BC = 4$ والارتفاع $AH = 1.5$', hl: ['BC', 'AH'] }, { text: '$1/2 × 4 × 1.5 = 3$' }], result: '$S(ABC) = 3 cm²$' },
                },
              ],
            },
            {
              q: 'ثم مساحة المثلث $BEF$',
              steps: [
                {
                  q: 'المثلث $BEF$ تصغير للمثلث $BAC$ بنسبة:',
                  choices: ['$k = 2.8/4 = 0.7$', '$k = 4/2.8$', '$k = 1.5/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$(EF) ∥ (AC)$ ، فالمثلثان $BEF$ و $BAC$ حالة من حالات النسب الثلاث.',
                  explain: { kind: 'figure', figure: fBEF, steps: [{ text: '$(EF) ∥ (AC)$', hl: ['EF', 'AC'] }, { text: '$BF$ تقابل $BC$', hl: ['BC', 'F'] }], result: '$k = BF/BC = 2.8/4 = 0.7$' },
                },
                {
                  q: 'نعوّض:',
                  choices: ['$S(BEF) = 0.7 × 3$', '$S(BEF) = (0.7)² × 3$', '$S(BEF) = (0.7)³ × 3$'],
                  answer: 1,
                  mark: 5,
                  tag: 'sub',
                  why: 'المساحة تُضرب بـ $k²$',
                  explain: { kind: 'lines', lines: ['$S(BEF) = k² × S(BAC)$', '$= (0.7)² × 3$'] },
                },
                {
                  q: 'مساحة $BEF$ :',
                  choices: ['$2.1 cm²$', '$1.47 cm²$', '$1.029 cm²$'],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$(0.7)² = 0.49$', '$0.49 × 3 = 1.47 cm²$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 33,
          q: 'المستقيمان $(AB)$ و $(CD)$ متقاطعان في $O$ ، والمستقيمان $(AC)$ و $(BD)$ متوازيان. اكتب النسب الثلاث للمثلثين $OAC$ و $OBD$ : اكبس على الضلع المقابل في المثلث $OBD$',
          figure: f33,
          tasks: [
            {
              q: 'الضلع المقابل لـ $OA$',
              answer: 'OB',
              mark: 3,
              result: '$OA/OB$',
              explain: { kind: 'figure', figure: f33, steps: [{ text: '$A$ و $B$ على المستقيم نفسه $(AB)$', hl: ['AO', 'OB'] }], result: '$OA ↔ OB$' },
            },
            {
              q: 'الضلع المقابل لـ $OC$',
              answer: 'OD',
              mark: 3,
              result: '$OA/OB = OC/OD$',
              explain: { kind: 'figure', figure: f33, steps: [{ text: '$C$ و $D$ على المستقيم نفسه $(CD)$', hl: ['OC', 'DO'] }], result: '$OC ↔ OD$' },
            },
            {
              q: 'الضلع المقابل لـ $AC$',
              answer: 'BD',
              mark: 4,
              result: '$OA/OB = OC/OD = AC/BD$',
              explain: { kind: 'figure', figure: f33, steps: [{ text: 'الضلعان المتوازيان يتقابلان.', hl: ['AC', 'DB'] }], result: '$AC ↔ BD$' },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 33,
          figure: f33,
          q: 'المستقيمان $(AB)$ و $(CD)$ متقاطعان في $O$ ، والمستقيمان $(AC)$ و $(BD)$ متوازيان، و $OA = 3$ ، $OC = 4$ ، $OB = 4.8$ ، $BD = 6$',
          parts: [
            {
              q: '1. احسب الطول $OD$',
              steps: [
                {
                  q: 'نعوّض في $OA/OB = OC/OD$ :',
                  choices: ['$3/4.8 = 4/OD$', '$3/4 = 4.8/OD$', '$3/4.8 = OD/4$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: f33, steps: [{ text: '$OA = 3$ ، $OB = 4.8$', hl: ['AO', 'OB'] }, { text: '$OC = 4$ ، و $OD$ مجهول', hl: ['OC', 'DO'] }], result: '$3/4.8 = 4/OD$' },
                },
                {
                  q: 'الطول $OD$ :',
                  choices: ['$OD = 6.4$', '$OD = 3.6$', '$OD = 2.5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$3 × OD = 4 × 4.8$', '$OD = 19.2 ÷ 3$', '$OD = 6.4$'] },
                },
              ],
            },
            {
              q: '2. احسب الطول $AC$',
              steps: [
                {
                  q: 'نعوّض في $OA/OB = AC/BD$ :',
                  choices: ['$3/4.8 = AC/6$', '$4/6.4 = 6/AC$', '$3/6 = AC/4.8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: f33, steps: [{ text: '$AC$ تقابل $BD = 6$', hl: ['AC', 'DB'] }], result: '$3/4.8 = AC/6$' },
                },
                {
                  q: 'الطول $AC$ :',
                  choices: ['$AC = 3.75$', '$AC = 9.6$', '$AC = 3.6$'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$4.8 × AC = 3 × 6$', '$AC = 18 ÷ 4.8$', '$AC = 3.75$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 33,
          q: 'لدى بائع مرطبات عبوات مثلجات بسعتين مختلفتين. سعة العبوة الصغيرة $4$ cl من البوظة، أما العبوة الكبيرة فهي تكبير للعبوة الصغيرة بنسبة $1.5$ . سعة العبوة الكبيرة:',
          options: ['$6$ cl', '$9$ cl', '$13.5$ cl'],
          answer: 2,
          why: 'السعة حجم، فتُضرب بـ $k³$',
          explain: { kind: 'lines', lines: ['$V′ = (1.5)³ × 4$', '$(1.5)³ = 3.375$', '$3.375 × 4 = 13.5$ cl'] },
        },
        {
          kind: 'mcq',
          page: 33,
          q: 'اقترح مهندس معماري بناء صومعة حبوب بحجم $900 m³$ ، فصمم نموذجاً مصغراً لها بمقياس $1/20$ . حجم النموذج المصمم:',
          options: ['$45 m³$', '$2.25 m³$', '$0.1125 m³$'],
          answer: 2,
          why: 'الحجم يُضرب بـ $k³$',
          explain: { kind: 'lines', lines: ['$k = 1/20$', '$k³ = 1/8000$', '$900 × 1/8000 = 0.1125 m³$'] },
        },
        {
          kind: 'exercise',
          page: 33,
          exam: { year: 2021, q: 'التمرين الثالث' },
          figure: f21,
          q: 'في الشكل المرسوم جانباً $ABCD$ شبه منحرف قاعدتاه $[AB]$ و $[DC]$ ، $O$ نقطة تقاطع قطريه المتعامدين فيه: $OA = 3$ ، $OB = 4$ ، $OD = 8$ (ومن فيثاغورث $AB = 5$). المطلوب:',
          parts: [
            {
              q: 'المثلثان $AOB$ و $COD$ متشابهان. احسب النسبة: مساحة $AOB$ ÷ مساحة $COD$',
              steps: [
                {
                  q: 'نسبة التشابه $k$ :',
                  choices: ['$k = 1/2$', '$k = 4/3$', '$k = 3/8$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$(AB) ∥ (DC)$ ، فالضلع $OB$ في $AOB$ تقابل $OD$ في $COD$ ، ونسبة التشابه (من $COD$ إلى $AOB$) هي $OB/OD$',
                  explain: { kind: 'lines', lines: ['$k = OB/OD = 4/8 = 1/2$'] },
                },
                {
                  q: 'النسبة بين المساحتين:',
                  choices: ['$1/2$', '$1/4$', '$1/8$'],
                  answer: 1,
                  mark: 10,
                  tag: 'result',
                  why: 'نسبة المساحتين = $k²$',
                  explain: { kind: 'lines', lines: ['$S(AOB)/S(COD) = k²$', '$= (1/2)² = 1/4$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 33,
          exam: { year: 2019, q: 'التمرين الخامس – السويداء' },
          figure: fSweida,
          q: 'في الشكل المرسوم جانباً: $BM = 6$ ، $(CF) ∥ (AB)$ ، و $CM = 2$ ، $AM = 4$ ، $AB = 5$ ، والمطلوب:',
          parts: [
            {
              q: '3) احسب النسبة: مساحة المثلث $FMC$ ÷ مساحة المثلث $AMB$',
              steps: [
                {
                  q: 'المثلث $FMC$ تصغير للمثلث $AMB$ بنسبة:',
                  choices: ['$k = MC/MA = 1/2$', '$k = MA/MC = 2$', '$k = MC/AB = 2/5$'],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  explain: { kind: 'figure', figure: fSweida, steps: [{ text: '$(CF) ∥ (AB)$', hl: ['CF', 'AB'] }, { text: '$MC$ تقابل $MA$', hl: ['MC', 'AM'] }], result: '$k = 2/4 = 1/2$' },
                },
                {
                  q: 'النسبة:',
                  choices: ['$1/2$', '$1/4$', '$1/8$'],
                  answer: 1,
                  mark: 10,
                  tag: 'result',
                  why: 'نسبة المساحتين = $k²$',
                  explain: { kind: 'lines', lines: ['$S(FMC)/S(AMB) = k²$', '$= (1/2)² = 1/4$'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
