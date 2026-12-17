import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع – الوحدة 8 «At Risk»، الموديول 4 «On The Edge»، كتاب الطالب ص 47 – 51 (+ ص 52 – 54 نهاية الموديول: القصة)،
// وكتاب الأنشطة ص 37 – 41. المرجع: research/english-grade9/notes/u-8.md (+ _مواضيع تاسع.pdf للفقرات النموذجية).
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، wish، أحرف جر، أفعال شاذة)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// ما في صفحة لفظ بالوحدة 8 (الـ unit plan بيذكر /e/ بس ما في محتوى)، فما في أسئلة أصوات.
// ⚠ الدليل ص 47 بيقول Listening A1 = T، بس النص المسموع «three or four hours» ← اعتمدنا F متل النص.
export const eng_8: LessonContent = {
  id: 'eng-8',
  title: 'At Risk',
  pages: '47 – 54',
  unitKey: 'eng-4',
  rules: { page: '47', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: '',
      page: '48 – 54',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 48,
          q: `Sky Walkers\nA selfie is a self-portrait photograph, typically taken with a digital camera or a smart phone, which may be held in the hand or supported by a selfie stick. Selfies are often shared on social media services such as Facebook, Twitter, Snapchat, and Instagram.\nWhen Marat Dupri bought his camera, he decided he would shoot nice landscape pictures. Feeling it might not have been the most original idea ever, he started to spice things up by climbing up higher and higher structures, using no safety equipment at all. Marat Dupri earned the name of "The sky walker"; and quickly, dozens of people followed his footsteps, trying to get the most incredible views.\nThen most people began to take dangerous selfies while travelling. They began scaling skyscrapers, cliffs and bridges to capture a photo to remember. Almost everyone has taken out their smart phones to snap a photo of themselves. But many studies showed that when taken in dangerous circumstances, selfies can cause death.`,
          tr: 'سكاي ووكرز (متسلقو السماء)\nصورة السيلفي هي صورة ذاتية، وعادة ما يتم التقاطها بكاميرا رقمية أو هاتف ذكي، ويمكن حملها في اليد أو دعمها بواسطة عصا سيلفي. غالبًا ما تتم مشاركة صور السيلفي على خدمات وسائل التواصل الاجتماعي مثل فيسبوك وتويتر وسناب شات وانستغرام.\nعندما اشترى مارات دوبري كاميرته، قرر أنه سيلتقط صورًا جميلة للمناظر الطبيعية. وبشعوره أنها ربما لم تكن الفكرة الأكثر إبداعًا على الإطلاق، بدأ في إضفاء الإثارة على الأمور من خلال تسلق المباني الأعلى فالأعلى، دون استخدام أي معدات أمان على الإطلاق. حصل مارات دوبري على اسم "سكاي ووكر"، وسرعان ما اتبع العشرات خطاه في محاولة للحصول على أكثر المناظر التي لا تصدق.\nثم بدأ معظم الناس في التقاط صور سيلفي خطيرة أثناء السفر. بدؤوا في تسلق ناطحات السحاب والمنحدرات والجسور لالتقاط صورة لا تنسى. لقد أخرج الجميع تقريبًا هواتفهم الذكية لالتقاط صورة لأنفسهم. لكن العديد من الدراسات أظهرت أنه عند التقاط صور السيلفي في ظروف خطيرة، يمكن أن تسبب الموت.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'People typically take selfies with ……', choices: ['a selfie stick only', 'a digital camera or a smart phone', 'a landscape camera', 'social media services'], answer: 1, mark: 10, why: `كتاب الطالب ص 48: "A selfie is a self-portrait photograph, typically taken with a digital camera or a smart phone."`, tr: 'يلتقط الناس صور السيلفي عادة باستخدام ……' },
                { q: 'When Marat Dupri bought his camera, he decided he would shoot ……', choices: ['dangerous selfies', 'pictures of skyscrapers', 'nice landscape pictures', 'photos of his friends'], answer: 2, mark: 10, why: `كتاب الطالب ص 48: "When Marat Dupri bought his camera, he decided he would shoot nice landscape pictures."`, tr: 'عندما اشترى مارات دوبري كاميرته، قرر أنه سيلتقط ……' },
                { q: 'Marat Dupri climbed up higher and higher structures using ……', choices: ['a selfie stick', 'strong ropes', 'his smart phone', 'no safety equipment at all'], answer: 3, mark: 10, why: `كتاب الطالب ص 48: "climbing up higher and higher structures, using no safety equipment at all."`, tr: 'تسلق مارات دوبري مباني أعلى فأعلى مستخدمًا ……' },
                { q: 'Marat Dupri earned the name of ……', choices: ['"The sky walker"', '"The selfie man"', '"The landscape artist"', '"The bridge climber"'], answer: 0, mark: 10, why: `كتاب الطالب ص 48: "Marat Dupri earned the name of "The sky walker"."`, tr: 'حصل مارات دوبري على اسم ……' },
                { q: 'Many studies showed that selfies can cause death when they are taken ……', choices: ['on social media', 'in dangerous circumstances', 'with a selfie stick', 'while travelling by plane'], answer: 1, mark: 10, why: `كتاب الطالب ص 48: "when taken in dangerous circumstances, selfies can cause death."`, tr: 'أظهرت دراسات كثيرة أن صور السيلفي قد تسبب الموت عندما تُلتقط ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 37,
          q: `On the Edge of Innocence\nA poor family was living happily until the son felt severely ill. It was clear from the medical analysis and laboratory tests that he had got a tumour in his head.\n"Your son's condition is critical. He needs a miracle to survive.", the doctor said. After she had heard the doctor's words the little daughter rushed to the nearest pharmacy with the only pound she had in her money box. "Give me a miracle, please," she said putting the pound on the table. The pharmacist was busy talking to his brother. After a while he replied, "who told you I sell miracles?" Suddenly the pharmacist's brother kneeled asking her, "tell me, sweetie, why do you need a miracle?" Without thinking, "I don't know, the doctor says my brother needs a miracle for an operation not to die."Is this pound enough?" "One pound is exactly enough", he answered with a big smile and a tender voice. This man was Carlton Armstrong, the famous nerve surgeon who performed the operation successfully and took one pound for it.`,
          tr: 'على حافة البراءة\nكانت عائلة فقيرة تعيش بسعادة حتى شعر الابن بمرض شديد. كان واضحًا من التحاليل الطبية والفحوصات المخبرية أنه مصاب بورم في رأسه.\nقال الطبيب: "حالة ابنك حرجة. يحتاج إلى معجزة للبقاء على قيد الحياة". بعد أن سمعت كلمات الطبيب، هرعت الابنة الصغيرة إلى أقرب صيدلية ومعها الجنيه الوحيد الذي كانت تملكه في حصّالتها. "أعطني معجزة من فضلك"، قالت وهي تضع الجنيه على الطاولة. كان الصيدلي مشغولًا بالتحدث مع أخيه. وبعد فترة قال: "من قال لك إني أبيع المعجزات؟" وفجأة جثا شقيق الصيدلي يسألها: "قولي لي يا حلوتي، لماذا تحتاجين معجزة؟" بدون تفكير: "لا أعرف، يقول الطبيب إن أخي يحتاج إلى معجزة في عملية جراحية حتى لا يموت. هل هذا الجنيه كافٍ؟" "الجنيه الواحد يكفي بالضبط"، أجاب بابتسامة كبيرة وصوت رقيق. كان هذا الرجل كارلتون أرمسترونغ، جراح الأعصاب الشهير الذي أجرى العملية بنجاح وتقاضى جنيهًا واحدًا.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The son had got …… in his head.', choices: ['a small cut', 'a tumour', 'a headache', 'a broken bone'], answer: 1, mark: 10, why: `كتاب الأنشطة ص 37: "he had got a tumour in his head."`, tr: 'كان الابن مصابًا بـ …… في رأسه.' },
                { q: 'The doctor said the boy\'s condition was ……', choices: ['good', 'getting better', 'not serious', 'critical'], answer: 3, mark: 10, why: `كتاب الأنشطة ص 37: "Your son's condition is critical. He needs a miracle to survive."`, tr: 'قال الطبيب إن حالة الصبي ……' },
                { q: 'The little daughter went to the pharmacy with ……', choices: ['the only pound she had', 'ten pounds', 'her father\'s money', 'no money at all'], answer: 0, mark: 10, why: `كتاب الأنشطة ص 37: "rushed to the nearest pharmacy with the only pound she had in her money box."`, tr: 'ذهبت الابنة الصغيرة إلى الصيدلية ومعها ……' },
                { q: 'Carlton Armstrong was ……', choices: ['the pharmacist', 'the girl\'s father', 'a famous nerve surgeon', 'the boy\'s doctor'], answer: 2, mark: 10, why: `كتاب الأنشطة ص 37: "This man was Carlton Armstrong, the famous nerve surgeon who performed the operation successfully."`, tr: 'كان كارلتون أرمسترونغ ……' },
                { q: 'The word "tender" in the text means ……', choices: ['serious and dangerous', 'kind, gentle and loving', 'loud and angry', 'impossible to believe'], answer: 1, mark: 10, why: `كتاب الأنشطة ص 38: tender = "kind, gentle and loving".`, tr: 'كلمة "tender" في النص تعني ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 54,
          q: `The Boastful Turtle\nOnce upon a time there was a turtle who had a dream. His dream was that he wanted to fly. The turtle was always unsatisfied and angry because his flippers weren't wings and his shell made him too heavy to fly. The turtle, finally, asked a goose if she could help him to try flying. The geese wanted to help the turtle and began to think of a way that could make his dream true. Finally, they came up with an idea. They decided that two of the geese would hold a stick which the turtle could hold with his strong mouth.\nWhile the geese were flying, the selfish turtle couldn't help keeping silent. He looked at all the turtles who were swimming in the river below. He opened his mouth boasting about how wonderful flying was and that they would never fly like him. But he forgot that the moment he opened his mouth he would fall down and never fly or even swim again.`,
          tr: 'السلحفاة المتفاخرة\nذات مرة كان هناك سلحفاة لديه حلم. كان حلمه أنه يريد الطيران. كانت السلحفاة دائمًا غير راضية وغاضبة لأن زعانفها لم تكن أجنحة، وصدفته جعلته ثقيلًا جدًا ليطير. أخيرًا، سألت السلحفاة أوزة إذا كان بإمكانها مساعدته في محاولة الطيران. أراد الأوز مساعدة السلحفاة وبدؤوا يفكرون في طريقة تجعل حلمه حقيقة. أخيرًا، توصلوا إلى فكرة. قرروا أن تحمل اثنتان من الأوز عصا يمكن للسلحفاة حملها بفمه القوي.\nبينما كانت الأوز تطير، لم تستطع السلحفاة الأنانية أن تظل صامتة. نظر إلى جميع السلاحف التي كانت تسبح في النهر تحته. وفتح فمه متفاخرًا بمدى روعة الطيران وأنهم لن يطيروا مثله أبدًا. لكنه نسي أنه في اللحظة التي يفتح فيها فمه سيسقط ولن يطير أو حتى يسبح مرة أخرى.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The turtle\'s dream was to ……', choices: ['swim faster', 'fly', 'have a new shell', 'live with the geese'], answer: 1, mark: 10, why: `كتاب الطالب ص 54: "His dream was that he wanted to fly."`, tr: 'كان حلم السلحفاة أن ……' },
                { q: 'The turtle couldn\'t fly because ……', choices: ['the geese didn\'t help him', 'he was afraid of flying', 'his mouth wasn\'t strong', 'his flippers weren\'t wings and his shell made him too heavy'], answer: 3, mark: 10, why: `كتاب الطالب ص 54: "because his flippers weren't wings and his shell made him too heavy to fly."`, tr: 'لم تستطع السلحفاة الطيران لأن ……' },
                { q: 'The turtle asked …… to help him to try flying.', choices: ['a goose', 'a frog', 'another turtle', 'a fish'], answer: 0, mark: 10, why: `كتاب الطالب ص 54: "The turtle, finally, asked a goose if she could help him to try flying."`, tr: 'طلبت السلحفاة من …… أن يساعدها في محاولة الطيران.' },
                { q: 'Two of the geese held ……', choices: ['the turtle\'s shell', 'a rope', 'a stick', 'a basket'], answer: 2, mark: 10, why: `كتاب الطالب ص 54: "two of the geese would hold a stick which the turtle could hold with his strong mouth."`, tr: 'حملت اثنتان من الأوز ……' },
                { q: 'The turtle fell down because he ……', choices: ['was too heavy', 'let go of the stick with his flippers', 'opened his mouth boasting', 'looked at the river'], answer: 2, mark: 10, why: `كتاب الطالب ص 54: "He opened his mouth boasting … the moment he opened his mouth he would fall down."`, tr: 'سقطت السلحفاة لأنها ……' },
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
      page: '40 – 50',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 50,
          q: `Between Reality & Imagination\nLast holiday Kate and her family went to France to enjoy their time. They were having a great time during skiing in France. Every morning they skied for three or four hours before lunch. One day while they were leaving the hotel to go skiing, as every day, Kate saw a boy with a black hat on in the nearby street. Her eyes were wide opened as she was looking at him in surprise because he wasn't wearing shoes and it was snowing. Ten minutes later, Kate was skiing when she saw the boy once again. Suddenly he was standing in front of her and she hit him by accident, she was really sorry and asked him if he was Ok. Then Kate stood up but the boy didn't say a word and unexpectedly disappeared. While Kate was looking for him, her Dad arrived. She told him about the boy. Kate's Dad was worried about the matter and they looked for him together everywhere in the snow, but all they found was a small black hat.`,
          tr: 'بين الحقيقة والخيال\nفي العطلة الماضية ذهبت كيت وعائلتها إلى فرنسا للاستمتاع بوقتهم. كانوا يقضون وقتًا رائعًا أثناء التزلج في فرنسا. كل صباح كانوا يتزلجون لمدة ثلاث أو أربع ساعات قبل الغداء. في أحد الأيام، بينما كانوا يغادرون الفندق للذهاب للتزلج كالعادة كل يوم، رأت كيت صبيًا يرتدي قبعة سوداء في الشارع القريب. كانت عيناها مفتوحتين على اتساعهما وهي تنظر إليه بدهشة لأنه لم يكن يرتدي حذاءً وكان الثلج يتساقط. بعد عشر دقائق، كانت كيت تتزلج عندما رأت الصبي مرة أخرى. فجأة كان واقفًا أمامها فصدمته عن طريق الخطأ، فأسفت كثيرًا وسألته إن كان بخير. ثم وقفت كيت لكن الصبي لم يقل كلمة واختفى بشكل غير متوقع. بينما كانت كيت تبحث عنه، وصل والدها. أخبرته عن الصبي. كان والد كيت قلقًا بشأن الأمر وبحثا عنه معًا في كل مكان في الثلج، لكن كل ما وجداه كان قبعة سوداء صغيرة.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Kate and her family skied for two or three hours before lunch.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الطالب ص 50 (نص الاستماع، الدليل ص 68): "Every morning they skied for three or four hours before lunch." — الدليل ص 47 يضع T، وهذا خطأ؛ النص المسموع يقول three or four، فالجواب False.`, tr: 'تزلجت كيت وعائلتها لمدة ساعتين أو ثلاث قبل الغداء.' },
                { q: 'Kate saw a boy with a blue hat.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الطالب ص 50: "Kate saw a boy with a black hat on in the nearby street."`, tr: 'رأت كيت صبيًا يرتدي قبعة زرقاء.' },
                { q: 'The boy wasn\'t wearing shoes.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الطالب ص 50: "he wasn't wearing shoes and it was snowing."`, tr: 'لم يكن الصبي يرتدي حذاءً.' },
                { q: 'Kate hit the boy on purpose.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الطالب ص 50: "she hit him by accident."`, tr: 'صدمت كيت الصبي عن قصد.' },
                { q: 'Kate\'s Dad was worried about the matter.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الطالب ص 51: "Kate's Dad was worried about the matter."`, tr: 'كان والد كيت قلقًا بشأن الأمر.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 40,
          q: `Critical Moments\nSusan is a hard-working lady of about thirty two years old. She always manages to keep everything tidy and organized. She hates to live in a mess. But last Monday was an exception for Susan. It was a terrible day.\nShe woke up late because she'd forgotten to set her alarm clock. Because she was late, she ran in a hurry to the train station but when she got there she realized that she had forgotten her purse at home so she couldn't buy a ticket and missed the train. As a result, she had to walk to work.\nBy the time Susan arrived at work, the meeting had already started. She really wanted to finish work at the usual time of 5pm because she wanted to go to the wedding ceremony of her best friend. But she couldn't leave on time because she didn't complete the report her boss had asked for.`,
          tr: 'لحظات حرجة\nسوزان سيدة مجتهدة عمرها حوالي اثنين وثلاثين عامًا. تتمكن دائمًا من إبقاء كل شيء مرتبًا ومنظمًا. تكره العيش في الفوضى. لكن يوم الاثنين الماضي كان استثناءً بالنسبة لسوزان. كان يومًا فظيعًا.\nاستيقظت متأخرة لأنها كانت قد نسيت ضبط منبهها. ولأنها تأخرت، ركضت مسرعة إلى محطة القطار، لكن عندما وصلت إلى هناك أدركت أنها نسيت محفظتها في المنزل، فلم تستطع شراء تذكرة وفاتها القطار. ونتيجة لذلك، اضطرت إلى المشي إلى العمل.\nعندما وصلت سوزان إلى العمل، كان الاجتماع قد بدأ بالفعل. كانت تريد حقًا أن تنهي العمل في الوقت المعتاد الساعة 5 مساءً لأنها أرادت الذهاب إلى حفل زفاف صديقتها المفضلة. لكنها لم تستطع المغادرة في الوقت المحدد لأنها لم تكمل التقرير الذي طلبه منها مديرها.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Susan likes to live in a mess.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الأنشطة ص 40 (نص الاستماع، الدليل ص 77): "She hates to live in a mess."`, tr: 'تحب سوزان العيش في الفوضى.' },
                { q: 'Susan woke up late because she had forgotten to set her alarm clock.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الأنشطة ص 40: "She woke up late because she'd forgotten to set her alarm clock."`, tr: 'استيقظت سوزان متأخرة لأنها كانت قد نسيت ضبط منبهها.' },
                { q: 'Last Monday Susan went to work by train.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الأنشطة ص 40: "she couldn't buy a ticket and missed the train. As a result, she had to walk to work."`, tr: 'يوم الاثنين الماضي ذهبت سوزان إلى العمل بالقطار.' },
                { q: 'She couldn\'t leave work on time because she didn\'t complete the report her boss had asked for.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الأنشطة ص 40: "she couldn't leave on time because she didn't complete the report her boss had asked for."`, tr: 'لم تستطع مغادرة العمل في الوقت المحدد لأنها لم تكمل التقرير الذي طلبه منها مديرها.' },
                { q: 'The wedding ceremony was Susan\'s sister\'s ceremony.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الأنشطة ص 40: "the wedding ceremony of her best friend."`, tr: 'كان حفل الزفاف حفل أخت سوزان.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 48,
          q: `Sky Walkers\nThis Instagram shot was taken by Angela Nikolau, from Tianjin, China. Some might even say "It's too dangerous". How did she even get there?!\nThis is also one of many pictures snapped by Daniel Lau, one of the world's most well-known photographers. In this photo, the skyscrapers of Hong Kong set the shocking scene.\nAt last, we can say that this kind of art seems to have been lost somewhere between the ground and the sky. Be careful not to spoil this art and use it for lovely memories and beneficial issues. Take care of yourselves and other people around you. Putting yourselves at risk is useless; it sounds to be a crazy idea. Our lives are very precious and valuable. We shouldn't lose them by irresponsible behaviours.`,
          tr: 'سكاي ووكرز (متسلقو السماء)\nالتُقطت لقطة الانستغرام هذه بواسطة أنجيلا نيكولاو، من تيانجين، الصين. قد يقول البعض "إنه خطير جدًا". كيف وصلت حتى إلى هناك؟!\nهذه أيضًا واحدة من العديد من الصور التي التقطها دانيال لاو، أحد أشهر المصورين في العالم. في هذه الصورة، شكّلت ناطحات السحاب في هونغ كونغ المشهد الصادم.\nأخيرًا، يمكننا القول إن هذا النوع من الفن يبدو أنه فُقد في مكان ما بين الأرض والسماء. احرص على عدم إفساد هذا الفن واستخدمه للذكريات الجميلة والقضايا المفيدة. اعتنِ بنفسك وبالأشخاص الآخرين من حولك. تعريض أنفسكم للخطر بلا فائدة؛ تبدو فكرة مجنونة. حياتنا ثمينة جدًا وقيّمة. لا ينبغي أن نفقدها من خلال السلوكيات غير المسؤولة.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Angela Nikolau is from Tianjin, China.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الطالب ص 48: "This Instagram shot was taken by Angela Nikolau, from Tianjin, China."`, tr: 'أنجيلا نيكولاو من تيانجين، الصين.' },
                { q: 'Daniel Lau is one of the world\'s most well-known photographers.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الطالب ص 48: "Daniel Lau, one of the world's most well-known photographers."`, tr: 'دانيال لاو واحد من أشهر المصورين في العالم.' },
                { q: 'In Daniel Lau\'s photo, the skyscrapers of New York set the shocking scene.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الطالب ص 48: "the skyscrapers of Hong Kong set the shocking scene."`, tr: 'في صورة دانيال لاو، شكّلت ناطحات السحاب في نيويورك المشهد الصادم.' },
                { q: 'The writer says that putting yourselves at risk is useful.', choices: ['True', 'False'], answer: 1, mark: 10, why: `كتاب الطالب ص 48: "Putting yourselves at risk is useless; it sounds to be a crazy idea."`, tr: 'يقول الكاتب إن تعريض أنفسكم للخطر مفيد.' },
                { q: 'We shouldn\'t lose our lives by irresponsible behaviours.', choices: ['True', 'False'], answer: 0, mark: 10, why: `كتاب الطالب ص 48: "Our lives are very precious and valuable. We shouldn't lose them by irresponsible behaviours."`, tr: 'لا ينبغي أن نفقد حياتنا بسبب السلوكيات غير المسؤولة.' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات، قواعد، أحرف جر، أفعال شاذة) ─────────────
    {
      q: 3,
      title: '',
      page: '48 – 50',
      hint: '',
      items: [
        // official past-paper items
        { kind: 'mcq', page: 39, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'My sister……to an interesting story.', options: ['listened', 'spoke', 'told', 'said'], answer: 0, why: 'كتاب الأنشطة ص 39: «I wish I had listened to my father.» — listen to = يستمع إلى؛ spoke/told/said ما بتجي مع to + story بهالمعنى.', tr: 'استمعت أختي إلى قصة مشوقة.' },
        { kind: 'mcq', page: 38, mark: 5, exam: { year: 2022 }, q: "I can't drive. I wish I ……", options: ['can', 'do', 'could', 'did'], answer: 2, why: `كتاب الأنشطة ص 38: "wish + simple past — Wishes about the present & future: I want to go home, but I don't know the way. → I wish I knew the way home." — الماضي من can هو could، فـ I wish I could (متل نص الاستماع بكتاب الطالب ص 45: "wished they could hear").`, tr: 'لا أستطيع القيادة. أتمنى لو أستطيع.' },
        { kind: 'mcq', page: 38, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: "He doesn't read books. I wish he ……", options: ['reads', 'will read', 'read', 'had read'], answer: 2, why: `كتاب الأنشطة ص 38: "wish + simple past — Wishes about the present & future: I don't know the way. → I wish I knew the way home." — أمنية عن الحاضر، فـ read (ماضي بسيط).`, tr: 'هو لا يقرأ الكتب. أتمنى لو يقرأ.' },
        { kind: 'mcq', page: 38, mark: 5, exam: { year: 2023 }, q: "Rita didn't come to class yesterday. I wish she……", options: ['has come', 'came', 'will come', 'had come'], answer: 3, why: `كتاب الأنشطة ص 38: "wish + past perfect — Wishes about the past: Rita didn't come to class yesterday. → I wish Rita had come."`, tr: 'لم تأتِ ريتا إلى الصف أمس. أتمنى لو أنها أتت.' },
        { kind: 'mcq', page: 38, mark: 5, exam: { year: 2024 }, q: "I didn't finish my project last week. I wish I….", options: ['had', 'have', 'did', 'can'], answer: 0, why: `كتاب الأنشطة ص 38: "wish + past perfect — Wishes about the past: Rita didn't come to class yesterday. → I wish Rita had come." — أمنية عن الماضي، فـ I wish I had (finished my project)؛ منكتفي بـ had ومنحذف الفعل لأنه مذكور قبل.`, tr: 'لم أنهِ مشروعي الأسبوع الماضي. أتمنى لو أنني أنهيته.' },
        // مفردات كتاب الطالب ص 48 – 49
        { kind: 'mcq', page: 48, mark: 5, q: 'To take a photograph of something means to …….', options: ['shoot', 'survive', 'scale', 'spice up'], answer: 0, why: `كتاب الطالب ص 48 (Key Words): to shoot = "to take a photograph of something".`, tr: 'معنى الكلمة shoot: أن يلتقط صورة لشيء ما (يصوّر).' },
        { kind: 'mcq', page: 48, mark: 5, q: 'Marat started to …… things up by climbing up higher and higher structures.', options: ['shoot', 'spice', 'scale', 'capture'], answer: 1, why: `كتاب الطالب ص 48: "he started to spice things up" — to spice up = "to add interest or excitement to something".`, tr: 'بدأ مارات يضفي الإثارة على الأشياء من خلال تسلق مبانٍ أعلى فأعلى.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'Very tall buildings in a city are called …….', options: ['cliffs', 'bridges', 'skyscrapers', 'landscapes'], answer: 2, why: `كتاب الطالب ص 48 (Key Words): skyscrapers = "very tall buildings in a city".`, tr: 'المباني الطويلة جدًا في المدينة تسمى ناطحات السحاب.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'Something impossible or very difficult to believe is …….', options: ['beneficial', 'critical', 'tender', 'incredible'], answer: 3, why: `كتاب الطالب ص 48 (Key Words): incredible = "impossible or very difficult to believe".`, tr: 'معنى الكلمة incredible: مستحيل أو صعب جدًا تصديقه (لا يُصدَّق).' },
        { kind: 'mcq', page: 48, mark: 5, q: 'Having a good effect means …….', options: ['beneficial', 'dangerous', 'incredible', 'original'], answer: 0, why: `كتاب الطالب ص 48 (Key Words): beneficial = "having a good effect".`, tr: 'معنى الكلمة beneficial: له تأثير جيد (مفيد).' },
        { kind: 'mcq', page: 48, mark: 5, q: 'They began …… skyscrapers, cliffs and bridges to capture a photo to remember.', options: ['surviving', 'scaling', 'spicing', 'sharing'], answer: 1, why: `كتاب الطالب ص 48: "They began scaling skyscrapers, cliffs and bridges" — scaling = "climbing to the top of something very high and steep".`, tr: 'بدؤوا في تسلق ناطحات السحاب والمنحدرات والجسور لالتقاط صورة لا تنسى.' },
        { kind: 'mcq', page: 49, mark: 5, q: 'To succeed in expressing a feeling or an atmosphere in a picture means to …….', options: ['survive', 'perform', 'capture', 'spoil'], answer: 2, why: `كتاب الطالب ص 49 (Crossword 2 down): capture = "to succeed in expressing a feeling or an atmosphere in a picture".`, tr: 'معنى الكلمة capture: أن ينجح في التعبير عن شعور أو جو في صورة (يلتقط).' },
        // مفردات كتاب الأنشطة ص 37 – 38
        { kind: 'mcq', page: 38, mark: 5, q: 'This team needs a …… to win the match.', options: ['pharmacist', 'miracle', 'despair', 'operation'], answer: 1, why: `كتاب الأنشطة ص 38 (Vocabulary 1): "This team needs a miracle to win the match."`, tr: 'هذا الفريق يحتاج إلى معجزة ليفوز بالمباراة.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'She asked the …… to prepare the medicine.', options: ['pharmacist', 'miracle', 'despair', 'operation'], answer: 0, why: `كتاب الأنشطة ص 38 (Vocabulary 2): "She asked the pharmacist to prepare the medicine."`, tr: 'طلبت من الصيدلي أن يحضّر الدواء.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'My friend was filled with …… when he lost his job.', options: ['miracle', 'innocence', 'despair', 'operation'], answer: 2, why: `كتاب الأنشطة ص 38 (Vocabulary 3): "My friend was filled with despair when he lost his job."`, tr: 'امتلأ صديقي باليأس عندما فقد عمله.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'The patient felt better after the …….', options: ['pharmacist', 'tumour', 'despair', 'operation'], answer: 3, why: `كتاب الأنشطة ص 38 (Vocabulary 4): "The patient felt better after the operation."`, tr: 'شعر المريض بتحسن بعد العملية الجراحية.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'A doctor who performs operations in a hospital is a …….', options: ['pharmacist', 'surgeon', 'patient', 'photographer'], answer: 1, why: `كتاب الأنشطة ص 38: surgeon = "a doctor who performs operations in a hospital".`, tr: 'معنى الكلمة surgeon: طبيب يجري العمليات في المستشفى (جرّاح).' },
        { kind: 'mcq', page: 38, mark: 5, q: 'A mass of cells growing in or on a part of the body causing medical problems is a …….', options: ['miracle', 'surgeon', 'tumour', 'operation'], answer: 2, why: `كتاب الأنشطة ص 38: tumour = "a mass of cells growing in or on a part of the body causing medical problems".`, tr: 'معنى الكلمة tumour: كتلة من الخلايا تنمو في جزء من الجسم أو عليه وتسبب مشكلات طبية (ورم).' },
        { kind: 'mcq', page: 37, mark: 5, q: '"Your son\'s condition is ……. He needs a miracle to survive."', options: ['critical', 'tender', 'beneficial', 'incredible'], answer: 0, why: `كتاب الأنشطة ص 37: "Your son's condition is critical." — critical = "serious and dangerous" (ص 38).`, tr: '"حالة ابنك حرجة. يحتاج إلى معجزة للبقاء على قيد الحياة."' },
        { kind: 'mcq', page: 38, mark: 5, q: 'The state of being not guilty is …….', options: ['despair', 'innocence', 'miracle', 'condition'], answer: 1, why: `كتاب الأنشطة ص 38: innocence = "the state of being not guilty".`, tr: 'معنى الكلمة innocence: حالة عدم الذنب (البراءة).' },
        { kind: 'mcq', page: 38, mark: 5, q: 'To continue to live means to …….', options: ['scale', 'shoot', 'perform', 'survive'], answer: 3, why: `كتاب الأنشطة ص 38: survive = "to continue to live".`, tr: 'معنى الكلمة survive: أن يستمر في العيش (ينجو).' },
        // القواعد: wish (كتاب الأنشطة ص 38 – 39، كتاب الطالب ص 50)
        { kind: 'mcq', page: 39, mark: 5, q: 'I wish I …… to my father.', options: ['have listened', 'listen', 'had listened', 'will listen'], answer: 2, why: `كتاب الأنشطة ص 39 (Grammar A1): "I wish I had listened to my father." — wish + past perfect لأمنية عن الماضي.`, tr: 'أتمنى لو أنني استمعت إلى والدي.' },
        { kind: 'mcq', page: 39, mark: 5, q: 'I wish it …… snowing.', options: ['will stop', 'would stop', 'stops', 'is stopping'], answer: 1, why: `كتاب الأنشطة ص 39 (Grammar A2): "I wish it would stop snowing."`, tr: 'أتمنى لو يتوقف الثلج عن التساقط.' },
        { kind: 'mcq', page: 39, mark: 5, q: 'He wishes he …… so old.', options: ['isn\'t', 'won\'t be', 'hasn\'t been', 'weren\'t'], answer: 3, why: `كتاب الأنشطة ص 39 (Grammar A3): "He wishes he weren't so old." — we use were with all pronouns.`, tr: 'يتمنى لو أنه لم يكن كبيرًا في السن إلى هذا الحد.' },
        { kind: 'mcq', page: 39, mark: 5, q: 'She wishes she …… the train.', options: ['had taken', 'has taken', 'takes', 'will take'], answer: 0, why: `كتاب الأنشطة ص 39 (Grammar A4): "She wishes she had taken the train." — wish + past perfect للماضي.`, tr: 'تتمنى لو أنها أخذت القطار.' },
        { kind: 'mcq', page: 39, mark: 5, q: 'I wish the prices …… so high.', options: ['aren\'t', 'weren\'t', 'won\'t be', 'haven\'t been'], answer: 1, why: `كتاب الأنشطة ص 39 (Grammar A5): "I wish the prices weren't so high." — wish + simple past لأمنية عن الحاضر.`, tr: 'أتمنى لو أن الأسعار لم تكن مرتفعة إلى هذا الحد.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'I want to go home, but I don\'t know the way. I wish I …… the way home.', options: ['know', 'knew', 'will know', 'am knowing'], answer: 1, why: `كتاب الأنشطة ص 38: "I wish I knew the way home." — wish + simple past: Wishes about the present & future.`, tr: 'أريد أن أذهب إلى البيت، لكنني لا أعرف الطريق. أتمنى لو أعرف طريق البيت.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'Our classroom is crowded. I wish our classroom …… crowded.', options: ['isn\'t', 'won\'t be', 'weren\'t', 'hasn\'t been'], answer: 2, why: `كتاب الأنشطة ص 38: "I wish our classroom weren't crowded."`, tr: 'صفنا مزدحم. أتمنى لو أن صفنا لم يكن مزدحمًا.' },
        { kind: 'mcq', page: 50, mark: 5, q: 'Jack didn\'t graduate from university. He wishes he …… from university.', options: ['had graduated', 'has graduated', 'will graduate', 'graduates'], answer: 0, why: `كتاب الطالب ص 50: "I wish I had graduated from university." — ندم على شي ما صار بالماضي ← wish + past perfect.`, tr: 'لم يتخرج جاك من الجامعة. يتمنى لو أنه تخرج من الجامعة.' },
        { kind: 'mcq', page: 50, mark: 5, q: 'I wasted too much time watching TV. I wish I …… too much time watching TV.', options: ['haven\'t wasted', 'don\'t waste', 'won\'t waste', 'hadn\'t wasted'], answer: 3, why: `كتاب الطالب ص 50: "I wish I hadn't wasted too much time watching TV."`, tr: 'أضعت وقتًا طويلًا جدًا في مشاهدة التلفاز. أتمنى لو أنني لم أضيّع وقتًا طويلًا في مشاهدة التلفاز.' },
        { kind: 'mcq', page: 39, mark: 5, q: 'I am not tall enough to reach the books on the top shelf. I wish I …… taller.', options: ['am', 'were', 'have been', 'will be'], answer: 1, why: `كتاب الأنشطة ص 39 (Grammar B3): "I wish I were taller." — "I wish I were…" مع كل الضمائر.`, tr: 'لست طويلًا بما يكفي لأصل إلى الكتب على الرف العلوي. أتمنى لو كنت أطول.' },
        // أحرف الجر
        { kind: 'mcq', page: 51, mark: 5, q: 'Kate\'s Dad was worried …… the matter.', options: ['at', 'with', 'about', 'on'], answer: 2, why: `كتاب الطالب ص 51 (Listening B4): "Kate's Dad was worried about the matter."`, tr: 'كان والد كيت قلقًا بشأن الأمر.' },
        { kind: 'mcq', page: 50, mark: 5, q: 'Suddenly he was standing in front of her and she hit him …… accident.', options: ['by', 'on', 'in', 'with'], answer: 0, why: `كتاب الطالب ص 50 (نص الاستماع، الدليل ص 68): "she hit him by accident."`, tr: 'فجأة كان واقفًا أمامها فصدمته عن طريق الخطأ.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'Selfies are often shared …… social media services such as Facebook and Instagram.', options: ['at', 'on', 'by', 'of'], answer: 1, why: `كتاب الطالب ص 48: "Selfies are often shared on social media services."`, tr: 'غالبًا ما تتم مشاركة صور السيلفي على خدمات التواصل الاجتماعي مثل فيسبوك وانستغرام.' },
        // أفعال شاذة
        { kind: 'mcq', page: 40, mark: 5, q: 'She woke up late because she had …… to set her alarm clock.', options: ['forgot', 'forget', 'forgetting', 'forgotten'], answer: 3, why: `كتاب الأنشطة ص 40 (نص الاستماع): "she'd forgotten to set her alarm clock." — forget, forgot, forgotten.`, tr: 'استيقظت متأخرة لأنها كانت قد نسيت ضبط منبهها.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'This Instagram shot was …… by Angela Nikolau.', options: ['took', 'taken', 'take', 'taking'], answer: 1, why: `كتاب الطالب ص 48: "This Instagram shot was taken by Angela Nikolau." — take, took, taken.`, tr: 'التُقطت لقطة الانستغرام هذه بواسطة أنجيلا نيكولاو.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: '',
      page: '37 – 54',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 48, mark: 10, q: 'Rami: ……………\nHadi: People use [a digital camera or a smart phone] to take selfies.', points: [P('What do people use to take selfies?', 'what do people use to take selfies', 'what do they use to take selfies')], why: `كتاب الطالب ص 48 (Reading A1): "What do people use to take selfies? → They use a digital camera, or a smart phone."`, tr: 'يستخدم الناس كاميرا رقمية أو هاتفًا ذكيًا لالتقاط صور السيلفي. ← ماذا يستخدم الناس لالتقاط صور السيلفي؟' },
        { kind: 'recall', ask: 'answer', page: 48, mark: 10, q: 'Lina: ……………\nSami: Marat Dupri decided [he would shoot nice landscape pictures].', points: [P('What did Marat Dupri decide?', 'what did marat dupri decide', 'what did he decide', 'what did marat decide')], why: `كتاب الطالب ص 48 (Reading A2): "What did Marat Dupri decide when he bought his camera?"`, tr: 'قرر مارات دوبري أنه سيلتقط صورًا جميلة للمناظر الطبيعية. ← ماذا قرر مارات دوبري؟' },
        { kind: 'recall', ask: 'answer', page: 48, mark: 10, q: 'Huda: ……………\nOmar: Angela Nikolau is from [Tianjin, China].', points: [P('Where is Angela Nikolau from?', 'where is angela nikolau from', 'where is she from', 'where is angela from')], why: `كتاب الطالب ص 48: "Angela Nikolau, from Tianjin, China."`, tr: 'أنجيلا نيكولاو من تيانجين، الصين. ← من أين أنجيلا نيكولاو؟' },
        { kind: 'recall', ask: 'answer', page: 50, mark: 10, q: 'Maya: ……………\nKate: My family and I went [to France] last holiday.', points: [P('Where did you go last holiday?', 'where did you go last holiday', 'where did you go', 'where did your family go')], why: `كتاب الطالب ص 50 (نص الاستماع): "Last holiday Kate and her family went to France."`, tr: 'ذهبت أنا وعائلتي إلى فرنسا في العطلة الماضية. ← إلى أين ذهبتِ في العطلة الماضية؟' },
        { kind: 'recall', ask: 'answer', page: 50, mark: 10, q: 'Ali: ……………\nKate: We skied for [three or four hours] every morning.', points: [P('How long did you ski every morning?', 'how long did you ski', 'how many hours did you ski')], why: `كتاب الطالب ص 50 (نص الاستماع): "Every morning they skied for three or four hours before lunch."`, tr: 'تزلجنا لمدة ثلاث أو أربع ساعات كل صباح. ← كم من الوقت تزلجتم كل صباح؟' },
        { kind: 'recall', ask: 'answer', page: 38, mark: 10, q: 'Nour: ……………\nAhmad: The operation cost [one pound].', points: [P('How much did the operation cost?', 'how much did the operation cost', 'how much did it cost')], why: `كتاب الأنشطة ص 38 (Reading B3): "How much did the operation cost? → It cost one pound."`, tr: 'كلفت العملية جنيهًا واحدًا. ← كم كلفت العملية؟' },
        { kind: 'recall', ask: 'answer', page: 37, mark: 10, q: 'Rana: ……………\nFadi: [Carlton Armstrong] performed the operation.', points: [P('Who performed the operation?', 'who performed the operation')], why: `كتاب الأنشطة ص 37: "This man was Carlton Armstrong, the famous nerve surgeon who performed the operation successfully."`, tr: 'أجرى كارلتون أرمسترونغ العملية. ← من أجرى العملية؟' },
        { kind: 'recall', ask: 'answer', page: 54, mark: 10, q: 'Salma: ……………\nJohn: The turtle couldn\'t fly [because his flippers weren\'t wings].', points: [P('Why couldn\'t the turtle fly?', 'why couldnt the turtle fly', 'why couldnt he fly', 'why could not the turtle fly')], why: `كتاب الطالب ص 54 (Story A2): "Why couldn't he fulfil his dream? → Because his flippers weren't wings and his shell made him too heavy to fly."`, tr: 'لم تستطع السلحفاة الطيران لأن زعانفها لم تكن أجنحة. ← لماذا لم تستطع السلحفاة الطيران؟' },
        { kind: 'recall', ask: 'answer', page: 40, mark: 10, q: 'Mona: ……………\nRami: Susan is about [thirty-two] years old.', points: [P('How old is Susan?', 'how old is susan', 'how old is she')], why: `كتاب الأنشطة ص 40 (نص الاستماع): "Susan is a hard-working lady of about thirty two years old."`, tr: 'عمر سوزان حوالي اثنين وثلاثين عامًا. ← كم عمر سوزان؟' },
        { kind: 'recall', ask: 'answer', page: 40, mark: 10, q: 'Dana: ……………\nSara: Susan [always] keeps everything tidy and organized.', points: [P('How often does Susan keep everything tidy and organized?', 'how often does susan keep everything tidy', 'how often does she keep everything tidy')], why: `كتاب الأنشطة ص 40 (نص الاستماع): "She always manages to keep everything tidy and organized." — always ← How often.`, tr: 'تبقي سوزان كل شيء مرتبًا ومنظمًا دائمًا. ← كم مرة تبقي سوزان كل شيء مرتبًا ومنظمًا؟' },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: '',
      page: '37 – 54',
      hint: '',
      items: [
        { kind: 'mcq', page: 50, mark: 5, q: 'I wish I (a) had (b) visited Australia (c) when I (d) am younger.', options: ['a', 'b', 'c', 'd'], answer: 3, why: `كتاب الطالب ص 50: "I wish I had visited Australia when I was younger." — الغلط am ← was.`, tr: 'أتمنى لو أنني زرت أستراليا عندما كنت أصغر سنًا.' },
        { kind: 'mcq', page: 39, mark: 5, q: 'She (a) wishes she (b) has studied (c) hard (d) at school.', options: ['a', 'b', 'c', 'd'], answer: 1, why: `كتاب الأنشطة ص 39 (Grammar B1): "She wishes she had studied hard at school." — الغلط has studied ← had studied (wish + past perfect للماضي).`, tr: 'تتمنى لو أنها درست بجد في المدرسة.' },
        { kind: 'mcq', page: 38, mark: 5, q: 'I (a) don\'t know the way. I (b) wish I (c) know (d) the way home.', options: ['a', 'b', 'c', 'd'], answer: 2, why: `كتاب الأنشطة ص 38: "I wish I knew the way home." — الغلط know ← knew (wish + simple past للحاضر).`, tr: 'لا أعرف الطريق. أتمنى لو أعرف طريق البيت.' },
        { kind: 'mcq', page: 48, mark: 5, q: '(a) Daniel Lau is one (b) of the world\'s (c) most well-known (d) photographer.', options: ['a', 'b', 'c', 'd'], answer: 3, why: `كتاب الطالب ص 48: "Daniel Lau, one of the world's most well-known photographers." — الغلط photographer ← photographers (بعد one of جمع).`, tr: 'دانيال لاو واحد من أشهر المصورين في العالم.' },
        { kind: 'mcq', page: 50, mark: 5, q: 'Kate (a) hit the boy (b) by (c) accident while she (d) is skiing.', options: ['a', 'b', 'c', 'd'], answer: 3, why: `كتاب الطالب ص 50 (نص الاستماع): "Kate was skiing when she saw the boy … she hit him by accident." — الغلط is skiing ← was skiing (ماضي مستمر).`, tr: 'صدمت كيت الصبي عن طريق الخطأ بينما كانت تتزلج.' },
        { kind: 'mcq', page: 54, mark: 5, q: 'They (a) decided that two (b) of the goose (c) would hold (d) a stick.', options: ['a', 'b', 'c', 'd'], answer: 1, why: `كتاب الطالب ص 54: "They decided that two of the geese would hold a stick." — الغلط goose ← geese (جمع goose).`, tr: 'قرروا أن تحمل اثنتان من الأوز عصا.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'Selfies (a) are often (b) shared (c) in (d) social media services.', options: ['a', 'b', 'c', 'd'], answer: 2, why: `كتاب الطالب ص 48: "Selfies are often shared on social media services." — الغلط in ← on.`, tr: 'غالبًا ما تتم مشاركة صور السيلفي على خدمات التواصل الاجتماعي.' },
        { kind: 'mcq', page: 40, mark: 5, q: 'By the time Susan (a) arrived (b) at work, the meeting (c) has already (d) started.', options: ['a', 'b', 'c', 'd'], answer: 2, why: `كتاب الأنشطة ص 40 (نص الاستماع): "By the time Susan arrived at work, the meeting had already started." — الغلط has ← had (ماضي تام).`, tr: 'عندما وصلت سوزان إلى العمل، كان الاجتماع قد بدأ بالفعل.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: '',
      page: '41 – 51',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 51,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Moments you felt you lived on the edge".\n- Where were you and what were you doing?\n- What happened to you?\n- How did it end?',
          tr: 'اكتب فقرة من 50 كلمة عن "لحظات شعرت فيها أنك عشت على الحافة": أين كنت وماذا كنت تفعل؟ ماذا حدث لك؟ كيف انتهى الأمر؟',
          points: [
            P('Last holiday, I went with my friends to the mountain.', 'mountain', 'last holiday', 'friends'),
            P('While we were climbing, I fell and broke my leg.', 'fell', 'broke my leg', 'climbing'),
            P('They tried to call my parents but there was no signal.', 'no signal', 'call my parents'),
            P('I was bleeding and couldn\'t walk. I was in danger.', 'danger', 'bleeding', 'couldnt walk'),
            P('After ten hours, my parents took me to hospital.', 'hospital', 'parents took me'),
          ],
          why: `كتاب الطالب ص 51 (Writing، الدائرة 3): "Moments you felt you lived on the edge." — الفقرة النموذجية من ملف مواضيع التاسع.`,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 51,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Something sad happened to you".\n- What happened?\n- How did you feel?\n- What do you wish?',
          tr: 'اكتب فقرة من 50 كلمة عن "شيء حزين حدث لك": ماذا حدث؟ بماذا شعرت؟ ماذا تتمنى؟',
          points: [
            P('Sally is my best friend. We spent much time together.', 'best friend', 'much time together'),
            P('Last year, Sally travelled with her family to Canada.', 'travelled', 'canada', 'last year'),
            P('They wanted to live there forever.', 'live there forever', 'forever'),
            P('I felt really sad. She left me alone.', 'sad', 'left me alone'),
            P('I wish I could see Sally again.', 'i wish', 'see her again', 'see sally again'),
          ],
          why: `كتاب الطالب ص 51 (Writing، الدائرة 2): "Something sad happened to you." — الفقرة النموذجية من ملف مواضيع التاسع؛ استعمل wish متل قاعدة الوحدة.`,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 51,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Something happy you passed by".\n- What was it?\n- What did you do?\n- How did you feel?',
          tr: 'اكتب فقرة من 50 كلمة عن "شيء سعيد مررت به": ما هو؟ ماذا فعلت؟ بماذا شعرت؟',
          points: [
            P('One happy experience I passed by was my school celebration last year.', 'school celebration', 'happy experience'),
            P('My friends and I worked together to prepare a small show.', 'prepare a small show', 'worked together'),
            P('We sang, played games, and shared food.', 'sang', 'played games', 'shared food'),
            P('Everyone was smiling, and the teachers were proud of us.', 'smiling', 'proud of us'),
            P('I felt confident and joyful because it was a special day full of fun and friendship.', 'confident', 'joyful', 'special day'),
          ],
          why: `كتاب الطالب ص 51 (Writing، الدائرة 1): "Something happy you passed by." — الفقرة النموذجية من ملف مواضيع التاسع.`,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 41,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about why some people like to try adventures.\n- Why do they like adventures? (causes)\n- What do adventures give them? (effects)\n- What is your opinion?',
          tr: 'اكتب فقرة من 50 كلمة عن سبب حب بعض الناس لتجربة المغامرات: لماذا يحبون المغامرات؟ (الأسباب) ماذا تعطيهم المغامرات؟ (النتائج) ما رأيك؟',
          points: [
            P('Some people like to try adventures because they enjoy new experiences and exciting challenges.', 'new experiences', 'exciting challenges', 'enjoy'),
            P('Adventures help them discover their strengths and learn new skills.', 'discover their strengths', 'new skills'),
            P('Many people also feel happy when they explore nature or visit new places.', 'explore nature', 'new places', 'feel happy'),
            P('In my opinion, adventures make life more interesting and give people stories they will never forget.', 'more interesting', 'never forget', 'in my opinion'),
          ],
          why: `كتاب الأنشطة ص 41 (Writing): "Write a paragraph about why some people like to try adventures." — Cause and Effect: الأسباب بعدين النتائج، مع also / in addition to / therefore / consequently. الفقرة النموذجية من ملف مواضيع التاسع.`,
        },
      ],
    },
  ],
}
