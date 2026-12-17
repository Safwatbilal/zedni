import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 6 «Exciting Challenge» (الموديول 3 «Decision Making»)، كتاب الطالب ص 32 – 37، كتاب الأنشطة ص 23 – 26.
// المحتوى من الكتابين. المرجع: research/english-grade9/notes/u-6.md (+ موضوعات الكتابة من _مواضيع تاسع.pdf).
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، الأمر Imperative، أحرف جر، أفعال شاذة)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// النصوص: Edison (ص 32 – 33)، All are Involved (أنشطة ص 23)، الصابون Focus on (ص 36)، سكربتات الاستماع (ص 35 وأنشطة ص 26).
// ما في صوت بهالوحدة (صفحة الصوت /˄/ ص 31 تابعة للوحدة 5)، فما في أسئلة أصوات.
export const eng_6: LessonContent = {
  id: 'eng-6',
  title: 'Exciting Challenge',
  pages: '32 – 37',
  unitKey: 'eng-3',
  rules: { page: '34', lines: [] },
  sections: [
    // ───────────── A: Read and choose ─────────────
    {
      q: 1,
      title: 'Read the text then choose',
      page: '32 – 36',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 32,
          why: 'كتاب الطالب ص 32 – 33: «Mothers\' Decisions can Change the World».',
          q: 'One day Thomas Edison came home and gave his mother a letter from his teacher. As she read the letter, his mother\'s eyes were tearful. Thomas Edison\'s teacher wrote that Edison was mentally ill and wouldn\'t be allowed in school anymore. When Edison asked his mother what this letter was about, she pretended to read it aloud, saying your son couldn\'t go to school because he was a genius and the school was too small for him. "Please teach him yourself." Edison\'s mother hid the letter and decided to educate young Thomas at home.\nEdison was homeschooled by his mother\'s decision; he wasn\'t able to memorize lessons and needed hands-on experience to understand and learn things. Edison\'s mother wasn\'t frustrated; she wanted Edison to be a scientist. He grew up and set up a laboratory at home and began his own experiments. He also set up his own telegraph station and sent out messages by using a train whistle.',
          tr: 'في أحد الأيام، عاد توماس إديسون إلى المنزل وأعطى والدته رسالة من معلمه. بينما كانت تقرأ الرسالة، كانت عينا والدته دامعتين. كتب معلم توماس إديسون أن إديسون كان مريضا عقليا ولن يسمح له بالالتحاق بالمدرسة بعد الآن. عندما سأل إديسون والدته عما تقوله هذه الرسالة، تظاهرت بقراءتها بصوت عال، قائلة إن ابنك لا يمكنه الذهاب إلى المدرسة لأنه كان عبقريا والمدرسة صغيرة جدا بالنسبة له. "من فضلك علميه بنفسك." أخفت والدة إديسون الرسالة وقررت تعليم توماس الصغير في المنزل.\nتلقى إديسون تعليمه في المنزل بقرار والدته؛ لم يكن قادرا على حفظ الدروس وكان بحاجة إلى خبرة عملية لفهم الأشياء وتعلمها. لم تكن والدة إديسون محبطة؛ أرادت أن يصبح إديسون عالما. ترعرع وأنشأ مختبرا في المنزل وبدأ تجاربه الخاصة. كما أنشأ محطة تلغراف خاصة به وأرسل رسائل باستخدام صافرة القطار.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Thomas Edison gave his mother ……', choices: ['a letter from his teacher', 'a book from his school', 'a present from his teacher', 'a message from his friend'], answer: 0, mark: 10, why: 'كتاب الطالب ص 32: "One day Thomas Edison came home and gave his mother a letter from his teacher."', tr: 'أعطى توماس إديسون والدته ……' },
                { q: 'Edison\'s teacher wrote that Edison was ……', choices: ['a genius', 'mentally ill', 'a scientist', 'too small for the school'], answer: 1, mark: 10, why: 'كتاب الطالب ص 32: "Thomas Edison\'s teacher wrote that Edison was mentally ill and wouldn\'t be allowed in school anymore." — أما «a genius» فهي ما ادّعت الأم أنه مكتوب في الرسالة.', tr: 'كتب معلم إديسون أن إديسون كان ……' },
                { q: 'Edison\'s mother decided to educate young Thomas ……', choices: ['abroad', 'at school', 'at home', 'in a laboratory'], answer: 2, mark: 10, why: 'كتاب الطالب ص 32: "Edison\'s mother hid the letter and decided to educate young Thomas at home."', tr: 'قررت والدة إديسون تعليم توماس الصغير ……' },
                { q: 'To understand and learn things, Edison needed ……', choices: ['to memorize lessons', 'hands-on experience', 'a bigger school', 'a train whistle'], answer: 1, mark: 10, why: 'كتاب الطالب ص 33: "he wasn\'t able to memorize lessons and needed hands-on experience to understand and learn things."', tr: 'لفهم الأشياء وتعلمها، كان إديسون بحاجة إلى ……' },
                { q: 'Edison sent out messages by using ……', choices: ['a phonograph', 'a letter', 'a train whistle', 'a laboratory'], answer: 2, mark: 10, why: 'كتاب الطالب ص 33: "He also set up his own telegraph station and sent out messages by using a train whistle."', tr: 'أرسل إديسون رسائل باستخدام ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 23,
          why: 'كتاب الأنشطة ص 23: «All are Involved Without Exception».',
          q: 'From an early age, Isabella Springmuhl Tejada decided to follow the footsteps of her grandmother who was a designer. As a child, Isabella would create clothes for her dolls, but playing eventually turned into work when she enrolled in a fashion course. Her designs aimed specifically at people with Down Syndrome.\nSpringmuhl had her first big showcase in 2015, where she sold her complete collection. The success of her show garnered international attention, and in 2016 her designs were shown at London Fashion Week, which was followed by another exhibit in Rome.\nSujeet Desai is from Buffalo, New York. He graduated from high school. Two years later, he decided to study music and graduated from Berkshire Hills Music Academy. Now he is a famous musician. All in all, Desai can play seven instruments. His greatest accomplishment so far was his 2015 performance at Carnegie Hall, for which he received a standing ovation.',
          tr: 'منذ سن مبكرة، قررت إيزابيلا سبرنغموهيل تيخادا أن تتبع خطى جدتها التي كانت مصممة. عندما كانت طفلة، كانت إيزابيلا تصنع ملابس لدماها، لكن اللعب تحول في النهاية إلى عمل عندما التحقت بدورة أزياء. تستهدف تصميماتها الأشخاص المصابين بمتلازمة داون بشكل خاص.\nعرضت سبرنغموهيل أول عرض كبير لها في عام 2015، حيث باعت مجموعتها الكاملة. حظي نجاح عرضها باهتمام دولي، وفي عام 2016 عرضت تصاميمها في أسبوع الموضة بلندن، وتبع ذلك معرض آخر في روما.\nسوجيت ديساي من بوفالو، نيويورك. تخرج من المدرسة الثانوية. بعد ذلك بعامين، قرر دراسة الموسيقى وتخرج من أكاديمية بركشاير هيلز للموسيقى. الآن هو موسيقي مشهور. إجمالا، يستطيع ديساي العزف على سبع آلات. كان أعظم إنجازاته حتى الآن هو أداؤه عام 2015 في قاعة كارنيجي، والذي وقف له الجمهور مصفقاً.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Isabella decided to follow the footsteps of her ……', choices: ['mother', 'grandmother', 'sister', 'teacher'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 23: "Isabella Springmuhl Tejada decided to follow the footsteps of her grandmother who was a designer."', tr: 'قررت إيزابيلا أن تتبع خطى ……' },
                { q: 'As a child, Isabella would create clothes for her ……', choices: ['friends', 'grandmother', 'dolls', 'family'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 23: "As a child, Isabella would create clothes for her dolls."', tr: 'عندما كانت طفلة، كانت إيزابيلا تصنع ملابس لـ……' },
                { q: 'In 2016 Isabella\'s designs were shown at ……', choices: ['London Fashion Week', 'Carnegie Hall', 'New York', 'Berkshire Hills'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 23: "in 2016 her designs were shown at London Fashion Week."', tr: 'في عام 2016 عرضت تصاميم إيزابيلا في ……' },
                { q: 'At Berkshire Hills Music Academy, Sujeet Desai studied ……', choices: ['Maths', 'fashion', 'acting', 'music'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 23: "he decided to study music and graduated from Berkshire Hills Music Academy."', tr: 'في أكاديمية بركشاير هيلز للموسيقى، درس سوجيت ديساي ……' },
                { q: 'Desai can play …… instruments.', choices: ['five', 'six', 'seven', 'eight'], answer: 2, mark: 10, why: 'كتاب الأنشطة ص 23: "All in all, Desai can play seven instruments."', tr: 'يستطيع ديساي العزف على …… آلات.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 36,
          why: 'كتاب الطالب ص 36: Focus on — Chemistry (الصابون).',
          q: 'Soap is made from water, ashes and fat from either animals or plants. When the three are mixed together, a chemical reaction takes place. This means the water, ashes and fat turn into something different. They turn into what we call soap.\nWhen the chemical change takes place to make soap, two types of molecules are created, hydrophobic and hydrophilic.\nThe hydrophobic molecules grab hold of the dirt and oil on your hands or body. The hydrophilic molecules like to mix with water to make bubbles. By working together, the two types of molecules remove the dirt from your body and take it away.\nBut guess what else happens? The chemical change is so powerful that when soap comes near more fat, the soap acts like a magnet and pulls the fat toward it.',
          tr: 'يصنع الصابون من الماء والرماد والدهون من الحيوانات أو النباتات. عندما يتم خلط الثلاثة معا، يحدث تفاعل كيميائي. هذا يعني أن الماء والرماد والدهون تتحول إلى شيء مختلف. يتحولون إلى ما نسميه الصابون.\nعندما يحدث التغيير الكيميائي لصنع الصابون، يتم تكوين نوعين من الجزيئات، كارهة للماء ومحبة للماء.\nتمسك الجزيئات الكارهة للماء الأوساخ والزيوت على يديك أو جسمك. تحب الجزيئات المحبة للماء أن تختلط بالماء لتكوين فقاعات. من خلال العمل معا، يقوم هذان النوعان من الجزيئات بإزالة الأوساخ من جسمك وإبعادها.\nلكن خمن ماذا يحدث أيضا؟ التغيير الكيميائي قوي لدرجة أنه عندما يقترب الصابون من المزيد من الدهون، يعمل الصابون كمغناطيس ويسحب الدهون نحوه.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Soap is made from water, ashes and ……', choices: ['glycerol', 'fat', 'dirt', 'bubbles'], answer: 1, mark: 10, why: 'كتاب الطالب ص 36: "Soap is made from water, ashes and fat from either animals or plants."', tr: 'يصنع الصابون من الماء والرماد و……' },
                { q: 'When water, ashes and fat are mixed together, …… takes place.', choices: ['a chemical reaction', 'a magnet', 'a bubble', 'a fire'], answer: 0, mark: 10, why: 'كتاب الطالب ص 36: "When the three are mixed together, a chemical reaction takes place."', tr: 'عندما يخلط الماء والرماد والدهون معا، يحدث ……' },
                { q: 'The …… molecules grab hold of the dirt and oil on your hands.', choices: ['hydrophilic', 'water', 'hydrophobic', 'fat'], answer: 2, mark: 10, why: 'كتاب الطالب ص 36: "The hydrophobic molecules grab hold of the dirt and oil on your hands or body."', tr: 'تمسك الجزيئات …… الأوساخ والزيوت على يديك.' },
                { q: 'The hydrophilic molecules like to mix with water to make ……', choices: ['dirt', 'ashes', 'oil', 'bubbles'], answer: 3, mark: 10, why: 'كتاب الطالب ص 36: "The hydrophilic molecules like to mix with water to make bubbles."', tr: 'تحب الجزيئات المحبة للماء أن تختلط بالماء لتكوين ……' },
                { q: 'When soap comes near more fat, the soap acts like ……', choices: ['a magnet', 'water', 'a bubble', 'a plant'], answer: 0, mark: 10, why: 'كتاب الطالب ص 36: "when soap comes near more fat, the soap acts like a magnet and pulls the fat toward it."', tr: 'عندما يقترب الصابون من المزيد من الدهون، يعمل الصابون مثل ……' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: Read and write True or False ─────────────
    {
      q: 2,
      title: 'Read the text then write True or False',
      page: '33 – 35',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 33,
          why: 'كتاب الطالب ص 33: آخر فقرة من نص Edison.',
          q: 'At the age of 30, Edison invented the phonograph. His work in a number of fields created the basis for many technologies that we enjoy today. However, like anyone else, he suffered through failure numerous times, but where others quit, he persisted. After his mother\'s death, one day Edison found the hidden school letter, cried for hours and then he wrote in his diary, Thomas Alva Edison was a mentally ill child that, by a hero mother, became a genius. Edison said: "My mother was a great woman, she believed in me and made me one of the greatest inventors".',
          tr: 'في سن الثلاثين، اخترع إديسون الفونوغراف. خلق عمله في عدد من المجالات الأساس للعديد من التقنيات التي نستمتع بها اليوم. ومع ذلك، مثل أي شخص آخر، فقد عانى من الفشل مرات عديدة، ولكن عندما تخلى الآخرون، ثابر. بعد وفاة والدته، وجد إديسون في يوم من الأيام رسالة المدرسة المخفية، وبكى لساعات ثم كتب في مذكراته: "كان توماس ألفا إديسون طفلا مريضا عقليا أصبح عبقريا بفضل أم بطلة". قال إديسون: "أمي كانت امرأة عظيمة، لقد آمنت بي وجعلتني من أعظم المخترعين".',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Edison invented the phonograph at the age of 30.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 33: "At the age of 30, Edison invented the phonograph."', tr: 'اخترع إديسون الفونوغراف في سن الثلاثين.' },
                { q: 'Edison never failed.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 33: "he suffered through failure numerous times."', tr: 'لم يفشل إديسون أبدا.' },
                { q: 'Edison quit when he failed.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 33: "where others quit, he persisted." (جواب الكتاب: No, he didn\'t.)', tr: 'استسلم إديسون عندما فشل.' },
                { q: 'Edison found the hidden school letter after his mother\'s death.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 33: "After his mother\'s death, one day Edison found the hidden school letter."', tr: 'وجد إديسون رسالة المدرسة المخفية بعد وفاة والدته.' },
                { q: 'Edison said his mother made him one of the greatest inventors.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 33: "she believed in me and made me one of the greatest inventors".', tr: 'قال إديسون إن والدته جعلته واحدا من أعظم المخترعين.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 35,
          why: 'كتاب الطالب ص 35: الاستماع (السكربت بالدليل ص 67).',
          q: 'Last year, there was a huge wildfire in my village which destroyed it. After several days, I was feeling sorry for what had happened. Then, I asked my friends in our school if we can do something that would help our village. We held a meeting with our teachers and decided to work hand in hand to help our village. We are its loyal children, so we brought 1000 trees to plant in the forest. The next day, we went to the forest with our teacher and we were so excited because it`s the right time to give our village a hand. Our teacher, Ahmad, was a villager and gave us some advice about how to plant trees. We worked hard all the day, but we were over the moon because helping our village in its worst days is something priceless. We made a schedule about how to take care of these trees and water them regularly.',
          tr: 'في العام الماضي، اندلع حريق غابات ضخم في قريتي ودمرها. بعد عدة أيام، كنت أشعر بالأسف لما حدث. ثم سألت أصدقائي في مدرستنا إن كان بإمكاننا فعل شيء يساعد قريتنا. عقدنا اجتماعا مع معلمينا وقررنا أن نعمل يدا بيد لمساعدة قريتنا. نحن أبناؤها الأوفياء، لذلك أحضرنا 1000 شجرة لنزرعها في الغابة. في اليوم التالي، ذهبنا إلى الغابة مع معلمنا وكنا متحمسين جدا لأنه الوقت المناسب لمد يد العون لقريتنا. كان معلمنا أحمد قرويا وقدم لنا بعض النصائح حول كيفية زراعة الأشجار. عملنا بجد طوال اليوم، لكننا كنا في غاية السعادة لأن مساعدة قريتنا في أسوأ أيامها شيء لا يقدر بثمن. وضعنا جدولا حول كيفية العناية بهذه الأشجار وسقايتها بانتظام.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'There was a small wildfire in the village.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 35 (السكربت): "there was a huge wildfire in my village which destroyed it."', tr: 'اندلع حريق غابات صغير في القرية.' },
                { q: 'The students brought the trees to sell them.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 35 (السكربت): "we brought 1000 trees to plant in the forest."', tr: 'أحضر الطلاب الأشجار ليبيعوها.' },
                { q: 'Their teacher, Ahmad, gave them some advice about how to plant trees.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 35 (السكربت): "Our teacher, Ahmad, was a villager and gave us some advice about how to plant trees."', tr: 'قدم لهم معلمهم أحمد بعض النصائح حول كيفية زراعة الأشجار.' },
                { q: 'They made a schedule about how to take care of the trees.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 35 (السكربت): "We made a schedule about how to take care of these trees and water them regularly."', tr: 'وضعوا جدولا حول كيفية العناية بالأشجار.' },
                { q: 'The students have to water the trees at any time.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 35 (السكربت): "water them regularly."', tr: 'على الطلاب أن يسقوا الأشجار في أي وقت.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 26,
          why: 'كتاب الأنشطة ص 26: الاستماع (السكربت بالدليل ص 75).',
          q: 'Once upon a time, there was a journalist named Anna. Anna was not happy. She was overweight and unfit. One day, she said to herself with a strong decision: "you can do much more than this. Just do something. Go for a walk". And that is what she did. She enjoyed her walks so much she wanted to do more. She ran long distances. She decided to work out at the gym; when she discovered weightlifting she knew this was the sport for her. Anna`s life changed when she decided to start competing in many countries and became very famous across the world.\nShe thinks everyone should decide and find a sport s/he likes, and practices it. She says sport is good, it creates peace and unites nations.',
          tr: 'كان يا ما كان، كانت هناك صحفية اسمها آنا. لم تكن آنا سعيدة. كانت تعاني من زيادة الوزن ولم تكن لائقة بدنيا. في أحد الأيام، قالت لنفسها بقرار حازم: "يمكنك أن تفعلي أكثر من هذا بكثير. فقط افعلي شيئا. اذهبي في نزهة سيرا على الأقدام". وهذا ما فعلته. استمتعت بنزهاتها كثيرا لدرجة أنها أرادت أن تفعل المزيد. ركضت مسافات طويلة. قررت أن تتمرن في النادي الرياضي؛ وعندما اكتشفت رفع الأثقال عرفت أن هذه هي الرياضة المناسبة لها. تغيرت حياة آنا عندما قررت أن تبدأ المنافسة في العديد من البلدان وأصبحت مشهورة جدا في جميع أنحاء العالم.\nتعتقد أن على كل شخص أن يقرر ويجد رياضة يحبها، ويمارسها. وتقول إن الرياضة جيدة، فهي تصنع السلام وتوحد الأمم.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Anna was a doctor.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 26 (السكربت): "there was a journalist named Anna."', tr: 'كانت آنا طبيبة.' },
                { q: 'She enjoyed her walks.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 26 (السكربت): "She enjoyed her walks so much she wanted to do more."', tr: 'استمتعت بنزهاتها سيرا على الأقدام.' },
                { q: 'Anna ran short distances.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 26 (السكربت): "She ran long distances."', tr: 'ركضت آنا مسافات قصيرة.' },
                { q: 'Weightlifting became her favourite sport.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 26 (السكربت): "when she discovered weightlifting she knew this was the sport for her."', tr: 'أصبح رفع الأثقال رياضتها المفضلة.' },
                { q: 'According to Anna, sport unites nations.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 26 (السكربت): "She says sport is good, it creates peace and unites nations."', tr: 'وفقا لآنا، الرياضة توحد الأمم.' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: Choose (vocabulary, grammar, prepositions, irregular verbs) ─────────────
    {
      q: 3,
      title: 'Choose the correct answer',
      page: '32 – 36',
      hint: '',
      items: [
        // Official past-paper items (2022 – 2024)
        { kind: 'mcq', page: 24, mark: 5, exam: { year: 2022 }, q: 'She…. from university last year.', options: ['divided', 'graduated', 'practiced', 'studied'], answer: 1, why: 'كتاب الأنشطة ص 24 (Vocabulary 3): "She graduated from university this year." — graduate from university = تخرّج من الجامعة.', tr: 'تخرجت من الجامعة العام الماضي.' },
        { kind: 'mcq', page: 25, mark: 5, exam: { year: 2022 }, q: '…… interrupt me when I am speaking.', options: ['Let\'s', 'Didn\'t', 'Don\'t', 'Be'], answer: 2, why: 'كتاب الأنشطة ص 25 (Exercise A4): "Please, don\'t interrupt me when I am speaking." — الأمر المنفي: "We use (do not) + the base form of the verb."', tr: 'لا تقاطعني عندما أتكلم.' },
        { kind: 'mcq', page: 34, mark: 5, exam: { year: 2024 }, q: '……..drive too fast, please! I get sick easily.', options: ['Didn\'t', 'Haven\'t', 'Can\'t', 'Don\'t'], answer: 3, why: 'كتاب الطالب ص 34 (Exercise A3): "Don\'t drive too fast, please! I get sick easily." — الأمر المنفي بـ do not (don\'t) + الفعل بالمصدر.', tr: 'لا تقد بسرعة كبيرة، من فضلك! أنا أمرض بسهولة.' },
        // Key words (كتاب الطالب ص 33)
        { kind: 'mcq', page: 33, mark: 5, q: 'To behave in a way to make people believe something that is not true means to ……', options: ['quit', 'pretend', 'frustrate', 'persist'], answer: 1, why: 'كتاب الطالب ص 33 (Key Words): "pretend: behave in a way to make people believe something that is not true".', tr: 'معنى الكلمة pretend: أن تتصرف بطريقة تجعل الناس يصدقون شيئا غير صحيح (يتظاهر).' },
        { kind: 'mcq', page: 33, mark: 5, q: 'Someone who is unusually intelligent or very smart is ……', options: ['a genius', 'a teacher', 'a villager', 'a passenger'], answer: 0, why: 'كتاب الطالب ص 33 (Key Words): "a genius: someone who is unusually intelligent or very smart".', tr: 'معنى الكلمة genius: شخص ذكي بشكل غير عادي أو ذكي جدا (عبقري).' },
        { kind: 'mcq', page: 33, mark: 5, q: 'To make somebody feel annoyed means to ……', options: ['pretend', 'quit', 'frustrate', 'enrol'], answer: 2, why: 'كتاب الطالب ص 33 (Key Words): "frustrate: to make somebody feel annoyed".', tr: 'معنى الكلمة frustrate: أن تجعل شخصا يشعر بالانزعاج (يحبط).' },
        { kind: 'mcq', page: 33, mark: 5, q: 'The word "quit" means ……', options: ['stop doing something', 'start doing something', 'continue doing something', 'enjoy doing something'], answer: 0, why: 'كتاب الطالب ص 33 (Key Words): "quit: stop doing something".', tr: 'معنى الكلمة quit: أن تتوقف عن فعل شيء (يستسلم، يترك).' },
        { kind: 'mcq', page: 33, mark: 5, q: 'My father was a …… at storytelling.', options: ['genius', 'experiments', 'persisted', 'frustrates'], answer: 0, why: 'كتاب الطالب ص 33 (Vocabulary): "My father was a genius at storytelling."', tr: 'كان أبي عبقريا في رواية القصص.' },
        { kind: 'mcq', page: 33, mark: 5, q: 'His …… showed that lightning was a kind of electricity.', options: ['genius', 'experiments', 'footsteps', 'instrument'], answer: 1, why: 'كتاب الطالب ص 33 (Vocabulary): "His experiments showed that lightning was a kind of electricity."', tr: 'أظهرت تجاربه أن البرق نوع من الكهرباء.' },
        { kind: 'mcq', page: 33, mark: 5, q: 'She …… with her studies in spite of financial problems.', options: ['pretended', 'frustrated', 'quit', 'persisted'], answer: 3, why: 'كتاب الطالب ص 33 (Vocabulary): "She persisted with her studies in spite of financial problems."', tr: 'ثابرت في دراستها رغم المشاكل المالية.' },
        { kind: 'mcq', page: 33, mark: 5, q: 'Failing more than once …… students.', options: ['frustrates', 'persists', 'pretends', 'graduates'], answer: 0, why: 'كتاب الطالب ص 33 (Vocabulary): "Failing more than once frustrates students."', tr: 'الرسوب أكثر من مرة يحبط الطلاب.' },
        // Key words (كتاب الأنشطة ص 24)
        { kind: 'mcq', page: 24, mark: 5, q: 'After a long time, or after a lot of things have happened, means ……', options: ['specifically', 'eventually', 'regularly', 'firmly'], answer: 1, why: 'كتاب الأنشطة ص 24 (Key Words): "eventually: after a long time, or after a lot of things have happened".', tr: 'معنى الكلمة eventually: بعد وقت طويل، أو بعد حدوث أشياء كثيرة (في النهاية).' },
        { kind: 'mcq', page: 24, mark: 5, q: 'To arrange to join a school, university or course means to ……', options: ['garner', 'graduate', 'enrol', 'prove'], answer: 2, why: 'كتاب الأنشطة ص 24 (Key Words): "enrol: to arrange to join a school, university or course".', tr: 'معنى الكلمة enrol: أن ترتب للالتحاق بمدرسة أو جامعة أو دورة (يلتحق).' },
        { kind: 'mcq', page: 24, mark: 5, q: 'Something successful that is achieved after hard work is ……', options: ['an accomplishment', 'a performance', 'an instrument', 'a showcase'], answer: 0, why: 'كتاب الأنشطة ص 24 (Key Words): "accomplishment: something successful that is achieved after hard work".', tr: 'معنى الكلمة accomplishment: شيء ناجح يتحقق بعد عمل شاق (إنجاز).' },
        { kind: 'mcq', page: 24, mark: 5, q: 'When the audience stands up and claps, it is ……', options: ['a showcase', 'a standing ovation', 'an exhibit', 'a collection'], answer: 1, why: 'كتاب الأنشطة ص 24 (Key Words): "standing ovation: when the audience stands up and clap".', tr: 'معنى الكلمة standing ovation: عندما يقف الجمهور ويصفق (تصفيق الجمهور وقوفاً).' },
        { kind: 'mcq', page: 24, mark: 5, q: 'To take or collect something, especially information, means to ……', options: ['garner', 'implement', 'enrol', 'pretend'], answer: 0, why: 'كتاب الأنشطة ص 24 (Key Words): "garner: to take or collect something, especially information".', tr: 'معنى الكلمة garner: أن تأخذ أو تجمع شيئا، خاصة المعلومات (يحظى، يجمع).' },
        { kind: 'mcq', page: 24, mark: 5, q: 'He heard someone\'s …… in the hall.', options: ['performance', 'footsteps', 'instrument', 'accomplishment'], answer: 1, why: 'كتاب الأنشطة ص 24 (Vocabulary): "He heard someone\'s footsteps in the hall."', tr: 'سمع وقع خطوات شخص ما في القاعة.' },
        { kind: 'mcq', page: 24, mark: 5, q: 'She gave the greatest …… of her career.', options: ['footsteps', 'instrument', 'performance', 'genius'], answer: 2, why: 'كتاب الأنشطة ص 24 (Vocabulary): "She gave the greatest performance of her career."', tr: 'قدمت أعظم أداء في مسيرتها.' },
        // The Imperative (كتاب الطالب ص 34، كتاب الأنشطة ص 25)
        { kind: 'mcq', page: 25, mark: 5, q: '…… warmly so you don\'t get cold outside. It\'s snowing!', options: ['Dressing', 'Dresses', 'Dress', 'To dress'], answer: 2, why: 'كتاب الأنشطة ص 25: "Dress warmly so you don\'t get cold outside." — الأمر المثبت = الفعل بصيغته الأساسية (base form).', tr: 'البس ملابس دافئة حتى لا تشعر بالبرد في الخارج. إنها تثلج!' },
        { kind: 'mcq', page: 25, mark: 5, q: '…… after you eat a big meal. It\'s not a good idea.', options: ['Exercise', 'Don\'t exercise', 'Not exercise', 'Doesn\'t exercise'], answer: 1, why: 'كتاب الأنشطة ص 25: "Don\'t exercise after you eat a big meal." — الأمر المنفي = do not (don\'t) + base form.', tr: 'لا تمارس الرياضة بعد أن تأكل وجبة كبيرة. إنها ليست فكرة جيدة.' },
        { kind: 'mcq', page: 25, mark: 5, q: '…… careful! You\'re standing on my foot.', options: ['To be', 'Being', 'Are', 'Be'], answer: 3, why: 'كتاب الأنشطة ص 25: "Be careful!" — "We use the base form of the verb."', tr: 'انتبه! أنت تقف على قدمي.' },
        { kind: 'mcq', page: 25, mark: 5, q: 'Please …… down and open your books.', options: ['sit', 'sits', 'sitting', 'to sit'], answer: 0, why: 'كتاب الأنشطة ص 25: "Please sit down and open your books." — الأمر بالصيغة الأساسية للفعل.', tr: 'من فضلكم اجلسوا وافتحوا كتبكم.' },
        { kind: 'mcq', page: 25, mark: 5, q: 'The kitchen is really dirty! So …… the dishes now!', options: ['does', 'did', 'do', 'doing'], answer: 2, why: 'كتاب الأنشطة ص 25: "So do the dishes now! And vacuum the floor!"', tr: 'المطبخ متسخ حقا! لذلك اغسل الصحون الآن!' },
        { kind: 'mcq', page: 25, mark: 5, q: '…… make the same mistake twice.', options: ['Doesn\'t', 'Don\'t', 'Not', 'Didn\'t'], answer: 1, why: 'كتاب الأنشطة ص 25: "Don\'t make the same mistake twice." — We use (do not) + the base form of the verb.', tr: 'لا ترتكب الخطأ نفسه مرتين.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'Be …… ! This is a library. People are studying.', options: ['quiet', 'quietly', 'quietness', 'to quiet'], answer: 0, why: 'كتاب الطالب ص 34: "Be quiet! This is a library. People are studying."', tr: 'التزم الهدوء! هذه مكتبة. الناس يدرسون.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'When you get to the corner, …… right.', options: ['turns', 'turning', 'turned', 'turn'], answer: 3, why: 'كتاب الطالب ص 34: "When you get to the corner, turn right." — أمر لإعطاء تعليمات (Give Instruction).', tr: 'عندما تصل إلى الزاوية، انعطف يمينا.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'Where\'s mum? She\'s taking a nap. Please don\'t …… her up.', options: ['wakes', 'wake', 'waking', 'woke'], answer: 1, why: 'كتاب الطالب ص 34: "Please don\'t wake her up." — بعد don\'t الفعل بصيغته الأساسية.', tr: 'أين أمي؟ إنها تأخذ قيلولة. من فضلك لا توقظها.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'The bus leaves on time every day. …… be late.', options: ['Doesn\'t', 'Not', 'Don\'t', 'No'], answer: 2, why: 'كتاب الطالب ص 34: "The bus leaves on time every day. Don\'t be late."', tr: 'تغادر الحافلة في موعدها كل يوم. لا تتأخر.' },
        // Prepositions
        { kind: 'mcq', page: 32, mark: 5, q: 'Edison\'s mother decided to educate young Thomas …… home.', options: ['in', 'at', 'on', 'to'], answer: 1, why: 'كتاب الطالب ص 32: "decided to educate young Thomas at home."', tr: 'قررت والدة إديسون تعليم توماس الصغير في المنزل.' },
        { kind: 'mcq', page: 23, mark: 5, q: 'Her designs aimed specifically …… people with Down Syndrome.', options: ['at', 'in', 'on', 'of'], answer: 0, why: 'كتاب الأنشطة ص 23: "Her designs aimed specifically at people with Down Syndrome."', tr: 'تستهدف تصميماتها الأشخاص المصابين بمتلازمة داون بشكل خاص.' },
        { kind: 'mcq', page: 23, mark: 5, q: 'Sujeet Desai is …… Buffalo, New York.', options: ['at', 'of', 'from', 'to'], answer: 2, why: 'كتاب الأنشطة ص 23: "Sujeet Desai is from Buffalo, New York."', tr: 'سوجيت ديساي من بوفالو، نيويورك.' },
        // Irregular verbs
        { kind: 'mcq', page: 32, mark: 5, q: 'Edison\'s mother …… the letter and decided to educate young Thomas at home.', options: ['hided', 'hidden', 'hid', 'hides'], answer: 2, why: 'كتاب الطالب ص 32: "Edison\'s mother hid the letter." — hide – hid – hidden.', tr: 'أخفت والدة إديسون الرسالة وقررت تعليم توماس الصغير في المنزل.' },
        { kind: 'mcq', page: 33, mark: 5, q: 'He …… up and set up a laboratory at home.', options: ['grew', 'growed', 'grown', 'grows'], answer: 0, why: 'كتاب الطالب ص 33: "He grew up and set up a laboratory at home." — grow – grew – grown.', tr: 'ترعرع وأنشأ مختبرا في المنزل.' },
        { kind: 'mcq', page: 23, mark: 5, q: 'In 2009, Pablo Pineda …… the Silver Shell Award.', options: ['winned', 'won', 'wins', 'win'], answer: 1, why: 'كتاب الأنشطة ص 23: "In 2009, he won the Silver Shell Award." — win – won – won.', tr: 'في عام 2009، فاز بابلو بينيدا بجائزة الصدفة الفضية.' },
      ],
    },

    // ───────────── D: Ask about the underlined words ─────────────
    {
      q: 4,
      title: 'Ask about the underlined words',
      page: '32 – 36',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 33, mark: 10, q: 'Salma: ……………\nJohn: The teacher gave Edison [a letter].', points: [P('What did the teacher give Edison?', 'what did the teacher give edison', 'what did the teacher give him')], why: 'كتاب الطالب ص 33 (B1): "What did the teacher give Edison? → The teacher gave Edison a letter."', tr: 'أعطى المعلم إديسون رسالة. ← ماذا أعطى المعلم إديسون؟' },
        { kind: 'recall', ask: 'answer', page: 33, mark: 10, q: 'Salma: ……………\nJohn: He began his experiments [at home].', points: [P('Where did he begin his experiments?', 'where did he begin his experiments', 'where did edison begin his experiments')], why: 'كتاب الطالب ص 33 (B2): "Where did he begin his experiments? → He began his experiments at home."', tr: 'بدأ تجاربه في المنزل. ← أين بدأ تجاربه؟' },
        { kind: 'recall', ask: 'answer', page: 33, mark: 10, q: 'Salma: ……………\nJohn: He was [30 years old] when he invented the phonograph.', points: [P('How old was he when he invented the phonograph?', 'how old was he when he invented the phonograph', 'how old was edison when he invented the phonograph')], why: 'كتاب الطالب ص 33 (B4): "How old was he when he invented the phonograph? → He was 30 years old."', tr: 'كان عمره 30 عاما عندما اخترع الفونوغراف. ← كم كان عمره عندما اخترع الفونوغراف؟' },
        { kind: 'recall', ask: 'answer', page: 32, mark: 10, q: 'Salma: ……………\nJohn: Edison\'s mother [hid the letter].', points: [P('What did Edison\'s mother do?', 'what did edisons mother do', 'what did edison s mother do', 'what did his mother do', 'what did she do')], why: 'كتاب الطالب ص 32: "Edison\'s mother hid the letter and decided to educate young Thomas at home." — السؤال عن الفعل: What did … do?', tr: 'أخفت والدة إديسون الرسالة. ← ماذا فعلت والدة إديسون؟' },
        { kind: 'recall', ask: 'answer', page: 24, mark: 10, q: 'Salma: ……………\nJohn: She designed clothes [for people with Down Syndrome].', points: [P('For whom did she design clothes?', 'for whom did she design clothes', 'who did she design clothes for', 'for whom did isabella design clothes', 'who did isabella design clothes for')], why: 'كتاب الأنشطة ص 24 (A1): "For whom did Isabella design clothes? → She designed clothes for people with Down Syndrome."', tr: 'صممت ملابس للأشخاص المصابين بمتلازمة داون. ← لمن صممت الملابس؟' },
        { kind: 'recall', ask: 'answer', page: 24, mark: 10, q: 'Salma: ……………\nJohn: He received a standing ovation [because his performance was great].', points: [P('Why did he receive a standing ovation?', 'why did he receive a standing ovation', 'why did sujeet desai receive a standing ovation', 'why did desai receive a standing ovation')], why: 'كتاب الأنشطة ص 24 (A2): "Why do you think Sujeet Desai received a standing ovation? → He received a standing ovation because his performance was great."', tr: 'حظي بحفاوة بالغة لأن أداءه كان رائعا. ← لماذا حظي بحفاوة بالغة؟' },
        { kind: 'recall', ask: 'answer', page: 23, mark: 10, q: 'Salma: ……………\nJohn: Sujeet Desai is [from Buffalo, New York].', points: [P('Where is Sujeet Desai from?', 'where is sujeet desai from', 'where is he from', 'where is desai from')], why: 'كتاب الأنشطة ص 23: "Sujeet Desai is from Buffalo, New York."', tr: 'سوجيت ديساي من بوفالو، نيويورك. ← من أين سوجيت ديساي؟' },
        { kind: 'recall', ask: 'answer', page: 23, mark: 10, q: 'Salma: ……………\nJohn: Desai can play [seven] instruments.', points: [P('How many instruments can Desai play?', 'how many instruments can desai play', 'how many instruments can he play', 'how many instruments can sujeet desai play')], why: 'كتاب الأنشطة ص 23: "All in all, Desai can play seven instruments."', tr: 'يستطيع ديساي العزف على سبع آلات. ← كم آلة يستطيع ديساي العزف عليها؟' },
        { kind: 'recall', ask: 'answer', page: 23, mark: 10, q: 'Salma: ……………\nJohn: Pablo Pineda won the Silver Shell Award [in 2009].', points: [P('When did Pablo Pineda win the Silver Shell Award?', 'when did pablo pineda win the silver shell award', 'when did he win the silver shell award', 'when did pineda win the silver shell award')], why: 'كتاب الأنشطة ص 23: "In 2009, he won the Silver Shell Award at the International Film Festival."', tr: 'فاز بابلو بينيدا بجائزة الصدفة الفضية في عام 2009. ← متى فاز بابلو بينيدا بجائزة الصدفة الفضية؟' },
        { kind: 'recall', ask: 'answer', page: 35, mark: 10, q: 'Salma: ……………\nJohn: We brought [1000] trees to plant in the forest.', points: [P('How many trees did you bring?', 'how many trees did you bring', 'how many trees did you bring to plant in the forest')], why: 'كتاب الطالب ص 35 (السكربت): "we brought 1000 trees to plant in the forest."', tr: 'أحضرنا 1000 شجرة لنزرعها في الغابة. ← كم شجرة أحضرتم؟' },
        { kind: 'recall', ask: 'answer', page: 26, mark: 10, q: 'Salma: ……………\nJohn: Anna was [a journalist].', points: [P('What was Anna?', 'what was anna', 'what was she', 'what was annas job', 'what did anna do')], why: 'كتاب الأنشطة ص 26 (السكربت): "there was a journalist named Anna."', tr: 'كانت آنا صحفية. ← ماذا كانت آنا؟' },
      ],
    },

    // ───────────── E: Choose the wrong part ─────────────
    {
      q: 5,
      title: 'Choose the wrong part',
      page: '32 – 36',
      hint: '',
      items: [
        { kind: 'mcq', page: 33, mark: 5, q: 'Edison (a) were (b) homeschooled (c) by his (d) mother\'s decision.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 33: "Edison was homeschooled by his mother\'s decision." — الفاعل مفرد: were ← was.', tr: 'تلقى إديسون تعليمه في المنزل بقرار والدته.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Edison\'s mother (a) hid the letter and (b) decide (c) to educate young Thomas (d) at home.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 32: "Edison\'s mother hid the letter and decided to educate young Thomas at home." — decide ← decided (ماضٍ مثل hid).', tr: 'أخفت والدة إديسون الرسالة وقررت تعليم توماس الصغير في المنزل.' },
        { kind: 'mcq', page: 25, mark: 5, q: 'Please, (a) doesn\'t (b) interrupt me (c) when I (d) am speaking.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الأنشطة ص 25: "Please, don\'t interrupt me when I am speaking." — الأمر المنفي بـ do not (don\'t): doesn\'t ← don\'t.', tr: 'من فضلك، لا تقاطعني عندما أتكلم.' },
        { kind: 'mcq', page: 25, mark: 5, q: '(a) Don\'t (b) to make (c) the same mistake (d) twice.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 25: "Don\'t make the same mistake twice." — بعد don\'t الفعل بلا to: to make ← make.', tr: 'لا ترتكب الخطأ نفسه مرتين.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'Be (a) quietly! This (b) is a library. People (c) are (d) studying.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 34: "Be quiet! This is a library. People are studying." — بعد be صفة وليس ظرف: quietly ← quiet.', tr: 'التزم الهدوء! هذه مكتبة. الناس يدرسون.' },
        { kind: 'mcq', page: 23, mark: 5, q: 'All in all, Desai (a) can (b) plays (c) seven (d) instruments.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 23: "All in all, Desai can play seven instruments." — بعد can الفعل بصيغته الأساسية: plays ← play.', tr: 'إجمالا، يستطيع ديساي العزف على سبع آلات.' },
        { kind: 'mcq', page: 23, mark: 5, q: 'In 2009, Pineda (a) win (b) the Silver Shell Award (c) at the International Film Festival (d) for his role.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الأنشطة ص 23: "In 2009, he won the Silver Shell Award at the International Film Festival for his role in YoTambien." — ماضي: win ← won.', tr: 'في عام 2009، فاز بينيدا بجائزة الصدفة الفضية في مهرجان السينما الدولي عن دوره.' },
      ],
    },

    // ───────────── F: Write a 50-word paragraph ─────────────
    {
      q: 6,
      title: 'Write a 50-word paragraph',
      page: '35',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 35,
          mark: 40,
          need: 3,
          q: 'You\'re at school and you hear people making fun of someone in your class. You decided to defend him. Write what you would do.\n- to be kind\n- to defend your colleague who is being bullied',
          tr: 'أنت في المدرسة وتسمع أشخاصا يسخرون من شخص في صفك. قررت أن تدافع عنه. اكتب ماذا ستفعل — أن تكون لطيفا، أن تدافع عن زميلك الذي يتعرض للتنمر.',
          points: [
            P('Bullying is wrong, and we must respect everyone.', 'bullying is wrong', 'respect everyone'),
            P('One day at school, I heard some students bullying my friend because he was short.', 'students bullying', 'my friend', 'making fun'),
            P('I decided to defend him.', 'defend him', 'decided to defend'),
            P('First, I told them to stop and explained that their words were hurtful.', 'told them to stop', 'hurtful'),
            P('Then, I talked to the teacher.', 'talked to the teacher', 'the teacher'),
            P('Finally, my friend felt better, and we became closer.', 'felt better', 'became closer'),
          ],
          why: 'كتاب الطالب ص 35 (Writing): "Let\'s say you\'re at school and you hear people making fun of someone in your class. Write what you would do." — الدليل ص 38: Answers vary، فالفقرة المعروضة نموذج للتدريب فقط على حلّ «الدفاع عن زميلك».',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 26,
          mark: 40,
          need: 3,
          q: 'Write a short biography about a famous person you know.\n- A biography is a story written about someone\'s life.\n- Write in time order: birth, childhood, young adulthood, adulthood …',
          tr: 'اكتب سيرة قصيرة عن شخص مشهور تعرفه — السيرة قصة تكتب عن حياة شخص ما؛ اكتب بالترتيب الزمني: الولادة، الطفولة، بداية الشباب، مرحلة البلوغ…',
          points: [
            P('Nelson Mandela was a famous leader from South Africa.', 'famous leader', 'south africa'),
            P('He was born in 1918 and spent many years fighting for freedom and equality.', 'born in', 'freedom', 'equality'),
            P('He was imprisoned for 27 years because of his beliefs.', 'imprisoned', '27 years'),
            P('After his release he became the first black president of his country.', 'first black president', 'president'),
            P('Many people admire him for his courage and his work for peace.', 'admire him', 'courage', 'peace'),
          ],
          why: 'كتاب الأنشطة ص 26 (Writing): "Write a short biography about a famous person you know." — "Most biographies are written in time order: birth, childhood, teenage years, young adulthood, adulthood, old age." الدليل ص 39: Answers vary، فالفقرة المعروضة نموذج للتدريب فقط مرتبة زمنياً.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 33,
          mark: 40,
          need: 3,
          q: 'Write about Thomas Edison.\n- What did his mother decide?\n- What did he do when he grew up?\n- What did he say about his mother?',
          tr: 'اكتب عن توماس إديسون — ماذا قررت والدته؟ ماذا فعل عندما كبر؟ ماذا قال عن والدته؟',
          points: [
            P('Edison\'s teacher wrote that Edison was mentally ill and wouldn\'t be allowed in school anymore.', 'mentally ill', 'teacher wrote'),
            P('His mother hid the letter and decided to educate him at home.', 'educate him at home', 'at home', 'hid the letter'),
            P('He grew up and set up a laboratory at home and began his own experiments.', 'laboratory', 'experiments'),
            P('At the age of 30, Edison invented the phonograph.', 'phonograph', 'invented'),
            P('He suffered through failure numerous times, but he persisted.', 'persisted', 'failure'),
            P('He said his mother believed in him and made him one of the greatest inventors.', 'believed in', 'greatest inventors'),
          ],
          why: 'كتاب الطالب ص 32 – 33: الفقرة مبنية من جمل نص «Mothers\' Decisions can Change the World».',
        },
      ],
    },
  ],
}
