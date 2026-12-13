import type { LessonContent } from '../types'

// الجبر، الوحدة الثانية: تمرينات ومسائل (ص 38 – 41).
// البنود اللي بملاحظات الكتاب عليها «(؟)» (أرقامها مو أكيدة) ما انحطت.
// «إجابة صحيحة واحدة على الأقل» (تمرين 2) صارت عبارات صح/غلط.
export const alg_2_ex: LessonContent = {
  id: 'alg-2-ex',
  title: 'تمرينات ومسائل الوحدة الثانية',
  pages: '38 – 41',
  unitKey: 'algebra-2',
  rules: {
    page: '30 – 35',
    lines: [
      '$aᵐ × aⁿ = aᵐ⁺ⁿ$ ، $aᵐ / aⁿ = aᵐ⁻ⁿ$ ، $(aᵐ)ⁿ = aᵐⁿ$ ، $a⁻ⁿ = 1/aⁿ$ (ص 30)',
      '$(a × b)ⁿ = aⁿ × bⁿ$ و $(a/b)ⁿ = aⁿ/bⁿ$ (ص 30)',
      '$k(a + b) = ka + kb$ و $(a + b)(c + d) = ac + ad + bc + bd$ (ص 32)',
      '$(a + b)² = a² + 2ab + b²$ و $(a − b)² = a² − 2ab + b²$ (ص 35)',
      '$(a + b)(a − b) = a² − b²$ ، وتُقرأ المطابقات من اليمين إلى اليسار للتحليل (ص 35)',
    ],
  },
  sections: [
    {
      title: 'اختر الإجابة الصحيحة',
      page: '38',
      hint: 'تمرين 1',
      items: [
        {
          kind: 'mcq',
          page: 38,
          q: 'مِثلا $2⁵$ (أي $2 × 2⁵$) يساوي:',
          options: ['$4⁵$', '$2⁶$', '$2¹⁰$'],
          answer: 1,
          why: '$2 × 2⁵ = 2¹ × 2⁵ = 2⁶$',
          explain: { kind: 'lines', lines: ['$2 × 2⁵ = 2¹ × 2⁵$', '$= 2¹⁺⁵$', '$= 2⁶$'] },
        },
        {
          kind: 'mcq',
          page: 38,
          q: '$((2/3)x)²$ يساوي:',
          options: ['$(2/3)x²$', '$(4/9)x²$', '$(4/6)x²$'],
          answer: 1,
          why: 'نربّع البسط والمقام والمجهول كلاً على حدة.',
          explain: { kind: 'lines', lines: ['$((2/3)x)² = (2/3)² × x²$', '$(2/3)² = 2²/3² = 4/9$', '$= (4/9)x²$'] },
        },
        {
          kind: 'mcq',
          page: 38,
          q: '$(√5 − √3)²$ هو عدد:',
          options: ['صحيح', 'عادي غير صحيح', 'غير عادي'],
          answer: 2,
          why: '$(√5 − √3)² = 8 − 2√15$ ، و $√15$ غير عادي.',
          explain: { kind: 'lines', lines: ['$(√5)² − 2 × √5 × √3 + (√3)²$', '$= 5 − 2√15 + 3$', '$= 8 − 2√15$ عدد غير عادي'] },
        },
        {
          kind: 'mcq',
          page: 38,
          q: '$(4x − 5)²$ يساوي:',
          options: ['$16x² − 40x + 25$', '$16x² + 20x + 25$', '$4x² + 40x + 25$'],
          answer: 0,
          why: 'مربع فرق: $a = 4x$ و $b = 5$ ، والحد الأوسط $−2ab = −40x$',
          explain: { kind: 'identity', id: 'diff', a: '$4x$', b: '$5$', terms: ['$16x²$', '$40x$', '$25$'] },
        },
        {
          kind: 'mcq',
          page: 38,
          q: '$(5 − 3t)(5 + 3t)$ يساوي:',
          options: ['$15 − 9t²$', '$25 − 9t²$', '$25 + 9t²$'],
          answer: 1,
          why: 'فرق مربعين: $5² − (3t)² = 25 − 9t²$',
          explain: { kind: 'identity', id: 'product', a: '$5$', b: '$3t$', terms: ['$25$', '$9t²$'] },
        },
        {
          kind: 'mcq',
          page: 38,
          q: '$9y² − 30y + 25$ يساوي:',
          options: ['$(3y + 5)²$', '$(16y − 5)²$', '$(3y − 5)²$'],
          answer: 2,
          why: '$9y² = (3y)²$ و $25 = 5²$ ، والحد الأوسط سالب $−2 × 3y × 5 = −30y$',
          explain: { kind: 'identity', id: 'diff', a: '$3y$', b: '$5$', terms: ['$9y²$', '$30y$', '$25$'] },
        },
        {
          kind: 'mcq',
          page: 38,
          q: '$9/25 − (1/4)x²$ يساوي:',
          options: ['$(3/5 − (1/2)x)²$', '$(3/5 − (1/2)x)(3/5 + (1/2)x)$', '$((1/2)x − 3/5)(3/5 + (1/2)x)$'],
          answer: 1,
          why: 'فرق مربعين: $9/25 = (3/5)²$ و $(1/4)x² = ((1/2)x)²$',
          explain: { kind: 'identity', id: 'product', a: '$3/5$', b: '$(1/2)x$', terms: ['$9/25$', '$(1/4)x²$'] },
        },
      ],
    },
    {
      title: 'موافق أم غير موافق',
      page: '39',
      hint: 'تمرينا 2 و 3',
      items: [
        {
          kind: 'tf',
          page: 39,
          q: '$2³/4³ = 1/2$',
          answer: false,
          why: '$2³/4³ = 8/64 = 1/8$',
          explain: { kind: 'lines', lines: ['$2³/4³ = (2/4)³$', '$= (1/2)³$', '$= 1/8 ≠ 1/2$'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$2³/4³ = (1/2)³$',
          answer: true,
          why: '$aⁿ/bⁿ = (a/b)ⁿ$',
          explain: { kind: 'lines', lines: ['$2³/4³ = (2/4)³$', '$2/4 = 1/2$', '$= (1/2)³$'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$3x² − 6x = 3x(x − 2)$',
          answer: true,
          why: '$3x$ عامل مشترك بين الحدين.',
          explain: { kind: 'lines', lines: ['$3x² = 3x × x$', '$6x = 3x × 2$', '$3x² − 6x = 3x(x − 2)$'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$(2x − 1)(x + 1) − (2x − 1)(x − 1) = 2(2x − 1)$',
          answer: true,
          why: 'نخرج العامل المشترك $(2x − 1)$',
          explain: { kind: 'lines', lines: ['$= (2x − 1)[(x + 1) − (x − 1)]$', '$= (2x − 1)(x + 1 − x + 1)$', '$= (2x − 1) × 2 = 2(2x − 1)$'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$(x − 1)² + 2x = (x + 1)²$',
          answer: false,
          why: '$(x − 1)² + 2x = x² + 1$ ، أما $(x + 1)² = x² + 2x + 1$',
          explain: { kind: 'lines', lines: ['$(x − 1)² = x² − 2x + 1$', '$x² − 2x + 1 + 2x = x² + 1$', '$(x + 1)² = x² + 2x + 1 ≠ x² + 1$'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$(x − 1)² + 2x = (x + 1)² − 2x$',
          answer: true,
          why: 'الطرفان يساويان $x² + 1$',
          explain: { kind: 'lines', lines: ['الأيسر: $x² − 2x + 1 + 2x = x² + 1$', 'الأيمن: $x² + 2x + 1 − 2x = x² + 1$', 'الطرفان متساويان.'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$2⁷ − 2³ = 2⁴$',
          answer: false,
          why: 'لا قاعدة لطرح القوى: $128 − 8 = 120$ و $2⁴ = 16$',
          explain: { kind: 'lines', lines: ['$2⁷ = 128$ و $2³ = 8$', '$128 − 8 = 120$', '$2⁴ = 16 ≠ 120$'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: 'مربع أي عدد هو عدد عادي.',
          answer: false,
          why: 'مثال مضاد: $(1 + √2)² = 3 + 2√2$ غير عادي.',
          explain: { kind: 'lines', lines: ['$(1 + √2)² = 1 + 2√2 + 2$', '$= 3 + 2√2$', '$√2$ غير عادي ← $3 + 2√2$ غير عادي'] },
        },
        {
          kind: 'tf',
          page: 39,
          q: '$z² + 10z + 25$ هو مربع عدد أياً يكن $z$',
          answer: true,
          why: '$z² + 10z + 25 = (z + 5)²$',
          explain: { kind: 'identity', id: 'sum', a: '$z$', b: '$5$', terms: ['$z²$', '$10z$', '$25$'] },
        },
      ],
    },
    {
      title: 'تمارين',
      page: '39 – 40',
      hint: 'تمارين 5 – 13',
      items: [
        {
          kind: 'exercise',
          page: 39,
          q: 'اختزل:\n$B = 1 + 4y − 2 − y$\n$D = x − 1 − (2x − 4)$',
          parts: [
            {
              q: 'اختزل $B$',
              steps: [
                {
                  q: '$B =$',
                  choices: ['$3y − 1$', '$5y − 1$', '$3y + 3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'نجمع حدود $y$ معاً والأعداد معاً.',
                  explain: { kind: 'lines', lines: ['$B = (4y − y) + (1 − 2)$', '$= 3y − 1$'] },
                },
              ],
            },
            {
              q: 'اختزل $D$',
              steps: [
                {
                  q: '$D =$',
                  choices: ['$−x + 3$', '$−x − 5$', '$3x − 5$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الإشارة $−$ قبل القوس تغيّر إشارة كل حد داخله.',
                  explain: { kind: 'lines', lines: ['$D = x − 1 − 2x + 4$', '$= (x − 2x) + (−1 + 4)$', '$= −x + 3$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 39,
          q: 'اكتب بصيغة قوة عدد واحد:\n$A = 3⁴ × 3⁻² × 3³$\n$B = 5 × (5⁻²)⁻³ / 5⁴$',
          parts: [
            {
              q: 'اكتب $A$',
              steps: [
                {
                  q: '$A =$',
                  choices: ['$3⁵$', '$3⁹$', '$3⁻²⁴$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'عند ضرب قوى الأساس نفسه نجمع الأسس.',
                  explain: { kind: 'lines', lines: ['نجمع الأسس: $4 + (−2) + 3 = 5$', '$A = 3⁵$'] },
                },
              ],
            },
            {
              q: 'اكتب $B$',
              steps: [
                {
                  q: '$(5⁻²)⁻³ =$',
                  choices: ['$5⁶$', '$5⁻⁵$', '$5⁻⁶$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$(aᵐ)ⁿ = aᵐⁿ$ ، و $(−2) × (−3) = 6$',
                  explain: { kind: 'lines', lines: ['الأس الجديد $= (−2) × (−3) = 6$', '$(5⁻²)⁻³ = 5⁶$'] },
                },
                {
                  q: '$B =$',
                  choices: ['$5³$', '$5²$', '$5⁻⁸$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$5 = 5¹$ لا ننساه.',
                  explain: { kind: 'lines', lines: ['$B = 5¹ × 5⁶ / 5⁴$', '$= 5⁷ / 5⁴$', '$= 5⁷⁻⁴ = 5³$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 39,
          q: 'بيّن أن كلاً من العددين الآتيين صحيح:\n$A = (16 × 10⁻¹ × 2) / ((10³)² × 10⁻⁸ × 80)$\n$B = (−2 × 10⁻³ × 25 × (10²)²) / (50 × 10⁵ × (−0.1) × 10⁻³)$',
          parts: [
            {
              q: 'احسب $A$',
              steps: [
                {
                  q: '$(10³)² × 10⁻⁸ =$',
                  choices: ['$10⁻²$', '$10⁻³$', '$10¹⁴$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  why: '$(10³)² = 10⁶$ ثم $10⁶ × 10⁻⁸ = 10⁻²$',
                  explain: { kind: 'lines', lines: ['$(10³)² = 10⁶$ لأنّ $3 × 2 = 6$', '$10⁶ × 10⁻⁸ = 10⁶⁻⁸$', '$= 10⁻²$'] },
                },
                {
                  q: '$A =$',
                  choices: ['$4$', '$0.4$', '$40$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'البسط $3.2$ والمقام $0.8$',
                  explain: { kind: 'lines', lines: ['البسط: $16 × 2 × 10⁻¹ = 32 × 0.1 = 3.2$', 'المقام: $80 × 10⁻² = 0.8$', '$A = 3.2 / 0.8 = 4$ عدد صحيح'] },
                },
              ],
            },
            {
              q: 'احسب $B$',
              steps: [
                {
                  q: 'البسط $=$',
                  choices: ['$−500$', '$500$', '$−50$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$(10²)² = 10⁴$', '$−2 × 25 = −50$ و $10⁻³ × 10⁴ = 10¹$', '$−50 × 10 = −500$'] },
                },
                {
                  q: 'المقام $=$',
                  choices: ['$−500$', '$500$', '$−5000$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$50 × (−0.1) = −5$', '$10⁵ × 10⁻³ = 10²$', '$−5 × 100 = −500$'] },
                },
                {
                  q: '$B =$',
                  choices: ['$1$', '$−1$', '$100$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'البسط يساوي المقام.',
                  explain: { kind: 'lines', lines: ['$B = −500 / −500$', '$= 1$ عدد صحيح'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 39,
          q: 'انشر واختزل:\n$A = (7t + 3)(t − 4) − (t − 2)(t + 6)$\n$B = 2x(8x − 1) − (4x − 5)(4x − 1)$',
          parts: [
            {
              q: 'انشر واختزل $A$',
              steps: [
                {
                  q: '$(7t + 3)(t − 4) =$',
                  choices: ['$7t² − 25t − 12$', '$7t² − 31t − 12$', '$7t² − 25t + 12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$7t × t + 7t × (−4) + 3 × t + 3 × (−4)$', '$= 7t² − 28t + 3t − 12$', '$= 7t² − 25t − 12$'] },
                },
                {
                  q: '$(t − 2)(t + 6) =$',
                  choices: ['$t² + 4t − 12$', '$t² − 4t − 12$', '$t² + 8t − 12$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$t² + 6t − 2t − 12$', '$= t² + 4t − 12$'] },
                },
                {
                  q: '$A =$',
                  choices: ['$6t² − 29t$', '$6t² − 21t − 24$', '$6t² − 29t − 24$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الإشارة $−$ قبل القوس الثاني تغيّر إشارة كل حدوده.',
                  explain: { kind: 'lines', lines: ['$A = 7t² − 25t − 12 − (t² + 4t − 12)$', '$= 7t² − 25t − 12 − t² − 4t + 12$', '$= 6t² − 29t$'] },
                },
              ],
            },
            {
              q: 'انشر واختزل $B$',
              steps: [
                {
                  q: '$(4x − 5)(4x − 1) =$',
                  choices: ['$16x² − 24x + 5$', '$16x² − 24x − 5$', '$16x² + 5$'],
                  answer: 0,
                  mark: 5,
                  tag: 'sub',
                  explain: { kind: 'lines', lines: ['$16x² − 4x − 20x + 5$', '$= 16x² − 24x + 5$'] },
                },
                {
                  q: '$B =$',
                  choices: ['$22x − 5$', '$−26x + 5$', '$32x² − 26x + 5$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2x(8x − 1) = 16x² − 2x$', '$B = 16x² − 2x − 16x² + 24x − 5$', '$= 22x − 5$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 40,
          q: 'حلّل:\n$A = (5x + 1)² − (x − 3)(5x + 1)$\n$B = (2t + 3)² − 36$',
          parts: [
            {
              q: 'حلّل $A$',
              steps: [
                {
                  q: 'العامل المشترك:',
                  choices: ['$(5x + 1)$', '$(x − 3)$', '$5x$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  explain: { kind: 'lines', lines: ['$(5x + 1)² = (5x + 1)(5x + 1)$', '$(5x + 1)$ يظهر في الحدين.'] },
                },
                {
                  q: '$A =$',
                  choices: ['$(5x + 1)(4x + 4)$', '$(5x + 1)(4x − 2)$', '$(5x + 1)(6x − 2)$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: '$(5x + 1) − (x − 3) = 4x + 4$',
                  explain: { kind: 'lines', lines: ['$A = (5x + 1)[(5x + 1) − (x − 3)]$', '$= (5x + 1)(5x + 1 − x + 3)$', '$= (5x + 1)(4x + 4) = 4(5x + 1)(x + 1)$'] },
                },
              ],
            },
            {
              q: 'حلّل $B$',
              steps: [
                {
                  q: 'نكتب $36$ بالشكل:',
                  choices: ['$6²$', '$18²$', '$2 × 18$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'فيصير $B$ فرق مربعين.',
                  explain: { kind: 'lines', lines: ['$36 = 6²$', '$B = (2t + 3)² − 6²$'] },
                },
                {
                  q: '$B =$',
                  choices: ['$(2t − 3)(2t + 9)$', '$(2t + 3)(2t − 3)$', '$(2t − 33)(2t + 39)$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$a² − b² = (a − b)(a + b)$ مع $a = 2t + 3$ و $b = 6$', '$B = (2t + 3 − 6)(2t + 3 + 6)$', '$= (2t − 3)(2t + 9)$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'complete',
          page: 40,
          q: 'أكمل لتصبح كل مساواة مطابقة:',
          lines: [
            ['$x² +$', { blank: 0 }, '$+ 64 = ($', { blank: 1 }, '$)²$'],
            ['$49x² −$', { blank: 2 }, '$= ($', { blank: 3 }, '$+ 3)(7x − 3)$'],
            [{ blank: 4 }, '$+ 10x +$', { blank: 5 }, '$= (x +$', { blank: 6 }, '$)²$'],
            ['$x² − 14x + 49 = ($', { blank: 7 }, '$)²$'],
          ],
          tiles: ['$16x$', '$8x$', '$x + 8$', '$x + 64$', '$9$', '$3$', '$7x$', '$x²$', '$25$', '$10$', '$5$', '$x − 7$', '$x + 7$'],
          blanks: [
            { answer: '$16x$', mark: 5, why: '$64 = 8²$ ، والحد الأوسط $2 × x × 8 = 16x$', explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$8$', terms: ['$x²$', '$16x$', '$64$'] } },
            { answer: '$x + 8$', mark: 5, why: '$x² + 16x + 64 = (x + 8)²$', explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$8$', terms: ['$x²$', '$16x$', '$64$'] } },
            { answer: '$9$', mark: 5, why: '$3² = 9$', explain: { kind: 'identity', id: 'product', a: '$7x$', b: '$3$', terms: ['$49x²$', '$9$'] } },
            { answer: '$7x$', mark: 5, why: '$49x² = (7x)²$', explain: { kind: 'identity', id: 'product', a: '$7x$', b: '$3$', terms: ['$49x²$', '$9$'] } },
            { answer: '$x²$', mark: 5, why: 'الطرف الأيمن مربع مجموع أوله $x$', explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$5$', terms: ['$x²$', '$10x$', '$25$'] } },
            { answer: '$25$', mark: 5, why: '$2 × x × b = 10x$ يعطي $b = 5$ ، ومربعه $25$', explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$5$', terms: ['$x²$', '$10x$', '$25$'] } },
            { answer: '$5$', mark: 5, why: '$10x = 2 × x × 5$', explain: { kind: 'identity', id: 'sum', a: '$x$', b: '$5$', terms: ['$x²$', '$10x$', '$25$'] } },
            { answer: '$x − 7$', mark: 5, why: '$49 = 7²$ والحد الأوسط سالب.', explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$7$', terms: ['$x²$', '$14x$', '$49$'] } },
          ],
        },
        {
          kind: 'mcq',
          page: 40,
          q: '$N = (3√2 − 2√3)(3√2 + 2√3)$ يساوي:',
          options: ['$6$', '$30$', '$−6$'],
          answer: 0,
          why: 'فرق مربعين: $18 − 12 = 6$ عدد صحيح.',
          explain: { kind: 'lines', lines: ['$N = (3√2)² − (2√3)²$', '$(3√2)² = 9 × 2 = 18$ و $(2√3)² = 4 × 3 = 12$', '$N = 18 − 12 = 6$'] },
        },
        {
          kind: 'mcq',
          page: 40,
          q: 'العدد $A = (2√2 + √3)²$ بالصيغة $a + b√c$ هو:',
          options: ['$11 + 4√6$', '$11$', '$7 + 4√6$', '$11 + 2√6$'],
          answer: 0,
          why: 'مربع مجموع، ولا ننسى الحد $2ab = 4√6$',
          explain: { kind: 'lines', lines: ['$(2√2)² = 4 × 2 = 8$', '$2 × 2√2 × √3 = 4√6$ و $(√3)² = 3$', '$A = 8 + 4√6 + 3 = 11 + 4√6$'] },
        },
      ],
    },
    {
      title: 'لإحراز تقدّم',
      page: '40 – 41',
      hint: 'مسائل 14 – 18',
      items: [
        {
          kind: 'exercise',
          page: 40,
          q: 'حلّل كل مقدار باستعمال مطابقة مناسبة:\n$A = 49 − 36x²$ ، $C = x² − 2x + 1$ ، $I = (t + 1)² − 8(t + 1) + 16$\n$E = (2x − 1)² − (3x + 2)²$ ، $F = 9 + 30z + 25z²$ ، $G = 25z² − 30z + 9$',
          parts: [
            {
              q: 'حلّل $A$',
              steps: [
                { q: '$A =$', choices: ['$(7 − 6x)(7 + 6x)$', '$(7 − 6x)²$', '$(7 − 18x)(7 + 18x)$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'identity', id: 'product', a: '$7$', b: '$6x$', terms: ['$49$', '$36x²$'] } },
              ],
            },
            {
              q: 'حلّل $C$',
              steps: [
                { q: '$C =$', choices: ['$(x − 1)²$', '$(x + 1)²$', '$(x − 1)(x + 1)$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'identity', id: 'diff', a: '$x$', b: '$1$', terms: ['$x²$', '$2x$', '$1$'] } },
              ],
            },
            {
              q: 'حلّل $I$',
              steps: [
                {
                  q: '$I =$',
                  choices: ['$(t − 3)²$', '$(t + 5)²$', '$(t − 4)²$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'مربع فرق: $a = t + 1$ و $b = 4$',
                  explain: { kind: 'identity', id: 'diff', a: '$(t + 1)$', b: '$4$', terms: ['$(t + 1)²$', '$8(t + 1)$', '$16$'] },
                },
              ],
            },
            {
              q: 'حلّل $E$',
              steps: [
                {
                  q: '$E =$',
                  choices: ['$(−x − 3)(5x + 1)$', '$(−x + 1)(5x + 1)$', '$(−x − 3)(5x − 3)$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'فرق مربعين، وننتبه للإشارة عند طرح القوس الثاني.',
                  explain: { kind: 'lines', lines: ['$E = [(2x − 1) − (3x + 2)][(2x − 1) + (3x + 2)]$', '$= (2x − 1 − 3x − 2)(2x − 1 + 3x + 2)$', '$= (−x − 3)(5x + 1)$'] },
                },
              ],
            },
            {
              q: 'حلّل $F$',
              steps: [
                { q: '$F =$', choices: ['$(3 + 5z)²$', '$(3 − 5z)²$', '$(9 + 5z)²$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'identity', id: 'sum', a: '$3$', b: '$5z$', terms: ['$9$', '$30z$', '$25z²$'] } },
              ],
            },
            {
              q: 'حلّل $G$',
              steps: [
                { q: '$G =$', choices: ['$(5z − 3)²$', '$(5z + 3)²$', '$(5z − 3)(5z + 3)$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'identity', id: 'diff', a: '$5z$', b: '$3$', terms: ['$25z²$', '$30z$', '$9$'] } },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 40,
          q: 'التحقق من صحة النشر: نشرت رغد المقدار $2x(3x − 5) − 5(2x − 1)$ فكتبت $6x² − 20x − 5$',
          parts: [
            {
              q: 'اختبر النتيجة عند $x = 0$',
              steps: [
                { q: 'قيمة المقدار الأصلي عند $x = 0$:', choices: ['$5$', '$−5$', '$0$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$2 × 0 × (0 − 5) − 5(0 − 1)$', '$= 0 − 5 × (−1)$', '$= 5$'] } },
                { q: 'قيمة نتيجة رغد عند $x = 0$:', choices: ['$−5$', '$5$', '$0$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$6 × 0² − 20 × 0 − 5 = −5$', '$−5 ≠ 5$ ← النشر خاطئ'] } },
              ],
            },
            {
              q: 'أين الخطأ؟ وما النشر الصحيح؟',
              steps: [
                {
                  q: '$−5(2x − 1) =$',
                  choices: ['$−10x + 5$', '$−10x − 5$', '$−10x + 1$'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: '$−5 × (−1) = +5$ لا $−5$',
                  explain: { kind: 'lines', lines: ['$−5 × 2x = −10x$', '$−5 × (−1) = +5$', '$= −10x + 5$'] },
                },
                {
                  q: 'النشر الصحيح $=$',
                  choices: ['$6x² − 20x + 5$', '$6x² − 20x − 5$', '$6x² − 10x + 5$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2x(3x − 5) = 6x² − 10x$', '$6x² − 10x − 10x + 5$', '$= 6x² − 20x + 5$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 40,
          q: 'الطريقة الأنسب: حسب فريد $(3 + 5)² = 3² + 2 × 3 × 5 + 5² = 64$',
          parts: [
            {
              q: 'هل هناك طريقة أسرع؟',
              steps: [
                {
                  q: 'الطريقة الأسرع:',
                  choices: ['نجمع داخل القوس أولاً: $8² = 64$', 'نكتب $3² + 5² = 34$', 'ننشر $(3 + 5)(3 + 5)$ حداً حداً'],
                  answer: 0,
                  mark: 5,
                  tag: 'method',
                  why: 'عندما يكون ما داخل القوس أعداداً نحسبه أولاً.',
                  explain: { kind: 'lines', lines: ['$3 + 5 = 8$', '$8² = 64$', 'و $3² + 5² = 34$ خاطئ لأنه ينسى $2ab$'] },
                },
              ],
            },
            {
              q: 'احسب $(2/5 + 3/5)²$',
              steps: [
                { q: '$(2/5 + 3/5)² =$', choices: ['$1$', '$13/25$', '$25/25 + 12/25$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$2/5 + 3/5 = 5/5 = 1$', '$1² = 1$'] } },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 41,
          q: 'مساحتان متساويتان: $ABCD$ مربع طول ضلعه $3 + √3$ ومساحته $𝒜$\n$EFGH$ مستطيل بعداه $EF = √2$ و $EH = √72 + 3√6$ ومساحته $𝒜′$',
          parts: [
            {
              q: 'احسب $𝒜$ واختزل.',
              steps: [
                { q: 'قانون مساحة المربع:', choices: ['$𝒜 = (3 + √3)²$', '$𝒜 = 4(3 + √3)$', '$𝒜 = 3² + (√3)²$'], answer: 0, mark: 5, tag: 'method', explain: { kind: 'lines', lines: ['مساحة المربع $=$ الضلع $×$ نفسه', '$𝒜 = (3 + √3)²$'] } },
                {
                  q: '$𝒜 =$',
                  choices: ['$12 + 6√3$', '$12$', '$12 + 3√3$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'identity', id: 'sum', a: '$3$', b: '$√3$', terms: ['$9$', '$6√3$', '$3$'] },
                },
              ],
            },
            {
              q: 'احسب $𝒜′$ وتحقّق أنّ $𝒜 = 𝒜′$',
              steps: [
                { q: '$√2 × √72 =$', choices: ['$12$', '$√74$', '$6√2$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$√2 × √72 = √144$', '$= 12$'] } },
                { q: '$√2 × 3√6 =$', choices: ['$6√3$', '$3√8$', '$3√3$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$3√12 = 3 × 2√3$', '$= 6√3$'] } },
                {
                  q: '$𝒜′ =$',
                  choices: ['$12 + 6√3$', '$12 + 3√6$', '$√74 + 3√6$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'فالمساحتان متساويتان.',
                  explain: { kind: 'lines', lines: ['$𝒜′ = √2(√72 + 3√6)$', '$= 12 + 6√3$', '$= 𝒜$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 41,
          q: 'مع الجذور التربيعية:\n$L = (3x − 1)(2x + 5) − (3x − 1)²$',
          parts: [
            {
              q: 'انشر $L$ واختزل.',
              steps: [
                { q: '$(3x − 1)(2x + 5) =$', choices: ['$6x² + 13x − 5$', '$6x² + 17x − 5$', '$6x² − 5$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$6x² + 15x − 2x − 5$', '$= 6x² + 13x − 5$'] } },
                { q: '$(3x − 1)² =$', choices: ['$9x² − 6x + 1$', '$9x² + 1$', '$3x² − 6x + 1$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'identity', id: 'diff', a: '$3x$', b: '$1$', terms: ['$9x²$', '$6x$', '$1$'] } },
                {
                  q: '$L =$',
                  choices: ['$−3x² + 19x − 6$', '$−3x² + 7x − 4$', '$15x² + 7x − 4$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$L = 6x² + 13x − 5 − (9x² − 6x + 1)$', '$= 6x² + 13x − 5 − 9x² + 6x − 1$', '$= −3x² + 19x − 6$'] },
                },
              ],
            },
            {
              q: 'احسب $L$ عندما $x = 1 + √2$',
              steps: [
                { q: '$(1 + √2)² =$', choices: ['$3 + 2√2$', '$3$', '$1 + 2√2$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'identity', id: 'sum', a: '$1$', b: '$√2$', terms: ['$1$', '$2√2$', '$2$'] } },
                {
                  q: '$L =$',
                  choices: ['$4 + 13√2$', '$4 + 25√2$', '$−14 + 13√2$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$L = −3(3 + 2√2) + 19(1 + √2) − 6$', '$= −9 − 6√2 + 19 + 19√2 − 6$', '$= 4 + 13√2$'] },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
