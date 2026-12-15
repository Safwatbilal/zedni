import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 10 «Time Waits for No One»، الموديول 5 «Values & Time».
// كتاب الطالب ص 60 – 65 (مع Focus on ص 64 و Project ص 65)، كتاب الأنشطة ص 47 – 50.
// المرجع: research/english-grade9/notes/u-10.md (الكتابين + أجوبة الدليل ص 53 و 55).
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، reported questions،
// صوت /u/ و /u:/، أحرف جر، أفعال شاذة)، 4 D اسأل عن المسطّر، 5 E الجزء الغلط، 6 F فقرة 50 كلمة.
// ما بنينا شي على «Write the time in each clock» ص 64 لأنه بلا جواب بالدليل.
export const eng_10: LessonContent = {
  id: 'eng-10',
  title: 'Time Waits for No One',
  pages: '60 – 65',
  unitKey: 'eng-5',
  rules: { page: '62', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: '',
      page: '60 – 64',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 60,
          why: 'كتاب الطالب ص 60 – 61: Killing Time is not a Murder!!!',
          q: 'Time is precious! We should never waste it in any way. People can spend a lot of time doing various things, but they can never get back the time they had spent. That is why most of successful people consider time more important and valuable than money.\nWe all should use our time in productive ways. If you master the technique of managing time efficiently, you can achieve anything in your life. Time management helps you to attain more with less effort.\nIn the beginning, it will feel like a boring task, but when you do it regularly, you realize that it only helps you to increase your productivity. Eventually, this will encourage you to achieve more in life.\nPeople who say that they don\'t have enough time to complete their work, don\'t really know how to manage time.\nTime is the greatest gift of God. Therefore, we should know how to invest it.',
          tr: 'الوقت ثمين! يجب ألا نضيعه بأي شكل من الأشكال. يمكن للناس قضاء الكثير من الوقت في القيام بأشياء مختلفة، لكن لا يمكنهم استعادة الوقت الذي قضوه. هذا هو السبب في أن معظم الأشخاص الناجحين يعتبرون الوقت أكثر أهمية وقيمة من المال.\nيجب علينا جميعاً استخدام وقتنا بطرق مثمرة. إذا أتقنت أسلوب إدارة الوقت بكفاءة، يمكنك تحقيق أي شيء في حياتك. تساعدك إدارة الوقت على تحقيق المزيد بجهد أقل.\nفي البداية، ستبدو مهمة مملة، لكن عندما تقوم بها بانتظام، ستدرك أنها تساعدك فقط على زيادة إنتاجيتك. في النهاية، سيشجعك هذا على تحقيق المزيد في الحياة.\nالأشخاص الذين يقولون إنه ليس لديهم الوقت الكافي لإكمال عملهم، لا يعرفون حقاً كيفية إدارة الوقت.\nالوقت هو أعظم هبة من الله. لذلك، يجب أن نعرف كيف نستثمره.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Most of successful people consider time more important and valuable than ……', choices: ['work', 'health', 'money', 'friends'], answer: 2, mark: 10, why: 'كتاب الطالب ص 60: "most of successful people consider time more important and valuable than money."', tr: 'يعتبر معظم الأشخاص الناجحين الوقت أكثر أهمية وقيمة من ……' },
                { q: 'Time management helps you to attain more with ……', choices: ['less effort', 'more effort', 'more money', 'less time'], answer: 0, mark: 10, why: 'كتاب الطالب ص 60: "Time management helps you to attain more with less effort."', tr: 'تساعدك إدارة الوقت على تحقيق المزيد بـ ……' },
                { q: 'In the beginning, managing time will feel like ……', choices: ['an easy game', 'a gift', 'a murder', 'a boring task'], answer: 3, mark: 10, why: 'كتاب الطالب ص 60: "In the beginning, it will feel like a boring task."', tr: 'في البداية، ستبدو إدارة الوقت مثل ……' },
                { q: 'People who say that they don\'t have enough time to complete their work ……', choices: ['are very successful', 'don\'t really know how to manage time', 'have a lot of money', 'are always productive'], answer: 1, mark: 10, why: 'كتاب الطالب ص 61: "People who say that they don\'t have enough time to complete their work, don\'t really know how to manage time."', tr: 'الأشخاص الذين يقولون إنه ليس لديهم وقت كافٍ لإكمال عملهم ……' },
                { q: 'The word "Eventually" in the text means ……', choices: ['at the beginning', 'quickly', 'in the end', 'never'], answer: 2, mark: 10, why: 'كتاب الطالب ص 61 (Key Words): "eventually: in the end".', tr: 'كلمة Eventually في النص تعني ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 47,
          why: 'كتاب الأنشطة ص 47: Hurry up Before the Gates are Shut!',
          q: 'Once, a king and a lazy man named Hani were very good friends. One morning, the king said, "Why don\'t you work to earn some money?" Hani said, "No one offers me a job." The kind king said, "You can go into my treasury and collect as much wealth as you can, but you have to finish before sunset."\nAfter lunch, he took a nap for an hour. Then in the late afternoon, he picked some bags and went to the palace. On the way, he felt hot so he sat under a tree to rest and drink some water. Two hours later, when he wanted to move on, he saw a man showing some magic tricks. He stopped to watch for an hour again. On the way to the palace, he met an old friend and chatted with him for some time. When he reached the palace, it was already sunset time. The palace gates had been shut.\nHani lost a golden chance because he had not learnt the value of time. This story teaches us that once time is spent, it will never come back again.',
          tr: 'ذات مرة، كان ملك ورجل كسول يدعى هاني صديقين حميمين. ذات صباح، قال الملك: «لماذا لا تعمل لكسب بعض المال؟» قال هاني: «لا أحد يعرض علي عملاً». قال الملك اللطيف: «يمكنك الذهاب إلى خزينتي وجمع أكبر قدر ممكن من الثروة، ولكن عليك أن تنتهي قبل غروب الشمس».\nبعد الغداء، أخذ قيلولة لمدة ساعة. ثم في وقت متأخر من بعد الظهر، اختار بعض الحقائب وتوجه إلى القصر. في الطريق، شعر بالحر فجلس تحت شجرة ليستريح ويشرب بعض الماء. بعد ساعتين، عندما أراد المضي قدماً، رأى رجلاً يؤدي بعض الخدع السحرية. توقف ليشاهد لمدة ساعة مرة أخرى. في الطريق إلى القصر، التقى بصديق قديم وتحدث معه لبعض الوقت. عندما وصل إلى القصر، كان وقت الغروب بالفعل. وكانت بوابات القصر قد أُغلقت.\nخسر هاني فرصة ذهبية لأنه لم يتعلم قيمة الوقت. تعلمنا هذه القصة أنه بمجرد قضاء الوقت، فلن يعود مرة أخرى أبداً.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Hani was a …… man.', choices: ['kind', 'lazy', 'rich', 'busy'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 47: "a king and a lazy man named Hani were very good friends."', tr: 'كان هاني رجلاً ……' },
                { q: 'The king told Hani to collect as much wealth as he can from his ……', choices: ['garden', 'house', 'shop', 'treasury'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 47: "You can go into my treasury and collect as much wealth as you can."', tr: 'أخبر الملك هاني أن يجمع أكبر قدر ممكن من الثروة من ……' },
                { q: 'After lunch, Hani ……', choices: ['took a nap for an hour', 'went to the palace', 'watched magic tricks', 'met the king'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 47: "After lunch, he took a nap for an hour."', tr: 'بعد الغداء، ……' },
                { q: 'When Hani reached the palace, ……', choices: ['it was early morning', 'the king was waiting for him', 'it was noon', 'the gates had been shut'], answer: 3, mark: 10, why: 'كتاب الأنشطة ص 47: "When he reached the palace, it was already sunset time. The palace gates had been shut."', tr: 'عندما وصل هاني إلى القصر، ……' },
                { q: 'The word "treasury" means ……', choices: ['a big garden', 'a place where treasure is kept', 'a king\'s chair', 'precious stones'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 47 (Key Words): "treasury: a place where treasure (money, jewellery) is kept".', tr: 'كلمة treasury تعني ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 64,
          why: 'كتاب الطالب ص 64 (Focus on): The History of Time Measurement',
          q: 'Ancient humans used simple observation to dictate the time. They used the stars to guide them through the change of day and seasons.\nThen, the sundial was developed. It was the first solar-powered clock.\nEgyptians then created four-sided obelisks that throw away a shadow on the ground to show what time of day it was.\nThe water clock was created by the ancient Greeks. It was used to keep track of the hours of night time, but could be used in the day as well.\nThe hourglass is yet another piece which was made from two separate glass bulbs that had been rounded. They were connected with a narrow neck made of glass between the two bulbs.',
          tr: 'استخدم البشر القدماء ملاحظة بسيطة لتحديد الوقت. استخدموا النجوم لإرشادهم خلال تغير اليوم والفصول.\nثم تم تطوير الساعة الشمسية. كانت أول ساعة تعمل بالطاقة الشمسية.\nثم صنع المصريون مسلات من أربعة جوانب تلقي بظلالها على الأرض لإظهار الوقت من اليوم.\nتم صنع الساعة المائية من قبل الإغريق القدماء. استُخدمت لتتبع ساعات الليل، ولكن يمكن استخدامها في النهار أيضاً.\nالساعة الرملية هي أيضاً قطعة أخرى مصنوعة من انتفاخين زجاجيين منفصلين تم تدويرهما. كانا متصلين برقبة ضيقة مصنوعة من الزجاج بين الانتفاخين.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Ancient humans used …… to guide them through the change of day and seasons.', choices: ['the sundial', 'the water clock', 'the stars', 'the hourglass'], answer: 2, mark: 10, why: 'كتاب الطالب ص 64: "They used the stars to guide them through the change of day and seasons."', tr: 'استخدم البشر القدماء …… لإرشادهم خلال تغير اليوم والفصول.' },
                { q: 'The first solar-powered clock was ……', choices: ['the sundial', 'the obelisk', 'the hourglass', 'the water clock'], answer: 0, mark: 10, why: 'كتاب الطالب ص 64: "Then, the sundial was developed. It was the first solar-powered clock."', tr: 'أول ساعة تعمل بالطاقة الشمسية كانت ……' },
                { q: 'Egyptians created four-sided …… that throw a shadow on the ground.', choices: ['bulbs', 'clocks', 'stars', 'obelisks'], answer: 3, mark: 10, why: 'كتاب الطالب ص 64: "Egyptians then created four-sided obelisks that throw away a shadow on the ground."', tr: 'صنع المصريون …… من أربعة جوانب تلقي ظلاً على الأرض.' },
                { q: 'The water clock was created by the ancient ……', choices: ['Egyptians', 'Greeks', 'Romans', 'Syrians'], answer: 1, mark: 10, why: 'كتاب الطالب ص 64: "The water clock was created by the ancient Greeks."', tr: 'صنع الساعة المائية …… القدماء.' },
                { q: 'The hourglass was made from two separate glass ……', choices: ['bulbs', 'shadows', 'obelisks', 'stars'], answer: 0, mark: 10, why: 'كتاب الطالب ص 64: "The hourglass … was made from two separate glass bulbs that had been rounded."', tr: 'صُنعت الساعة الرملية من …… زجاجيين منفصلين.' },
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
      page: '61 – 63',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 61,
          why: 'كتاب الطالب ص 61: the "Do It Now" principle',
          q: 'The proverb, "killing time is not a murder; it\'s a suicide" is applicable for those who don\'t understand the value of time and don\'t respect it. For those, here is an easy way to help them apply the "Do It Now" principle:\nD = Divide what you have to do.\nO = Organise your materials.\nI = Ignore interruption.\nT = Take the time to learn how to do things yourself.\nN = Now, not tomorrow.\nO = Opportunity is knocking. Take advantage of opportunities.\nW = Watch out for time stealers. Control how much time you spend on the Internet, reading and sending emails, watching TV, or talking on the phone.',
          tr: 'المثل القائل «قتل الوقت ليس جريمة قتل؛ إنه انتحار» ينطبق على أولئك الذين لا يفهمون قيمة الوقت ولا يحترمونها. بالنسبة لهؤلاء، إليك طريقة سهلة لمساعدتهم على تطبيق مبدأ «افعل ذلك الآن»:\nD = قسّم ما عليك القيام به.\nO = نظّم المواد الخاصة بك.\nI = تجاهل المقاطعة.\nT = خذ الوقت الكافي لتتعلم كيف تفعل الأشياء بنفسك.\nN = الآن، ليس غداً.\nO = الفرصة تطرق الباب. استفد من الفرص.\nW = احترس من سارقي الوقت. تحكّم في مقدار الوقت الذي تقضيه على الإنترنت، أو في قراءة رسائل البريد الإلكتروني وإرسالها، أو مشاهدة التلفزيون، أو التحدث على الهاتف.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The proverb is applicable for those who don\'t understand the value of time.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 61: "is applicable for those who don\'t understand the value of time and don\'t respect it."', tr: 'المثل ينطبق على أولئك الذين لا يفهمون قيمة الوقت.' },
                { q: 'The letter "I" in the principle means "Invest your time".', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 61: "I = Ignore interruption."', tr: 'الحرف I في المبدأ يعني «استثمر وقتك».' },
                { q: 'We should take advantage of opportunities.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 61: "O = Opportunity is knocking. Take advantage of opportunities."', tr: 'يجب أن نستفيد من الفرص.' },
                { q: 'The letter "N" means "Not now, tomorrow".', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 61: "N = Now, not tomorrow."', tr: 'الحرف N يعني «ليس الآن، غداً».' },
                { q: 'We should control how much time we spend on the Internet.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 61: "W = Watch out for time stealers. Control how much time you spend on the Internet…"', tr: 'يجب أن نتحكم في مقدار الوقت الذي نقضيه على الإنترنت.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 63,
          why: 'كتاب الطالب ص 63 (Listening)، النص بالدليل ص 70',
          q: 'Tom: Hello! Rita. How are you?\nRita: Hi! I\'m fine. What about you?\nTom: I\'m fine, too. What are you doing now?\nRita: I\'m reading a storybook. It\'s my favourite hobby.\nTom: Why do you like reading and how do you spend your leisure time?\nRita: Oh! Book gives me much pleasure and different information about different things. Mostly, I spend my leisure time by reading different books.\nTom: What types of books do you like most?\nRita: I like science fiction, novel, storybooks etc.\nTom: Nice!\nRita: Oh! I also like to roam in my leisure. What about you?\nTom: I spend my leisure time in gardening. In my garden, I have planted different types of trees. It gives much pleasure.',
          tr: 'توم: مرحباً يا ريتا! كيف حالك؟\nريتا: أهلاً! أنا بخير. ماذا عنك؟\nتوم: أنا بخير أيضاً. ماذا تفعلين الآن؟\nريتا: أقرأ كتاب قصص. إنها هوايتي المفضلة.\nتوم: لماذا تحبين القراءة وكيف تقضين وقت فراغك؟\nريتا: أوه! الكتاب يمنحني متعة كبيرة ومعلومات مختلفة عن أشياء مختلفة. غالباً أقضي وقت فراغي في قراءة كتب مختلفة.\nتوم: ما أنواع الكتب التي تحبينها أكثر؟\nريتا: أحب الخيال العلمي والروايات وكتب القصص وغيرها.\nتوم: جميل!\nريتا: أوه! أحب أيضاً التجول في وقت فراغي. ماذا عنك؟\nتوم: أقضي وقت فراغي في البستنة. زرعت في حديقتي أنواعاً مختلفة من الأشجار. هذا يمنحني متعة كبيرة.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Rita is reading a storybook.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 63 (الدليل ص 70): "I\'m reading a storybook. It\'s my favourite hobby."', tr: 'ريتا تقرأ كتاب قصص.' },
                { q: 'Rita likes reading because books give her pleasure only.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 63 (الدليل ص 53 و 70): False — "Book gives me much pleasure and different information about different things."', tr: 'تحب ريتا القراءة لأن الكتب تمنحها المتعة فقط.' },
                { q: 'Tom loves watching TV.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 63 (الدليل ص 53 و 70): False — "I spend my leisure time in gardening."', tr: 'يحب توم مشاهدة التلفزيون.' },
                { q: 'Rita likes to roam in her leisure time.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 63 (الدليل ص 53 و 70): "I also like to roam in my leisure."', tr: 'تحب ريتا التجول في وقت فراغها.' },
                { q: 'Planting trees gives much money.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 63 (الدليل ص 53 و 70): False — "I have planted different types of trees. It gives much pleasure."', tr: 'زراعة الأشجار تعطي الكثير من المال.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 49,
          why: 'كتاب الأنشطة ص 49 – 50 (Listening)، النص بالدليل ص 79',
          q: 'Rami and Rosa, sister and brother, both studied in school. They loved their grandparents who visited them for fortnight. But both children had their exam. So their mother told them they should finish up with exam preparations before their grandparents visit because then they would be busy playing and chatting with them.\nChildren spent the whole days talking and moving around with their grandparents. Then few days were left for their exams to start, but their grandfather was sick and sent to hospital.\nTheir grandfather felt better. Children also finished exams and it was vacation time. Normally grandfather would stay for 15 days in their place but this time he stayed 15 days more. Both children had passed their exam.',
          tr: 'رامي وروزا، أخت وأخ، كانا يدرسان في المدرسة. كانا يحبان جدّيهما اللذين زاراهما لمدة أسبوعين. لكن كان لدى الطفلين امتحان. لذلك أخبرتهما أمهما أنه يجب أن ينهيا التحضير للامتحان قبل زيارة جدّيهما لأنهما سيكونان مشغولين باللعب والدردشة معهما.\nقضى الطفلان الأيام كلها في الحديث والتجول مع جدّيهما. ثم بقيت أيام قليلة على بدء امتحاناتهما، لكن جدهما مرض ونُقل إلى المستشفى.\nتحسّن جدهما. وأنهى الطفلان امتحاناتهما وجاء وقت العطلة. عادةً كان الجد يبقى عندهم 15 يوماً لكنه هذه المرة بقي 15 يوماً إضافية. نجح الطفلان كلاهما في امتحانهما.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Rami and Rosa are close friends.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 49 (الدليل ص 55 و 79): False — "Rami and Rosa, sister and brother, both studied in school."', tr: 'رامي وروزا صديقان مقربان.' },
                { q: 'They had an exam at school.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 49 (الدليل ص 55 و 79): "But both children had their exam."', tr: 'كان لديهما امتحان في المدرسة.' },
                { q: 'Their uncle and aunt came to visit them.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 49 (الدليل ص 55 و 79): False — "They loved their grandparents who visited them for fortnight."', tr: 'جاء عمهما وعمتهما لزيارتهما.' },
                { q: 'This time, the grandfather stayed for 30 days.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 49 (الدليل ص 55 و 79): "Normally grandfather would stay for 15 days in their place but this time he stayed 15 days more."', tr: 'هذه المرة، بقي الجد 30 يوماً.' },
                { q: 'Both children failed the exam.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 50 (الدليل ص 55 و 79): False — "Both children had passed their exam."', tr: 'رسب الطفلان كلاهما في الامتحان.' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات، قواعد، أصوات) ─────────────
    {
      q: 3,
      title: '',
      page: '47 – 64',
      hint: '',
      items: [
        // official past-paper items
        { kind: 'mcq', page: 61, mark: 5, exam: { year: 2023 }, q: 'It\'s against my….. to lie.', options: ['passport', 'miracle', 'principle', 'failure'], answer: 2, why: 'كتاب الطالب ص 61 (Vocabulary): "It\'s against my principle to lie." — principle: moral rule.', tr: 'من مخالفة مبادئي أن أكذب.' },
        { kind: 'mcq', page: 60, mark: 5, exam: { year: 2024 }, q: 'We must use our time in ……ways.', options: ['useless', 'harmful', 'productive', 'boring'], answer: 2, why: 'كتاب الطالب ص 60: "We all should use our time in productive ways." — productive: fruitful (ص 61).', tr: 'يجب أن نستخدم وقتنا بطرق مثمرة.' },
        { kind: 'mcq', page: 49, mark: 5, exam: { year: 2022 }, q: 'She wanted to know if ….. her exams.', options: ['Mary had passed', 'Mary will pass', 'did Mary pass', 'has Mary passed'], answer: 0, why: 'كتاب الأنشطة ص 49 (الدليل ص 55): "\'Did Mark pass all his exams.\' He asked if Mark had passed all of his exams." — بالسؤال المنقول: فاعل + فعل (مو ترتيب سؤال)، والماضي بيصير ماضي تام.', tr: 'أرادت أن تعرف إن كانت ماري قد نجحت في امتحاناتها.' },
        { kind: 'mcq', page: 48, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'She wanted to know when I…… my friends.', options: ['had met', 'meet', 'meets', 'has met'], answer: 0, why: 'كتاب الأنشطة ص 48: "When has he met his friend? → My mother wanted to know when he had met his friend." — المضارع التام بيصير ماضي تام.', tr: 'أرادت أن تعرف متى قابلتُ أصدقائي.' },
        { kind: 'mcq', page: 48, mark: 5, exam: { year: 2023 }, q: 'She asked me where……….', options: ['was the post office', 'the post office was', 'is the post office', 'the post office is'], answer: 1, why: 'كتاب الأنشطة ص 48: "Where is the Post Office, please? → She asked me where the Post Office was." — فاعل قبل الفعل، والمضارع بيصير ماضي.', tr: 'سألتني أين كان مكتب البريد.' },
        { kind: 'mcq', page: 62, mark: 5, exam: { year: 2024 }, q: 'He asked me where……', options: ['my parents are', 'are my parents', 'my parents were', 'were my parents'], answer: 2, why: 'كتاب الطالب ص 62: "Where are your parents? → He asked me where my parents were." — فاعل قبل الفعل، و are بتصير were.', tr: 'سألني أين كان والداي.' },
        // Vocabulary
        { kind: 'mcq', page: 61, mark: 5, q: 'The word "productive" means ……', options: ['boring', 'fruitful', 'illegal', 'precious'], answer: 1, why: 'كتاب الطالب ص 61 (Key Words): "productive: fruitful".', tr: 'معنى الكلمة productive: مثمر.' },
        { kind: 'mcq', page: 61, mark: 5, q: 'Getting good results without wasting time or energy means ……', options: ['efficiently', 'eventually', 'applicable', 'productive'], answer: 0, why: 'كتاب الطالب ص 61 (Key Words): "efficiently: getting good results without wasting time or energy".', tr: 'معنى الكلمة efficiently: الحصول على نتائج جيدة دون إضاعة الوقت أو الطاقة (بكفاءة).' },
        { kind: 'mcq', page: 61, mark: 5, q: 'The word "attain" means ……', options: ['lose', 'waste', 'gain', 'spend'], answer: 2, why: 'كتاب الطالب ص 61 (Key Words): "attain: gain".', tr: 'معنى الكلمة attain: يكسب / يحقق.' },
        { kind: 'mcq', page: 61, mark: 5, q: 'The illegal killing of a person is ……', options: ['suicide', 'principle', 'treasury', 'murder'], answer: 3, why: 'كتاب الطالب ص 61 (Key Words): "murder: illegal killing of a person".', tr: 'القتل غير القانوني لشخص هو جريمة قتل.' },
        { kind: 'mcq', page: 61, mark: 5, q: 'Self-murder is ……', options: ['suicide', 'murder', 'interruption', 'opportunity'], answer: 0, why: 'كتاب الطالب ص 61 (Key Words): "suicide: self-murder".', tr: 'قتل النفس هو انتحار.' },
        { kind: 'mcq', page: 61, mark: 5, q: 'Is that rule …… in this case?', options: ['productive', 'efficiently', 'applicable', 'eventually'], answer: 2, why: 'كتاب الطالب ص 61 (Vocabulary): "Is that rule applicable in this case?" — applicable: concerns or related to.', tr: 'هل تلك القاعدة قابلة للتطبيق في هذه الحالة؟' },
        { kind: 'mcq', page: 61, mark: 5, q: 'Most of our students …… high grades in the final exam.', options: ['waste', 'kill', 'spend', 'attain'], answer: 3, why: 'كتاب الطالب ص 61 (Vocabulary): "Most of our students attain high grades in the final exam."', tr: 'معظم طلابنا يحققون درجات عالية في الامتحان النهائي.' },
        { kind: 'mcq', page: 61, mark: 5, q: 'I had a very …… day; I finished the whole work.', options: ['productive', 'applicable', 'lazy', 'boring'], answer: 0, why: 'كتاب الطالب ص 61 (Vocabulary): "I had a very productive day; I finished the whole work."', tr: 'قضيت يوماً مثمراً جداً؛ أنهيت العمل كله.' },
        { kind: 'mcq', page: 47, mark: 5, q: 'Precious stones are called ……', options: ['coins', 'bags', 'gems', 'tricks'], answer: 2, why: 'كتاب الأنشطة ص 47 (Key Words): "gems: precious stones".', tr: 'الأحجار الكريمة تسمى جواهر.' },
        // Grammar: reported questions
        { kind: 'mcq', page: 62, mark: 5, q: 'He asked her if she …… English.', options: ['speak', 'spoke', 'speaks', 'is speaking'], answer: 1, why: 'كتاب الطالب ص 62 (Grammar B، الدليل ص 53): "He asked her if she spoke English." — بالسؤال المنقول المضارع بيرجع ماضي.', tr: 'سألها إن كانت تتكلم الإنكليزية.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'They wanted to know whether we …… a computer.', options: ['have', 'has', 'having', 'had'], answer: 3, why: 'كتاب الطالب ص 62 (Grammar B، الدليل ص 53): "They wanted to know whether we had a computer."', tr: 'أرادوا أن يعرفوا إن كان لدينا حاسوب.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'She asked if he …… type.', options: ['could', 'can', 'does', 'is'], answer: 0, why: 'كتاب الطالب ص 62 (Grammar B، الدليل ص 53): "She asked if he could type." — can بتصير could.', tr: 'سألت إن كان يستطيع الكتابة على الآلة الكاتبة.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'He asked how old her mother ……', options: ['is', 'be', 'was', 'are'], answer: 2, why: 'كتاب الطالب ص 62 (Grammar B، الدليل ص 53): "He asked how old her mother was."', tr: 'سأل كم كان عمر أمها.' },
        { kind: 'mcq', page: 62, mark: 5, q: '"Where have you been?" He asked me where I ……', options: ['have been', 'has been', 'am', 'had been'], answer: 3, why: 'كتاب الطالب ص 62: "He asked me where I had been." — المضارع التام بيصير ماضي تام (كتاب الأنشطة ص 48).', tr: '«أين كنت؟» سألني أين كنت.' },
        { kind: 'mcq', page: 62, mark: 5, q: '"What do you want to do now?" He asked me what I …… to do.', options: ['wanted', 'want', 'wants', 'am wanting'], answer: 0, why: 'كتاب الطالب ص 62: "He asked me what I wanted to do."', tr: '«ماذا تريد أن تفعل الآن؟» سألني ماذا أريد أن أفعل.' },
        { kind: 'mcq', page: 48, mark: 5, q: '"Why are you crying?" He inquired why I ……', options: ['am crying', 'was crying', 'cry', 'were cry'], answer: 1, why: 'كتاب الأنشطة ص 48: "Why are you crying? → He inquired why I was crying." — المضارع المستمر بيصير ماضي مستمر.', tr: '«لماذا تبكي؟» استفسر لماذا كنت أبكي.' },
        { kind: 'mcq', page: 48, mark: 5, q: '"Do you know him?" He asked me …… I knew him.', options: ['what', 'that', 'whether', 'which'], answer: 2, why: 'كتاب الأنشطة ص 48: "He asked me whether I knew him." — سؤال yes/no منحوّله بـ if أو whether.', tr: '«هل تعرفه؟» سألني إن كنت أعرفه.' },
        { kind: 'mcq', page: 48, mark: 5, q: '"Who was that fantastic engineer?" She asked me who that fantastic engineer ……', options: ['is', 'has been', 'had been', 'was being'], answer: 2, why: 'كتاب الأنشطة ص 48: "She asked me who that fantastic engineer had been." — الماضي البسيط بيصير ماضي تام.', tr: '«من كان ذلك المهندس الرائع؟» سألتني من كان ذلك المهندس الرائع.' },
        { kind: 'mcq', page: 49, mark: 5, q: '"Are you going to the party?" John asked me if I …… to the party.', options: ['am going', 'go', 'were go', 'was going'], answer: 3, why: 'كتاب الأنشطة ص 49 (الدليل ص 55): "John asked me if I was going to the party."', tr: '«هل أنت ذاهب إلى الحفلة؟» سألني جون إن كنت ذاهباً إلى الحفلة.' },
        { kind: 'mcq', page: 49, mark: 5, q: '"Where is my umbrella?" She asked where her umbrella ……', options: ['was', 'is', 'were', 'be'], answer: 0, why: 'كتاب الأنشطة ص 49 (الدليل ص 55): "She asked where her umbrella was."', tr: '«أين مظلتي؟» سألت أين كانت مظلتها.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'In reported questions, "tomorrow" changes into ……', options: ['the previous day', 'that day', 'the next day', 'yesterday'], answer: 2, why: 'كتاب الأنشطة ص 48 (Other changes): "tomorrow → the next day".', tr: 'في الأسئلة المنقولة، كلمة tomorrow (غداً) تتحول إلى the next day (اليوم التالي).' },
        { kind: 'mcq', page: 48, mark: 5, q: '"Are you living here?" She asked me if I was living ……', options: ['here', 'there', 'now', 'this'], answer: 1, why: 'كتاب الأنشطة ص 48: "She asked me if I was living there." — here بتصير there.', tr: '«هل تسكن هنا؟» سألتني إن كنت أسكن هناك.' },
        // Question tag
        { kind: 'mcq', page: 60, mark: 5, q: 'Time is precious, ……?', options: ['is it', 'doesn\'t it', 'isn\'t it', 'wasn\'t it'], answer: 2, why: 'كتاب الطالب ص 60: "Time is precious!" — جملة مثبتة بـ is، الذيل منفي: isn\'t it.', tr: 'الوقت ثمين، أليس كذلك؟' },
        // Sounds /u/ and /u:/
        { kind: 'mcq', page: 62, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['put', 'look', 'school', 'full'], answer: 2, why: 'كتاب الطالب ص 62: put, look, full = /u/ قصير، school = /u:/ طويل.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['pull', 'took', 'foot', 'fruit'], answer: 3, why: 'كتاب الطالب ص 62 (الدليل ص 53): fruit = /u:/، و pull, took, foot = /u/.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['cook', 'rude', 'true', 'blue'], answer: 0, why: 'كتاب الطالب ص 62 (الدليل ص 53): rude, true, blue = /u:/، cook = /u/.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['bush', 'group', 'would', 'push'], answer: 1, why: 'كتاب الطالب ص 62 (الدليل ص 53): group = /u:/، و bush, would, push = /u/.' },
        // Prepositions
        { kind: 'mcq', page: 61, mark: 5, q: 'Control how much time you spend …… the Internet.', options: ['on', 'at', 'for', 'of'], answer: 0, why: 'كتاب الطالب ص 61: "Control how much time you spend on the Internet."', tr: 'تحكّم في مقدار الوقت الذي تقضيه على الإنترنت.' },
        { kind: 'mcq', page: 61, mark: 5, q: 'Watch out …… time stealers.', options: ['to', 'of', 'for', 'at'], answer: 2, why: 'كتاب الطالب ص 61: "W = Watch out for time stealers."', tr: 'احترس من سارقي الوقت.' },
        { kind: 'mcq', page: 47, mark: 5, q: 'Hani lost a golden chance because he had not learnt the value …… time.', options: ['in', 'of', 'on', 'at'], answer: 1, why: 'كتاب الأنشطة ص 47: "because he had not learnt the value of time."', tr: 'خسر هاني فرصة ذهبية لأنه لم يتعلم قيمة الوقت.' },
        // Irregular verbs
        { kind: 'mcq', page: 47, mark: 5, q: 'After lunch, he …… a nap for an hour.', options: ['take', 'taken', 'takes', 'took'], answer: 3, why: 'كتاب الأنشطة ص 47: "After lunch, he took a nap for an hour." — take / took / taken.', tr: 'بعد الغداء، أخذ قيلولة لمدة ساعة.' },
        { kind: 'mcq', page: 47, mark: 5, q: 'When he reached the palace, the palace gates had been ……', options: ['shut', 'shutted', 'shutting', 'shuts'], answer: 0, why: 'كتاب الأنشطة ص 47: "The palace gates had been shut." — shut / shut / shut.', tr: 'عندما وصل إلى القصر، كانت بوابات القصر قد أُغلقت.' },
        { kind: 'mcq', page: 60, mark: 5, q: 'People can never get back the time they had ……', options: ['spend', 'spended', 'spent', 'spending'], answer: 2, why: 'كتاب الطالب ص 60: "they can never get back the time they had spent." — spend / spent / spent.', tr: 'لا يستطيع الناس أبداً استعادة الوقت الذي قضوه.' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: '',
      page: '47 – 64',
      hint: '',
      items: [
        { kind: 'recall', ask: 'answer', page: 63, mark: 10, q: 'Tom: ……………\nRita: I\'m reading [a storybook].', points: [P('What are you reading?', 'what are you reading', 'what are you reading now')], why: 'كتاب الطالب ص 63 (الدليل ص 70): "I\'m reading a storybook." — المسطّر شي ← What، والمضارع المستمر: are you reading.', tr: 'أنا أقرأ كتاب قصص. ← ماذا تقرئين؟' },
        { kind: 'recall', ask: 'answer', page: 63, mark: 10, q: 'Rita: ……………\nTom: I spend my leisure time [in gardening].', points: [P('How do you spend your leisure time?', 'how do you spend your leisure time', 'how do you spend your free time')], why: 'كتاب الطالب ص 63 (الدليل ص 70): "how do you spend your leisure time? … I spend my leisure time in gardening."', tr: 'أقضي وقت فراغي في البستنة. ← كيف تقضي وقت فراغك؟' },
        { kind: 'recall', ask: 'answer', page: 63, mark: 10, q: 'Tom: ……………\nRita: I like [science fiction, novel, storybooks].', points: [P('What types of books do you like most?', 'what types of books do you like most', 'what types of books do you like', 'what kind of books do you like', 'what kinds of books do you like')], why: 'كتاب الطالب ص 63 (الدليل ص 70): "What types of books do you like most? — I like science fiction, novel, storybooks etc."', tr: 'أحب الخيال العلمي والروايات وكتب القصص. ← ما أنواع الكتب التي تحبينها أكثر؟' },
        { kind: 'recall', ask: 'answer', page: 62, mark: 10, q: 'Adam: ……………\nYou: [Yes], I am happy to be back.', points: [P('Are you happy to be back?', 'are you happy to be back')], why: 'كتاب الطالب ص 62: "Are you happy to be back?" — المسطّر Yes ← سؤال yes/no بيبلش بـ are.', tr: 'نعم، أنا سعيد بالعودة. ← هل أنت سعيد بالعودة؟' },
        { kind: 'recall', ask: 'answer', page: 47, mark: 10, q: 'Salma: ……………\nJohn: Hani took a nap [for an hour].', points: [P('How long did Hani take a nap?', 'how long did hani take a nap', 'how long did he take a nap', 'how long did hani nap')], why: 'كتاب الأنشطة ص 47: "After lunch, he took a nap for an hour." — مدة ← How long، والماضي: did … take.', tr: 'أخذ هاني قيلولة لمدة ساعة. ← كم من الوقت أخذ هاني قيلولة؟' },
        { kind: 'recall', ask: 'answer', page: 47, mark: 10, q: 'Salma: ……………\nJohn: Hani lost a golden chance [because he had not learnt the value of time].', points: [P('Why did Hani lose a golden chance?', 'why did hani lose a golden chance', 'why did he lose a golden chance', 'why did hani lose the chance')], why: 'كتاب الأنشطة ص 47: "Hani lost a golden chance because he had not learnt the value of time." — because ← Why.', tr: 'خسر هاني فرصة ذهبية لأنه لم يتعلم قيمة الوقت. ← لماذا خسر هاني فرصة ذهبية؟' },
        { kind: 'recall', ask: 'answer', page: 64, mark: 10, q: 'Salma: ……………\nJohn: [The ancient Greeks] created the water clock.', points: [P('Who created the water clock?', 'who created the water clock')], why: 'كتاب الطالب ص 64: "The water clock was created by the ancient Greeks." — فاعل ← Who بلا did.', tr: 'صنع الإغريق القدماء الساعة المائية. ← من صنع الساعة المائية؟' },
        { kind: 'recall', ask: 'answer', page: 49, mark: 10, q: 'Salma: ……………\nJohn: [Their grandparents] visited Rami and Rosa for a fortnight.', points: [P('Who visited Rami and Rosa for a fortnight?', 'who visited rami and rosa', 'who visited them', 'who visited rami and rosa for a fortnight', 'who visited them for a fortnight')], why: 'كتاب الأنشطة ص 49 (الدليل ص 79): "They loved their grandparents who visited them for fortnight." — فاعل ← Who.', tr: 'زار جدّاهما رامي وروزا لمدة أسبوعين. ← من زار رامي وروزا لمدة أسبوعين؟' },
        { kind: 'recall', ask: 'answer', page: 49, mark: 10, q: 'Salma: ……………\nJohn: Normally, grandfather would stay [for 15 days] in their place.', points: [P('How long would grandfather normally stay in their place?', 'how long would grandfather normally stay', 'how long would grandfather stay', 'how long would he stay', 'how long would he normally stay')], why: 'كتاب الأنشطة ص 49 (الدليل ص 79): "Normally grandfather would stay for 15 days in their place." — مدة ← How long.', tr: 'عادةً كان الجد يبقى عندهم 15 يوماً. ← كم من الوقت كان الجد يبقى عندهم عادةً؟' },
        { kind: 'recall', ask: 'answer', page: 63, mark: 10, q: 'Tom: ……………\nRita: [Reading a storybook] is my favourite hobby.', points: [P('What is your favourite hobby?', 'what is your favourite hobby', 'what\'s your favourite hobby', 'what is your favorite hobby')], why: 'كتاب الطالب ص 63 (الدليل ص 70): "I\'m reading a storybook. It\'s my favourite hobby."', tr: 'قراءة كتاب قصص هي هوايتي المفضلة. ← ما هي هوايتك المفضلة؟' },
      ],
    },

    // ───────────── E: الجزء الغلط ─────────────
    {
      q: 5,
      title: '',
      page: '47 – 63',
      hint: '',
      items: [
        { kind: 'mcq', page: 49, mark: 5, q: 'The mother (a) asked her daughter (b) where (c) she has (d) been.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 49 (الدليل ص 55): "The mother asked her daughter where she had been." — الغلط c: she has ← she had (المضارع التام بيصير ماضي تام).', tr: 'سألت الأم ابنتها أين كانت.' },
        { kind: 'mcq', page: 48, mark: 5, q: 'She (a) asked me (b) if I (c) am (d) living there.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 48: "She asked me if I was living there." — الغلط c: am ← was.', tr: 'سألتني إن كنت أسكن هناك.' },
        { kind: 'mcq', page: 63, mark: 5, q: 'Some (a) people (b) wants to (c) buy (d) stamps.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 63 (الدليل ص 54): "Some people want to buy stamps." — الغلط b: wants ← want (people جمع).', tr: 'بعض الناس يريدون شراء طوابع.' },
        { kind: 'mcq', page: 63, mark: 5, q: 'The drivers (a) are waiting (b) for parking places (c) honking (d) there horns.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الطالب ص 63 (الدليل ص 54): "honking their horns." — الغلط d: there ← their.', tr: 'السائقون ينتظرون أماكن لركن السيارات وهم يطلقون أبواق سياراتهم.' },
        { kind: 'mcq', page: 63, mark: 5, q: 'There (a) aren\'t (b) much (c) parking spaces (d) near the post office.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 63 (الدليل ص 54): "There aren\'t many parking spaces near the post office." — الغلط b: much ← many (اسم معدود).', tr: 'لا توجد أماكن كثيرة لركن السيارات قرب مكتب البريد.' },
        { kind: 'mcq', page: 47, mark: 5, q: 'Hani (a) rushed home (b) to tell (c) him (d) wife.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الأنشطة ص 47: "Hani was so happy and rushed home to tell his wife." — الغلط c: him ← his.', tr: 'أسرع هاني إلى المنزل ليخبر زوجته.' },
        { kind: 'mcq', page: 60, mark: 5, q: 'Successful people (a) consider time (b) most important (c) and valuable (d) than money.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 60: "consider time more important and valuable than money." — الغلط b: most ← more (مقارنة مع than).', tr: 'يعتبر الناجحون الوقت أكثر أهمية وقيمة من المال.' },
        { kind: 'mcq', page: 62, mark: 5, q: 'They (a) wanted to know (b) whether we (c) have (d) a computer.', options: ['a', 'b', 'c', 'd'], answer: 2, why: 'كتاب الطالب ص 62 (الدليل ص 53): "They wanted to know whether we had a computer." — الغلط c: have ← had.', tr: 'أرادوا أن يعرفوا إن كان لدينا حاسوب.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: '',
      page: '50 – 65',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 50,
          mark: 40,
          need: 3,
          q: 'Write a diary about what you do to manage and organize your time.\n- What do you do in the morning?\n- What do you do in the afternoon?\n- What do you do at night before bed time?',
          tr: 'اكتب مذكرات عما تفعله لإدارة وقتك وتنظيمه: ماذا تفعل في الصباح؟ ماذا تفعل بعد الظهر؟ ماذا تفعل في الليل قبل وقت النوم؟',
          points: [
            P('Every morning, I always wake up early and have breakfast.', 'morning', 'wake up', 'breakfast'),
            P('I usually go to school at seven o\'clock.', 'usually', 'school'),
            P('In the afternoon, I do my homework first and then I take a short break.', 'afternoon', 'homework', 'break'),
            P('I sometimes play football with my friends twice a week.', 'sometimes', 'play', 'twice a week'),
            P('At night, I never waste time on my phone before bed time.', 'night', 'bed', 'never'),
            P('Organizing my time helps me finish everything calmly.', 'organiz', 'manage', 'time'),
          ],
          why: 'كتاب الأنشطة ص 50 (Writing): "Write a diary about what you do to manage and organize your time." — ثلاث فقرات: الصبح، بعد الظهر، بالليل قبل النوم، مع adverbs of frequency (always – usually – often – sometimes – rarely – never) أو once a week / twice a week.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 61,
          mark: 40,
          need: 3,
          q: 'Write a paragraph about how we can use time correctly.\n- Why is time precious?\n- How can we manage it?\n- What are the time stealers?',
          tr: 'اكتب فقرة عن كيف يمكننا استخدام الوقت بشكل صحيح: لماذا الوقت ثمين؟ كيف يمكننا إدارته؟ ما هي سارقات الوقت؟',
          points: [
            P('Time is precious, so we should never waste it in any way.', 'precious', 'waste'),
            P('We should use our time in productive ways.', 'productive', 'use our time'),
            P('We should divide what we have to do and organise our materials.', 'divide', 'organi'),
            P('We should ignore interruption and do things now, not tomorrow.', 'ignore', 'now', 'not tomorrow'),
            P('We should control how much time we spend on the Internet or watching TV.', 'internet', 'tv', 'control'),
            P('Time is the greatest gift of God.', 'gift', 'god'),
          ],
          why: 'كتاب الطالب ص 60 (Speaking: "How can we use time correctly?") و ص 60 – 61 (Reading: "Time is precious!… Do It Now… Time is the greatest gift of God.").',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 65,
          mark: 40,
          need: 3,
          q: 'Write a fact file about an ancient invention that helped in developing human life (the water clock).\n- Who created it?\n- What was it used for?\n- How did it help people?',
          tr: 'اكتب ملف حقائق عن اختراع قديم ساعد في تطوير حياة الإنسان (الساعة المائية): من صنعها؟ فيمَ استُخدمت؟ كيف ساعدت الناس؟',
          points: [
            P('The water clock is an ancient invention.', 'water clock', 'ancient'),
            P('It was created by the ancient Greeks.', 'greeks', 'created'),
            P('It was used to keep track of the hours of night time.', 'hours', 'night'),
            P('It could be used in the day as well.', 'day'),
            P('Before it, people used the stars and the sundial to know the time.', 'stars', 'sundial'),
            P('It helped people to organize their time and work.', 'helped', 'organi', 'time'),
          ],
          why: 'كتاب الطالب ص 65 (Project): "Write a Fact file about an ancient invention that helped in developing human life." والمعلومات من ص 64: "The water clock was created by the ancient Greeks. It was used to keep track of the hours of night time, but could be used in the day as well."',
        },
      ],
    },
  ],
}
