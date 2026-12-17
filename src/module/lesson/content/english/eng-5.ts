import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 5 «Make Up Your Mind» من الموديول 3 «Decision Making».
// كتاب الطالب ص 28 – 31، كتاب الأنشطة ص 19 – 22. المرجع: research/english-grade9/notes/u-5.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات وقواعد وأصوات)،
// 4 D اسأل عن الكلمات المسطّر تحتها، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// القواعد: الماضي البسيط والماضي المستمر (القاعدة بكتاب الأنشطة ص 20 – 21)، الصوت /ʌ/ (ص 31).
// ما في ولا سؤال مبني على غلطات الكتاب المذكورة بالملاحظات (After taking a step… إلخ).
export const eng_5: LessonContent = {
  id: 'eng-5',
  title: 'Make Up Your Mind',
  pages: '28 – 31',
  unitKey: 'eng-3',
  rules: { page: '30', lines: [] },
  sections: [
    // ───────────── A: Reading + choose ─────────────
    {
      q: 1,
      title: '',
      page: '29',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 19,
          exam: { year: 2023 },
          why: 'كتاب الأنشطة ص 19: Reading «Late to Go Back» (نص دورة 2023 مختصر).',
          q: 'Sam walked into a cake shop to buy his daughter a birthday cake. It was about four o\'clock and the store usually closes at five. He began wandering in the shop watching the various kinds of cakes which were kept in the refrigerators around. The cakes looked very tasty, so it was difficult for Sam to choose. Time was passing but in vain. Sam couldn\'t decide yet, when he heard the chef saying "Come on. Hurry up, please, we are about to close the store." "Make up your mind, we have to close," the impatient chef said. Suddenly, the chef got angry and asked Sam to leave immediately. Sam walked out of the shop empty-handed feeling depressed and frustrated.',
          tr: 'دخل سام متجرا لبيع الكعك لشراء كعكة عيد ميلاد لابنته. كانت الساعة حوالي الرابعة، وعادة يغلق المتجر عند الساعة الخامسة. بدأ يتجول في المحل يشاهد الأنواع المختلفة من الكعك المحفوظة في الثلاجات. بدت الكعكات شهية جدا، لذا كان من الصعب على سام الاختيار. كان الوقت يمر ولكن عبثا. لم يستطع سام اتخاذ قرار بعد، عندما سمع الطاهي يقول "هيا. أسرع، من فضلك، نحن على وشك إغلاق المتجر." قال الطاهي الذي نفد صبره: "اتخذ قرارك، علينا أن نغلق". وفجأة، غضب الطاهي وطلب من سام المغادرة على الفور. خرج سام من المحل خالي الوفاض وشعر بالاكتئاب والإحباط.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Sam wanted to buy a cake because his daughter…..', choices: ['passed her exam', 'won a prize', 'would celebrate her birthday', 'got married'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 19: "Sam walked into a cake shop … to buy his daughter a birthday cake."', tr: 'أراد سام شراء كعكة لأن ابنته ……' },
                { q: 'Sam came into the shop…..before it closed.', choices: ['two hours', 'half an hour', 'immediately', 'one hour'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 19: "It was about four o\'clock and the store usually closes at five." — من الأربعة للخمسة = ساعة.', tr: 'دخل سام المتجر …… قبل أن يغلق.' },
                { q: 'The chef asked Sam to leave because…..', choices: ['time was over', 'it was lunch time', 'he was patient', 'Sam didn\'t pay money'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 20 (Task A3، الدليل ص 37): "He asked him to leave because they were about to close the store."', tr: 'طلب الطاهي من سام المغادرة لأن ……' },
                { q: 'Sam couldn\'t choose a cake because all the cakes seemed…….', choices: ['terrible', 'delicious', 'expensive', 'salty'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 19: "The cakes looked very delicious and tasty so it was difficult for Sam to choose."', tr: 'لم يستطع سام اختيار كعكة لأن جميع الكعكات بدت ……' },
                { q: 'The text is about……', choices: ['the value of time', 'having a party', 'making cakes', 'making money'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 19: "Time was passing but in vain." … "What if we regret the direction that we take and it\'s too late to go back?" — أضاع سام الوقت دون أن يقرر حتى أُغلق المتجر فخرج خالي اليدين، فالفكرة هي قيمة الوقت.', tr: 'يتحدث النص عن ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 29,
          q: '"Wisdom is knowing what to do next, skill is knowing how to do it and virtue is doing it" (David Star Jordan).\nWe make thousands of decisions a day. Making a choice is easy. Choosing well takes knowledge and skill. Decision making is an ongoing process in every aspect of life, large or small. The ability to make a decision and stick to it is the cornerstone of good leadership skills. Before taking a step, we must try to see where possible potholes are.\nWhat also prevents effective decision-making is when you do not have enough information about your decision. In this case you are making a decision without any basis.\nTeamwork helps you to make the right decision. You must collaborate with your family members and classmates, at some point, to make your right decision. Time management is very important; since decisions need to be made quickly sometimes, you have to outline the amount of time you have to make your decision.',
          tr: '"الحكمة هي معرفة ما يجب فعله تاليا، والمهارة هي معرفة كيفية القيام بذلك، والفضيلة هي القيام بذلك" (ديفيد ستار جوردان).\nنتخذ آلاف القرارات يوميا. الاختيار أمر سهل. الاختيار الجيد يتطلب المعرفة والمهارة. اتخاذ القرار عملية مستمرة في كل جانب من جوانب الحياة، كبيرة كانت أم صغيرة. القدرة على اتخاذ القرار والالتزام به هي حجر الزاوية في مهارات القيادة الجيدة. قبل أن نتخذ خطوة، يجب أن نحاول أن نرى أين يمكن أن تكون الصعوبات الصغيرة (الحفر).\nما يمنع أيضا اتخاذ القرار الفعال هو عدم توفر معلومات كافية عن قرارك. في هذه الحالة أنت تتخذ قرارا بدون أي أساس.\nيساعدك العمل الجماعي على اتخاذ القرار الصحيح. يجب أن تتعاون مع أفراد عائلتك وزملائك، في مرحلة ما، لاتخاذ قرارك الصحيح. إدارة الوقت مهمة للغاية؛ نظرا لأنه يلزم اتخاذ القرارات بسرعة في بعض الأحيان، يجب عليك تحديد مقدار الوقت المتاح لك لاتخاذ قرارك.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Choosing well takes ……', choices: ['knowledge and skill', 'luck and money', 'time and patience', 'teamwork only'], answer: 0, mark: 10, why: 'كتاب الطالب ص 29: "Making a choice is easy. Choosing well takes knowledge and skill."', tr: 'الاختيار الجيد يتطلب ……' },
                { q: 'The cornerstone of good leadership skills is ……', choices: ['making thousands of decisions a day', 'knowing what to do next', 'the ability to make a decision and stick to it', 'asking your classmates'], answer: 2, mark: 10, why: 'كتاب الطالب ص 29: "The ability to make a decision and stick to it is the cornerstone of good leadership skills."', tr: 'حجر الزاوية في مهارات القيادة الجيدة هو ……' },
                { q: 'According to David Star Jordan, skill is ……', choices: ['knowing what to do next', 'knowing how to do it', 'doing it', 'making a choice'], answer: 1, mark: 10, why: 'كتاب الطالب ص 29: "Wisdom is knowing what to do next, skill is knowing how to do it and virtue is doing it."', tr: 'وفقا لديفيد ستار جوردان، المهارة هي ……' },
                { q: 'When you do not have enough information about your decision, you are making a decision ……', choices: ['quickly', 'with your family', 'with determination', 'without any basis'], answer: 3, mark: 10, why: 'كتاب الطالب ص 29: "In this case you are making a decision without any basis."', tr: 'عندما لا تكون لديك معلومات كافية عن قرارك، فأنت تتخذ قرارا ……' },
                { q: 'Since decisions need to be made quickly sometimes, …… is very important.', choices: ['organization', 'time management', 'wisdom', 'virtue'], answer: 1, mark: 10, why: 'كتاب الطالب ص 29: "Time management is very important; since decisions need to be made quickly sometimes…"', tr: 'نظرا لأنه يلزم اتخاذ القرارات بسرعة أحيانا، فإن …… أمر مهم جدا.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 19,
          q: 'Sam walked into a cake shop, after he\'d finished his work, to buy his daughter a birthday cake. It was about four o\'clock and the store usually closes at five. Sam asked himself "Which one should I choose?" He began wandering in the shop watching the various kinds of cakes which were kept in the refrigerators around. The cakes looked very delicious and tasty so it was difficult for Sam to choose.\n"Try to be quick Man, make up your mind, we have to close," the impatient chef said.\nSuddenly, the chef had enough and asked Sam to leave immediately. Sam walked out of the shop empty-handed feeling depressed and frustrated. He wanted them all, but ended up with nothing because he couldn\'t choose any.\nThink of what happened to Sam. It\'s just that we\'re all Sam and the world is that cake shop.',
          tr: 'دخل سام متجرا لبيع الكعك، بعد أن أنهى عمله، لشراء كعكة عيد ميلاد لابنته. كانت الساعة حوالي الرابعة، وعادة يغلق المتجر عند الساعة الخامسة. سأل سام نفسه "أيها يجب أن أختار؟" بدأ يتجول في المحل يشاهد الأنواع المختلفة من الكعك المحفوظة في الثلاجات. بدت الكعكات لذيذة جدا وشهية، لذا كان من الصعب على سام الاختيار.\nقال الطاهي الذي نفد صبره: "حاول أن تكون سريعا يا رجل، اتخذ قرارك، علينا أن نغلق".\nوفجأة، اكتفى الطاهي وطلب من سام المغادرة على الفور. خرج سام من المحل خالي الوفاض وشعر بالاكتئاب والإحباط. لقد أرادها جميعا، لكن انتهى به الأمر بلا شيء لأنه لم يستطع اختيار أي منها.\nفكر فيما حدث لسام. كل ما في الأمر أننا جميعا "سام" والعالم هو متجر الكعك هذا.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Sam went to the cake shop to buy a birthday cake for his ……', choices: ['son', 'wife', 'daughter', 'mother'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 19: "Sam walked into a cake shop … to buy his daughter a birthday cake."', tr: 'ذهب سام إلى متجر الكعك ليشتري كعكة عيد ميلاد لـ…… ـه.' },
                { q: 'The store usually closes at ……', choices: ['four', 'five', 'six', 'seven'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 19: "It was about four o\'clock and the store usually closes at five."', tr: 'يغلق المتجر عادة عند الساعة ……' },
                { q: 'It was difficult for Sam to choose because the cakes ……', choices: ['looked very delicious and tasty', 'were very expensive', 'were not fresh', 'were all the same'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 19: "The cakes looked very delicious and tasty so it was difficult for Sam to choose."', tr: 'كان من الصعب على سام الاختيار لأن الكعكات ……' },
                { q: 'The chef was ……', choices: ['patient', 'sorrowful', 'friendly', 'impatient'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 19: "…we have to close," the impatient chef said.', tr: 'كان الطاهي ……' },
                { q: 'Sam walked out of the shop ……', choices: ['with a big cake', 'empty-handed', 'happy', 'with two cakes'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 19: "Sam walked out of the shop empty-handed feeling depressed and frustrated."', tr: 'خرج سام من المتجر ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 31,
          q: 'My group decided to visit a village because we wanted to get away from the noise of the city. We wanted to get an insight into the lifestyle of the local people there.\nWe set out for a day trip quite early at 5 a.m. First, I was over the moon shortly after starting the trip to the village. After a long drive, we got to the village; we rented some bikes to cycle around the village. Then, we visited some 400-year-old ancient houses and had a look at communal houses where the local people gathered for festival celebrations or public meetings. After that, we had lunch and the food was wonderful. In the afternoon, we joined a cooking class with the villagers who were friendly and clever at making traditional cakes.',
          tr: 'قررت مجموعتي زيارة قرية لأننا أردنا الابتعاد عن ضجيج المدينة. أردنا أن نتعرف عن قرب على أسلوب حياة السكان المحليين هناك.\nانطلقنا في رحلة ليوم واحد في وقت مبكر جدا عند الساعة 5 صباحا. في البداية، كنت في غاية السعادة بعد وقت قصير من بدء الرحلة إلى القرية. بعد قيادة طويلة، وصلنا إلى القرية؛ استأجرنا بعض الدراجات لنتجول بها في أنحاء القرية. ثم زرنا بعض البيوت الأثرية التي يبلغ عمرها 400 عام، وألقينا نظرة على البيوت المشتركة التي كان السكان المحليون يجتمعون فيها لاحتفالات المهرجانات أو الاجتماعات العامة. بعد ذلك، تناولنا الغداء وكان الطعام رائعا. في فترة بعد الظهر، انضممنا إلى درس طبخ مع القرويين الذين كانوا ودودين وماهرين في صنع الكعك التقليدي.',
          trOwn: true,
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The group decided to visit a village because they wanted to ……', choices: ['buy traditional cakes', 'get away from the noise of the city', 'rent some bikes', 'join a festival'], answer: 1, mark: 10, why: 'كتاب الطالب ص 31: "My group decided to visit a village because we wanted to get away from the noise of the city."', tr: 'قررت المجموعة زيارة قرية لأنهم أرادوا ……' },
                { q: 'They set out for the day trip at ……', choices: ['5 a.m.', '5 p.m.', '4 a.m.', '7 a.m.'], answer: 0, mark: 10, why: 'كتاب الطالب ص 31: "We set out for a day trip quite early at 5 a.m."', tr: 'انطلقوا في الرحلة ليوم واحد عند الساعة ……' },
                { q: 'They cycled around the village on ……', choices: ['their own bikes', 'the villagers\' bikes', 'rented bikes', 'horses'], answer: 2, mark: 10, why: 'كتاب الطالب ص 31: "we rented some bikes to cycle around the village."', tr: 'تجولوا في القرية على ……' },
                { q: 'The ancient houses were …… years old.', choices: ['40', '100', '4000', '400'], answer: 3, mark: 10, why: 'كتاب الطالب ص 31: "we visited some 400-year-old ancient houses".', tr: 'كان عمر البيوت الأثرية …… عاما.' },
                { q: 'The villagers were clever at making ……', choices: ['traditional cakes', 'bread', 'bikes', 'communal houses'], answer: 0, mark: 10, why: 'كتاب الطالب ص 31: "the villagers who were friendly and clever at making traditional cakes."', tr: 'كان القرويون ماهرين في صنع ……' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: Reading + True / False ─────────────
    {
      q: 2,
      title: '',
      page: '31',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 31,
          q: 'I want to talk about a decision I made that has changed my life forever. One of the most important decisions I made was to give up soda. I know that it seems like such a tiny decision, but it truly has changed my life.\nI gave up soda about a month and a half as a healthy step. At first, I thought it was going to be really hard giving it up, but after the first two weeks, I wasn\'t thinking about soda at all. I started eating better, exercising more and just living a better life. I lost 10 kg by cutting out soda.\nMy friends also really helped me by reminding me of the reason why I was doing it. I don\'t regret my decision whatsoever.',
          tr: 'أريد أن أتحدث عن قرار اتخذته غير حياتي إلى الأبد. من أهم القرارات التي اتخذتها كان التوقف عن شرب المشروبات الغازية. أعلم أنه يبدو قرارا صغيرا جدا، لكنه غير حياتي حقا.\nتوقفت عن المشروبات الغازية منذ حوالي شهر ونصف كخطوة صحية. في البداية، ظننت أن التخلي عنها سيكون صعبا جدا، لكن بعد أول أسبوعين، لم أعد أفكر في المشروبات الغازية على الإطلاق. بدأت آكل بشكل أفضل، وأمارس الرياضة أكثر، وأعيش حياة أفضل ببساطة. خسرت 10 كغ بالتوقف عن المشروبات الغازية.\nساعدني أصدقائي أيضا كثيرا بتذكيري بالسبب الذي كنت أفعل ذلك من أجله. لست نادما على قراري على الإطلاق.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'John gave up soda as a healthy step.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 31 (نص الاستماع): "I gave up soda about a month and a half as a healthy step."', tr: 'توقف جون عن المشروبات الغازية كخطوة صحية.' },
                { q: 'After the first two weeks John was thinking about soda.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 31 (نص الاستماع): "after the first two weeks, I wasn\'t thinking about soda at all."', tr: 'بعد أول أسبوعين كان جون يفكر في المشروبات الغازية.' },
                { q: 'By cutting out soda John lost five kg.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 31 (نص الاستماع): "I lost 10 kg by cutting out soda."', tr: 'بالتوقف عن المشروبات الغازية خسر جون خمسة كيلوغرامات.' },
                { q: 'John\'s friends helped him by reminding him of the reason why he was doing it.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 31 (نص الاستماع): "My friends also really helped me by reminding me of the reason why I was doing it."', tr: 'ساعده أصدقاء جون بتذكيره بالسبب الذي كان يفعل ذلك من أجله.' },
                { q: 'John regrets his decision.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 31 (نص الاستماع): "I don\'t regret my decision whatsoever."', tr: 'جون نادم على قراره.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 22,
          q: 'Bill is a baseball player. He had a problem with his shoulder. It prevented him from playing well, but he could still play most of the time. He had to stay out once in a while to give his shoulder a rest. His doctor said he needed an operation in order to be completely cured if it was successful. But there were some chances that the operation may fail. Bill would have to quit playing if the operation failed. It was hard for Bill to decide what to do as he had five years left in his baseball career. Finally, Bill decided to do this operation and fight until the last breath. After several weeks, Bill had the operation, fortunately it succeeded and he returned to play baseball.',
          tr: 'بيل لاعب بيسبول. كانت لديه مشكلة في كتفه. منعته من اللعب بشكل جيد، لكنه كان لا يزال يستطيع اللعب معظم الوقت. كان عليه أن يبقى خارج الملعب من حين لآخر ليمنح كتفه راحة. قال طبيبه إنه يحتاج إلى عملية جراحية ليشفى تماما إذا نجحت. لكن كانت هناك بعض الاحتمالات أن تفشل العملية. كان على بيل أن يترك اللعب إذا فشلت العملية. كان من الصعب على بيل أن يقرر ماذا يفعل لأنه كان قد بقي له خمس سنوات في مسيرته في البيسبول. أخيرا، قرر بيل إجراء هذه العملية والقتال حتى النفس الأخير. بعد عدة أسابيع، أجرى بيل العملية، ولحسن الحظ نجحت وعاد للعب البيسبول.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Bill is a basketball player.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 22 (نص الاستماع): "Bill is a baseball player."', tr: 'بيل لاعب كرة سلة.' },
                { q: 'He had a problem with his shoulder.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 22 (نص الاستماع): "He had a problem with his shoulder."', tr: 'كانت لديه مشكلة في كتفه.' },
                { q: 'Bill had five months left in his career.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 22 (نص الاستماع): "he had five years left in his baseball career."', tr: 'كان قد بقي لبيل خمسة أشهر في مسيرته.' },
                { q: 'Bill decided to do the operation and fight until the last breath.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 22 (نص الاستماع): "Finally, Bill decided to do this operation and fight until the last breath."', tr: 'قرر بيل إجراء العملية والقتال حتى النفس الأخير.' },
                { q: 'After the operation, he wasn\'t able to play again.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 22 (نص الاستماع): "fortunately it succeeded and he returned to play baseball."', tr: 'بعد العملية، لم يكن قادرا على اللعب مرة أخرى.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 29,
          q: 'The decision-making tools help you to map out all the possible alternatives to your decision, its chances of success or failure. So to make a decision, you must first identify the problem you need to solve or the question you need to answer.\nWhat also prevents effective decision-making is when you do not have enough information about your decision. In this case you are making a decision without any basis.\nTeamwork helps you to make the right decision. You must collaborate with your family members and classmates, at some point, to make your right decision. Also, organization is vital in your making a final decision. You should use this skill to find out what results you\'re looking for and if it\'s a top priority.',
          tr: 'تساعدك أدوات اتخاذ القرار في التخطيط بعناية لجميع البدائل الممكنة لقرارك، وفرص نجاحه أو فشله. لذلك لاتخاذ قرار، يجب عليك أولا تحديد المشكلة التي تحتاج إلى حلها أو السؤال الذي تريد الإجابة عليه.\nما يمنع أيضا اتخاذ القرار الفعال هو عدم توفر معلومات كافية عن قرارك. في هذه الحالة أنت تتخذ قرارا بدون أي أساس.\nيساعدك العمل الجماعي على اتخاذ القرار الصحيح. يجب أن تتعاون مع أفراد عائلتك وزملائك، في مرحلة ما، لاتخاذ قرارك الصحيح. كما أن التنظيم أمر حيوي في اتخاذك للقرار النهائي. يجب أن تستخدم هذه المهارة لتعرف ما النتائج التي تبحث عنها وما إذا كانت أولوية قصوى.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The decision-making tools help you to map out all the possible alternatives to your decision.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 29: "The decision-making tools help you to map out all the possible alternatives to your decision".', tr: 'تساعدك أدوات اتخاذ القرار في التخطيط بعناية لجميع البدائل الممكنة لقرارك.' },
                { q: 'To make a decision, you must first identify the problem you need to solve.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 29: "So to make a decision, you must first identify the problem you need to solve".', tr: 'لاتخاذ قرار، يجب عليك أولا تحديد المشكلة التي تحتاج إلى حلها.' },
                { q: 'Having enough information prevents effective decision-making.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 29: "What also prevents effective decision-making is when you do not have enough information about your decision."', tr: 'امتلاك معلومات كافية يمنع اتخاذ القرار الفعال.' },
                { q: 'Teamwork stops you from making the right decision.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 29: "Teamwork helps you to make the right decision."', tr: 'العمل الجماعي يمنعك من اتخاذ القرار الصحيح.' },
                { q: 'Organization is not important in making a final decision.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 29: "Also, organization is vital in your making a final decision."', tr: 'التنظيم ليس مهما في اتخاذ القرار النهائي.' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: vocabulary, grammar, sounds ─────────────
    {
      q: 3,
      title: '',
      page: '29 – 31',
      hint: '',
      items: [
        // Official past-paper items (2022 – 2024)
        { kind: 'mcq', page: 30, mark: 5, exam: { year: 2022 }, q: 'My parents wouldn\'t….. me to go to the party.', options: ['allow', 'stick', 'identify', 'save'], answer: 0, why: 'كتاب الطالب ص 30 (Vocabulary 2): "My parents wouldn`t allow me to go to the party."', tr: 'لم يكن والداي ليسمحا لي بالذهاب إلى الحفلة.' },
        { kind: 'mcq', page: 30, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'Making good decisions needs…..and skills.', options: ['knowledge', 'wealth', 'money', 'poverty'], answer: 0, why: 'كتاب الطالب ص 30 (Reading B1): "According to David Star Jordan, making good decisions needs knowledge and skills." (وبالنص ص 29: "Choosing well takes knowledge and skill.")', tr: 'اتخاذ القرارات الجيدة يحتاج إلى المعرفة والمهارات.' },
        { kind: 'mcq', page: 21, mark: 5, exam: { year: 2022 }, q: 'Ruba hurt her ankle while she…. in the park.', options: ['run', 'has run', 'is running', 'was running'], answer: 3, why: 'كتاب الأنشطة ص 21 (Exercise A5): "I lost my keys while I was walking to school." (ومثلها في كتاب الأنشطة ص 29: "Sarah hurt her ankle while she was running.") — بعد while الماضي المستمر لحدث كان جارياً عندما قطعه حدث بالماضي البسيط.', tr: 'أصيبت ربا في كاحلها بينما كانت تركض في الحديقة.' },
        { kind: 'mcq', page: 21, mark: 5, exam: { year: 2023 }, q: 'Reem…. a gift when I entered the room.', options: ['was wrapping', 'will wrap', 'wraps', 'has wrapped'], answer: 0, why: 'كتاب الأنشطة ص 21 (Exercise B1): "Tom was wrapping the gift when I walked into the room." — الحدث الجاري بالماضي المستمر، والحدث القاطع بعد when بالماضي البسيط.', tr: 'كانت ريم تغلف هدية عندما دخلت الغرفة.' },
        { kind: 'mcq', page: 21, mark: 5, exam: { year: 2024 }, q: 'While I……, someone knocked at the door.', options: ['slept', 'have slept', 'had slept', 'was sleeping'], answer: 3, why: 'كتاب الأنشطة ص 21 (Exercise B7): "This morning, while I was having breakfast, someone knocked at the door." — بعد while الماضي المستمر.', tr: 'بينما كنت نائما، طرق شخص ما الباب.' },
        { kind: 'mcq', page: 21, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'Edison….the electric light bulb.', options: ['invented', 'invents', 'is inventing', 'will invent'], answer: 0, why: 'كتاب الأنشطة ص 21 (Past simple): "To talk about actions or processes that happened once … in the past and that are completed." (ومثلها في كتاب الطالب ص 33: "At the age of 30, Edison invented the phonograph.") — حدث تاريخي انتهى ← الماضي البسيط.', tr: 'اخترع إديسون المصباح الكهربائي.' },
        { kind: 'mcq', page: 31, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'The word which has a different vowel sound is……..', options: ['sum', 'fun', 'truck', 'rag'], answer: 3, why: 'كتاب الطالب ص 31 (Sounds): sum, fun, truck فيها /˄/ (مثل bun, fun, truck)، أما rag فيها /æ/ (الدليل ص 36: rag ليست من كلمات /˄/).' },
        // Key words (TB p29)
        { kind: 'mcq', page: 29, mark: 5, q: 'The word "ascertain" means ……', options: ['to find out something', 'to plan carefully', 'to recognize someone', 'to continue doing something'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "ascertain: to find out something".', tr: 'معنى الكلمة ascertain: أن تكتشف شيئا (يتأكد من).' },
        { kind: 'mcq', page: 29, mark: 5, q: '"Minor difficulties" are ……', options: ['potholes', 'alternatives', 'options', 'priorities'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "potholes: minor difficulties".', tr: 'معنى الكلمة potholes: صعوبات بسيطة (حفر).' },
        { kind: 'mcq', page: 29, mark: 5, q: 'Something "having a good effect" is ……', options: ['beneficial', 'impatient', 'available', 'extremely'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "beneficial: having a good effect".', tr: 'معنى الكلمة beneficial: له تأثير جيد (مفيد).' },
        { kind: 'mcq', page: 29, mark: 5, q: '"To plan carefully how something will happen" means to ……', options: ['map out', 'stick', 'identify', 'ascertain'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "map out: to plan carefully how something will happen".', tr: 'معنى الكلمة map out: أن تخطط بعناية لكيفية حدوث شيء ما.' },
        { kind: 'mcq', page: 29, mark: 5, q: 'Something that can be used instead of something else is an ……', options: ['alternative', 'investment', 'outline', 'awareness'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "alternative: something that can be used instead of something else".', tr: 'معنى الكلمة alternative: شيء يمكن استخدامه بدلا من شيء آخر (بديل).' },
        { kind: 'mcq', page: 29, mark: 5, q: 'The facts, ideas, or things from which something can be developed are the ……', options: ['basis', 'potholes', 'priority', 'outline'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "basis: the facts, ideas, or things from which something can be developed".', tr: 'معنى الكلمة basis: الحقائق أو الأفكار أو الأشياء التي يمكن أن يبنى عليها شيء ما (أساس).' },
        { kind: 'mcq', page: 29, mark: 5, q: '"To continue doing something in a determined way" means to ……', options: ['stick', 'allow', 'regret', 'map out'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "stick: to continue doing something in a determined way".', tr: 'معنى الكلمة stick: أن تستمر في فعل شيء بطريقة حازمة (يلتزم).' },
        { kind: 'mcq', page: 29, mark: 5, q: 'The word "identify" means ……', options: ['to recognize someone or something', 'to find out something', 'to plan carefully', 'to work together'], answer: 0, why: 'كتاب الطالب ص 29 (Key Words): "identify: to recognize someone or something".', tr: 'معنى الكلمة identify: أن تتعرف على شخص أو شيء (يحدد).' },
        // Key words (WB p19)
        { kind: 'mcq', page: 19, mark: 5, q: 'The word "sorrowfully" means ……', options: ['sadly', 'quickly', 'happily', 'angrily'], answer: 0, why: 'كتاب الأنشطة ص 19 (Key Words): "sorrowfully: sadly".', tr: 'معنى الكلمة sorrowfully: بحزن.' },
        { kind: 'mcq', page: 19, mark: 5, q: 'A choice you can make in a particular situation is an ……', options: ['option', 'investment', 'outline', 'awareness'], answer: 0, why: 'كتاب الأنشطة ص 19 (Key Words): "an option: a choice you can make in a particular situation".', tr: 'معنى الكلمة option: خيار يمكنك اتخاذه في موقف معين.' },
        { kind: 'mcq', page: 19, mark: 5, q: 'Someone annoyed because of delays is ……', options: ['impatient', 'beneficial', 'available', 'sorrowful'], answer: 0, why: 'كتاب الأنشطة ص 19 (Key Words): "impatient: annoyed because of delays, or because of someone else\'s mistakes (restless)".', tr: 'معنى الكلمة impatient: منزعج بسبب التأخير أو بسبب أخطاء شخص آخر (نافد الصبر).' },
        // Vocabulary (TB p30, WB p20)
        { kind: 'mcq', page: 30, mark: 5, q: 'Health officials have tried to raise ……', options: ['awareness', 'priority', 'outline', 'basis'], answer: 0, why: 'كتاب الطالب ص 30 (Vocabulary): "Health officials have tried to raise awareness."', tr: 'حاول مسؤولو الصحة رفع الوعي.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'The club\'s …… is to win the League.', options: ['priority', 'awareness', 'outline', 'alternative'], answer: 0, why: 'كتاب الطالب ص 30 (Vocabulary): "The club\'s priority is to win the League."', tr: 'أولوية النادي هي الفوز بالدوري.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'Elephants …… to look after their young.', options: ['collaborate', 'allow', 'outline', 'ascertain'], answer: 0, why: 'كتاب الطالب ص 30 (Vocabulary): "Elephants collaborate to look after their young."', tr: 'تتعاون الفيلة لرعاية صغارها.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'Always write an …… for your essays.', options: ['outline', 'awareness', 'priority', 'option'], answer: 0, why: 'كتاب الطالب ص 30 (Vocabulary): "Always write an outline for your essays."', tr: 'اكتب دائما مخططا لمقالاتك.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'Tickets are …… in the box office.', options: ['available', 'extremely', 'impatient', 'beneficial'], answer: 0, why: 'كتاب الأنشطة ص 20 (Vocabulary): "Tickets are available in the box office."', tr: 'التذاكر متوفرة في شباك التذاكر.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'We plan to buy some property as an ……', options: ['investment', 'option', 'outline', 'awareness'], answer: 0, why: 'كتاب الأنشطة ص 20 (Vocabulary): "We plan to buy some property as an investment."', tr: 'نخطط لشراء بعض العقارات كاستثمار.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'Earthquakes are …… difficult to predict.', options: ['extremely', 'available', 'sorrowfully', 'beneficial'], answer: 0, why: 'كتاب الأنشطة ص 20 (Vocabulary): "Earthquakes are extremely difficult to predict."', tr: 'من الصعب للغاية التنبؤ بالزلازل.' },
        // Grammar: past simple / past progressive
        { kind: 'mcq', page: 30, mark: 5, q: 'Omar …… TV when his mother entered the room.', options: ['was watching', 'watches', 'is watching', 'has watched'], answer: 0, why: 'كتاب الطالب ص 30 (Grammar B): "Omar was watching TV when his mother entered the room." — الماضي المستمر لحدث كان جارياً عندما قطعه حدث آخر بالماضي البسيط.', tr: 'كان عمر يشاهد التلفاز عندما دخلت أمه الغرفة.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'While she was reading a book, the phone ……', options: ['rang', 'rings', 'has rung', 'is ringing'], answer: 0, why: 'كتاب الطالب ص 30 (Grammar B): "While she was reading a book, the phone rang." — الحدث القاطع بالماضي البسيط.', tr: 'بينما كانت تقرأ كتابا، رن الهاتف.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'Yesterday at seven o\'clock we …… dinner at the restaurant.', options: ['were having', 'have', 'was having', 'are having'], answer: 0, why: 'كتاب الطالب ص 30 (Grammar B): "Yesterday at seven o\'clock we were having dinner at the restaurant." — حدث كان جارياً بوقت محدد بالماضي، و we تأخذ were.', tr: 'البارحة عند الساعة السابعة كنا نتناول العشاء في المطعم.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'I …… dinner while Melanie was working upstairs.', options: ['was preparing', 'were preparing', 'prepare', 'am preparing'], answer: 0, why: 'كتاب الأنشطة ص 21 (Exercise A): "I was preparing dinner while Melanie was working upstairs." — حدثان جاريان في الوقت نفسه، و I تأخذ was.', tr: 'كنت أحضر العشاء بينما كانت ميلاني تعمل في الطابق العلوي.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'When Mrs. Brown ……, the girls were studying.', options: ['arrived', 'arrives', 'was arrive', 'has arrived'], answer: 0, why: 'كتاب الأنشطة ص 21 (Exercise A): "When Mrs. Brown arrived, the girls were studying."', tr: 'عندما وصلت السيدة براون، كانت الفتيات يدرسن.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'I lost my keys while I …… to school.', options: ['was walking', 'were walking', 'walk', 'am walking'], answer: 0, why: 'كتاب الأنشطة ص 21 (Exercise A): "I lost my keys while I was walking to school." — بعد while نستخدم الماضي المستمر.', tr: 'أضعت مفاتيحي بينما كنت أمشي إلى المدرسة.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'Anne was writing a letter while Steve …… the newspaper.', options: ['was reading', 'were reading', 'reads', 'is reading'], answer: 0, why: 'كتاب الأنشطة ص 21 (Uses): "Anne was writing a letter while Steve was reading the newspaper." — حدثان جاريان في الوقت نفسه.', tr: 'كانت آن تكتب رسالة بينما كان ستيف يقرأ الجريدة.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'This morning, while I was having breakfast, someone …… at the door.', options: ['knocked', 'knocks', 'has knocked', 'is knocking'], answer: 0, why: 'كتاب الأنشطة ص 21 (Exercise B): "This morning, while I was having breakfast, someone knocked at the door."', tr: 'هذا الصباح، بينما كنت أتناول الفطور، طرق شخص ما الباب.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'Sue bought a book, went home and …… to read it.', options: ['started', 'was starting', 'starts', 'has started'], answer: 0, why: 'كتاب الأنشطة ص 21 (Past simple): "Sue bought a book, went home and started to read it." — أحداث متتالية بالماضي البسيط.', tr: 'اشترت سو كتابا، وذهبت إلى البيت وبدأت بقراءته.' },
        { kind: 'mcq', page: 20, mark: 5, q: '…… you speaking?', options: ['Were', 'Was', 'Did', 'Do'], answer: 0, why: 'كتاب الأنشطة ص 20 (Form): "Were you speaking?" — سؤال الماضي المستمر: Was/Were + الفاعل + الفعل ing.', tr: 'هل كنت تتكلم؟' },
        { kind: 'mcq', page: 21, mark: 5, q: 'I …… in the sales department when I first met Sofie.', options: ['was working', 'were working', 'work', 'am working'], answer: 0, why: 'كتاب الأنشطة ص 21 (Exercise B): "I was working in the sales department when I first met Sofie."', tr: 'كنت أعمل في قسم المبيعات عندما قابلت صوفي لأول مرة.' },
        // Irregular verbs
        { kind: 'mcq', page: 31, mark: 5, q: 'I …… 10 kg by cutting out soda.', options: ['lost', 'losed', 'lose', 'loses'], answer: 0, why: 'كتاب الطالب ص 31 (نص الاستماع): "I lost 10 kg by cutting out soda." — lose → lost.', tr: 'خسرت 10 كغ بالتوقف عن المشروبات الغازية.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'During my holiday, when I was talking to someone in the street, my mobile ……', options: ['rang', 'rung', 'ringed', 'rings'], answer: 0, why: 'كتاب الطالب ص 30 (Grammar A): "when I was talking to someone in the street, my mobile rang." — ring → rang.', tr: 'خلال عطلتي، عندما كنت أتحدث مع شخص في الشارع، رن هاتفي المحمول.' },
        // Prepositions
        { kind: 'mcq', page: 31, mark: 5, q: 'I decided to give …… soda.', options: ['up', 'on', 'in', 'at'], answer: 0, why: 'كتاب الطالب ص 31 (نص الاستماع): "One of the most important decisions I made was to give up soda."', tr: 'قررت أن أتوقف عن المشروبات الغازية.' },
        { kind: 'mcq', page: 29, mark: 5, q: 'You must collaborate …… your family members and classmates.', options: ['with', 'on', 'at', 'from'], answer: 0, why: 'كتاب الطالب ص 29: "You must collaborate with your family members and classmates".', tr: 'يجب أن تتعاون مع أفراد عائلتك وزملائك.' },
        { kind: 'mcq', page: 31, mark: 5, q: 'My friends helped me by reminding me …… the reason why I was doing it.', options: ['of', 'on', 'at', 'in'], answer: 0, why: 'كتاب الطالب ص 31 (نص الاستماع): "My friends also really helped me by reminding me of the reason why I was doing it."', tr: 'ساعدني أصدقائي بتذكيري بالسبب الذي كنت أفعل ذلك من أجله.' },
        // Sounds /ʌ/ (TB p31)
        { kind: 'mcq', page: 31, mark: 5, q: 'The word which has the /ʌ/ vowel sound is ……', options: ['truck', 'track', 'cat', 'bird'], answer: 0, why: 'كتاب الطالب ص 31 (Sounds B): الكلمات التي فيها /ʌ/: truck, bud, trouble, summer, bungee-jumping؛ track و cat فيها /æ/ و bird فيها /ɜː/.' },
        { kind: 'mcq', page: 31, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['shirt', 'bus', 'cup', 'fun'], answer: 0, why: 'كتاب الطالب ص 31 (Sounds): bus, cup, fun فيها /ʌ/، أما shirt فيها /ɜː/.' },
        { kind: 'mcq', page: 31, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['rag', 'summer', 'trouble', 'bud'], answer: 0, why: 'كتاب الطالب ص 31 (Sounds B): summer, trouble, bud فيها /ʌ/، أما rag فيها /æ/.' },
      ],
    },

    // ───────────── D: Ask about the underlined words ─────────────
    {
      q: 4,
      title: '',
      page: '19 – 31',
      hint: '',
      items: [
        // Official past-paper items (2022 – 2024)
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, exam: { year: 2022 }, q: 'Salma: ……………………\nJohn: [Amer] was repairing the car.', points: [P('Who was repairing the car?', 'who was repairing the car', 'who was repairing it')], why: 'كتاب الأنشطة ص 21 (Uses): "Anne was writing a letter while Steve was reading the newspaper." — السؤال عن الفاعل (شخص) ← who دون قلب، ويبقى الفعل بالماضي المستمر: Who was repairing the car?', tr: 'كان عامر يصلح السيارة. ← من كان يصلح السيارة؟' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, exam: { year: 2022 }, q: 'Salma: ……………………\nJohn: We arrived in Homs [yesterday].', points: [P('When did you arrive in Homs?', 'when did you arrive in homs', 'when did you arrive', 'when did you arrive there')], why: 'كتاب الأنشطة ص 21 (Past simple): key words "yesterday, last month…" — وقت ← when، وسؤال الماضي البسيط بـ did + الفعل بالمصدر (مثل كتاب الأنشطة ص 20: "Where did Sam go?")، و We بالجواب ← you بالسؤال.', tr: 'وصلنا إلى حمص البارحة. ← متى وصلتم إلى حمص؟' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, exam: { year: 2022, q: 'استثنائية' }, q: 'Salma: ……………………\nJohn: Mary bought five books [yesterday].', points: [P('When did Mary buy five books?', 'when did mary buy five books', 'when did she buy five books', 'when did mary buy the books')], why: 'كتاب الأنشطة ص 21 (Past simple): "I bought a new car two months ago." — وقت ← when + did، و bought تعود إلى buy (مثل كتاب الأنشطة ص 20: "Where did Sam go?").', tr: 'اشترت ماري خمسة كتب البارحة. ← متى اشترت ماري خمسة كتب؟' },
        { kind: 'recall', ask: 'answer', page: 20, mark: 10, exam: { year: 2023 }, q: 'They spent their holiday [in Tartous].', points: [P('Where did they spend their holiday?', 'where did they spend their holiday', 'where did they spend the holiday')], why: 'كتاب الأنشطة ص 20 (Task A1): "Where did Sam go?" — مكان ← where + did، و spent تعود إلى spend.', tr: 'قضوا عطلتهم في طرطوس. ← أين قضوا عطلتهم؟' },
        { kind: 'recall', ask: 'answer', page: 20, mark: 10, exam: { year: 2024 }, q: 'We went to [the zoo] last Friday.', points: [P('Where did you go last Friday?', 'where did you go last friday', 'where did you go')], why: 'كتاب الأنشطة ص 20 (Task A1): "Where did Sam go? → He went to a cake shop." — مكان ← where + did + go، و We ← you.', tr: 'ذهبنا إلى حديقة الحيوانات يوم الجمعة الماضي. ← أين ذهبتم يوم الجمعة الماضي؟' },
        { kind: 'recall', ask: 'answer', page: 20, mark: 10, exam: { year: 2024 }, q: 'I bought a laptop [to surf the Net].', points: [P('Why did you buy a laptop?', 'why did you buy a laptop', 'why did you buy it', 'why did you buy the laptop')], why: 'كتاب الأنشطة ص 20 (Task A2): "Why did he go there? → He went there to buy his daughter a birthday cake." — to + سبب ← why + did، و bought تعود إلى buy.', tr: 'اشتريت حاسوبا محمولا لأتصفح الإنترنت. ← لماذا اشتريت حاسوبا محمولا؟' },
        { kind: 'recall', ask: 'answer', page: 20, mark: 10, q: 'Salma: ……………\nJohn: Sam went [to a cake shop].', points: [P('Where did Sam go?', 'where did sam go', 'where did he go')], why: 'كتاب الأنشطة ص 20 (Task A1): "Where did Sam go? → He went to a cake shop." — مكان ← where، والماضي البسيط ← did + الفعل بالمصدر.', tr: 'ذهب سام إلى متجر الكعك. ← أين ذهب سام؟' },
        { kind: 'recall', ask: 'answer', page: 20, mark: 10, q: 'Salma: ……………\nJohn: Sam went there [to buy his daughter a birthday cake].', points: [P('Why did Sam go there?', 'why did sam go there', 'why did he go there', 'why did sam go to the cake shop', 'why did he go to the cake shop')], why: 'كتاب الأنشطة ص 20 (Task A2): "Why did he go there? → He went there to buy his daughter a birthday cake."', tr: 'ذهب سام إلى هناك ليشتري لابنته كعكة عيد ميلاد. ← لماذا ذهب سام إلى هناك؟' },
        { kind: 'recall', ask: 'answer', page: 20, mark: 10, q: 'Salma: ……………\nJohn: Sam walked out of the shop [empty-handed].', points: [P('How did Sam walk out of the shop?', 'how did sam walk out', 'how did he walk out', 'how did sam go out', 'how did he go out')], why: 'كتاب الأنشطة ص 20 (Task A4): "How did Sam go out of the store? → He walked out of the store empty-handed…"', tr: 'خرج سام من المتجر خالي الوفاض. ← كيف خرج سام من المتجر؟' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, q: 'Salma: ……………\nJohn: He was playing football [at 10 am yesterday].', points: [P('When was he playing football?', 'when was he playing football', 'what time was he playing football')], why: 'كتاب الأنشطة ص 21 (Uses): "He was playing football at 10 am yesterday." — وقت ← when، والسؤال بالماضي المستمر: was + he + playing.', tr: 'كان يلعب كرة القدم عند الساعة 10 صباح البارحة. ← متى كان يلعب كرة القدم؟' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, q: 'Salma: ……………\nJohn: Tom was wrapping [the gift] when I walked into the room.', points: [P('What was Tom wrapping when you walked into the room?', 'what was tom wrapping', 'what was he wrapping')], why: 'كتاب الأنشطة ص 21 (Exercise B): "Tom was wrapping the gift when I walked into the room." — شيء ← what + was + الفاعل + ing.', tr: 'كان توم يغلف الهدية عندما دخلت الغرفة. ← ماذا كان توم يغلف عندما دخلت الغرفة؟' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, q: 'Salma: ……………\nJohn: [Anne] was writing a letter while Steve was reading the newspaper.', points: [P('Who was writing a letter?', 'who was writing a letter', 'who was writing')], why: 'كتاب الأنشطة ص 21 (Uses): "Anne was writing a letter while Steve was reading the newspaper." — السؤال عن الفاعل ← who بلا قلب: who was writing…', tr: 'كانت آن تكتب رسالة بينما كان ستيف يقرأ الجريدة. ← من كان يكتب رسالة؟' },
        { kind: 'recall', ask: 'answer', page: 31, mark: 10, q: 'Salma: ……………\nJohn: I lost [10 kg] by cutting out soda.', points: [P('How many kilos did you lose by cutting out soda?', 'how many kilos did you lose', 'how many kg did you lose', 'how many kilograms did you lose', 'how much weight did you lose')], why: 'كتاب الطالب ص 31 (نص الاستماع): "I lost 10 kg by cutting out soda." — عدد ← how many، وI بالجواب ← you بالسؤال.', tr: 'خسرت 10 كغ بالتوقف عن المشروبات الغازية. ← كم كيلوغراما خسرت بالتوقف عن المشروبات الغازية؟' },
        { kind: 'recall', ask: 'answer', page: 31, mark: 10, q: 'Salma: ……………\nJohn: My friends helped me [by reminding me of the reason why I was doing it].', points: [P('How did your friends help you?', 'how did your friends help you', 'how did they help you')], why: 'كتاب الطالب ص 31 (نص الاستماع): "My friends also really helped me by reminding me of the reason why I was doing it." — طريقة ← how.', tr: 'ساعدني أصدقائي بتذكيري بالسبب الذي كنت أفعل ذلك من أجله. ← كيف ساعدك أصدقاؤك؟' },
        { kind: 'recall', ask: 'answer', page: 31, mark: 10, q: 'Salma: ……………\nJohn: We set out for a day trip [at 5 a.m.].', points: [P('What time did you set out for the day trip?', 'what time did you set out', 'when did you set out')], why: 'كتاب الطالب ص 31 (Writing): "We set out for a day trip quite early at 5 a.m." — ساعة ← what time / when.', tr: 'انطلقنا في رحلة ليوم واحد عند الساعة 5 صباحا. ← في أي ساعة انطلقتم في الرحلة؟' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, q: 'Salma: ……………\nJohn: [Yes], I was preparing dinner while Melanie was working upstairs.', points: [P('Were you preparing dinner?', 'were you preparing dinner', 'were you preparing')], why: 'كتاب الأنشطة ص 21 (Exercise A): "I was preparing dinner while Melanie was working upstairs." — Yes ← سؤال نعم/لا: Were you + ing (كتاب الأنشطة ص 20: "Were you speaking?").', tr: 'نعم، كنت أحضر العشاء بينما كانت ميلاني تعمل في الطابق العلوي. ← هل كنت تحضر العشاء؟' },
      ],
    },

    // ───────────── E: Choose the wrong part ─────────────
    {
      q: 5,
      title: '',
      page: '19 – 31',
      hint: '',
      items: [
        // Official past-paper item
        { kind: 'mcq', page: 19, mark: 5, exam: { year: 2024 }, q: 'Maher (a) decided to (b) visited (c) his friend (d) yesterday.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 19: "Sam walked into a cake shop … to buy his daughter a birthday cake." — بعد to الفعل بالمصدر، حتى لو كانت الجملة بالماضي: الغلط b: visited والصح visit (decided to visit).', tr: 'قرر ماهر زيارة صديقه البارحة.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'Omar (a) was (b) watched TV (c) when his mother (d) entered the room.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 30: "Omar was watching TV when his mother entered the room." — الغلط b: watched والصح watching (was + ing).', tr: 'كان عمر يشاهد التلفاز عندما دخلت أمه الغرفة.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'While (a) she (b) were reading (c) a book, the phone (d) rang.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 30: "While she was reading a book, the phone rang." — الغلط b: were والصح was (she ← was).', tr: 'بينما كانت تقرأ كتابا، رن الهاتف.' },
        { kind: 'mcq', page: 30, mark: 5, q: 'Yesterday (a) at seven o\'clock we (b) was having dinner (c) at (d) the restaurant.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 30: "Yesterday at seven o\'clock we were having dinner at the restaurant." — الغلط b: was والصح were (we ← were).', tr: 'البارحة عند الساعة السابعة كنا نتناول العشاء في المطعم.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'I (a) lost my keys (b) while I (c) was walk (d) to school.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 21: "I lost my keys while I was walking to school." — الغلط c: was walk والصح was walking.', tr: 'أضعت مفاتيحي بينما كنت أمشي إلى المدرسة.' },
        { kind: 'mcq', page: 21, mark: 5, q: 'Anne (a) was writing a letter (b) while Steve (c) were reading (d) the newspaper.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 21: "Anne was writing a letter while Steve was reading the newspaper." — الغلط c: were والصح was (Steve مفرد).', tr: 'كانت آن تكتب رسالة بينما كان ستيف يقرأ الجريدة.' },
        { kind: 'mcq', page: 19, mark: 5, q: 'Sam (a) walked (b) into a cake shop to (c) bought his daughter (d) a birthday cake.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 19: "Sam walked into a cake shop … to buy his daughter a birthday cake." — الغلط c: bought والصح buy (بعد to المصدر).', tr: 'دخل سام متجرا للكعك ليشتري لابنته كعكة عيد ميلاد.' },
        { kind: 'mcq', page: 29, mark: 5, q: 'The ability to make a decision and (a) stick to it (b) are the cornerstone (c) of good (d) leadership skills.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 29: "The ability to make a decision and stick to it is the cornerstone of good leadership skills." — الغلط b: are والصح is (الفاعل The ability مفرد).', tr: 'القدرة على اتخاذ القرار والالتزام به هي حجر الزاوية في مهارات القيادة الجيدة.' },
        { kind: 'mcq', page: 31, mark: 5, q: 'I (a) lost 10 kg (b) by (c) cut out (d) soda.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الطالب ص 31 (نص الاستماع): "I lost 10 kg by cutting out soda." — الغلط c: cut والصح cutting (بعد by الفعل بـ ing).', tr: 'خسرت 10 كغ بالتوقف عن المشروبات الغازية.' },
      ],
    },

    // ───────────── F: Writing ─────────────
    {
      q: 6,
      title: '',
      page: '31',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 31,
          mark: 40,
          need: 3,
          exam: { year: 2022, q: 'استثنائية' },
          q: 'Write a 50-word paragraph about the following topic: "A journey you have made"\n- Where/When did you go?\n- Who went with you?\n- How did you go?\n- What did you take with you?\n- What did you do there?',
          tr: 'اكتب فقرة من 50 كلمة عن الموضوع: "رحلة قمت بها" — أين ومتى ذهبت؟ من ذهب معك؟ كيف ذهبت؟ ماذا أخذت معك؟ ماذا فعلت هناك؟',
          points: [
            P('Last summer, I went on a journey to a village near the mountains.', 'last summer', 'journey', 'village'),
            P('My family and my best friend went with me.', 'my family', 'went with me', 'friend'),
            P('We went there by car and set out early at 5 a.m.', 'by car', 'set out', 'early'),
            P('We took some food, water and a camera with us.', 'food', 'camera', 'took'),
            P('First, we rented some bikes to cycle around the village, then we visited some ancient houses.', 'rented some bikes', 'cycle', 'ancient houses'),
            P('Finally, we had lunch with the friendly villagers and enjoyed everything there.', 'lunch', 'villagers', 'enjoyed'),
          ],
          why: 'كتاب الطالب ص 31 (Writing): "We set out for a day trip quite early at 5 a.m. … we rented some bikes to cycle around the village. Then, we visited some 400-year-old ancient houses …" — موضوع دورة 2022 الاستثنائية، بالماضي البسيط وكلمات الترتيب First … Then … Finally.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 31,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about a visit you have made to a village.\n- lifestyle\n- local people\n- difference between village life and city life',
          tr: 'اكتب فقرة من 50 كلمة عن زيارة قمت بها إلى قرية — أسلوب الحياة، السكان المحليون، الفرق بين حياة القرية وحياة المدينة.',
          points: [
            P('Last month, my group visited a small village to escape the noise of the city.', 'visited a village', 'village', 'noise of the city'),
            P('The village lifestyle was simple and peaceful.', 'simple', 'peaceful', 'lifestyle'),
            P('Local people were kind and worked together every day.', 'local people', 'kind', 'worked together'),
            P('Life there was slower than city life.', 'slower', 'city life', 'quieter'),
            P('We enjoyed fresh air, clean streets, and friendly faces.', 'fresh air', 'clean', 'friendly'),
            P('This visit taught me that simple living brings real comfort.', 'taught me', 'comfort'),
          ],
          why: 'كتاب الطالب ص 31 (Writing): "My group decided to visit a village because we wanted to get away from the noise of the city. We wanted to get an insight into the lifestyle of the local people there." — الفقرة المعروضة نموذج للتدريب فقط، تصف فيها أسلوب الحياة والسكان والفرق بين القرية والمدينة.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 22,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about a decision you have made recently. What are the steps you have followed?\n- What was your decision about?\n- When did you make it?\n- What was the result?\n- How did you feel about it?',
          tr: 'اكتب فقرة من 50 كلمة عن قرار اتخذته مؤخرا. ما الخطوات التي اتبعتها؟ — عم كان قرارك؟ متى اتخذته؟ ما كانت النتيجة؟ كيف شعرت حياله؟',
          points: [
            P('Recently I decided to study every evening to improve my skills.', 'decided', 'study every evening', 'improve'),
            P('I made this decision last month after feeling that I was wasting time.', 'last month', 'wasting time'),
            P('First I planned a daily schedule, then I chose a quiet place to study.', 'first', 'schedule', 'quiet place'),
            P('After a week I saw good results.', 'good results', 'result'),
            P('I felt proud and more confident because I followed my plan.', 'proud', 'confident', 'followed my plan'),
          ],
          why: 'كتاب الأنشطة ص 22 (Writing): "Write about a decision you have made recently. What are the steps you have followed?" — Keep in mind: First/At first … Then/After that … Finally/At last. الدليل ص 37: Answers vary، فالفقرة المعروضة نموذج للتدريب فقط.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 31,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about a day trip you made. Use: first, then, after that, finally.\n- When did you set out?\n- What did you do there?\n- How did you feel?',
          tr: 'اكتب فقرة من 50 كلمة عن رحلة ليوم واحد قمت بها، مستخدما: أولا، ثم، بعد ذلك، أخيرا — متى انطلقت؟ ماذا فعلت هناك؟ كيف شعرت؟',
          points: [
            P('We set out for a day trip quite early at 5 a.m.', 'set out', 'day trip', 'early'),
            P('First, after a long drive, we got to the village and rented some bikes to cycle around it.', 'first', 'rented some bikes', 'cycle'),
            P('Then, we visited some 400-year-old ancient houses.', 'then', 'ancient houses', 'visited'),
            P('After that, we had lunch and the food was wonderful.', 'after that', 'lunch', 'wonderful'),
            P('In the afternoon, we joined a cooking class with the friendly villagers.', 'cooking class', 'villagers'),
            P('Finally, we enjoyed everything in the village and hoped to have a longer trip.', 'finally', 'enjoyed', 'longer trip'),
          ],
          why: 'كتاب الطالب ص 31 (Writing): الفقرة بكلمات الترتيب "First … Then … After that … Finally" (الجواب: First · Then · After that · Finally)؛ النموذج مأخوذ من فقرة الكتاب.',
        },
      ],
    },
  ],
}
