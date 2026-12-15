import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع: Review 2 (كتاب الطالب ص 79 – 80) + Progress Test (II) (كتاب الأنشطة ص 61 – 64).
// مراجعة الموديولات 4 – 6 (الوحدات 7 – 12): wish، الأسئلة المنقولة، المبني للمجهول، question tags،
// ضمائر الوصل، صفات الملكية، الماضي البسيط/المستمر/التام. الأصوات من الوحدات 7 و 10 و 11 (مذكورة الصفحة).
// المرجع: research/english-grade9/notes/progress-test-2.md (+ u-7 / u-10 / u-11 للأصوات)، ونماذج الكتابة من _مواضيع تاسع.pdf.
// الأقسام = أجزاء ورقة الفحص: 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر، 4 D اسأل، 5 E الجزء الغلط، 6 F فقرة.
export const eng_pt2: LessonContent = {
  id: 'eng-pt2',
  title: 'Review 2 & Progress Test 2',
  pages: '79 – 80',
  unitKey: 'eng-6',
  rules: { page: '80', lines: [] },
  sections: [
    // ───────────── A: Reading + choose ─────────────
    {
      q: 1,
      title: 'Read the text then choose the correct answer',
      page: '79',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "ليس من السهل دائماً أن تكون ابناً صالحاً. في بعض الأحيان، ترتكب خطأً ولا تجد طريقة لإصلاحه. في أوقات أخرى، تختلف مع والديك ولا تعرف كيف تتحدث معهم دون بدء شجار.\nأخبر والديك بما يحدث في حياتك. لا تخف من طلب نصيحتهم. صدّق أو لا تصدّق، كان والداك في نفس عمرك. سيقدّران أنك تقدّر رأيهم.\nمن الصعب أحياناً أن تتفق مع إخوتك، ولكن يجب أن تحاول تطوير العلاقات معهم. يمكنك مساعدة إخوتك في أداء واجباتهم المدرسية أو التنظيف.\nسيكون والداك سعداء إذا كنت تحترم معلميك، وتقوم بأداء واجبك، وتحافظ على درجاتك بأفضل ما لديك.\nفي نهاية اليوم، الشيء الذي سيسعد والديك أكثر هو رؤية ابنهما / ابنتهما يكبر إلى شخص بالغ سعيد ومسؤول.",
          page: 79,
          why: 'كتاب الطالب ص 79: «How to be a Good Son or Daughter?»',
          q: "It's not always easy to be a good son. Sometimes, you make a mistake and can't find a way to fix it. Other times, you disagree with your parents and don't know how to talk to them without starting a fight.\nTell your parents what's going on in your life. Don't be afraid to ask for their advice. Believe it or not, your parents were once your age. They'll appreciate that you value their opinion.\nIt's sometimes difficult to get along with your siblings, but you should try to develop relationships with them. You can help your siblings do their schoolwork, or clean up.\nYour parents will be happy if you respect your teachers, do your homework, and keep your grades up to the best of your ability.\nAt the end of the day, the thing that will please your parents the most is to see their son/daughter growing into a happy, responsible adult.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'If you ask your parents for advice, they will ……', choices: ['appreciate that you value their opinion', 'start a fight with you', 'be afraid of you', 'fix your mistakes'], answer: 0, mark: 10, why: "كتاب الطالب ص 79: «They'll appreciate that you value their opinion.» (الدليل ص 61)", tr: "إذا طلبت النصيحة من والديك، فإنهما سوف ……" },
                { q: 'You can be a good example to your siblings if you ……', choices: ['help them do their schoolwork', 'disagree with them', 'do their homework for them', 'keep away from them'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79: «You can help your siblings do their schoolwork, or clean up.»', tr: "يمكنك أن تكون مثالاً جيداً لإخوتك إذا ……" },
                { q: 'To be a good student, you should ……', choices: ['respect your teachers', 'clean up the school', 'talk to strangers', 'ask your siblings for advice'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79: «…if you respect your teachers, do your homework, and keep your grades up…»', tr: "لتكون طالباً جيداً، يجب أن ……" },
                { q: 'The word "siblings" means ……', choices: ['brothers or sisters', 'parents', 'teachers', 'friends'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79 (B): «sibling: a brother or a sister».', tr: "معنى الكلمة \"siblings\" هو ……" },
                { q: 'The thing that will please your parents the most is to see you ……', choices: ['growing into a happy, responsible adult', 'getting high marks only', 'living far from them', 'never making a mistake'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79: «…to see their son/daughter growing into a happy, responsible adult.»', tr: "الشيء الذي سيسعد والديك أكثر هو أن يرياك ……" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "معظم الناس فضوليون بشأن البلدان المختلفة وثقافاتها. لذلك، يميل البعض إلى تكوين صداقات من جميع أنحاء العالم.\nأصبح تكوين صداقات من جميع أنحاء العالم أمراً سهلاً في الوقت الحاضر. يجب علينا فقط التسجيل في موقع صديق المراسلة تحت إشراف الوالدين. عندما نقوم بإنشاء ملف تعريف، سيُطلب منا ملء التفاصيل الأساسية عن أنفسنا؛ مثل اهتماماتنا، والبلد الذي نحن منه، وتاريخ ميلادنا. سنتمكن من إجراء محادثات مع أصدقاء جدد في بلدان مختلفة، لذا فإن تعلم لغة أخرى يمكن أن يساعدنا في بناء روابط مع أشخاص يتحدثون لغات أجنبية.\nعلينا أن نضع في اعتبارنا أن مختلف الأشخاص في مختلف البلدان لديهم ثقافات مختلفة وأنماط حياة مختلفة مما يثري معرفتنا حول مجالات مختلفة. علينا أن نحترم خصوصية الآخرين ونحاول تعلم الأفضل منهم.",
          page: 61,
          why: 'كتاب الأنشطة ص 61: «Overseas Pen Friends»',
          q: 'Most people are curious about different countries and their cultures. So, some tend to make friends from all around the world.\nMaking friends from all over the world is easy nowadays. We only have to sign up to a pen pal website under the supervision of parents. When we create a profile, we will be asked to fill out basic details about ourselves; like our interests, the country we are from, and our birth date. We will be able to have conversations with new friends in different countries, so learning another language can help us build bonds with people that speak foreign languages.\nWe have to keep in mind that different people in different countries have different cultures and different life styles which enrich our knowledge about various topics. We have to respect other people\'s privacy and try to learn the best from them.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Making friends from all over the world is …… nowadays.', choices: ['easy', 'difficult', 'impossible', 'expensive'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «Making friends from all over the world is easy nowadays.»', tr: "تكوين صداقات من جميع أنحاء العالم …… في الوقت الحاضر." },
                { q: 'We sign up to a pen pal website under the supervision of ……', choices: ['parents', 'teachers', 'friends', 'the police'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «…sign up to a pen pal website under the supervision of parents.»', tr: "نسجّل في موقع صديق المراسلة تحت إشراف ……" },
                { q: 'When we create a profile, we fill out ……', choices: ['basic details about ourselves', 'our friends\' details', 'our parents\' opinions', 'a letter'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «…we will be asked to fill out basic details about ourselves; like our interests, the country we are from, and our birth date.»', tr: "عندما ننشئ ملف تعريف، نملأ ……" },
                { q: 'Learning another language can help us ……', choices: ['build bonds with people that speak foreign languages', 'travel for free', 'create a profile', 'forget our culture'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «…learning another language can help us build bonds with people that speak foreign languages.» (الدليل ص 62)', tr: "تعلّم لغة أخرى يمكن أن يساعدنا في ……" },
                { q: 'Different cultures and life styles ……', choices: ['enrich our knowledge about various topics', 'make friendship impossible', 'are not important', 'are the same in all countries'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «…different cultures and different life styles which enrich our knowledge about various topics.»', tr: "الثقافات وأنماط الحياة المختلفة ……" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "حدث ذلك قبل ثلاث سنوات بينما كنت أقيم في منزل أختي. كنت أعتني بالمنزل من أجلهم. في إحدى الليالي سمعت ضجيجاً كبيراً في الخارج فركضت لأرى ما الخطب. كان المنزل المجاور يحترق. كان الدخان واللهب يخرجان من نوافذ الطابق العلوي. صرخت امرأة: «النجدة، النجدة. تومي ما زال في الداخل.» دخلت المنزل دون تفكير، لكن ذلك لم ينفع. كان كل شيء قد احترق وكان الجو حاراً جداً.\nثم، بينما كنت أخرج، ضربني شيء على مؤخرة رأسي. الشيء التالي الذي أتذكره أنني كنت مستلقياً على العشب أمام المنزل. كان رجال الإطفاء قد سحبوني من المنزل. كانت المرأة هناك وقالت: «كل شيء على ما يرام. تومي بأمان.» عندها أدركت أنها كانت تحمل قطة. لقد خاطرت بحياتي من أجل قطة.",
          trOwn: true,
          page: 62,
          why: 'كتاب الأنشطة ص 62 (Grammar B) بأجوبة الدليل ص 62.',
          q: 'It happened three years ago while I was staying at my sister\'s house. I was looking after the house for them. One night I heard a lot of noise outside and I ran to see what was wrong. The house next door was on fire. Smoke and flames were coming out of the upstairs windows. A woman shouted, "Help, help. Tommy\'s still inside." Without thinking I went into the house, but it was no good. Everything had burnt and it was terribly hot.\nThen, while I was going out, something hit me on the back of the head. The next thing that I remember I was lying on the grass in front of the house. The fire brigade had pulled me out of the house. The woman was there and she said, "It\'s all right. Tommy\'s safe." Then I realized that she was holding a cat. I had risked my life for a cat.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The writer was staying at ……', choices: ["his sister's house", 'a hotel', 'the house next door', "his friend's house"], answer: 0, mark: 10, why: "كتاب الأنشطة ص 62: «…while I was staying at my sister's house.»", tr: "كان الكاتب يقيم في ……" },
                { q: 'Smoke and flames were coming out of ……', choices: ['the upstairs windows', 'the garden', "his sister's house", 'the front door'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 62: «Smoke and flames were coming out of the upstairs windows.»', tr: "كان الدخان واللهب يخرجان من ……" },
                { q: 'While the writer was going out, ……', choices: ['something hit him on the head', 'he found Tommy', 'the fire stopped', 'he called the fire brigade'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 62: «…while I was going out, something hit me on the back of the head.»', tr: "بينما كان الكاتب يخرج، ……" },
                { q: 'The writer was pulled out of the house by ……', choices: ['the fire brigade', 'the woman', 'his sister', 'Tommy'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 62: «The fire brigade had pulled me out of the house.»', tr: "سُحب الكاتب من المنزل على يد ……" },
                { q: 'Tommy was ……', choices: ['a cat', "the woman's son", "the writer's brother", 'a fireman'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 62: «…she was holding a cat. I had risked my life for a cat.»', tr: "كان تومي ……" },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: Reading + True / False ─────────────
    {
      q: 2,
      title: 'Read the text then write True or False',
      page: '61 – 64',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "نورا فتاة مجتهدة. إنها طالبة في الصف التاسع. تحصل دائماً على العلامات الكاملة، ولهذا يحبها معلموها وزملاؤها كثيراً. نورا شخص اجتماعي ولديها الكثير من الأصدقاء الذين تحبهم وتحترمهم. لدى نورا هوايات كثيرة. في وقت فراغها تستخدم حاسوبها لتصفح الإنترنت. عادةً تبحث عن قصص حقيقية جميلة عن أشخاص مختلفين في كل أنحاء العالم. تقول: «أنا عضو في مجلة مدرستي وأفضّل كتابة القصص الحقيقية التي فيها عِبَر.» معظم الطلاب في مدرستها يحبون قراءة هذه القصص لأن مثل هذه القصص تعلّمهم الكثير عن الحياة.",
          trOwn: true,
          page: 79,
          exam: { year: 2022 },
          why: 'كتاب الطالب ص 79: نص خارجي من الدورة — الجواب من النص (Noura، ما إلو مصدر بالكتب).',
          q: 'Noura is a hardworking girl. She is a student in grade nine. She always gets full marks and that is why her teachers and classmates like her so much. Noura is a sociable person and has a lot of friends whom she loves and respects. Noura has many hobbies. In her free time, she uses her computer to surf the Net. She usually looks for nice real stories about different people all over the world. She says, "I am a member in my school magazine and I prefer writing real stories which have morals." Most students in her school like reading these stories because such stories teach them a lot about life.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Noura studies at a secondary school.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «She is a student in grade nine.» — التاسع مش ثانوي (سلّم الدورة: F، وقُبل الجوابين).', tr: "تدرس نورا في مدرسة ثانوية." },
                { q: 'Noura has good relationships with people.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «Noura is a sociable person and has a lot of friends whom she loves and respects.»', tr: "لدى نورا علاقات جيدة مع الناس." },
                { q: "Most of Noura's stories are imaginative.", choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «I prefer writing real stories which have morals.» — قصصها حقيقية مش خيالية.', tr: "معظم قصص نورا خيالية." },
                { q: 'Noura participates in her school magazine.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «I am a member in my school magazine…»', tr: "تشارك نورا في مجلة مدرستها." },
                { q: "The students are interested in reading Noura's stories.", choices: ['True', 'False'], answer: 0, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «Most students in her school like reading these stories…»', tr: "الطلاب مهتمون بقراءة قصص نورا." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "كان يا ما كان، كانت هناك فتاة لطيفة اسمها ندى. كانت تعيش مع عائلتها. كل يوم كانت ندى تلعب مع صديقاتها في حديقة عامة. في أحد الأيام لاحظت فتاة واقفة قرب شجرة تشاهد اللعب. كانت الفتاة خجولة جداً. طلبت منها ندى أن تلعب معهن، لكن الفتاة رفضت وأخبرت ندى أنها لا تستطيع اللعب لأن لديها مشكلة في النظر. حزنت ندى وأخبرت والدها عن الفتاة. اقترحت أن يشتري لها نظارة فوافق والدها. في اليوم التالي، بحثت ندى عن الفتاة فوجدتها واقفة قرب شجرة. قدّمت لها النظارة الجديدة ولعبت معها. شعرت ندى بالسعادة لأنها استطاعت مساعدة الفتاة.",
          trOwn: true,
          page: 79,
          exam: { year: 2024 },
          why: 'كتاب الطالب ص 79: نص خارجي من الدورة — الجواب من النص (Nada والنظارة، ما إلو مصدر بالكتب).',
          q: 'Once upon a time, there was a nice girl called Nada. She lived with her family. Every day Nada used to play with her friends in a public garden. One day, she noticed a girl standing near a tree watching the play. The girl was very shy. Nada asked her to play with them, but the girl refused and told Nada she was unable to play because she had a sight problem. Nada was sad and told her father about the girl. She suggested to buy her glasses and her father agreed. The next day, Nada looked for the girl and found her standing near a tree. She offered her the new glasses and played with her. Nada felt happy because she could help the girl.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Nada used to play in the garden of her house.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «Every day Nada used to play with her friends in a public garden.»', tr: "اعتادت ندى أن تلعب في حديقة منزلها." },
                { q: "In the end, the girl accepted Nada's invitation to play.", choices: ['True', 'False'], answer: 0, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «She offered her the new glasses and played with her.»', tr: "في النهاية، قبلت الفتاة دعوة ندى للعب." },
                { q: 'The girl was unable to see well.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «…she was unable to play because she had a sight problem.»', tr: "لم تكن الفتاة قادرة على الرؤية جيداً." },
                { q: "Nada's friends bought new glasses for the girl.", choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «She suggested to buy her glasses and her father agreed.» — أبو ندى هو اللي اشترى، مش رفقاتها.', tr: "اشترت صديقات ندى نظارة جديدة للفتاة." },
                { q: "Nada's father refused his daughter's suggestion to help.", choices: ['True', 'False'], answer: 1, mark: 10, why: 'نص خارجي من الدورة — الجواب من النص: «…and her father agreed.»', tr: "رفض والد ندى اقتراح ابنته للمساعدة." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "معظم الناس فضوليون بشأن البلدان المختلفة وثقافاتها. لذلك، يميل البعض إلى تكوين صداقات من جميع أنحاء العالم.\nيجب علينا فقط التسجيل في موقع صديق المراسلة تحت إشراف الوالدين. يجب أن نكون مهذبين عند سؤالهم عن حياتهم والأشياء التي يهتمون بها. سيساعدك كونك شخصاً لطيفاً ومستعداً للتعلم عن التجارب الجديدة على تكوين صداقات أينما ذهبت. إذا سنحت لنا الفرصة للسفر يوماً ما، فقد نلتقي بهؤلاء الأصدقاء وجهاً لوجه.\nعلينا أن نحترم خصوصية الآخرين ونحاول تعلم الأفضل منهم.",
          page: 61,
          why: 'كتاب الأنشطة ص 61: «Overseas Pen Friends»',
          q: 'Most people are curious about different countries and their cultures. So, some tend to make friends from all around the world.\nWe only have to sign up to a pen pal website under the supervision of parents. We must be polite when asking them about their lives and things that they are interested in. Being a nice person and willing to learn about new experiences will help you make friends wherever you go. If we have the chance to travel one day, we may meet these friends face to face.\nWe have to respect other people\'s privacy and try to learn the best from them.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Most people are curious about different countries and their cultures.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «Most people are curious about different countries and their cultures.»', tr: "معظم الناس فضوليون بشأن البلدان المختلفة وثقافاتها." },
                { q: 'We sign up to a pen pal website without our parents.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 61: «…under the supervision of parents.»', tr: "نسجّل في موقع صديق المراسلة دون والدينا." },
                { q: 'We can be rude when we ask pen friends about their lives.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 61: «We must be polite when asking them about their lives…»', tr: "يمكننا أن نكون غير مهذبين عندما نسأل أصدقاء المراسلة عن حياتهم." },
                { q: 'We may meet our pen friends face to face if we travel one day.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 61: «If we have the chance to travel one day, we may meet these friends face to face.»', tr: "قد نلتقي بأصدقاء المراسلة وجهاً لوجه إذا سافرنا يوماً ما." },
                { q: "We have to respect other people's privacy.", choices: ['True', 'False'], answer: 0, mark: 10, why: "كتاب الأنشطة ص 61: «We have to respect other people's privacy and try to learn the best from them.» (الدليل ص 62)", tr: "علينا أن نحترم خصوصية الآخرين." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "مارك: مرحباً جودي! هل أنتِ مستعدة لحفل المدرسة الموسيقي غداً؟ لقد كنت أتدرب طوال الأسبوع لذلك أظن أن الأمور ستكون على ما يرام.\nجودي: كان جيتاري يصدر صوتاً غريباً، قد يكون ذلك محرجاً.\nمارك: أنا قلق قليلاً بشأن مقطعي المنفرد، خاصةً مع كل هؤلاء الناس الذين يشاهدون.\nجودي: تخيّل كم سيكون الأمر فظيعاً أن تخطئ وأمك وأبوك هناك! لكنني لا أهتم كثيراً بالغرباء.\nمارك: فقط حافظي على هدوئك. إذا أخطأتِ، تابعي فقط وكأن شيئاً لم يحدث.\nمارك: أقترح أن نذهب ونرتاح الآن، ثم لنلتقِ في المساء لنتدرب.\nجودي: حسناً، وسأتصل بمدربنا ليكون معنا أيضاً.",
          trOwn: true,
          page: 64,
          why: 'كتاب الأنشطة ص 64 (Listening)، النص من الدليل ص 81 – 82.',
          q: "Mark: Hi Judy! Are you ready for the school concert tomorrow? I've been practicing all the week so I think it'll be OK.\nJudy: My guitar was making a funny noise, that could be embarrassing.\nMark: I'm a bit worried about my solo part, especially with all those people watching.\nJudy: Imagine how awful it would be to make a mistake with your mum and dad there! I'm not so bothered about strangers, though.\nMark: Just stay cool. If you mess up, just keep going like nothing's happened.\nMark: I suggest we go and rest for now, then let's meet in the evening to practice.\nJudy: Ok and I'll call our coach to be with us too.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Mark and Judy are having their concert the next day.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 64 (الدليل ص 63: T): «Are you ready for the school concert tomorrow?»', tr: "سيقيم مارك وجودي حفلهما الموسيقي في اليوم التالي." },
                { q: 'Mark has been practising for a month.', choices: ['True', 'False'], answer: 1, mark: 10, why: "كتاب الأنشطة ص 64 (الدليل ص 63: F): «I've been practicing all the week».", tr: "يتدرب مارك منذ شهر." },
                { q: 'Judy plays the violin.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 64 (الدليل ص 63: Judy plays the guitar): «My guitar was making a funny noise».', tr: "تعزف جودي على الكمان." },
                { q: 'Mark is going to play a solo part.', choices: ['True', 'False'], answer: 0, mark: 10, why: "كتاب الأنشطة ص 64 (الدليل ص 63: T): «I'm a bit worried about my solo part».", tr: "سيعزف مارك مقطعاً منفرداً." },
                { q: 'They agreed to meet in the evening for more practising.', choices: ['True', 'False'], answer: 0, mark: 10, why: "كتاب الأنشطة ص 64 (الدليل ص 63: c – in the evening): «let's meet in the evening to practice».", tr: "اتفقا على أن يلتقيا في المساء لمزيد من التدريب." },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "يحبك والداك ويريدان معرفة ما يحدث في حياتك. إنهم يهتمون حقاً، وحتى لو لم يتمكنوا دائماً من المساعدة، فإنهم يرغبون فقط في معرفة ما يحدث. لا تخف من طلب نصيحتهم. صدّق أو لا تصدّق، كان والداك في نفس عمرك، وقد مرّوا بنفس الصعوبات التي تمر بها.\nمن الصعب أحياناً أن تتفق مع إخوتك، سواء أكانوا أكبر أو أصغر سناً، ولكن يجب أن تحاول تطوير العلاقات معهم. لن يساعدك هذا في أن تكون مثالاً جيداً لإخوتك فحسب، بل سيساعد والديك أيضاً.\nإذا كنت بحاجة إلى مساعدة في المدرسة، فاطلب المساعدة من معلميك أو والديك. سيضعك هذا على طريق النجاح في مستقبلك.",
          page: 79,
          why: 'كتاب الطالب ص 79: «How to be a Good Son or Daughter?»',
          q: "Your parents love you and want to know what's going on in your life. They really do care, and even if they can't always help, they would just like to know what's happening. Don't be afraid to ask for their advice. Believe it or not, your parents were once your age, and they've gone through the same struggles that you're going through.\nIt's sometimes difficult to get along with your siblings, whether they are older or younger, but you should try to develop relationships with them. This will not only help you be a good example to your siblings, but it will also help your parents.\nIf you need help in school, ask your teachers or your parents for help. This will put you on a path to succeed in your future.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Your parents were once your age.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79: «Believe it or not, your parents were once your age…»', tr: "كان والداك يوماً في مثل عمرك." },
                { q: 'You should be afraid to ask your parents for advice.', choices: ['True', 'False'], answer: 1, mark: 10, why: "كتاب الطالب ص 79: «Don't be afraid to ask for their advice.»", tr: "يجب أن تخاف من طلب النصيحة من والديك." },
                { q: 'It is always easy to get along with your siblings.', choices: ['True', 'False'], answer: 1, mark: 10, why: "كتاب الطالب ص 79: «It's sometimes difficult to get along with your siblings…»", tr: "من السهل دائماً أن تتفق مع إخوتك." },
                { q: 'Being a good example to your siblings will also help your parents.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79: «…but it will also help your parents.»', tr: "أن تكون مثالاً جيداً لإخوتك سيساعد والديك أيضاً." },
                { q: 'If you need help in school, you should ask your teachers or your parents.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 79: «If you need help in school, ask your teachers or your parents for help.»', tr: "إذا احتجت إلى مساعدة في المدرسة، يجب أن تطلبها من معلميك أو والديك." },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: Choose (vocabulary, grammar, sounds) ─────────────
    {
      q: 3,
      title: 'Choose the correct answer',
      page: '79 – 80',
      hint: '',
      items: [
        // vocabulary
        { kind: 'mcq', page: 79, mark: 5, q: 'A brother or a sister is a ……', options: ['sibling', 'parent', 'cousin', 'neighbour'], answer: 0, why: 'كتاب الطالب ص 79 (B): «sibling: a brother or a sister» (الدليل ص 61: 3 – a).', tr: "الأخ أو الأخت هو شقيق (sibling)." },
        { kind: 'mcq', page: 79, mark: 5, q: 'To have a friendly relationship with someone means to ……', options: ['get along with', 'appreciate', 'value', 'sign up'], answer: 0, why: 'كتاب الطالب ص 79 (B): «to get along with: to have a friendly relationship with someone» (4 – b).', tr: "أن تكون لديك علاقة ودية مع شخص ما يعني أن تنسجم معه (get along with)." },
        { kind: 'mcq', page: 79, mark: 5, q: 'To know the good qualities of somebody or something means to ……', options: ['appreciate', 'get along with', 'fix', 'disagree'], answer: 0, why: 'كتاب الطالب ص 79 (B): «to appreciate: to know the good qualities of somebody/something» (1 – c).', tr: "أن تعرف الصفات الجيدة لشخص أو شيء ما يعني أن تقدّره (appreciate)." },
        { kind: 'mcq', page: 79, mark: 5, q: 'How much something is worth is its ……', options: ['value', 'sibling', 'struggle', 'profile'], answer: 0, why: 'كتاب الطالب ص 79 (B): «value: how much something is worth» (2 – d).', tr: "كم يساوي الشيء هو قيمته (value)." },
        { kind: 'mcq', page: 62, mark: 5, q: 'When you join a pen pal website, you have to …… a profile.', options: ['create', 'learn about', 'start', 'sign up'], answer: 0, why: 'كتاب الأنشطة ص 62 (Vocabulary): «create a profile» (الدليل ص 62: 3 – d).', tr: "عندما تنضم إلى موقع صديق المراسلة، عليك أن تنشئ ملف تعريف." },
        { kind: 'mcq', page: 62, mark: 5, q: 'Being a nice person helps you …… friends wherever you go.', options: ['make', 'create', 'sign up', 'start'], answer: 0, why: 'كتاب الأنشطة ص 61 – 62: «…will help you make friends wherever you go»، والمطابقة «make friends» (1 – e).', tr: "كونك شخصاً لطيفاً يساعدك على تكوين صداقات أينما ذهبت." },

        // wish
        { kind: 'mcq', page: 80, mark: 5, q: "I don't have a car. I wish I …… a car.", options: ['had', 'have', 'has', 'will have'], answer: 0, why: 'كتاب الطالب ص 80 (C1): «I wish I had a car.» — بعد wish للحاضر منستخدم الماضي البسيط', tr: "ليس لدي سيارة. أتمنى لو كانت لدي سيارة." },
        { kind: 'mcq', page: 80, mark: 5, q: "I can't play the piano. I wish I …… the piano.", options: ['could play', 'can play', 'play', 'will play'], answer: 0, why: 'كتاب الطالب ص 80 (C2): «I wish I could play the piano.» — can بتصير could بعد wish', tr: "لا أستطيع العزف على البيانو. أتمنى لو أستطيع العزف على البيانو." },
        { kind: 'mcq', page: 80, mark: 5, q: "It's winter. I wish it …… winter.", options: ["weren't", "isn't", "aren't", "won't be"], answer: 0, why: "كتاب الطالب ص 80 (C4): «I wish it wasn't / weren't winter.»", tr: "إنه الشتاء. أتمنى لو لم يكن الشتاء." },
        { kind: 'mcq', page: 80, mark: 5, q: "I can't afford to go on holiday. I wish I …… afford to go on holiday.", options: ['could', 'can', 'will', 'do'], answer: 0, why: 'كتاب الطالب ص 80 (C7): «I wish I could afford to go on holiday.»', tr: "لا أستطيع تحمّل تكاليف الذهاب في عطلة. أتمنى لو أستطيع تحمّل تكاليف الذهاب في عطلة." },

        // reported questions
        { kind: 'mcq', page: 80, mark: 5, q: 'Robert: "Is Tim leaving on Friday?" → Robert asked me …… Tim was leaving on Friday.', options: ['if', 'that', 'what', 'does'], answer: 0, why: 'كتاب الطالب ص 80 (D2): «Robert asked me if/whether Tim was leaving on Friday.» — سؤال yes/no منقول بـ if / whether', tr: "روبرت: «هل سيغادر تيم يوم الجمعة؟» ← سألني روبرت إن كان تيم سيغادر يوم الجمعة." },
        { kind: 'mcq', page: 80, mark: 5, q: 'Daniel: "Will it rain tomorrow?" → Daniel asked me if it …… rain the next day.', options: ['would', 'will', 'does', 'is'], answer: 0, why: 'كتاب الطالب ص 80 (D3): «…if/whether it would rain the next day.» — will ← would و tomorrow ← the next day', tr: "دانيال: «هل ستمطر غداً؟» ← سألني دانيال إن كانت ستمطر في اليوم التالي." },
        { kind: 'mcq', page: 80, mark: 5, q: 'Nancy: "Why didn\'t Nick go to New York last summer?" → Nancy asked why Nick …… to New York the previous summer.', options: ["hadn't gone", "hasn't gone", "doesn't go", "won't go"], answer: 0, why: "كتاب الطالب ص 80 (D5): «Nancy asked why Nick hadn't gone to New York the previous summer.» — الماضي البسيط ← الماضي التام", tr: "نانسي: «لماذا لم يذهب نيك إلى نيويورك الصيف الماضي؟» ← سألت نانسي لماذا لم يكن نيك قد ذهب إلى نيويورك في الصيف السابق." },
        { kind: 'mcq', page: 63, mark: 5, q: '"Where is the post office?" → He asked where the post office ……', options: ['was', 'were', 'been', 'be'], answer: 0, why: 'كتاب الأنشطة ص 63 (C10): «He asked where the post office was.» — بالسؤال المنقول الفاعل قبل الفعل', tr: "«أين مكتب البريد؟» ← سأل أين كان مكتب البريد." },
        { kind: 'mcq', page: 63, mark: 5, q: '"When did you go to the party?" → I asked Sally when she …… to the party.', options: ['had gone', 'has gone', 'goes', 'go'], answer: 0, why: 'كتاب الأنشطة ص 63 (C5): «I asked Sally when she had gone to the party.»', tr: "«متى ذهبتِ إلى الحفلة؟» ← سألتُ سالي متى كانت قد ذهبت إلى الحفلة." },

        // passive
        { kind: 'mcq', page: 63, mark: 5, q: 'The children rang the bell a few minutes ago. → The bell was …… a few minutes ago by the children.', options: ['rung', 'rang', 'ring', 'ringing'], answer: 0, why: 'كتاب الأنشطة ص 63 (D3): «The bell was rung a few minutes ago by the children.» — was/were + التصريف التالت (ring – rang – rung)', tr: "قرع الأطفال الجرس قبل بضع دقائق. ← قُرع الجرس قبل بضع دقائق من قبل الأطفال." },
        { kind: 'mcq', page: 80, mark: 5, q: 'Mum drank a lot of coffee. → A lot of coffee was …… by Mum.', options: ['drunk', 'drank', 'drink', 'drinking'], answer: 0, why: 'كتاب الطالب ص 80 (E4): «A lot of coffee was drunk by mom.» (drink – drank – drunk)', tr: "شربت أمي الكثير من القهوة. ← شُرب الكثير من القهوة من قبل أمي." },
        { kind: 'mcq', page: 63, mark: 5, q: 'The wild animals killed two men yesterday. → Two men …… killed yesterday by the wild animals.', options: ['were', 'was', 'are', 'have'], answer: 0, why: 'كتاب الأنشطة ص 63 (D6): «Two men were killed yesterday by the wild animals.» — جمع بالماضي ← were', tr: "قتلت الحيوانات البرية رجلين البارحة. ← قُتل رجلان البارحة من قبل الحيوانات البرية." },
        { kind: 'mcq', page: 63, mark: 5, q: "The police didn't question him very closely. → He …… questioned very closely.", options: ["wasn't", "weren't", "didn't", "isn't"], answer: 0, why: "كتاب الأنشطة ص 63 (D5): «He wasn't questioned very closely.»", tr: "لم تستجوبه الشرطة بدقة كبيرة. ← لم يُستجوَب بدقة كبيرة." },

        // question tags
        { kind: 'mcq', page: 63, mark: 5, q: 'I am good at math, ……?', options: ["aren't I", "amn't I", "isn't I", "don't I"], answer: 0, why: "كتاب الأنشطة ص 63 (F1): «I am good at math, aren't I?» — I am ← aren't I", tr: "أنا جيد في الرياضيات، أليس كذلك؟" },
        { kind: 'mcq', page: 80, mark: 5, q: 'Cars pollute the environment, ……?', options: ["don't they", "doesn't it", "aren't they", "didn't they"], answer: 0, why: "كتاب الطالب ص 80 (F6): «Cars pollute the environment, don't they?»", tr: "السيارات تلوث البيئة، أليس كذلك؟" },
        { kind: 'mcq', page: 80, mark: 5, q: "He won't tell her, ……?", options: ['will he', "won't he", 'does he', 'is he'], answer: 0, why: "كتاب الطالب ص 80 (F9): «He won't tell her, will he?» — الجملة منفية ← التاغ مثبت", tr: "لن يخبرها، أليس كذلك؟" },
        { kind: 'mcq', page: 80, mark: 5, q: 'Mr. Pritchard has been to Scotland recently, ……?', options: ["hasn't he", "isn't he", "doesn't he", "didn't he"], answer: 0, why: "كتاب الطالب ص 80 (F7): «…hasn't he?»", tr: "زار السيد بريتشارد اسكتلندا مؤخراً، أليس كذلك؟" },
        { kind: 'mcq', page: 80, mark: 5, q: 'Huda had a red car, ……?', options: ["didn't she", "hasn't she", "doesn't she", "wasn't she"], answer: 0, why: "كتاب الطالب ص 80 (F10): «Huda had a red car, didn't she?» — had فعل أساسي ← didn't", tr: "كانت لدى هدى سيارة حمراء، أليس كذلك؟" },
        { kind: 'mcq', page: 63, mark: 5, q: 'I should wash the dishes, ……?', options: ["shouldn't I", 'should I', "don't I", "won't I"], answer: 0, why: "كتاب الأنشطة ص 63 (F6): «I should wash the dishes, shouldn't I?»", tr: "يجب أن أغسل الصحون، أليس كذلك؟" },

        // relative pronouns
        { kind: 'mcq', page: 80, mark: 5, q: 'The woman …… bag was stolen went to the police station.', options: ['whose', 'who', 'which', 'where'], answer: 0, why: 'كتاب الطالب ص 80 (G5): «The woman whose bag was stolen…» — whose للملكية', tr: "ذهبت المرأة التي سُرقت حقيبتها إلى مركز الشرطة." },
        { kind: 'mcq', page: 80, mark: 5, q: 'She came with a friend …… waited outside in the car.', options: ['who', 'which', 'whose', 'where'], answer: 0, why: 'كتاب الطالب ص 80 (G2): «…a friend who waited outside in the car.» — who للعاقل', tr: "جاءت مع صديقة انتظرت في الخارج في السيارة." },
        { kind: 'mcq', page: 80, mark: 5, q: 'The bag …… contained the money was yellow.', options: ['which', 'who', 'whose', 'where'], answer: 0, why: 'كتاب الطالب ص 80 (G4): «The bag which contained the money was yellow.» — which لغير العاقل', tr: "الحقيبة التي احتوت على المال كانت صفراء." },

        // possessive adjectives / pronouns
        { kind: 'mcq', page: 62, mark: 5, q: 'You have to fill in …… personal details.', options: ['your', 'you', 'yours', 'yourself'], answer: 0, why: 'كتاب الأنشطة ص 62 (A1): «You have to fill in your personal details.» — صفة ملكية قبل الاسم', tr: "عليك أن تملأ تفاصيلك الشخصية." },
        { kind: 'mcq', page: 62, mark: 5, q: "We shouldn't be limited to friends living in …… neighbourhood.", options: ['our', 'we', 'us', 'ours'], answer: 0, why: "كتاب الأنشطة ص 62 (A4): «…living in our neighbourhood.»", tr: "لا ينبغي أن نقتصر على الأصدقاء الذين يعيشون في حيّنا." },

        // past tenses (WB 62 B)
        { kind: 'mcq', page: 62, mark: 5, q: 'Then, while I …… out, something hit me on the back of the head.', options: ['was going', 'go', 'had gone', 'have gone'], answer: 0, why: 'كتاب الأنشطة ص 62 (B7): «while I was going out, something hit me…» — الماضي المستمر لحدث كان جارياً لما قطعه حدث تاني', tr: "ثم، بينما كنت أخرج، ضربني شيء على مؤخرة رأسي." },
        { kind: 'mcq', page: 62, mark: 5, q: 'When I woke up, I realized that the fire brigade …… me out of the house.', options: ['had pulled', 'pulls', 'is pulling', 'has pulled'], answer: 0, why: 'كتاب الأنشطة ص 62 (B9): «The fire brigade had pulled me out of the house.» — الماضي التام لحدث صار قبل حدث ماضي تاني', tr: "عندما استيقظت، أدركت أن رجال الإطفاء كانوا قد سحبوني من المنزل." },

        // sounds (Units 7, 10, 11)
        { kind: 'mcq', page: 45, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['bet', 'gaze', 'shape', 'day'], answer: 0, why: 'كتاب الطالب ص 45 (الوحدة 7): gaze, shape, day فيها /ei/؛ bet لا (الدليل ص 44).' },
        { kind: 'mcq', page: 62, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['fruit', 'pull', 'took', 'cook'], answer: 0, why: 'كتاب الطالب ص 62 (الوحدة 10): fruit = /u:/ طويل؛ pull, took, cook = /u/ قصير (الدليل ص 53).' },
        { kind: 'mcq', page: 62, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['school', 'put', 'look', 'full'], answer: 0, why: 'كتاب الطالب ص 62 (الوحدة 10): put, look, full = /u/؛ school = /u:/.' },
        { kind: 'mcq', page: 70, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['torn', 'spot', 'lost', 'clock'], answer: 0, why: 'كتاب الطالب ص 70 (الوحدة 11): spot, lost, clock = /ɒ/؛ torn = /ɔ:/ (الدليل ص 57).' },
        { kind: 'mcq', page: 70, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['born', 'box', 'rob', 'dock'], answer: 0, why: 'كتاب الطالب ص 70 (الوحدة 11): born = /ɔ:/ طويل؛ box, rob, dock = /ɒ/ قصير.' },
      ],
    },

    // ───────────── D: Ask about the underlined words ─────────────
    {
      q: 4,
      title: 'Ask about the underlined word(s)',
      page: '79 – 80',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 62, mark: 10, q: "Rami: ……………\nAli: I was staying [at my sister's house].", points: [P("Where were you staying?", 'where were you staying', 'where was ali staying')], why: "كتاب الأنشطة ص 62: «…while I was staying at my sister's house.» — مكان ← Where + was/were + V-ing", tr: "كنت أقيم في منزل أختي. ← أين كنت تقيم؟" },
        { kind: 'recall', ask: 'answer', page: 62, mark: 10, q: 'Rami: ……………\nAli: [The fire brigade] had pulled me out of the house.', points: [P('Who had pulled you out of the house?', 'who had pulled you out of the house', 'who had pulled ali out of the house', 'who had pulled you out')], why: 'كتاب الأنشطة ص 62: «The fire brigade had pulled me out of the house.» — السؤال عن الفاعل ← Who بلا مساعد إضافي', tr: "رجال الإطفاء كانوا قد سحبوني من المنزل. ← من الذي كان قد سحبك من المنزل؟" },
        { kind: 'recall', ask: 'answer', page: 80, mark: 10, q: 'Sara: ……………\nHuda: The chef baked a chocolate cake [yesterday].', points: [P('When did the chef bake a chocolate cake?', 'when did the chef bake a chocolate cake', 'when did the chef bake the cake', 'when did he bake a chocolate cake')], why: 'كتاب الطالب ص 80 (E1): «The chef baked a chocolate cake yesterday.» — When + did + المصدر', tr: "خبز الطاهي كعكة شوكولا البارحة. ← متى خبز الطاهي كعكة الشوكولا؟" },
        { kind: 'recall', ask: 'answer', page: 80, mark: 10, q: 'Sara: ……………\nHuda: The workers built [a new house].', points: [P('What did the workers build?', 'what did the workers build', 'what did they build')], why: 'كتاب الطالب ص 80 (E2): «The workers built a new house.»', tr: "بنى العمال منزلاً جديداً. ← ماذا بنى العمال؟" },
        { kind: 'recall', ask: 'answer', page: 63, mark: 10, q: 'Sami: ……………\nMaya: My brother lives [in Australia].', points: [P('Where does your brother live?', 'where does your brother live', 'where does mayas brother live', 'where does her brother live')], why: 'كتاب الأنشطة ص 63 (E5): «My brother lives in Australia.» — المضارع البسيط ← does + المصدر', tr: "يعيش أخي في أستراليا. ← أين يعيش أخوك؟" },
        { kind: 'recall', ask: 'answer', page: 63, mark: 10, q: 'Sami: ……………\nMaya: The television was bought [20 years ago].', points: [P('When was the television bought?', 'when was the television bought', 'when was it bought')], why: 'كتاب الأنشطة ص 63 (E7): «The television was bought 20 years ago.» — سؤال بالمبني للمجهول ← When + was + الفاعل + التصريف التالت', tr: "اشتُري التلفاز قبل 20 عاماً. ← متى اشتُري التلفاز؟" },
        { kind: 'recall', ask: 'answer', page: 80, mark: 10, q: "Rami: ……………\nAli: [The woman's] bag was stolen.", points: [P('Whose bag was stolen?', 'whose bag was stolen')], why: 'كتاب الطالب ص 80 (G5): «The woman whose bag was stolen went to the police station.» — الملكية ← Whose + الاسم', tr: "سُرقت حقيبة المرأة. ← حقيبة مَن التي سُرقت؟" },
        { kind: 'recall', ask: 'answer', page: 64, mark: 10, q: "Mark: ……………\nJudy: I play [the guitar].", points: [P('What do you play?', 'what do you play', 'what does judy play', 'which instrument do you play', 'what instrument do you play')], why: 'كتاب الأنشطة ص 64 (Listening B1): «Judy plays the … b. guitar» (الدليل ص 63).', tr: "أعزف على الجيتار. ← على ماذا تعزفين؟" },
        { kind: 'recall', ask: 'answer', page: 64, mark: 10, q: "Judy: ……………\nMark: I've been practising [all the week].", points: [P('How long have you been practising?', 'how long have you been practising', 'how long have you been practicing', 'how long has mark been practising', 'how long has mark been practicing')], why: "كتاب الأنشطة ص 64 (Listening، الدليل ص 81): «I've been practicing all the week» — مدة ← How long", tr: "أتدرب طوال الأسبوع. ← منذ متى وأنت تتدرب؟" },
        { kind: 'recall', ask: 'answer', page: 80, mark: 10, q: "Salma: ……………\nJohn: [Yes], Mr. O'Connor is from Ireland.", points: [P("Is Mr. O'Connor from Ireland?", 'is mr oconnor from ireland', 'is he from ireland', 'is mr o connor from ireland')], why: "كتاب الطالب ص 80 (F1): «Mr. O'Connor is from Ireland, isn't he?» — Yes ← سؤال yes/no بقلب is قبل الفاعل", tr: "نعم، السيد أوكونور من إيرلندا. ← هل السيد أوكونور من إيرلندا؟" },
      ],
    },

    // ───────────── E: Choose the wrong part ─────────────
    {
      q: 5,
      title: 'Choose the wrong part',
      page: '79 – 80',
      hint: '',
      items: [
        { kind: 'mcq', page: 42, mark: 5, exam: { year: 2022 }, q: '(a) I always (b) do sports (c) at the (d) morning.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 42: «what is black tonight will be white in the morning.» — at ← in: منقول in the morning (أجزاء اليوم مع in، و at مع الساعة و noon/night).', tr: "أمارس الرياضة دائماً في الصباح." },
        { kind: 'mcq', page: 23, mark: 5, exam: { year: 2023 }, q: 'Sami (a) is good (b) by Maths (c) and English(d) .', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 23: «they have been really good at making decisions» — by ← at: منقول good at.', tr: "سامي جيد في الرياضيات والإنجليزية." },
        { kind: 'mcq', page: 60, mark: 5, exam: { year: 2023 }, q: '(a) people (b) spend a lot of time (c) doing (d) many things.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 60: «People can spend a lot of time doing various things» — people ← People: أول كلمة بالجملة بتبلش بحرف كبير.', tr: "يقضي الناس الكثير من الوقت في فعل أشياء كثيرة." },
        { kind: 'mcq', page: 20, mark: 5, exam: { year: 2024 }, q: '(a) My sister (b) plays (c) the piano very (d) will.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الطالب ص 20: «I will play traditional folksongs very well» — will ← well: بعد الفعل منحتاج ظرف (well)، و will فعل مساعد.', tr: "تعزف أختي على البيانو جيداً جداً." },
        { kind: 'mcq', page: 20, mark: 5, exam: { year: 2024 }, q: "I (a) couldn't go (b) to work (c) but I (d) was sick.", options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الطالب ص 20: «I will be an English teacher because it\'s my favourite subject.» — but ← because: المرض هو سبب إنو ما راح عالشغل، والسبب منربطه بـ because.', tr: "لم أستطع الذهاب إلى العمل لأنني كنت مريضاً." },
        { kind: 'mcq', page: 80, mark: 5, q: 'I (a) wish (b) I (c) can play (d) the piano.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الطالب ص 80 (C2): «I wish I could play the piano.» — can play ← could play', tr: "أتمنى لو أستطيع العزف على البيانو." },
        { kind: 'mcq', page: 80, mark: 5, q: 'A new house (a) was (b) build (c) by (d) the workers.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 80 (E2): «A new house was built by workers.» — build ← built (التصريف التالت)', tr: "بُني منزل جديد من قبل العمال." },
        { kind: 'mcq', page: 80, mark: 5, q: 'The woman (a) who (b) bag was stolen (c) went (d) to the police station.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 80 (G5): «The woman whose bag was stolen…» — who ← whose', tr: "ذهبت المرأة التي سُرقت حقيبتها إلى مركز الشرطة." },
        { kind: 'mcq', page: 80, mark: 5, q: 'Robert (a) asked me (b) if (c) Tim is leaving (d) on Friday.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الطالب ص 80 (D2): «Robert asked me if/whether Tim was leaving on Friday.» — is ← was', tr: "سألني روبرت إن كان تيم سيغادر يوم الجمعة." },
        { kind: 'mcq', page: 80, mark: 5, q: "He (a) won't (b) tell (c) her, (d) won't he?", options: ['a', 'b', 'c', 'd'], answer: 3, why: "كتاب الطالب ص 80 (F9): «He won't tell her, will he?» — won't he ← will he", tr: "لن يخبرها، أليس كذلك؟" },
        { kind: 'mcq', page: 62, mark: 5, q: 'Smoke and flames (a) were (b) come (c) out of (d) the upstairs windows.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 62 (B4): «Smoke and flames were coming out of the upstairs windows.» — come ← coming', tr: "كان الدخان واللهب يخرجان من نوافذ الطابق العلوي." },
        { kind: 'mcq', page: 62, mark: 5, q: 'You have (a) to fill (b) in (c) you (d) personal details.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 62 (A1): «You have to fill in your personal details.» — you ← your', tr: "عليك أن تملأ تفاصيلك الشخصية." },
        { kind: 'mcq', page: 63, mark: 5, q: 'The bell (a) was (b) rang (c) a few minutes ago (d) by the children.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 63 (D3): «The bell was rung a few minutes ago by the children.» — rang ← rung', tr: "قُرع الجرس قبل بضع دقائق من قبل الأطفال." },
      ],
    },

    // ───────────── F: Writing ─────────────
    {
      q: 6,
      title: 'Write a 50-word paragraph',
      page: '80',
      hint: '',
      items: [
        {
          kind: 'recall',
          tr: "شخص تعرفه جيداً: - الاسم/العمر/العمل/الهوايات/الشخصية - لماذا تحبه/تحبها",
          ask: 'answer',
          page: 80,
          mark: 40,
          need: 3,
          exam: { year: 2024 },
          q: 'Write a 50-word paragraph about "A person you know well":\n- Name/age/job/hobbies/personality\n- Why you like him/her',
          points: [
            P('The person I know very well is my uncle Sami.', 'my uncle', 'know very well'),
            P('He is forty years old and he is a teacher.', 'years old', 'teacher'),
            P('His hobbies are reading and playing football.', 'hobbies', 'reading', 'football'),
            P('He is kind, patient and honest.', 'kind', 'patient', 'honest'),
            P('He always helps me in my study and gives me good advice.', 'helps me', 'advice'),
            P('I like him because he inspired me to be a good person.', 'like him', 'inspired me', 'good person'),
          ],
          why: 'كتاب الطالب ص 80 (Writing): «Write about a person who positively affected your personality and your life. Name this person. What did this person do?» — أقرب موضوع بالكتاب لموضوع الدورة.',
        },
        {
          kind: 'recall',
          tr: "حيوانك المفضل: - ما هو؟ - صِفه. - لماذا تحبه؟",
          ask: 'answer',
          page: 79,
          mark: 40,
          need: 3,
          exam: { year: 2022 },
          q: 'Write a 50-word paragraph about "your favourite animal":\n- What is it?\n- Describe it.\n- Why do you like it?',
          points: [
            P('My favourite animal is the dog.', 'favourite animal', 'dog'),
            P('It is a clever and friendly animal.', 'clever', 'friendly'),
            P('It has four legs, a long tail and soft hair.', 'four legs', 'tail', 'hair'),
            P('It wags its tail when it is happy.', 'wags', 'tail', 'happy'),
            P('I like it because it is loyal and protects the house.', 'loyal', 'protects'),
            P('It can be trained to follow commands.', 'trained', 'commands'),
          ],
          why: 'كتاب الطالب ص 79: موضوع من الدورة ما إلو وحدة مطابقة بالكتاب — فقرة نموذجية؛ كلمات منها من كتاب الأنشطة ص 56 – 57: «a dog wagging its tail when excited»، «Dogs can be trained to follow certain commands».',
        },
        {
          kind: 'recall',
          tr: "كيف تعيش حياة صحية: - أنواع الطعام - ممارسة الرياضة - جودة النوم - الأشياء غير الصحية التي يجب ألا تفعلها",
          ask: 'answer',
          page: 79,
          mark: 40,
          need: 3,
          exam: { year: 2023 },
          q: 'Write a 50-word paragraph about "How to live a healthy life":\n- Kinds of food\n- Doing sport\n- Quality of sleep\n- Unhealthy things you shouldn\'t do',
          points: [
            P('To live a healthy life, we should eat healthy food like fruit, vegetables and fish.', 'healthy food', 'fruit', 'vegetables'),
            P('We should drink a lot of water.', 'drink', 'water'),
            P('We should do sport every day, like walking or swimming.', 'sport', 'every day', 'walking'),
            P('We should sleep early and get eight hours of sleep.', 'sleep early', 'eight hours'),
            P("We shouldn't eat too much fast food or sweets.", 'fast food', 'sweets'),
            P("We shouldn't sit for a long time in front of screens.", 'long time', 'screens'),
          ],
          why: 'كتاب الطالب ص 79: موضوع من الدورة ما إلو وحدة مطابقة بالكتاب — فقرة نموذجية (should / shouldn\'t للنصيحة).',
        },
        {
          kind: 'recall',
          tr: "شخص أثّر بشكل إيجابي في شخصيتك وحياتك: - سمِّ هذا الشخص. - ماذا فعل هذا الشخص؟ - كيف ألهمك لتفعل شيئاً جيداً؟",
          ask: 'answer',
          page: 80,
          mark: 40,
          need: 3,
          q: 'Write about a person who positively affected your personality and your life.\n- Name this person.\n- What did this person do?\n- How did s/he inspire you to do something good?',
          points: [
            P('I want to write about a person who positively affected my life and personality.', 'positively affected', 'my life', 'personality'),
            P('Salah Hamed is my father.', 'my father', 'is my'),
            P('He is a great doctor, who helps people for free.', 'doctor', 'helps people', 'for free'),
            P('He helps me in my study.', 'helps me', 'study'),
            P('He inspired me to be a good person.', 'inspired me', 'good person'),
            P('He says "to be happy, help all people."', 'to be happy', 'help all people'),
          ],
          why: 'كتاب الطالب ص 80 (Writing): الدليل ص 61 «Answers vary»؛ الفقرة نموذج من ملف مواضيع التاسع (Review).',
        },
        {
          kind: 'recall',
          tr: "رسالة إلى صديق مراسلة يعيش في الخارج: - أخبره بأخبارك. - تحدث عن هواياتك ونشاطاتك. - اسأله عن حياته.",
          ask: 'answer',
          page: 64,
          mark: 40,
          need: 3,
          q: 'Write a letter to a pen pal who is living abroad.\n- Give your news.\n- Talk about your hobbies and activities.\n- Ask about his/her life.',
          points: [
            P('Dear Ahmed, How are you? I have good news.', 'dear', 'how are you', 'good news'),
            P('We started learning online. It was interesting.', 'learning online', 'interesting'),
            P('I also joined the swimming club. Next summer, I have a competition.', 'swimming club', 'competition', 'joined'),
            P('In addition, I volunteered to help students improve the English language.', 'volunteered', 'help students', 'english'),
            P('Tell me about your school. What do you do in your free time?', 'tell me about', 'your school', 'free time'),
            P('Best wishes, Maya', 'best wishes', 'yours'),
          ],
          why: 'كتاب الأنشطة ص 64 (Writing): الدليل ص 63 «Students\' own answers»؛ الرسالة نموذج من ملف مواضيع التاسع (Progress test).',
        },
        {
          kind: 'recall',
          tr: "فقرة عن تكوين صداقات من بلدان أخرى: - كيف نكوّن صداقات من جميع أنحاء العالم؟ - كيف يجب أن نعاملهم؟ - ماذا يمكن أن نتعلم منهم؟",
          ask: 'answer',
          page: 61,
          mark: 40,
          need: 3,
          q: 'Write a paragraph about making friends from other countries.\n- How can we make friends from all over the world?\n- How should we treat them?\n- What can we learn from them?',
          points: [
            P('Making friends from all over the world is easy nowadays.', 'easy nowadays', 'all over the world', 'making friends'),
            P('We can sign up to a pen pal website under the supervision of our parents.', 'pen pal website', 'sign up', 'supervision'),
            P('Learning another language helps us build bonds with people from other countries.', 'another language', 'build bonds', 'foreign language'),
            P('We must be polite and respect their privacy.', 'polite', 'privacy', 'respect'),
            P('Different cultures and life styles enrich our knowledge about various topics.', 'cultures', 'enrich our knowledge', 'life styles'),
          ],
          why: 'كتاب الأنشطة ص 61 (Speaking + Reading «Overseas Pen Friends»): الفقرة مبنية على جمل النص.',
        },
      ],
    },
  ],
}
