import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، Review 1 + Progress Test (I) — آخر الموديول 3 «Decision Making»، مراجعة الموديولات 1 – 3 (الوحدات 1 – 6).
// كتاب الطالب ص 38 – 40 (Review 1)، كتاب الأنشطة ص 27 – 31 (Progress Test (I)). الأجوبة: الدليل ص 40 – 42، نص الاستماع الدليل ص 76.
// المرجع: research/english-grade9/notes/progress-test-1.md (+ أصوات الوحدات 1 و 3 و 5 من u-1.md و u-3.md و u-5.md).
// الأقسام = أجزاء ورقة الفحص: A نص + اختر، B نص + صح/غلط، C مفردات وقواعد (أزمنة الوحدات 1 – 6) وأحرف جر وأفعال شاذة وأصوات،
// D اسأل عن المسطّر، E اختر الجزء الغلط، F فقرة 50 كلمة.
// نصوص A: Secrets of a Happy Brain (ط ص 38 – 39)، Trekking (أ ص 27)، قصة الأفاعي (أ ص 29، Grammar B بعد التعبئة).
// نصوص B: نص الاستماع عن المشروع (أ ص 30)، باقي Secrets of a Happy Brain (ط ص 38 – 39)، باقي Trekking (أ ص 27).
export const eng_pt1: LessonContent = {
  id: 'eng-pt1',
  title: 'Review 1 & Progress Test 1',
  pages: '38 – 40',
  unitKey: 'eng-3',
  rules: { page: '38', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: 'Read the following text then choose the correct answer a, b, c or d',
      page: '38 – 39',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "يتذكر دماغ الإنسان التجارب السلبية بسهولة أكبر من تلك الإيجابية. لقد تطورت أدمغتنا بهذه الطريقة لأن التهديدات والأحداث الخطيرة كان لها تأثير فوري على ذاكرتنا مقارنة بالأشياء الإيجابية مثل الطعام أو المأوى. نتيجة لذلك، من المحتمل أنك تعرف ما الذي يجعلك غير سعيد، لكن هل تعرف ما الذي يجعلك سعيداً؟\nتشير الأبحاث إلى أن مستوى سعادتنا يعتمد جزئياً على عوامل لا يمكننا التحكم فيها - جيناتنا وظروف حياتنا.\nيميل الأشخاص الذين يشكلون علاقات وثيقة إلى أن يكونوا أسعد من أولئك الذين لا يقومون بذلك. عدد الأصدقاء لدينا ليس مهماً. ما يهم هو جودة علاقاتنا. العلاقات التي تجلب السعادة عادةً تتضمن مشاركة المشاعر والاحترام المتبادل والقبول والثقة والمرح والتعاطف.\nعندما نكون مهتمين جداً بنشاط نستمتع به لدرجة أننا نفقد الإحساس بالوقت، فنحن في حالة التدفق. يمكن أن يتمثل النشاط في صناعة الفن أو العزف على البيانو أو ركوب الأمواج أو اللعب.",
          page: 38,
          why: 'كتاب الطالب ص 38 – 39: Secrets of a Happy Brain.',
          q: "The human brain remembers negative experiences more easily than positive ones. Our brains have developed this way because threats, and dangerous events, had an immediate effect on our memories compared to positive things like food or shelter. As a result, you likely know what makes you unhappy, but do you know what makes you happy?\nResearch suggests that our level of happiness depends partly on factors we cannot control – our genes and our life circumstances.\nPeople who form close relationships tend to be happier than those who do not. The number of friends we have is not important. What matters is the quality of our relationships. Relationships that bring happiness usually involve the sharing of feelings, mutual respect, acceptance, trust, fun and empathy.\nWhen we are so interested in an activity we enjoy that we lose track of time, we are in a state of flow. The activity could be making art, playing piano, surfing, or playing a game.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The human brain remembers …… experiences more easily than positive ones.', choices: ['happy', 'negative', 'new', 'old'], answer: 1, mark: 10, why: 'كتاب الطالب ص 38: "The human brain remembers negative experiences more easily than positive ones."', tr: "يتذكر دماغ الإنسان التجارب …… بسهولة أكبر من التجارب الإيجابية." },
                { q: 'Our level of happiness depends partly on our genes and our ……', choices: ['friends', 'choices', 'life circumstances', 'habits'], answer: 2, mark: 10, why: 'كتاب الطالب ص 38: "our level of happiness depends partly on factors we cannot control – our genes and our life circumstances." (Review B3: a.)', tr: "يعتمد مستوى سعادتنا جزئياً على جيناتنا و……" },
                { q: 'What matters is the …… of our relationships.', choices: ['quality', 'number', 'size', 'cost'], answer: 0, mark: 10, why: 'كتاب الطالب ص 38: "The number of friends we have is not important. What matters is the quality of our relationships."', tr: "ما يهم هو …… علاقاتنا." },
                { q: 'Relationships that bring happiness usually involve ……', choices: ['wealth', 'fame', 'power', 'mutual respect'], answer: 3, mark: 10, why: 'كتاب الطالب ص 38: "Relationships that bring happiness usually involve the sharing of feelings, mutual respect, acceptance, trust, fun and empathy."', tr: "العلاقات التي تجلب السعادة عادةً تتضمن ……" },
                { q: 'We are in a state of flow when we ……', choices: ['lose track of time in an activity we enjoy', 'remember dangerous events', 'chase wealth and fame', 'feel bored with our work'], answer: 0, mark: 10, why: 'كتاب الطالب ص 39: "When we are so interested in an activity we enjoy that we lose track of time, we are in a state of flow."', tr: "نكون في حالة التدفق عندما ……" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "اليوم هو اليوم الثاني من رحلتي حول جبل أنابورنا. أنا منهك وساقاي ترتعشان. آمل فقط أن أتمكن من إكمال الرحلة. نيبال بلد رائع، لكن لدي الكثير لأتعلمه. لقد تعلمت القليل من اللغة لتسهيل التواصل. لسوء الحظ، لا أتعلم اللغات الأجنبية بسرعة.\nأسافر حالياً مع ليام، وهو طالب من جامعة ليدز في إنجلترا. إنه شخص لطيف، لكنه غير صبور. إنه يمشي أمامي دائماً ويشكو من أنني بطيء جداً. أبذل قصارى جهدي لمجاراته، لكنه أصغر وأقوى مني.\nالآن، ليام جالس مع صاحب النُّزل. إنهما يناقشان الاختلافات بين الحياة في إنجلترا والحياة في نيبال. لا أعرف الاسم الحقيقي للمالك، لكن الجميع يناديه فقط «تام».",
          page: 27,
          why: 'كتاب الأنشطة ص 27: Trekking.',
          q: "Today is the second day of my trek around Mount Annapurna. I am exhausted and my legs are shaking; I just hope I am able to complete the trek. Nepal is a fascinating country, but I have a great deal to learn. I've learnt a little bit of the language to make communication easier; unfortunately, I don't learn foreign languages quickly.\nI am currently travelling with Liam, a student from Leeds University in England. He is a nice guy, but impatient. He always walks ahead of me and complains that I am too slow. I am doing my best to keep up with him, but he is younger and stronger than I am.\nRight now, Liam is sitting with the owner of the inn. They are discussing the differences between life in England and life in Nepal. I don't know the real name of the owner, but everybody just calls him Tam.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The writer is trekking around ……', choices: ['Leeds', 'Mount Annapurna', 'England', 'the inn'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 27: "Today is the second day of my trek around Mount Annapurna."', tr: "يقوم الكاتب برحلة سير حول ……" },
                { q: 'The writer feels ……', choices: ['exhausted', 'impatient', 'bored', 'strong'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 27: "I am exhausted and my legs are shaking" (الدليل ص 41: He feels exhausted).', tr: "يشعر الكاتب ……" },
                { q: 'The writer has learnt a little bit of the language to ……', choices: ['teach Liam', 'find a job', 'make communication easier', 'pass an exam'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 27: "I\'ve learnt a little bit of the language to make communication easier".', tr: "تعلّم الكاتب القليل من اللغة من أجل ……" },
                { q: 'The writer can\'t keep up with Liam because Liam is ……', choices: ['older and slower', 'tired and ill', 'patient and kind', 'younger and stronger'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 27: "he is younger and stronger than I am."', tr: "لا يستطيع الكاتب مجاراة ليام لأن ليام ……" },
                { q: 'Liam and the owner of the inn are discussing ……', choices: ['the way to Mount Annapurna', 'the differences between life in England and life in Nepal', 'Leeds University', 'the price of the room'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 27: "They are discussing the differences between life in England and life in Nepal."', tr: "يناقش ليام وصاحب النُّزل ……" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "أراد رجلان الذهاب للسباحة. فقادا السيارة إلى بحيرة. على صخرة صغيرة رأيا صبياً. كانت في يديه صنارة صيد. سأله أحد الرجلين: «هل يعضّ السمك الطُّعم؟» أجاب الصبي: «لا، لكن الديدان تعضّ.»\nتابع الرجلان طريقهما وهما يضحكان من جواب الصبي. وعندما عادا رأيا أن الصبي ليس على ما يرام. نظرا إليه فرأيا الكثير من اللدغات الحمراء الصغيرة على يديه وذراعيه. فنظرا في العلبة التي فيها الديدان، واكتشفا أنها كانت مليئة بصغار الأفاعي الجرسية.",
          trOwn: true,
          page: 29,
          why: 'كتاب الأنشطة ص 29 (Grammar B، الكلمات الناقصة من الدليل ص 42).',
          q: 'Two men wanted to go swimming. They drove down to a lake. On a little rock they saw a boy. He had a fishing rod in his hands. "Are those fish biting?" one of the men asked. "No, they aren\'t." the boy answered, "but the worms are."\nThe two men went on and laughed about the boy\'s answer. When they came back they saw that something was wrong with the boy. They looked at him and saw lots of little red bites on his hands and arms. So, they looked in the can with the worms in it. They found out that it was full of baby rattlesnakes.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The two men wanted to go ……', choices: ['fishing', 'swimming', 'walking', 'shopping'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 29: "Two men wanted to go swimming."', tr: "أراد الرجلان الذهاب لـ……" },
                { q: 'They drove down to a ……', choices: ['lake', 'river', 'sea', 'village'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 29: "They drove down to a lake."', tr: "قادا السيارة إلى ……" },
                { q: 'The boy had …… in his hands.', choices: ['a can', 'a snake', 'a fishing rod', 'a worm'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 29: "He had a fishing rod in his hands."', tr: "كان في يدي الصبي ……" },
                { q: 'The men saw little red bites on the boy\'s ……', choices: ['face and neck', 'legs and feet', 'back', 'hands and arms'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 29: "saw lots of little red bites on his hands and arms."', tr: "رأى الرجلان لدغات حمراء صغيرة على …… الصبي." },
                { q: 'The can was full of ……', choices: ['baby rattlesnakes', 'fish', 'water', 'worms only'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 29: "They found out that it was full of baby rattlesnakes."', tr: "كانت العلبة مليئة بـ……" },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: نص + صح أو غلط ─────────────
    {
      q: 2,
      title: 'Read the following text then write if the sentences below are true or false',
      page: '27 – 39',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "عادةً يتذكر الدماغ التجارب السلبية بسهولة أكبر من الإيجابية. على سبيل المثال، مرّ سامي، وهو صبي صغير، بتجربة سلبية عندما كان في الخامسة من عمره. خدشته قطة في وجهه فآلمته. بعد ذلك الحادث بدأ يخاف من كل شيء حوله. لذلك أخذه والداه إلى طبيب نفسي اقترح أن يصادق سامي بعض الأطفال الشجعان. في النهاية، استطاع سامي أن يتحكم في مشاعره عندما أصبح لديه صديق شجاع. ليس عدد الأصدقاء هو المهم، بل جودة الصداقة.",
          trOwn: true,
          page: 38,
          exam: { year: 2023 },
          why: 'نص دورة 2023: أول جملة من كتاب الطالب ص 38 (Secrets of a Happy Brain)، وقصة سامي والقطة من الدورة.',
          q: 'The brain usually remembers negative experience more easily than positive ones. For example, Sami who is a little boy had a negative experience when he was five years old. A cat scratched him on his face, which hurt him. After that accident, he started to be afraid of everything around him. So, his parents took him to a psychologist who suggested that Sami should make friends with some brave children. In the end, Sami was able to control his feelings when he had a brave friend. The number of friends is not important but the quality of the friendship.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'It\'s easier for the brain to remember bad experiences.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 38: "The human brain remembers negative experiences more easily than positive ones."', tr: "من الأسهل على الدماغ أن يتذكر التجارب السيئة." },
                { q: 'Sami had an exciting experience when he was a little boy.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص الدورة: "Sami who is a little boy had a negative experience when he was five years old." — تجربة سلبية مو ممتعة.', tr: "مرّ سامي بتجربة مثيرة عندما كان صبياً صغيراً." },
                { q: 'A cat hurt Sami\'s leg.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص الدورة: "A cat scratched him on his face, which hurt him." — وجهه مو رجله.', tr: "آذت قطةٌ ساقَ سامي." },
                { q: 'The psychologist advised Sami to live alone.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص الدورة: "a psychologist who suggested that Sami should make friends with some brave children."', tr: "نصح الطبيب النفسي سامي بأن يعيش وحيداً." },
                { q: 'In the end, Sami could overcome his problem.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'نص الدورة: "In the end, Sami was able to control his feelings when he had a brave friend." (وكتاب الطالب ص 38: "The number of friends we have is not important. What matters is the quality of our relationships.")', tr: "في النهاية، استطاع سامي أن يتغلب على مشكلته." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "ماري: شكراً لحضوركم جميعاً. إذاً، نحن هنا اليوم لنقرر معاً الجدول الزمني لمشروعنا الجديد ونتأكد أنه يناسب جميع الأقسام. ما رأيك يا جاك؟\nجاك: أعتقد أنه يجب أن نبدأ المرحلة الأولى في أقرب وقت ممكن. يمكننا أن نرتب الباقي ونحن نتقدم.\nداني: آسف، لا أعتقد ذلك. قد نتخذ قراراً خاطئاً ونضيع الوقت إذا لم نكن واضحين تماماً بشأن المكان الذي سيأخذنا إليه باقي المشروع.\nماري: أتفق معك في هذه النقطة يا داني. لكننا سنضيع وقتاً طويلاً إذا انتظرنا حتى يُخطَّط لكل شيء. أعتقد أنه يجب أن نبدأ بسرعة ثم نتكيف ونحن نتقدم.\nكارول: من المهم أن تكون لدينا خطة جيدة. لكن حتى الخطط الجيدة يمكن أن تتغير. نحتاج أن نكون مرنين، ونحتاج أيضاً أن نتحرك بسرعة.\nداني: ما زلت لا أعتقد أن هذا هو القرار الصحيح، لكنني سعيد بأن أسير مع رأي الأغلبية.",
          trOwn: true,
          page: 30,
          why: 'كتاب الأنشطة ص 30 (نص الاستماع، الدليل ص 76): a group of friends discussing their new project.',
          q: "Mary: Thanks for coming, everyone. So, we're here today to decide together about the timeline for our new project and make sure it works for all departments. What do you think, Jack?\nJack: I think we should begin phase one as soon as possible. We can work out the rest as we go along.\nDani: I'm sorry, I don't think so. We might make a wrong decision and waste time if we're not fully clear on where the rest of the project will take us.\nMary: I agree with you on that point, Dani. However, we'll waste too much time if we wait until everything is planned. I think we should start quickly and then adapt as we go along.\nCarol: It's important to have a good plan. But even good plans can change. We need to be flexible, and we also need to move quickly.\nDani: I still don't think this is the right decision, but I'm happy to go with the majority.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The group are deciding on the money needed for their new project.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 30 (الدليل ص 42: F): "we\'re here today to decide together about the timeline for our new project".', tr: "تقرر المجموعة المال اللازم لمشروعها الجديد." },
                { q: 'Jack thinks they should finish the plan as soon as possible.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 30 (الدليل ص 42: F): Jack: "I think we should begin phase one as soon as possible."', tr: "يعتقد جاك أنه يجب عليهم إنهاء الخطة في أقرب وقت ممكن." },
                { q: 'Mary thinks they should start quickly and then adapt as they go along.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 30 (نص الاستماع): Mary: "I think we should start quickly and then adapt as we go along."', tr: "تعتقد ماري أنه يجب عليهم البدء بسرعة ثم التكيف أثناء العمل." },
                { q: 'Carol thinks it is important to have a good plan.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 30 (نص الاستماع): Carol: "It\'s important to have a good plan." (Listening B4: important)', tr: "تعتقد كارول أنه من المهم وجود خطة جيدة." },
                { q: 'Dani refused to go with the majority.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 30 (الدليل ص 42: F): Dani: "I\'m happy to go with the majority."', tr: "رفض داني أن يسير مع رأي الأغلبية." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "إن الأشخاص الذين يعتادون على الاهتمام برفاهية الآخرين يميلون إلى أن يكونوا أكثر سعادة. قد يتضمن ذلك التطوع في منظمة أو التواصل لدعم الأصدقاء والعائلة بشكل منتظم.\nالأشخاص الذين يمارسون الرياضة بانتظام يحسّنون صحتهم الجسدية والعقلية. أظهرت بعض الأبحاث أن التمرينات يمكن أن تكون فعالة مثل الدواء في علاج الاكتئاب.\nيميل الأشخاص الذين يضعون أهدافاً ويستخدمون نقاط قوتهم لتحقيقها إلى أن يكونوا أكثر سعادة.\nالأشخاص الذين يفكرون بإيجابية من خلال الامتنان والوعي والتفاؤل هم أكثر عرضة لأن يكونوا سعداء. أن تكون ممتناً يعني أن تكون شاكراً. الوعي يعني الانفتاح على تجارب اللحظة الحالية والتركيز عليها والاستمتاع بها. أن تكون متفائلاً يعني أن تكون مفعماً بالأمل بشأن المستقبل.",
          page: 39,
          why: 'كتاب الطالب ص 39: Secrets of a Happy Brain (باقي العادات).',
          q: "People who make a habit of caring for the well-being of others tend to be happier. This might involve volunteering for an organization or reaching out to support friends and family on a regular basis.\nPeople who exercise regularly improve both their physical and mental well-being. Some research has shown that exercise can be as effective as medicine in treating depression.\nPeople who set goals and use their strengths to achieve them tend to be happier.\nPeople who think positively by being grateful, aware, and optimistic are more likely to be happy. Being grateful means being thankful. Being aware means being open to, focusing on, and enjoying the experiences of the present moment. Being optimistic means being hopeful about the future.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Caring for the well-being of others might involve volunteering for an organization.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 39: "This might involve volunteering for an organization" (Review B1: volunteering at a home for old people).', tr: "الاهتمام برفاهية الآخرين قد يتضمن التطوع في منظمة." },
                { q: 'Exercise can be as effective as medicine in treating depression.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 39: "Some research has shown that exercise can be as effective as medicine in treating depression."', tr: "يمكن أن تكون الرياضة فعالة مثل الدواء في علاج الاكتئاب." },
                { q: 'Being optimistic means being thankful.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 39: "Being grateful means being thankful. … Being optimistic means being hopeful about the future."', tr: "أن تكون متفائلاً يعني أن تكون شاكراً." },
                { q: 'Being aware means enjoying the memory of a past experience.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 39: "Being aware means being open to, focusing on, and enjoying the experiences of the present moment." (Review B2: b مو جزء من being aware)', tr: "الوعي يعني الاستمتاع بذكرى تجربة ماضية." },
                { q: 'People who set goals and use their strengths to achieve them tend to be happier.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 39: "People who set goals and use their strengths to achieve them tend to be happier."', tr: "يميل الأشخاص الذين يضعون أهدافاً ويستخدمون نقاط قوتهم لتحقيقها إلى أن يكونوا أكثر سعادة." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "قدماي تؤلمانني حقاً وأصابع قدمي تنزف، لكنني ما زلت أريد الاستمرار. كل شيء مختلف تماماً، وأنا أحاول التكيف مع طريقة الحياة الجديدة هنا. لقد تعلمت القليل من اللغة لتسهيل التواصل. لسوء الحظ، لا أتعلم اللغات الأجنبية بسرعة. على الرغم من أنني لم أفهم الكثير حتى الآن، إلا أنني أعتقد أنني سوف أتحسن تدريجياً.\nلا أعرف الاسم الحقيقي للمالك، لكن الجميع يناديه فقط «تام». يتحدث تام الإنجليزية جيداً ويحاول تعليم ليام بعض الكلمات باللغة النيبالية. في كل مرة يقول فيها تام كلمة جديدة، يحاول ليام تكرارها. لسوء الحظ، يبدو أن ليام أيضاً يواجه صعوبة في تعلم اللغات الأجنبية.",
          page: 27,
          why: 'كتاب الأنشطة ص 27: Trekking (باقي النص).',
          q: "My feet are really killing me and my toes are bleeding, but I still want to continue. Everything is so different, and I am trying to adapt to the new way of life here. I've learnt a little bit of the language to make communication easier; unfortunately, I don't learn foreign languages quickly. Although I have not understood much yet, I believe that I will improve gradually.\nI don't know the real name of the owner, but everybody just calls him Tam. Tam speaks English very well and he is trying to teach Liam some words in Nepali. Every time Tam says a new word, Liam tries to repeat it. Unfortunately, Liam also seems to have difficulty learning foreign languages.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: "The writer's toes are bleeding.", choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 27: "My feet are really killing me and my toes are bleeding".', tr: "أصابع قدمَي الكاتب تنزف." },
                { q: 'The writer learns foreign languages quickly.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 27: "unfortunately, I don\'t learn foreign languages quickly."', tr: "يتعلم الكاتب اللغات الأجنبية بسرعة." },
                { q: 'Everybody calls the owner of the inn Tam.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 27: "everybody just calls him Tam."', tr: "يدعو الجميعُ صاحبَ النُّزل «تام»." },
                { q: "Tam doesn't speak English well.", choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 27: "Tam speaks English very well".', tr: "لا يتحدث تام الإنجليزية جيداً." },
                { q: 'Liam learns foreign languages easily.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 27: "Liam also seems to have difficulty learning foreign languages."', tr: "يتعلم ليام اللغات الأجنبية بسهولة." },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات، قواعد، أحرف جر، أفعال شاذة، أصوات) ─────────────
    {
      q: 3,
      title: 'Read the following sentences then choose the correct answer a, b, c or d',
      page: '38 – 40',
      hint: '',
      items: [
        // أسئلة الدورات الرسمية
        { kind: 'mcq', page: 28, mark: 5, exam: { year: 2022 }, q: 'The information that we…. were kept in a file.', options: ['gathered', 'bought', 'watched', 'paid'], answer: 0, why: 'كتاب الأنشطة ص 28 (Vocabulary A2، الدليل ص 41): "All the information that we gathered has been kept in a file."', tr: "حُفظت المعلومات التي جمعناها في ملف." },
        { kind: 'mcq', page: 29, mark: 5, exam: { year: 2023 }, q: 'I…. your call because I was away from my mobile phone.', options: ['lost', 'missed', 'blamed', 'hunted'], answer: 1, why: 'كتاب الأنشطة ص 29 (Grammar A8، الدليل ص 42): "I missed your call because I was working." — miss a call = فاتتني المكالمة.', tr: "فاتتني مكالمتك لأنني كنت بعيداً عن هاتفي المحمول." },
        // مفردات Review 1 (كتاب الطالب ص 39)
        { kind: 'mcq', page: 39, mark: 5, q: 'One of several things that influence something is a ……', options: ['flow', 'factor', 'trek', 'fine'], answer: 1, why: 'كتاب الطالب ص 39 (Review C1): "factors: one of several things that influence something".', tr: "معنى الكلمة factor: واحد من عدة أشياء تؤثر في شيء ما (عامل)." },
        { kind: 'mcq', page: 39, mark: 5, q: 'The word "mutual" means ……', options: ['hoping for the good', 'understanding', 'shared in common', 'very tired'], answer: 2, why: 'كتاب الطالب ص 39 (Review C2): "mutual: shared in common".', tr: "معنى الكلمة mutual: مشترك بين الطرفين (متبادل)." },
        { kind: 'mcq', page: 39, mark: 5, q: 'The word "……" means "understanding".', options: ['empathy', 'factor', 'fame', 'wealth'], answer: 0, why: 'كتاب الطالب ص 39 (Review C3): "empathy: understanding".', tr: "معنى الكلمة empathy: الفهم (التعاطف)." },
        { kind: 'mcq', page: 39, mark: 5, q: 'Smooth movement or progress is a state of ……', options: ['trust', 'fame', 'wealth', 'flow'], answer: 3, why: 'كتاب الطالب ص 39 (Review C4): "state of flow: smooth movement or progress".', tr: "الحركة أو التقدم السلس هو حالة التدفق." },
        { kind: 'mcq', page: 39, mark: 5, q: 'Being …… means being hopeful about the future.', options: ['grateful', 'aware', 'optimistic', 'impatient'], answer: 2, why: 'كتاب الطالب ص 39: "Being optimistic means being hopeful about the future." (Review C5: optimistic = hoping for the good)', tr: "أن تكون متفائلاً يعني أن تكون مفعماً بالأمل بشأن المستقبل." },
        { kind: 'mcq', page: 39, mark: 5, q: 'Being …… means being thankful.', options: ['grateful', 'aware', 'optimistic', 'exhausted'], answer: 0, why: 'كتاب الطالب ص 39: "Being grateful means being thankful."', tr: "أن تكون ممتناً يعني أن تكون شاكراً." },
        // مفردات Progress Test (كتاب الأنشطة ص 28)
        { kind: 'mcq', page: 28, mark: 5, q: 'The process of losing blood from the body is ……', options: ['trekking', 'shaking', 'bleeding', 'adapting'], answer: 2, why: 'كتاب الأنشطة ص 28 (Reading B1): "bleeding: the process of losing blood from the body".', tr: "عملية فقدان الدم من الجسم هي النزيف." },
        { kind: 'mcq', page: 28, mark: 5, q: 'An old-fashioned hotel, usually in the country, where people can stay the night is an ……', options: ['inn', 'office', 'trek', 'cart'], answer: 0, why: 'كتاب الأنشطة ص 28 (Reading B2): "inn: an old-fashioned hotel, usually in the country where people can stay the night".', tr: "الفندق القديم الطراز، عادةً في الريف، حيث يستطيع الناس المبيت هو النُّزل." },
        { kind: 'mcq', page: 28, mark: 5, q: 'To change your behaviour in order to deal more successfully with a new situation means to ……', options: ['predict', 'revive', 'multiply', 'adapt'], answer: 3, why: 'كتاب الأنشطة ص 28 (Reading B3): "adapt: to change your behaviour in order to deal more successfully with a new situation".', tr: "أن تغيّر سلوكك لتتعامل بنجاح أكبر مع موقف جديد يعني أن تتكيّف." },
        { kind: 'mcq', page: 28, mark: 5, q: 'The word "impatient" means ……', options: ['restless - intolerant', 'very tired', 'extremely interesting', 'shared in common'], answer: 0, why: 'كتاب الأنشطة ص 28 (Reading B4): "impatient: restless - intolerant".', tr: "معنى الكلمة impatient: قلق - غير متسامح (غير صبور)." },
        { kind: 'mcq', page: 28, mark: 5, q: 'A long hard walk lasting several days, especially in the mountains is a ……', options: ['fleet', 'trek', 'inn', 'cart'], answer: 1, why: 'كتاب الأنشطة ص 28 (Reading B7): "trek: a long hard walk lasting several days, especially in the mountains".', tr: "المشي الطويل الشاق الذي يستمر عدة أيام، خاصةً في الجبال، هو رحلة سير على الأقدام (trek)." },
        { kind: 'mcq', page: 28, mark: 5, q: 'Something extremely interesting and attractive is ……', options: ['exhausted', 'impatient', 'fascinating', 'mutual'], answer: 2, why: 'كتاب الأنشطة ص 28 (Reading B8): "fascinating: extremely interesting and attractive".', tr: "الشيء المثير جداً للاهتمام والجذاب هو شيء رائع (fascinating)." },
        { kind: 'mcq', page: 28, mark: 5, q: 'The accident has not caused any …… damage.', options: ['discover', 'permanent', 'choice', 'gathered'], answer: 1, why: 'كتاب الأنشطة ص 28 (Vocabulary A1، الدليل ص 41): "The accident has not caused any permanent damage."', tr: "لم يسبب الحادث أي ضرر دائم." },
        { kind: 'mcq', page: 28, mark: 5, q: 'A good diet is …… for your health.', options: ['choice', 'gathered', 'permanent', 'beneficial'], answer: 3, why: 'كتاب الأنشطة ص 28 (Vocabulary A4): "A good diet is beneficial for your health."', tr: "النظام الغذائي الجيد مفيد لصحتك." },
        { kind: 'mcq', page: 28, mark: 5, q: 'We have no …… but to study hard.', options: ['choice', 'fine', 'permanent', 'discover'], answer: 0, why: 'كتاب الأنشطة ص 28 (Vocabulary A6): "We have no choice but to study hard."', tr: "ليس لدينا خيار سوى أن ندرس بجد." },
        { kind: 'mcq', page: 28, mark: 5, q: 'She has to pay a …… for speeding.', options: ['choice', 'beneficial', 'fine', 'permanent'], answer: 2, why: 'كتاب الأنشطة ص 28 (Vocabulary A7): "She has to pay a fine for speeding."', tr: "عليها أن تدفع غرامة بسبب السرعة الزائدة." },
        { kind: 'mcq', page: 28, mark: 5, q: 'A new work programme for young people will be …… soon.', options: ['gathered', 'implemented', 'beneficial', 'choice'], answer: 1, why: 'كتاب الأنشطة ص 28 (Vocabulary A5): "A new work programme for young people will be implemented soon."', tr: "سيُنفَّذ قريباً برنامج عمل جديد للشباب." },
        // قواعد Review 1 (كتاب الطالب ص 40، الدليل ص 40)
        { kind: 'mcq', page: 40, mark: 5, q: '…… was such an interesting experience.', options: ['These', 'Those', 'That', 'Them'], answer: 2, why: 'كتاب الطالب ص 40 (Grammar D1): "That was such an interesting experience." — that للمفرد البعيد، مع was.', tr: "كانت تلك تجربة ممتعة جداً." },
        { kind: 'mcq', page: 40, mark: 5, q: 'Are …… your shoes?', options: ['that', 'those', 'this', 'it'], answer: 1, why: 'كتاب الطالب ص 40 (Grammar D2): "Are those your shoes?" — shoes جمع ← those.', tr: "هل تلك أحذيتك؟" },
        { kind: 'mcq', page: 40, mark: 5, q: 'When I opened my eyes, I …… a strange sight.', options: ['saw', 'was seeing', 'have seen', 'see'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar D3): "When I opened my eyes, I saw a strange sight." — حدثين ماضيين متتاليين ← الماضي البسيط.', tr: "عندما فتحت عينيّ، رأيت منظراً غريباً." },
        { kind: 'mcq', page: 40, mark: 5, q: 'Every morning she …… up early and gets ready for work.', options: ['is waking', 'has woken', 'woke', 'wakes'], answer: 3, why: 'كتاب الطالب ص 40 (Grammar D4): "Every morning she wakes up early and gets ready for work." — عادة (every morning) ← المضارع البسيط.', tr: "كل صباح تستيقظ باكراً وتستعد للعمل." },
        { kind: 'mcq', page: 40, mark: 5, q: 'If I knew what he wanted, I …… this.', options: ['will not permit', 'would not permit', 'would not have permitted', 'do not permit'], answer: 1, why: 'كتاب الطالب ص 40 (Grammar D5): "If I knew what he wanted, I would not permit this." — If + ماضي ← would + فعل.', tr: "لو كنت أعرف ما يريده، لما سمحت بهذا." },
        { kind: 'mcq', page: 40, mark: 5, q: 'I …… anything from her for a long time.', options: ["didn't hear", "don't hear", "haven't heard", 'am not hearing'], answer: 2, why: 'كتاب الطالب ص 40 (Grammar D6): "I haven\'t heard anything from her for a long time." — for + مدة ← المضارع التام.', tr: "لم أسمع أي شيء منها منذ وقت طويل." },
        { kind: 'mcq', page: 40, mark: 5, q: 'The headmaster …… to you yesterday.', options: ['talks', 'talked', 'has talked', 'is talking'], answer: 1, why: 'كتاب الطالب ص 40 (Grammar D7): "The headmaster talked to you yesterday." — yesterday ← الماضي البسيط.', tr: "تحدّث المدير معك البارحة." },
        { kind: 'mcq', page: 40, mark: 5, q: 'Jane …… in Cairo since 2003.', options: ['is living', 'lives', 'lived', 'has lived'], answer: 3, why: 'كتاب الطالب ص 40 (Grammar D8): "Jane has lived in Cairo since 2003." — since ← المضارع التام.', tr: "تعيش جين في القاهرة منذ عام 2003." },
        { kind: 'mcq', page: 40, mark: 5, q: 'The moon …… around the earth.', options: ['revolves', 'is revolving', 'has revolved', 'revolved'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar D9): "The moon revolves around the earth." — حقيقة علمية ← المضارع البسيط.', tr: "يدور القمر حول الأرض." },
        { kind: 'mcq', page: 40, mark: 5, q: '…… in the corridors.', options: ["Doesn't run", "Don't run", 'Run not', 'Not to run'], answer: 1, why: 'كتاب الطالب ص 40 (Grammar D10): "Don\'t run in the corridors." — صيغة الأمر المنفي: Don\'t + فعل.', tr: "لا تركض في الممرات." },
        // قواعد Progress Test (كتاب الأنشطة ص 29، الدليل ص 41 – 42)
        { kind: 'mcq', page: 29, mark: 5, q: 'We …… a garage next to our house.', options: ['are building', 'builds', 'has built', 'is building'], answer: 0, why: 'كتاب الأنشطة ص 29 (Grammar A1): "We are building a garage next to our house." — حدث جاري هالفترة ← المضارع المستمر.', tr: "نحن نبني مرآباً بجانب منزلنا." },
        { kind: 'mcq', page: 29, mark: 5, q: 'Sarah hurt her ankle while she ……', options: ['run', 'runs', 'has run', 'was running'], answer: 3, why: 'كتاب الأنشطة ص 29 (Grammar A4): "Sarah hurt her ankle while she was running." — while + الماضي المستمر لحدث كان جارياً لما قطعه حدث تاني.', tr: "أصيبت سارة في كاحلها بينما كانت تركض." },
        { kind: 'mcq', page: 29, mark: 5, q: 'As soon as I graduate, I …… for a job.', options: ['have looked', 'looked', 'will look', 'was looking'], answer: 2, why: 'كتاب الأنشطة ص 29 (Grammar A6): "As soon as I graduate, I will look for a job." — مستقبل ← will.', tr: "حالما أتخرج، سأبحث عن عمل." },
        { kind: 'mcq', page: 29, mark: 5, q: 'This time last year, she …… at university.', options: ['studies', 'was studying', 'is studying', 'has studied'], answer: 1, why: 'كتاب الأنشطة ص 29 (Grammar A7): "This time last year, she was studying at university." — this time last year ← الماضي المستمر.', tr: "في مثل هذا الوقت من العام الماضي، كانت تدرس في الجامعة." },
        { kind: 'mcq', page: 29, mark: 5, q: 'When we saw the accident, we …… the police.', options: ['called', 'are calling', 'have called', 'call'], answer: 0, why: 'كتاب الأنشطة ص 29 (Grammar A9): "When we saw the accident, we called the police." — حدثين ماضيين متتاليين ← الماضي البسيط.', tr: "عندما رأينا الحادث، اتصلنا بالشرطة." },
        { kind: 'mcq', page: 29, mark: 5, q: '…… out! You are driving very fast.', options: ['Watching', 'Watched', 'To watch', 'Watch'], answer: 3, why: 'كتاب الأنشطة ص 29 (Grammar A10): "Watch out! You are driving very fast." — صيغة الأمر: الفعل بلا to.', tr: "انتبه! أنت تقود بسرعة كبيرة." },
        // أفعال شاذة (كتاب الطالب ص 40، Grammar E)
        { kind: 'mcq', page: 40, mark: 5, q: 'They …… a big house last year.', options: ['buyed', 'bought', 'buy', 'have bought'], answer: 1, why: 'كتاب الطالب ص 40 (Grammar E3): "They bought a big house last year." — buy / bought / bought.', tr: "اشتروا منزلاً كبيراً العام الماضي." },
        { kind: 'mcq', page: 40, mark: 5, q: 'The phone …… when they were having lunch.', options: ['rung', 'ringed', 'rang', 'rings'], answer: 2, why: 'كتاب الطالب ص 40 (Grammar E10): "The phone rang when they were having lunch." — ring / rang / rung.', tr: "رنّ الهاتف عندما كانوا يتناولون الغداء." },
        { kind: 'mcq', page: 40, mark: 5, q: "Tala didn't miss the way. She …… the way to the doctor's.", options: ['knew', 'known', 'knowed', 'know'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar E2): "She knew the way to the doctor\'s." — know / knew / known.', tr: "لم تُضِع تالا الطريق. كانت تعرف الطريق إلى عيادة الطبيب." },
        // أحرف جر وكلمات من النصوص
        { kind: 'mcq', page: 29, mark: 5, q: 'They found out that the can was full …… baby rattlesnakes.', options: ['on', 'at', 'to', 'of'], answer: 3, why: 'كتاب الأنشطة ص 29 (Grammar B، الدليل ص 42): "it was full of baby rattlesnakes".', tr: "اكتشفوا أن العلبة كانت مليئة بصغار الأفاعي الجرسية." },
        { kind: 'mcq', page: 27, mark: 5, q: 'He always walks …… of me and complains that I am too slow.', options: ['ahead', 'after', 'before', 'front'], answer: 0, why: 'كتاب الأنشطة ص 27: "He always walks ahead of me" — ahead: further forward in space or time (أ ص 28).', tr: "إنه يمشي أمامي دائماً ويشكو من أنني بطيء جداً." },
        // أصوات (الوحدات 1 و 3 و 5)
        { kind: 'mcq', page: 6, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['cab', 'map', 'car', 'flag'], answer: 2, why: 'كتاب الطالب ص 6 – 7: cab, map, flag فيهن /æ/، و car فيها /a:/.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['hat', 'jar', 'bag', 'van'], answer: 1, why: 'كتاب الطالب ص 6: jar فيها /a:/ الطويلة؛ hat, bag, van فيهن /æ/ القصيرة.' },
        { kind: 'mcq', page: 19, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['men', 'red', 'set', 'meet'], answer: 3, why: 'كتاب الطالب ص 19: meet فيها /i:/ الطويلة؛ men, red, set فيهن /e/ القصيرة.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['need', 'egg', 'bed', 'tell'], answer: 0, why: 'كتاب الطالب ص 20 (الدليل ص 31): egg, bed, tell فيهن /e/، و need فيها /i:/.' },
        { kind: 'mcq', page: 31, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['bus', 'cut', 'bird', 'cup'], answer: 2, why: 'كتاب الطالب ص 31 (الدليل ص 36): bus, cut, cup فيهن /˄/، و bird مو /˄/.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: 'Ask about the underlined word(s) in each sentence',
      page: '27 – 40',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 30, mark: 10, q: 'a: ……………\nb: I have [one older sister and a younger brother].', points: [P('How many brothers and sisters have you got?', 'how many brothers and sisters have you got', 'how many brothers and sisters do you have')], why: 'كتاب الأنشطة ص 30 (Listening C، الدليل ص 42): "how many brothers and sisters have you got?" — عدد ← How many.', tr: "لدي أخت واحدة أكبر مني وأخ أصغر. ← كم أخاً وأختاً لديك؟" },
        { kind: 'recall', ask: 'answer', page: 30, mark: 10, q: 'a: ……………\nb: She has been working there [for three years].', points: [P('How long has she been working there?', 'how long has she been working there', 'how long has your sister been working there')], why: 'كتاب الأنشطة ص 30 (Listening C، الدليل ص 42): "How long has she been working there?" — for + مدة ← How long.', tr: "إنها تعمل هناك منذ ثلاث سنوات. ← منذ متى وهي تعمل هناك؟" },
        { kind: 'recall', ask: 'answer', page: 30, mark: 10, q: 'a: ……………\nb: She works [at Panorama Designs].', points: [P('Where does your sister work?', 'where does your sister work', 'where does she work')], why: 'كتاب الأنشطة ص 30 (Listening C، الدليل ص 42): "Where does your sister work?" — مكان ← Where + does (المضارع البسيط).', tr: "إنها تعمل في شركة بانوراما للتصاميم. ← أين تعمل أختك؟" },
        { kind: 'recall', ask: 'answer', page: 27, mark: 10, q: 'Ali: ……………\nSami: I am currently travelling with [Liam].', points: [P('Who are you currently travelling with?', 'who are you currently travelling with', 'who are you travelling with', 'who are you traveling with')], why: 'كتاب الأنشطة ص 27: "I am currently travelling with Liam" — شخص ← Who، والمضارع المستمر: are + you + travelling.', tr: "أسافر حالياً مع ليام. ← مع من تسافر حالياً؟" },
        { kind: 'recall', ask: 'answer', page: 27, mark: 10, q: 'Rami: ……………\nHadi: I\'ve learnt a little bit of the language [to make communication easier].', points: [P('Why have you learnt a little bit of the language?', 'why have you learnt a little bit of the language', 'why have you learnt the language', 'why have you learned a little bit of the language', 'why did you learn the language')], why: 'كتاب الأنشطة ص 27: "I\'ve learnt a little bit of the language to make communication easier" — to + سبب ← Why (الدليل ص 41: Why did he learn Nepali language?).', tr: "لقد تعلمت القليل من اللغة لتسهيل التواصل. ← لماذا تعلمت القليل من اللغة؟" },
        { kind: 'recall', ask: 'answer', page: 27, mark: 10, q: 'Lama: ……………\nRuba: Tam speaks English [very well].', points: [P('How does Tam speak English?', 'how does tam speak english', 'how does he speak english')], why: 'كتاب الأنشطة ص 27: "Tam speaks English very well" — طريقة ← How + does.', tr: "يتحدث تام الإنجليزية جيداً جداً. ← كيف يتحدث تام الإنجليزية؟" },
        { kind: 'recall', ask: 'answer', page: 40, mark: 10, q: 'Sara: ……………\nMaya: Jane has lived in Cairo [since 2003].', points: [P('How long has Jane lived in Cairo?', 'how long has jane lived in cairo', 'since when has jane lived in cairo', 'how long has she lived in cairo')], why: 'كتاب الطالب ص 40 (Grammar D8): "Jane has lived in Cairo since 2003." — since ← How long + has (المضارع التام).', tr: "تعيش جين في القاهرة منذ عام 2003. ← منذ متى تعيش جين في القاهرة؟" },
        { kind: 'recall', ask: 'answer', page: 40, mark: 10, q: 'Omar: ……………\nZaid: They bought [a big house] last year.', points: [P('What did they buy last year?', 'what did they buy last year', 'what did they buy')], why: 'كتاب الطالب ص 40 (Grammar E3): "They bought a big house last year." — شي ← What + did + buy (الماضي البسيط).', tr: "اشتروا منزلاً كبيراً العام الماضي. ← ماذا اشتروا العام الماضي؟" },
        { kind: 'recall', ask: 'answer', page: 29, mark: 10, q: 'Nour: ……………\nAhmad: Mrs. James leaves early [every day].', points: [P('How often does Mrs. James leave early?', 'how often does mrs james leave early', 'how often does she leave early')], why: 'كتاب الأنشطة ص 29 (Grammar A2): "Mrs. James leaves early every day." — every day ← How often + does + leave.', tr: "تغادر السيدة جيمس باكراً كل يوم. ← كم مرة تغادر السيدة جيمس باكراً؟" },
        { kind: 'recall', ask: 'answer', page: 40, mark: 10, q: 'Huda: ……………\nRama: Joe lived [in London] in 2000.', points: [P('Where did Joe live in 2000?', 'where did joe live in 2000', 'where did he live in 2000', 'where did joe live')], why: 'كتاب الطالب ص 40 (Grammar E1): "Joe lived in London in 2000." — مكان ← Where + did + live.', tr: "عاش جو في لندن عام 2000. ← أين عاش جو عام 2000؟" },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: 'Choose the wrong part in each sentence',
      page: '29 – 40',
      hint: '',
      items: [
        { kind: 'mcq', page: 40, mark: 5, exam: { year: 2022 }, q: 'He (a) was (b) working in a small (c) office in (d) aleppo.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الطالب ص 40 (Grammar E12، الدليل ص 40): "He was working in a small office when he lived in Aleppo." — أسماء المدن بتبلش بحرف كبير: الغلط d: aleppo والصح Aleppo.', tr: "كان يعمل في مكتب صغير في حلب." },
        { kind: 'mcq', page: 40, mark: 5, q: 'Jane (a) is living (b) in (c) Cairo (d) since 2003.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar D8): "Jane has lived in Cairo since 2003." — مع since المضارع التام has lived.', tr: "تعيش جين في القاهرة منذ عام 2003." },
        { kind: 'mcq', page: 40, mark: 5, q: 'Every morning she (a) is waking (b) up early (c) and gets (d) ready for work.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar D4): "Every morning she wakes up early" — عادة ← wakes.', tr: "كل صباح تستيقظ باكراً وتستعد للعمل." },
        { kind: 'mcq', page: 40, mark: 5, q: 'I (a) haven\'t heard (b) anything (c) from her (d) since a long time.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الطالب ص 40 (Grammar D6): "I haven\'t heard anything from her for a long time." — مع المدة for مو since.', tr: "لم أسمع أي شيء منها منذ وقت طويل." },
        { kind: 'mcq', page: 40, mark: 5, q: 'The headmaster (a) has talked (b) to (c) you (d) yesterday.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar D7): "The headmaster talked to you yesterday." — yesterday ← الماضي البسيط talked.', tr: "تحدّث المدير معك البارحة." },
        { kind: 'mcq', page: 40, mark: 5, q: 'If I (a) knew what he wanted, I (b) will not (c) permit (d) this.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 40 (Grammar D5): "If I knew what he wanted, I would not permit this." — If + ماضي ← would.', tr: "لو كنت أعرف ما يريده، لما سمحت بهذا." },
        { kind: 'mcq', page: 40, mark: 5, q: '(a) Run not (b) in (c) the (d) corridors.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 40 (Grammar D10): "Don\'t run in the corridors." — الأمر المنفي Don\'t run.', tr: "لا تركض في الممرات." },
        { kind: 'mcq', page: 29, mark: 5, q: 'Sarah (a) hurt (b) her ankle while (c) she (d) run.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الأنشطة ص 29 (Grammar A4): "Sarah hurt her ankle while she was running." — بعد while الماضي المستمر.', tr: "أصيبت سارة في كاحلها بينما كانت تركض." },
        { kind: 'mcq', page: 29, mark: 5, q: 'They (a) didn\'t visit (b) the museum (c) since (d) 2014.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الأنشطة ص 29 (Grammar A3): "They haven\'t visited the museum since 2014." — مع since المضارع التام.', tr: "لم يزوروا المتحف منذ عام 2014." },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: 'Write a 50-word paragraph about the following topic',
      page: '40',
      hint: '',
      items: [
        {
          kind: 'recall',
          tr: "أين تجد السعادة؟ - من يجعلك سعيداً؟ - ماذا تفعل مما يجعلك سعيداً؟ - كيف تفكر في المستقبل؟",
          ask: 'answer',
          page: 40,
          mark: 40,
          need: 3,
          why: 'كتاب الطالب ص 40 (Writing): "Where do you find happiness?" — الأفكار من نص Secrets of a Happy Brain (ص 38 – 39).',
          q: '"Where do you find happiness?"\n- Who makes you happy?\n- What do you do that makes you happy?\n- How do you think about the future?',
          points: [
            P('I find happiness in my family and my close friends.', 'family', 'friends'),
            P('We share our feelings and respect each other.', 'share', 'respect'),
            P('I also find happiness in helping others, so I volunteer at a home for old people.', 'helping others', 'volunteer'),
            P('Exercise makes me happy too, and I play football every week.', 'exercise', 'football'),
            P('Finally, I try to be grateful and optimistic about the future.', 'grateful', 'optimistic'),
          ],
        },
        {
          kind: 'recall',
          tr: "تجربة ممتعة مررت بها: - أين ومتى كانت؟ - ماذا حدث؟ - كيف شعرت؟",
          ask: 'answer',
          page: 31,
          mark: 40,
          need: 3,
          why: 'كتاب الأنشطة ص 31 (Writing): "Write a paragraph about a pleasant experience you\'ve been through." — بالماضي البسيط والمستمر.',
          q: '"A pleasant experience you\'ve been through"\n- Where and when was it?\n- What happened?\n- How did you feel?',
          points: [
            P('Last summer I went on a trip to the mountains with my family.', 'last summer', 'trip', 'mountains'),
            P('The weather was fine and the views were fascinating.', 'weather', 'fascinating'),
            P('While we were walking, we saw a small waterfall.', 'while we were walking', 'waterfall'),
            P('We had lunch beside it and took a lot of photos.', 'lunch', 'photos'),
            P('It was a pleasant experience because we were all together and happy.', 'pleasant', 'together', 'happy'),
          ],
        },
      ],
    },
  ],
}
