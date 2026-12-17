import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 9 «Stay Positive» (الموديول 5 «Values & Time»)، كتاب الطالب ص 55 – 59، كتاب الأنشطة ص 42 – 46.
// المرجع: research/english-grade9/notes/u-9.md (الكتابين + الدليل)، ومواضيع الكتابة من _مواضيع تاسع.pdf.
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات وقواعد وأحرف جر وأفعال شاذة)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// القاعدة: Relative pronouns and relative clauses. ما في قسم أصوات بهالوحدة (فما في أسئلة أصوات).
export const eng_9: LessonContent = {
  id: 'eng-9',
  title: 'Stay Positive',
  pages: '55 – 59',
  unitKey: 'eng-5',
  rules: { page: '58', lines: [] },
  sections: [
    // ───────────── A: read + choose ─────────────
    {
      q: 1,
      title: '',
      page: '57',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 57,
          exam: { year: 2022, q: 'استثنائية' },
          why: 'كتاب الطالب ص 57: Reading «Who Deserves the Award?» (نفس نص الدورة الاستثنائية 2022، مع تعديل).',
          q: 'Meriam was a teacher who wanted to motivate her students and make them do their best in the exam. So, she told them that she would give a simple gift to the one whose marks are excellent. Children rejoiced over this challenge and they all started writing diligently. The teacher was surprised to find that everyone had a full mark. The teacher was confused about who would deserve the prize and thought of a suitable solution with her students. The students\' opinion was that each of them would write his/her name on a folded paper and puts it in a box from which the teacher would pick one to reveal the winner. Indeed, the teacher pulled a paper in front of all students and read the child\'s name [Nada], and said: "you are the owner of the award." With joy and tears in her eyes, Nada came forward where the shoes were. She thanked everyone for the wonderful gift which came on time.',
          tr: 'كانت مريم معلمة أرادت تحفيز طلابها وجعلهم يبذلون قصارى جهدهم في الامتحان. لذلك، أخبرتهم أنها ستقدم هدية بسيطة لمن تكون علاماته ممتازة. ابتهج الأطفال بهذا التحدي وبدأوا جميعاً في الكتابة بجد. تفاجأت المعلمة عندما وجدت أن لدى كل شخص علامة كاملة. كانت المعلمة محتارة بشأن من يستحق الجائزة وفكرت في حل مناسب مع طلابها. كان رأي الطلاب أن كل واحد منهم سيكتب اسمه/اسمها على ورقة مطوية ويضعها في صندوق تختار المعلمة منه واحدة لتكشف اسم الفائز. وبالفعل، سحبت المعلمة ورقة أمام جميع الطلاب وقرأت اسم الطفلة [ندى]، وقالت: «أنت صاحبة الجائزة». بفرح ودموع في عينيها، تقدمت ندى حيث كان الحذاء. وشكرت الجميع على الهدية الرائعة التي جاءت في وقتها.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The teacher decided to give a present to her students to ……………. them.', choices: ['encourage', 'challenge', 'frustrate', 'manage'], answer: 0, mark: 10, why: 'كتاب الطالب ص 57: "Mariam was a teacher who wanted to motivate her students and make them do their best in the exam." — motivate = encourage.', tr: 'قررت المعلمة أن تعطي هدية لطلابها كي …… هم.' },
                { q: 'The teacher was astonished because all the students had ……………..', choices: ['the same results', 'low marks', 'a simple gift', 'a new project'], answer: 0, mark: 10, why: 'كتاب الطالب ص 57: "the teacher was surprised to find that everyone had a full mark." — كلهم أخدوا العلامة التامة = نفس النتيجة.', tr: 'اندهشت المعلمة لأن جميع الطلاب حصلوا على ……' },
                { q: 'The students started writing carefully because ……….', choices: ['they needed a new pair of shoes.', 'they liked the challenge.', 'their parents asked them to do that', 'they were forced to do that'], answer: 1, mark: 10, why: 'كتاب الطالب ص 57: "Children rejoiced over this challenge and they all started writing diligently."', tr: 'بدأ الطلاب الكتابة بعناية لأن ……' },
                { q: '…..…….. suggested the idea for choosing the winner.', choices: ['Nada\'s neighbour', 'Nada\'s herself', 'Nada\'s parents', 'Nada\'s classmates'], answer: 3, mark: 10, why: 'كتاب الطالب ص 57: "The students\' opinion was that each of them would write his/her name on a folded paper and put it in a box" — الفكرة من زملاء ندى بالصف.', tr: '…… اقترح فكرة اختيار الفائز.' },
                { q: 'Nada felt ……….….. when she got the gift.', choices: ['confused', 'sad', 'excited', 'worried'], answer: 2, mark: 10, why: 'كتاب الطالب ص 57: "With joy and tears in her eyes, Nada came forward where the shoes were." — دموع الفرح = متحمسة ومبسوطة.', tr: 'شعرت ندى بأنها …… عندما حصلت على الهدية.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          q: 'Mariam was a teacher who wanted to motivate her students and make them do their best in the exam. So, she told them that she would give a gift, which was a new pair of shoes, to the one whose marks would be excellent. Children rejoiced over this challenge and they all started writing diligently. After collecting the papers, the teacher was surprised to find that everyone had a full mark.\nThe teacher thought of a suitable solution with her students. The students\' opinion was that each of them would write his/her name on a folded paper and put it in a box from which the teacher would pick one.\nIndeed, the teacher picked a paper in front of all students and read the child\'s name "Nada", and said: "you are the owner of the award". With joy and tears in her eyes, Nada came forward where the shoes were. She thanked everyone for this wonderful gift. Her parents couldn\'t afford to buy her new shoes because of their extreme poverty.\nThe teacher returned home crying and told her husband what had happened. She said: "When I opened the rest of the papers, I found that all the students had written the same name "Nada"."',
          tr: 'كانت مريم معلمة أرادت تحفيز طلابها وجعلهم يبذلون قصارى جهدهم في الامتحان. لذلك، أخبرتهم أنها ستقدم هدية، وهي زوج جديد من الأحذية، لمن ستكون علاماته ممتازة. ابتهج الأطفال بهذا التحدي وبدأوا جميعاً في الكتابة بجد. بعد جمع الأوراق، تفاجأت المعلمة عندما وجدت أن لدى كل شخص علامة كاملة.\nفكرت المعلمة في حل مناسب مع طلابها. كان رأي الطلاب أن كل واحد منهم سيكتب اسمه/اسمها على ورقة مطوية ويضعها في صندوق تختار المعلمة منه واحدة.\nوبالفعل، اختارت المعلمة ورقة أمام جميع الطلاب وقرأت اسم الطفلة «ندى»، وقالت: «أنت صاحبة الجائزة». بفرح ودموع في عينيها، تقدمت ندى حيث كان الحذاء. وشكرت الجميع على هذه الهدية الرائعة. لم يستطع والداها تحمل كلفة شراء حذاء جديد لها بسبب فقرهما الشديد.\nعادت المعلمة إلى المنزل وهي تبكي وأخبرت زوجها بما حدث. قالت: «عندما فتحت باقي الأوراق، وجدت أن جميع الطلاب كتبوا نفس الاسم: ندى».',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Mariam promised to give a gift to the student …', choices: ['who was the politest', 'whose marks would be excellent', 'who was the poorest', 'who wrote the fastest'], answer: 1, mark: 10, why: 'كتاب الطالب ص 57: "she would give a gift, which was a new pair of shoes, to the one whose marks would be excellent."', tr: 'وعدت مريم بإعطاء هدية للطالب ……' },
                { q: 'The gift was …', choices: ['a series of stories', 'a new bag', 'a new pair of shoes', 'a full mark'], answer: 2, mark: 10, why: 'كتاب الطالب ص 57: "a gift, which was a new pair of shoes".', tr: 'كانت الهدية ……' },
                { q: 'The teacher was surprised because …', choices: ['nobody passed the exam', 'everyone had a full mark', 'the students were late', 'Nada was absent'], answer: 1, mark: 10, why: 'كتاب الطالب ص 57: "the teacher was surprised to find that everyone had a full mark."', tr: 'تفاجأت المعلمة لأن ……' },
                { q: 'Nada\'s parents couldn\'t buy her new shoes because of their …', choices: ['extreme poverty', 'work', 'illness', 'travel'], answer: 0, mark: 10, why: 'كتاب الطالب ص 57: "Her parents couldn\'t afford to buy her new shoes because of their extreme poverty."', tr: 'لم يستطع والدا ندى شراء حذاء جديد لها بسبب ……' },
                { q: 'When the teacher opened the rest of the papers, she found …', choices: ['her own name', 'different names', 'no names', 'the same name "Nada"'], answer: 3, mark: 10, why: 'كتاب الطالب ص 57: "I found that all the students had written the same name "Nada"."', tr: 'عندما فتحت المعلمة باقي الأوراق، وجدت ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 42,
          q: 'Suzan is an orphan whose father died when she was a baby. Before his death, he had a strong will of taking care of Suzan and encouraging her to study hard.\nSuzan is sure that life is difficult when you cannot have what you want. But she has learnt from her mother to fight till the end. She always says: "when we don\'t have what we like, we must like what we have".\nSuzan, who is now 15 years old, works hard to achieve her dreams. She loves reading so she spends her free time in the school library reading about her country\'s history and social studies.\nShe shares her skills, talents, and abilities with others. On holidays she participates in the social activities of her city and looks for ways to make her community a better place to live in. She also urges people of her age to work for welfare services.',
          tr: 'سوزان يتيمة مات والدها وهي طفلة. قبل وفاته، كانت لديه رغبة قوية في رعاية سوزان وتشجيعها على الدراسة الجادة.\nسوزان متأكدة من أن الحياة صعبة عندما لا تستطيع الحصول على ما تريد. لكنها تعلمت من والدتها أن تكافح حتى النهاية. إنها تقول دائماً: «عندما لا يكون لدينا ما نحب، يجب أن نحب ما لدينا».\nسوزان، البالغة من العمر الآن 15 عاماً، تعمل جاهدة لتحقيق أحلامها. تحب القراءة لذلك تقضي وقت فراغها في مكتبة المدرسة تقرأ عن تاريخ بلدها والدراسات الاجتماعية.\nتشارك مهاراتها ومواهبها وقدراتها مع الآخرين. في الإجازات تشارك في الأنشطة الاجتماعية لمدينتها وتبحث عن طرق لجعل مجتمعها مكاناً أفضل للعيش فيه. كما تحث الأشخاص في سنها على العمل في خدمات الرعاية الاجتماعية.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Suzan is an orphan because …', choices: ['her mother left her', 'her father died when she was a baby', 'she lives alone', 'her parents travelled'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 42: "Suzan is an orphan whose father died when she was a baby."', tr: 'سوزان يتيمة لأن ……' },
                { q: 'Suzan\'s motto is: "when we don\'t have what we like, …"', choices: ['we must fight others', 'we must work for money', 'we must like what we have', 'we must ask for help'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 42: "when we don\'t have what we like, we must like what we have".', tr: 'شعار سوزان هو: «عندما لا يكون لدينا ما نحب، ……»' },
                { q: 'Suzan spends her free time …', choices: ['in the school library', 'in the park', 'at the cinema', 'playing games'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 42: "she spends her free time in the school library reading about her country\'s history and social studies."', tr: 'تقضي سوزان وقت فراغها ……' },
                { q: 'Suzan is now … years old.', choices: ['13', '14', '15', '16'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 42: "Suzan, who is now 15 years old, works hard to achieve her dreams."', tr: 'عمر سوزان الآن …… عاماً.' },
                { q: 'On holidays, Suzan looks for ways to …', choices: ['travel abroad', 'make her community a better place to live in', 'earn money', 'visit her friends'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 42: "On holidays she participates in the social activities of her city and looks for ways to make her community a better place to live in."', tr: 'في الإجازات، تبحث سوزان عن طرق لـ ……' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: read + true/false ─────────────
    {
      q: 2,
      title: '',
      page: '59',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 59,
          q: 'A young girl used to sit on her wheeled-chair besides the window of her bedroom watching whatever going round in the neighbourhood outside her house. She always watched that boy who used to deliver newspapers in the area.\nOne day she noticed that the boy was sweating, he seemed very weak and it was clear he was hungry. When he reached the girl\'s house, he asked for a glass of water, but seeing his poor state, the girl came back with a glass of milk. The boy asked how much he owed her for the milk, but with a smile that showed the beauty of an unforgettable dimple on her cheek, she refused payment.\nDays passed and few years later, the girl, who was now a grown woman, fell sick. She visited many doctors but they all told her that her medical situation is difficult and costs a lot of money to be cured.\nThe doctor spent months treating her until she was finally cured. When the hospital handed her the bill, it read, \'Paid in full, with a glass of milk.\'',
          tr: 'اعتادت فتاة صغيرة أن تجلس على كرسيها المتحرك بجانب نافذة غرفة نومها تراقب كل ما يجري في الحي خارج منزلها. كانت دائماً تراقب ذلك الصبي الذي اعتاد توزيع الصحف في المنطقة.\nفي أحد الأيام لاحظت أن الصبي كان يتصبب عرقاً، وبدا ضعيفاً جداً وكان واضحاً أنه جائع. عندما وصل إلى منزل الفتاة، طلب كأساً من الماء، لكن عندما رأت الفتاة حالته السيئة، عادت بكأس من الحليب. سأل الصبي كم يدين لها مقابل الحليب، لكنها رفضت أخذ المال بابتسامة أظهرت جمال غمازة لا تُنسى على خدها.\nمرت الأيام وبعد بضع سنوات، مرضت الفتاة التي أصبحت الآن امرأة ناضجة. زارت أطباء كثيرين لكنهم جميعاً أخبروها أن حالتها الطبية صعبة وأن علاجها يكلف الكثير من المال.\nقضى الطبيب أشهراً في علاجها حتى شُفيت أخيراً. عندما سلّمها المستشفى الفاتورة، كان مكتوباً فيها: «مدفوعة بالكامل، بكأس من الحليب».',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The boy spent his days delivering letters.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 59 (نص الاستماع، الدليل ص 69): "that boy who used to deliver newspapers in the area." — جرايد مو رسائل.', tr: 'قضى الصبي أيامه في توزيع الرسائل.' },
                { q: 'The boy asked the girl for some food.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 59 (الدليل ص 69): "he asked for a glass of water".', tr: 'طلب الصبي من الفتاة بعض الطعام.' },
                { q: 'Doctors told the girl that her medical situation would cost a lot of money.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 59 (الدليل ص 69): "they all told her that her medical situation is difficult and costs a lot of money to be cured."', tr: 'أخبر الأطباء الفتاة أن حالتها الطبية ستكلف الكثير من المال.' },
                { q: 'The girl accepted payment for the milk.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 59 (الدليل ص 69): "she refused payment."', tr: 'قبلت الفتاة أخذ المال مقابل الحليب.' },
                { q: 'The doctor spent months treating her.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 59 (الدليل ص 69): "The doctor spent months treating her until she was finally cured."', tr: 'قضى الطبيب أشهراً في علاجها.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 57,
          q: 'Mariam was a teacher who wanted to motivate her students and make them do their best in the exam. So, she told them that she would give a gift, which was a new pair of shoes, to the one whose marks would be excellent. Children rejoiced over this challenge and they all started writing diligently.\nWho would get the gift? she thought. The teacher thanked everyone for their effort but she was confused about who would deserve the award as everyone had got the full mark.\nIndeed, the teacher picked a paper in front of all students and read the child\'s name "Nada", and said: "you are the owner of the award". With joy and tears in her eyes, Nada came forward where the shoes were. Her parents couldn\'t afford to buy her new shoes because of their extreme poverty.\nThe teacher returned home crying and told her husband what had happened.',
          tr: 'كانت مريم معلمة أرادت تحفيز طلابها وجعلهم يبذلون قصارى جهدهم في الامتحان. لذلك، أخبرتهم أنها ستقدم هدية، وهي زوج جديد من الأحذية، لمن ستكون علاماته ممتازة. ابتهج الأطفال بهذا التحدي وبدأوا جميعاً في الكتابة بجد.\nمن سيحصل على الهدية؟ فكرت. شكرت المعلمة الجميع على جهدهم لكنها كانت محتارة بشأن من يستحق الجائزة حيث حصل الجميع على العلامة الكاملة.\nوبالفعل، اختارت المعلمة ورقة أمام جميع الطلاب وقرأت اسم الطفلة «ندى»، وقالت: «أنت صاحبة الجائزة». بفرح ودموع في عينيها، تقدمت ندى حيث كان الحذاء. لم يستطع والداها تحمل كلفة شراء حذاء جديد لها بسبب فقرهما الشديد.\nعادت المعلمة إلى المنزل وهي تبكي وأخبرت زوجها بما حدث.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Mariam was the headteacher of the school.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 57: "Mariam was a teacher who wanted to motivate her students".', tr: 'كانت مريم مديرة المدرسة.' },
                { q: 'The children were happy with the challenge.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 57: "Children rejoiced over this challenge".', tr: 'كان الأطفال سعداء بالتحدي.' },
                { q: 'The teacher was confused because everyone had got the full mark.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 57: "she was confused about who would deserve the award as everyone had got the full mark."', tr: 'كانت المعلمة محتارة لأن الجميع حصلوا على العلامة الكاملة.' },
                { q: 'Nada\'s parents were rich.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 57: "Her parents couldn\'t afford to buy her new shoes because of their extreme poverty."', tr: 'كان والدا ندى أغنياء.' },
                { q: 'The teacher returned home laughing.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 57: "The teacher returned home crying and told her husband what had happened."', tr: 'عادت المعلمة إلى المنزل وهي تضحك.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 42,
          q: 'Suzan is an orphan whose father died when she was a baby. Before his death, he had a strong will of taking care of Suzan and encouraging her to study hard.\nAfter her husband\'s death, the mother worked hard to make her daughter feel comfortable and tried to afford her all what she needed.\nAt night, before they sleep, the mother tells Suzan how much it is important to be a responsible citizen who respects the principles of the country. She encourages her daughter to be a productive member of society and a person who makes a positive contribution to the nation. She tells her that she must understand her legal rights as well as her duties.\nOn holidays she participates in the social activities of her city and looks for ways to make her community a better place to live in.',
          tr: 'سوزان يتيمة مات والدها وهي طفلة. قبل وفاته، كانت لديه رغبة قوية في رعاية سوزان وتشجيعها على الدراسة الجادة.\nبعد وفاة زوجها، عملت الأم بجد لجعل ابنتها تشعر بالراحة وحاولت أن توفر لها كل ما تحتاجه.\nفي الليل، قبل أن تناما، تخبر الأم سوزان بمدى أهمية أن تكون مواطنة مسؤولة تحترم مبادئ الدولة. تشجع ابنتها على أن تكون عضواً منتجاً في المجتمع وشخصاً يقدم مساهمة إيجابية للأمة. تقول لها إنه يجب أن تفهم حقوقها القانونية وكذلك واجباتها.\nفي الإجازات تشارك في الأنشطة الاجتماعية لمدينتها وتبحث عن طرق لجعل مجتمعها مكاناً أفضل للعيش فيه.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Suzan\'s mother died when Suzan was a baby.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 42: "Suzan is an orphan whose father died when she was a baby."', tr: 'ماتت والدة سوزان عندما كانت سوزان طفلة.' },
                { q: 'Suzan\'s father wanted her to study hard.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 42: "he had a strong will of taking care of Suzan and encouraging her to study hard."', tr: 'أراد والد سوزان أن تدرس بجد.' },
                { q: 'The mother worked hard to make her daughter feel comfortable.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 42: "the mother worked hard to make her daughter feel comfortable".', tr: 'عملت الأم بجد لتجعل ابنتها تشعر بالراحة.' },
                { q: 'The mother tells Suzan that she must understand only her duties.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 42: "she must understand her legal rights as well as her duties."', tr: 'تخبر الأم سوزان أنه يجب أن تفهم واجباتها فقط.' },
                { q: 'Suzan participates in the social activities of her city on holidays.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 42: "On holidays she participates in the social activities of her city".', tr: 'تشارك سوزان في الأنشطة الاجتماعية لمدينتها في الإجازات.' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: choose (vocabulary, grammar, prepositions, irregular verbs) ─────────────
    {
      q: 3,
      title: '',
      page: '57 – 58',
      hint: '',
      items: [
        // official past-paper items
        { kind: 'mcq', page: 58, mark: 5, exam: { year: 2022 }, q: 'Bilal teaches in the school…. we all studied.', options: ['who', 'where', 'when', 'which'], answer: 1, why: 'كتاب الطالب ص 58: "My sister teaches in a school where we all studied." — where للمكان (كتاب الأنشطة ص 44: "where: for place").', tr: 'يدرّس بلال في المدرسة التي درسنا فيها جميعاً.' },
        { kind: 'mcq', page: 44, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'The pen, …… is under the table, is mine.', options: ['who', 'whose', 'where', 'which'], answer: 3, why: 'كتاب الأنشطة ص 44: "which: for animals and things" — القلم شي، فـ which.', tr: 'القلم، الذي تحت الطاولة، لي.' },
        { kind: 'mcq', page: 44, mark: 5, exam: { year: 2023 }, q: 'The parents….. we interviewed were all involved in education.', options: ['whose', 'which', 'where', 'whom'], answer: 3, why: 'كتاب الأنشطة ص 44: "whom: for people in the objective case — The parents whom we interviewed were all involved in education."', tr: 'الآباء الذين قابلناهم كانوا جميعاً يعملون في التعليم.' },
        { kind: 'mcq', page: 44, mark: 5, exam: { year: 2024 }, q: 'My sister bought me a present, ….. was a ring.', options: ['whose', 'which', 'who', 'whom'], answer: 1, why: 'كتاب الأنشطة ص 44: "which: for animals and things" — الهدية شي، فـ which (متل كتاب الطالب ص 58: "a gift, which was a new pair of shoes").', tr: 'اشترت لي أختي هدية، كانت خاتماً.' },
        { kind: 'mcq', page: 43, mark: 5, exam: { year: 2022 }, q: 'My time in the library was so…..', options: ['imperative', 'relative', 'negative', 'productive'], answer: 3, why: 'كتاب الأنشطة ص 43: "productive: doing or achieving a lot" — ووقت سوزان بمكتبة المدرسة (ص 42) مثال عالوقت المنتج.', tr: 'كان وقتي في المكتبة مثمراً جداً.' },
        // vocabulary — TB p57–58
        { kind: 'mcq', page: 57, mark: 5, q: '"To be worthy of something" means ……', options: ['deserve', 'reveal', 'fold', 'afford'], answer: 0, why: 'كتاب الطالب ص 57: "deserve: to be worthy of something".', tr: 'معنى الكلمة deserve: أن يكون جديراً بشيء (يستحق).' },
        { kind: 'mcq', page: 57, mark: 5, q: 'Children …… over this challenge. (= expressed great happiness)', options: ['folded', 'rejoiced', 'revealed', 'afforded'], answer: 1, why: 'كتاب الطالب ص 57: "to rejoice: to express great happiness about something/ celebrate".', tr: 'ابتهج الأطفال بهذا التحدي.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'A difficult task that tests somebody\'s ability and skill is a ……', options: ['gift', 'challenge', 'poverty', 'welfare'], answer: 1, why: 'كتاب الطالب ص 57: "challenge: a difficult task that tests somebody\'s ability and skill".', tr: 'المهمة الصعبة التي تختبر قدرة الشخص ومهارته هي تحدٍّ.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'They all started writing …… (= showing care and effort in their work).', options: ['diligently', 'sadly', 'quickly', 'badly'], answer: 0, why: 'كتاب الطالب ص 57: "diligently: showing care and effort in your work or duties".', tr: 'بدأوا جميعاً الكتابة بجد (بعناية وجهد).' },
        { kind: 'mcq', page: 57, mark: 5, q: '"To lay one part of a paper on the other part" means to ……', options: ['reveal', 'rejoice', 'fold', 'deserve'], answer: 2, why: 'كتاب الطالب ص 57: "to fold: to lay one part of a paper on the other part/ to bend".', tr: 'معنى الكلمة fold: أن تضع جزءاً من الورقة فوق الجزء الآخر (يطوي).' },
        { kind: 'mcq', page: 57, mark: 5, q: 'The paper would …… the name of the award\'s winner. (= show something hidden)', options: ['fold', 'reveal', 'afford', 'motivate'], answer: 1, why: 'كتاب الطالب ص 57: "reveal: make something known/ show something hidden".', tr: 'ستكشف الورقة اسم الفائز بالجائزة.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'Her parents couldn\'t …… to buy her new shoes.', options: ['deserve', 'afford', 'reveal', 'rejoice'], answer: 1, why: 'كتاب الطالب ص 57: "afford: to have enough money to buy something".', tr: 'لم يستطع والداها تحمل كلفة شراء حذاء جديد لها.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'The plan is designed to …… workers to work efficiently.', options: ['motivate', 'fold', 'reveal', 'deserve'], answer: 0, why: 'كتاب الطالب ص 58: "motivate" = to make someone want to do something.', tr: 'الخطة مصممة لتحفيز العمال على العمل بكفاءة.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'Millions of people in the world live in ……', options: ['award', 'poverty', 'challenge', 'contribution'], answer: 1, why: 'كتاب الطالب ص 58: "Millions of people in the world live in poverty." — poverty = lack of money.', tr: 'يعيش ملايين الناس في العالم في فقر.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'She was nominated for the best actor ……', options: ['poverty', 'award', 'orphan', 'welfare'], answer: 1, why: 'كتاب الطالب ص 58: "She was nominated for the best actor award." — award = prize.', tr: 'رُشحت لجائزة أفضل ممثلة.' },
        // vocabulary — WB p43
        { kind: 'mcq', page: 43, mark: 5, q: 'A child whose parents are dead is an ……', options: ['adult', 'orphan', 'owner', 'award'], answer: 1, why: 'كتاب الأنشطة ص 43: "orphan: a child whose parents are dead".', tr: 'الطفل الذي مات والداه يتيم.' },
        { kind: 'mcq', page: 43, mark: 5, q: '"Doing or achieving a lot" means ……', options: ['productive', 'responsible', 'comfortable', 'talented'], answer: 0, why: 'كتاب الأنشطة ص 43: "productive: doing or achieving a lot".', tr: 'معنى الكلمة productive: يفعل أو ينجز الكثير (منتج).' },
        { kind: 'mcq', page: 43, mark: 5, q: 'An action or a service that helps to cause or increase something is a ……', options: ['poverty', 'challenge', 'contribution', 'principle'], answer: 2, why: 'كتاب الأنشطة ص 43: "contribution: an action or a service that helps to cause or increase something".', tr: 'العمل أو الخدمة التي تساعد على إحداث شيء أو زيادته هي مساهمة.' },
        { kind: 'mcq', page: 43, mark: 5, q: 'The general health, happiness and safety of a person or a group is ……', options: ['welfare', 'poverty', 'award', 'respect'], answer: 0, why: 'كتاب الأنشطة ص 43: "welfare: the general health, happiness and safety of a person or a group".', tr: 'الصحة والسعادة والأمان العام لشخص أو مجموعة هي الرعاية (الرفاهية).' },
        { kind: 'mcq', page: 43, mark: 5, q: 'The adjective of "responsibility" is ……', options: ['responsibly', 'responsible', 'respond', 'response'], answer: 1, why: 'كتاب الأنشطة ص 43 (parts of speech): responsibility (noun) → responsible (adjective).', tr: 'الصفة من responsibility (مسؤولية) هي responsible (مسؤول).' },
        { kind: 'mcq', page: 43, mark: 5, q: 'She encourages her daughter to be a …… member of society.', options: ['produce', 'production', 'productive', 'productively'], answer: 2, why: 'كتاب الأنشطة ص 42 – 43: "to be a productive member of society" — production (noun) → productive (adjective).', tr: 'تشجع ابنتها على أن تكون عضواً منتجاً في المجتمع.' },
        // grammar — relative pronouns
        { kind: 'mcq', page: 58, mark: 5, q: 'The gift was for the student …… marks are excellent.', options: ['who', 'which', 'whose', 'where'], answer: 2, why: 'كتاب الطالب ص 58: "The gift was for the student whose marks are excellent." — whose للملكية.', tr: 'كانت الهدية للطالب الذي علاماته ممتازة.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'Nada came forward …… the shoes were.', options: ['when', 'where', 'who', 'whose'], answer: 1, why: 'كتاب الطالب ص 58: "Nada came forward where the shoes were." — where للمكان.', tr: 'تقدمت ندى إلى حيث كان الحذاء.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'He arrived at seven …… it was nearly dark.', options: ['where', 'which', 'when', 'whom'], answer: 2, why: 'كتاب الطالب ص 58: "He arrived at seven when it was nearly dark." — when للزمن.', tr: 'وصل في الساعة السابعة عندما كان الظلام قد حل تقريباً.' },
        { kind: 'mcq', page: 58, mark: 5, q: 'This is the bank …… was robbed yesterday.', options: ['which', 'who', 'whose', 'where'], answer: 0, why: 'كتاب الطالب ص 58: "This is the bank which was robbed yesterday." — which للأشياء.', tr: 'هذا هو المصرف الذي سُرق البارحة.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'He came with a friend …… waited outside in the car.', options: ['which', 'who', 'whose', 'where'], answer: 1, why: 'كتاب الأنشطة ص 44: "He came with a friend who waited outside in the car." — who للأشخاص.', tr: 'جاء مع صديق انتظر في الخارج في السيارة.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'The man …… mobile was ringing did not know what to do.', options: ['who', 'whom', 'whose', 'which'], answer: 2, why: 'كتاب الأنشطة ص 44: "The man whose mobile was ringing did not know what to do."', tr: 'الرجل الذي كان هاتفه يرن لم يعرف ماذا يفعل.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'Who was that lady …… you were talking to?', options: ['whom', 'whose', 'which', 'where'], answer: 0, why: 'كتاب الأنشطة ص 44: "Who was that lady whom you were talking to?" — whom للشخص المفعول به.', tr: 'من كانت تلك السيدة التي كنت تتحدث إليها؟' },
        { kind: 'mcq', page: 44, mark: 5, q: 'I still remember the days …… grandmother told us interesting stories.', options: ['where', 'when', 'which', 'who'], answer: 1, why: 'كتاب الأنشطة ص 44: "I still remember the days when grandmother told us interesting stories."', tr: 'ما زلت أتذكر الأيام التي كانت جدتي تروي لنا فيها قصصاً ممتعة.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'Is that the hospital …… your brother works?', options: ['which', 'who', 'where', 'when'], answer: 2, why: 'كتاب الأنشطة ص 44: "Is that the hospital where your brother works?"', tr: 'هل ذلك هو المستشفى الذي يعمل فيه أخوك؟' },
        { kind: 'mcq', page: 44, mark: 5, q: 'My sister wore a mask …… made her look like Mickey Mouse.', options: ['who', 'which', 'whose', 'where'], answer: 1, why: 'كتاب الأنشطة ص 44: "My sister wore a mask which made her look like Mickey Mouse."', tr: 'ارتدت أختي قناعاً جعلها تبدو مثل ميكي ماوس.' },
        { kind: 'mcq', page: 45, mark: 5, q: 'Martha has a brother …… name is Manuel.', options: ['who', 'whom', 'which', 'whose'], answer: 3, why: 'كتاب الأنشطة ص 45: "Martha has a brother whose name is Manuel."', tr: 'لدى مارثا أخ اسمه مانويل.' },
        // prepositions
        { kind: 'mcq', page: 57, mark: 5, q: 'Children rejoiced …… this challenge.', options: ['over', 'under', 'on', 'from'], answer: 0, why: 'كتاب الطالب ص 57: "Children rejoiced over this challenge".', tr: 'ابتهج الأطفال بهذا التحدي.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'The teacher picked a paper …… front of all students.', options: ['at', 'on', 'in', 'of'], answer: 2, why: 'كتاب الطالب ص 57: "the teacher picked a paper in front of all students".', tr: 'اختارت المعلمة ورقة أمام جميع الطلاب.' },
        { kind: 'mcq', page: 59, mark: 5, q: 'She heard of a newly graduated doctor who is specialized …… cases like hers.', options: ['on', 'in', 'at', 'for'], answer: 1, why: 'كتاب الطالب ص 59 (الدليل ص 69): "a newly graduated doctor who is specialized in cases like hers".', tr: 'سمعت عن طبيب حديث التخرج متخصص في حالات مثل حالتها.' },
        // irregular verbs
        { kind: 'mcq', page: 59, mark: 5, q: 'Few years later, the girl, who was now a grown woman, …… sick.', options: ['fall', 'fell', 'fallen', 'felt'], answer: 1, why: 'كتاب الطالب ص 59 (الدليل ص 69): "the girl, who was now a grown woman, fell sick." — fall / fell / fallen.', tr: 'بعد بضع سنوات، مرضت الفتاة التي أصبحت الآن امرأة ناضجة.' },
        { kind: 'mcq', page: 42, mark: 5, q: 'She has …… from her mother to fight till the end.', options: ['learn', 'learning', 'learnt', 'learns'], answer: 2, why: 'كتاب الأنشطة ص 42: "she has learnt from her mother to fight till the end." — learn / learnt / learnt.', tr: 'لقد تعلمت من والدتها أن تكافح حتى النهاية.' },
      ],
    },

    // ───────────── D: ask about the underlined words ─────────────
    {
      q: 4,
      title: '',
      page: '57 – 59',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 57, mark: 10, q: 'Rami: ……………\nAli: Mariam was [a teacher].', points: [P('What was Mariam?', 'what was mariam', 'what was she', 'who was mariam')], why: 'كتاب الطالب ص 57: "Mariam was a teacher who wanted to motivate her students".', tr: 'كانت مريم معلمة. ← ماذا كانت مريم؟' },
        { kind: 'recall', ask: 'answer', page: 57, mark: 10, q: 'Rami: ……………\nAli: Her parents couldn\'t buy her new shoes [because of their extreme poverty].', points: [P('Why couldn\'t her parents buy her new shoes?', 'why couldnt her parents buy her new shoes', 'why couldnt nadas parents buy her new shoes', 'why could not her parents buy her new shoes')], why: 'كتاب الطالب ص 57: "Her parents couldn\'t afford to buy her new shoes because of their extreme poverty."', tr: 'لم يستطع والداها شراء حذاء جديد لها بسبب فقرهما الشديد. ← لماذا لم يستطع والداها شراء حذاء جديد لها؟' },
        { kind: 'recall', ask: 'answer', page: 57, mark: 10, q: 'Rami: ……………\nAli: The teacher found [Nada\'s] name on all the papers.', points: [P('Whose name did the teacher find on all the papers?', 'whose name did the teacher find on all the papers', 'whose name did she find on all the papers', 'whose name did mariam find on all the papers')], why: 'كتاب الطالب ص 57: "all the students had written the same name "Nada"."', tr: 'وجدت المعلمة اسم ندى على كل الأوراق. ← اسم من وجدت المعلمة على كل الأوراق؟' },
        { kind: 'recall', ask: 'answer', page: 59, mark: 10, q: 'Rami: ……………\nAli: The doctor spent [months] treating her.', points: [P('How long did the doctor spend treating her?', 'how long did the doctor spend treating her', 'how long did he spend treating her')], why: 'كتاب الطالب ص 59 (الدليل ص 69): "The doctor spent months treating her until she was finally cured."', tr: 'قضى الطبيب أشهراً في علاجها. ← كم من الوقت قضى الطبيب في علاجها؟' },
        { kind: 'recall', ask: 'answer', page: 59, mark: 10, q: 'Rami: ……………\nAli: [Yes], she refused payment for the milk.', points: [P('Did she refuse payment for the milk?', 'did she refuse payment for the milk', 'did the girl refuse payment for the milk')], why: 'كتاب الطالب ص 59 (الدليل ص 69): "she refused payment." — سؤال Yes/No بالماضي البسيط: Did + فاعل + فعل مجرد.', tr: 'نعم، رفضت أخذ المال مقابل الحليب. ← هل رفضت أخذ المال مقابل الحليب؟' },
        { kind: 'recall', ask: 'answer', page: 42, mark: 10, q: 'Rami: ……………\nAli: Suzan\'s father died [when she was a baby].', points: [P('When did Suzan\'s father die?', 'when did suzans father die', 'when did her father die')], why: 'كتاب الأنشطة ص 42: "Suzan is an orphan whose father died when she was a baby."', tr: 'مات والد سوزان عندما كانت طفلة. ← متى مات والد سوزان؟' },
        { kind: 'recall', ask: 'answer', page: 42, mark: 10, q: 'Rami: ……………\nAli: Suzan is now [15] years old.', points: [P('How old is Suzan now?', 'how old is suzan', 'how old is she')], why: 'كتاب الأنشطة ص 42: "Suzan, who is now 15 years old, works hard to achieve her dreams."', tr: 'عمر سوزان الآن 15 عاماً. ← كم عمر سوزان الآن؟' },
        { kind: 'recall', ask: 'answer', page: 42, mark: 10, q: 'Rami: ……………\nAli: She spends her free time [in the school library].', points: [P('Where does she spend her free time?', 'where does she spend her free time', 'where does suzan spend her free time')], why: 'كتاب الأنشطة ص 42: "she spends her free time in the school library".', tr: 'تقضي وقت فراغها في مكتبة المدرسة. ← أين تقضي وقت فراغها؟' },
        { kind: 'recall', ask: 'answer', page: 45, mark: 10, q: 'Rami: ……………\nAli: [Leila] gave me a beautiful souvenir.', points: [P('Who gave you a beautiful souvenir?', 'who gave you a beautiful souvenir', 'who gave you a souvenir')], why: 'كتاب الأنشطة ص 45: "Leila gave me a beautiful souvenir which she bought from Al-Hamideya souk." — السؤال عن الفاعل بـ Who بدون did.', tr: 'أعطتني ليلى تذكاراً جميلاً. ← من أعطاك تذكاراً جميلاً؟' },
        { kind: 'recall', ask: 'answer', page: 45, mark: 10, q: 'Rami: ……………\nAli: Leila bought the souvenir [from Al-Hamideya souk].', points: [P('Where did Leila buy the souvenir from?', 'where did leila buy the souvenir', 'where did she buy the souvenir')], why: 'كتاب الأنشطة ص 45: "Leila bought the souvenir from Al-Hamideya souk."', tr: 'اشترت ليلى التذكار من سوق الحميدية. ← من أين اشترت ليلى التذكار؟' },
      ],
    },

    // ───────────── E: choose the wrong part ─────────────
    {
      q: 5,
      title: '',
      page: '57 – 59',
      hint: '',
      items: [
        { kind: 'mcq', page: 44, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'That (a) is (b) the house (c) who my father (d) lives.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 44: "where: for place — I want to visit the island where my teacher lives." — الغلط c: who ← where (البيت مكان).', tr: 'ذلك هو البيت الذي يسكن فيه أبي.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'Mariam was a teacher (a) which (b) wanted to (c) motivate (d) her students.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 57: "Mariam was a teacher who wanted to motivate her students" — للأشخاص نستخدم who مو which.', tr: 'كانت مريم معلمة أرادت تحفيز طلابها.' },
        { kind: 'mcq', page: 42, mark: 5, q: 'Suzan is (a) an orphan (b) who father (c) died when (d) she was a baby.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 42: "Suzan is an orphan whose father died when she was a baby." — للملكية whose.', tr: 'سوزان يتيمة مات والدها عندما كانت طفلة.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'Grandma remembers (a) the time (b) where radio shows (c) were (d) popular.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 44: "Grandma remembers the time when radio shows were popular." — للزمن when.', tr: 'تتذكر الجدة الزمن الذي كانت فيه البرامج الإذاعية مشهورة.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'Do you see (a) the cat (b) who is lying (c) on (d) the roof?', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 44: "Do you see the cat which is lying on the roof?" — للحيوانات والأشياء which.', tr: 'هل ترى القطة المستلقية على السطح؟' },
        { kind: 'mcq', page: 57, mark: 5, q: 'Children (a) rejoiced over (b) this challenge and they all (c) start writing (d) diligently.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الطالب ص 57: "Children rejoiced over this challenge and they all started writing diligently." — الماضي started.', tr: 'ابتهج الأطفال بهذا التحدي وبدأوا جميعاً الكتابة بجد.' },
        { kind: 'mcq', page: 57, mark: 5, q: 'Her parents couldn\'t (a) afford (b) buying her new shoes (c) because of (d) their extreme poverty.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 57: "Her parents couldn\'t afford to buy her new shoes" — afford to + فعل مجرد.', tr: 'لم يستطع والداها تحمل كلفة شراء حذاء جديد لها بسبب فقرهما الشديد.' },
        { kind: 'mcq', page: 59, mark: 5, q: 'The doctor (a) spent months (b) treat her until she (c) was finally (d) cured.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 59 (الدليل ص 69): "The doctor spent months treating her until she was finally cured." — spend + فعل بـ ing.', tr: 'قضى الطبيب أشهراً في علاجها حتى شُفيت أخيراً.' },
      ],
    },

    // ───────────── F: writing ─────────────
    {
      q: 6,
      title: '',
      page: '59',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 59,
          mark: 40,
          need: 3,
          q: 'Your friend complained about her teenage son\'s behaviour. Write a paragraph giving her advice.\n- I advised her to …\n- She should …\n- She shouldn\'t …',
          tr: 'اشتكت صديقتك من سلوك ابنها المراهق. اكتب فقرة تقدم لها فيها النصيحة: نصحتها أن … / يجب عليها … / يجب ألا …',
          points: [
            P('I would advise my friend to stay calm and patient with her teenage son.', 'calm', 'patient', 'advise'),
            P('She should listen to him carefully and try to understand his feelings.', 'listen', 'feelings', 'understand'),
            P('Setting clear rules at home will help him behave better.', 'rules', 'behave'),
            P('She can also spend more time with him and guide him kindly.', 'spend more time', 'guide'),
            P('Good communication always improves relationships.', 'communication', 'relationship'),
          ],
          why: 'كتاب الطالب ص 59: "Read the paragraph and write suitable pieces of advice" — I advised her to / She is supposed to / It is better to / She should / She shouldn\'t. (نموذج الفقرة من مواضيع التاسع، Unit 9.)',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 46,
          mark: 40,
          need: 3,
          q: 'Your friend always cheats in the exam. Write about this bad behaviour and give some advice.\n- Specify the problem\n- Give details\n- Use: I think, advise, recommend, it is better, you should',
          tr: 'صديقك يغش دائماً في الامتحان. اكتب عن هذا السلوك السيئ وقدّم بعض النصائح: حدّد المشكلة، أعطِ تفاصيل، استخدم: I think, advise, recommend, it is better, you should',
          points: [
            P('My friend always cheats in the exam, and I think this is a very bad behaviour.', 'cheat', 'bad behaviour', 'bad behavior'),
            P('Cheating does not help him learn anything and it may cause serious problems.', 'learn', 'problems'),
            P('I told him that studying is better and more honest.', 'studying is better', 'honest'),
            P('I advised him to plan his time, review his lessons, and ask the teacher for help.', 'plan his time', 'review', 'ask the teacher'),
            P('Hard work is the best way to succeed.', 'hard work', 'succeed'),
          ],
          why: 'كتاب الأنشطة ص 46: "To give advice for a problem: Specify the problem, Give details, Use words such as: I think, advise, recommend, it is better, you should". (نموذج الفقرة من مواضيع التاسع، Unit 9.)',
        },
      ],
    },
  ],
}
