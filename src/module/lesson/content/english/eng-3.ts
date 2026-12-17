import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 3 «A More Comfortable Life» (الموديول 2 «The future world»)،
// كتاب الطالب ص 16 – 20، كتاب الأنشطة ص 11 – 13. المرجع: research/english-grade9/notes/u-3.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، will / going to، أصوات /e/ و /i:/، أدوات ربط، حروف جر، أفعال شاذة)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// النصوص مقصوصة جمل كاملة من الكتاب بلا إعادة صياغة. نص «Living in Space» نفسه إجا بدورة 2022.
export const eng_3: LessonContent = {
  id: 'eng-3',
  title: 'A More Comfortable Life',
  pages: '16 – 20',
  unitKey: 'eng-2',
  rules: { page: '16', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: 'Read the text then choose the correct answer',
      page: '11 – 17',
      hint: '',
      items: [
        // نصوص الدورات الرسمية
        {
          kind: 'exercise',
          page: 11,
          exam: { year: 2022 },
          why: 'كتاب الأنشطة ص 11: Reading «Living in Space» — نص دورة 2022 مقصوص من الكتاب.',
          q:
            'By the end of this century, there will be permanent settlements that will allow people to lead a normal life in space. Hundreds of astronauts are going to work and live in the space station, which will take ten years to build. In some way, living on the moon will be easier than living on a space station and it will be cheaper because people won\'t bring everything from Earth by rockets. The space city will be like a gigantic glass wheel that will contain buildings, factories and special meeting places. Inside it, people won\'t live differently from small towns on Earth. It will have air so that inhabitants can breathe and they won\'t need to wear special space suits inside the buildings. Scientists also believe that they will obtain water from a large ice lake on the moon.',
          tr:
            'بحلول نهاية هذا القرن، ستكون هناك مستوطنات دائمة تسمح للناس بأن يعيشوا حياة طبيعية في الفضاء. المئات من رواد الفضاء سيعملون ويعيشون في المحطة الفضائية، والتي سيستغرق بناؤها عشر سنوات. بطريقة ما، سيكون العيش على القمر أسهل من العيش في محطة فضائية وسيكون أرخص لأن الناس لن يحضروا كل شيء من الأرض بواسطة الصواريخ. ستكون مدينة الفضاء مثل عجلة زجاجية عملاقة تحتوي على مبانٍ ومصانع وأماكن اجتماعات خاصة. داخلها، لن يعيش الناس بشكل مختلف عن المدن الصغيرة على الأرض. سيكون بها هواء حتى يتمكن السكان من التنفس ولن يحتاجوا إلى ارتداء بدلات فضائية خاصة داخل المباني. يعتقد العلماء أيضاً أنهم سيحصلون على الماء من بحيرة جليدية كبيرة على القمر.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Life in the space city will be ……………………..', choices: ['different', 'difficult', 'ordinary', 'strange'], answer: 2, mark: 10, tr: 'ستكون الحياة في مدينة الفضاء ……', why: 'كتاب الأنشطة ص 11: "permanent settlements that will allow people to lead a normal life in space … Inside it, people won\'t live differently from small towns on the Earth." — normal = ordinary.' },
                { q: 'Living on a space station will …… than on the moon.', choices: ['cost less money', 'be cheaper', 'be more expensive', 'be easier'], answer: 2, mark: 10, tr: 'العيش في محطة فضائية سوف …… من العيش على القمر.', why: 'كتاب الأنشطة ص 11: "living on the moon will be easier than living in a space station and it will be cheaper" — أي أن العيش في محطة الفضاء أغلى.' },
                { q: 'People in the space city will get water from ………… on the moon.', choices: ['a fresh river', 'a large ocean', 'a deep well', 'a huge area of ice'], answer: 3, mark: 10, tr: 'سيحصل الناس في مدينة الفضاء على الماء من …… على القمر.', why: 'كتاب الأنشطة ص 11: "they will obtain water from a large ice lake on the moon." — a large ice lake = a huge area of ice.' },
                { q: 'The space city will have ……………… in it.', choices: ['glass wheels', 'treasures', 'different buildings', 'no inhabitants'], answer: 2, mark: 10, tr: 'سيكون في مدينة الفضاء ……', why: 'كتاب الأنشطة ص 11: "a gigantic glass wheel that will contain buildings, factories and special meeting places." — المدينة نفسها مثل عجلة زجاجية، وفيها أبنية مختلفة.' },
                { q: 'Inhabitants inside the buildings in the space city will breathe ………………', choices: ['using special tools', 'like on earth', 'by wearing special suits', 'through helmets'], answer: 1, mark: 10, tr: 'سيتنفس السكان داخل المباني في مدينة الفضاء ……', why: 'كتاب الأنشطة ص 11: "It will have air so that inhabitants can breathe and they won\'t need to wear special space-suits inside the buildings." — يتنفسون بشكل طبيعي كما على الأرض.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          exam: { year: 2024 },
          why: 'كتاب الطالب ص 17: Reading «Life in the Future» — نص دورة 2024 مقصوص من الكتاب.',
          q:
            'Futurologists predict that life will be very different in all fields. I think that in the future we will have a more comfortable life. This will be obvious in all aspects of life. First, as for education, people will have better education because of technology. E-books will replace traditional books and students will not have to go to schools every day as they will study at home through online teaching. Second, health will improve. New medicines will help people get better. Robots will help doctors and sometimes replace them. Moreover, scientists and researchers are going to find cure to many diseases like cancer.\n' +
            'Third, hunger will stop all over the world. People will grow new types of plants everywhere even on the roofs of buildings.',
          tr:
            'يتوقع علماء المستقبل أن الحياة ستكون مختلفة جداً في جميع المجالات. أعتقد أننا سنعيش حياة أكثر راحة في المستقبل. سيكون هذا واضحاً في جميع جوانب الحياة. أولاً، بالنسبة للتعليم، سيحصل الناس على تعليم أفضل بسبب التكنولوجيا. ستحل الكتب الإلكترونية محل الكتب التقليدية، ولن يضطر الطلاب إلى الذهاب إلى المدارس كل يوم لأنهم سيدرسون في المنزل من خلال التعليم عبر الإنترنت. ثانياً، ستتحسن الصحة. أدوية جديدة ستساعد الناس على التحسن. سوف تساعد الروبوتات الأطباء وفي بعض الأحيان تحل محلهم. أضف إلى ذلك، سيجد العلماء والباحثون علاجاً للعديد من الأمراض مثل السرطان.\n' +
            'ثالثاً، سينتهي الجوع في كل أنحاء العالم. سوف يزرع الناس أنواعاً جديدة من النباتات في كل مكان حتى على أسطح المباني.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Using technology will allow the students to……', choices: ['do limited activities', 'attend lessons at home', 'get less information', 'use traditional books'], answer: 1, mark: 10, tr: 'استخدام التكنولوجيا سيسمح للطلاب بأن ……', why: 'كتاب الطالب ص 17: "students will not have to go to schools every day as they will study at home through on-line teaching."' },
                { q: 'People will enjoy a healthier life because…….', choices: ['scientists will discover new medicines', 'many diseases may appear', 'people will receive normal treatment', 'doctors will replace robots'], answer: 0, mark: 10, tr: 'سيتمتع الناس بحياة أكثر صحة لأن ……', why: 'كتاب الطالب ص 17: "Second, health will improve. … New medicines will help people get better. … scientists and researchers will find cure to many diseases like Aids and cancer."' },
                { q: 'Futurologists think that life in the future will be…….', choices: ['the same', 'changing', 'difficult', 'dangerous'], answer: 1, mark: 10, tr: 'يعتقد علماء المستقبل أن الحياة في المستقبل ستكون ……', why: 'كتاب الطالب ص 17: "Futurologists predict that life will probably be very different in all the fields of activity" — مختلفة = متغيرة (changing).' },
                { q: 'Growing new types of plants…….people to get enough food.', choices: ['avoids', 'stops', 'helps', 'prevents'], answer: 2, mark: 10, tr: 'زراعة أنواع جديدة من النباتات …… الناس على الحصول على ما يكفي من الطعام.', why: 'كتاب الطالب ص 17: "Fourth, hunger will come to an end. People will grow new types of crops everywhere even on the roofs of buildings." — الزراعة تساعد الناس على إنهاء الجوع.' },
                { q: 'The main idea of the text is……..', choices: ['how to take medicines', 'teaching at schools', 'using roofs to grow plants', 'life in the future'], answer: 3, mark: 10, tr: 'الفكرة الرئيسية للنص هي ……', why: 'كتاب الطالب ص 17: عنوان النص «Life in the Future» وأول جملة: "Life in the future will be very different."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          why: 'كتاب الطالب ص 17: Reading «Life in the Future».',
          q:
            'Life in the future will be very different. Futurologists predict that life will probably be very different in all the fields of activity, from entertainment to technology. I think that in the future we will have a more comfortable life. This will be obvious in all aspects of life.\n' +
            'First, as for education, people will have better education because of technology. E-books will replace traditional books, robots will replace teachers, and students will not have to go to schools every day as they will study at home through on-line teaching. So even absent students will learn.\n' +
            'Second, health will improve. New medicines will help people get better. Robots will help doctors and sometimes replace them. So people will live longer.\n' +
            'Fourth, hunger will come to an end. People will grow new types of crops everywhere even on the roofs of buildings.',
          tr:
            'ستكون الحياة في المستقبل مختلفة جداً. يتوقع علماء المستقبل أن الحياة ربما تكون مختلفة جداً في جميع مجالات النشاط، من الترفيه إلى التكنولوجيا. أعتقد أننا سنعيش حياة أكثر راحة في المستقبل. سيكون هذا واضحاً في جميع جوانب الحياة.\n' +
            'أولاً، بالنسبة للتعليم، سيحصل الناس على تعليم أفضل بسبب التكنولوجيا. ستحل الكتب الإلكترونية محل الكتب التقليدية، وستحل الروبوتات محل المعلمين، ولن يضطر الطلاب إلى الذهاب إلى المدارس كل يوم لأنهم سيدرسون في المنزل من خلال التعليم عبر الإنترنت. لذلك حتى الطلاب الغائبون سوف يتعلمون.\n' +
            'ثانياً، ستتحسن الصحة. أدوية جديدة ستساعد الناس على التحسن. سوف تساعد الروبوتات الأطباء وفي بعض الأحيان تحل محلهم. لذلك سيعيش الناس لفترة أطول.\n' +
            'رابعاً، سينتهي الجوع. سوف يزرع الناس أنواعاً جديدة من المحاصيل في كل مكان حتى على أسطح المباني.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The writer thinks that in the future we will have a …… life.', choices: ['more difficult', 'more comfortable', 'worse', 'shorter'], answer: 1, mark: 10, tr: 'يعتقد الكاتب أننا سنعيش في المستقبل حياة ……', why: 'كتاب الطالب ص 17: "I think that in the future we will have a more comfortable life."' },
                { q: 'Students will study at home through ……', choices: ['traditional books', 'robots only', 'on-line teaching', 'absent students'], answer: 2, mark: 10, tr: 'سيدرس الطلاب في المنزل من خلال ……', why: 'كتاب الطالب ص 17: "students will not have to go to schools every day as they will study at home through on-line teaching."' },
                { q: 'The word "replace" in paragraph 2 means ……', choices: ['take the place of', 'make something better', 'say something will happen', 'grow plants'], answer: 0, mark: 10, tr: 'كلمة "replace" في الفقرة 2 تعني ……', why: 'كتاب الطالب ص 17 (Key Words): "replace: take the place of".' },
                { q: 'People will live longer because ……', choices: ['they will go to schools every day', 'robots will grow crops', 'they will read e-books', 'new medicines will help people get better'], answer: 3, mark: 10, tr: 'سيعيش الناس لفترة أطول لأن ……', why: 'كتاب الطالب ص 17: "New medicines will help people get better. … So people will live longer."' },
                { q: 'People will grow new types of crops even ……', choices: ['on the roofs of buildings', 'in space', 'in schools', 'in hospitals'], answer: 0, mark: 10, tr: 'سوف يزرع الناس أنواعاً جديدة من المحاصيل حتى ……', why: 'كتاب الطالب ص 17: "People will grow new types of crops everywhere even on the roofs of buildings."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 11,
          why: 'كتاب الأنشطة ص 11: Reading «Living in Space» (نفس نص دورة 2022، نسخة الكتاب).',
          q:
            'Someday people will live in space. By the end of this century, there will be permanent settlements that will allow people to lead a normal life in space. Hundreds of astronauts are going to work and live in the space station, which will take ten years to build. In some way, living on the moon will be easier than living in a space station and it will be cheaper because people won\'t bring everything from the Earth by rockets.\n' +
            'The space city will be like a gigantic glass wheel that will contain buildings, factories and special meeting places. It will have air so that inhabitants can breathe and they won\'t need to wear special space-suits inside the buildings. Scientists also believe that they will obtain water from a large ice lake on the moon.\n' +
            'The first group of astronauts will live on the moon for six months and then they will return to the Earth and another group will travel.',
          tr:
            'يوماً ما سيعيش الناس في الفضاء. بحلول نهاية هذا القرن، ستكون هناك مستوطنات دائمة تسمح للناس بأن يعيشوا حياة طبيعية في الفضاء. المئات من رواد الفضاء سيعملون ويعيشون في المحطة الفضائية، والتي سيستغرق بناؤها عشر سنوات. بطريقة ما، سيكون العيش على القمر أسهل من العيش في محطة فضائية وسيكون أرخص لأن الناس لن يحضروا كل شيء من الأرض بواسطة الصواريخ.\n' +
            'ستكون مدينة الفضاء مثل عجلة زجاجية عملاقة تحتوي على مبانٍ ومصانع وأماكن اجتماعات خاصة. سيكون بها هواء حتى يتمكن السكان من التنفس ولن يحتاجوا إلى ارتداء بدلات فضائية خاصة داخل المباني. يعتقد العلماء أيضاً أنهم سيحصلون على الماء من بحيرة جليدية كبيرة على القمر.\n' +
            'ستعيش المجموعة الأولى من رواد الفضاء على القمر لمدة ستة أشهر ثم سيعودون إلى الأرض وستسافر مجموعة أخرى.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The space station will take …… to build.', choices: ['six months', 'a hundred years', 'ten years', 'one year'], answer: 2, mark: 10, tr: 'سيستغرق بناء المحطة الفضائية ……', why: 'كتاب الأنشطة ص 11: "the space station, which will take ten years to build."' },
                { q: 'Living on a space station will …… than on the moon.', choices: ['cost less money', 'be cheaper', 'be more expensive', 'be easier'], answer: 2, mark: 10, tr: 'العيش في محطة فضائية سوف …… من العيش على القمر.', why: 'كتاب الأنشطة ص 11: "living on the moon will be easier than living in a space station and it will be cheaper" — أي أن العيش في محطة الفضاء أغلى (سؤال دورة 2022).' },
                { q: 'The space city will be like a gigantic ……', choices: ['rocket', 'glass wheel', 'ice lake', 'factory'], answer: 1, mark: 10, tr: 'ستكون مدينة الفضاء مثل …… عملاق.', why: 'كتاب الأنشطة ص 11: "The space city will be like a gigantic glass wheel".' },
                { q: 'Scientists believe that they will obtain water from ……', choices: ['the Earth', 'rockets', 'the space station', 'a large ice lake on the moon'], answer: 3, mark: 10, tr: 'يعتقد العلماء أنهم سيحصلون على الماء من ……', why: 'كتاب الأنشطة ص 11: "they will obtain water from a large ice lake on the moon."' },
                { q: 'The first group of astronauts will live on the moon for ……', choices: ['six months', 'ten years', 'three days', 'a century'], answer: 0, mark: 10, tr: 'ستعيش المجموعة الأولى من رواد الفضاء على القمر لمدة ……', why: 'كتاب الأنشطة ص 11: "The first group of astronauts will live on the moon for six months".' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 13,
          why: 'كتاب الأنشطة ص 13: Listening «My Goal and Expectations» (نص الاستماع بالدليل ص 73 – 74).',
          q:
            'I often wonder about my future as I\'m going to finish school. My goal for the future is to become an architect. I would like to do this profession to serve my country, help poor people who can\'t afford money to build their houses and to create new artistic designs for a more beautiful world.\n' +
            'However, in order to achieve this goal, I should exert great efforts in my education. First, I must work hard in order to pass my exams with excellent average, then I\'m going to choose mathematics, the branch I like. After I go to a secondary school, I\'ll spend all my time preparing for my baccalaureate exam. As soon as I pass my exam and graduate from college, I\'ll run my architecture office to be the most creative, modest and successful architect in my country.',
          tr:
            'كثيراً ما أفكر في مستقبلي لأنني سأنهي المدرسة. هدفي في المستقبل هو أن أصبح مهندساً معمارياً. أود أن أعمل في هذه المهنة لأخدم بلدي، وأساعد الفقراء الذين لا يملكون المال لبناء بيوتهم، ولأبتكر تصاميم فنية جديدة من أجل عالم أجمل.\n' +
            'ولكن، لكي أحقق هذا الهدف، يجب أن أبذل جهوداً كبيرة في دراستي. أولاً، يجب أن أدرس بجد لكي أنجح في امتحاناتي بمعدل ممتاز، ثم سأختار الرياضيات، الفرع الذي أحبه. بعد أن أذهب إلى المدرسة الثانوية، سأقضي كل وقتي في التحضير لامتحان البكالوريا. حالما أنجح في امتحاني وأتخرج من الجامعة، سأدير مكتبي الهندسي لأكون المهندس المعماري الأكثر إبداعاً وتواضعاً ونجاحاً في بلدي.',
          trOwn: true,
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Malik\'s goal for the future is to become ……', choices: ['a doctor', 'a teacher', 'a pilot', 'an architect'], answer: 3, mark: 10, tr: 'هدف مالك في المستقبل هو أن يصبح ……', why: 'كتاب الأنشطة ص 13 (الدليل ص 73): "My goal for the future is to become an architect."' },
                { q: 'He would like to have this job to ……', choices: ['serve his country', 'earn much money', 'help sick people', 'travel abroad'], answer: 0, mark: 10, tr: 'يرغب في هذه المهنة لكي ……', why: 'كتاب الأنشطة ص 13: "I would like to do this profession to serve my country".' },
                { q: 'In order to achieve his goal, Malik should ……', choices: ['change his school', 'exert great efforts in his education', 'go abroad', 'stop studying'], answer: 1, mark: 10, tr: 'لكي يحقق هدفه، يجب على مالك أن ……', why: 'كتاب الأنشطة ص 13: "in order to achieve this goal, I should exert great efforts in my education."' },
                { q: 'Malik is going to choose ……, the branch he likes.', choices: ['science', 'history', 'mathematics', 'literature'], answer: 2, mark: 10, tr: 'سيختار مالك ……، الفرع الذي يحبه.', why: 'كتاب الأنشطة ص 13: "then I\'m going to choose mathematics, the branch I like."' },
                { q: 'He will run his …… in his country.', choices: ['library', 'pharmacy', 'school', 'office'], answer: 3, mark: 10, tr: 'سيدير …… الخاص به في بلده.', why: 'كتاب الأنشطة ص 13: "I\'ll run my architecture office".' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: نص + صح/غلط ─────────────
    {
      q: 2,
      title: 'Read the text then write True or False',
      page: '17 – 19',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 19,
          why: 'كتاب الطالب ص 19: Listening — Steve and Lisa (نص الاستماع بالدليل ص 65).',
          q:
            'Steve: I think a lot of things will change in the future. India will be the first largest economy in the world replacing China. India will have many problems with its demographics. The world will also have a lot of problems with the pollution and the climate changing. We will need to find other resources, because there will be more than nine billion people on Earth.\n' +
            'Lisa: Our world will not be the same in the future. We will improve our technology and everybody will be able to speak at least five languages. People will live peacefully and different countries will not have nuclear weapons. We will be able to explore the space and to find other planets where people can live.',
          tr:
            'ستيف: أعتقد أن أشياء كثيرة ستتغير في المستقبل. ستصبح الهند أكبر اقتصاد في العالم بدلاً من الصين. ستواجه الهند مشاكل كثيرة في عدد سكانها. وسيواجه العالم أيضاً مشاكل كثيرة مع التلوث وتغيّر المناخ. سنحتاج إلى إيجاد موارد أخرى، لأنه سيكون هناك أكثر من تسعة مليارات شخص على الأرض.\n' +
            'ليزا: لن يكون عالمنا كما هو في المستقبل. سنطوّر تقنياتنا وسيتمكن كل شخص من التحدث بخمس لغات على الأقل. سيعيش الناس بسلام ولن تمتلك الدول المختلفة أسلحة نووية. سنتمكن من استكشاف الفضاء وإيجاد كواكب أخرى يستطيع الناس العيش عليها.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'In the future, India will be the first largest economy in the world.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'في المستقبل، ستكون الهند أكبر اقتصاد في العالم.', why: 'كتاب الطالب ص 19 (الدليل ص 65): "India will be the first largest economy in the world replacing China."' },
                { q: 'China will have many problems with its demographics.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'ستواجه الصين مشاكل كثيرة في عدد سكانها.', why: 'كتاب الطالب ص 19: "India will have many problems with its demographics." (وليس الصين)' },
                { q: 'There will be more than nine billion people on Earth.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'سيكون هناك أكثر من تسعة مليارات شخص على الأرض.', why: 'كتاب الطالب ص 19: "there will be more than nine billion people on Earth."' },
                { q: 'Different countries will have nuclear weapons.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'ستمتلك الدول المختلفة أسلحة نووية.', why: 'كتاب الطالب ص 19: "different countries will not have nuclear weapons."' },
                { q: 'Everybody will be able to speak at least five languages.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'سيتمكن كل شخص من التحدث بخمس لغات على الأقل.', why: 'كتاب الطالب ص 19: "everybody will be able to speak at least five languages."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 11,
          why: 'كتاب الأنشطة ص 11: Reading «Living in Space».',
          q:
            'Someday people will live in space. By the end of this century, there will be permanent settlements that will allow people to lead a normal life in space. The space city will be like a gigantic glass wheel that will contain buildings, factories and special meeting places. Inside it, people won\'t live differently from small towns on the Earth. It will have air so that inhabitants can breathe and they won\'t need to wear special space-suits inside the buildings.\n' +
            'People won\'t have to do housework because robots will do that for them. Food won\'t be a problem, as settlers won\'t need to eat. Instead, they will take a pill three times a day. Life on the moon will be just the beginning. We hope they will use the knowledge we get there to plan expeditions to Mars, Mercury and even Pluto.',
          tr:
            'يوماً ما سيعيش الناس في الفضاء. بحلول نهاية هذا القرن، ستكون هناك مستوطنات دائمة تسمح للناس بأن يعيشوا حياة طبيعية في الفضاء. ستكون مدينة الفضاء مثل عجلة زجاجية عملاقة تحتوي على مبانٍ ومصانع وأماكن اجتماعات خاصة. داخلها، لن يعيش الناس بشكل مختلف عن المدن الصغيرة على الأرض. سيكون بها هواء حتى يتمكن السكان من التنفس ولن يحتاجوا إلى ارتداء بدلات فضائية خاصة داخل المباني.\n' +
            'لن يضطر الناس إلى القيام بالأعمال المنزلية لأن الروبوتات ستقوم بذلك نيابة عنهم. لن يكون الطعام مشكلة، لأن المستوطنين لن يحتاجوا إلى تناول الطعام. بدلاً من ذلك، سوف يأخذون حبة ثلاث مرات في اليوم. ستكون الحياة على القمر مجرد البداية. نأمل أن يستخدموا المعرفة التي نحصل عليها هناك لتخطيط رحلات استكشافية إلى المريخ وعطارد وحتى بلوتو.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Nowadays, it is possible for people to live on the moon.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'في الوقت الحاضر، من الممكن أن يعيش الناس على القمر.', why: 'كتاب الأنشطة ص 12 (الدليل ص 32): "Someday it will be possible for people to live on the moon." — النص: "Someday people will live in space."' },
                { q: 'People will need to wear special space-suits inside the buildings.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيحتاج الناس إلى ارتداء بدلات فضائية خاصة داخل المباني.', why: 'كتاب الأنشطة ص 11: "they won\'t need to wear special space-suits inside the buildings."' },
                { q: 'Robots will do the housework for people.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'ستقوم الروبوتات بالأعمال المنزلية عن الناس.', why: 'كتاب الأنشطة ص 11: "People won\'t have to do housework because robots will do that for them."' },
                { q: 'Settlers will cook three meals a day.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيطبخ المستوطنون ثلاث وجبات في اليوم.', why: 'كتاب الأنشطة ص 11: "settlers won\'t need to eat. Instead, they will take a pill three times a day."' },
                { q: 'People hope to plan expeditions to Mars, Mercury and even Pluto.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'يأمل الناس أن يخططوا لرحلات استكشافية إلى المريخ وعطارد وحتى بلوتو.', why: 'كتاب الأنشطة ص 11: "We hope they will use the knowledge we get there to plan expeditions to Mars, Mercury and even Pluto."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          why: 'كتاب الطالب ص 17: Reading «Life in the Future».',
          q:
            'First, as for education, people will have better education because of technology. E-books will replace traditional books, robots will replace teachers, and students will not have to go to schools every day as they will study at home through on-line teaching.\n' +
            'Second, health will improve. Technology will also play a very important role in that. Add to that, scientists and researchers will find cure to many diseases like Aids and cancer.\n' +
            'Third, housing problems will end. People will build houses everywhere. So everyone will have a place to live in.\n' +
            'Fifth and last, world peace will spread because of all the previous aspects. The world will have nothing to fight for. Everyone will have education, health, home and food. So everyone will be happier and love will be everywhere.',
          tr:
            'أولاً، بالنسبة للتعليم، سيحصل الناس على تعليم أفضل بسبب التكنولوجيا. ستحل الكتب الإلكترونية محل الكتب التقليدية، وستحل الروبوتات محل المعلمين، ولن يضطر الطلاب إلى الذهاب إلى المدارس كل يوم لأنهم سيدرسون في المنزل من خلال التعليم عبر الإنترنت.\n' +
            'ثانياً، ستتحسن الصحة. ستلعب التكنولوجيا أيضاً دوراً مهماً جداً في ذلك. أضف إلى ذلك، سيجد العلماء والباحثون علاجاً للعديد من الأمراض مثل الإيدز والسرطان.\n' +
            'ثالثاً، ستنتهي مشاكل الإسكان. سيبني الناس منازل في كل مكان. لذلك سيكون لكل شخص مكان للعيش فيه.\n' +
            'خامساً وأخيراً، سينتشر السلام العالمي بسبب كل الجوانب السابقة. لن يكون للعالم ما يقاتل من أجله. كل شخص سوف يحصل على التعليم والصحة والمنزل والغذاء. لذلك سيكون الجميع أكثر سعادة وسيكون الحب في كل مكان.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'E-books will replace traditional books.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'ستحل الكتب الإلكترونية محل الكتب التقليدية.', why: 'كتاب الطالب ص 17: "E-books will replace traditional books".' },
                { q: 'Students will have to go to schools every day.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيضطر الطلاب إلى الذهاب إلى المدارس كل يوم.', why: 'كتاب الطالب ص 17: "students will not have to go to schools every day as they will study at home through on-line teaching."' },
                { q: 'Scientists will find cure to many diseases like Aids and cancer.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'سيجد العلماء علاجاً للعديد من الأمراض مثل الإيدز والسرطان.', why: 'كتاب الطالب ص 17: "scientists and researchers will find cure to many diseases like Aids and cancer."' },
                { q: 'Housing problems will get worse.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'ستزداد مشاكل الإسكان سوءاً.', why: 'كتاب الطالب ص 17: "Third, housing problems will end. … So everyone will have a place to live in."' },
                { q: 'The world will have nothing to fight for.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'لن يكون للعالم ما يقاتل من أجله.', why: 'كتاب الطالب ص 17: "The world will have nothing to fight for."' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات وقواعد وأصوات) ─────────────
    {
      q: 3,
      title: 'Choose the correct answer a, b, c or d',
      page: '17 – 20',
      hint: '',
      items: [
        // أسئلة الدورات الرسمية
        { kind: 'mcq', page: 20, mark: 5, exam: { year: 2023 }, q: 'I love English. It is my favourite……..', options: ['subject', 'game', 'operation', 'tool'], answer: 0, tr: 'أحب اللغة الإنكليزية. إنها مادتي المفضلة.', why: 'كتاب الطالب ص 20: «I will be an English teacher because it\'s my favourite subject.» — الإنكليزي مادة دراسية = subject.' },
        { kind: 'mcq', page: 20, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: "I can't go to the cinema…… I don't have time.", options: ['so', 'because', 'than', 'or'], answer: 1, tr: 'لا أستطيع الذهاب إلى السينما لأنه ليس لدي وقت.', why: 'كتاب الطالب ص 20: «I will be an English teacher because it\'s my favourite subject.» — because قبل السبب: عدم وجود الوقت هو سبب عدم الذهاب.' },
        { kind: 'mcq', page: 18, mark: 5, exam: { year: 2023 }, q: 'His father suffers from a heart…..', options: ['disease', 'peace', 'mistake', 'insurance'], answer: 0, tr: 'يعاني والده من مرض في القلب.', why: 'كتاب الطالب ص 18 (Vocabulary 3): "His father suffers from a heart disease." — نفس جملة الكتاب.' },
        { kind: 'mcq', page: 18, mark: 5, exam: { year: 2024 }, q: 'His father suffers from a heart…..', options: ['aspect', 'obstacle', 'disease', 'effect'], answer: 2, tr: 'يعاني والده من مرض في القلب.', why: 'كتاب الطالب ص 18 (Vocabulary 3): "His father suffers from a heart disease." — نفس جملة الكتاب.' },
        { kind: 'mcq', page: 17, mark: 5, exam: { year: 2024 }, q: 'Nowadays, technology plays a very important…..in our life.', options: ['design', 'role', 'sign', 'type'], answer: 1, tr: 'في الوقت الحاضر، تلعب التكنولوجيا دوراً مهماً جداً في حياتنا.', why: 'كتاب الطالب ص 17: "Technology will also play a very important role in that." — play a role = يلعب دور.' },
        { kind: 'mcq', page: 12, mark: 5, exam: { year: 2022 }, q: 'My parents …. us to the museum next Monday.', options: ['were taking', 'have taken', 'had taken', 'are going to take'], answer: 3, tr: 'سيأخذنا والداي إلى المتحف يوم الاثنين القادم.', why: 'كتاب الأنشطة ص 12: "We use going to to talk about plans or intentions in the future. — I am going to visit Aleppo next week." — خطة مقررة بالمستقبل (next Monday) ← are going to take.' },
        { kind: 'mcq', page: 12, mark: 5, exam: { year: 2023 }, q: "I'm not free tomorrow because I…..the doctor.", options: ['am going to see', 'saw', 'have seen', 'see'], answer: 0, tr: 'لست متفرغاً غداً لأنني سأزور الطبيب.', why: 'كتاب الأنشطة ص 12 (Grammar A3): "I am not free tomorrow. I am going to see the doctor." — خطة بالمستقبل ← going to.' },
        { kind: 'mcq', page: 12, mark: 5, exam: { year: 2024 }, q: 'Scientists predict that humans…… on the moon in the future.', options: ['live', 'will live', 'have lived', 'lived'], answer: 1, tr: 'يتوقع العلماء أن البشر سيعيشون على القمر في المستقبل.', why: 'كتاب الأنشطة ص 12: "We use will to talk about predictions with no evidence." وكتاب الطالب ص 17: "Futurologists predict that life will probably be very different" — توقّع بالمستقبل ← will live.' },
        { kind: 'mcq', page: 19, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'The word which has a short vowel sound is ………', options: ['speak', 'feel', 'set', 'seat'], answer: 2, why: 'كتاب الطالب ص 19: set = /e/ قصير، seat و feel = /i:/ طويل (set / seat و fell / feel)؛ speak مثلها /i:/ (ea مثل seat و meat).' },
        { kind: 'mcq', page: 19, mark: 5, exam: { year: 2022 }, q: 'The word which has a long vowel sound is…..', options: ['fit', 'heat', 'kill', 'hit'], answer: 1, why: 'كتاب الطالب ص 19 – 20: الصوت الطويل /i:/ مثل seat, meat, heal ← heat = /i:/ طويل؛ fit, kill, hit صوتها قصير /ɪ/.' },
        { kind: 'mcq', page: 19, mark: 5, exam: { year: 2023 }, q: 'The word which has a short vowel sound is…..', options: ['meet', 'sheet', 'fill', 'heat'], answer: 2, why: 'كتاب الطالب ص 19: meet = /i:/ طويل (met / meet)؛ sheet و heat مثلها /i:/ (ee و ea)؛ fill صوتها قصير /ɪ/.' },
        { kind: 'mcq', page: 19, mark: 5, exam: { year: 2024 }, q: 'The word which has a long vowel sound is…..', options: ['seat', 'sit', 'fit', 'hit'], answer: 0, why: 'كتاب الطالب ص 19: "set / seat" — seat = /i:/ طويل؛ sit, fit, hit صوتها قصير /ɪ/.' },
        // مفردات
        { kind: 'mcq', page: 17, mark: 5, q: 'Someone who forecasts the future based on existing conditions is a ……', options: ['futurologist', 'astronaut', 'architect', 'settler'], answer: 0, tr: 'معنى الكلمة futurologist: عالم مستقبل، شخص يتنبأ بالمستقبل بناءً على الظروف الحالية.', why: 'كتاب الطالب ص 17 (Key Words): "futurologist: someone who forecasts the future based on existing conditions".' },
        { kind: 'mcq', page: 17, mark: 5, q: 'Plants grown by farmers as food are called ……', options: ['aspects', 'crops', 'pills', 'rockets'], answer: 1, tr: 'معنى الكلمة crops: محاصيل، نباتات يزرعها المزارعون كغذاء.', why: 'كتاب الطالب ص 17 (Key Words): "crops: plants grown by farmers as food".' },
        { kind: 'mcq', page: 17, mark: 5, q: '"Features of a situation" are ……', options: ['settlements', 'diseases', 'aspects', 'expeditions'], answer: 2, tr: 'معنى الكلمة aspects: جوانب، سمات موقف ما.', why: 'كتاب الطالب ص 17 (Key Words): "aspects: features of a situation".' },
        { kind: 'mcq', page: 18, mark: 5, q: 'It is difficult to …… what the long-term effects of the accident will be.', options: ['replace', 'improve', 'obtain', 'predict'], answer: 3, tr: 'من الصعب أن نتوقع ما ستكون عليه الآثار طويلة المدى للحادث.', why: 'كتاب الطالب ص 18 (Vocabulary 1): predict = "to say that something will happen in the future" (ص 17).' },
        { kind: 'mcq', page: 18, mark: 5, q: 'The weather …… towards the evening.', options: ['improved', 'predicted', 'replaced', 'obtained'], answer: 0, tr: 'تحسّن الطقس عند المساء.', why: 'كتاب الطالب ص 18 (Vocabulary 2): "The weather improved towards the evening." improve = make something better.' },
        { kind: 'mcq', page: 18, mark: 5, q: 'The new software package …… the old one.', options: ['predicts', 'replaces', 'breathes', 'obtains'], answer: 1, tr: 'حزمة البرامج الجديدة تحل محل القديمة.', why: 'كتاب الطالب ص 18 (Vocabulary 6): "The new software package replaces the old one." replace = take the place of.' },
        { kind: 'mcq', page: 18, mark: 5, q: 'The word "absent" means ……', options: ['clear', 'old', 'not present', 'the opposite of war'], answer: 2, tr: 'معنى الكلمة absent: غائب، غير موجود.', why: 'كتاب الطالب ص 18 (Reading B): "absent: not present".' },
        { kind: 'mcq', page: 18, mark: 5, q: 'The word "obvious" means ……', options: ['clear', 'old', 'huge', 'not present'], answer: 0, tr: 'معنى الكلمة obvious: واضح.', why: 'كتاب الطالب ص 18 (Reading B): "obvious: clear".' },
        { kind: 'mcq', page: 11, mark: 5, q: 'The word "gigantic" means ……', options: ['very small', 'very big', 'very old', 'very cheap'], answer: 1, tr: 'معنى الكلمة gigantic: ضخم جداً، عملاق.', why: 'كتاب الأنشطة ص 11 (Key Words): "gigantic: very big/huge".' },
        { kind: 'mcq', page: 11, mark: 5, q: 'An organized journey with a particular purpose is an ……', options: ['expedition', 'aspect', 'settlement', 'improvement'], answer: 0, tr: 'معنى الكلمة expedition: رحلة استكشافية، رحلة منظمة لها هدف معين.', why: 'كتاب الأنشطة ص 11 (Key Words): "expedition: an organized journey with a particular purpose".' },
        { kind: 'mcq', page: 11, mark: 5, q: 'A new place to live in for large groups is a ……', options: ['rocket', 'crop', 'settlement', 'pill'], answer: 2, tr: 'معنى الكلمة settlement: مستوطنة، مكان جديد تعيش فيه مجموعات كبيرة.', why: 'كتاب الأنشطة ص 11 (Key Words): "settlement: a new place to live in for large groups".' },
        { kind: 'mcq', page: 12, mark: 5, q: 'You will need to …… permission from the teacher if you want to leave the class.', options: ['obtained', 'obtain', 'obtaining', 'obtains'], answer: 1, tr: 'ستحتاج إلى الحصول على إذن من المعلم إذا أردت مغادرة الصف.', why: 'كتاب الأنشطة ص 12 (Vocabulary 4): "You will need to obtain permission". obtain = get (ص 11).' },
        { kind: 'mcq', page: 12, mark: 5, q: 'Doctors gave Hani oxygen to help him ……', options: ['breath', 'breathing', 'breathes', 'breathe'], answer: 3, tr: 'أعطى الأطباء هاني الأكسجين لمساعدته على التنفس.', why: 'كتاب الأنشطة ص 12 (Vocabulary 3): "Doctors gave Hani oxygen to help him breathe." — breathe فعل، breath اسم.' },
        { kind: 'mcq', page: 12, mark: 5, q: 'Our goal is to …… a new research centre in our city.', options: ['establish', 'establishment', 'established', 'establishing'], answer: 0, tr: 'هدفنا هو إنشاء مركز أبحاث جديد في مدينتنا.', why: 'كتاب الأنشطة ص 12 (Vocabulary 6): "Our goal is to establish a new research centre in our city." — بعد to فعل بالمصدر.' },
        // قواعد: will / going to
        { kind: 'mcq', page: 12, mark: 5, q: 'The phone is ringing. I …… answer it.', options: ['am going to', 'will', 'was', 'have'], answer: 1, tr: 'الهاتف يرن. سأجيب عليه.', why: 'كتاب الأنشطة ص 12: "We use will to talk about a decision taken at the moment of speaking." — قرار لحظة الكلام ← will.' },
        { kind: 'mcq', page: 12, mark: 5, q: 'Amal has bought a new book. Tonight she …… stay at home and start reading it.', options: ['will', 'was', 'is going to', 'has'], answer: 2, tr: 'اشترت أمل كتاباً جديداً. الليلة ستبقى في المنزل وتبدأ بقراءته.', why: 'كتاب الأنشطة ص 12: "We use going to to talk about plans or intentions in the future." — خطة مقررة من قبل ← going to.' },
        { kind: 'mcq', page: 12, mark: 5, q: 'I am not free tomorrow. I …… see the doctor.', options: ['am going to', 'will', 'was', 'have'], answer: 0, tr: 'لست متفرغاً غداً. سأزور الطبيب.', why: 'كتاب الأنشطة ص 12 (Grammar A3): plans or intentions in the future ← "I am going to see the doctor."' },
        { kind: 'mcq', page: 12, mark: 5, q: 'We forgot to buy bread. We …… go back to buy some.', options: ['are going to', 'were', 'have', 'will'], answer: 3, tr: 'نسينا شراء الخبز. سنعود لنشتري بعضه.', why: 'كتاب الأنشطة ص 12 (Grammar A4): قرار لحظة الكلام ← "We will go back to buy some."' },
        { kind: 'mcq', page: 18, mark: 5, q: 'It is freezing today. It …… snow soon.', options: ['will', 'is going to', 'was', 'has'], answer: 1, tr: 'الجو شديد البرودة اليوم. سوف تثلج قريباً.', why: 'كتاب الطالب ص 18 (Grammar B): "It is freezing today. It is going to snow soon." — توقّع عنده دليل ← going to (كتاب الأنشطة ص 12).' },
        { kind: 'mcq', page: 18, mark: 5, q: 'I think our team …… the match.', options: ['won', 'has won', 'will win', 'wins'], answer: 2, tr: 'أعتقد أن فريقنا سيفوز بالمباراة.', why: 'كتاب الطالب ص 18: "I think our team will win the match." — توقّع بلا دليل ← will (كتاب الأنشطة ص 12).' },
        { kind: 'mcq', page: 13, mark: 5, q: 'Do you want to go with us next Saturday? We …… a football match.', options: ['attended', 'have attended', 'were attending', 'are going to attend'], answer: 3, tr: 'هل تريد الذهاب معنا يوم السبت القادم؟ سنحضر مباراة كرة قدم.', why: 'كتاب الأنشطة ص 13 (Grammar B1): "We are going to attend a football match." — خطة ← going to.' },
        // أدوات الربط
        { kind: 'mcq', page: 20, mark: 5, q: 'I will be an English teacher …… it\'s my favourite subject.', options: ['but', 'so', 'because', 'and'], answer: 2, tr: 'سأصبح معلماً للغة الإنكليزية لأنها مادتي المفضلة.', why: 'كتاب الطالب ص 20 (Writing 2): "I will be an English teacher because it\'s my favourite subject." — because للسبب.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'We will have a nice house …… it will not be very big.', options: ['but', 'so', 'because', 'and'], answer: 0, tr: 'سيكون لدينا منزل جميل لكنه لن يكون كبيراً جداً.', why: 'كتاب الطالب ص 20 (Writing 3): "We will have a nice house but it will not be very big." — but للتضاد.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'I\'m interested in music, …… I will have a wonderful music collection.', options: ['because', 'but', 'so', 'or'], answer: 2, tr: 'أنا مهتم بالموسيقى، لذلك سيكون لدي مجموعة موسيقية رائعة.', why: 'كتاب الطالب ص 20 (Writing 4): "I\'m interested in music, so I will have a wonderful music collection." — so للنتيجة.' },
        // أصوات /e/ و /i:/
        { kind: 'mcq', page: 19, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['men', 'red', 'meet', 'set'], answer: 2, why: 'كتاب الطالب ص 19: men, red, set = /e/ ، meet = /i:/.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['deal', 'tell', 'need', 'seal'], answer: 1, why: 'كتاب الطالب ص 20 (الدليل ص 31): deal, need, seal = /i:/ ، tell = /e/.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['egg', 'bed', 'net', 'feet'], answer: 3, why: 'كتاب الطالب ص 20 (الدليل ص 31): feet = /i:/ طويل ، egg, bed, net = /e/ قصير.' },
        { kind: 'mcq', page: 20, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['lend', 'weak', 'check', 'vent'], answer: 1, why: 'كتاب الطالب ص 20 (الدليل ص 31): weak = /i:/ طويل ، lend, check, vent = /e/ قصير.' },
        // حروف جر
        { kind: 'mcq', page: 17, mark: 5, q: 'People will grow new types of crops everywhere even …… the roofs of buildings.', options: ['in', 'on', 'at', 'by'], answer: 1, tr: 'سوف يزرع الناس أنواعاً جديدة من المحاصيل في كل مكان حتى على أسطح المباني.', why: 'كتاب الطالب ص 17: "even on the roofs of buildings."' },
        { kind: 'mcq', page: 13, mark: 5, q: 'I often wonder …… my future as I\'m going to finish school.', options: ['about', 'with', 'at', 'for'], answer: 0, tr: 'كثيراً ما أفكر في مستقبلي لأنني سأنهي المدرسة.', why: 'كتاب الأنشطة ص 13 (الدليل ص 73): "I often wonder about my future".' },
        // أفعال شاذة
        { kind: 'mcq', page: 12, mark: 5, q: 'I\'ve …… coffee on my shirt. I\'ll change it.', options: ['spill', 'spilling', 'spilt', 'spills'], answer: 2, tr: 'لقد سكبت القهوة على قميصي. سأغيّره.', why: 'كتاب الأنشطة ص 12 (مثال القاعدة): "I\'ve spilt coffee on my shirt. I\'ll change it." — spill / spilt / spilt.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: 'Ask about the underlined word(s)',
      page: '11 – 20',
      hint: '',
      items: [
        // سؤال الدورة الرسمية (2023 جاب جمل بلا حوار)
        { kind: 'recall', ask: 'answer', mark: 10, page: 12, exam: { year: 2023 }, q: 'He will visit [his friends] at the weekend.', points: [P('Who will he visit at the weekend?', 'who will he visit at the weekend', 'whom will he visit at the weekend', 'who will he visit', 'whom will he visit')], tr: 'سيزور أصدقاءه في عطلة نهاية الأسبوع. ← من سيزور في عطلة نهاية الأسبوع؟', why: 'كتاب الأنشطة ص 12: will للمستقبل ("I think Brazil will win the next World Cup.") — المسطّر أشخاص مفعول به ← Who/Whom + will + الفاعل + المصدر: Who/Whom will he visit at the weekend?' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 11, q: 'Rami: ……………\nSami: The first group of astronauts will live on the moon [for six months].', points: [P('How long will the first group of astronauts live on the moon?', 'how long will the first group of astronauts live on the moon', 'how long will the first group live on the moon', 'how long will they live on the moon')], tr: 'ستعيش المجموعة الأولى من رواد الفضاء على القمر لمدة ستة أشهر. ← كم من الوقت ستعيش المجموعة الأولى من رواد الفضاء على القمر؟', why: 'كتاب الأنشطة ص 11: "The first group of astronauts will live on the moon for six months" — المدة ← How long.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 11, q: 'Huda: ……………\nNada: Settlers will take a pill [three times a day].', points: [P('How often will settlers take a pill?', 'how often will settlers take a pill', 'how often will they take a pill')], tr: 'سيأخذ المستوطنون حبة ثلاث مرات في اليوم. ← كم مرة سيأخذ المستوطنون حبة؟', why: 'كتاب الأنشطة ص 11: "they will take a pill three times a day." — عدد المرات ← How often.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 11, q: 'Ali: ……………\nOmar: Scientists will obtain water [from a large ice lake on the moon].', points: [P('Where will scientists obtain water from?', 'where will scientists obtain water from', 'where will they obtain water from', 'where will scientists obtain water', 'where will they obtain water')], tr: 'سيحصل العلماء على الماء من بحيرة جليدية كبيرة على القمر. ← من أين سيحصل العلماء على الماء؟', why: 'كتاب الأنشطة ص 11: "they will obtain water from a large ice lake on the moon." — مكان ← Where.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 12, q: 'Lina: ……………\nRana: People will live on the moon [by the end of this century].', points: [P('When will people live on the moon?', 'when will people live on the moon', 'when will they live on the moon')], tr: 'سيعيش الناس على القمر بحلول نهاية هذا القرن. ← متى سيعيش الناس على القمر؟', why: 'كتاب الأنشطة ص 12 (Reading A3): "When will people live on the moon? → by the end of this century." — زمان ← When.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 11, q: 'Maya: ……………\nSalma: [Robots] will do the housework for people.', points: [P('Who will do the housework for people?', 'who will do the housework', 'what will do the housework')], tr: 'ستقوم الروبوتات بالأعمال المنزلية عن الناس. ← من سيقوم بالأعمال المنزلية عن الناس؟', why: 'كتاب الأنشطة ص 11: "robots will do that for them." — الفاعل ← Who / What.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 19, q: 'Steve: ……………\nLisa: There will be more than [nine billion] people on Earth.', points: [P('How many people will there be on Earth?', 'how many people will there be on earth', 'how many people will there be')], tr: 'سيكون هناك أكثر من تسعة مليارات شخص على الأرض. ← كم شخصاً سيكون هناك على الأرض؟', why: 'كتاب الطالب ص 19 (الدليل ص 65): "there will be more than nine billion people on Earth." — عدد ← How many.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 20, q: 'Hani: ……………\nFadi: I will be an English teacher [because it\'s my favourite subject].', points: [P('Why will you be an English teacher?', 'why will you be an english teacher', 'why will you be a teacher')], tr: 'سأصبح معلماً للغة الإنكليزية لأنها مادتي المفضلة. ← لماذا ستصبح معلماً للغة الإنكليزية؟', why: 'كتاب الطالب ص 20: "I will be an English teacher because it\'s my favourite subject." — السبب ← Why.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 13, q: 'Samer: ……………\nMalik: I am going to choose [mathematics].', points: [P('What are you going to choose?', 'what are you going to choose', 'which branch are you going to choose')], tr: 'سأختار الرياضيات. ← ماذا ستختار؟', why: 'كتاب الأنشطة ص 13 (الدليل ص 73): "then I\'m going to choose mathematics, the branch I like." — نفس الزمن: are you going to.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 18, q: 'Reem: ……………\nDana: Tonight we are going to have [a birthday party] for our mother.', points: [P('What are you going to have tonight?', 'what are you going to have tonight', 'what are you going to have for your mother', 'what are you going to have')], tr: 'الليلة سنقيم حفلة عيد ميلاد لأمنا. ← ماذا ستقيمون الليلة؟', why: 'كتاب الطالب ص 18 / كتاب الأنشطة ص 13: "Tonight we are going to have a birthday party for our mother." — شيء ← What.' },
        { kind: 'recall', ask: 'answer', mark: 10, page: 17, q: 'Nour: ……………\nRami: [Yes], people will live longer in the future.', points: [P('Will people live longer in the future?', 'will people live longer in the future', 'will people live longer', 'will they live longer')], tr: 'نعم، سيعيش الناس لفترة أطول في المستقبل. ← هل سيعيش الناس لفترة أطول في المستقبل؟', why: 'كتاب الطالب ص 17 (Reading A3): "Will people live longer in the future? → Yes." — Yes/No ← نبدأ بالمساعد will.' },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: 'Choose the wrong part',
      page: '11 – 18',
      hint: '',
      items: [
        { kind: 'mcq', page: 12, mark: 5, q: 'The phone is (a) ringing. I (b) am going to (c) answer (d) it.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'الهاتف يرن. سأجيب عليه.', why: 'كتاب الأنشطة ص 12: "The phone is ringing. I will answer it." — قرار لحظة الكلام ← will وليس am going to.' },
        { kind: 'mcq', page: 18, mark: 5, q: 'It is (a) freezing today. It (b) will (c) snow (d) soon.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'الجو شديد البرودة اليوم. سوف تثلج قريباً.', why: 'كتاب الطالب ص 18: "It is freezing today. It is going to snow soon." — توقّع له دليل ← is going to.' },
        { kind: 'mcq', page: 17, mark: 5, q: 'Futurologists (a) predict that life (b) will (c) probably (d) is very different.', options: ['a', 'b', 'c', 'd'], answer: 3, tr: 'يتوقع علماء المستقبل أن الحياة ربما تكون مختلفة جداً.', why: 'كتاب الطالب ص 17: "life will probably be very different" — بعد will فعل بالمصدر: be.' },
        { kind: 'mcq', page: 11, mark: 5, q: 'Living (a) on the moon will be (b) easiest (c) than living (d) in a space station.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'سيكون العيش على القمر أسهل من العيش في محطة فضائية.', why: 'كتاب الأنشطة ص 11: "living on the moon will be easier than living in a space station" — مع than صيغة المقارنة easier.' },
        { kind: 'mcq', page: 12, mark: 5, q: 'Property (a) in Homs is (b) cheap (c) than property (d) in Damascus.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'العقارات في حمص أرخص من العقارات في دمشق.', why: 'كتاب الأنشطة ص 12 (Vocabulary 2): "Property in Homs is cheaper than property in Damascus." — مع than: cheaper.' },
        { kind: 'mcq', page: 11, mark: 5, q: 'People (a) won\'t (b) have to do housework because robots will (c) does that (d) for them.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'لن يضطر الناس إلى القيام بالأعمال المنزلية لأن الروبوتات ستقوم بذلك عنهم.', why: 'كتاب الأنشطة ص 11: "robots will do that for them." — بعد will: do وليس does.' },
        { kind: 'mcq', page: 17, mark: 5, q: 'Scientists (a) will find cure (b) to many (c) disease like Aids (d) and cancer.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'سيجد العلماء علاجاً للعديد من الأمراض مثل الإيدز والسرطان.', why: 'كتاب الطالب ص 17: "scientists and researchers will find cure to many diseases like Aids and cancer." — بعد many جمع: diseases.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: 'Write a 50-word paragraph',
      page: '13 – 20',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          mark: 40,
          need: 3,
          page: 20,
          q: 'Write a 50-word paragraph about "My life in twenty years\' time":\n- How old will you be? Will you be married?\n- What job will you have? Why?\n- What will your house and hobbies be like?',
          tr: 'اكتب فقرة من 50 كلمة عن «حياتي بعد عشرين عاماً»: كم سيكون عمرك؟ هل ستكون متزوجاً؟ ما العمل الذي ستعمل فيه؟ ولماذا؟ كيف سيكون منزلك وهواياتك؟',
          points: [
            P('In twenty years\' time I will be over thirty years old.', 'thirty years old', 'twenty years'),
            P('I will be married and we will have two children.', 'married', 'children'),
            P('I will be an English teacher because it\'s my favourite subject.', 'teacher', 'favourite subject', 'good job'),
            P('We will have a nice house but it will not be very big.', 'house', 'not very big'),
            P('I\'m interested in music, so I will have a wonderful music collection.', 'music', 'collection'),
          ],
          why: 'كتاب الطالب ص 20 (Writing، الأجوبة بالدليل ص 31): الفقرة النموذجية «My life in twenty years\' time» بعد ما تنعبّى أدوات الربط and / because / but / so.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          mark: 40,
          need: 3,
          page: 13,
          q: 'Write a 50-word paragraph about "My future house":\n- What will it be like?\n- What rooms will it have?\n- What will be special about it?',
          tr: 'اكتب فقرة من 50 كلمة عن «منزلي في المستقبل»: كيف سيكون؟ ما الغرف التي سيضمها؟ ما الذي سيميزه؟',
          points: [
            P('My future house will be simple and comfortable.', 'simple', 'comfortable'),
            P('It will be a small villa with a green garden around it.', 'villa', 'garden'),
            P('There will be two bedrooms, a cozy living room and a clean kitchen.', 'bedrooms', 'living room', 'kitchen'),
            P('I will use solar energy to save power.', 'solar energy', 'save power'),
            P('I want a small robot to help me.', 'robot'),
            P('Next to my house there will be a garage for my car.', 'garage'),
          ],
          why: 'كتاب الأنشطة ص 13 (Writing): "Imagine how your future house will be and write a paragraph about it." — الدليل ص 32: Answers vary، فالفقرة المعروضة نموذج للتدريب فقط، وتصف بيتك بالتفاصيل (الشكل، الغرف، ما يميزه).',
        },
        {
          kind: 'recall',
          ask: 'answer',
          mark: 40,
          need: 3,
          page: 17,
          q: 'Write a 50-word paragraph about "Life in the future":\n- What will education be like?\n- How will health improve?\n- Will people live peacefully? Why?',
          tr: 'اكتب فقرة من 50 كلمة عن «الحياة في المستقبل»: كيف سيكون التعليم؟ كيف ستتحسن الصحة؟ هل سيعيش الناس بسلام؟ ولماذا؟',
          points: [
            P('I think that in the future we will have a more comfortable life.', 'comfortable life', 'future'),
            P('E-books will replace traditional books and students will study at home through on-line teaching.', 'e-books', 'on-line teaching', 'online'),
            P('New medicines will help people get better, so people will live longer.', 'medicines', 'live longer'),
            P('People will grow new types of crops everywhere, so hunger will come to an end.', 'crops', 'hunger'),
            P('Everyone will have education, health, home and food, so world peace will spread.', 'peace', 'everyone will have'),
          ],
          why: 'كتاب الطالب ص 17: جمل الفقرة من نص «Life in the Future» (والأسئلة ص 17 – 18).',
        },
      ],
    },
  ],
}
