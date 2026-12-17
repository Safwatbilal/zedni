import type { Figure, LessonContent } from '../types'

// الهندسة، الوحدة الثانية، الدرس 2: عكس مبرهنة النسب الثلاث (ص 25 – 28).

/** ص 25، الشكل ③: النسبتان متساويتان (3/2) لكن M في الجهة الأخرى من A */
const figWafa: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'nw' },
    { id: 'B', x: 2, y: 2, at: 'nw' },
    { id: 'M', x: -3, y: -3, at: 'w' },
    { id: 'C', x: 2, y: 0, at: 's' },
    { id: 'N', x: 3, y: 0, at: 's' },
    { id: 'P', x: 3, y: 3, hide: true },
    { id: 'Q', x: -4, y: 0, hide: true },
    { id: 'R', x: 4, y: 0, hide: true },
  ],
  segments: [
    { from: 'M', to: 'P' },
    { from: 'Q', to: 'R' },
    { from: 'B', to: 'C', color: '#e07b00' },
    { from: 'M', to: 'N', dashed: true },
  ],
}

/** ص 25، الشكل ①: AM/AB = AN/AC = 1/3 والترتيب مماثل */
const figAct1: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'M', x: 1.13, y: 0.67, at: 'nw' },
    { id: 'B', x: 3.4, y: 2, at: 'n' },
    { id: 'N', x: 1, y: 0, at: 's' },
    { id: 'C', x: 3, y: 0, at: 's' },
    { id: 'P', x: 4.25, y: 2.5, hide: true },
    { id: 'R', x: 4, y: 0, hide: true },
  ],
  segments: [
    { from: 'A', to: 'P' },
    { from: 'A', to: 'R' },
    { from: 'B', to: 'C', color: '#e07b00' },
    { from: 'M', to: 'N', dashed: true },
  ],
}

/** ص 26، الشكل الأول: M بين A و B ، و N بين A و C */
const figLearn: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'M', x: -1.5, y: -1.32, at: 'nw' },
    { id: 'B', x: -2.25, y: -1.98, at: 'w' },
    { id: 'N', x: 0.4, y: -1.96, at: 'e' },
    { id: 'C', x: 0.6, y: -2.94, at: 'e' },
    { id: 'P', x: 0.98, y: 0.86, hide: true },
    { id: 'Q', x: -0.26, y: 1.27, hide: true },
  ],
  segments: [
    { from: 'P', to: 'B' },
    { from: 'Q', to: 'C' },
    { from: 'B', to: 'C', color: '#e07b00' },
    { from: 'M', to: 'N', dashed: true },
  ],
  texts: [
    { x: 1.15, y: 1.05, text: '(d)' },
    { x: -0.5, y: 1.4, text: "(d′)" },
  ],
}

/** ص 26، الشكل الثالث («الفراشة»): M و N في الجهة الأخرى من A */
const figButterfly: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'M', x: 1.2, y: 1.06, at: 'e' },
    { id: 'B', x: -2.25, y: -1.98, at: 'w' },
    { id: 'N', x: -0.24, y: 1.18, at: 'w' },
    { id: 'C', x: 0.6, y: -2.94, at: 'e' },
    { id: 'P', x: 1.6, y: 1.41, hide: true },
    { id: 'Q', x: -0.32, y: 1.57, hide: true },
  ],
  segments: [
    { from: 'P', to: 'B' },
    { from: 'Q', to: 'C' },
    { from: 'B', to: 'C', color: '#e07b00' },
    { from: 'M', to: 'N', dashed: true },
  ],
  texts: [
    { x: 1.75, y: 1.55, text: '(d)' },
    { x: -0.6, y: 1.7, text: "(d′)" },
  ],
}

/** ص 26: القطعة الواصلة بين منتصفي ضلعين */
const figMid: Figure = {
  points: [
    { id: 'A', x: 1.3, y: 2.2, at: 'n' },
    { id: 'B', x: 0, y: 0, at: 'w' },
    { id: 'C', x: 5, y: 0, at: 'e' },
    { id: 'M', x: 0.65, y: 1.1, at: 'w' },
    { id: 'N', x: 3.15, y: 1.1, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'M', mark: 1 },
    { from: 'M', to: 'B', mark: 1 },
    { from: 'A', to: 'N', mark: 2 },
    { from: 'N', to: 'C', mark: 2 },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'N', color: '#2f6fd6' },
  ],
}

/** ص 27، مثال: كيف نستدل على عدم التوازي */
const figNot: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -15.75, y: -31.15, at: 'w' },
    { id: 'C', x: 28.6, y: -43.4, at: 'e' },
    { id: 'M', x: -5.36, y: -10.59, at: 'w' },
    { id: 'N', x: 10.01, y: -15.2, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'M' },
    { from: 'M', to: 'B' },
    { from: 'A', to: 'N' },
    { from: 'N', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'M', to: 'N', color: '#2f6fd6' },
  ],
}

/** ص 27، مثال: كيف نستعمل عكس مبرهنة النسب الثلاث (B و A و C على مستقيم، E و A و F على آخر) */
const figUse: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -5.4, y: 0, at: 'n' },
    { id: 'C', x: 9, y: 0, at: 's' },
    { id: 'E', x: -6.71, y: -3.35, at: 'sw' },
    { id: 'F', x: 11.18, y: 5.59, at: 'ne' },
    { id: 'P', x: -9, y: 0, hide: true },
    { id: 'R', x: 13, y: 0, hide: true },
  ],
  segments: [
    { from: 'P', to: 'B' },
    { from: 'B', to: 'A', label: '5.4 cm' },
    { from: 'A', to: 'C', label: '9 cm' },
    { from: 'C', to: 'R' },
    { from: 'E', to: 'A', label: '7.5 cm' },
    { from: 'A', to: 'F', label: '12.5 cm' },
    { from: 'B', to: 'E', color: '#2f6fd6' },
    { from: 'F', to: 'C', color: '#2f6fd6' },
  ],
}

/** دورة 2020، التمرين الأول: المثلث ACE ، و B على [AC] ، و D على [AE] */
const fig2020: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'C', x: -7.3, y: -5.76, at: 'sw' },
    { id: 'E', x: 1.7, y: -5.76, at: 'se' },
    { id: 'B', x: -2.43, y: -1.92, at: 'nw' },
    { id: 'D', x: 0.57, y: -1.92, at: 'ne' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3.1' },
    { from: 'B', to: 'C', label: '6.2' },
    { from: 'A', to: 'D', label: '2' },
    { from: 'D', to: 'E', label: '4' },
    { from: 'B', to: 'D', label: '3' },
    { from: 'C', to: 'E' },
  ],
}

/** دورة 2023، التمرين الخامس: ABC قائم في B ، و M على [BA] ، و N على [CA] */
const fig2023: Figure = {
  points: [
    { id: 'B', x: 0, y: 0, at: 'n' },
    { id: 'A', x: 3.2, y: -2.4, at: 'e' },
    { id: 'C', x: -1.8, y: -2.4, at: 'w' },
    { id: 'M', x: 1.52, y: -1.14, at: 'ne' },
    { id: 'N', x: 0.58, y: -2.4, at: 's' },
  ],
  segments: [
    { from: 'B', to: 'M', label: '1.9' },
    { from: 'M', to: 'A', label: '2.1' },
    { from: 'C', to: 'N', label: '19/8' },
    { from: 'N', to: 'A', label: '21/8' },
    { from: 'C', to: 'B', label: '3' },
    { from: 'M', to: 'N', color: '#2f6fd6' },
  ],
}

/** دورة 2019 (حماة)، التمرين الرابع: «فراشة»، [BE] و [CD] تتقاطعان في A */
const fig2019: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'E', x: 14.55, y: 3.6, at: 'ne' },
    { id: 'B', x: -24.25, y: -6, at: 'sw' },
    { id: 'D', x: 6.48, y: -8.64, at: 'se' },
    { id: 'C', x: -10.8, y: 14.4, at: 'nw' },
  ],
  segments: [
    { from: 'B', to: 'A', label: '25' },
    { from: 'A', to: 'E', label: '15' },
    { from: 'C', to: 'A', label: '18' },
    { from: 'A', to: 'D', label: '10.8' },
    { from: 'D', to: 'E', color: '#2f6fd6' },
    { from: 'C', to: 'B', color: '#2f6fd6' },
  ],
}

/** ص 27، تحقّق من فهمك ① */
const figCheck1: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'n' },
    { id: 'B', x: -3.78, y: -1.31, at: 'w' },
    { id: 'C', x: 0.9, y: -1.32, at: 'e' },
    { id: 'I', x: -1.42, y: -0.49, at: 's' },
    { id: 'J', x: 0.34, y: -0.5, at: 'sw' },
  ],
  segments: [
    { from: 'A', to: 'I', label: '1.5 cm' },
    { from: 'I', to: 'B' },
    { from: 'A', to: 'J', label: '0.6 cm' },
    { from: 'J', to: 'C' },
    { from: 'B', to: 'C' },
    { from: 'I', to: 'J', color: '#2a9d4b' },
  ],
  texts: [
    { x: -2.3, y: -0.4, text: 'AB = 4 cm' },
    { x: 1.2, y: -0.5, text: 'AC = 1.6 cm' },
  ],
}

/** ص 27، تحقّق من فهمك ②: متوازي الأضلاع ABCD ، و M منتصف [BC] */
const figPar: Figure = {
  points: [
    { id: 'A', x: 0.88, y: 1.3, at: 'nw' },
    { id: 'D', x: 3.58, y: 1.3, at: 'ne' },
    { id: 'B', x: 0, y: 0, at: 'sw' },
    { id: 'C', x: 2.7, y: 0, at: 'se' },
    { id: 'O', x: 1.79, y: 0.65, at: 'n' },
    { id: 'M', x: 1.35, y: 0, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'D' },
    { from: 'A', to: 'B' },
    { from: 'B', to: 'M', mark: 1 },
    { from: 'M', to: 'C', mark: 1 },
    { from: 'D', to: 'C', color: '#d63b3b' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'O', to: 'M', color: '#d63b3b' },
  ],
}

/** ص 28، تدرّب ①: (JU) و (KO) متقاطعان في L */
const figL: Figure = {
  points: [
    { id: 'L', x: 0, y: 0, at: 's' },
    { id: 'J', x: -4.98, y: -0.44, at: 'nw' },
    { id: 'U', x: 7.97, y: 0.7, at: 'se' },
    { id: 'K', x: -6.92, y: -2.91, at: 'sw' },
    { id: 'O', x: 11.06, y: 4.65, at: 'ne' },
  ],
  segments: [
    { from: 'J', to: 'L', label: '5 cm' },
    { from: 'L', to: 'U', label: '8 cm' },
    { from: 'K', to: 'L', label: '7.5 cm' },
    { from: 'L', to: 'O', label: '12 cm' },
    { from: 'J', to: 'K' },
    { from: 'O', to: 'U' },
  ],
  fills: [{ pts: ['L', 'J', 'K'] }, { pts: ['L', 'U', 'O'] }],
}

/** ص 28، تدرّب ②: الرباعي ABCD قطراه متقاطعان في O */
const figTrap: Figure = {
  points: [
    { id: 'A', x: -6.03, y: 2.41, at: 'nw' },
    { id: 'B', x: 4.92, y: 0.89, at: 'ne' },
    { id: 'C', x: 8.45, y: -3.38, at: 'se' },
    { id: 'D', x: -6.89, y: -1.25, at: 'w' },
    { id: 'O', x: 0, y: 0, at: 's' },
  ],
  segments: [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'C' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'A' },
    { from: 'A', to: 'C', color: '#d63b3b' },
    { from: 'B', to: 'D', color: '#d63b3b' },
  ],
}

/** ص 28، تدرّب ③ */
const figTri: Figure = {
  points: [
    { id: 'A', x: 0, y: 0, at: 'w' },
    { id: 'B', x: 12.61, y: 6.07, at: 'nw' },
    { id: 'D', x: 18.92, y: 9.11, at: 'n' },
    { id: 'C', x: 22, y: 0, at: 's' },
    { id: 'E', x: 33, y: 0, at: 'e' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '14 cm' },
    { from: 'B', to: 'D' },
    { from: 'A', to: 'C' },
    { from: 'C', to: 'E', label: '11 cm' },
    { from: 'D', to: 'E' },
    { from: 'B', to: 'C', color: '#d63b3b' },
  ],
  fills: [{ pts: ['A', 'D', 'E'] }],
  texts: [
    { x: 7, y: 7, text: 'AD = 21 cm' },
    { x: 16.5, y: -2.2, text: 'AE = 33 cm' },
  ],
}

export const geo_2_2: LessonContent = {
  id: 'geo-2-2',
  title: 'عكس مبرهنة النسب الثلاث',
  pages: '25 – 28',
  unitKey: 'geometry-2',
  rules: {
    page: '26 – 27',
    lines: [
      '$(d)$ و $(d′)$ مستقيمان متقاطعان في $A$ ، و $B$ و $M$ من $(d)$ ، و $C$ و $N$ من $(d′)$ مختلفة عن $A$',
      'إذا كان $AM/AB = AN/AC$ وكان ترتيب النقاط $A$ و $B$ و $M$ على $(d)$ مماثلاً لترتيب النقاط $A$ و $C$ و $N$ على $(d′)$ ، كان المستقيمان $(BC)$ و $(MN)$ متوازيين.',
      'القطعة المستقيمة الواصلة بين منتصفي ضلعين في مثلث توازي الضلع الثالثة وتساوي نصف طولها.',
      'إذا كان $AM/AB ≠ AN/AC$ كان المستقيمان $(MN)$ و $(BC)$ غير متوازيين.',
    ],
  },
  sections: [
    // ───────────────────────── نشاط ص 25 ─────────────────────────
    {
      title: 'نشاط: إثبات عكس مبرهنة النسب الثلاث',
      page: '25',
      hint: 'اقتراح وفاء: تساوي النسبتين وحده لا يكفي، ينقصه شرط الترتيب',
      items: [
        {
          kind: 'tf',
          page: 25,
          figure: figWafa,
          q: 'في الشكل المجاور (الشكل ③ في الكتاب) لدينا $AM/AB = AN/AC = 3/2$ ، إذن المستقيمان $(MN)$ و $(BC)$ متوازيان.',
          answer: false,
          why: 'النسبتان متساويتان، لكن ترتيب $A$ و $B$ و $M$ غير مماثل لترتيب $A$ و $C$ و $N$',
          explain: {
            kind: 'figure',
            figure: figWafa,
            steps: [
              { text: '$AM/AB = AN/AC = 3/2$', hl: ['A', 'M', 'B', 'N', 'C'] },
              { text: '$B$ و $M$ في جهتين مختلفتين من $A$', hl: ['B', 'M'] },
              { text: 'أما $C$ و $N$ ففي الجهة نفسها من $A$', hl: ['C', 'N'] },
              { text: 'الترتيب غير مماثل، والشكل يبيّن أن $(MN)$ لا يوازي $(BC)$', hl: ['MN', 'BC'] },
            ],
            result: 'اقتراح وفاء غير صحيح دائماً',
          },
        },
        {
          kind: 'mcq',
          page: 25,
          q: 'أكّدت وفاء: «إذا كانت $AM/AB = AN/AC$ كان $(MN)$ و $(BC)$ متوازيين». ما الشرط الذي تضيفه إلى اقتراحها ليصبح صحيحاً؟',
          options: [
            'أن يكون $AM = AN$',
            'أن يكون ترتيب النقاط $A$ و $B$ و $M$ على $(AB)$ مماثلاً لترتيب النقاط $A$ و $C$ و $N$ على $(AC)$',
            'أن تكون $N$ و $C$ في جهتين مختلفتين من $A$',
            'أن يكون $AB = AC$',
          ],
          answer: 1,
          why: 'تساوي النسبتين مع الترتيب المماثل يجعل $N$ تنطبق على $N′$ فيكون $(MN) ∥ (BC)$',
          explain: {
            kind: 'figure',
            figure: figWafa,
            steps: [
              { text: 'هنا النسبتان متساويتان ولا توازي', hl: ['MN', 'BC'] },
              { text: 'السبب: $M$ في الجهة الأخرى من $A$ و $N$ في جهة $C$', hl: ['M', 'N'] },
              { text: 'فالشرط الناقص هو أن يكون الترتيب على المستقيمين مماثلاً' },
            ],
          },
        },
        {
          kind: 'complete',
          page: 25,
          figure: figAct1,
          q: 'في الشكل ① لدينا $AM/AB = AN/AC$ ، نرسم من $M$ الموازي للمستقيم $(BC)$ فيقطع $(AC)$ في $N′$ . أكمل:',
          lines: [
            ['حسب مبرهنة النسب الثلاث على المتوازيين $(BC)$ و $(MN′)$ : $AM/AB = $', { blank: 0 }],
            ['إذن $AN/AC = AN′/AC$ ومنه ', { blank: 1 }],
            ['و $N$ و $N′$ في الجهة نفسها من $A$ ، فهما ', { blank: 2 }, ' ، إذن $(MN)$ ', { blank: 3 }, ' $(BC)$'],
          ],
          tiles: ['$AN′/AC$', '$MN′/AC$', '$AN = AN′$', '$AN = AC$', 'منطبقتان', 'متناظرتان', 'يوازي', 'يعامد'],
          blanks: [
            { answer: '$AN′/AC$', mark: 3, why: 'النسبة على $(AC)$ تُكتب بالنقطة $N′$ التي على الموازي.', explain: { kind: 'lines', lines: ['$(MN′) ∥ (BC)$', '$AM/AB = AN′/AC = MN′/BC$'] } },
            { answer: '$AN = AN′$', mark: 3, why: 'نسبتان متساويتان لهما المقام نفسه ⇐ البسطان متساويان.', explain: { kind: 'lines', lines: ['$AN/AC = AM/AB = AN′/AC$', '$AN = AN′$'] } },
            { answer: 'منطبقتان', mark: 2, why: 'نقطتان على $(AC)$ في الجهة نفسها من $A$ وعلى البعد نفسه عنها.', explain: { kind: 'lines', lines: ['$AN = AN′$', '$N$ و $N′$ في الجهة نفسها من $A$', '$N = N′$'] } },
            { answer: 'يوازي', mark: 2, why: '$(MN)$ هو نفسه $(MN′)$ الموازي لـ $(BC)$', explain: { kind: 'lines', lines: ['$N = N′$', '$(MN) = (MN′)$', '$(MN) ∥ (BC)$'] } },
          ],
        },
      ],
    },

    // ───────────────────────── تعلّم ص 26 ─────────────────────────
    {
      title: 'تعلّم: طرح عكس مبرهنة النسب الثلاث، وحالة خاصة: القطعة الواصلة بين منتصفي ضلعين',
      page: '26',
      hint: 'نسبتان متساويتان + ترتيب مماثل ⇐ توازٍ؛ ومنتصفا ضلعين ⇐ توازٍ ونصف الطول',
      items: [
        {
          kind: 'complete',
          page: 26,
          q: 'أكمل نص عكس مبرهنة النسب الثلاث:',
          lines: [
            ['$(d)$ و $(d′)$ مستقيمان متقاطعان في $A$ ، و $B$ و $M$ من $(d)$ ، و $C$ و $N$ من $(d′)$ مختلفة عن $A$'],
            ['إذا كان $AM/AB = $', { blank: 0 }, ' وكان ترتيب النقاط $A$ و $B$ و $M$ على $(d)$ ', { blank: 1 }, ' لترتيب النقاط $A$ و $C$ و $N$ على $(d′)$'],
            ['كان المستقيمان $(BC)$ و $(MN)$ ', { blank: 2 }],
          ],
          tiles: ['$AN/AC$', '$AC/AN$', '$MN/BC$', 'مماثلاً', 'معاكساً', 'متوازيين', 'متعامدين'],
          blanks: [
            { answer: '$AN/AC$', mark: 4, why: 'النسبتان تبدآن من $A$ : القطعة الصغيرة على القطعة الكاملة على المستقيمين.', explain: { kind: 'figure', figure: figLearn, steps: [{ text: '$AM/AB$ على $(d)$', hl: ['A', 'M', 'B'] }, { text: '$AN/AC$ على $(d′)$', hl: ['A', 'N', 'C'] }] } },
            { answer: 'مماثلاً', mark: 3, why: 'شرط الترتيب هو ما ينقص اقتراح وفاء.', explain: { kind: 'figure', figure: figLearn, steps: [{ text: '$M$ بين $A$ و $B$', hl: ['M'] }, { text: '$N$ بين $A$ و $C$ : ترتيب مماثل', hl: ['N'] }] } },
            { answer: 'متوازيين', mark: 3, explain: { kind: 'figure', figure: figLearn, steps: [{ text: 'النسبتان متساويتان والترتيب مماثل' }, { text: '$(MN) ∥ (BC)$', hl: ['MN', 'BC'] }] } },
          ],
        },
        {
          kind: 'tf',
          page: 26,
          figure: figButterfly,
          q: 'في الشكل المجاور، النقاط $A$ و $B$ و $M$ على $(d)$ منسجمة بالترتيب مع النقاط $A$ و $C$ و $N$ على $(d′)$',
          answer: true,
          why: '$M$ في الجهة الأخرى من $A$ بالنسبة لـ $B$ ، و $N$ كذلك بالنسبة لـ $C$ ، فالترتيب مماثل.',
          explain: {
            kind: 'figure',
            figure: figButterfly,
            steps: [
              { text: 'على $(d)$ : $A$ بين $B$ و $M$', hl: ['B', 'A', 'M'] },
              { text: 'على $(d′)$ : $A$ بين $C$ و $N$', hl: ['C', 'A', 'N'] },
            ],
            result: 'الترتيب مماثل (حالة «الفراشة»)',
          },
        },
        {
          kind: 'mcq',
          page: 26,
          q: 'تكون النقاط $A$ و $B$ و $M$ على $(d)$ بترتيب مماثل لترتيب النقاط $A$ و $C$ و $N$ على $(d′)$ عندما:',
          options: [
            '$M$ و $B$ في جهة واحدة من $A$ ، و $N$ و $C$ في جهتين مختلفتين من $A$',
            '$M$ بين $A$ و $B$ فقط',
            '$M$ و $B$ في جهة واحدة من $A$ و $N$ و $C$ في جهة واحدة من $A$ ، أو $M$ و $B$ في جهتين مختلفتين من $A$ و $N$ و $C$ كذلك',
            '$AM = AN$ و $AB = AC$',
          ],
          answer: 2,
          why: 'الأشكال الثلاثة في الكتاب: $M$ بين $A$ و $B$ ، أو $B$ بين $A$ و $M$ ، أو $A$ بين $B$ و $M$ ، والوضع نفسه لـ $N$ و $C$',
          explain: {
            kind: 'figure',
            figure: figLearn,
            steps: [
              { text: 'الشكل الأول: $M$ بين $A$ و $B$ ، و $N$ بين $A$ و $C$', hl: ['M', 'N'] },
              { text: 'الشكل الثاني: $B$ بين $A$ و $M$ ، و $C$ بين $A$ و $N$' },
              { text: 'الشكل الثالث: $A$ بين $B$ و $M$ ، و $A$ بين $C$ و $N$' },
            ],
            result: 'المهم أن يكون وضع $M$ من $A$ و $B$ هو نفسه وضع $N$ من $A$ و $C$',
          },
        },
        {
          kind: 'pick',
          page: 26,
          q: 'في الشكل المجاور $AM/AB = AN/AC$ والترتيب مماثل. اكبس على الشكل:',
          figure: figLearn,
          tasks: [
            { q: 'نقطة تقاطع المستقيمين $(d)$ و $(d′)$', answer: 'A', mark: 3, why: 'النسبتان تبدآن من نقطة التقاطع.', result: '$(d)$ و $(d′)$ متقاطعان في $A$' },
            { q: 'النقطة التي تقابل $M$ على $(d′)$ في النسبتين', answer: 'N', mark: 3, why: '$M$ في بسط النسبة الأولى، و $N$ في بسط الثانية.', result: '$AM/AB = AN/AC$' },
            {
              q: 'المستقيم الذي يوازي $(BC)$',
              answer: 'MN',
              mark: 4,
              why: 'حسب عكس مبرهنة النسب الثلاث.',
              result: '$(MN) ∥ (BC)$',
              explain: { kind: 'figure', figure: figLearn, steps: [{ text: 'النسبتان متساويتان والترتيب مماثل' }, { text: 'إذن $(MN) ∥ (BC)$', hl: ['MN', 'BC'] }] },
            },
          ],
        },
        {
          kind: 'complete',
          page: 26,
          figure: figMid,
          q: 'في المثلث $ABC$ ، $M$ منتصف $[AB]$ و $N$ منتصف $[AC]$ . أكمل:',
          lines: [
            ['$AM/AB = AN/AC = $', { blank: 0 }],
            ['والترتيب مماثل، فحسب عكس مبرهنة النسب الثلاث يكون $(MN)$ ', { blank: 1 }, ' $(BC)$'],
            ['$MN = $', { blank: 2 }],
          ],
          tiles: ['$1/2$', '$2$', 'يوازي', 'يعامد', '$BC/2$', '$2BC$'],
          blanks: [
            { answer: '$1/2$', mark: 4, why: 'المنتصف يقسم الضلع إلى نصفين.', explain: { kind: 'figure', figure: figMid, steps: [{ text: '$AM = 1/2 AB$', hl: ['AM', 'MB'] }, { text: '$AN = 1/2 AC$', hl: ['AN', 'NC'] }], result: '$AM/AB = AN/AC = 1/2$' } },
            { answer: 'يوازي', mark: 3, explain: { kind: 'figure', figure: figMid, steps: [{ text: 'النسبتان متساويتان، و $M$ و $N$ على الضلعين نفسيهما من $A$' }, { text: '$(MN) ∥ (BC)$', hl: ['MN', 'BC'] }] } },
            { answer: '$BC/2$', mark: 3, why: 'القطعة الواصلة بين منتصفي ضلعين تساوي نصف الضلع الثالثة.', explain: { kind: 'lines', lines: ['$MN/BC = AM/AB = 1/2$', '$MN = BC/2$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 26,
          q: 'القطعة المستقيمة الواصلة بين منتصفي ضلعين في مثلث:',
          options: [
            'توازي الضلع الثالثة وتساوي ضعف طولها',
            'توازي الضلع الثالثة وتساوي نصف طولها',
            'تعامد الضلع الثالثة',
            'توازي الضلع الثالثة وتساوي طولها',
          ],
          answer: 1,
          why: 'حسب مبرهنة مستقيم المنتصفين: القطعة المستقيمة الواصلة بين منتصفي ضلعين في مثلث توازي الضلع الثالثة وتساوي نصف طولها.',
          explain: {
            kind: 'figure',
            figure: figMid,
            steps: [
              { text: '$M$ و $N$ منتصفا $[AB]$ و $[AC]$', hl: ['M', 'N'] },
              { text: '$(MN) ∥ (BC)$', hl: ['MN', 'BC'] },
              { text: '$MN = BC/2$', hl: ['MN'] },
            ],
          },
        },
      ],
    },

    // ───────────────────────── اكتساب معارف ص 27 ─────────────────────────
    {
      title: 'اكتساب معارف: كيف نستدل على عدم توازي مستقيمين؟ وكيف نستعمل عكس مبرهنة النسب الثلاث؟',
      page: '27',
      hint: 'نحسب كل نسبة على حدتها ونقارن، ثم نتحقق من الترتيب ونكتب التعليل',
      items: [
        {
          kind: 'exercise',
          page: 27,
          figure: figNot,
          q: 'في الشكل المجاور، $AB = 35 cm$ و $AC = 52 cm$ و $AM = 11.9 cm$ و $AN = 18.2 cm$ . أثبت أن المستقيمين $(MN)$ و $(BC)$ غير متوازيين.',
          parts: [
            {
              q: 'أثبت أن $(MN)$ و $(BC)$ غير متوازيين.',
              steps: [
                {
                  q: '$AM/AB = $',
                  choices: ['$11.9/35 = 0.34$', '$11.9/52 = 0.23$', '$35/11.9 = 2.94$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: 'النسبة الأولى على المستقيم $(AB)$',
                  explain: { kind: 'lines', lines: ['$AM/AB = 11.9/35$', '$= 0.34$'] },
                },
                {
                  q: '$AN/AC = $',
                  choices: ['$18.2/35 = 0.52$', '$18.2/52 = 0.35$', '$52/18.2 = 2.86$'],
                  answer: 1,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AN/AC = 18.2/52$', '$= 0.35$'] },
                },
                {
                  q: 'نستنتج:',
                  choices: [
                    '$AM/AB = AN/AC$ ، إذن $(MN) ∥ (BC)$',
                    '$AM/AB ≠ AN/AC$ ، إذن $(MN)$ و $(BC)$ غير متوازيين',
                    'لا يمكن الحكم لأن النسبتين متقاربتان',
                  ],
                  answer: 1,
                  mark: 10,
                  tag: 'result',
                  why: 'لو كانا متوازيين لتساوت النسبتان حسب مبرهنة النسب الثلاث.',
                  explain: {
                    kind: 'figure',
                    figure: figNot,
                    steps: [
                      { text: '$0.34 ≠ 0.35$' },
                      { text: 'لو كان $(MN) ∥ (BC)$ لكان $AM/AB = AN/AC$', hl: ['MN', 'BC'] },
                    ],
                    result: '$(MN)$ و $(BC)$ غير متوازيين',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'tf',
          page: 27,
          q: 'إذا كان $AM/AB = 0.34$ و $AN/AC = 0.35$ يمكن أن يكون المستقيمان $(MN)$ و $(BC)$ متوازيين لأن الفرق صغير.',
          answer: false,
          why: 'النسبتان غير متساويتين، فالمستقيمان غير متوازيين مهما كان الفرق صغيراً.',
          explain: { kind: 'lines', lines: ['$0.34 ≠ 0.35$', '$AM/AB ≠ AN/AC$', '$(MN)$ و $(BC)$ غير متوازيين'] },
        },
        {
          kind: 'exercise',
          page: 27,
          figure: figUse,
          q: 'في الشكل المجاور، $AB = 5.4 cm$ و $AC = 9 cm$ و $AE = 7.5 cm$ و $AF = 12.5 cm$ . أثبت أن المستقيمين $(BE)$ و $(FC)$ متوازيان.',
          parts: [
            {
              q: 'أثبت أن $(BE) ∥ (FC)$',
              steps: [
                {
                  q: '$AB/AC = $',
                  choices: ['$5.4/9 = 0.6$', '$5.4/14.4 = 0.375$', '$9/5.4 = 1.67$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: 'نحسب كل نسبة على حدتها.',
                  explain: { kind: 'lines', lines: ['$AB/AC = 5.4/9$', '$= 0.6$'] },
                },
                {
                  q: '$AE/AF = $',
                  choices: ['$7.5/20 = 0.375$', '$7.5/12.5 = 0.6$', '$12.5/7.5 = 1.67$'],
                  answer: 1,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AE/AF = 7.5/12.5$', '$= 0.6$'] },
                },
                {
                  q: 'الترتيب:',
                  choices: [
                    'النقاط $A$ و $B$ و $C$ على $(BC)$ بترتيب مماثل لترتيب النقاط $A$ و $E$ و $F$ على $(EF)$',
                    'الترتيب غير مماثل لأن $B$ و $C$ في جهتين مختلفتين من $A$',
                    'الترتيب لا يهم في عكس المبرهنة',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$A$ بين $B$ و $C$ ، و $A$ بين $E$ و $F$',
                  explain: {
                    kind: 'figure',
                    figure: figUse,
                    steps: [
                      { text: '$A$ بين $B$ و $C$', hl: ['B', 'A', 'C'] },
                      { text: '$A$ بين $E$ و $F$', hl: ['E', 'F'] },
                    ],
                    result: 'الترتيب مماثل',
                  },
                },
                {
                  q: 'نستنتج:',
                  choices: [
                    '$AB/AC = AE/AF$ والترتيب مماثل، فحسب عكس مبرهنة النسب الثلاث $(BE) ∥ (FC)$',
                    '$AB/AC = AE/AF$ ، فحسب مبرهنة فيثاغورث $(BE) ∥ (FC)$',
                    '$AB/AC ≠ AE/AF$ ، إذن $(BE)$ و $(FC)$ غير متوازيين',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: {
                    kind: 'figure',
                    figure: figUse,
                    steps: [
                      { text: '$AB/AC = AE/AF = 0.6$' },
                      { text: 'عكس مبرهنة النسب الثلاث', hl: ['BE', 'FC'] },
                    ],
                    result: '$(BE) ∥ (FC)$',
                  },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 27,
          q: 'في الشكل المجاور $AB/AC = AE/AF = 0.6$ . اكبس على الشكل:',
          figure: figUse,
          tasks: [
            { q: 'نقطة تقاطع المستقيمين $(BC)$ و $(EF)$', answer: 'A', mark: 3, why: 'النسبتان $AB/AC$ و $AE/AF$ تبدآن من نقطة تقاطع المستقيمين.', result: 'نقطة التقاطع $A$' },
            { q: 'النقطة التي تقابل $B$ على المستقيم $(EF)$ في النسبتين', answer: 'E', mark: 3, why: '$B$ في بسط النسبة الأولى، و $E$ في بسط الثانية.', result: '$AB/AC = AE/AF$' },
            {
              q: 'المستقيم الذي يوازي $(FC)$',
              answer: 'BE',
              mark: 4,
              why: 'نصل النقطتين اللتين في البسطين: $B$ و $E$',
              result: '$(BE) ∥ (FC)$',
              explain: { kind: 'figure', figure: figUse, steps: [{ text: '$C$ و $F$ في المقامين', hl: ['FC'] }, { text: '$B$ و $E$ في البسطين', hl: ['BE'] }], result: '$(BE) ∥ (FC)$' },
            },
          ],
        },
        {
          kind: 'exercise',
          page: 27,
          exam: { year: 2020, q: 'التمرين الأول' },
          figure: fig2020,
          q: 'في الشكل المجاور المثلث $ACE$ فيه: $AB = 3.1$ ، $CB = 6.2$ و $AD = 2$ و $DE = 4$ و $BD = 3$ والمطلوب:\nاحسب النسبتين $AB/AC$ و $AD/AE$ واكتبهما بشكل كسرين مختزلين، واستنتج أنّ المستقيم $(BD)$ يوازي المستقيم $(CE)$ .',
          parts: [
            {
              q: 'احسب النسبتين واستنتج أن $(BD) ∥ (CE)$',
              steps: [
                {
                  q: '$AB/AC = $',
                  choices: ['$3.1/6.2 = 1/2$', '$3.1/9.3 = 1/3$', '$6.2/9.3 = 2/3$'],
                  answer: 1,
                  mark: 15,
                  tag: 'sub',
                  why: '$AC = AB + BC$ ، لا $CB$ وحدها.',
                  explain: { kind: 'figure', figure: fig2020, steps: [{ text: '$AC = 3.1 + 6.2 = 9.3$', hl: ['AB', 'BC'] }, { text: '$AB/AC = 3.1/9.3 = 1/3$' }] },
                },
                {
                  q: '$AD/AE = $',
                  choices: ['$2/4 = 1/2$', '$2/6 = 1/3$', '$4/6 = 2/3$'],
                  answer: 1,
                  mark: 15,
                  tag: 'sub',
                  explain: { kind: 'figure', figure: fig2020, steps: [{ text: '$AE = 2 + 4 = 6$', hl: ['AD', 'DE'] }, { text: '$AD/AE = 2/6 = 1/3$' }] },
                },
                {
                  q: 'المقارنة:',
                  choices: ['$AB/AC = AD/AE$', '$AB/AC ≠ AD/AE$', '$AB/AC = BD/AE$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'lines', lines: ['$AB/AC = 1/3$', '$AD/AE = 1/3$', '$AB/AC = AD/AE$'] },
                },
                {
                  q: 'التعليل:',
                  choices: [
                    'حسب عكس مبرهنة النسب الثلاث ( $B$ من $[AC]$ و $D$ من $[AE]$ ) يكون $(BD) ∥ (CE)$',
                    'حسب مبرهنة النسب الثلاث يكون $(BD) ∥ (CE)$',
                    'لأن $BD = 3$ و $CE = 9$',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: 'استنتاج التوازي من تساوي النسبتين هو العكس، لا المبرهنة نفسها.',
                  explain: { kind: 'figure', figure: fig2020, steps: [{ text: 'النسبتان متساويتان، و $B$ و $D$ على الضلعين من جهة $A$', hl: ['B', 'D'] }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['BD', 'CE'] }], result: '$(BD) ∥ (CE)$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 27,
          exam: { year: 2023, q: 'التمرين الخامس' },
          figure: fig2023,
          q: 'في الشكل المرسوم جانباً: $ABC$ مثلث فيه $M$ و $N$ نقطتان من $[AB]$ و $[AC]$ على الترتيب بحيث: $NA = 21/8$ ، $CN = 19/8$ ، $MA = 2.1$ ، $MB = 1.9$ ، $CB = 3$ .\nأثبت أنّ $(CB) ∥ (MN)$ .',
          parts: [
            {
              q: 'أثبت أنّ $(CB) ∥ (MN)$',
              steps: [
                {
                  q: 'النسبة الأولى $AM/AB = $',
                  choices: ['$2.1/1.9$', '$2.1/4 = 21/40$', '$1.9/4 = 19/40$'],
                  answer: 1,
                  mark: 15,
                  tag: 'sub',
                  why: '$AB = AM + MB = 2.1 + 1.9 = 4$',
                  explain: { kind: 'figure', figure: fig2023, steps: [{ text: '$AB = 2.1 + 1.9 = 4$', hl: ['MA', 'BM'] }, { text: '$AM/AB = 2.1/4 = 21/40$' }] },
                },
                {
                  q: 'النسبة الثانية $AN/AC = $',
                  choices: ['$(21/8)/5 = 21/40$', '$(21/8)/(19/8) = 21/19$', '$(19/8)/5 = 19/40$'],
                  answer: 0,
                  mark: 15,
                  tag: 'sub',
                  why: '$AC = 21/8 + 19/8 = 40/8 = 5$',
                  explain: { kind: 'figure', figure: fig2023, steps: [{ text: '$AC = 21/8 + 19/8 = 40/8 = 5$', hl: ['NA', 'CN'] }, { text: '$AN/AC = 21/8 × 1/5 = 21/40$' }] },
                },
                {
                  q: 'التناسب:',
                  choices: ['$AM/AB = AN/AC$', '$AM/AB ≠ AN/AC$', '$AM/MB = AN/AC$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'lines', lines: ['$AM/AB = 21/40$', '$AN/AC = 21/40$', '$AM/AB = AN/AC$'] },
                },
                {
                  q: 'التعليل:',
                  choices: [
                    'حسب عكس مبرهنة فيثاغورث',
                    'حسب عكس مبرهنة النسب الثلاث ( $M$ من $[AB]$ و $N$ من $[AC]$ ) يكون $(CB) ∥ (MN)$',
                    'لأن المثلث $ABC$ قائم في $B$',
                  ],
                  answer: 1,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: fig2023, steps: [{ text: 'النسبتان متساويتان والترتيب مماثل', hl: ['M', 'N'] }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['MN', 'CB'] }], result: '$(CB) ∥ (MN)$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 27,
          exam: { year: 2019, q: 'التمرين الرابع (حماة)' },
          figure: fig2019,
          q: 'في الشكل المجاور: $AE = 15$ و $AD = 10.8$ ، $AB = 25$ و $AC = 18$ والمطلوب: أثبت أن $ED ∥ CB$ .',
          parts: [
            {
              q: 'أثبت أن $(ED) ∥ (CB)$',
              steps: [
                {
                  q: '$AD/AC = $',
                  choices: ['$10.8/18 = 0.6$', '$10.8/25 = 0.432$', '$18/10.8 = 1.67$'],
                  answer: 0,
                  mark: 15,
                  tag: 'sub',
                  why: '$D$ و $C$ على المستقيم نفسه $(CD)$',
                  explain: { kind: 'lines', lines: ['$AD/AC = 10.8/18$', '$= 0.6$'] },
                },
                {
                  q: '$AE/AB = $',
                  choices: ['$15/18 = 0.83$', '$15/25 = 0.6$', '$25/15 = 1.67$'],
                  answer: 1,
                  mark: 15,
                  tag: 'sub',
                  why: '$E$ و $B$ على المستقيم نفسه $(BE)$',
                  explain: { kind: 'lines', lines: ['$AE/AB = 15/25$', '$= 0.6$'] },
                },
                {
                  q: 'الترتيب:',
                  choices: [
                    '$A$ بين $D$ و $C$ ، و $A$ بين $E$ و $B$ : الترتيب مماثل',
                    '$D$ بين $A$ و $C$ : الترتيب غير مماثل',
                    'الترتيب غير مماثل لأن الشكل «فراشة»',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: fig2019, steps: [{ text: '$A$ بين $D$ و $C$', hl: ['D', 'A', 'C'] }, { text: '$A$ بين $E$ و $B$', hl: ['E', 'B'] }], result: 'الترتيب مماثل' },
                },
                {
                  q: 'نستنتج:',
                  choices: [
                    '$AD/AC = AE/AB$ ، فحسب عكس مبرهنة النسب الثلاث $(ED) ∥ (CB)$',
                    '$AD/AC ≠ AE/AB$ ، إذن $(ED)$ و $(CB)$ غير متوازيين',
                    '$AD/AC = AE/AB$ ، إذن $(DC) ∥ (EB)$',
                  ],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  explain: { kind: 'figure', figure: fig2019, steps: [{ text: '$AD/AC = AE/AB = 0.6$' }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['DE', 'CB'] }], result: '$(ED) ∥ (CB)$' },
                },
              ],
            },
          ],
        },
      ],
    },

    // ───────────────────────── تحقّق من فهمك ص 27 ─────────────────────────
    {
      title: 'تحقّق من فهمك',
      page: '27',
      hint: 'نسبتان ثم ترتيب ثم تعليل؛ وفي متوازي الأضلاع: القطران ينصّف كل منهما الآخر',
      items: [
        {
          kind: 'exercise',
          page: 27,
          figure: figCheck1,
          q: 'المستقيمان $(BI)$ و $(CJ)$ متقاطعان في $A$ ، و $AB = 4 cm$ و $AI = 1.5 cm$ و $AC = 1.6 cm$ و $AJ = 0.6 cm$ . هل المستقيمان $(IJ)$ و $(BC)$ متوازيان؟ اشرح.',
          parts: [
            {
              q: 'هل $(IJ) ∥ (BC)$ ؟',
              steps: [
                {
                  q: '$AI/AB = $',
                  choices: ['$1.5/4 = 0.375$', '$1.5/2.5 = 0.6$', '$4/1.5 = 2.67$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AI/AB = 1.5/4$', '$= 0.375$'] },
                },
                {
                  q: '$AJ/AC = $',
                  choices: ['$0.6/1 = 0.6$', '$0.6/1.6 = 0.375$', '$1.6/0.6 = 2.67$'],
                  answer: 1,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AJ/AC = 0.6/1.6$', '$= 0.375$'] },
                },
                {
                  q: 'الجواب:',
                  choices: [
                    'نعم، $AI/AB = AJ/AC$ و $I$ من $[AB]$ و $J$ من $[AC]$ ، فحسب عكس مبرهنة النسب الثلاث $(IJ) ∥ (BC)$',
                    'لا، لأن $AI ≠ AJ$',
                    'لا، لأن $AB ≠ AC$',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'المقارنة بين النسبتين لا بين الأطوال.',
                  explain: { kind: 'figure', figure: figCheck1, steps: [{ text: '$AI/AB = AJ/AC = 0.375$' }, { text: '$I$ بين $A$ و $B$ ، و $J$ بين $A$ و $C$', hl: ['I', 'J'] }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['IJ', 'BC'] }], result: '$(IJ) ∥ (BC)$' },
                },
              ],
            },
          ],
        },
        {
          kind: 'pick',
          page: 27,
          q: 'قطرا متوازي الأضلاع $ABCD$ متقاطعان في $O$ ، و $M$ منتصف $[BC]$ . اكبس على الشكل:',
          figure: figPar,
          tasks: [
            {
              q: 'النقطة التي هي منتصف $[BD]$',
              answer: 'O',
              mark: 5,
              why: 'قطرا متوازي الأضلاع ينصّف كل منهما الآخر.',
              result: '$O$ منتصف $[BD]$',
              explain: { kind: 'figure', figure: figPar, steps: [{ text: 'قطرا متوازي الأضلاع ينصّف كل منهما الآخر', hl: ['AC', 'BD'] }, { text: 'إذن $O$ منتصف $[BD]$', hl: ['O'] }] },
            },
            {
              q: 'في المثلث $BCD$ : الضلع الذي يوازي $(OM)$',
              answer: 'DC',
              mark: 5,
              why: 'القطعة الواصلة بين منتصفي ضلعين توازي الضلع الثالثة.',
              result: '$(OM) ∥ (DC)$ و $OM = DC/2$',
              explain: { kind: 'figure', figure: figPar, steps: [{ text: '$O$ منتصف $[BD]$ و $M$ منتصف $[BC]$', hl: ['O', 'M'] }, { text: 'الضلع الثالثة في المثلث $BCD$ هي $[DC]$', hl: ['DC'] }, { text: '$(OM) ∥ (DC)$', hl: ['OM', 'DC'] }] },
            },
          ],
        },
        {
          kind: 'mcq',
          page: 27,
          figure: figPar,
          q: 'قطرا متوازي الأضلاع $ABCD$ متقاطعان في $O$ ، و $M$ منتصف $[BC]$ . ماذا تقول عن المستقيمين $(OM)$ و $(DC)$ ؟',
          options: ['متعامدان', 'متقاطعان في $C$', 'متوازيان', 'لا يمكن الحكم'],
          answer: 2,
          why: 'في المثلث $BCD$ : $O$ منتصف $[BD]$ و $M$ منتصف $[BC]$',
          explain: {
            kind: 'figure',
            figure: figPar,
            steps: [
              { text: '$O$ منتصف $[BD]$ (قطرا متوازي الأضلاع)', hl: ['O'] },
              { text: '$M$ منتصف $[BC]$', hl: ['M'] },
              { text: 'مبرهنة مستقيم المنتصفين في المثلث $BCD$', hl: ['OM', 'DC'] },
            ],
            result: '$(OM) ∥ (DC)$',
          },
        },
      ],
    },

    // ───────────────────────── تدرّب ص 28 ─────────────────────────
    {
      title: 'تدرّب',
      page: '28',
      hint: 'النقطة المشتركة في البسط والمقام، والنقاط المتقابلة بالترتيب نفسه',
      items: [
        {
          kind: 'exercise',
          page: 28,
          figure: figL,
          q: 'المستقيمان $(JU)$ و $(KO)$ متقاطعان في $L$ ، و $LJ = 5 cm$ و $LU = 8 cm$ و $LK = 7.5 cm$ و $LO = 12 cm$ .\nاكتب قيمة كل من النسبتين $LU/LJ$ و $LO/LK$',
          parts: [
            {
              q: 'اكتب قيمة كل من النسبتين.',
              steps: [
                {
                  q: '$LU/LJ = $',
                  choices: ['$8/5 = 1.6$', '$5/8 = 0.625$', '$8/13 = 0.62$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$LU/LJ = 8/5$', '$= 1.6$'] },
                },
                {
                  q: '$LO/LK = $',
                  choices: ['$7.5/12 = 0.625$', '$12/7.5 = 1.6$', '$12/19.5 = 0.62$'],
                  answer: 1,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$LO/LK = 12/7.5$', '$= 1.6$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'complete',
          page: 28,
          figure: figL,
          q: 'انسخ وأكمل:',
          lines: [
            ['① «النقاط $J$ و $L$ و $U$ على المستقيم $(JU)$ منسجمة بالترتيب مع النقاط ', { blank: 0 }, ' و ', { blank: 1 }, ' و ', { blank: 2 }, ' على المستقيم ', { blank: 3 }, '»'],
            ['② «$LO/LK = $', { blank: 4 }, ' ، إذن حسب ', { blank: 5 }, ' يكون المستقيمان $(JK)$ و $(OU)$ ', { blank: 6 }, '»'],
          ],
          tiles: ['$K$', '$L$', '$O$', '$(KO)$', '$(JK)$', '$LU/LJ$', '$LJ/LU$', 'عكس مبرهنة النسب الثلاث', 'مبرهنة فيثاغورث', 'متوازيين', 'متقاطعين'],
          blanks: [
            { answer: '$K$', mark: 2, why: '$J$ و $K$ في جهة واحدة من $L$', explain: { kind: 'figure', figure: figL, steps: [{ text: '$J$ تقابل $K$', hl: ['J', 'K'] }] } },
            { answer: '$L$', mark: 1, why: '$L$ النقطة المشتركة.', explain: { kind: 'figure', figure: figL, steps: [{ text: 'نقطة التقاطع $L$', hl: ['L'] }] } },
            { answer: '$O$', mark: 2, why: '$U$ و $O$ في الجهة الأخرى من $L$', explain: { kind: 'figure', figure: figL, steps: [{ text: '$U$ تقابل $O$', hl: ['U', 'O'] }] } },
            { answer: '$(KO)$', mark: 1, explain: { kind: 'figure', figure: figL, steps: [{ text: '$K$ و $L$ و $O$ على $(KO)$', hl: ['KL', 'LO'] }] } },
            { answer: '$LU/LJ$', mark: 2, why: 'كلتاهما تساوي $1.6$', explain: { kind: 'lines', lines: ['$LO/LK = 12/7.5 = 1.6$', '$LU/LJ = 8/5 = 1.6$', '$LO/LK = LU/LJ$'] } },
            { answer: 'عكس مبرهنة النسب الثلاث', mark: 1, explain: { kind: 'lines', lines: ['نسبتان متساويتان + ترتيب مماثل', 'عكس مبرهنة النسب الثلاث'] } },
            { answer: 'متوازيين', mark: 1, explain: { kind: 'figure', figure: figL, steps: [{ text: '$(JK) ∥ (OU)$', hl: ['JK', 'OU'] }] } },
          ],
        },
        {
          kind: 'exercise',
          page: 28,
          figure: figTrap,
          q: 'قطرا الرباعي $ABCD$ متقاطعان في $O$ ، ونعلم أنّ: $OA = 6.5 cm$ و $OB = 5 cm$ و $OC = 9.1 cm$ و $OD = 7 cm$ . أثبت أنّ الرباعي $ABCD$ شبه منحرف.',
          parts: [
            {
              q: 'أثبت أنّ $ABCD$ شبه منحرف.',
              steps: [
                {
                  q: '$OA/OC = $',
                  choices: ['$6.5/9.1 = 5/7$', '$6.5/5 = 13/10$', '$9.1/6.5 = 7/5$ وهي لا تفيد'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  why: '$A$ و $C$ على القطر $(AC)$',
                  explain: { kind: 'lines', lines: ['$OA/OC = 6.5/9.1 = 65/91$', '$= (13 × 5)/(13 × 7) = 5/7$'] },
                },
                {
                  q: '$OB/OD = $',
                  choices: ['$5/9.1$', '$5/7$', '$7/6.5$'],
                  answer: 1,
                  mark: 10,
                  tag: 'sub',
                  why: '$B$ و $D$ على القطر $(BD)$',
                  explain: { kind: 'lines', lines: ['$OB/OD = 5/7$'] },
                },
                {
                  q: 'نستنتج:',
                  choices: [
                    '$OA/OC = OB/OD$ والترتيب مماثل، فحسب عكس مبرهنة النسب الثلاث $(AB) ∥ (DC)$',
                    '$OA/OC = OB/OD$ ، إذن $(AD) ∥ (BC)$',
                    '$OA/OC ≠ OB/OD$ ، إذن لا يوجد ضلعان متوازيان',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'method',
                  why: '$A$ و $B$ في البسطين، و $C$ و $D$ في المقامين.',
                  explain: {
                    kind: 'figure',
                    figure: figTrap,
                    steps: [
                      { text: '$O$ بين $A$ و $C$ ، و $O$ بين $B$ و $D$ : الترتيب مماثل', hl: ['O'] },
                      { text: '$A$ و $B$ في البسطين', hl: ['AB'] },
                      { text: '$C$ و $D$ في المقامين', hl: ['CD'] },
                    ],
                    result: '$(AB) ∥ (DC)$',
                  },
                },
                {
                  q: 'إذن:',
                  choices: ['$ABCD$ شبه منحرف لأن فيه ضلعين متوازيين $(AB)$ و $(DC)$', '$ABCD$ متوازي أضلاع', '$ABCD$ مستطيل'],
                  answer: 0,
                  mark: 5,
                  tag: 'result',
                  why: '$(AD)$ و $(BC)$ غير متوازيين لأن $AB ≠ DC$',
                  explain: { kind: 'figure', figure: figTrap, steps: [{ text: '$(AB) ∥ (DC)$', hl: ['AB', 'CD'] }], result: '$ABCD$ شبه منحرف' },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 28,
          figure: figTri,
          q: 'انظر إلى الشكل المجاور وأجب: $AB = 14 cm$ و $AD = 21 cm$ و $AE = 33 cm$ و $CE = 11 cm$',
          parts: [
            {
              q: '1. احسب النسبتين $AB/AD$ و $AC/AE$ واكتبهما بشكل كسرين مختزلين.',
              steps: [
                {
                  q: '$AB/AD = $',
                  choices: ['$14/21 = 2/3$', '$14/35 = 2/5$', '$21/14 = 3/2$'],
                  answer: 0,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AB/AD = 14/21$', '$= (7 × 2)/(7 × 3) = 2/3$'] },
                },
                {
                  q: '$AC = $',
                  choices: ['$33 − 11 = 22$', '$33 + 11 = 44$', '$11$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'figure', figure: figTri, steps: [{ text: '$AC = AE − CE$', hl: ['AC', 'CE'] }, { text: '$AC = 33 − 11 = 22$' }] },
                },
                {
                  q: '$AC/AE = $',
                  choices: ['$11/33 = 1/3$', '$22/33 = 2/3$', '$22/11 = 2$'],
                  answer: 1,
                  mark: 10,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$AC/AE = 22/33$', '$= (11 × 2)/(11 × 3) = 2/3$'] },
                },
              ],
            },
            {
              q: '2. استنتج أنّ المستقيمين $(BC)$ و $(DE)$ متوازيان.',
              steps: [
                {
                  q: 'نستنتج:',
                  choices: [
                    '$AB/AD = AC/AE$ و $B$ من $[AD]$ و $C$ من $[AE]$ ، فحسب عكس مبرهنة النسب الثلاث $(BC) ∥ (DE)$',
                    '$AB/AD = AC/AE$ ، فحسب مبرهنة النسب الثلاث $BC = DE$',
                    '$AB/AD ≠ AC/AE$ ، إذن $(BC)$ و $(DE)$ غير متوازيين',
                  ],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'figure', figure: figTri, steps: [{ text: '$AB/AD = AC/AE = 2/3$' }, { text: '$B$ بين $A$ و $D$ ، و $C$ بين $A$ و $E$', hl: ['B', 'C'] }, { text: 'عكس مبرهنة النسب الثلاث', hl: ['BC', 'DE'] }], result: '$(BC) ∥ (DE)$' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
