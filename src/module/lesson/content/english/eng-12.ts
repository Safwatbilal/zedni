import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 12 «Silent, yet Talking!» من الموديول 6 «Keep in Touch».
// كتاب الطالب ص 72 – 78 (مع قصة «Three Wishes» ص 78)، كتاب الأنشطة ص 56 – 60. المرجع: research/english-grade9/notes/u-12.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، ضمائر الملكية والانعكاسية، question tags، حروف جر، أفعال شاذة)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// ما في Pronunciation بالوحدة 12، فما في أسئلة أصوات. ما بنينا شي على أغلاط الدليل («response» بدل respond، «Mary is here, isn't it?»، جواب Crossed legs): مشينا عالكتاب.
export const eng_12: LessonContent = {
  id: 'eng-12',
  title: 'Silent, yet Talking!',
  pages: '72 – 78',
  unitKey: 'eng-6',
  rules: { page: '74', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: '',
      page: '72 – 78',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "تشير لغة الجسد إلى الإشارات غير الشفوية التي نستخدمها للتواصل. وفقا للخبراء، تشكل هذه الإشارات غير الشفوية جزءا كبيرا من تواصلنا اليومي. من تعابير وجهنا إلى حركات أجسادنا، الأشياء التي لا نقولها لا تزال قادرة على نقل كميات من المعلومات.\nتم اقتراح أن لغة الجسد نفسها قد تشكل ما بين 60 إلى 65% من جميع الاتصالات. قد تدل الابتسامة على الموافقة أو السعادة. قد يشير العبوس إلى الرفض أو التعاسة.\nتعابير الوجه هي أيضا من بين الأشكال العالمية للغة الجسد. يمكن أن يشير تشابك الذراعين إلى الدفاع والحماية الذاتية. قد يشير تشابك اليدين خلف الظهر إلى شعور الشخص بالملل أو القلق أو حتى الغضب.\nتشير بعض الأبحاث إلى أن الأشخاص الصم قد يكونون ماهرين بشكل خاص في التقاط السمات البصرية في تصرفات الآخرين من خلال لغة جسدهم لأنهم مدربون على استخدام لغة الإشارة والجسد.",
          page: 73,
          why: "كتاب الطالب ص 72 – 73: نص «Let's Communicate in a Different Way!».",
          q: "Body language refers to the nonverbal signals that we use to communicate. According to experts, these nonverbal signals make up a huge part of our daily communication. From our facial expressions to our body movements, the things we don't say can still convey volumes of information.\nIt was suggested that body language itself may account for between 60 to 65% of all communication. A smile may indicate approval or happiness. A frown can signal disapproval or unhappiness.\nFacial expressions are also among the universal forms of body language. Crossing the arms can indicate defence, being self-protective. Clasping the hands behind the back might indicate that a person is feeling bored, anxious, or even angry.\nSome research suggest that deaf people may be especially skilful at picking up visual traits in the actions of others through their body language because they are trained on using sign and body language.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Body language may account for between …… of all communication.', choices: ['20 to 25%', '60 to 65%', '40 to 45%', '80 to 85%'], answer: 1, mark: 10, tr: "قد تشكل لغة الجسد ما بين …… من جميع الاتصالات.", why: 'كتاب الطالب ص 73: «It was suggested that body language itself may account for between 60 to 65% of all communication.»' },
                { q: 'A smile may indicate …… .', choices: ['approval or happiness', 'disapproval or unhappiness', 'anger', 'fear'], answer: 0, mark: 10, tr: "قد تدل الابتسامة على …… .", why: 'كتاب الطالب ص 73: «A smile may indicate approval or happiness. A frown can signal disapproval or unhappiness.»' },
                { q: 'Crossing the arms can indicate …… .', choices: ['happiness', 'boredom', 'defence', 'approval'], answer: 2, mark: 10, tr: "يمكن أن يشير تشابك الذراعين إلى …… .", why: 'كتاب الطالب ص 73: «Crossing the arms can indicate defence, being self-protective.»' },
                { q: 'Clasping the hands behind the back might indicate that a person is feeling …… .', choices: ['happy and pleased', 'in need of privacy', 'surprised', 'bored, anxious, or even angry'], answer: 3, mark: 10, tr: "قد يشير تشابك اليدين خلف الظهر إلى أن الشخص يشعر …… .", why: 'كتاب الطالب ص 73: «Clasping the hands behind the back might indicate that a person is feeling bored, anxious, or even angry.»' },
                { q: 'Deaf people may be especially skilful at picking up visual traits because they …… .', choices: ['are trained on using sign and body language', 'can hear very well', 'talk a lot', 'read many books'], answer: 0, mark: 10, tr: "قد يكون الصم ماهرين بشكل خاص في التقاط السمات البصرية لأنهم …… .", why: 'كتاب الطالب ص 73: «…because they are trained on using sign and body language.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "تعتبر اللغة شكلا معقدا جدا من أشكال التواصل يحدث بين البشر الذين يستخدمون الكلمات أثناء التحدث للتعبير عن احتياجاتهم ويبكون ويقومون بتعابير بوجوههم عندما يريدون التعبير عن المشاعر. تظهر الحيوانات أيضا إشارات على التواصل مثل طائر يغني أغنية أو كلب يهز ذيله عندما يكون متحمسا. ومع ذلك، هل للحيوانات لغتها؟ لا يزال العلماء غير متأكدين من هذا السؤال.\nيقول الباحثون إن الحيوانات ليس لديها لغة حقيقية مثل البشر. ومع ذلك، فهي تتواصل مع بعضها البعض بالأصوات والإيماءات.\nيمكن تدريب الكلاب على اتباع أوامر معينة مثل \"اجلس\" و\"تعال\" و\"تدحرج\"، لكن هل هذا يعني أنها تفهم اللغة وتستخدمها أيضا؟ من المعروف أن الكلاب خبيرة في قراءة نوايا أصحابها وأنها لا تستجيب للكلمات الفعلية ولكن للنغمة التي تقال بها.",
          page: 56,
          why: 'كتاب الأنشطة ص 56 – 57: نص «Do Animals Have a Language?».',
          q: "Language is considered a very complex form of communication that occurs among humans who use words while talking to express their needs and they cry and make faces when they want to express feelings. Animals also show signs of communication such as a bird singing a song or a dog wagging its tail when excited. However, do animals have their language? Scientists are still unsure about this question.\nResearchers say that animals do not have a true language like humans. However, they do communicate with each other with sounds and gestures.\nDogs can be trained to follow certain commands such as \"sit\", \"come\" and \"roll over\", but does this mean they understand language and use it as well? Dogs are known to be experts at reading their owner's intentions and that they do not respond to actual words but the tone in which it is said.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Language is a very complex form of communication that occurs among …… .', choices: ['animals', 'birds', 'humans', 'dogs'], answer: 2, mark: 10, tr: "اللغة شكل معقد جدا من أشكال التواصل يحدث بين …… .", why: 'كتاب الأنشطة ص 56: «Language is considered a very complex form of communication that occurs among humans…»' },
                { q: 'A dog wags its tail when it is …… .', choices: ['excited', 'hungry', 'afraid', 'sleepy'], answer: 0, mark: 10, tr: "يهز الكلب ذيله عندما يكون …… .", why: 'كتاب الأنشطة ص 56: «…a dog wagging its tail when excited.»' },
                { q: 'Animals communicate with each other with …… .', choices: ['words', 'sounds and gestures', 'letters', 'commands only'], answer: 1, mark: 10, tr: "تتواصل الحيوانات مع بعضها البعض بـ …… .", why: 'كتاب الأنشطة ص 56: «However, they do communicate with each other with sounds and gestures.»' },
                { q: 'Dogs can be …… to follow certain commands.', choices: ['born', 'fed', 'sold', 'trained'], answer: 3, mark: 10, tr: "يمكن …… الكلاب على اتباع أوامر معينة.", why: 'كتاب الأنشطة ص 56: «Dogs can be trained to follow certain commands such as "sit", "come" and "roll over"…»' },
                { q: 'Dogs respond to …… .', choices: ['actual words', 'the tone in which words are said', 'written commands', 'other dogs only'], answer: 1, mark: 10, tr: "تستجيب الكلاب لـ …… .", why: 'كتاب الأنشطة ص 56: «…they do not respond to actual words but the tone in which it is said.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "ذات مرة عاش حطاب مع زوجته. اعتاد قطع الأخشاب في الغابة وبيعها في السوق. كانت هذه هي الوسيلة الوحيدة لكسب رزقه.\nفي أحد الأيام، ذهب ليقطع الخشب في الغابة. هناك رأى شجرة كبيرة جدا أمامه. ثم تحدثت جنية من الشجرة: \"أنا جنية وأعيش في هذه الشجرة. إذا قطعتها سأكون بلا مأوى، والشتاء يقترب بسرعة وسأموت من البرد. لا تدمر منزلي. سأحقق رغباتك الثلاث بدلا من ذلك.\"\nقال الحطاب: \"أنا جائع. أعطني شيئا لآكله.\" قالت زوجته: \"لم أحضر شيئا حتى الآن. انتظر، سأحضر لك شيئا.\" قال الحطاب: \"لا، لا تطبخي أي شيء. يمكنني تحقيق أي ثلاث رغبات. الآن كأول واحدة، أريد حلويات وبودينغ ساخنا.\" بمجرد أن نطق بهذه الكلمات، ظهر أمامه طبق من البودينغ الساخن. ثم طلب من زوجته أيضا أن تأكل البودينغ اللذيذ. لكنها كانت غاضبة جدا وقالت: \"لقد ضيعت فرصة واحدة، والآن أتمنى أن يلتصق البودينغ على أنفك!\" على الفور التصق البودينغ بأنفه. وبهذه الطريقة، فشل الحطاب وزوجته في اغتنام الفرصة الذهبية وبقيا فقيرين كما كانا من قبل.",
          page: 78,
          why: 'كتاب الطالب ص 78: قصة «Three Wishes».',
          q: "Once there lived a woodcutter with his wife. He used to cut wood in the forest and sell them in the market. This was the only means of his livelihood.\nOne day, he went to cut wood in the forest. There he saw a very big tree in front of him. Then a fairy spoke from the tree, \"I am a fairy and I live in this tree. If you cut it, I will be homeless, the winter is approaching fast and I will die of cold. Do not destroy my home. I will fulfil your three desires instead.\"\nThe woodcutter said, \"I am hungry. Give me something to eat.\" His wife said, \"I have not prepared anything till now. Wait, I will just prepare something for you.\" The woodcutter said, \"No, do not cook anything. I can fulfil any three desires. Now as the first one, I want sweets and hot pudding.\" As soon as he uttered these words, a plate of hot pudding came before him. Then he asked his wife also to eat the tasty pudding. But she was very angry and said, \"You have wasted one chance, and now I wish that the pudding should be pasted on your nose!\" The pudding immediately stuck to his nose. This way, the woodcutter and his wife failed to avail the golden opportunity and remained poor as before.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The woodcutter used to sell wood in …… .', choices: ['the forest', 'his house', 'the market', 'the village'], answer: 2, mark: 10, tr: "اعتاد الحطاب بيع الخشب في …… .", why: 'كتاب الطالب ص 78: «He used to cut wood in the forest and sell them in the market.»' },
                { q: 'The fairy lived in …… .', choices: ['the tree', 'the forest house', 'the market', 'the woodcutter\'s house'], answer: 0, mark: 10, tr: "كانت الجنية تعيش في …… .", why: 'كتاب الطالب ص 78: «I am a fairy and I live in this tree.»' },
                { q: 'The fairy promised to fulfil …… desires.', choices: ['two', 'four', 'many', 'three'], answer: 3, mark: 10, tr: "وعدت الجنية بتحقيق …… رغبات.", why: 'كتاب الطالب ص 78: «I will fulfil your three desires instead.»' },
                { q: "The woodcutter's first wish was …… .", choices: ['lots of money', 'sweets and hot pudding', 'a big house', 'a new axe'], answer: 1, mark: 10, tr: "كانت أمنية الحطاب الأولى …… .", why: 'كتاب الطالب ص 78: «Now as the first one, I want sweets and hot pudding.»' },
                { q: 'At the end, the woodcutter and his wife …… .', choices: ['remained poor as before', 'became very rich', 'bought a big house', 'cut the big tree'], answer: 0, mark: 10, tr: "في النهاية، الحطاب وزوجته …… .", why: 'كتاب الطالب ص 78: «…the woodcutter and his wife failed to avail the golden opportunity and remained poor as before.»' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: نص + صح/غلط ─────────────
    {
      q: 2,
      title: '',
      page: '74 – 76',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "من المهم أن تعرف عن لغة الجسد لتنقل رسائلك بسهولة أكبر. لغة الجسد ضرورية أيضا للصم. من الجيد أن تبدأ حديثك بابتسامة لأن الابتسامة تفتح الأبواب المغلقة. عندما تبتسم للناس الذين يتحدثون إليك، فهذا يدل على الموافقة. بينما قد يشير العبوس إلى الرفض. يستطيع بعض الناس استخدام تعابير الوجه بذكاء حسب الموقف الذي يريدون إظهاره. يمكنك أن تظهر مشاعرك مثل السعادة والحزن والجوع والمفاجأة والخوف دون أن تقول أي كلمة. يمكننا أن نحدد إذا كان شخص ما يقول الحقيقة من تعابير وجهه. يمكننا أيضا أن نستخدم أجسادنا للتعبير عن المشاعر. على سبيل المثال، يمكن أن يظهر تشابك يديك خلف ظهرك أنك تشعر بالملل. كما يمكن أن يشير تشابك الذراعين إلى الدفاع.",
          trOwn: true,
          page: 73,
          exam: { year: 2022, q: 'استثنائية' },
          why: "كتاب الطالب ص 72 – 73: نص الدورة مأخوذ (معدّل) من «Let's Communicate in a Different Way!».",
          q: "It is important to know about body language to convey your messages more easily. Body language is also essential for deaf people. It is a good idea to start your speech with a smile since smiling opens closed doors. When you smile at people who are talking to you, it indicates approval. While a frown can signal disapproval. Some people can use facial expressions smartly according to the situation they want to reveal. You can show your feelings such as happiness, sadness, hunger, surprise and fear without saying any word. We can determine if someone is telling the truth from his facial expressions. We can also use our body to express feelings. For example, clasping your hands behind the back can show that you are bored. Also, crossing the arms can indicate defense.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Using facial expressions makes it difficult to communicate.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "استخدام تعابير الوجه يجعل التواصل صعبا.", why: 'نص الدورة: «It is important to know about body language to convey your messages more easily.» — بتسهّل التواصل مش بتصعّبه (كتاب الطالب ص 73: «the things we don\'t say can still convey volumes of information»).' },
                { q: 'Smiling at others means that you agree with them.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "الابتسام للآخرين يعني أنك توافقهم.", why: 'نص الدورة: «When you smile at people who are talking to you, it indicates approval.» (كتاب الطالب ص 73: «A smile may indicate approval or happiness.»)' },
                { q: 'People put their hands behind their back to show surprise.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "يضع الناس أيديهم خلف ظهورهم لإظهار المفاجأة.", why: 'نص الدورة: «clasping your hands behind the back can show that you are bored.» (كتاب الطالب ص 73: «…feeling bored, anxious, or even angry.»)' },
                { q: "Your frown shows that you don't like what someone says.", choices: ['True', 'False'], answer: 0, mark: 10, tr: "عبوسك يظهر أنك لا تحب ما يقوله شخص ما.", why: 'نص الدورة: «While a frown can signal disapproval.» (كتاب الطالب ص 73: «A frown can signal disapproval or unhappiness.»)' },
                { q: "Body language is necessary for people who can't hear.", choices: ['True', 'False'], answer: 0, mark: 10, tr: "لغة الجسد ضرورية للأشخاص الذين لا يستطيعون السمع.", why: 'نص الدورة: «Body language is also essential for deaf people.» (كتاب الطالب ص 73: «deaf: physically unable to hear»)' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "مرحبا، أنا آدم. كيف حالك يا بيتر؟ أظن أنك في العمل وهاتفك مغلق، صحيح؟ أولا، شكرا لك على بطاقة عيد الميلاد والرسالة. استلمتها هذا الصباح. هذا لطف كبير منك. أنا أنظم حفلة صغيرة بمناسبة عيد ميلادي. ليست كبيرة جدا – فقط عدد قليل من أفضل وأقرب أصدقائي. وهذا يعني أنت أيضا! سنقيمها في منزل ابن عمي. إنه يعيش في الريف في منزل كبير وجميل فيه مسبح. أحب أن أراك هناك. ستكون يوم الجمعة هذا. سأرسل لك لاحقا تعليمات كيفية الوصول إلى هناك، حسنا؟",
          trOwn: true,
          page: 74,
          why: 'كتاب الطالب ص 74 – 75 (الاستماع): رسالة Adam لـ Peter، نص التسجيل بدليل المعلم ص 71.',
          q: "Hi, it's Adam. How are you Peter? I guess you're at work and you don't have your phone on, right? First, thank you, for the birthday card and message. I received it this morning. That's so nice of you. I'm organizing a little party for my birthday. It's nothing very big – only a few of my best and closest friends. That means you too! We're going to have it at my cousin's house. He lives in the countryside in a nice big house with a swimming pool. I'd love to see you there. It's going to be this Friday. I'll send you the instructions on how to get there later, OK?",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Adam is thanking Peter for his birthday card.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "يشكر آدم بيتر على بطاقة عيد الميلاد.", why: 'كتاب الطالب ص 75: «First, thank you, for the birthday card and message.»' },
                { q: 'Peter could be at school now.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "ربما يكون بيتر في المدرسة الآن.", why: "كتاب الطالب ص 75: «I guess you're at work…» — Peter could be at work." },
                { q: 'Adam is having a big birthday party.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "سيقيم آدم حفلة عيد ميلاد كبيرة.", why: "كتاب الطالب ص 75: «I'm organizing a little party for my birthday. It's nothing very big…»" },
                { q: 'The party will be at Adam\'s house.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "ستكون الحفلة في منزل آدم.", why: "كتاب الطالب ص 75: «We're going to have it at my cousin's house.»" },
                { q: 'The party is going to be this Friday.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "ستكون الحفلة يوم الجمعة هذا.", why: "كتاب الطالب ص 75: «It's going to be this Friday.»" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "جين: مرحبا يا ساندي!\nساندي: أوه، أهلا جين.\nجين: غدا حفل زفاف أختي، هل تودين الحضور؟\nساندي: أوه، بالطبع، يسعدني ذلك. متى حفل الزفاف؟\nجين: إنه غدا في الساعة التاسعة مساء.\nساندي: هل سيكون احتفالا كبيرا إذن؟\nجين: لا، إنه مجرد حفلة صغيرة للعائلة والأصدقاء. سنقدم العشاء والكعك.\nساندي: بالتأكيد، سأحضر. وماذا عن المكان؟ أين سيكون؟\nجين: إنه في مطعم جميل في وسط المدينة. ستكون هناك حافلات تنتظر الضيوف في مركز المدينة لتقلهم.\nساندي: رائع! يجب أن أذهب وأختار فستانا جميلا إذن. لقد اخترت فستانك، أليس كذلك؟\nجين: بالطبع. إنه فستان وردي جميل جدا!",
          trOwn: true,
          page: 59,
          why: 'كتاب الأنشطة ص 59 (الاستماع): Jane بتعزم Sandy، نص التسجيل بدليل المعلم ص 80 – 81.',
          q: "Jane: Hello, Sandy!\nSandy: Oh, hi Jane.\nJane: It's my sister's wedding tomorrow, would you like to come?\nSandy: Oh, of course it's my pleasure. When is the wedding?\nJane: It's tomorrow at nine pm.\nSandy: Is it going to be a big celebration then?\nJane: No, it's just a small party for family and friends. We're serving dinner and cake.\nSandy: Sure, I'll do. What about the place? Where is it going to be?\nJane: It is at a nice restaurant downtown. There will be buses waiting for the guests at the city center to pick them up.\nSandy: Great! I should go and choose a nice dress then. You've chosen yours, haven't you?\nJane: of course. It's a very beautiful, pink dress!",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The party will be at a big hotel.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "ستكون الحفلة في فندق كبير.", why: 'كتاب الأنشطة ص 59: «It is at a nice restaurant downtown.»' },
                { q: 'Jane is going to wear a pink dress.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "سترتدي جين فستانا ورديا.", why: "كتاب الأنشطة ص 59: «It's a very beautiful, pink dress!»" },
                { q: 'Sandy has already prepared her dress.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "جهزت ساندي فستانها مسبقا.", why: 'كتاب الأنشطة ص 59: «I should go and choose a nice dress then.» — Sandy still has to choose one.' },
                { q: 'The wedding is tomorrow at nine pm.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "حفل الزفاف غدا في الساعة التاسعة مساء.", why: "كتاب الأنشطة ص 59: «It's tomorrow at nine pm.»" },
                { q: 'They are serving cakes only at the party.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "سيقدمون الكعك فقط في الحفلة.", why: "كتاب الأنشطة ص 59: «We're serving dinner and cake.»" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "المادة هي \"الأشياء\" التي يتكون منها الكون. كل ما يشغل حيزا وله كتلة هو مادة. تتكون المادة من ذرات، تتكون بدورها من البروتونات والنيوترونات والإلكترونات. هناك أربع حالات طبيعية للمادة: المواد الصلبة والسوائل والغازات والبلازما.\nالمواد الصلبة لها شكل محدد، وكذلك الكتلة والحجم، ولا تأخذ شكل الحاوية التي توضع فيها. في السائل، تكون الجسيمات أكثر ارتخاء وقادرة على التدفق حول بعضها البعض. لذلك، سيأخذ السائل شكل الحاوية الخاصة به. الغاز ليس له شكل أو حجم محدد.\nالبلازما ليست حالة شائعة للمادة هنا على الأرض، لكنها قد تكون الحالة الأكثر شيوعا للمادة في الكون. النجوم هي في الأساس كرات ساخنة جدا من البلازما.",
          page: 76,
          why: 'كتاب الطالب ص 76 (Focus on Chemistry): نص «What is Matter?».',
          q: 'Matter is the "stuff" that makes up the universe. Everything that takes up space and has mass is matter. Matter is made up of atoms, which are in turn made up of protons, neutrons and electrons. There are four natural states of matter: solids, liquids, gases and plasma.\nSolids have a definite shape, as well as mass and volume, and do not take the shape of the container in which they are placed. In a liquid, the particles are more loose and are able to flow around each other. Therefore, the liquid will take the shape of its container. A gas has no definite shape or volume.\nPlasma is not a common state of matter here on Earth, but it may be the most common state of matter in the universe. Stars are essentially superheated balls of plasma.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Matter is made up of atoms.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "تتكون المادة من ذرات.", why: 'كتاب الطالب ص 76: «Matter is made up of atoms, which are in turn made up of protons, neutrons and electrons.»' },
                { q: 'There are three natural states of matter.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "هناك ثلاث حالات طبيعية للمادة.", why: 'كتاب الطالب ص 76: «There are four natural states of matter: solids, liquids, gases and plasma.»' },
                { q: 'Solids take the shape of the container in which they are placed.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "تأخذ المواد الصلبة شكل الحاوية التي توضع فيها.", why: 'كتاب الطالب ص 76: «Solids … do not take the shape of the container in which they are placed.»' },
                { q: 'A gas has no definite shape or volume.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "الغاز ليس له شكل أو حجم محدد.", why: 'كتاب الطالب ص 76: «A gas has no definite shape or volume.»' },
                { q: 'Plasma is a common state of matter here on Earth.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "البلازما حالة شائعة للمادة هنا على الأرض.", why: 'كتاب الطالب ص 76: «Plasma is not a common state of matter here on Earth, but it may be the most common state of matter in the universe.»' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات، قواعد، حروف جر، أفعال شاذة) ─────────────
    {
      q: 3,
      title: '',
      page: '56 – 78',
      hint: '',
      items: [
        // أسئلة الدورات الرسمية (ضمائر الملكية والانعكاسية + question tags)
        { kind: 'mcq', page: 58, mark: 5, exam: { year: 2022 }, q: 'Maha and Sally collected the stickers…..', options: ['them', 'theirs', 'herself', 'themselves'], answer: 3, tr: "جمعت مها وسالي الملصقات بنفسيهما.", why: 'كتاب الأنشطة ص 58: «Alice and Doris collected the stickers themselves.» — They ← themselves (هنن بنفسهن).' },
        { kind: 'mcq', page: 58, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'Maha and Salma made the cake……', options: ['herself', 'themselves', 'ourselves', 'yourself'], answer: 1, tr: "صنعت مها وسلمى الكعكة بنفسيهما.", why: 'كتاب الأنشطة ص 58 (الجدول): «They … themselves»، ومتلها «Alice and Doris collected the stickers themselves.» — اسمين = They ← themselves.' },
        { kind: 'mcq', page: 58, mark: 5, exam: { year: 2024 }, q: "I didn't write the e-mail…… Ahmad wrote it.", options: ['mine', 'me', 'myself', 'himself'], answer: 2, tr: "لم أكتب الرسالة الإلكترونية بنفسي. أحمد كتبها.", why: "كتاب الأنشطة ص 58 (الجدول): «I saw myself in the mirror.»، و«Freddy, you'll have to do your homework yourself.» — I ← myself: أنا ما كتبتو بنفسي، أحمد كتبو." },
        { kind: 'mcq', page: 74, mark: 5, exam: { year: 2023 }, q: '………child was missing. She looked everywhere for him.', options: ['Her', 'Theirs', 'Ours', 'Him'], answer: 0, tr: "كان طفلها مفقودا. بحثت عنه في كل مكان.", why: 'كتاب الطالب ص 74 (Possessive Adjectives): «Signals make up a huge part of our daily communication.» — صفة الملكية بتجي قبل الاسم (Her child)؛ وكتاب الأنشطة ص 57: ضمائر الملكية (theirs, ours) «are not followed by a noun».' },
        { kind: 'mcq', page: 59, mark: 5, exam: { year: 2022 }, q: 'He plays computer games very well, … he?', options: ["didn't", "hasn't", "isn't", "doesn't"], answer: 3, tr: "إنه يلعب ألعاب الحاسوب جيدا جدا، أليس كذلك؟", why: "كتاب الأنشطة ص 59: «Affirmative sentence + Negative tag … You like tea, don't you?» — مضارع بسيط مثبت مع He ← doesn't he?" },
        { kind: 'mcq', page: 59, mark: 5, exam: { year: 2023 }, q: 'Nada lives in the countryside, ….. she?', options: ["wasn't", "hasn't", "isn't", "doesn't"], answer: 3, tr: "ندى تعيش في الريف، أليس كذلك؟", why: "كتاب الأنشطة ص 59: «You like tea, don't you?» — lives مضارع بسيط مثبت مع She ← doesn't she?" },
        { kind: 'mcq', page: 59, mark: 5, exam: { year: 2024 }, q: 'She went to the library yesterday, …… she?', options: ["couldn't", "hadn't", "didn't", "wasn't"], answer: 2, tr: "ذهبت إلى المكتبة أمس، أليس كذلك؟", why: "كتاب الأنشطة ص 59: «He didn't eat much lunch, did he?» — الماضي البسيط مساعده did؛ went مثبت ← didn't she?" },
        { kind: 'mcq', page: 59, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: "Let's go to the park, …… we?", options: ["didn't", "don't", 'shall', 'have'], answer: 2, tr: "لنذهب إلى الحديقة، ما رأيك؟", why: "كتاب الأنشطة ص 59: «Note: the question tag for let's → Shall we?» — «Let's go to the party, shall we?»" },
        // مفردات كتاب الطالب ص 73
        { kind: 'mcq', page: 73, mark: 5, q: 'An action that shows what someone feels is a …… .', options: ['signal', 'privacy', 'defence', 'trait'], answer: 0, tr: "معنى الكلمة signal: إشارة، أي فعل يظهر ما يشعر به شخص ما.", why: 'كتاب الطالب ص 73 (Key Words): «signal: an action that shows what someone feels».' },
        { kind: 'mcq', page: 73, mark: 5, q: 'The things we don\'t say can still …… volumes of information. (to make ideas, feelings known to somebody)', options: ['determine', 'convey', 'clasp', 'tap'], answer: 1, tr: "الأشياء التي لا نقولها لا تزال قادرة على نقل كميات من المعلومات.", why: 'كتاب الطالب ص 73 (Key Words): «convey: to make ideas, feelings known to somebody».' },
        { kind: 'mcq', page: 73, mark: 5, q: 'The word which means "to be a sign of something" is …… .', options: ['determine', 'convey', 'indicate', 'clasp'], answer: 2, tr: "معنى الكلمة indicate: يدل / يشير، أي أن يكون علامة على شيء ما.", why: 'كتاب الطالب ص 73 (Key Words): «indicate: to be a sign of something».' },
        { kind: 'mcq', page: 73, mark: 5, q: 'To find out the facts about something means to …… .', options: ['convey', 'signal', 'indicate', 'determine'], answer: 3, tr: "معنى الكلمة determine: يحدد، أي يكتشف الحقائق عن شيء ما.", why: 'كتاب الطالب ص 73 (Key Words): «determine: to find out the facts about something».' },
        { kind: 'mcq', page: 73, mark: 5, q: '…… the hands behind the back might indicate that a person is bored. (holding something tight in your hand)', options: ['Clasping', 'Tapping', 'Crossing', 'Waving'], answer: 0, tr: "قد يشير تشابك اليدين خلف الظهر إلى أن الشخص يشعر بالملل.", why: 'كتاب الطالب ص 73 (Key Words): «clasping: holding something tight in your hand».' },
        { kind: 'mcq', page: 73, mark: 5, q: 'The word which means "worried about something" is …… .', options: ['frustrated', 'anxious', 'deaf', 'pleased'], answer: 1, tr: "معنى الكلمة anxious: قلق، أي مهموم بشأن شيء ما.", why: 'كتاب الطالب ص 73 (Key Words): «anxious: worried about something».' },
        { kind: 'mcq', page: 73, mark: 5, q: 'Feeling annoyed, upset means …… .', options: ['anxious', 'skilful', 'frustrated', 'universal'], answer: 2, tr: "معنى الكلمة frustrated: محبط، أي منزعج ومستاء.", why: 'كتاب الطالب ص 73 (Key Words): «frustrated: feeling annoyed, upset».' },
        { kind: 'mcq', page: 73, mark: 5, q: 'A person who is physically unable to hear is …… .', options: ['blind', 'anxious', 'silent', 'deaf'], answer: 3, tr: "معنى الكلمة deaf: أصم، أي غير قادر جسديا على السمع.", why: 'كتاب الطالب ص 73 (Key Words): «deaf: physically unable to hear».' },
        // مفردات كتاب الأنشطة ص 57
        { kind: 'mcq', page: 57, mark: 5, q: 'The dog was …… its tail as a sign of happiness. (moving from side to side)', options: ['wagging', 'clasping', 'crossing', 'tapping'], answer: 0, tr: "كان الكلب يهز ذيله كعلامة على السعادة.", why: 'كتاب الأنشطة ص 57 (Key Words): «wag: to move a finger / head / tail from side to side».' },
        { kind: 'mcq', page: 57, mark: 5, q: 'A movement of part of your body especially a hand or a head to express an idea is a …… .', options: ['command', 'gesture', 'response', 'motivation'], answer: 1, tr: "معنى الكلمة gesture: إيماءة، أي حركة جزء من جسمك وخاصة اليد أو الرأس للتعبير عن فكرة.", why: 'كتاب الأنشطة ص 57 (Key Words): «gesture: a movement of part of your body especially a hand or a head to express an idea».' },
        { kind: 'mcq', page: 57, mark: 5, q: 'The animals at the circus do the movements following their trainers\' …… .', options: ['motivations', 'responses', 'commands', 'frowns'], answer: 2, tr: "تقوم الحيوانات في السيرك بالحركات متبعة أوامر مدربيها.", why: 'كتاب الأنشطة ص 57 (Vocabulary 4): «…following their trainers\' commands.» — command: order.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'The student was very ……; he gave a smart answer to a very difficult quiz.', options: ['frustrated', 'anxious', 'deaf', 'intellectual'], answer: 3, tr: "كان الطالب ذكيا جدا؛ قدم إجابة ذكية لاختبار قصير صعب جدا.", why: 'كتاب الأنشطة ص 57 (Vocabulary 1): «The student was very intellectual; he gave a smart answer…» — intellectual: relating to the ability to understand intelligently.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'A reaction to something is a …… .', options: ['response', 'command', 'gesture', 'sign'], answer: 0, tr: "معنى الكلمة response: استجابة، أي رد فعل على شيء ما.", why: 'كتاب الأنشطة ص 57 (Key Words): «a response: a reaction to something».' },
        // اشتقاق كتاب الطالب ص 74
        { kind: 'mcq', page: 74, mark: 5, q: 'Nonverbal signals make up a huge part of our daily …… .', options: ['communicate', 'communication', 'communicative', 'communicating'], answer: 1, tr: "تشكل الإشارات غير الشفوية جزءا كبيرا من تواصلنا اليومي.", why: 'كتاب الطالب ص 74 (Vocabulary): verb communicate → noun communication.' },
        { kind: 'mcq', page: 74, mark: 5, q: 'The noun of "defend" is …… .', options: ['defensive', 'defender', 'defence', 'defending'], answer: 2, tr: "الاسم من الفعل defend (يدافع) هو defence (دفاع).", why: 'كتاب الطالب ص 74 (Vocabulary): «defend – defence».' },
        { kind: 'mcq', page: 74, mark: 5, q: 'The verb of "movement" is …… .', options: ['moving', 'moved', 'mover', 'move'], answer: 3, tr: "الفعل من الاسم movement (حركة) هو move (يتحرك).", why: 'كتاب الطالب ص 74 (Vocabulary): «move – movement».' },
        // ضمائر الملكية والانعكاسية (كتاب الأنشطة ص 57 – 58، كتاب الطالب ص 74)
        { kind: 'mcq', page: 58, mark: 5, q: 'The ring is …… .', options: ['her', 'hers', 'herself', 'she'], answer: 1, tr: "الخاتم لها.", why: 'كتاب الأنشطة ص 58: «The ring is hers (she).» — ضمير الملكية بيجي لحاله بلا اسم بعده.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'The blue car is …… .', options: ['ours', 'our', 'ourselves', 'us'], answer: 0, tr: "السيارة الزرقاء لنا.", why: 'كتاب الأنشطة ص 58: «The blue car is ours (we).»' },
        { kind: 'mcq', page: 58, mark: 5, q: 'We met Paul and Jane last night. This house is …… .', options: ['their', 'them', 'theirs', 'themselves'], answer: 2, tr: "قابلنا بول وجين الليلة الماضية. هذا البيت لهما.", why: 'كتاب الأنشطة ص 58: «This house is theirs (they).»' },
        { kind: 'mcq', page: 58, mark: 5, q: 'Tim and Gerry, if you want more milk, help …… .', options: ['yourself', 'yours', 'themselves', 'yourselves'], answer: 3, tr: "يا تيم وجيري، إذا أردتما المزيد من الحليب، فاخدما نفسيكما.", why: 'كتاب الأنشطة ص 58: «Tim and Gerry, if you want more milk, help yourselves.» — جمع المخاطب ← yourselves.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'I introduced …… to my new neighbour.', options: ['myself', 'me', 'mine', 'my'], answer: 0, tr: "قدمت نفسي لجاري الجديد.", why: 'كتاب الأنشطة ص 58: «I introduced myself to my new neighbour.» — الفاعل والمفعول نفس الشخص ← reflexive.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'Alice and Doris collected the stickers …… .', options: ['herself', 'themselves', 'theirs', 'ourselves'], answer: 1, tr: "جمعت أليس ودوريس الملصقات بنفسيهما.", why: 'كتاب الأنشطة ص 58: «Alice and Doris collected the stickers themselves.»' },
        { kind: 'mcq', page: 74, mark: 5, q: 'Arms and legs …… can also be useful in conveying nonverbal information.', options: ['itself', 'theirs', 'themselves', 'ourselves'], answer: 2, tr: "الذراعان والساقان نفسها يمكن أن تكون مفيدة أيضا في نقل المعلومات غير الشفوية.", why: 'كتاب الطالب ص 74 (Grammar 5): «Arms and legs themselves can also be useful in conveying nonverbal information.» — ضمير توكيد.' },
        // question tags (كتاب الأنشطة ص 59)
        { kind: 'mcq', page: 59, mark: 5, q: 'John isn\'t very happy, …… ?', options: ['isn\'t he', 'is John', 'does he', 'is he'], answer: 3, tr: "جون ليس سعيدا جدا، أليس كذلك؟", why: 'كتاب الأنشطة ص 59: «John isn\'t very happy, is he?» — جملة منفية ← tag مثبت.' },
        { kind: 'mcq', page: 59, mark: 5, q: 'Your friends haven\'t left yet, …… ?', options: ['have they', 'haven\'t they', 'did they', 'do they'], answer: 0, tr: "أصدقاؤك لم يغادروا بعد، أليس كذلك؟", why: 'كتاب الأنشطة ص 59: «Your friends haven\'t left yet, have they?»' },
        { kind: 'mcq', page: 59, mark: 5, q: 'Let\'s go to the party, …… ?', options: ['will we', 'shall we', 'don\'t we', 'let we'], answer: 1, tr: "لنذهب إلى الحفلة، ما رأيك؟", why: 'كتاب الأنشطة ص 59: «Note: the question tag for let\'s → Shall we?» — «Let\'s go to the party, shall we?»' },
        // حروف جر
        { kind: 'mcq', page: 73, mark: 5, q: 'So when you are evaluating somebody, pay attention …… the body language.', options: ['at', 'on', 'to', 'for'], answer: 2, tr: "لذلك عندما تقوم بتقييم شخص ما، انتبه إلى لغة الجسد.", why: 'كتاب الطالب ص 73: «So when you are evaluating somebody, pay attention to the body language…»' },
        { kind: 'mcq', page: 56, mark: 5, q: 'Animals communicate with each other …… response to different motivations such as hunger or fear.', options: ['on', 'at', 'by', 'in'], answer: 3, tr: "تتواصل الحيوانات مع بعضها البعض استجابة لدوافع مختلفة مثل الجوع أو الخوف.", why: 'كتاب الأنشطة ص 56: «…animals communicate with each other to one degree or another in response to different motivations such as hunger or fear.»' },
        // أفعال شاذة من القصة (كتاب الطالب ص 78)
        { kind: 'mcq', page: 78, mark: 5, q: 'There he …… a very big tree in front of him.', options: ['saw', 'seen', 'sees', 'seeing'], answer: 0, tr: "هناك رأى شجرة كبيرة جدا أمامه.", why: 'كتاب الطالب ص 78: «There he saw a very big tree in front of him.» — see / saw / seen.' },
        { kind: 'mcq', page: 78, mark: 5, q: 'The pudding immediately …… to his nose.', options: ['sticked', 'stuck', 'sticks', 'sticking'], answer: 1, tr: "على الفور التصق البودينغ بأنفه.", why: 'كتاب الطالب ص 78: «The pudding immediately stuck to his nose.» — stick / stuck / stuck.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: '',
      page: '56 – 78',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 75, mark: 10, q: 'Peter: ……………\nAdam: I received the birthday card [this morning].', points: [P('When did you receive the birthday card?', 'when did you receive the birthday card', 'when did you receive the card', 'when did you receive it')], tr: "استلمت بطاقة عيد الميلاد هذا الصباح. ← متى استلمت بطاقة عيد الميلاد؟", why: 'كتاب الطالب ص 75 (الاستماع): «I received it this morning.» — زمن ← When + did.' },
        { kind: 'recall', ask: 'answer', page: 75, mark: 10, q: 'Peter: ……………\nAdam: We\'re going to have the party [at my cousin\'s house].', points: [P('Where are you going to have the party?', 'where are you going to have the party', 'where are you going to have it', 'where is the party going to be')], tr: "سنقيم الحفلة في منزل ابن عمي. ← أين ستقيمون الحفلة؟", why: "كتاب الطالب ص 75: «We're going to have it at my cousin's house.» — مكان ← Where + are … going to." },
        { kind: 'recall', ask: 'answer', page: 75, mark: 10, q: 'Peter: ……………\nAdam: My cousin lives [in the countryside].', points: [P('Where does your cousin live?', 'where does your cousin live', 'where does he live')], tr: "يعيش ابن عمي في الريف. ← أين يعيش ابن عمك؟", why: 'كتاب الطالب ص 75: «He lives in the countryside in a nice big house…» — Where + does (مضارع بسيط).' },
        { kind: 'recall', ask: 'answer', page: 59, mark: 10, q: 'Sandy: ……………\nJane: The wedding is [tomorrow at nine pm].', points: [P('When is the wedding?', 'when is the wedding', 'when is it')], tr: "حفل الزفاف غدا في الساعة التاسعة مساء. ← متى حفل الزفاف؟", why: "كتاب الأنشطة ص 59 (الاستماع): «When is the wedding?» – «It's tomorrow at nine pm.»" },
        { kind: 'recall', ask: 'answer', page: 59, mark: 10, q: 'Sandy: ……………\nJane: It is going to be [at a nice restaurant downtown].', points: [P('Where is it going to be?', 'where is it going to be', 'where is the wedding going to be', 'where is the wedding')], tr: "سيكون في مطعم جميل في وسط المدينة. ← أين سيكون؟", why: 'كتاب الأنشطة ص 59: «Where is it going to be?» – «It is at a nice restaurant downtown.»' },
        { kind: 'recall', ask: 'answer', page: 59, mark: 10, q: 'Sandy: ……………\nJane: [Yes], I have chosen my dress.', points: [P('Have you chosen your dress?', 'have you chosen your dress', 'have you chosen yours', "you've chosen yours haven't you")], tr: "نعم، لقد اخترت فستاني. ← هل اخترت فستانك؟", why: "كتاب الأنشطة ص 59: «You've chosen yours, haven't you?» – «of course.» — Yes ← سؤال يبدأ بالفعل المساعد Have." },
        { kind: 'recall', ask: 'answer', page: 58, mark: 10, q: 'Mona: ……………\nAli: The ring is [hers].', points: [P('Whose is the ring?', 'whose is the ring', 'whose ring is this', 'whose ring is it')], tr: "الخاتم لها. ← لمن الخاتم؟", why: 'كتاب الأنشطة ص 58: «The ring is hers.» — ملكية ← Whose.' },
        { kind: 'recall', ask: 'answer', page: 58, mark: 10, q: 'Mona: ……………\nAli: [Robert] made this T-shirt himself.', points: [P('Who made this T-shirt?', 'who made this t-shirt', 'who made this t shirt', 'who made the t-shirt', 'who made the t shirt')], tr: "روبرت صنع هذا القميص بنفسه. ← من صنع هذا القميص؟", why: 'كتاب الأنشطة ص 58: «Robert made this T-shirt himself.» — الفاعل ← Who + الفعل بلا did.' },
        { kind: 'recall', ask: 'answer', page: 73, mark: 10, q: 'Teacher: ……………\nStudent: Deaf people are good at understanding body language [because they are trained on using sign and body language].', points: [P('Why are deaf people good at understanding body language?', 'why are deaf people good at understanding body language', 'why are deaf people good in understanding body language', 'why are deaf people good')], tr: "الصم جيدون في فهم لغة الجسد لأنهم مدربون على استخدام لغة الإشارة والجسد. ← لماذا الصم جيدون في فهم لغة الجسد؟", why: 'كتاب الطالب ص 73 (Task A4): «Why are deaf people good in understanding body language? → Because they are trained on using sign and body language.»' },
        { kind: 'recall', ask: 'answer', page: 78, mark: 10, q: 'Salma: ……………\nHuda: The woodcutter [used to cut wood in the forest and sell them in the market].', points: [P('What did the woodcutter do for a living?', 'what did the woodcutter do for a living', 'what did the man do for a living', 'what did the woodcutter use to do', 'what did he do for a living')], tr: "اعتاد الحطاب أن يقطع الخشب في الغابة ويبيعه في السوق. ← ماذا كان يعمل الحطاب لكسب رزقه؟", why: 'كتاب الطالب ص 78 (Task A1): «What did the man do for a living? → He used to cut wood in the forest and sell them in the market.»' },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: '',
      page: '57 – 73',
      hint: '',
      items: [
        { kind: 'mcq', page: 58, mark: 5, q: 'Robert (a) made (b) this (c) T-shirt (d) hisself.', options: ['a', 'b', 'c', 'd'], answer: 3, tr: "صنع روبرت هذا القميص بنفسه.", why: 'كتاب الأنشطة ص 58: «Robert made this T-shirt himself.» — hisself ← himself.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'The girl (a) looked (b) at (c) himself (d) in the mirror.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: "نظرت الفتاة إلى نفسها في المرآة.", why: 'كتاب الأنشطة ص 58: «The girl looked at herself in the mirror.» — himself ← herself.' },
        { kind: 'mcq', page: 57, mark: 5, q: "Don't (a) take that dress. (b) It (c) is (d) her.", options: ['a', 'b', 'c', 'd'], answer: 3, tr: "لا تأخذ ذلك الفستان. إنه لها.", why: "كتاب الأنشطة ص 57: «Don't take that dress. It is hers.» — her ← hers (ضمير ملكية بلا اسم بعده)." },
        { kind: 'mcq', page: 58, mark: 5, q: 'Tim and Gerry, if (a) you (b) want more milk, (c) help (d) yourself.', options: ['a', 'b', 'c', 'd'], answer: 3, tr: "يا تيم وجيري، إذا أردتما المزيد من الحليب، فاخدما نفسيكما.", why: 'كتاب الأنشطة ص 58: «Tim and Gerry, if you want more milk, help yourselves.» — yourself ← yourselves (جمع).' },
        { kind: 'mcq', page: 59, mark: 5, q: 'You (a) like (b) fish, (c) do (d) you?', options: ['a', 'b', 'c', 'd'], answer: 2, tr: "أنت تحب السمك، أليس كذلك؟", why: "كتاب الأنشطة ص 59: «You like fish, don't you?» — جملة مثبتة ← tag منفي: do ← don't." },
        { kind: 'mcq', page: 59, mark: 5, q: "He (a) didn't (b) eat much (c) lunch, (d) didn't he?", options: ['a', 'b', 'c', 'd'], answer: 3, tr: "لم يأكل الكثير على الغداء، أليس كذلك؟", why: "كتاب الأنشطة ص 59: «He didn't eat much lunch, did he?» — جملة منفية ← tag مثبت." },
        { kind: 'mcq', page: 59, mark: 5, q: "Let's (a) go (b) to the party, (c) will (d) we?", options: ['a', 'b', 'c', 'd'], answer: 2, tr: "لنذهب إلى الحفلة، ما رأيك؟", why: "كتاب الأنشطة ص 59: «Let's go to the party, shall we?» — tag تبع let's ← shall we." },
        { kind: 'mcq', page: 73, mark: 5, q: 'A smile (a) may (b) indicates (c) approval (d) or happiness.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: "قد تدل الابتسامة على الموافقة أو السعادة.", why: 'كتاب الطالب ص 73: «A smile may indicate approval or happiness.» — بعد may فعل مجرد: indicates ← indicate.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: '',
      page: '75',
      hint: '',
      items: [
        {
          kind: 'recall',
          tr: "اكتب فقرة من 50 كلمة عن \"البقاء على تواصل أثناء السفر\": كيف بقيت على تواصل مع الأصدقاء والعائلة؟ كيف تحدثت مع عائلتك؟ ماذا استخدمت لإرسال بطاقات أعياد الميلاد أو الدعوات؟",
          ask: 'answer',
          page: 75,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Staying connected while travelling":\n- How did you stay connected with friends and family?\n- How did you talk to your family?\n- What did you use to send birthday cards or invitations?',
          points: [
            P('When I started travelling, one of my favourite things to do in order to stay connected with friends and family was sending emails and messages.', 'emails', 'messages', 'stay connected'),
            P('It was an exciting experience when I was able to talk to my family through video calls on Skype.', 'video calls', 'skype'),
            P('I was even able to use the internet to see their photographs.', 'internet', 'photographs', 'photos'),
            P("When I missed my mother's voice, I used to use my mobile phone to call her.", 'mobile phone', 'call her', 'mother'),
            P('To send birthday cards or invitations I used to send e-cards by email.', 'e-cards', 'birthday cards', 'invitations'),
          ],
          why: 'كتاب الطالب ص 75 (Writing): «Complete the following paragraph by adding your own ideas: When I started travelling, one of my favourite things to do in order to stay connected with friends and family was …» — الدليل ص 59: Answers vary.',
        },
        {
          kind: 'recall',
          tr: "اكتب فقرة من 50 كلمة عن \"مناسبة أو احتفال حضرته\": ما نوع المناسبة؟ متى وأين كانت؟ ماذا حدث هناك؟",
          ask: 'answer',
          page: 60,
          mark: 40,
          need: 3,
          q: "Write a 50-word paragraph about \"An event or a celebration you've been to\":\n- What kind of event was it?\n- When and where was it?\n- What happened there?",
          points: [
            P('Last year I went to a school celebration for the end of the year.', 'celebration', 'end of the year', 'school'),
            P('The playground was decorated with colorful balloons and music was playing everywhere.', 'playground', 'balloons', 'music'),
            P('Students performed songs and short plays, and teachers gave small prizes.', 'songs', 'plays', 'prizes'),
            P('Everyone was happy and taking photos.', 'happy', 'photos'),
            P('It was a wonderful event that brought students and teachers together.', 'wonderful event', 'together'),
          ],
          why: 'كتاب الأنشطة ص 60 (Writing): «Write a paragraph about an event or a celebration you\'ve been to or read about. … include the main information such as: kind of event/ date and place and the important instructions to go there.»',
        },
        {
          kind: 'recall',
          tr: "اكتب فقرة من 50 كلمة عن \"البقاء على تواصل في الخارج\": أنت في الخارج. كيف تبقى على تواصل مع الأصدقاء والعائلة؟ ماذا تشارك معهم؟",
          ask: 'answer',
          page: 75,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Staying connected abroad":\n- You are abroad. How do you stay connected with friends and family?\n- What do you share with them?',
          points: [
            P('Staying connected abroad is important.', 'connected', 'abroad', 'important'),
            P('I call my family often and send short messages every day.', 'call', 'messages'),
            P('I use video calls to see their faces.', 'video calls', 'faces'),
            P('I share photos of my life and ask about their news.', 'photos', 'news'),
            P('I join family groups online to feel close.', 'family groups', 'online'),
            P('These small actions keep us close even when we are far.', 'close', 'far'),
          ],
          why: 'كتاب الطالب ص 75 (Writing: stay connected with friends and family) + موضوع الوحدة 12 بملف مواضيع التاسع: «You are abroad. How do you stay connected with friends and family?»',
        },
      ],
    },
  ],
}
