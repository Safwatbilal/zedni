import type { LessonContent } from '../types'

const YES_NO = ['نعم', 'لا']

// الجبر، الوحدة الأولى، الدرس 3: كسور مختزلة (ص 14 – 16).
export const alg_1_3: LessonContent = {
  id: 'alg-1-3',
  title: 'كسور مختزلة',
  pages: '14 – 16',
  unitKey: 'algebra-1',
  rules: {
    page: '14 – 15',
    lines: [
      '«a/b كسر مختزل» يعني أنّ a و b أوليان فيما بينهما، والكسر المختزل لا يقبل الاختصار.',
      'بقسمة البسط والمقام على GCD(a, b) نحصل على كسر مختزل بخطوة واحدة.',
      'نوجد الـ GCD بقابلية القسمة، أو بالطرح المتتالي، أو بخوارزمية إقليدس.',
    ],
  },
  sections: [
    {
      title: 'اختصار الكسر إلى أبسط صيغة',
      page: '14',
      hint: 'اختصارات متتالية، ثم بالـ GCD',
      items: [
        {
          kind: 'complete',
          page: 14,
          q: 'اختصر إلى أبسط صيغة:',
          lines: [
            ['$21/18 = $', { blank: 0 }],
            ['$15/45 = $', { blank: 1 }],
            ['$60/40 = $', { blank: 2 }],
            ['$18/63 = $', { blank: 3 }],
          ],
          tiles: ['$7/6$', '$1/3$', '$3/2$', '$2/7$', '$5/15$', '$6/4$'],
          blanks: [
            { answer: '$7/6$', mark: 5, why: 'نقسم على $3$', explain: { kind: 'reduce', n: 21, d: 18 } },
            { answer: '$1/3$', mark: 5, why: '$5/15$ ما زال يقبل الاختصار على $5$', explain: { kind: 'reduce', n: 15, d: 45 } },
            { answer: '$3/2$', mark: 5, why: '$6/4$ ما زال يقبل الاختصار على $2$', explain: { kind: 'reduce', n: 60, d: 40 } },
            { answer: '$2/7$', mark: 5, why: 'نقسم على $9$', explain: { kind: 'reduce', n: 18, d: 63 } },
          ],
        },
        {
          kind: 'exercise',
          page: 14,
          q: 'ليكن الكسر $F = 1595/2639$',
          parts: [
            {
              q: 'هل تفيد قابلية القسمة على $2$ أو $3$ أو $5$ في اختصاره؟',
              steps: [
                {
                  q: 'هل تفيد؟',
                  choices: YES_NO,
                  answer: 1,
                  mark: 10,
                  why: '$2639$ لا يقبل القسمة على $2$ ولا $3$ ولا $5$',
                  explain: { kind: 'lines', lines: ['$2639$ فردي ← لا يقبل القسمة على $2$', 'مجموع أرقامه $20$ ← لا يقبل القسمة على $3$', 'آحاده $9$ ← لا يقبل القسمة على $5$'] },
                },
              ],
            },
            {
              q: 'أوجد $GCD(1595, 2639)$ واستنتج أبسط صيغة للكسر $F$',
              steps: [
                { q: '$GCD(1595, 2639) =$', choices: ['$29$', '$11$', '$5$'], answer: 0, mark: 15, tag: 'method', explain: { kind: 'euclid', a: 2639, b: 1595 } },
                { q: '$F =$', choices: ['$55/91$', '$319/527$', '$5/7$'], answer: 0, mark: 10, tag: 'result', why: '$1595 = 29 × 55$ و $2639 = 29 × 91$', explain: { kind: 'reduce', n: 1595, d: 2639 } },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'الكسر المختزل',
      page: '14 – 15',
      hint: 'مختزل أم يقبل الاختصار؟',
      items: [
        {
          kind: 'mcq',
          page: 14,
          q: '«$a/b$ كسر مختزل» يعني أنّ $a$ و $b$:',
          options: ['أوليان فيما بينهما', 'عددان زوجيان', 'متساويان'],
          answer: 0,
          explain: { kind: 'divisors', a: 8, b: 15 },
        },
        {
          kind: 'tf',
          page: 14,
          q: '$8/15$ كسر مختزل.',
          answer: true,
          why: '$GCD(8, 15) = 1$',
          explain: { kind: 'divisors', a: 8, b: 15 },
        },
        {
          kind: 'tf',
          page: 14,
          exam: { year: 2020, q: 'س2' },
          q: 'الكسر $45/63$ هو كسر مختزل.',
          answer: false,
          why: '$45$ و $63$ يقبلان القسمة على $9$',
          explain: { kind: 'reduce', n: 45, d: 63 },
        },
        {
          kind: 'mcq',
          page: 14,
          exam: { year: 2021, q: 'س1' },
          q: 'الكسر المختزل فيما يأتي هو:',
          options: ['$3/101$', '$6/111$', '$3/102$'],
          answer: 0,
          why: '$6/111$ يقبل القسمة على $3$ ، و $3/102$ كذلك.',
          explain: { kind: 'divisors', a: 3, b: 101 },
        },
        {
          kind: 'mcq',
          page: 14,
          exam: { year: 2019, q: 'س1' },
          q: 'أحد الكسور التالية كسر مختزل هو:',
          options: ['$11/33$', '$15/33$', '$11/31$'],
          answer: 2,
          explain: { kind: 'divisors', a: 11, b: 31 },
        },
        {
          kind: 'mcq',
          page: 15,
          exam: { year: 2018, q: 'س1' },
          q: 'الكسر المختزل للكسر $121/77$ هو:',
          options: ['$11/3$', '$11/7$', '$22/7$'],
          answer: 1,
          explain: { kind: 'reduce', n: 121, d: 77 },
        },
      ],
    },
    {
      title: 'كيف نختزل كسراً؟',
      page: '15',
      hint: 'بالـ GCD بخطوة واحدة',
      items: [
        {
          kind: 'exercise',
          page: 15,
          q: 'اختزل الكسر $693/154$',
          parts: [
            {
              q: 'بخوارزمية الطرح المتتالي أوجد الـ GCD، ثم اختزل.',
              steps: [
                { q: '$GCD(693, 154) =$', choices: ['$77$', '$7$', '$11$'], answer: 0, mark: 10, tag: 'method', explain: { kind: 'subtract', a: 693, b: 154 } },
                { q: '$693 = 77 × …$', choices: ['$9$', '$8$', '$7$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'reduce', n: 693, d: 154 } },
                { q: '$154 = 77 × …$', choices: ['$2$', '$3$', '$7$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'reduce', n: 693, d: 154 } },
                { q: '$693/154 =$', choices: ['$9/2$', '$99/22$', '$7/2$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'reduce', n: 693, d: 154 } },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 15,
          exam: { year: 2022, q: 'س1' },
          q: 'الكسر المختزل المساوي للكسر $130/520$ هو:',
          options: ['$1/4$', '$1/2$', '$1/8$'],
          answer: 0,
          explain: { kind: 'reduce', n: 130, d: 520 },
        },
        {
          kind: 'mcq',
          page: 15,
          exam: { year: 2019, q: 'س1' },
          q: 'الكسر المختزل للكسر $171/243$ هو:',
          options: ['$38/54$', '$57/81$', '$19/27$'],
          answer: 2,
          why: '$38/54$ و $57/81$ يساويانه لكنهما ليسا مختزلين.',
          explain: { kind: 'reduce', n: 171, d: 243 },
        },
        {
          kind: 'mcq',
          page: 15,
          exam: { year: 2019, q: 'س1' },
          q: 'الشكل المختزل للكسر $153/324$ هو:',
          options: ['$102/216$', '$17/36$', '$51/108$'],
          answer: 1,
          explain: { kind: 'reduce', n: 153, d: 324 },
        },
        {
          kind: 'mcq',
          page: 15,
          exam: { year: 2019, q: 'س1' },
          q: 'الكسر المختزل للكسر $105/315$ هو:',
          options: ['$15/45$', '$21/72$', '$1/3$'],
          answer: 2,
          explain: { kind: 'reduce', n: 105, d: 315 },
        },
        {
          kind: 'mcq',
          page: 15,
          q: 'الكسر المختزل للكسر $10165/3745$ هو:',
          options: ['$19/7$', '$2033/749$', '$7/19$'],
          answer: 0,
          why: '$GCD(10165, 3745) = 535$',
          explain: { kind: 'reduce', n: 10165, d: 3745 },
        },
      ],
    },
    {
      title: 'تحقّق من فهمك',
      page: '16',
      hint: 'مختزل أم لا؟',
      items: [
        { kind: 'tf', page: 16, q: '$28/32$ كسر مختزل.', answer: false, why: 'يقبل القسمة على $4$', explain: { kind: 'reduce', n: 28, d: 32 } },
        { kind: 'tf', page: 16, q: '$10/7$ كسر مختزل.', answer: true, explain: { kind: 'divisors', a: 10, b: 7 } },
        { kind: 'tf', page: 16, q: '$33/72$ كسر مختزل.', answer: false, why: 'يقبل القسمة على $3$', explain: { kind: 'reduce', n: 33, d: 72 } },
        {
          kind: 'complete',
          page: 16,
          q: 'إذا كان $GCD(312, 546) = 78$ فأكمل:',
          lines: [['$312/546 = $', { blank: 0 }]],
          tiles: ['$4/7$', '$7/4$', '$2/3$', '$39/68$'],
          blanks: [{ answer: '$4/7$', mark: 10, why: '$312 = 78 × 4$ و $546 = 78 × 7$', explain: { kind: 'reduce', n: 312, d: 546 } }],
        },
      ],
    },
    {
      title: 'تدرّب',
      page: '16',
      hint: 'تمارين بدرجات السلّم',
      items: [
        {
          kind: 'exercise',
          page: 16,
          q: 'ليكن:\n$A = 117/63$\n$B = (3 − 3/2) ÷ (−8/7)$',
          parts: [
            {
              q: 'اكتب $A$ كسراً مختزلاً.',
              steps: [
                { q: '$GCD(117, 63) =$', choices: ['$9$', '$3$', '$7$'], answer: 0, mark: 5, tag: 'method', explain: { kind: 'euclid', a: 117, b: 63 } },
                { q: '$A =$', choices: ['$13/7$', '$39/21$', '$9/7$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'reduce', n: 117, d: 63 } },
              ],
            },
            {
              q: 'اكتب $B$ كسراً مختزلاً.',
              steps: [
                { q: '$3 − 3/2 =$', choices: ['$3/2$', '$0$', '$1/2$'], answer: 0, mark: 5, tag: 'method', explain: { kind: 'lines', lines: ['$3 = 6/2$', '$6/2 − 3/2 = 3/2$'] } },
                {
                  q: '$B =$',
                  choices: ['$−21/16$', '$−12/7$', '$21/16$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'القسمة على كسر = الضرب بمقلوبه.',
                  explain: { kind: 'lines', lines: ['$B = 3/2 ÷ (−8/7)$', '$= 3/2 × (−7/8)$', '$= −21/16$'] },
                },
              ],
            },
            {
              q: 'احسب $A − B$',
              steps: [
                {
                  q: '$A − B =$',
                  choices: ['$355/112$', '$−8/9$', '$61/112$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$13/7 − (−21/16) = 13/7 + 21/16$', '$= 208/112 + 147/112$', '$= 355/112$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 16,
          q: 'ليكن الكسر $228/144$',
          parts: [
            {
              q: 'اشرح لماذا يقبل الاختصار، ثم اختزله.',
              steps: [
                {
                  q: 'يقبل الاختصار لأنّ:',
                  choices: ['البسط والمقام زوجيان', 'البسط أكبر من المقام', 'المقام مربع'],
                  answer: 0,
                  mark: 10,
                  explain: { kind: 'lines', lines: ['$228 = 2 × 114$', '$144 = 2 × 72$', '$2$ قاسم مشترك ← الكسر غير مختزل'] },
                },
                { q: '$GCD(228, 144) =$', choices: ['$12$', '$4$', '$6$'], answer: 0, mark: 5, tag: 'method', explain: { kind: 'euclid', a: 228, b: 144 } },
                { q: '$228/144 =$', choices: ['$19/12$', '$57/36$', '$114/72$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'reduce', n: 228, d: 144 } },
              ],
            },
          ],
        },
        {
          kind: 'complete',
          page: 24,
          q: 'اكتب كسراً مختزلاً:',
          lines: [
            ['$90/126 = $', { blank: 0 }],
            ['$495/270 = $', { blank: 1 }],
            ['$168/264 = $', { blank: 2 }],
          ],
          tiles: ['$5/7$', '$11/6$', '$7/11$', '$15/21$', '$6/11$', '$14/22$'],
          blanks: [
            { answer: '$5/7$', mark: 5, explain: { kind: 'reduce', n: 90, d: 126 } },
            { answer: '$11/6$', mark: 5, explain: { kind: 'reduce', n: 495, d: 270 } },
            { answer: '$7/11$', mark: 5, explain: { kind: 'reduce', n: 168, d: 264 } },
          ],
        },
      ],
    },
  ],
}
