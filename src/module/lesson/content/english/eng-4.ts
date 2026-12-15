import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 4 «Transport and Tourism» (الموديول 2 «The future world»)، كتاب الطالب ص 21 – 26، كتاب الأنشطة ص 14 – 18.
// المحتوى من الكتابين. المرجع: research/english-grade9/notes/u-4.md (+ مواضيع الكتابة من _مواضيع تاسع.pdf).
// الأقسام = أجزاء ورقة الفحص: A نص + اختر، B نص + صح/غلط، C مفردات وقواعد (Determiners) وأحرف جر وأفعال شاذة،
// D اسأل عن المسطّر، E اختر الجزء الغلط، F فقرة 50 كلمة.
// نصوص A: Autonomous Vehicles (ط ص 21 – 22)، Ecological Cities (أ ص 14)، The Happy Fisherman (ط ص 26).
// نصوص B: استماع Michael و Fatima (ط ص 23)، رحلة Dear Moon (أ ص 17)، Continents and Oceans (ط ص 25).
export const eng_4: LessonContent = {
  id: 'eng-4',
  title: 'Transport and Tourism',
  pages: '21 – 26',
  unitKey: 'eng-2',
  rules: { page: '21', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: 'Read the following text then choose the correct answer a, b, c or d',
      page: '21 – 26',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 21,
          why: 'كتاب الطالب ص 21 – 22: Autonomous Vehicles.',
          q: "Some people think that autonomous vehicles will change our lives for the better. They think that they will be safer and transportation will be more efficient. However, others believe that autonomous vehicles will cause many problems that need to be solved before they are allowed to become a part of our daily lives.\nFirst, driverless cars will increase unemployment. Thousands of drivers will lose their jobs if autonomous vehicles are allowed to take over the roads.\nSecond, companies and governments will lose money. For example, insurance companies now get about fifty percent of their income from car insurance. Governments and cities, too, will lose much money from parking, speeding fines and petrol taxes.\nFinally, there is no planning. Dramatic change is coming, but governments haven't begun thinking about it. Only some American cities have done long-term planning.",
          tr:
            'يعتقد بعض الناس أن المركبات ذاتية القيادة ستغيّر حياتنا للأفضل. يعتقدون أنها ستكون أكثر أماناً وأن النقل سيكون أكثر كفاءة. ومع ذلك، يعتقد آخرون أن المركبات ذاتية القيادة ستسبب العديد من المشكلات التي يجب حلها قبل السماح لها بأن تصبح جزءاً من حياتنا اليومية.\n' +
            'أولاً، ستؤدي السيارات بدون سائق إلى زيادة البطالة. سيفقد آلاف السائقين وظائفهم إذا سُمح للمركبات ذاتية القيادة بالسيطرة على الطرق.\n' +
            'ثانياً، ستخسر الشركات والحكومات الأموال. على سبيل المثال، تحصل شركات التأمين الآن على حوالي خمسين بالمئة من دخلها من التأمين على السيارات. ستخسر الحكومات والمدن أيضاً الكثير من الأموال من وقوف السيارات وغرامات السرعة وضرائب البنزين.\n' +
            'أخيراً، لا يوجد تخطيط. تغيير كبير قادم، لكن الحكومات لم تبدأ في التفكير فيه. فقط بعض المدن الأمريكية قامت بتخطيط طويل المدى.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Some people think that autonomous vehicles will be ……', choices: ['more dangerous', 'safer', 'slower', 'more expensive'], answer: 1, mark: 10, tr: 'يعتقد بعض الناس أن المركبات ذاتية القيادة ستكون ……', why: 'كتاب الطالب ص 21: "They think that they will be safer and transportation will be more efficient."' },
                { q: 'Driverless cars will increase ……', choices: ['employment', 'income', 'unemployment', 'planning'], answer: 2, mark: 10, tr: 'ستزيد السيارات بدون سائق ……', why: 'كتاب الطالب ص 21: "First, driverless cars will increase unemployment."' },
                { q: 'Insurance companies now get about …… of their income from car insurance.', choices: ['fifteen percent', 'thirty percent', 'seventy percent', 'fifty percent'], answer: 3, mark: 10, tr: 'تحصل شركات التأمين الآن على حوالي …… من دخلها من التأمين على السيارات.', why: 'كتاب الطالب ص 21: "insurance companies now get about fifty percent of their income from car insurance."' },
                { q: 'Governments and cities will lose much money from parking, speeding fines and ……', choices: ['petrol taxes', 'car insurance', 'delivery jobs', 'taxi drivers'], answer: 0, mark: 10, tr: 'ستخسر الحكومات والمدن الكثير من الأموال من وقوف السيارات وغرامات السرعة و……', why: 'كتاب الطالب ص 21: "Governments and cities, too, will lose much money from parking, speeding fines and petrol taxes."' },
                { q: 'Only some American cities have done …… planning.', choices: ['short-term', 'long-term', 'daily', 'no'], answer: 1, mark: 10, tr: 'فقط بعض المدن الأمريكية قامت بتخطيط ……', why: 'كتاب الطالب ص 21: "Only some American cities have done long-term planning."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 14,
          why: 'كتاب الأنشطة ص 14: Ecological Cities.',
          q: "When we think about the future, we tend to assume that most things will stay the same. This is almost never the case. We are experiencing a technological progress every month now.\nThe world is changing and the changes are very dramatic. Imagining future cities with modern technology appears as a dynamic solution to society's recent problems.\nSome recent researches have suggested that we need to think about the way we imagine future cities, and to focus on some forms of alternative energy such as solar power, wind power, and water power which lead to environmental sustainability.\nWe may want our future cities to prioritize environmental renewal. We need to prevent environmental degradation and stop the expansion of deserts. Future cities can collect water and use solar power to irrigate the dry land.",
          tr:
            'عندما نفكر في المستقبل، فإننا نميل إلى افتراض أن معظم الأشياء ستبقى كما هي. هذا ليس هو الحال أبداً تقريباً. نحن نشهد تقدماً تقنياً كل شهر الآن.\n' +
            'العالم يتغير والتغيرات كبيرة جداً. إنّ تخيل مدن المستقبل باستخدام التكنولوجيا الحديثة يبدو كحل فعّال لمشاكل المجتمع الحديثة.\n' +
            'اقترحت بعض الأبحاث الحديثة أننا بحاجة إلى التفكير في الطريقة التي نتخيل بها مدن المستقبل، والتركيز على بعض أشكال الطاقة البديلة مثل الطاقة الشمسية وطاقة الرياح والطاقة المائية التي تؤدي إلى الاستدامة البيئية.\n' +
            'قد نرغب في أن تعطي مدننا المستقبلية الأولوية للتجديد البيئي. نحن بحاجة إلى منع التدهور البيئي ووقف توسع الصحاري. يمكن لمدن المستقبل جمع المياه واستخدام الطاقة الشمسية لري الأراضي الجافة.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'We are experiencing a technological progress …… now.', choices: ['every day', 'every week', 'every month', 'every year'], answer: 2, mark: 10, tr: 'نحن نشهد تقدماً تقنياً …… الآن.', why: 'كتاب الأنشطة ص 14: "We are experiencing a technological progress every month now."' },
                { q: 'Imagining future cities with modern technology appears as a …… solution to society\'s recent problems.', choices: ['dynamic', 'dramatic', 'difficult', 'financial'], answer: 0, mark: 10, tr: 'إنّ تخيل مدن المستقبل باستخدام التكنولوجيا الحديثة يبدو كحل …… لمشاكل المجتمع الحديثة.', why: 'كتاب الأنشطة ص 14: "Imagining future cities with modern technology appears as a dynamic solution to society\'s recent problems."' },
                { q: 'One of the forms of alternative energy in the text is ……', choices: ['petrol', 'coal', 'gas', 'wind power'], answer: 3, mark: 10, tr: 'أحد أشكال الطاقة البديلة في النص هو ……', why: 'كتاب الأنشطة ص 14: "some forms of alternative energy such as solar power, wind power, and water power".' },
                { q: 'Future cities can use …… to irrigate the dry land.', choices: ['wind power', 'solar power', 'water power', 'green vehicles'], answer: 1, mark: 10, tr: 'يمكن لمدن المستقبل استخدام …… لري الأراضي الجافة.', why: 'كتاب الأنشطة ص 14: "Future cities can collect water and use solar power to irrigate the dry land."' },
                { q: 'We need to stop the expansion of ……', choices: ['cities', 'rivers', 'deserts', 'roads'], answer: 2, mark: 10, tr: 'نحن بحاجة إلى وقف توسع ……', why: 'كتاب الأنشطة ص 14: "We need to prevent environmental degradation and stop the expansion of deserts."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 26,
          why: 'كتاب الطالب ص 26: The Happy Fisherman.',
          q: "Once upon a time there was a king and a queen who had only one son. But the king's son, the prince, was always unhappy. Nothing made him happy although the king and the queen did their best, but in vain.\nOne day, a wise man heard about the prince's problem and knew that the king and the queen were worried about their son. He told them that they had to find a truly happy man in the kingdom and the prince should wear the happy man's shirt for a night and a day.\nOne day, the king decided to go fishing. While he was on the shore he heard a fisherman singing. He approached him and asked him if he were happy. The fisherman told him that he felt always that he was the happiest man in the whole world.\nSo the king asked the happy fisherman if he could do him a favour and lend him his shirt for his son. The fisherman laughed and told the king willingly he would, but he continued unfortunately he didn't have any shirt all his life.",
          tr:
            'ذات مرة كان هناك ملك وملكة لهما ابن واحد فقط. لكن ابن الملك، الأمير، كان دائماً غير سعيد. لا شيء يجعله سعيداً على الرغم من أن الملك والملكة بذلا قصارى جهدهما، ولكن عبثاً.\n' +
            'ذات يوم، سمع رجل حكيم عن مشكلة الأمير وعرف أن الملك والملكة كانا قلقين على ابنهما. أخبرهم أنه يتعين عليهم العثور على رجل سعيد حقاً في المملكة وأن الأمير يجب أن يرتدي قميص الرجل السعيد لليلة ويوم.\n' +
            'ذات يوم، قرر الملك الذهاب للصيد. وبينما كان على الشاطئ سمع صياداً يغني. اقترب منه وسأله إذا كان سعيداً. أخبره الصياد أنه شعر دائماً بأنه أسعد رجل في العالم كله.\n' +
            'فطلب الملك من الصياد السعيد أن يقدم له معروفاً ويعيره قميصه لابنه. ضحك الصياد وأخبر الملك أنه يستطيع ذلك عن طيب خاطر، لكنه تابع أنه لسوء الحظ لم يكن لديه أي قميص طوال حياته.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The king and the queen had ……', choices: ['two sons', 'only one son', 'one daughter', 'no children'], answer: 1, mark: 10, tr: 'كان لدى الملك والملكة ……', why: 'كتاب الطالب ص 26: "there was a king and a queen who had only one son."' },
                { q: 'The wise man said that the prince should wear the happy man\'s ……', choices: ['shirt', 'hat', 'coat', 'shoes'], answer: 0, mark: 10, tr: 'قال الرجل الحكيم إن الأمير يجب أن يرتدي …… الرجل السعيد.', why: 'كتاب الطالب ص 26: "the prince should wear the happy man\'s shirt for a night and a day."' },
                { q: 'The king heard a fisherman singing while he was ……', choices: ['in the palace', 'in the garden', 'in the market', 'on the shore'], answer: 3, mark: 10, tr: 'سمع الملك صياداً يغني بينما كان ……', why: 'كتاب الطالب ص 26: "While he was on the shore he heard a fisherman singing."' },
                { q: 'The fisherman felt that he was ……', choices: ['the poorest man in the kingdom', 'the happiest man in the whole world', 'a very tired man', 'a very rich man'], answer: 1, mark: 10, tr: 'شعر الصياد بأنه ……', why: 'كتاب الطالب ص 26: "he felt always that he was the happiest man in the whole world".' },
                { q: 'The fisherman couldn\'t lend the king his shirt because ……', choices: ['his shirt was old', 'he didn\'t like the prince', 'he didn\'t have any shirt', 'he was angry'], answer: 2, mark: 10, tr: 'لم يستطع الصياد أن يعير الملك قميصه لأن ……', why: 'كتاب الطالب ص 26: "unfortunately he didn\'t have any shirt all his life."' },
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
      page: '17 – 25',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 23,
          why: 'كتاب الطالب ص 23 (نص الاستماع، الدليل ص 65 – 66): Michael and Fatima.',
          q: 'Michael: People will live in underground cities. It will be cool and comfortable. The land above the ground will be for growing food, and there will be many green spaces and national parks. People will travel around on small flying cars so they will be able to get everywhere quickly. My city will have fresh air because we will not pollute the environment.\nFatima: Schools will be really different in the future. They will have computers for all students. Students will not have to go to school every day. They can study at home. Tall buildings will surround my city. Restaurants will have robot waiters and trains will have robot drivers. Some people will not live on the Earth; they will live in space.',
          tr:
            'مايكل: سيعيش الناس في مدن تحت الأرض. ستكون باردة ومريحة. ستكون الأرض التي فوق سطح الأرض لزراعة الطعام، وستكون هناك مساحات خضراء وحدائق وطنية كثيرة. سيتنقل الناس بسيارات طائرة صغيرة لذلك سيتمكنون من الوصول إلى كل مكان بسرعة. سيكون في مدينتي هواء نقي لأننا لن نلوث البيئة.\n' +
            'فاطمة: ستكون المدارس مختلفة حقاً في المستقبل. سيكون فيها حواسيب لجميع الطلاب. لن يضطر الطلاب إلى الذهاب إلى المدرسة كل يوم. يمكنهم الدراسة في المنزل. ستحيط المباني العالية بمدينتي. سيكون في المطاعم نُدُل آليون وفي القطارات سائقون آليون. بعض الناس لن يعيشوا على الأرض؛ سيعيشون في الفضاء.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: "In Michael's opinion, people will live in underground cities.", choices: ['True', 'False'], answer: 0, mark: 10, tr: 'برأي مايكل، سيعيش الناس في مدن تحت الأرض.', why: 'كتاب الطالب ص 23 (نص الاستماع): "People will live in underground cities."' },
                { q: "Michael's city will have polluted air.", choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيكون هواء مدينة مايكل ملوثاً.', why: 'كتاب الطالب ص 23 (نص الاستماع): "My city will have fresh air because we will not pollute the environment."' },
                { q: 'People will travel around on small flying trains.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيتنقل الناس بقطارات طائرة صغيرة.', why: 'كتاب الطالب ص 23 (نص الاستماع): "People will travel around on small flying cars".' },
                { q: "In Fatima's opinion, restaurants will have robot waiters.", choices: ['True', 'False'], answer: 0, mark: 10, tr: 'برأي فاطمة، سيكون في المطاعم نُدُل آليون.', why: 'كتاب الطالب ص 23 (نص الاستماع): "Restaurants will have robot waiters and trains will have robot drivers."' },
                { q: 'In the future, all people will live in space.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'في المستقبل، سيعيش جميع الناس في الفضاء.', why: 'كتاب الطالب ص 23 (نص الاستماع): "Some people will not live on the Earth; they will live in space." (بعض الناس، مو كلهن)' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          why: 'كتاب الأنشطة ص 17 (نص الاستماع، الدليل ص 74): a trip around the moon.',
          q: 'A Japanese billionaire has invited eight members of the public to join him for a trip around the Moon. He said: «I will pay for the entire journey, so those who come onboard will fly for free».\nThe mission, called «Dear Moon», is scheduled to fly in 2023.\n«Travelers who will be accepted should show an activity in which they had helped other people and their society in some way, and they should be willing to support other crew members,» he said.\n«I have bought all the seats, so it will be a private ride,» he added.\nThe billionaire who is an art collector, previously said that he planned to invite "artists" for the voyage on the Star ship rocket, but then he said "I will give people from around the globe the chance to join this journey".',
          tr:
            'دعا ملياردير ياباني ثمانية أشخاص من عامة الناس لمرافقته في رحلة حول القمر. وقال: «سأدفع تكاليف الرحلة كلها، لذلك سيسافر الذين يصعدون على متن المركبة مجاناً».\n' +
            'المهمة، التي تحمل اسم «عزيزي القمر»، من المقرر أن تنطلق في عام 2023.\n' +
            'وقال: «يجب على المسافرين الذين سيتم قبولهم أن يقدموا نشاطاً ساعدوا فيه الآخرين ومجتمعهم بطريقة ما، ويجب أن يكونوا مستعدين لدعم أفراد الطاقم الآخرين».\n' +
            'وأضاف: «لقد اشتريت جميع المقاعد، لذلك ستكون رحلة خاصة».\n' +
            'وكان الملياردير، وهو جامع للأعمال الفنية، قد قال سابقاً إنه خطط لدعوة "فنانين" إلى الرحلة على متن صاروخ ستارشيب، لكنه قال بعد ذلك: "سأمنح أشخاصاً من حول العالم فرصة الانضمام إلى هذه الرحلة".',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The billionaire invited eighteen people to go on the trip.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'دعا الملياردير ثمانية عشر شخصاً للذهاب في الرحلة.', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "has invited eight members of the public" (ثمانية، مو 18).' },
                { q: 'The trip is scheduled in 2023.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'من المقرر أن تكون الرحلة في عام 2023.', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "The mission, called «Dear Moon», is scheduled to fly in 2023."' },
                { q: 'The travellers will pay for the journey.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيدفع المسافرون تكاليف الرحلة.', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "I will pay for the entire journey, so those who come onboard will fly for free".' },
                { q: 'The billionaire will invite only artists to go on the trip.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سيدعو الملياردير الفنانين فقط للذهاب في الرحلة.', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "I will give people from around the globe the chance to join this journey".' },
                { q: 'Travellers should be willing to support other crew members.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'يجب أن يكون المسافرون مستعدين لدعم أفراد الطاقم الآخرين.', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "they should be willing to support other crew members".' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 25,
          why: 'كتاب الطالب ص 25: Continents and Oceans.',
          q: 'From space, the Earth looks blue, This is because the surface of the Earth is mostly water. The surface is about 70% ocean and only 30% land. People have given the land and ocean names. The land is divided into seven continents. They are (in order by size): Asia, Africa, North America, South America, Antarctica, Europe, and Australia. The five oceans are (in order by size): the Pacific, Atlantic, Indian, Southern (Antarctic), and Arctic.',
          tr:
            'تبدو الأرض زرقاء من الفضاء، وذلك لأن سطح الأرض يتكون في الغالب من الماء. يتكون السطح من حوالي 70% من المحيطات و30% فقط من اليابسة. أعطى الناس أسماء لليابسة والمحيطات. اليابسة مقسمة إلى سبع قارات. وهي (بالترتيب حسب الحجم): آسيا وأفريقيا وأمريكا الشمالية وأمريكا الجنوبية والقارة القطبية الجنوبية وأوروبا وأستراليا. المحيطات الخمسة (بالترتيب حسب الحجم) هي: المحيط الهادئ، والأطلسي، والهندي، والجنوبي (القطب الجنوبي)، والمتجمد الشمالي.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'From space, the Earth looks blue.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'تبدو الأرض زرقاء من الفضاء.', why: 'كتاب الطالب ص 25: "From space, the Earth looks blue, This is because the surface of the Earth is mostly water."' },
                { q: 'The surface of the Earth is mostly land.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سطح الأرض يتكون في الغالب من اليابسة.', why: 'كتاب الطالب ص 25: "the surface of the Earth is mostly water. The surface is about 70% ocean and only 30% land."' },
                { q: 'The land is divided into seven continents.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'اليابسة مقسمة إلى سبع قارات.', why: 'كتاب الطالب ص 25: "The land is divided into seven continents."' },
                { q: 'Africa is the largest continent.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'أفريقيا هي أكبر قارة.', why: 'كتاب الطالب ص 25: "They are (in order by size): Asia, Africa, …" — آسيا هي الأكبر.' },
                { q: 'There are five oceans.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'هناك خمسة محيطات.', why: 'كتاب الطالب ص 25: "The five oceans are (in order by size): the Pacific, Atlantic, Indian, Southern (Antarctic), and Arctic."' },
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
      page: '21 – 26',
      hint: '',
      items: [
        // أسئلة الدورات الرسمية
        { kind: 'mcq', page: 15, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'The accident caused great….. to the car.', options: ['choice', 'fine', 'damage', 'benefit'], answer: 2, tr: 'سبّب الحادث ضرراً كبيراً للسيارة.', why: 'كتاب الأنشطة ص 15 (Key Words): «sustainability: the ability of continuing without causing damage» — damage = ضرر، والحادث بيسبب ضرر للسيارة (وبكتاب الأنشطة ص 28 – 29: «The accident has not caused any permanent damage.»).' },
        { kind: 'mcq', page: 22, mark: 5, exam: { year: 2022 }, q: 'Do you have…. on your house and its contents?', options: ['a station', 'a garage', 'insurance', 'a ground'], answer: 2, tr: 'هل لديك تأمين على منزلك ومحتوياته؟', why: 'كتاب الطالب ص 22 (Vocabulary A1): "Do you have insurance on your house and its contents?" — insurance: protection against future loss.' },
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2022 }, q: "Hassan doesn't have …….. money.", options: ['a few', 'some', 'any', 'many'], answer: 2, tr: 'ليس لدى حسان أي مال.', why: 'كتاب الأنشطة ص 16: "some is used in affirmative sentences. any is used in negative and interrogative sentences." و ص 17: "There aren\'t any students in the library." — الجملة منفية وmoney غير معدود، فلا a few ولا many ولا some ← any.' },
        { kind: 'mcq', page: 23, mark: 5, exam: { year: 2023 }, q: "She doesn't have….friends. She is new at school.", options: ['much', 'many', 'a little', 'no'], answer: 1, tr: 'ليس لديها أصدقاء كثيرون. إنها جديدة في المدرسة.', why: 'كتاب الطالب ص 23 (Grammar B2): "She doesn\'t have many friends." وكتاب الأنشطة ص 16: "many, a few: they are used only with countable nouns." — friends معدود ← many.' },
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2024 }, q: "I have only….. coins in my pocket. I can't buy this toy.", options: ['much', 'a little', 'a few', 'many'], answer: 2, tr: 'لدي فقط بضع قطع نقدية في جيبي. لا أستطيع شراء هذه اللعبة.', why: 'كتاب الأنشطة ص 16: "many, a few: they are used only with countable nouns. — I have only a few coins in my pocket." — نفس مثال الكتاب.' },
        // مفردات كتاب الطالب ص 22
        { kind: 'mcq', page: 22, mark: 5, q: 'The word "……" means "working well without wasting time or energy".', options: ['dramatic', 'efficient', 'financial', 'dynamic'], answer: 1, tr: 'معنى الكلمة efficient: فعّال، يعمل بشكل جيد دون إضاعة الوقت أو الطاقة.', why: 'كتاب الطالب ص 22 (Key Words): "efficient: working well without wasting time or energy".' },
        { kind: 'mcq', page: 22, mark: 5, q: 'Money that you have to pay as a punishment is a ……', options: ['fine', 'income', 'delivery', 'benefit'], answer: 0, tr: 'معنى الكلمة fine: غرامة، مال يجب أن تدفعه كعقوبة.', why: 'كتاب الطالب ص 22 (Key Words): "fine: money that you have to pay as a punishment".' },
        { kind: 'mcq', page: 22, mark: 5, q: 'The word "financial" means ……', options: ['relating to money', 'great and sudden', 'protection against future loss', 'continuously moving or changing'], answer: 0, tr: 'معنى الكلمة financial: مالي، متعلق بالمال.', why: 'كتاب الطالب ص 22 (Key Words): "financial: relating to money".' },
        { kind: 'mcq', page: 22, mark: 5, q: 'A person who is in position of authority is an ……', options: ['insurance', 'official', 'income', 'unemployment'], answer: 1, tr: 'معنى الكلمة official: مسؤول، شخص في موقع سلطة.', why: 'كتاب الطالب ص 22 (Key Words): "an official: a person who is in position of authority".' },
        { kind: 'mcq', page: 22, mark: 5, q: "My parents wouldn't …… me to go abroad.", options: ['benefit', 'fine', 'irrigate', 'allow'], answer: 3, tr: 'لم يكن والداي ليسمحا لي بالسفر إلى الخارج.', why: 'كتاب الطالب ص 22 (Vocabulary A5): "My parents wouldn\'t allow me to go abroad." — allow: to let someone do something / to permit.' },
        { kind: 'mcq', page: 22, mark: 5, q: 'The act of bringing goods, letters etc. to a particular person or place is ……', options: ['insurance', 'delivery', 'progress', 'renewal'], answer: 1, tr: 'معنى الكلمة delivery: توصيل، عملية إيصال البضائع والرسائل وغيرها إلى شخص أو مكان معين.', why: 'كتاب الطالب ص 22 (Key Words): "delivery: the act of bringing goods, letters etc. to a particular person or place".' },
        { kind: 'mcq', page: 22, mark: 5, q: 'He was …… for parking on the wrong side of the street.', options: ['allowed', 'fined', 'insured', 'benefited'], answer: 1, tr: 'تم تغريمه لأنه أوقف سيارته على الجانب الخطأ من الشارع.', why: 'كتاب الطالب ص 22 (Vocabulary A3): "He was fined for parking on the wrong side of the street."' },
        { kind: 'mcq', page: 22, mark: 5, q: 'The …… effects of smoking are serious.', options: ['long-term', 'income', 'efficient', 'allow'], answer: 0, tr: 'الآثار طويلة المدى للتدخين خطيرة.', why: 'كتاب الطالب ص 22 (Vocabulary A2): "The long-term effects of smoking are serious."' },
        // مفردات كتاب الأنشطة ص 15
        { kind: 'mcq', page: 15, mark: 5, q: 'The word "dramatic" means ……', options: ['great and sudden', 'relating to money', 'interested in preserving the environment', 'working well'], answer: 0, tr: 'معنى الكلمة dramatic: كبير ومفاجئ.', why: 'كتاب الأنشطة ص 15 (Key Words): "dramatic: great and sudden".' },
        { kind: 'mcq', page: 15, mark: 5, q: 'To supply land or crops with water means to ……', options: ['assume', 'prioritize', 'irrigate', 'allow'], answer: 2, tr: 'معنى الكلمة irrigate: يروي، يزوّد الأرض أو المحاصيل بالماء.', why: 'كتاب الأنشطة ص 15 (Key Words): "irrigate: to supply land or crops with water".' },
        { kind: 'mcq', page: 15, mark: 5, q: 'The ability of continuing without causing damage is ……', options: ['degradation', 'sustainability', 'progress', 'insurance'], answer: 1, tr: 'معنى الكلمة sustainability: الاستدامة، القدرة على الاستمرار دون التسبب بضرر.', why: 'كتاب الأنشطة ص 15 (Key Words): "sustainability: the ability of continuing without causing damage".' },
        { kind: 'mcq', page: 15, mark: 5, q: 'The process by which something changes to a worse condition is ……', options: ['renewal', 'progress', 'delivery', 'degradation'], answer: 3, tr: 'معنى الكلمة degradation: التدهور، العملية التي يتغير بها شيء إلى حال أسوأ.', why: 'كتاب الأنشطة ص 15 (Key Words): "degradation: the process by which something changes to a worse condition".' },
        { kind: 'mcq', page: 15, mark: 5, q: 'To treat something as being more important than other things means to ……', options: ['prioritize', 'assume', 'irrigate', 'renew'], answer: 0, tr: 'معنى الكلمة prioritize: يعطي الأولوية، أي يعامل شيئاً على أنه أهم من الأشياء الأخرى.', why: 'كتاب الأنشطة ص 15 (Key Words): "prioritize: to treat something as being more important than other things".' },
        { kind: 'mcq', page: 15, mark: 5, q: "I didn't see your bike, so I …… you had gone out.", options: ['assumption', 'assumed', 'assume', 'assuming'], answer: 1, tr: 'لم أرَ دراجتك، لذلك افترضت أنك خرجت.', why: 'كتاب الأنشطة ص 15 (Vocabulary 1): "I didn\'t see your bike, so I assumed you had gone out."' },
        { kind: 'mcq', page: 15, mark: 5, q: 'Cycling is a totally …… form of transport.', options: ['sustain', 'sustainability', 'sustainable', 'sustains'], answer: 2, tr: 'ركوب الدراجات وسيلة نقل مستدامة تماماً.', why: 'كتاب الأنشطة ص 15 (Vocabulary 5): "Cycling is a totally sustainable form of transport." — صفة قبل الاسم form.' },
        { kind: 'mcq', page: 15, mark: 5, q: 'The solar power is a …… energy.', options: ['renew', 'renewal', 'renews', 'renewable'], answer: 3, tr: 'الطاقة الشمسية طاقة متجددة.', why: 'كتاب الأنشطة ص 15 (Vocabulary 4): "The solar power is a renewable energy."' },
        // قواعد: Determiners (كتاب الأنشطة ص 16 + تمارين ط ص 22 – 23 و أ ص 17)
        { kind: 'mcq', page: 23, mark: 5, q: "He doesn't have …… money.", options: ['much', 'many', 'a few', 'a'], answer: 0, tr: 'ليس لديه الكثير من المال.', why: 'كتاب الطالب ص 23 (Grammar B4): "He doesn\'t have much money." — much مع غير المعدود (كتاب الأنشطة ص 16).' },
        { kind: 'mcq', page: 23, mark: 5, q: '…… sun rises in the East.', options: ['A', 'An', 'Some', 'The'], answer: 3, tr: 'تشرق الشمس من الشرق.', why: 'كتاب الطالب ص 23 (Grammar B5): "The sun rises in the East." — the لشي محدد ومعروف (كتاب الأنشطة ص 16).' },
        { kind: 'mcq', page: 23, mark: 5, q: "…… flowers aren't for sale.", options: ['These', 'This', 'That', 'A'], answer: 0, tr: 'هذه الأزهار ليست للبيع.', why: 'كتاب الطالب ص 23 (Grammar B6): "These flowers aren\'t for sale." — these جمع this (كتاب الأنشطة ص 16).' },
        { kind: 'mcq', page: 17, mark: 5, q: 'I have only …… coins in my wallet.', options: ['a little', 'much', 'a few', 'any'], answer: 2, tr: 'لدي فقط بضع قطع نقدية في محفظتي.', why: 'كتاب الأنشطة ص 17 (Grammar A4): "I have only a few coins in my wallet." — a few مع المعدود.' },
        { kind: 'mcq', page: 17, mark: 5, q: 'There is …… milk left in the fridge.', options: ['a few', 'a little', 'many', 'these'], answer: 1, tr: 'يوجد قليل من الحليب المتبقي في البراد.', why: 'كتاب الأنشطة ص 17 (Grammar A6): "There is a little milk left in the fridge." — a little مع غير المعدود.' },
        { kind: 'mcq', page: 17, mark: 5, q: "There aren't …… students in the library.", options: ['some', 'much', 'a', 'any'], answer: 3, tr: 'لا يوجد أي طلاب في المكتبة.', why: 'كتاب الأنشطة ص 17 (Grammar A5): "There aren\'t any students in the library." — any بالنفي والسؤال، some بالإثبات (ص 16).' },
        { kind: 'mcq', page: 17, mark: 5, q: 'The doctor advised me to eat …… apple every morning.', options: ['a', 'an', 'much', 'many'], answer: 1, tr: 'نصحني الطبيب بأن آكل تفاحة كل صباح.', why: 'كتاب الأنشطة ص 17 (Grammar B4): "eat an apple" — an قبل اسم بيبلش بصوت متحرك (ص 16).' },
        { kind: 'mcq', page: 16, mark: 5, q: 'We saw …… lions at the zoo.', options: ['some', 'any', 'much', 'a little'], answer: 0, tr: 'رأينا بعض الأسود في حديقة الحيوان.', why: 'كتاب الأنشطة ص 16: "We saw some lions at the zoo." — some بالجملة المثبتة.' },
        { kind: 'mcq', page: 22, mark: 5, q: 'Thousands of drivers will lose …… jobs.', options: ['his', 'its', 'their', 'her'], answer: 2, tr: 'سيفقد آلاف السائقين وظائفهم.', why: 'كتاب الطالب ص 22 (Grammar A2): "Thousands of drivers will lose their jobs." — their لجمع (drivers).' },
        // أحرف جر من النصوص
        { kind: 'mcq', page: 21, mark: 5, q: 'Insurance companies now get about fifty percent of their income …… car insurance.', options: ['from', 'to', 'at', 'on'], answer: 0, tr: 'تحصل شركات التأمين الآن على حوالي خمسين بالمئة من دخلها من التأمين على السيارات.', why: 'كتاب الطالب ص 21: "insurance companies now get about fifty percent of their income from car insurance."' },
        { kind: 'mcq', page: 14, mark: 5, q: 'Future cities should be surrounded …… rivers.', options: ['at', 'by', 'on', 'of'], answer: 1, tr: 'يجب أن تكون مدن المستقبل محاطة بالأنهار.', why: 'كتاب الأنشطة ص 14: "Future cities should be surrounded by rivers".' },
        // أفعال شاذة من النصوص
        { kind: 'mcq', page: 21, mark: 5, q: "Dramatic change is coming, but governments haven't …… thinking about it.", options: ['began', 'begin', 'begun', 'beginning'], answer: 2, tr: 'تغيير كبير قادم، لكن الحكومات لم تبدأ في التفكير فيه.', why: 'كتاب الطالب ص 21: "governments haven\'t begun thinking about it." — begin / began / begun، وبعد have بيجي التصريف التالت.' },
        { kind: 'mcq', page: 17, mark: 5, q: '«I have …… all the seats, so it will be a private ride,» he added.', options: ['buy', 'buying', 'buyed', 'bought'], answer: 3, tr: 'وأضاف: «لقد اشتريت جميع المقاعد، لذلك ستكون رحلة خاصة».', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "I have bought all the seats" — buy / bought / bought.' },
        // أصوات (كلمات من الوحدة)
        { kind: 'mcq', page: 26, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['fine', 'time', 'while', 'fish'], answer: 3, why: 'كتاب الطالب ص 22 و 26: fine, time, while فيهن /aɪ/، و fish فيها /ɪ/ القصيرة.' },
        { kind: 'mcq', page: 24, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['moon', 'ship', 'bus', 'book'], answer: 0, why: 'كتاب الطالب ص 24: moon فيها /uː/ الطويلة؛ ship /ɪ/ و bus /ʌ/ و book /ʊ/ قصار.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: 'Ask about the underlined word(s) in each sentence',
      page: '14 – 26',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 14, mark: 10, q: 'Ali: ……………\nSami: We are experiencing a technological progress [every month] now.', points: [P('How often are we experiencing a technological progress now?', 'how often are we experiencing a technological progress now', 'how often are we experiencing a technological progress', 'how often are you experiencing a technological progress now')], tr: 'نحن نشهد تقدماً تقنياً كل شهر الآن. ← كم مرة نشهد تقدماً تقنياً الآن؟', why: 'كتاب الأنشطة ص 14: "We are experiencing a technological progress every month now." — every month ← How often (والمضارع المستمر: are + we + experiencing).' },
        { kind: 'recall', ask: 'answer', page: 21, mark: 10, q: 'Rami: ……………\nHadi: [Thousands of drivers] will lose their jobs.', points: [P('Who will lose their jobs?', 'who will lose their jobs', 'who will lose jobs')], tr: 'سيفقد آلاف السائقين وظائفهم. ← من سيفقد وظائفهم؟', why: 'كتاب الطالب ص 21: "Thousands of drivers will lose their jobs" — السؤال عن الفاعل (أشخاص) ← Who بلا قلب.' },
        { kind: 'recall', ask: 'answer', page: 14, mark: 10, q: 'Lama: ……………\nRuba: Future cities can use [solar power] to irrigate the dry land.', points: [P('What can future cities use to irrigate the dry land?', 'what can future cities use to irrigate the dry land', 'what can future cities use to irrigate dry land', 'what can they use to irrigate the dry land')], tr: 'يمكن لمدن المستقبل استخدام الطاقة الشمسية لري الأراضي الجافة. ← ماذا يمكن لمدن المستقبل أن تستخدم لري الأراضي الجافة؟', why: 'كتاب الأنشطة ص 14: "Future cities can collect water and use solar power to irrigate the dry land." — شي ← What + can.' },
        { kind: 'recall', ask: 'answer', page: 17, mark: 10, q: 'Sara: ……………\nMaya: The mission is scheduled to fly [in 2023].', points: [P('When is the mission scheduled to fly?', 'when is the mission scheduled to fly', 'when is dear moon scheduled to fly', 'when is it scheduled to fly')], tr: 'من المقرر أن تنطلق المهمة في عام 2023. ← متى من المقرر أن تنطلق المهمة؟', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "The mission, called «Dear Moon», is scheduled to fly in 2023." — زمن ← When.' },
        { kind: 'recall', ask: 'answer', page: 17, mark: 10, q: 'Omar: ……………\nZaid: The billionaire has invited [eight] members of the public.', points: [P('How many members of the public has the billionaire invited?', 'how many members of the public has the billionaire invited', 'how many members has the billionaire invited', 'how many members of the public has he invited', 'how many people has the billionaire invited')], tr: 'دعا الملياردير ثمانية أشخاص من عامة الناس. ← كم شخصاً من عامة الناس دعا الملياردير؟', why: 'كتاب الأنشطة ص 17 (نص الاستماع): "A Japanese billionaire has invited eight members of the public" — عدد معدود ← How many + اسم جمع.' },
        { kind: 'recall', ask: 'answer', page: 23, mark: 10, q: 'Fatima: ……………\nMichael: My city will have fresh air [because we will not pollute the environment].', points: [P('Why will your city have fresh air?', 'why will your city have fresh air', 'why will michael\'s city have fresh air', 'why will michaels city have fresh air')], tr: 'سيكون في مدينتي هواء نقي لأننا لن نلوث البيئة. ← لماذا سيكون في مدينتك هواء نقي؟', why: 'كتاب الطالب ص 23 (نص الاستماع): "My city will have fresh air because we will not pollute the environment." — because ← Why، و my ← your.' },
        { kind: 'recall', ask: 'answer', page: 23, mark: 10, q: 'Salma: ……………\nJohn: [Michael\'s] city will have fresh air.', points: [P('Whose city will have fresh air?', 'whose city will have fresh air')], tr: 'سيكون في مدينة مايكل هواء نقي. ← مدينة مَن سيكون فيها هواء نقي؟', why: 'كتاب الطالب ص 23 (نص الاستماع): Michael: "My city will have fresh air" — ملكية (Michael\'s) ← Whose + الاسم.' },
        { kind: 'recall', ask: 'answer', page: 26, mark: 10, q: 'Nour: ……………\nAhmad: While he was on the shore, the king heard [a fisherman] singing.', points: [P('Who did the king hear singing?', 'who did the king hear singing', 'who did he hear singing', 'whom did the king hear singing')], tr: 'بينما كان الملك على الشاطئ، سمع صياداً يغني. ← مَن سمع الملك يغني؟', why: 'كتاب الطالب ص 26: "While he was on the shore he heard a fisherman singing." — مفعول به شخص ← Who + did (الماضي البسيط).' },
        { kind: 'recall', ask: 'answer', page: 23, mark: 10, q: 'Huda: ……………\nRama: She has [many] friends.', points: [P('How many friends does she have?', 'how many friends does she have', 'how many friends has she got')], tr: 'لديها أصدقاء كثيرون. ← كم صديقاً لديها؟', why: 'كتاب الطالب ص 23 (Grammar B2): many friends — friends معدود ← How many.' },
        { kind: 'recall', ask: 'answer', page: 16, mark: 10, q: 'Samer: ……………\nTarek: John has [a little] money.', points: [P('How much money does John have?', 'how much money does john have', 'how much money does he have')], tr: 'لدى جون قليل من المال. ← كم من المال لدى جون؟', why: 'كتاب الأنشطة ص 16: "John doesn\'t have much money." — money غير معدود ← How much.' },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: 'Choose the wrong part in each sentence',
      page: '21 – 23',
      hint: '',
      items: [
        // أسئلة الدورات الرسمية
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2022 }, q: 'Mona is (a) a (b) youngest girl (c) in (d) her family.', options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'منى هي أصغر فتاة في عائلتها.', why: 'كتاب الأنشطة ص 16: "The definite article the is used in front of all nouns to describe someone or something specific." — «أصغر بنت» وحدة محددة (صفة تفضيل عليا) ← the youngest girl، مو a.' },
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'I (a) watched (b) a interesting (c) film last (d) night.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'شاهدت فيلماً ممتعاً الليلة الماضية.', why: 'كتاب الأنشطة ص 16: "An is used with nouns that start with a vowel sound." — interesting بتبلش بصوت متحرك ← an interesting film.' },
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2023 }, q: 'Sarah (a) bought (b) a old house, (c) but it (d) was nice.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'اشترت سارة منزلاً قديماً، لكنه كان جميلاً.', why: 'كتاب الأنشطة ص 16: "An is used with nouns that start with a vowel sound." — old بتبلش بصوت متحرك ← an old house.' },
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2023 }, q: "(a) Those car (b) is (c) so expensive. I can't buy (d) it.", options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'تلك السيارة غالية جداً. لا أستطيع شراءها.', why: 'كتاب الأنشطة ص 16: "That points to an object that is far from you. The plural form of that is those. — That house is big. Those houses are big." — car مفرد (is، it) ← That car.' },
        { kind: 'mcq', page: 16, mark: 5, exam: { year: 2024 }, q: '(a) The (b) earthquake (c) destroyed many (d) building.', options: ['a', 'b', 'c', 'd'], answer: 3, tr: 'دمّر الزلزال مباني كثيرة.', why: 'كتاب الأنشطة ص 16: "many, a few: they are used only with countable nouns. — She doesn\'t have many friends." — بعد many الاسم المعدود جمع ← many buildings.' },
        { kind: 'mcq', page: 23, mark: 5, q: "She (a) doesn't (b) have (c) much (d) friends.", options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'ليس لديها أصدقاء كثيرون.', why: 'كتاب الطالب ص 23 (Grammar B2): "She doesn\'t have many friends." — friends معدود، فالصح many مو much.' },
        { kind: 'mcq', page: 23, mark: 5, q: '(a) A sun (b) rises (c) in (d) the East.', options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'تشرق الشمس من الشرق.', why: 'كتاب الطالب ص 23 (Grammar B5): "The sun rises in the East." — الشمس وحدة ومعروفة ← The.' },
        { kind: 'mcq', page: 17, mark: 5, q: 'There (a) is (b) a few (c) milk left (d) in the fridge.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'يوجد قليل من الحليب المتبقي في البراد.', why: 'كتاب الأنشطة ص 17 (Grammar A6): "There is a little milk left in the fridge." — milk غير معدود ← a little.' },
        { kind: 'mcq', page: 17, mark: 5, q: 'The doctor (a) advised me (b) to eat (c) a apple (d) every morning.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'نصحني الطبيب بأن آكل تفاحة كل صباح.', why: 'كتاب الأنشطة ص 17 (Grammar B4): "eat an apple" — apple بتبلش بصوت متحرك ← an.' },
        { kind: 'mcq', page: 17, mark: 5, q: "There (a) aren't (b) some students (c) in (d) the library.", options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'لا يوجد أي طلاب في المكتبة.', why: 'كتاب الأنشطة ص 17 (Grammar A5): "There aren\'t any students in the library." — بالنفي any مو some.' },
        { kind: 'mcq', page: 22, mark: 5, q: 'Thousands (a) of drivers (b) will lose (c) his (d) jobs.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'سيفقد آلاف السائقين وظائفهم.', why: 'كتاب الطالب ص 22 (Grammar A2): "Thousands of drivers will lose their jobs." — drivers جمع ← their.' },
        { kind: 'mcq', page: 21, mark: 5, q: "Governments (a) haven't (b) began (c) thinking (d) about it.", options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'لم تبدأ الحكومات في التفكير فيه.', why: 'كتاب الطالب ص 21: "governments haven\'t begun thinking about it." — بعد have التصريف التالت begun.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: 'Write a 50-word paragraph about the following topic',
      page: '18 – 23',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 18,
          mark: 40,
          need: 3,
          q: '"The planes of the future"\n- What will they be like? (facts)\n- What do you think of them? (opinions)',
          tr: 'اكتب فقرة من 50 كلمة عن «طائرات المستقبل»: كيف ستكون؟ (حقائق) ما رأيك فيها؟ (آراء)',
          points: [
            P('Planes of the future will make travel faster and cleaner.', 'faster', 'cleaner'),
            P('They will use electric engines that do not harm the environment.', 'electric engines', 'environment'),
            P('Some planes will fly quietly and use less energy.', 'quietly', 'less energy'),
            P('I think these planes will make trips more comfortable and safer.', 'comfortable', 'safer'),
            P('In my opinion, they will help people travel easily between cities and reduce traffic on the ground.', 'travel easily', 'reduce traffic'),
          ],
          why: 'كتاب الأنشطة ص 18: "Write a short paragraph about the planes of the future. Include both facts and opinions about this means of transport." — الفقرة النموذجية من مواضيع التاسع (Unit 4).',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 23,
          mark: 40,
          need: 3,
          q: '"My family"\n- How big is it? Who are its members?\n- How do you feel with them?\n- What do you do together?',
          tr: 'اكتب فقرة من 50 كلمة عن «عائلتي»: ما حجمها؟ مَن أفرادها؟ كيف تشعر معهم؟ ماذا تفعلون معاً؟',
          points: [
            P('My family is small and very close.', 'small', 'close'),
            P('We are five members: my father, my mother, my two sisters and me.', 'five members', 'father', 'mother'),
            P('I feel happy and safe with them.', 'happy', 'safe'),
            P('We always spend time together: we eat meals, watch movies and visit our relatives.', 'spend time together', 'eat meals', 'visit our relatives'),
            P('My family supports me, and we always help each other with love.', 'supports me', 'help each other'),
          ],
          why: 'كتاب الطالب ص 23 (Writing): فقرة عن العائلة ("I have a unique family … I have a great time with my family because we celebrate each festival together.") — الفقرة النموذجية من مواضيع التاسع (Unit 4: size, members, your feeling, what do you do together).',
        },
      ],
    },
  ],
}
