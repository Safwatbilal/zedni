import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 11 «Ready to Contact?» من الموديول 6 «Keep in Touch».
// كتاب الطالب ص 67 – 71، كتاب الأنشطة ص 51 – 55. المرجع: research/english-grade9/notes/u-11.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، المبني للمجهول، حروف جر، أصوات /ɒ/ و /ɔː/)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// ما بنينا شي على أغلاط الدليل (Anna's hair، مطابقة ص 52، «A mistake has been done»، «court» بالأصوات): مشينا عالكتاب.
export const eng_11: LessonContent = {
  id: 'eng-11',
  title: 'Ready to Contact?',
  pages: '67 – 71',
  unitKey: 'eng-6',
  rules: { page: '69', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: '',
      page: '68',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "هل سبق لك أن ألهمك شخص ما لتغيير حياتك بطريقة مهمة تجعلك أكثر صحة أو أسعد أو أكثر رضى؟ إذا كان الأمر كذلك، فأنت تفهم كيف يمكن للإلهام أن يحدث فرقا إيجابيا في حياة الشخص. الإلهام قوي. إذا كنت تريد أن تكون إيجابيا وقادرا على إلهام الآخرين، فإليك بعض النصائح التي يجب اتباعها.\n• أظهر للناس أنك تهتم. تذكر عدد المرات التي تم فيها تغيير يومك بأسئلة مثل \"كيف حالك اليوم؟\" أو \"هل كل شيء يسير على ما يرام معك؟\" قالها صديق. أفعالك مهمة جدا أيضا. حياة الكثير من الناس مستوحاة من أفعال صغيرة من اللطف.\n• اكسب الثقة. إذا أخبرك أحد الأصدقاء بسر، فسيظل بينك وبينه. يستغرق بناء الثقة وقتا طويلا، ولكن في كثير من الحالات يمكن تدميرها في لمح البصر.",
          page: 68,
          why: 'كتاب الطالب ص 68: نص «Touch People\'s Hearts».',
          q: "Have you ever been inspired by someone to change your life in a significant way that made you healthier, happier, or more fulfilled? If so, then you understand how inspiration can create a positive difference in a person's life. Inspiration is powerful. If you want to be positive and capable of inspiring others, here are some tips to follow.\n• Show people you care. Remember how many times your day was changed by questions like \"How are you today?\" or \"Is everything going well with you?\" said by a friend. Your actions are very important too. Many people's lives are inspired by small acts of kindness.\n• Earn trust. If you are told a secret by a friend, it stays between you and him/her. Trust takes a long time to be built, but in many cases it can be destroyed in no time.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Inspiration can make your life …… .', choices: ['healthier, happier or more fulfilled', 'longer and easier', 'busier and harder', 'quieter and calmer'], answer: 0, mark: 10, tr: "يمكن للإلهام أن يجعل حياتك …… .", why: 'كتاب الطالب ص 68: «…change your life in a significant way that made you healthier, happier, or more fulfilled».' },
                { q: "Many people's lives are inspired by …… .", choices: ['expensive gifts', 'small acts of kindness', 'long letters', 'famous people'], answer: 1, mark: 10, tr: "حياة الكثير من الناس مستوحاة من …… .", why: "كتاب الطالب ص 68: «Many people's lives are inspired by small acts of kindness.»" },
                { q: 'If you are told a secret by a friend, it …… .', choices: ['should be told to your family', 'can be written down', 'stays between you and him/her', 'is forgotten quickly'], answer: 2, mark: 10, tr: "إذا أخبرك صديق بسر، فإنه …… .", why: 'كتاب الطالب ص 68: «If you are told a secret by a friend, it stays between you and him/her.»' },
                { q: 'Trust takes …… to be built.', choices: ['no time', 'a few minutes', 'one day', 'a long time'], answer: 3, mark: 10, tr: "يستغرق بناء الثقة …… .", why: 'كتاب الطالب ص 68: «Trust takes a long time to be built, but in many cases it can be destroyed in no time.»' },
                { q: 'In many cases, trust can be destroyed …… .', choices: ['in no time', 'in a long time', 'by small acts of kindness', 'by a smile'], answer: 0, mark: 10, tr: "في كثير من الحالات، يمكن تدمير الثقة …… .", why: 'كتاب الطالب ص 68: «…it can be destroyed in no time.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "إذا نظرت إلى النجوم، فقد تتساءل عما إذا كان هناك أي شخص موجود بالفعل. قد تتساءل أيضا عما إذا كانوا قد وجدوا العديد من الطرق الغريبة للتواصل مع بعضهم البعض كما لدينا. لطالما كانت الرغبة في التواصل مع الفضاء الخارجي موجودة في أذهاننا.\nمع بداية القرن العشرين، أدى الاهتمام بالحياة المحتملة على المريخ والحضارات المحتملة هناك إلى البحث عن الإشارات. تم ذكر مثال لكيفية تلقينا اتصالات من الكوكب في عام 1896 عندما قدمت مقالة صحفية بعنوان \"إشارة من المريخ\" مثالا على ذلك. في عام 1901، قدم المهندس نيكولا تيسلا الادعاء المذهل بأنه كان يتلقى اتصالات لاسلكية من المريخ. تلقفت الصحافة قصته ونشرتها.\nاستحوذت فكرة التواصل مع المريخ على وسائل الإعلام، لكنها لم تجد اهتماما جديا كبيرا من العلماء. في الستينيات بدأ عدد من العلماء الآخرين بالبحث عن إشارات تظهر وجود حياة أخرى في مكان آخر من الكون.",
          page: 51,
          why: 'كتاب الأنشطة ص 51: نص «Messages to and from Outer Space».',
          q: 'If you look up at the stars, you might wonder if anyone is really out there. You might also wonder if they have found as many strange ways to communicate with each other as we have. The wish to communicate with the outer space has always been there in our minds.\nAs the 20th century began, interest in the possible life on Mars and the possible civilizations there led to a search for signals. An example of how we might receive communications from the planet was mentioned in 1896 when a newspaper article entitled "A Signal from Mars" had offered one. In 1901, engineer Nicola Tesla made the astonishing claim that he was receiving radio communications from Mars. His story was picked up and reported in the press.\nThe Media was captured by the idea of communicating with Mars but it did not find much serious interest from scientists. In the 1960s a number of other scientists began searching for signals showing the existence of another life elsewhere in the universe.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'As the 20th century began, interest in the possible life on …… led to a search for signals.', choices: ['the moon', 'Mars', 'the sun', 'Earth'], answer: 1, mark: 10, tr: "مع بداية القرن العشرين، أدى الاهتمام بالحياة المحتملة على …… إلى البحث عن الإشارات.", why: 'كتاب الأنشطة ص 51: «interest in the possible life on Mars and the possible civilizations there led to a search for signals».' },
                { q: 'The newspaper article "A Signal from Mars" was mentioned in …… .', choices: ['1896', '1901', '1960', '1963'], answer: 0, mark: 10, tr: "ذكرت المقالة الصحفية \"إشارة من المريخ\" في عام …… .", why: 'كتاب الأنشطة ص 51: «…was mentioned in 1896 when a newspaper article entitled "A Signal from Mars" had offered one.»' },
                { q: 'Nicola Tesla was …… .', choices: ['a journalist', 'a doctor', 'an engineer', 'a teacher'], answer: 2, mark: 10, tr: "كان نيكولا تيسلا …… .", why: 'كتاب الأنشطة ص 51: «In 1901, engineer Nicola Tesla made the astonishing claim…»' },
                { q: 'The idea of communicating with Mars did not find much serious interest from …… .', choices: ['the media', 'the press', 'newspapers', 'scientists'], answer: 3, mark: 10, tr: "لم تجد فكرة التواصل مع المريخ اهتماما جديا كبيرا من …… .", why: 'كتاب الأنشطة ص 51: «The Media was captured by the idea of communicating with Mars but it did not find much serious interest from scientists.»' },
                { q: 'Scientists began searching for signals showing the existence of another life in …… .', choices: ['the 1960s', '1901', '1896', 'the late 19th century'], answer: 0, mark: 10, tr: "بدأ العلماء بالبحث عن إشارات تظهر وجود حياة أخرى في …… .", why: 'كتاب الأنشطة ص 51: «In the 1960s a number of other scientists began searching for signals showing the existence of another life elsewhere in the universe.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "مرحبا، أنا فريد\nأفكر في كل التحديات التي كان علينا أن نواجهها فقط لنبقى على تواصل، وأنا ممتن جدا لأن الأمر مختلف جدا هذه الأيام. غادرت بلدي لأعيش في لندن. ما زال أطفالي يتحدثون مع أجدادهم كل أسبوع عبر سكايب. وما زال بإمكانهم أن يقرؤوا لهم قصة قبل النوم من مصر. نحن دائما على تواصل ومتاحون. قد تكون تكلفة مكالمات الهاتف المحمول مرتفعة لكنها أرخص بكثير مما كانت عليه في الماضي.\nمرحبا، أنا جمال\nعندما ذهبت إلى المدرسة في فرنسا، في ذلك الوقت، كان بريدنا إلى نيجيريا يستغرق 3 أشهر ليصل إلى والدي. كنت أكتب رسالة إلى البيت كل أسبوع وأنا أعلم أنني سأصل إلى نيجيريا قبل الرسائل. بعد سنوات عديدة حصل أبي على عمل في أستراليا. انتقلت عائلتي من نيجيريا لتعيش هناك.",
          trOwn: true,
          page: 70,
          why: 'كتاب الطالب ص 70 (الاستماع): نص التسجيل بدليل المعلم ص 70 – 71.',
          q: "Hi, I'm Fred\nI think about all the challenges we used to have to deal with just to keep in touch I am very thankful that it is so different these days. I left my country to live in London. My children still speak to their grandparents every week on Skype. They could still read them a bedtime story from Egypt. We are always in touch and available. The cost of mobile phone calls may be high but is much cheaper than in the past.\nHi, I'm Jamal\nWhen I went to school in France, at that time, our post to Nigeria would take 3 months to arrive to my parents. I would write a letter home each week knowing that I would get to Nigeria before the letters. Many years later my father got a job in Australia. My family moved from Nigeria to live there.",
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Fred left his country to live in …… .', choices: ['Egypt', 'London', 'France', 'Nigeria'], answer: 1, mark: 10, tr: "غادر فريد بلده ليعيش في …… .", why: 'كتاب الطالب ص 70: «I left my country to live in London.»' },
                { q: "Fred's children speak to their grandparents every week on …… .", choices: ['Skype', 'the phone', 'email', 'letters'], answer: 0, mark: 10, tr: "يتحدث أطفال فريد مع أجدادهم كل أسبوع عبر …… .", why: 'كتاب الطالب ص 70: «My children still speak to their grandparents every week on Skype.»' },
                { q: 'Jamal went to school in …… .', choices: ['Nigeria', 'Egypt', 'France', 'Australia'], answer: 2, mark: 10, tr: "ذهب جمال إلى المدرسة في …… .", why: 'كتاب الطالب ص 70: «When I went to school in France…»' },
                { q: "Jamal's post to Nigeria would take …… to arrive.", choices: ['3 days', '3 weeks', 'a year', '3 months'], answer: 3, mark: 10, tr: "كان بريد جمال إلى نيجيريا يستغرق …… ليصل.", why: 'كتاب الطالب ص 70: «our post to Nigeria would take 3 months to arrive to my parents».' },
                { q: "Jamal's family moved from Nigeria to live in …… .", choices: ['Australia', 'France', 'London', 'Egypt'], answer: 0, mark: 10, tr: "انتقلت عائلة جمال من نيجيريا لتعيش في …… .", why: 'كتاب الطالب ص 70: «Many years later my father got a job in Australia. My family moved from Nigeria to live there.»' },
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
      page: '68',
      hint: '',
      items: [
        {
          kind: 'exercise',
          tr: "• حافظ على وعودك. إن تمت مساعدة شخص ما من قبل متطوع، فعليه أن يفعل ذلك بابتسامة. تحتوي الحياة على العديد من الأمثلة على الوعود التي يتم الوفاء بها لإنقاذ حياة العديد من الأشخاص. لذلك، يجب أن تكون حكيما بما يكفي لتفي بوعدك مهما تطلب الأمر.\n• من السهل انتقاد الناس، لكن هذا لا يعني أنه الشيء الصحيح لفعله. سواء كان النقد مبررا أم لا، فمن المؤكد أنك ستغضب. لا أحد يحب أن يتم انتقاده، لذلك إذا لم يكن لديك أي شيء إيجابي لتقوله، فلا تقله على الإطلاق.\n• كن مستمعا نشطا. يمكن سماع الكلمات التي يقولها الآخرون، ولكن لا يستطيع الكثير من الناس الاستماع إلى هذه الكلمات وفهمها بشكل فعال لفهم المعنى الكامن وراءها بشكل كامل. قم بالتواصل بالعين إذا تحدث إليك شخص ما عن مشاكله، واطرح عليه أسئلة متابعة لتظهر له أنك تهتم.",
          page: 68,
          why: 'كتاب الطالب ص 68: نص «Touch People\'s Hearts».',
          q: "• Keep your promises. If someone is being helped by a volunteer, he/she needs to do it with a smile. Life has many examples of promises that are kept to save many people's lives. Therefore, you should be wise enough to keep your word no matter what it takes.\n• It is easy to criticise people, but that doesn't mean it's the right thing to do. Whether the criticism was justified or not, sure you would get upset. No one likes to be criticized, so if you don't have anything positive to say, don't say it at all.\n• Be an active listener. Words other people say can be heard, but not many people can actively listen to and comprehend those words to fully understand the meaning behind them. Make an eye contact if someone talks to you about their problems, and ask follow-up questions to show them you care.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'A volunteer needs to help people with a smile.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "يحتاج المتطوع إلى مساعدة الناس بابتسامة.", why: 'كتاب الطالب ص 68: «If someone is being helped by a volunteer, he/she needs to do it with a smile.»' },
                { q: 'You should keep your word only when it is easy.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "يجب أن تفي بوعدك فقط عندما يكون ذلك سهلا.", why: 'كتاب الطالب ص 68: «you should be wise enough to keep your word no matter what it takes.»' },
                { q: 'Everyone likes to be criticized.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "الجميع يحب أن يتم انتقاده.", why: 'كتاب الطالب ص 68: «No one likes to be criticized.»' },
                { q: "If you don't have anything positive to say, don't say it at all.", choices: ['True', 'False'], answer: 0, mark: 10, tr: "إذا لم يكن لديك أي شيء إيجابي لتقوله، فلا تقله على الإطلاق.", why: "كتاب الطالب ص 68: «…so if you don't have anything positive to say, don't say it at all.»" },
                { q: 'Many people can actively listen to and comprehend the words other people say.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "يستطيع الكثير من الناس الاستماع إلى الكلمات التي يقولها الآخرون وفهمها بشكل فعال.", why: 'كتاب الطالب ص 68: «not many people can actively listen to and comprehend those words».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "في أواخر القرن التاسع عشر وأوائل القرن العشرين، تم تطوير فكرة إرسال واستقبال الموجات لاسلكيا عبر الهواء. كما تم تقديم طرق جديدة للبحث عن الاتصالات من الفضاء. في عام 1901، قدم المهندس نيكولا تيسلا الادعاء المذهل بأنه كان يتلقى اتصالات لاسلكية من المريخ. تلقفت الصحافة قصته ونشرتها.\nاستحوذت فكرة التواصل مع المريخ على وسائل الإعلام، لكنها لم تجد اهتماما جديا كبيرا من العلماء. في الستينيات بدأ عدد من العلماء الآخرين بالبحث عن إشارات تظهر وجود حياة أخرى في مكان آخر من الكون. عندما أصبح من الواضح بشكل متزايد أنه لا توجد حياة ذكية على الكواكب الأخرى في النظام الشمسي، أصبح من الممكن اكتشاف الإشارات من بعيد جدا. تم الكشف عن إشارات لاسلكية للبحث عن الحياة أو الحضارات في المجرة ولكن لم يتم إثبات أي منها، ومع ذلك لا يزال معظمنا ينظر إلى السماء ويتساءل إذا كان هناك شخص يحاول الاتصال بنا.",
          page: 51,
          why: 'كتاب الأنشطة ص 51: نص «Messages to and from Outer Space».',
          q: 'In the late 19th and early 20th centuries the idea of wirelessly sending and receiving waves through the air, was developed. New methods of searching for communications from space were offered too. In 1901, engineer Nicola Tesla made the astonishing claim that he was receiving radio communications from Mars. His story was picked up and reported in the press.\nThe Media was captured by the idea of communicating with Mars but it did not find much serious interest from scientists. In the 1960s a number of other scientists began searching for signals showing the existence of another life elsewhere in the universe. As it became increasingly clear that there was no intelligent life on other planets in the solar system, it became possible to detect signals from much farther away. Radio signals were detected to look for life or civilizations out in the galaxy but none was proved, yet most of us still look at the sky and wonder if there is someone trying to contact us.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Scientists first adopted the idea of the existence of life on other planets.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "كان العلماء أول من تبنى فكرة وجود حياة على كواكب أخرى.", why: 'كتاب الأنشطة ص 51 – 52: «The Media was captured by the idea of communicating with Mars but it did not find much serious interest from scientists.»' },
                { q: 'Tesla claimed that he received messages from the sun.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "ادعى تيسلا أنه تلقى رسائل من الشمس.", why: 'كتاب الأنشطة ص 51: «…he was receiving radio communications from Mars.»' },
                { q: "Tesla's story was reported in the press.", choices: ['True', 'False'], answer: 0, mark: 10, tr: "نشرت قصة تيسلا في الصحافة.", why: 'كتاب الأنشطة ص 51: «His story was picked up and reported in the press.»' },
                { q: 'After many experiments, it was proved that there is life on other planets.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "بعد تجارب كثيرة، ثبت أن هناك حياة على كواكب أخرى.", why: 'كتاب الأنشطة ص 51: «Radio signals were detected to look for life or civilizations out in the galaxy but none was proved».' },
                { q: 'Most of us still look at the sky and wonder if someone is trying to contact us.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "لا يزال معظمنا ينظر إلى السماء ويتساءل إذا كان هناك شخص يحاول الاتصال بنا.", why: 'كتاب الأنشطة ص 51: «yet most of us still look at the sky and wonder if there is someone trying to contact us.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          tr: "بيتر: مرحبا، أنت آنا، أليس كذلك؟\nآنا: مرحبا يا بيتر. كيف حالك؟ لم أرك منذ زمن طويل!\nبيتر: نعم، أظن أن ذلك كان قبل أربع سنوات في حفلة تخرج كاثي.\nبيتر: لقد غيرت عملي أيضا. هل تذكرين أنني كنت أعمل في متجر الكتب؟\nآنا: نعم... ماذا تعمل الآن؟\nبيتر: أعمل في شركة برمجيات حاسوب في المدينة. وماذا عنك؟\nآنا: حسنا، لقد غيرت عملي أيضا. أعمل الآن مع أبي في قسم المبيعات.\nبيتر: هل ما زلت ترين كاثي؟\nآنا: في الحقيقة رأيتها الأسبوع الماضي. لقد أنجبت طفلا للتو.\nبيتر: هل نلتقي على العشاء هذا الأسبوع ونستعيد ذكريات الأيام الماضية؟\nآنا: بالتأكيد! هذا رقم هاتف منزلي.",
          trOwn: true,
          page: 54,
          why: 'كتاب الأنشطة ص 54 (الاستماع): نص التسجيل بدليل المعلم ص 80.',
          q: "Peter: Hi, it's Anna, isn't it?\nAnna: Hi, Peter. How are you? I haven't seen you for ages!\nPeter: Yes, I think it was four years ago at Cathy's graduation party.\nPeter: I've changed my job too. You remember I used to work in the book store?\nAnna: Yes... What do you do now?\nPeter: I work for a computer software company in the city. So what about you?\nAnna: Well, I've changed my job too. Now, I work with my father in the sales department.\nPeter: Do you still see Cathy?\nAnna: I saw her last week in fact. She's just had a baby.\nPeter: Should we meet up for dinner this week and catch up on old times?\nAnna: Absolutely! Here's my home number.",
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: "Peter and Anna last met at Cathy's graduation party.", choices: ['True', 'False'], answer: 0, mark: 10, tr: "التقى بيتر وآنا آخر مرة في حفلة تخرج كاثي.", why: "كتاب الأنشطة ص 54: «I think it was four years ago at Cathy's graduation party.»" },
                { q: 'Peter works with his brother.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "يعمل بيتر مع أخيه.", why: 'كتاب الأنشطة ص 54: «I work for a computer software company in the city.» (وAnna هي اللي بتشتغل مع أبوها)' },
                { q: 'Peter is working in a bookstore now.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "يعمل بيتر في متجر كتب الآن.", why: 'كتاب الأنشطة ص 54: «I used to work in the book store» — هلق: «I work for a computer software company».' },
                { q: 'Cathy has just had a baby.', choices: ['True', 'False'], answer: 0, mark: 10, tr: "لقد أنجبت كاثي طفلا للتو.", why: "كتاب الأنشطة ص 54: «I saw her last week in fact. She's just had a baby.»" },
                { q: 'Anna and Peter are going to meet for lunch this week.', choices: ['True', 'False'], answer: 1, mark: 10, tr: "سيلتقي آنا وبيتر على الغداء هذا الأسبوع.", why: 'كتاب الأنشطة ص 54: «Should we meet up for dinner this week…?»' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات، قواعد، حروف جر، أصوات) ─────────────
    {
      q: 3,
      title: '',
      page: '68 – 70',
      hint: '',
      items: [
        // أسئلة الدورات الرسمية (المبني للمجهول + الأصوات)
        { kind: 'mcq', page: 53, mark: 5, exam: { year: 2022 }, q: 'A new bridge ……. by our company last year.', options: ['was built', 'is built', 'has built', 'had built'], answer: 0, tr: "بني جسر جديد من قبل شركتنا العام الماضي.", why: "كتاب الأنشطة ص 53 (Passive Voice): «Past simple | was, were + V3 | We were invited to John and Mary's wedding.» — last year ماضي والجسر انبنى (مش هو اللي بنى): was + built (build – built – built)." },
        { kind: 'mcq', page: 53, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'A new office….. in the city centre last month.', options: ['was build', 'was built', 'build', 'is built'], answer: 1, tr: "بني مكتب جديد في وسط المدينة الشهر الماضي.", why: 'كتاب الأنشطة ص 53 (Passive Voice): «Object + (was, were) + v3 + by + agent» — last month ماضي ← was + التصريف التالت built (مش build).' },
        { kind: 'mcq', page: 53, mark: 5, exam: { year: 2023 }, q: 'Our garden….. last year.', options: ['planted', 'will plant', 'was planted', 'is planted'], answer: 2, tr: "زرعت حديقتنا العام الماضي.", why: 'كتاب الأنشطة ص 53 (Passive Voice): «Past simple | was, were + V3 | We were invited to John and Mary\'s wedding.» — الحديقة انزرعت (مجهول) و last year ماضي ← was planted.' },
        { kind: 'mcq', page: 53, mark: 5, exam: { year: 2024 }, q: 'Our house….. one month ago.', options: ['is decorated', 'was decorated', 'decorated', 'decorates'], answer: 1, tr: "زين بيتنا قبل شهر.", why: 'كتاب الأنشطة ص 53 (Passive Voice): «Past simple | was, were + V3» — one month ago ماضي والبيت انزيّن (مجهول) ← was decorated. (قارن كتاب الطالب ص 69: «Our house is being decorated now.» مع now)' },
        { kind: 'mcq', page: 69, mark: 5, exam: { year: 2022 }, q: 'The word which has a different vowel sound is……', options: ['spot', 'lost', 'shot', 'fool'], answer: 3, why: 'كتاب الطالب ص 69 – 70: spot و lost من كلمات /ɒ/ (ص 70)، و shot بجدول /ɒ/ (ص 69: «shot | short»)؛ أما fool ففيها /u:/ الطويل (كتاب الطالب ص 62، الوحدة 10: «full | fool»).' },
        // مفردات كتاب الطالب ص 68
        { kind: 'mcq', page: 68, mark: 5, q: 'The word which means "motivated" is …… .', options: ['inspired', 'justified', 'criticised', 'fulfilled'], answer: 0, tr: "معنى الكلمة inspired: ملهم، أي لديه دافع وحماس.", why: 'كتاب الطالب ص 68 (Key Words): «inspired: motivated».' },
        { kind: 'mcq', page: 68, mark: 5, q: 'Inspiration can change your life in a …… way. (important enough to be noticed)', options: ['silly', 'significant', 'strange', 'negative'], answer: 1, tr: "يمكن للإلهام أن يغير حياتك بطريقة مهمة.", why: 'كتاب الطالب ص 68 (Key Words): «significant: important enough to be noticed».' },
        { kind: 'mcq', page: 68, mark: 5, q: 'The word which means "happy and satisfied" is …… .', options: ['upset', 'astonishing', 'fulfilled', 'justified'], answer: 2, tr: "معنى الكلمة fulfilled: راض، أي سعيد وقانع.", why: 'كتاب الطالب ص 68 (Key Words): «fulfiled: happy and satisfied».' },
        { kind: 'mcq', page: 68, mark: 5, q: 'To offer to do something without being forced to do it or without getting paid for it means to …… .', options: ['criticise', 'capture', 'wonder', 'volunteer'], answer: 3, tr: "معنى الكلمة volunteer: يتطوع، أي يعرض القيام بشيء دون أن يجبر عليه أو دون أن يأخذ أجرا.", why: 'كتاب الطالب ص 68 (Key Words): «volunteer: to offer to do something without being forced to do it or without getting paid for it».' },
        { kind: 'mcq', page: 68, mark: 5, q: "To talk about someone's faults means to …… .", options: ['criticise', 'inspire', 'volunteer', 'earn'], answer: 0, tr: "معنى الكلمة criticise: ينتقد، أي يتحدث عن أخطاء شخص ما.", why: "كتاب الطالب ص 68 (Key Words): «criticise: to talk about someone's faults»." },
        { kind: 'mcq', page: 68, mark: 5, q: 'Whether the criticism was …… or not, sure you would get upset. (having an acceptable reason)', options: ['astonishing', 'justified', 'significant', 'fulfilled'], answer: 1, tr: "سواء كان النقد مبررا أم لا، فمن المؤكد أنك ستغضب.", why: 'كتاب الطالب ص 68 (Key Words): «justified: having an acceptable reason».' },
        // مفردات كتاب الأنشطة ص 51 – 52
        { kind: 'mcq', page: 51, mark: 5, q: 'The culture and way of life of a society during a particular period of time is called …… .', options: ['galaxy', 'universe', 'civilization', 'signal'], answer: 2, tr: "معنى الكلمة civilization: حضارة، أي ثقافة وأسلوب حياة مجتمع ما خلال فترة زمنية معينة.", why: 'كتاب الأنشطة ص 51 (Key Words): «civilization: the culture and way of life of a society during a particular period of time».' },
        { kind: 'mcq', page: 51, mark: 5, q: 'Tesla made the …… claim that he was receiving radio communications from Mars. (very surprising)', options: ['fulfilled', 'justified', 'serious', 'astonishing'], answer: 3, tr: "قدم تيسلا الادعاء المذهل بأنه كان يتلقى اتصالات لاسلكية من المريخ.", why: 'كتاب الأنشطة ص 51 (Key Words): «astonishing: very surprising/ difficult to believe».' },
        { kind: 'mcq', page: 51, mark: 5, q: 'The large system of stars in outer space is called the …… .', options: ['galaxy', 'civilization', 'planet', 'press'], answer: 0, tr: "معنى الكلمة galaxy: مجرة، أي النظام النجمي الكبير في الفضاء الخارجي.", why: 'كتاب الأنشطة ص 51 (Key Words): «galaxy: the large system of stars in outer space».' },
        { kind: 'mcq', page: 51, mark: 5, q: 'Everything that exists (planets, stars, space, etc.) is called the …… .', options: ['galaxy', 'universe', 'solar system', 'civilization'], answer: 1, tr: "معنى الكلمة universe: الكون، أي كل ما هو موجود (الكواكب والنجوم والفضاء وما إلى ذلك).", why: 'كتاب الأنشطة ص 51 (Key Words): «universe: everything that exists (planets, stars, space, etc.)».' },
        { kind: 'mcq', page: 52, mark: 5, q: 'The opposite of "familiar" is …… .', options: ['serious', 'clear', 'strange', 'possible'], answer: 2, tr: "عكس كلمة familiar (مألوف) هو strange (غريب).", why: 'كتاب الأنشطة ص 52 (Vocabulary): familiar ↔ strange («as many strange ways to communicate»).' },
        { kind: 'mcq', page: 52, mark: 5, q: 'The opposite of "silly" is …… .', options: ['strange', 'early', 'clear', 'serious'], answer: 3, tr: "عكس كلمة silly (سخيف) هو serious (جدي).", why: 'كتاب الأنشطة ص 52 (Vocabulary): silly ↔ serious («much serious interest from scientists»).' },
        // القواعد: المبني للمجهول (كتاب الطالب ص 69، كتاب الأنشطة ص 52 – 54)
        { kind: 'mcq', page: 69, mark: 5, q: 'This poem …… by Nizar Qabani.', options: ['was written', 'wrote', 'was writing', 'has written'], answer: 0, tr: "كتبت هذه القصيدة من قبل نزار قباني.", why: 'كتاب الطالب ص 69 (Grammar B2): «This poem was written by Nizar Qabani.» — مجهول الماضي البسيط: was/were + V3.' },
        { kind: 'mcq', page: 69, mark: 5, q: 'Our house …… now.', options: ['is decorating', 'is being decorated', 'was decorated', 'decorates'], answer: 1, tr: "يتم تزيين بيتنا الآن.", why: 'كتاب الطالب ص 69 (Grammar B3): «Our house is being decorated now.» — مجهول المضارع المستمر: am/is/are + being + V3.' },
        { kind: 'mcq', page: 69, mark: 5, q: 'The dam …… before 1963.', options: ["hadn't built", "wasn't building", "hadn't been built", "hasn't built"], answer: 2, tr: "لم يكن السد قد بني قبل عام 1963.", why: "كتاب الطالب ص 69 (Grammar B5): «The dam hadn't been built before 1963.» — مجهول الماضي التام: had + been + V3." },
        { kind: 'mcq', page: 69, mark: 5, q: 'I …… by the manager not to receive guests.', options: ['warned', 'was warning', 'am warning', 'was warned'], answer: 3, tr: "حذرني المدير من استقبال الضيوف.", why: 'كتاب الطالب ص 69 (Grammar B4): «I was warned by the manager not to receive guests.»' },
        { kind: 'mcq', page: 53, mark: 5, q: 'A lot of coffee …… in Brazil.', options: ['is grown', 'are grown', 'is growed', 'growing'], answer: 0, tr: "تتم زراعة الكثير من القهوة في البرازيل.", why: 'كتاب الأنشطة ص 53 (Grammar A1): «A lot of coffee is grown in Brazil.» — مجهول المضارع البسيط: am/is/are + V3؛ و coffee اسم غير معدود فنستخدم is، والتصريف الثالث من grow هو grown.' },
        { kind: 'mcq', page: 53, mark: 5, q: 'The first modern Olympic Games …… in 1896.', options: ['held', 'were held', 'are being held', 'have held'], answer: 1, tr: "أقيمت أول ألعاب أولمبية حديثة في عام 1896.", why: 'كتاب الأنشطة ص 53 (Grammar A5): «The first modern Olympic Games were held in 1896.»' },
        { kind: 'mcq', page: 54, mark: 5, q: 'Papers …… from all the students at this moment.', options: ['were taken', 'are taking', 'are being taken', 'have taken'], answer: 2, tr: "يتم أخذ الأوراق من جميع الطلاب في هذه اللحظة.", why: 'كتاب الأنشطة ص 54 (Grammar A6): «Papers are being taken from all the students at this moment.» — at this moment = مضارع مستمر.' },
        { kind: 'mcq', page: 54, mark: 5, q: 'When we reached the airport, we found that all the flights …… due to the storm.', options: ['have cancelled', 'were cancelling', 'are cancelled', 'had been cancelled'], answer: 3, tr: "عندما وصلنا إلى المطار، وجدنا أن جميع الرحلات كانت قد ألغيت بسبب العاصفة.", why: 'كتاب الأنشطة ص 54 (Grammar A7): «…all the flights had been cancelled due to the storm.» — حدث قبل حدث بالماضي: had + been + V3.' },
        { kind: 'mcq', page: 54, mark: 5, q: 'My laptop …… when the teacher asked about the project.', options: ['was being fixed', 'is being fixed', 'was fixing', 'has been fixed'], answer: 0, tr: "كان حاسوبي المحمول قيد الإصلاح عندما سأل المعلم عن المشروع.", why: 'كتاب الأنشطة ص 54 (Grammar A8): «My laptop was being fixed when the teacher asked about the project.» — مجهول الماضي المستمر: was/were + being + V3.' },
        { kind: 'mcq', page: 54, mark: 5, q: 'He …… a book for his birthday.', options: ['was gave', 'was given', 'was give', 'has give'], answer: 1, tr: "أعطي كتابا في عيد ميلاده.", why: 'كتاب الأنشطة ص 54 (Grammar A10): «He was given a book for his birthday.» — مجهول الماضي البسيط: was + التصريف الثالث given (give – gave – given).' },
        // حروف الجر (كتاب الطالب ص 69)
        { kind: 'mcq', page: 69, mark: 5, q: 'You should be positive and capable …… inspiring others.', options: ['in', 'to', 'of', 'about'], answer: 2, tr: "يجب أن تكون إيجابيا وقادرا على إلهام الآخرين.", why: 'كتاب الطالب ص 69 (Vocabulary 1): «capable of inspiring others».' },
        { kind: 'mcq', page: 69, mark: 5, q: 'Trust can be destroyed …… no time.', options: ['of', 'to', 'on', 'in'], answer: 3, tr: "يمكن تدمير الثقة في لمح البصر.", why: 'كتاب الطالب ص 69 (Vocabulary 2): «Trust can be destroyed in no time.»' },
        { kind: 'mcq', page: 69, mark: 5, q: 'Show your family that you care …… them.', options: ['about', 'of', 'in', 'to'], answer: 0, tr: "أظهر لعائلتك أنك تهتم بهم.", why: 'كتاب الطالب ص 69 (Vocabulary 5): «Show your family that you care about them.»' },
        { kind: 'mcq', page: 69, mark: 5, q: "Don't make fun …… people.", options: ['about', 'of', 'to', 'in'], answer: 1, tr: "لا تسخر من الناس.", why: "كتاب الطالب ص 69 (Vocabulary 4): «Don't make fun of people.»" },
        // الأصوات /ɒ/ و /ɔː/ (كتاب الطالب ص 69 – 70)
        { kind: 'mcq', page: 70, mark: 5, q: 'The word which has a different vowel sound is …… .', options: ['box', 'spot', 'torn', 'clock'], answer: 2, why: 'كتاب الطالب ص 70: torn = /ɔː/؛ box, spot, clock = /ɒ/.' },
        { kind: 'mcq', page: 70, mark: 5, q: 'The word which has a different vowel sound is …… .', options: ['born', 'horn', 'torch', 'lock'], answer: 3, why: 'كتاب الطالب ص 70: lock = /ɒ/؛ born, horn, torch = /ɔː/.' },
        { kind: 'mcq', page: 70, mark: 5, q: 'The word which has a long vowel sound is …… .', options: ['cord', 'rob', 'dock', 'lost'], answer: 0, why: 'كتاب الطالب ص 70: cord = /ɔː/ (طويل)؛ rob, dock, lost = /ɒ/ (قصير).' },
        { kind: 'mcq', page: 69, mark: 5, q: 'The word which has a long vowel sound is …… .', options: ['pot', 'shot', 'fox', 'forks'], answer: 3, why: 'كتاب الطالب ص 69 (الجدول): forks = /ɔː/؛ pot, shot, fox = /ɒ/.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: '',
      page: '68 – 70',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 70, mark: 10, q: 'Reporter: ……………\nFred: My children speak to their grandparents [every week] on Skype.', points: [P('How often do your children speak to their grandparents on Skype?', 'how often do your children speak to their grandparents', 'how often do your children speak')], tr: "يتحدث أطفالي مع أجدادهم عبر سكايب كل أسبوع. ← كم مرة يتحدث أطفالك مع أجدادهم عبر سكايب؟", why: 'كتاب الطالب ص 70 (الاستماع): «My children still speak to their grandparents every week on Skype.» — every week ← How often.' },
        { kind: 'recall', ask: 'answer', page: 70, mark: 10, q: 'Reporter: ……………\nJamal: I went to school [in France].', points: [P('Where did you go to school?', 'where did you go to school')], tr: "ذهبت إلى المدرسة في فرنسا. ← أين ذهبت إلى المدرسة؟", why: 'كتاب الطالب ص 70: «When I went to school in France…» — مكان ← Where + did (ماضي).' },
        { kind: 'recall', ask: 'answer', page: 70, mark: 10, q: 'Reporter: ……………\nJamal: Our post to Nigeria would take [3 months] to arrive.', points: [P('How long would your post to Nigeria take to arrive?', 'how long would your post to nigeria take', 'how long would your post take', 'how long would the post take')], tr: "كان بريدنا إلى نيجيريا يستغرق 3 أشهر ليصل. ← كم من الوقت كان يستغرق بريدك إلى نيجيريا ليصل؟", why: 'كتاب الطالب ص 70: «our post to Nigeria would take 3 months to arrive» — مدة ← How long.' },
        { kind: 'recall', ask: 'answer', page: 54, mark: 10, q: 'Anna: ……………\nPeter: I work [for a computer software company] in the city.', points: [P('Who do you work for?', 'who do you work for', 'where do you work', 'what company do you work for')], tr: "أعمل لدى شركة برمجيات حاسوب في المدينة. ← لمن تعمل؟", why: 'كتاب الأنشطة ص 54 (الاستماع): «I work for a computer software company in the city.»' },
        { kind: 'recall', ask: 'answer', page: 54, mark: 10, q: 'Peter: ……………\nAnna: I saw Cathy [last week].', points: [P('When did you see Cathy?', 'when did you see cathy', 'when did you see her')], tr: "رأيت كاثي الأسبوع الماضي. ← متى رأيت كاثي؟", why: 'كتاب الأنشطة ص 54: «I saw her last week in fact.» — زمن ← When + did.' },
        { kind: 'recall', ask: 'answer', page: 69, mark: 10, q: 'Ali: ……………\nHuda: This poem was written [by Nizar Qabani].', points: [P('Who was this poem written by?', 'who was this poem written by', 'who wrote this poem', 'by whom was this poem written', 'who was the poem written by')], tr: "كتبت هذه القصيدة من قبل نزار قباني. ← من كتب هذه القصيدة؟", why: 'كتاب الطالب ص 69: «This poem was written by Nizar Qabani.» — الفاعل بعد by ← Who … by? (مجهول)' },
        { kind: 'recall', ask: 'answer', page: 53, mark: 10, q: 'Sami: ……………\nRami: The first modern Olympic Games were held [in 1896].', points: [P('When were the first modern Olympic Games held?', 'when were the first modern olympic games held', 'when were the olympic games held')], tr: "أقيمت أول ألعاب أولمبية حديثة في عام 1896. ← متى أقيمت أول ألعاب أولمبية حديثة؟", why: 'كتاب الأنشطة ص 53: «The first modern Olympic Games were held in 1896.» — When + were + V3.' },
        { kind: 'recall', ask: 'answer', page: 53, mark: 10, q: 'Salma: ……………\nRuba: A lot of coffee is grown [in Brazil].', points: [P('Where is a lot of coffee grown?', 'where is a lot of coffee grown', 'where is coffee grown')], tr: "تتم زراعة الكثير من القهوة في البرازيل. ← أين تتم زراعة الكثير من القهوة؟", why: 'كتاب الأنشطة ص 53: «A lot of coffee is grown in Brazil.» — Where + is + V3.' },
        { kind: 'recall', ask: 'answer', page: 68, mark: 10, q: 'Lina: ……………\nHala: Trust takes [a long time] to be built.', points: [P('How long does trust take to be built?', 'how long does trust take to be built', 'how long does trust take')], tr: "يستغرق بناء الثقة وقتا طويلا. ← كم من الوقت يستغرق بناء الثقة؟", why: 'كتاب الطالب ص 68: «Trust takes a long time to be built» — How long + does (مضارع بسيط).' },
        { kind: 'recall', ask: 'answer', page: 53, mark: 10, q: 'Mother: ……………\nRana: [Yes], the dinner has been prepared.', points: [P('Has the dinner been prepared?', 'has the dinner been prepared', 'has dinner been prepared')], tr: "نعم، لقد تم تحضير العشاء. ← هل تم تحضير العشاء؟", why: 'كتاب الأنشطة ص 53 (جدول المجهول): «The dinner has been prepared.» — Yes ← سؤال نعم/لا: نقدّم has.' },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: '',
      page: '53 – 69',
      hint: '',
      items: [
        { kind: 'mcq', page: 53, mark: 5, exam: { year: 2022 }, q: 'Ahmad (a) usually visits (b) our (c) on holiday (d) .', options: ['a', 'b', 'c', 'd'], answer: 1, tr: "يزورنا أحمد عادة في العطلة.", why: 'كتاب الأنشطة ص 53 (Subject / object pronouns): «We | us» — بعد الفعل visits بدنا ضمير مفعول: our ← us («Ahmad usually visits us on holiday.»)؛ our صفة ملكية لازم يجي بعدها اسم.' },
        { kind: 'mcq', page: 69, mark: 5, q: 'This poem (a) was (b) wrote (c) by (d) Nizar Qabani.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: "كتبت هذه القصيدة من قبل نزار قباني.", why: 'كتاب الطالب ص 69: «This poem was written by Nizar Qabani.» — wrote ← written (المجهول: was + V3).' },
        { kind: 'mcq', page: 69, mark: 5, q: 'Our house (a) is (b) being (c) decorate (d) now.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: "يتم تزيين بيتنا الآن.", why: 'كتاب الطالب ص 69: «Our house is being decorated now.» — decorate ← decorated.' },
        { kind: 'mcq', page: 53, mark: 5, q: 'Laws of motion (a) was (b) discovered (c) by (d) Newton.', options: ['a', 'b', 'c', 'd'], answer: 0, tr: "اكتشفت قوانين الحركة من قبل نيوتن.", why: 'كتاب الأنشطة ص 53: «Laws of motion were discovered by Newton.» — Laws جمع ← were.' },
        { kind: 'mcq', page: 53, mark: 5, q: 'Many electronic goods (a) are (b) make (c) in (d) Japan.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: "تصنع الكثير من الأجهزة الإلكترونية في اليابان.", why: 'كتاب الأنشطة ص 53: «Many electronic goods are made in Japan.» — make ← made (V3).' },
        { kind: 'mcq', page: 53, mark: 5, q: 'Their cars (a) were (b) been (c) washed while they (d) were shopping in the mall.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: "كانت سياراتهم تغسل بينما كانوا يتسوقون في المركز التجاري.", why: 'كتاب الأنشطة ص 53: «Their cars were being washed while they were shopping in the mall.» — been ← being (مجهول الماضي المستمر).' },
        { kind: 'mcq', page: 69, mark: 5, q: 'You should be positive (a) and capable (b) in (c) inspiring (d) others.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: "يجب أن تكون إيجابيا وقادرا على إلهام الآخرين.", why: 'كتاب الطالب ص 69: «You should be positive and capable of inspiring others.» — in ← of.' },
        { kind: 'mcq', page: 69, mark: 5, q: "Show your (a) family (b) that you (c) care (d) of them.", options: ['a', 'b', 'c', 'd'], answer: 3, tr: "أظهر لعائلتك أنك تهتم بهم.", why: 'كتاب الطالب ص 69: «Show your family that you care about them.» — of ← about.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: '',
      page: '71',
      hint: '',
      items: [
        {
          kind: 'recall',
          tr: "اكتب فقرة من 50 كلمة عن \"البقاء على تواصل كمغترب\": كيف تبقى على تواصل مع الأشخاص الموجودين في الخارج؟ كيف تبقى على تواصل وأنت مغترب؟",
          ask: 'answer',
          page: 71,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Keeping in touch as an emigrant":\n- How do you keep in touch with people who are abroad?\n- How do you keep in touch as an emigrant?',
          points: [
            P('Keeping in touch with people abroad is easy today.', 'keep in touch', 'abroad'),
            P('I call them online and send simple messages.', 'call', 'messages'),
            P('I use video calls to see their faces.', 'video call', 'faces'),
            P('I also share photos and short voice notes.', 'photos', 'voice notes'),
            P('As an emigrant I stay connected by joining family groups and talking every week.', 'family groups', 'every week', 'connected'),
            P('This helps me feel close to home.', 'close to home', 'feel close'),
          ],
          why: 'كتاب الطالب ص 71 (Writing: Keeping in Touch as an Emigrant): «Facebook and email mean that grandparents, family and friends can see the most up-to-date family photographs and events and stay in touch with them.»',
        },
        {
          kind: 'recall',
          tr: "تخيل أن لديك صديقا يعيش على كوكب آخر. اكتب له رسالة بريد إلكتروني تخبره فيها عن حياتك على الأرض: ما الأشياء التي تود ذكرها؟ ما التكنولوجيا التي وصل إليها الناس على الأرض؟ عم تود أن تسأله؟",
          ask: 'answer',
          page: 55,
          mark: 40,
          need: 3,
          q: 'Imagine you have a friend living on another planet. Write an email to tell him/her about your life on Earth:\n- What things would you like to mention?\n- What technology have people on Earth reached?\n- What would you like to ask him about?',
          points: [
            P('Hi my friend, I hope you are doing well on your planet.', 'hope you are', 'your planet'),
            P('I want to tell you about my life on Earth.', 'life on earth', 'tell you about'),
            P('Our planet is full of nature, oceans, and different animals.', 'nature', 'oceans', 'animals'),
            P('People here use advanced technology like smartphones, robots, and fast airplanes.', 'technology', 'smartphones', 'robots'),
            P('We can talk to anyone in seconds.', 'in seconds', 'talk to anyone'),
            P('I want to know about your daily life, your planet\'s weather, and the technology you use. Write back soon.', 'daily life', 'weather', 'write back'),
          ],
          why: 'كتاب الأنشطة ص 55 (Writing): «Imagine you have a friend living on another planet. Write an email to tell him/her about your life on Earth.» — شكل الإيميل: To / From / Hi, I\'m writing to tell you about … / I miss you so much / See you soon.',
        },
        {
          kind: 'recall',
          tr: "اكتب فقرة من 50 كلمة عن \"شخص أثر في حياتك بشكل إيجابي\": من هو أو هي؟ كيف ساعدك؟ ما شعورك تجاهه؟",
          ask: 'answer',
          page: 67,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "A person who affected your life positively":\n- Who is he/she?\n- How did he/she help you?\n- How do you feel about him/her?',
          points: [
            P('My mother is the person who affected my life positively.', 'affected my life', 'positively'),
            P('She showed me she cared about me with small acts of kindness.', 'cared about', 'kindness'),
            P('She always kept her promises and never criticised me in a negative way.', 'promises', 'never criticised'),
            P('She was an active listener when I talked about my problems.', 'active listener', 'listen'),
            P('She inspired me to work hard and help other people.', 'inspired', 'work hard'),
            P('I feel happy and fulfilled because of her.', 'fulfilled', 'happy'),
          ],
          why: 'كتاب الطالب ص 67 (Speaking): «Name a person who affected your life positively. How did s/he help you?» — والفقرة بتستعمل نصائح نص ص 68 (show people you care, keep your promises, be an active listener).',
        },
      ],
    },
  ],
}
