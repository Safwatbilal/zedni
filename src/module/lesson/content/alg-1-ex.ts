import type { LessonContent } from '../types'

const NATURE4 = ['عدد صحيح', 'عشري غير صحيح', 'عادي غير عشري', 'غير عادي']

// الجبر، الوحدة الأولى: تمرينات ومسائل (ص 22 – 26).
// البنود اللي انحطت بدروسها (متل نواتج الطرح لـ GCD(3105, 920)) ما تكررت هون.
export const alg_1_ex: LessonContent = {
  id: 'alg-1-ex',
  title: 'تمرينات ومسائل الوحدة الأولى',
  pages: '22 – 26',
  unitKey: 'algebra-1',
  rules: {
    page: '6 – 20',
    lines: [
      'العدد العادي يكتب a/b ، وله كتابة عشرية منتهية أو دورية غير منتهية.',
      '«a/b كسر مختزل» يعني GCD(a, b) = 1',
      'الـ GCD: آخر ناتج طرح غير معدوم، أو آخر باقٍ غير معدوم بخوارزمية إقليدس.',
      '$√a × √b = √(a × b)$ و $√a / √b = √(a/b)$ ، ولا يصح ذلك للجمع والطرح.',
    ],
  },
  sections: [
    {
      title: 'اختر الإجابة الصحيحة',
      page: '22',
      hint: 'تمرين 1',
      items: [
        {
          kind: 'mcq',
          page: 22,
          q: 'مساحة قرص دائري نصف قطره $5 cm$ تساوي $25π cm²$ ، هذه المساحة:',
          options: ['عدد غير عادي', 'عدد عادي', 'عدد عشري'],
          answer: 0,
          why: '$π$ ليس عادياً، فـ $25π$ ليس عادياً.',
          explain: { kind: 'nature', t: '$25π$' },
        },
        { kind: 'mcq', page: 22, q: '$GCD(36, 63)$ يساوي:', options: ['$3$', '$9$', '$12$'], answer: 1, explain: { kind: 'euclid', a: 63, b: 36 } },
        {
          kind: 'mcq',
          page: 22,
          q: '$GCD(126, 252)$ يساوي:',
          options: ['$3$', '$9$', '$126$'],
          answer: 2,
          why: '$252 = 2 × 126$ ، فالعدد $126$ قاسم للعدد $252$',
          explain: { kind: 'euclid', a: 252, b: 126 },
        },
        {
          kind: 'mcq',
          page: 22,
          q: 'الكسر المختزل هو:',
          options: ['$224/330$', '$17/35$', '$378/465$'],
          answer: 1,
          why: '$224/330$ يقبل القسمة على $2$ ، و $378/465$ على $3$',
          explain: { kind: 'divisors', a: 17, b: 35 },
        },
      ],
    },
    {
      title: 'موافق أم غير موافق',
      page: '23',
      hint: 'تمرينا 2 و 3',
      items: [
        { kind: 'tf', page: 23, q: '$5/13$ عدد عشري.', answer: false, why: 'كتابته العشرية دورية غير منتهية.', explain: { kind: 'division', n: 5, d: 13 } },
        { kind: 'tf', page: 23, q: '$0.25$ عدد عادي.', answer: true, why: '$0.25 = 1/4$', explain: { kind: 'nature', t: '$0.25$', n: 1, d: 4 } },
        {
          kind: 'tf',
          page: 23,
          q: '$7/√7 = √7$',
          answer: true,
          explain: { kind: 'lines', lines: ['$7 = √7 × √7$', '$7/√7 = (√7 × √7) ÷ √7$', '$= √7$'] },
        },
        {
          kind: 'tf',
          page: 23,
          q: 'للعددين $60$ و $120$ عدد القواسم نفسه.',
          answer: false,
          explain: { kind: 'lines', lines: ['قواسم $60$: $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$ ← $12$ قاسماً', 'قواسم $120$ هي قواسم $60$ ومعها $8, 24, 40, 120$ ← $16$ قاسماً'] },
        },
        {
          kind: 'tf',
          page: 23,
          q: '$15$ قاسم مشترك للعددين $45$ و $60$ ، إذن $15$ يقسم $105$',
          answer: true,
          why: '$105 = 45 + 60$ ، و $105 ÷ 15 = 7$',
          explain: { kind: 'lines', lines: ['$45 = 15 × 3$ و $60 = 15 × 4$', '$105 = 45 + 60 = 15 × 7$'] },
        },
        {
          kind: 'tf',
          page: 23,
          q: 'إذا كان $b$ قاسماً للعدد $a$ فإنّ $b$ هو $GCD(a, b)$',
          answer: true,
          explain: { kind: 'divisors', a: 24, b: 8 },
        },
        {
          kind: 'tf',
          page: 23,
          q: 'يمكن أن يكون $7$ هو القاسم المشترك الأكبر للعدد $127$ وأحد مضاعفات $7$',
          answer: false,
          why: '$7$ لا يقسم $127$ ، فلا يمكن أن يكون قاسماً مشتركاً.',
          explain: { kind: 'lines', lines: ['$127 = 7 × 18 + 1$', 'الباقي $1$ ← $7$ لا يقسم $127$'] },
        },
        {
          kind: 'tf',
          page: 23,
          q: 'نصف $√36$ يساوي $√18$',
          answer: false,
          explain: { kind: 'lines', lines: ['نصف $√36$ هو $6 ÷ 2 = 3$', '$√18 = 3√2 ≈ 4.24$', '$3 ≠ 3√2$'] },
        },
        {
          kind: 'tf',
          page: 23,
          q: '$(3/4) × (16/9)$ عدد عشري.',
          answer: false,
          why: '$(3/4) × (16/9) = 48/36 = 4/3$ كتابته دورية.',
          explain: { kind: 'nature', t: '$4/3$', n: 4, d: 3 },
        },
      ],
    },
    {
      title: 'تمارين',
      page: '24',
      hint: 'تمارين بدرجات السلّم',
      items: [
        {
          kind: 'exercise',
          page: 24,
          q: 'جميع الأعداد الآتية عشرية عدا واحد:\n$A = 153/10$ ، $B = −7/4$\n$C = 1/3 + 1/6$ ، $D = 1/3 − 1/6$',
          parts: [
            {
              q: 'احسب $C$ و $D$',
              steps: [
                { q: '$C =$', choices: ['$1/2$', '$2/9$', '$1/3$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'bars', a: [1, 3], b: [1, 6], op: '+', den: 6 } },
                { q: '$D =$', choices: ['$1/6$', '$0$', '$1/3$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'bars', a: [1, 3], b: [1, 6], op: '−', den: 6 } },
              ],
            },
            {
              q: 'ما العدد غير العشري؟',
              steps: [
                {
                  q: 'العدد غير العشري:',
                  choices: ['$A$', '$B$', '$C$', '$D$'],
                  answer: 3,
                  mark: 10,
                  why: '$A = 15.3$ ، $B = −1.75$ ، $C = 0.5$ ، أما $D = 0.1666…$',
                  explain: { kind: 'division', n: 1, d: 6 },
                },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 24,
          q: '«أنا عدد صحيح، مربعي يساوي ثلاثة أمثال $12$ وليس لي جذر تربيعي، فمن أنا؟»',
          options: ['$6$', '$−6$', '$36$', '$−36$'],
          answer: 1,
          explain: { kind: 'lines', lines: ['$3 × 12 = 36$', '$6² = 36$ و $(−6)² = 36$', 'العدد السالب ليس له جذر تربيعي ← $−6$'] },
        },
        {
          kind: 'exercise',
          page: 24,
          q: '$ABCD$ مستطيل بعداه:\n$AB = √5 + √20$\n$BC = √80 − √45$',
          parts: [
            {
              q: 'اكتب كلاً من $AB$ و $BC$ بالصيغة $a√5$',
              steps: [
                { q: '$AB =$', choices: ['$3√5$', '$√25$', '$5√5$'], answer: 0, mark: 10, explain: { kind: 'lines', lines: ['$√20 = √(4 × 5) = 2√5$', '$√5 + 2√5 = 3√5$'] } },
                { q: '$BC =$', choices: ['$√5$', '$√35$', '$7√5$'], answer: 0, mark: 10, explain: { kind: 'lines', lines: ['$√80 = 4√5$ و $√45 = 3√5$', '$4√5 − 3√5 = √5$'] } },
              ],
            },
            {
              q: 'احسب محيط المستطيل بالصيغة $a√5$',
              steps: [
                { q: 'قانون المحيط:', choices: ['$2(AB + BC)$', '$AB × BC$', '$AB + BC$'], answer: 0, mark: 5, tag: 'method', why: 'محيط المستطيل = مجموع أطوال أضلاعه الأربعة = ضعف (الطول + العرض)، أي $2(AB + BC)$ . أما $AB × BC$ فهو المساحة.' },
                { q: 'المحيط $=$', choices: ['$8√5$', '$4√5$', '$6√5$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$2(3√5 + √5)$', '$= 2 × 4√5$', '$= 8√5$'] } },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 24,
          q: 'العددان $2463$ و $1036$:',
          options: ['أوليان فيما بينهما', 'قاسمهما المشترك الأكبر $7$', 'قاسمهما المشترك الأكبر $37$'],
          answer: 0,
          why: 'آخر باقٍ غير معدوم هو $1$',
          explain: { kind: 'euclid', a: 2463, b: 1036 },
        },
        {
          kind: 'exercise',
          page: 24,
          q: 'اكتب بالصيغة $a√b$:\n$A = 9√7 − 2√28 − 5√63$',
          parts: [
            {
              q: 'بسّط كل حد ثم اختزل.',
              steps: [
                { q: '$2√28 =$', choices: ['$4√7$', '$2√7$', '$14√2$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'sqrt', c: 28, a: 2 } },
                { q: '$5√63 =$', choices: ['$15√7$', '$45√7$', '$5√9$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'sqrt', c: 63, a: 5 } },
                { q: '$A =$', choices: ['$−10√7$', '$10√7$', '$−2√7$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$9√7 − 4√7 − 15√7$', '$= (9 − 4 − 15)√7$', '$= −10√7$'] } },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'لإحراز تقدّم',
      page: '25 – 26',
      hint: 'مسائل أطول',
      items: [
        {
          kind: 'exercise',
          page: 25,
          q: '$ABCD$ مربع طول ضلعه $AB = √20 + 1$\nو $EFGH$ مستطيل بعداه $FG = √5 + 3$ و $EF = √45 − 1$',
          parts: [
            {
              q: 'احسب محيط المربع.',
              steps: [
                { q: '$√20 =$', choices: ['$2√5$', '$4√5$', '$5√2$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'sqrt', c: 20 } },
                { q: 'محيط المربع $=$', choices: ['$8√5 + 4$', '$8√5 + 1$', '$2√5 + 4$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$4 × (2√5 + 1)$', '$= 8√5 + 4$'] } },
              ],
            },
            {
              q: 'احسب محيط المستطيل وقارن.',
              steps: [
                { q: '$√45 =$', choices: ['$3√5$', '$5√3$', '$9√5$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'sqrt', c: 45 } },
                {
                  q: 'محيط المستطيل $=$',
                  choices: ['$8√5 + 4$', '$4√5 + 2$', '$8√5 + 8$'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  explain: { kind: 'lines', lines: ['$2 × (√5 + 3 + 3√5 − 1)$', '$= 2 × (4√5 + 2)$', '$= 8√5 + 4$'] },
                },
                { q: 'المحيطان:', choices: ['متساويان', 'محيط المربع أكبر', 'محيط المستطيل أكبر'], answer: 0, mark: 5, why: 'محيط المربع $8√5 + 4$ ومحيط المستطيل $8√5 + 4$ ، فالمحيطان متساويان.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 25,
          q: 'معادلة ومتابعة عمليات: بيعَ ربع أرض عام $2012$ ، وأربعة أخماس الباقي عام $2013$ ، فبقي منها $6$ هكتارات.',
          parts: [
            {
              q: 'احسب $1 − (1/4 + 3/4 × 4/5)$ كسراً مختزلاً.',
              steps: [
                { q: '$3/4 × 4/5 =$', choices: ['$3/5$', '$12/9$', '$7/9$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$(3 × 4) ÷ (4 × 5) = 12/20$', '$= 3/5$'] } },
                { q: '$1/4 + 3/5 =$', choices: ['$17/20$', '$4/9$', '$4/20$'], answer: 0, mark: 5, tag: 'sub', explain: { kind: 'lines', lines: ['$1/4 = 5/20$ و $3/5 = 12/20$', '$5/20 + 12/20 = 17/20$'] } },
                { q: 'الناتج $=$', choices: ['$3/20$', '$17/20$', '$1/20$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$1 = 20/20$', '$20/20 − 17/20 = 3/20$'] } },
              ],
            },
            {
              q: 'ما المساحة الأصلية للأرض؟',
              steps: [
                {
                  q: 'المساحة $=$',
                  choices: ['$40$ هكتاراً', '$30$ هكتاراً', '$120$ هكتاراً'],
                  answer: 0,
                  mark: 10,
                  tag: 'result',
                  why: 'الباقي $3/20$ من الأرض يساوي $6$ هكتارات.',
                  explain: { kind: 'lines', lines: ['$3/20$ من الأرض $= 6$', '$1/20$ من الأرض $= 2$', 'الأرض كلها $= 20 × 2 = 40$'] },
                },
              ],
            },
          ],
        },
        {
          kind: 'tf',
          page: 25,
          q: 'تقريب زو شونغزي للعدد $π$ وهو $355/113$ كسر مختزل.',
          answer: true,
          why: '$GCD(355, 113) = 1$',
          explain: { kind: 'euclid', a: 355, b: 113 },
        },
        {
          kind: 'exercise',
          page: 26,
          q: 'طبيعة عدد: ليكن $A = 1530/1360 − 3/8$',
          parts: [
            {
              q: 'أوجد $GCD(1530, 1360)$ واختزل الكسر $1530/1360$',
              steps: [
                { q: '$GCD(1530, 1360) =$', choices: ['$170$', '$10$', '$85$'], answer: 0, mark: 10, tag: 'method', explain: { kind: 'euclid', a: 1530, b: 1360 } },
                { q: '$1530/1360 =$', choices: ['$9/8$', '$153/136$', '$17/16$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'reduce', n: 1530, d: 1360 } },
              ],
            },
            {
              q: 'احسب $A$. هل هو عشري؟',
              steps: [
                { q: '$A =$', choices: ['$3/4$', '$6/16$', '$9/5$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$9/8 − 3/8 = 6/8$', '$= 3/4$'] } },
                { q: 'طبيعة $A$:', choices: NATURE4, answer: 1, mark: 5, why: '$3/4 = 0.75$', explain: { kind: 'nature', t: '$3/4$', n: 3, d: 4 } },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 26,
          q: '$ABCD$ مستطيل فيه:\n$AB = √27 + √3$\n$BC = √48$',
          parts: [
            {
              q: 'أثبت أنّ $ABCD$ مربع.',
              steps: [
                { q: '$AB =$', choices: ['$4√3$', '$√30$', '$3√3$'], answer: 0, mark: 10, explain: { kind: 'lines', lines: ['$√27 = 3√3$', '$3√3 + √3 = 4√3$'] } },
                { q: '$BC =$', choices: ['$4√3$', '$3√4$', '$16√3$'], answer: 0, mark: 10, explain: { kind: 'sqrt', c: 48 } },
              ],
            },
            {
              q: 'احسب محيطه ومساحته.',
              steps: [
                { q: 'المحيط $=$', choices: ['$16√3$', '$8√3$', '$48$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$4 × 4√3 = 16√3$'] } },
                { q: 'المساحة $=$', choices: ['$48$', '$16√3$', '$12$'], answer: 0, mark: 10, tag: 'result', explain: { kind: 'lines', lines: ['$(4√3)² = 4² × (√3)²$', '$= 16 × 3 = 48$'] } },
              ],
            },
          ],
        },
        {
          kind: 'mcq',
          page: 26,
          q: 'الأعداد الأولية بين $1$ و $10$ هي:',
          options: ['$2, 3, 5, 7$', '$1, 3, 5, 7, 9$', '$2, 3, 5, 7, 9$'],
          answer: 0,
          why: '$1$ ليس أولياً، و $9 = 3 × 3$',
          explain: { kind: 'lines', lines: ['العدد الأولي له قاسمان فقط: $1$ والعدد نفسه', '$1$ له قاسم واحد ← ليس أولياً', '$9$ قواسمه $1, 3, 9$ ← ليس أولياً'] },
        },
        {
          kind: 'mcq',
          page: 26,
          q: 'إذا كان $a = 2 × 3 × 5$ و $b = 2 × 5 × 7$ فإنّ $GCD(a, b)$ يساوي:',
          options: ['$10$', '$2$', '$70$'],
          answer: 0,
          explain: { kind: 'lines', lines: ['العوامل المشتركة: $2$ و $5$', '$GCD(a, b) = 2 × 5 = 10$'] },
        },
        { kind: 'mcq', page: 26, q: 'العدد $−48/6$ هو:', options: NATURE4, answer: 0, why: '$−48/6 = −8$', explain: { kind: 'nature', t: '$−48/6$', n: -48, d: 6 } },
        { kind: 'mcq', page: 26, q: 'العدد $27/100$ هو:', options: NATURE4, answer: 1, why: '$27/100 = 0.27$', explain: { kind: 'nature', t: '$27/100$', n: 27, d: 100 } },
        { kind: 'mcq', page: 26, q: 'العدد $5/11$ هو:', options: NATURE4, answer: 2, explain: { kind: 'nature', t: '$5/11$', n: 5, d: 11 } },
        { kind: 'mcq', page: 26, q: 'العدد $π/4$ هو:', options: NATURE4, answer: 3, explain: { kind: 'nature', t: '$π/4$' } },
      ],
    },
  ],
}
