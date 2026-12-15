import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 1 «Work Together to Make it Better» (الموديول 1 «Make a Difference»)،
// كتاب الطالب ص 4 – 8 وكتاب الأنشطة ص 3 – 6. المرجع: research/english-grade9/notes/u-1.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات وقواعد وأصوات)،
// 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// النصوص: «A Different Class» (ط ص 5)، «From Microsoft to Tomatoes» (أ ص 3)، ونصّي الاستماع (آدم والكشّافة، توماس وصاحب الشغل).
// القواعد: مراجعة المضارع البسيط والمستمر (الجدول بكتاب الأنشطة ص 4 – 5). الأصوات: /æ/ و /a:/ (ط ص 6 – 7).
export const eng_1: LessonContent = {
  id: 'eng-1',
  title: 'Work Together to Make it Better',
  pages: '4 – 8',
  unitKey: 'eng-1',
  rules: { page: '4', lines: [] },
  sections: [
    // ───────────── A: read and choose ─────────────
    {
      q: 1,
      title: 'Read the following text then choose the correct answer a, b, c or d',
      page: '5',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 5,
          why: 'كتاب الطالب ص 5: «A Different Class».',
          q: `Hanan Al-Hroub was a poorly paid teacher in the West Bank. Then she won the ＄1 million Global Teacher Prize. The committee praised Mrs. Al-Hroub's "play and learn" method, which she still employs.\nBesides her clown outfit, Mrs. Al-Hroub uses balloons, hula-hoops, toy cars and puppets to explain her lessons. Her aim is to make the classroom a calm and fun place where children can forget about the struggle of daily life, and open their minds.\nParents often refuse the focus on play. That soon changes, Mrs. Al-Hroub says, when they realise that her methods improve behaviour – especially in troubled kids – and academic results.\nMrs. Al-Hroub plans to establish her own foundation and use some of her winnings to train other teachers to follow her approach.`,
          tr: 'كانت حنان الحروب معلمة ذات أجر قليل في الضفة الغربية. ثم فازت بجائزة المعلم العالمية البالغة 1 مليون دولار. وأشادت اللجنة بطريقة السيدة الحروب «العب وتعلم» التي ما زالت تستخدمها.\nإلى جانب ملابس المهرج، تستخدم السيدة الحروب البالونات والأطواق وسيارات اللعب والدمى لشرح دروسها. هدفها هو جعل الصف مكانا هادئا وممتعا حيث يمكن للأطفال أن ينسوا صعوبات الحياة اليومية وأن يفتحوا عقولهم.\nغالبا ما يرفض الآباء التركيز على اللعب. سرعان ما يتغير ذلك، كما تقول السيدة الحروب، عندما يدركون أن طرقها تحسن السلوك - خاصة في الأطفال المضطربين - والنتائج الأكاديمية.\nتخطط السيدة الحروب لتأسيس مؤسستها الخاصة واستخدام بعض أرباحها لتدريب المعلمين الآخرين على اتباع نهجها.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Hanan Al-Hroub won the …… Global Teacher Prize.', choices: ['＄1 thousand', '＄10 thousand', '＄1 million', '＄10 million'], answer: 2, mark: 10, tr: 'فازت حنان الحروب بجائزة المعلم العالمية البالغة ……', why: 'كتاب الطالب ص 5: "Then she won the ＄1 million Global Teacher Prize."' },
                { q: `The committee praised Mrs. Al-Hroub's …… method.`, choices: ['"learn and work"', '"play and learn"', '"read and write"', '"watch and listen"'], answer: 1, mark: 10, tr: 'أشادت اللجنة بطريقة السيدة الحروب ……', why: `كتاب الطالب ص 5: "The committee praised Mrs. Al-Hroub's "play and learn" method, which she still employs."` },
                { q: 'Her aim is to make the classroom a …… place.', choices: ['calm and fun', 'quiet and strict', 'big and modern', 'busy and noisy'], answer: 0, mark: 10, tr: 'هدفها هو جعل الصف مكانا ……', why: 'كتاب الطالب ص 5: "Her aim is to make the classroom a calm and fun place where children can forget about the struggle of daily life."' },
                { q: 'Parents change their minds when they realise that her methods improve ……', choices: ['the school buildings', 'behaviour and academic results', 'the teachers\' salaries', 'the parents\' lives'], answer: 1, mark: 10, tr: 'يغير الآباء رأيهم عندما يدركون أن طرقها تحسن ……', why: 'كتاب الطالب ص 5: "That soon changes … when they realise that her methods improve behaviour – especially in troubled kids – and academic results."' },
                { q: 'Mrs. Al-Hroub plans to use some of her winnings to ……', choices: ['become a doctor', 'buy a new school', 'train other teachers', 'travel abroad'], answer: 2, mark: 10, tr: 'تخطط السيدة الحروب لاستخدام بعض أرباحها من أجل ……', why: 'كتاب الطالب ص 5: "Mrs. Al-Hroub plans to establish her own foundation and use some of her winnings to train other teachers to follow her approach."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 3,
          why: 'كتاب الأنشطة ص 3: «From Microsoft to Tomatoes».',
          q: `One day, an unemployed man went to apply for a job with Microsoft as a cleaner. The manager said: "Let me have your e-mail address, so that I can send you a form to complete and tell you when you can start." The man said that he had no computer or email address.\nThe man looked at the last £10 in his wallet and thought of buying tomatoes in bulk. Within less than 2 hours, he sold all the tomatoes at 100% profit. Repeating the process several times that day, he ended up with almost £100 before going to sleep that night. After a short time he bought a cart to transport several dozen boxes of tomatoes.\nBy the end of the second year, he became the owner of a fleet of trucks and the manager of a staff of a hundred former unemployed people, all selling tomatoes.`,
          tr: 'في أحد الأيام، ذهب رجل عاطل عن العمل للتقدم لوظيفة عامل نظافة لدى مايكروسوفت. قال المدير: «دعني أحصل على عنوان بريدك الإلكتروني، حتى أتمكن من إرسال نموذج لك لإكماله وإخبارك متى يمكنك البدء». قال الرجل إنه ليس لديه كمبيوتر أو عنوان بريد إلكتروني.\nنظر الرجل إلى آخر 10 جنيهات إسترلينية في محفظته وفكر في شراء الطماطم بكميات كبيرة. في أقل من ساعتين، باع كل الطماطم بربح 100%. كرر العملية عدة مرات في ذلك اليوم، فانتهى به الأمر بحوالي 100 جنيه إسترليني قبل النوم في تلك الليلة. بعد فترة قصيرة اشترى عربة لنقل عشرات الصناديق من الطماطم.\nبحلول نهاية العام الثاني، أصبح مالكا لأسطول من الشاحنات ومديرا لموظفين من مئة شخص عاطل عن العمل سابقا، وكلهم يبيعون الطماطم.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The man went to Microsoft to apply for a job as a ……', choices: ['manager', 'cleaner', 'driver', 'seller'], answer: 1, mark: 10, tr: 'ذهب الرجل إلى مايكروسوفت للتقدم لوظيفة ……', why: 'كتاب الأنشطة ص 3: "an unemployed man went to apply for a job with Microsoft as a cleaner."' },
                { q: 'The man had only …… in his wallet.', choices: ['£100', '£1', '£1000', '£10'], answer: 3, mark: 10, tr: 'كان مع الرجل …… فقط في محفظته.', why: 'كتاب الأنشطة ص 3: "The man looked at the last £10 in his wallet."' },
                { q: 'He sold all the tomatoes within less than ……', choices: ['2 hours', '2 days', 'a week', 'a month'], answer: 0, mark: 10, tr: 'باع كل الطماطم في أقل من ……', why: 'كتاب الأنشطة ص 3: "Within less than 2 hours, he sold all the tomatoes at 100% profit."' },
                { q: 'He bought a cart to ……', choices: ['sell it at a profit', 'visit his family', 'transport boxes of tomatoes', 'go to Microsoft'], answer: 2, mark: 10, tr: 'اشترى عربة من أجل ……', why: 'كتاب الأنشطة ص 3: "he bought a cart to transport several dozen boxes of tomatoes."' },
                { q: 'By the end of the second year, the man became ……', choices: ['a cleaner at Microsoft', 'the owner of a fleet of trucks', 'unemployed again', 'an insurance adviser'], answer: 1, mark: 10, tr: 'بحلول نهاية العام الثاني، أصبح الرجل ……', why: 'كتاب الأنشطة ص 3: "By the end of the second year, he became the owner of a fleet of trucks."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 7,
          why: 'كتاب الطالب ص 7: نص الاستماع «Adam and the scout group» (الدليل ص 64).',
          q: `Hello, my name is Adam. I joined Watad when I was 10. Now I am 14. I've spent four years as a scout and enjoyed it a lot. Our group usually meet once a week, on Friday from 2 to 4.\nOur uniform consists of navy blue shorts, a blue shirt, a yellow neckerchief, long socks and black shoes. But in our regular meetings, we only wear the neckerchief with casual outfit. We have different activities about child protection, women and community development. Nowadays we are learning sign language.\nLast week, we helped homeless people by giving them clothes and food.`,
          tr: 'مرحبا، اسمي آدم. انضممت إلى «وتد» عندما كان عمري 10 سنوات. الآن عمري 14 سنة. قضيت أربع سنوات في الكشافة واستمتعت بذلك كثيرا. تجتمع مجموعتنا عادة مرة في الأسبوع، يوم الجمعة من الساعة 2 حتى 4.\nيتكون زينا من سروال قصير كحلي وقميص أزرق ومنديل عنق أصفر وجوارب طويلة وحذاء أسود. لكن في اجتماعاتنا العادية نرتدي منديل العنق فقط مع ملابس عادية. لدينا أنشطة مختلفة عن حماية الطفل والمرأة وتنمية المجتمع. نتعلم هذه الأيام لغة الإشارة.\nفي الأسبوع الماضي، ساعدنا المشردين بإعطائهم الملابس والطعام.',
          trOwn: true,
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Adam is a member in …… scout group.', choices: ['Sanad', `Sa'ed`, 'Watad', 'Amal'], answer: 2, mark: 10, tr: 'آدم عضو في مجموعة …… الكشفية.', why: 'كتاب الطالب ص 7 (الدليل ص 64): "I joined Watad when I was 10."' },
                { q: 'Adam joined the group when he was ……', choices: ['14', '10', '11', '12'], answer: 1, mark: 10, tr: 'انضم آدم إلى المجموعة عندما كان عمره ……', why: 'كتاب الطالب ص 7 (الدليل ص 64): "I joined Watad when I was 10. Now I am 14."' },
                { q: 'The neckerchief is ……', choices: ['blue', 'navy blue', 'black', 'yellow'], answer: 3, mark: 10, tr: 'منديل العنق لونه ……', why: 'كتاب الطالب ص 7 (الدليل ص 64): "a yellow neckerchief".' },
                { q: 'Adam and his group members usually meet on ……', choices: ['Fridays', 'Saturdays', 'Sundays', 'Thursdays'], answer: 0, mark: 10, tr: 'يجتمع آدم وأعضاء مجموعته عادة يوم ……', why: 'كتاب الطالب ص 7 (الدليل ص 64): "Our group usually meet once a week, on Friday from 2 to 4."' },
                { q: 'Last week, Adam\'s group helped ……', choices: ['old people', 'homeless people', 'sick children', 'their teachers'], answer: 1, mark: 10, tr: 'في الأسبوع الماضي، ساعدت مجموعة آدم ……', why: 'كتاب الطالب ص 8 (الدليل ص 64): "Last week, we helped homeless people by giving them clothes and food."' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: read and write True or False ─────────────
    {
      q: 2,
      title: 'Read the following text then write if the sentences below are true or false',
      page: '3 – 8',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 5,
          why: 'كتاب الطالب ص 5: «A Different Class».',
          q: `"We play first, and when we play we learn," she said. "The kids don't even realise they are learning."\nIn addition to the toys and balloons, which she pays for with her own money, she uses videos and even PowerPoint in the classroom. For the first month of a new school year, her eight-year-old pupils may not even see an exercise book.\nParents often refuse the focus on play. That soon changes, Mrs. Al-Hroub says, when they realise that her methods improve behaviour – especially in troubled kids – and academic results. She also sees it as her duty to build their characters. "No to violence" is a motto in her classes.\nIt is worth mentioning that Mrs. Al-Hroub's dream was to be a doctor but failing to do so did not prevent her from being a special person who could make a difference.`,
          tr: 'قالت: «نلعب أولا، وعندما نلعب نتعلم». «الأطفال لا يدركون حتى أنهم يتعلمون».\nبالإضافة إلى الألعاب والبالونات، التي تدفع ثمنها بمالها الخاص، تستخدم مقاطع الفيديو وحتى البوربوينت في الصف. في الشهر الأول من العام الدراسي الجديد، قد لا يرى تلاميذها البالغون من العمر ثماني سنوات كتاب التمارين.\nغالبا ما يرفض الآباء التركيز على اللعب. سرعان ما يتغير ذلك، كما تقول السيدة الحروب، عندما يدركون أن طرقها تحسن السلوك - خاصة في الأطفال المضطربين - والنتائج الأكاديمية. كما ترى أن من واجبها بناء شخصيتهم. «لا للعنف» هو شعار في صفوفها.\nوالجدير بالذكر أن حلم السيدة الحروب كان أن تصبح طبيبة، لكن عدم قيامها بذلك لم يمنعها من أن تكون شخصا مميزا يمكن أن يحدث فرقا.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Mrs. Al-Hroub has always wanted to become a teacher.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'لطالما أرادت السيدة الحروب أن تصبح معلمة.', why: `كتاب الطالب ص 5 – 6: False — "Mrs. Al-Hroub's dream was to be a doctor."` },
                { q: `Mrs. Al-Hroub's school pays for the toys and balloons.`, choices: ['True', 'False'], answer: 1, mark: 10, tr: 'مدرسة السيدة الحروب تدفع ثمن الألعاب والبالونات.', why: 'كتاب الطالب ص 5 – 6: False — "the toys and balloons, which she pays for with her own money".' },
                { q: 'She uses videos and PowerPoint in the classroom.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'تستخدم مقاطع الفيديو والبوربوينت في الصف.', why: 'كتاب الطالب ص 5: True — "she uses videos and even PowerPoint in the classroom."' },
                { q: 'She successfully deals with troubled kids.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'تتعامل بنجاح مع الأطفال المضطربين.', why: 'كتاب الطالب ص 5 – 6: True — "her methods improve behaviour – especially in troubled kids".' },
                { q: 'Her pupils use exercise books from the first day of the school year.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'يستخدم تلاميذها كتب التمارين من أول يوم في العام الدراسي.', why: 'كتاب الطالب ص 5: False — "For the first month of a new school year, her eight-year-old pupils may not even see an exercise book."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 3,
          why: 'كتاب الأنشطة ص 3: «From Microsoft to Tomatoes».',
          q: `By the end of the second year, he became the owner of a fleet of trucks and the manager of a staff of a hundred former unemployed people, all selling tomatoes.\nPlanning for the future of his wife and children, he decided to buy life insurance. An adviser asked him for his e-mail address in order to send the final documents electronically. When the man replied that he has no e-mail, the adviser felt astonished and said: "How did you make such wealth without Internet and e-mail? Just imagine where you would-be now, if you had been connected to the internet from the very start!"\nAfter a moment of thought, the tomato millionaire replied:\n"I would be a floor cleaner at Microsoft!"`,
          tr: 'بحلول نهاية العام الثاني، أصبح مالكا لأسطول من الشاحنات ومديرا لموظفين من مئة شخص عاطل عن العمل سابقا، وكلهم يبيعون الطماطم.\nتخطيطا لمستقبل زوجته وأطفاله، قرر شراء تأمين على الحياة. سأله أحد المستشارين عن عنوان بريده الإلكتروني لإرسال المستندات النهائية إلكترونيا. عندما رد الرجل بأنه ليس لديه بريد إلكتروني، شعر المستشار بالدهشة وقال: «كيف صنعت مثل هذه الثروة بدون الإنترنت والبريد الإلكتروني؟ تخيل فقط أين ستكون الآن، إذا كنت متصلا بالإنترنت من البداية!»\nبعد لحظة من التفكير، أجاب مليونير الطماطم:\n«سأكون منظف أرضيات في مايكروسوفت!»',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'He managed a staff of a hundred former unemployed people.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'كان يدير موظفين من مئة شخص عاطل عن العمل سابقا.', why: 'كتاب الأنشطة ص 3: True — "the manager of a staff of a hundred former unemployed people, all selling tomatoes."' },
                { q: 'He decided to buy life insurance for the future of his family.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'قرر شراء تأمين على الحياة من أجل مستقبل عائلته.', why: 'كتاب الأنشطة ص 3: True — "Planning for the future of his wife and children, he decided to buy life insurance."' },
                { q: 'The adviser wanted to send the final documents by post.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'أراد المستشار إرسال المستندات النهائية بالبريد العادي.', why: 'كتاب الأنشطة ص 3: False — "in order to send the final documents electronically."' },
                { q: 'The man became a millionaire by selling computers.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'أصبح الرجل مليونيرا ببيع أجهزة الكمبيوتر.', why: 'كتاب الأنشطة ص 3: False — he sold tomatoes: "the tomato millionaire".' },
                { q: 'The adviser was astonished because the man had no e-mail.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'اندهش المستشار لأن الرجل ليس لديه بريد إلكتروني.', why: 'كتاب الأنشطة ص 3: True — "When the man replied that he has no e-mail, the adviser felt astonished."' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 5,
          why: 'كتاب الأنشطة ص 5: نص الاستماع «Thomas and his employer» (الدليل ص 72).',
          q: `Employer: Hello. What's your name?\nThomas: Hello. I'm Thomas.\nEmployer: When can you start?\nThomas: Start?!!!! Am I hired already?\nEmployer: Yes.\nThomas: But you haven't asked me any questions about the job.\nEmployer: You have already passed the behaviour test we made. You put the door latch back because the door was open, returned the hose to its place because water was spilling on the street, and you switched off the lights as there is no need for them during the day.\nThomas: I see. Well, thank you sir. I can start tomorrow morning.\nThomas to himself: "I got the job because of my father's advice. He always tells me to turn the TV or the fan off when I am not in the room."`,
          tr: 'صاحب العمل: مرحبا. ما اسمك؟\nتوماس: مرحبا. أنا توماس.\nصاحب العمل: متى يمكنك أن تبدأ؟\nتوماس: أبدأ؟! هل تم توظيفي بالفعل؟\nصاحب العمل: نعم.\nتوماس: لكنك لم تسألني أي أسئلة عن العمل.\nصاحب العمل: لقد نجحت بالفعل في اختبار السلوك الذي أجريناه. أعدت مزلاج الباب لأن الباب كان مفتوحا، وأرجعت الخرطوم إلى مكانه لأن الماء كان ينسكب في الشارع، وأطفأت الأضواء لأنه لا حاجة لها خلال النهار.\nتوماس: فهمت. حسنا، شكرا لك يا سيدي. يمكنني أن أبدأ صباح الغد.\nتوماس لنفسه: «حصلت على الوظيفة بسبب نصيحة أبي. إنه يقول لي دائما أن أطفئ التلفاز أو المروحة عندما لا أكون في الغرفة».',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The employer asked Thomas three questions about the job.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'سأل صاحب العمل توماس ثلاثة أسئلة عن العمل.', why: `كتاب الأنشطة ص 5 (الدليل ص 72): False — "you haven't asked me any questions about the job."` },
                { q: 'Thomas will start working the next day.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'سيبدأ توماس العمل في اليوم التالي.', why: 'كتاب الأنشطة ص 5 (الدليل ص 72): True — "I can start tomorrow morning."' },
                { q: `Thomas got the job because of his mother's advice.`, choices: ['True', 'False'], answer: 1, mark: 10, tr: 'حصل توماس على الوظيفة بسبب نصيحة أمه.', why: `كتاب الأنشطة ص 5 (الدليل ص 72): False — "I got the job because of my father's advice."` },
                { q: 'The water was spilling on the street.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'كان الماء ينسكب في الشارع.', why: 'كتاب الأنشطة ص 5 (الدليل ص 72): True — "water was spilling on the street".' },
                { q: 'Thomas switched off the lights.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'أطفأ توماس الأضواء.', why: 'كتاب الأنشطة ص 5 (الدليل ص 72): True — "you switched off the lights as there is no need for them during the day."' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: choose (vocabulary, grammar, sounds) ─────────────
    {
      q: 3,
      title: 'Read the following sentences then choose the correct answer a, b, c or d',
      page: '3 – 8',
      hint: '',
      items: [
        // Official past papers (2022 – 2024)
        { kind: 'mcq', page: 6, mark: 5, exam: { year: 2024 }, q: 'Our teacher …… us for our excellent work.', options: ['blamed', 'criticised', 'hit', 'praised'], answer: 3, tr: 'أثنى علينا معلمنا على عملنا الممتاز.', why: 'كتاب الطالب ص 6: "The teacher began to praise the students for their excellent work." — praise = "to express approval, love, or admiration for something" (ص 5)، وبالماضي praised.' },
        { kind: 'mcq', page: 6, mark: 5, exam: { year: 2023 }, q: 'Our teacher …… us for our excellent work.', options: ['punishment', 'praises', 'ignores', 'criticizes'], answer: 1, tr: 'يثني علينا معلمنا على عملنا الممتاز.', why: 'كتاب الطالب ص 6: "The teacher began to praise the students for their excellent work." — praise = "to express approval, love, or admiration for something" (ص 5)؛ Our teacher مفرد ← praises.' },
        { kind: 'mcq', page: 4, mark: 5, exam: { year: 2023 }, q: 'Sami usually …… TV in the evening.', options: ['watches', 'has watched', 'had watched', 'is watching'], answer: 0, tr: 'يشاهد سامي التلفاز عادة في المساء.', why: 'كتاب الأنشطة ص 4: Present simple — Present habits: "Marsha goes to a sports club every Thursday." — usually عادة ← مضارع بسيط، و Sami مفرد ← watches.' },
        { kind: 'mcq', page: 4, mark: 5, exam: { year: 2024 }, q: 'Ahmad usually …… to school by bus.', options: ['goes', 'has gone', 'was going', 'is going'], answer: 0, tr: 'يذهب أحمد عادة إلى المدرسة بالحافلة.', why: 'كتاب الأنشطة ص 4: Present simple — Present habits: "Marsha goes to a sports club every Thursday." — usually عادة ← مضارع بسيط: goes.' },
        { kind: 'mcq', page: 4, mark: 5, exam: { year: 2022 }, q: 'Tom and I …… computer games at the weekends.', options: ['play', 'have played', 'are playing', 'am playing'], answer: 0, tr: 'أنا وتوم نلعب ألعاب الكمبيوتر في عطلات نهاية الأسبوع.', why: 'كتاب الأنشطة ص 4: Present habits: "The birds return to the island every morning." — at the weekends عادة ← مضارع بسيط، والفاعل جمع (Tom and I) ← play بلا s.' },
        { kind: 'mcq', page: 5, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'Omar is fit because he always …… sport.', options: ['is doing', 'had done', 'will do', 'does'], answer: 3, tr: 'عمر لائق بدنيا لأنه يمارس الرياضة دائما.', why: 'كتاب الأنشطة ص 5: "She is fit because she always runs as an exercise." — always ← مضارع بسيط: does.' },
        { kind: 'mcq', page: 4, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'Be quiet! Mary …… at the moment.', options: ['has studied', 'studies', 'is studying', 'had studied'], answer: 2, tr: 'اهدأ! ماري تدرس في هذه اللحظة.', why: `كتاب الأنشطة ص 4: Actions happening now: "I'm busy, I'm doing my homework at the moment." — at the moment ← مضارع مستمر: is studying.` },
        { kind: 'mcq', page: 5, mark: 5, exam: { year: 2023 }, q: `Don't raise your voice! John ……`, options: ['sleeps', 'had slept', 'is sleeping', 'was sleeping'], answer: 2, tr: 'لا ترفع صوتك! جون نائم الآن.', why: 'كتاب الأنشطة ص 5: "Be quiet! John is sleeping." — عم يصير هلق ← مضارع مستمر.' },
        { kind: 'mcq', page: 4, mark: 5, exam: { year: 2024 }, q: 'Look! The cat …… the milk.', options: ['smells', 'is smelling', 'was smelling', 'smelled'], answer: 1, tr: 'انظر! القطة تشم الحليب.', why: 'كتاب الأنشطة ص 4: Actions happening now: "She is reading a newspaper upstairs now." — Look! يعني الحدث جاري هلق ← مضارع مستمر: is smelling.' },
        { kind: 'mcq', page: 6, mark: 5, exam: { year: 2023 }, q: 'The word which has a different vowel sound is ……', options: ['sat', 'car', 'fat', 'hat'], answer: 1, why: 'كتاب الطالب ص 6: car = /a:/ ("jar – father – car – class – arch – part")؛ sat, fat, hat = /æ/ (متل "hat – mat – sad").' },
        // Key words — Student's Book p5
        { kind: 'mcq', page: 6, mark: 5, q: 'The teacher began to …… the students for their excellent work.', options: ['employ', 'praise', 'struggle', 'multiply'], answer: 1, tr: 'بدأ المعلم يثني على الطلاب لعملهم الممتاز.', why: 'كتاب الطالب ص 6 (الكلمات ص 5): praise = "to express approval, love, or admiration for something".' },
        { kind: 'mcq', page: 6, mark: 5, q: 'An act of …… caused the window to be broken.', options: ['violence', 'committee', 'outfit', 'profit'], answer: 0, tr: 'تسبب عمل من أعمال العنف في كسر النافذة.', why: 'كتاب الطالب ص 6 (الكلمات ص 5): violence = "the use of physical force to harm someone".' },
        { kind: 'mcq', page: 6, mark: 5, q: 'The artist had to …… a hammer to open his paint cans.', options: ['praise', 'exist', 'employ', 'multiply'], answer: 2, tr: 'اضطر الفنان إلى استخدام مطرقة لفتح علب الطلاء.', why: 'كتاب الطالب ص 6 (الكلمات ص 5): employ = "to make use of something".' },
        { kind: 'mcq', page: 6, mark: 5, q: 'She was wearing a splendid ……', options: ['fleet', 'struggle', 'cart', 'outfit'], answer: 3, tr: 'كانت ترتدي زيا رائعا.', why: 'كتاب الطالب ص 6 (الكلمات ص 5): outfit = "a set of clothes that you wear together".' },
        { kind: 'mcq', page: 6, mark: 5, q: 'His …… against cancer lasted for two years.', options: ['outfit', 'struggle', 'committee', 'bulk'], answer: 1, tr: 'استمر صراعه مع السرطان مدة سنتين.', why: 'كتاب الطالب ص 6 (الكلمات ص 5): struggle = "something that is difficult for you to do or achieve".' },
        { kind: 'mcq', page: 5, mark: 5, q: 'A group of people chosen to make decisions is a ……', options: ['committee', 'fleet', 'staff', 'cart'], answer: 0, tr: 'معنى الكلمة committee: لجنة، أي مجموعة من الناس يتم اختيارهم لاتخاذ القرارات.', why: 'كتاب الطالب ص 5: committee = "a group of people chosen to make decisions".' },
        // Key words — Workbook p4
        { kind: 'mcq', page: 4, mark: 5, q: 'Goods bought and sold in large quantities are bought in ……', options: ['profit', 'cart', 'bulk', 'fleet'], answer: 2, tr: 'معنى الكلمة bulk: بكميات كبيرة، أي البضائع التي تشترى وتباع بالجملة.', why: 'كتاب الأنشطة ص 4: bulk = "goods bought and sold in large quantities/wholesale".' },
        { kind: 'mcq', page: 4, mark: 5, q: 'The money that you can make in business or by selling things is ……', options: ['bulk', 'profit', 'outfit', 'struggle'], answer: 1, tr: 'معنى الكلمة profit: ربح، أي المال الذي تجنيه من التجارة أو من بيع الأشياء.', why: 'كتاب الأنشطة ص 4: profit = "the money that you can make in business or by selling things".' },
        { kind: 'mcq', page: 4, mark: 5, q: 'A group of ships or trucks is a ……', options: ['committee', 'cart', 'staff', 'fleet'], answer: 3, tr: 'معنى الكلمة fleet: أسطول، أي مجموعة من السفن أو الشاحنات.', why: 'كتاب الأنشطة ص 4: fleet = "a group of ships or trucks".' },
        { kind: 'mcq', page: 4, mark: 5, q: 'A vehicle with two or four wheels that is pulled by a horse is a ……', options: ['cart', 'truck', 'fleet', 'van'], answer: 0, tr: 'معنى الكلمة cart: عربة، أي مركبة بعجلتين أو أربع يجرها حصان.', why: 'كتاب الأنشطة ص 4: cart = "a vehicle with two or four wheels that is pulled by a horse".' },
        { kind: 'mcq', page: 4, mark: 5, q: 'The word "former" means ……', options: ['next', 'future', 'previous', 'new'], answer: 2, tr: 'معنى الكلمة former: سابق.', why: 'كتاب الأنشطة ص 4: former = "previous/past".' },
        // Word forms — Workbook p4
        { kind: 'mcq', page: 4, mark: 5, q: 'She had a problem in the bank, so she asked to meet the ……', options: ['manage', 'manager', 'management', 'managed'], answer: 1, tr: 'كانت لديها مشكلة في البنك، فطلبت مقابلة المدير.', why: 'كتاب الأنشطة ص 4: "She had a problem in the bank, so she asked to meet the manager." — بعد the منحتاج اسم شخص.' },
        { kind: 'mcq', page: 4, mark: 5, q: 'He has no money; he has been …… for months.', options: ['unemployment', 'employ', 'unemployed', 'employer'], answer: 2, tr: 'ليس لديه مال؛ إنه عاطل عن العمل منذ أشهر.', why: 'كتاب الأنشطة ص 4: "he has been unemployed for months." — بعد been منحتاج صفة.' },
        { kind: 'mcq', page: 4, mark: 5, q: `Life doesn't …… on Mars.`, options: ['exist', 'existence', 'existing', 'exists'], answer: 0, tr: 'لا توجد حياة على المريخ.', why: `كتاب الأنشطة ص 4: "Life doesn't exist on Mars." — بعد doesn't الفعل بالمصدر.` },
        // Grammar — present simple / present progressive (Workbook p4–5, Student's Book p6)
        { kind: 'mcq', page: 5, mark: 5, q: 'Every Monday, Sally …… her kids to football practice.', options: ['is driving', 'drive', 'drives', 'has driven'], answer: 2, tr: 'كل يوم اثنين، توصل سالي أطفالها إلى تدريب كرة القدم.', why: 'كتاب الأنشطة ص 5: "Every Monday, Sally drives her kids to football practice." — عادة متكررة (every Monday) ← مضارع بسيط.' },
        { kind: 'mcq', page: 5, mark: 5, q: 'Be quiet! John ……', options: ['sleeps', 'is sleeping', 'sleep', 'slept'], answer: 1, tr: 'اهدأ! جون نائم الآن.', why: 'كتاب الأنشطة ص 5: "Be quiet! John is sleeping." — عم يصير هلق ← مضارع مستمر.' },
        { kind: 'mcq', page: 5, mark: 5, q: `Don't forget to take your umbrella. It ……`, options: ['rains', 'rain', 'rained', 'is raining'], answer: 3, tr: 'لا تنس أن تأخذ مظلتك. إنها تمطر.', why: 'كتاب الأنشطة ص 5: "It is raining." — حدث جاري هلق ← مضارع مستمر.' },
        { kind: 'mcq', page: 5, mark: 5, q: 'She is fit because she always …… as an exercise.', options: ['runs', 'is running', 'run', 'are running'], answer: 0, tr: 'هي لائقة بدنيا لأنها تركض دائما كتمرين.', why: 'كتاب الأنشطة ص 5: "she always runs as an exercise." — always ← مضارع بسيط.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'She …… on the phone right now.', options: ['talks', 'is talking', 'talk', 'are talking'], answer: 1, tr: 'هي تتحدث على الهاتف الآن.', why: 'كتاب الطالب ص 6: "She is talking on the phone right now." — right now ← مضارع مستمر.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'I …… in the library at the moment.', options: ['study', 'studies', 'am studying', 'is studying'], answer: 2, tr: 'أنا أدرس في المكتبة في هذه اللحظة.', why: 'كتاب الطالب ص 6: "I am studying in the library at the moment." — at the moment ← مضارع مستمر.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'Where are the children? There they are. They …… tennis.', options: ['play', 'plays', 'is playing', 'are playing'], answer: 3, tr: 'أين الأطفال؟ ها هم. إنهم يلعبون التنس.', why: 'كتاب الطالب ص 6: "They are playing tennis."' },
        { kind: 'mcq', page: 4, mark: 5, q: 'It rarely …… in the desert.', options: ['rains', 'is raining', 'rain', 'are raining'], answer: 0, tr: 'نادرا ما تمطر في الصحراء.', why: 'كتاب الأنشطة ص 4: "It rarely rains in the desert." — حقيقة عامة ← مضارع بسيط.' },
        { kind: 'mcq', page: 4, mark: 5, q: 'We …… our cousins next week.', options: ['visits', 'are visiting', 'visiting', 'is visiting'], answer: 1, tr: 'سنزور أبناء عمنا الأسبوع القادم.', why: 'كتاب الأنشطة ص 4: "We are visiting our cousins next week." — خطط مستقبلية مرتّبة ← مضارع مستمر.' },
        { kind: 'mcq', page: 5, mark: 5, q: 'What time …… on weekdays?', options: ['is he waking up', 'he wakes up', 'does he wake up', 'do he wake up'], answer: 2, tr: 'في أي ساعة يستيقظ في أيام الأسبوع؟', why: 'كتاب الأنشطة ص 5: "What time does he wake up on weekdays?" — عادة ← does + المصدر.' },
        { kind: 'mcq', page: 5, mark: 5, q: 'What a delicious smell! What …… for dinner?', options: ['is your mother preparing', 'does your mother prepare', 'your mother prepares', 'do your mother prepare'], answer: 0, tr: 'يا لها من رائحة لذيذة! ماذا تحضر أمك للعشاء؟', why: 'كتاب الأنشطة ص 5: "What is your mother preparing for dinner?" — عم يصير هلق ← مضارع مستمر.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'Parents often …… the focus on play.', options: ['refuses', 'is refusing', 'refusing', 'refuse'], answer: 3, tr: 'غالبا ما يرفض الآباء التركيز على اللعب.', why: 'كتاب الطالب ص 5 – 6: "Parents often refuse the focus on play." — often ← مضارع بسيط، والفاعل جمع.' },
        // Sounds — Student's Book p6–7
        { kind: 'mcq', page: 6, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['cab', 'dad', 'car', 'bag'], answer: 2, why: 'كتاب الطالب ص 6: cab, dad, bag = /æ/ ؛ car = /a:/.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['map', 'jar', 'hat', 'van'], answer: 1, why: 'كتاب الطالب ص 6: jar = /a:/ (طويل)؛ map, hat, van = /æ/.' },
        { kind: 'mcq', page: 7, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['art', 'palm', 'calm', 'flag'], answer: 3, why: 'كتاب الطالب ص 7: art, palm, calm = /a:/ ؛ flag = /æ/.' },
        { kind: 'mcq', page: 6, mark: 5, q: 'The word which has a long vowel sound is ……', options: ['father', 'glad', 'sad', 'mat'], answer: 0, why: 'كتاب الطالب ص 6: father = /a:/ ؛ glad, sad, mat = /æ/.' },
        // Prepositions and irregular verbs from the texts
        { kind: 'mcq', page: 5, mark: 5, q: 'Hanan Al-Hroub was a poorly paid teacher …… the West Bank.', options: ['on', 'at', 'in', 'of'], answer: 2, tr: 'كانت حنان الحروب معلمة ذات أجر قليل في الضفة الغربية.', why: 'كتاب الطالب ص 5: "a poorly paid teacher in the West Bank."' },
        { kind: 'mcq', page: 5, mark: 5, q: 'She pays for the toys and balloons …… her own money.', options: ['with', 'by', 'from', 'of'], answer: 0, tr: 'تدفع ثمن الألعاب والبالونات بمالها الخاص.', why: 'كتاب الطالب ص 5: "which she pays for with her own money".' },
        { kind: 'mcq', page: 3, mark: 5, q: 'Within less than 2 hours, he …… all the tomatoes at 100% profit.', options: ['selled', 'sold', 'sells', 'has sell'], answer: 1, tr: 'في أقل من ساعتين، باع كل الطماطم بربح 100%.', why: 'كتاب الأنشطة ص 3: "he sold all the tomatoes" — sell / sold / sold فعل شاذ.' },
        { kind: 'mcq', page: 3, mark: 5, q: 'After a short time he …… a cart to transport several dozen boxes of tomatoes.', options: ['buyed', 'buys', 'brought', 'bought'], answer: 3, tr: 'بعد فترة قصيرة اشترى عربة لنقل عشرات الصناديق من الطماطم.', why: 'كتاب الأنشطة ص 3: "he bought a cart" — buy / bought / bought فعل شاذ.' },
      ],
    },

    // ───────────── D: ask about the underlined words ─────────────
    {
      q: 4,
      title: 'Ask about the underlined word(s) in each sentence',
      page: '3 – 8',
      hint: '',
      items: [
        // Official past papers (2022 – 2024)
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, exam: { year: 2022 }, q: 'Salma: ……………\nJohn: He works [in a factory in the city centre].', points: [P('Where does he work?', 'where does he work')], tr: 'يعمل في مصنع في وسط المدينة. ← أين يعمل؟', why: 'كتاب الأنشطة ص 5: Questions — "Does he travel every year?" / "Where do you live?" — مكان ← Where + does + he + work (works ← does + المصدر).' },
        { kind: 'recall', ask: 'answer', page: 7, mark: 10, exam: { year: 2022 }, q: `Salma: ……………\nJohn: I'm [sixteen years old].`, points: [P('How old are you?', 'how old are you')], tr: 'عمري ستة عشر عاما. ← كم عمرك؟', why: 'كتاب الطالب ص 7 (الدليل ص 64): "Now I am 14." — العمر ← How old + are + you.' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, exam: { year: 2022, q: 'استثنائية' }, q: 'Salma: ……………\nJohn: They go to work [by bus].', points: [P('How do they go to work?', 'how do they go to work', 'how do they get to work')], tr: 'يذهبون إلى العمل بالحافلة. ← كيف يذهبون إلى العمل؟', why: 'كتاب الأنشطة ص 5: Questions — "Do you often visit your relatives?" — وسيلة النقل ← How + do + they + go.' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, exam: { year: 2022, q: 'استثنائية' }, q: 'Salma: ……………\nJohn: They are playing with [their friends].', points: [P('Who are they playing with?', 'who are they playing with', 'whom are they playing with', 'with whom are they playing')], tr: 'إنهم يلعبون مع أصدقائهم. ← مع من يلعبون؟', why: 'كتاب الأنشطة ص 5: Questions (Present Progressive) — "Are they having a good time?" — شخص ← Who + are + they + playing with.' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, exam: { year: 2023 }, q: 'My father goes to work [by car].', points: [P('How does your father go to work?', 'how does your father go to work', 'how does he go to work', 'how does your father get to work')], tr: 'يذهب أبي إلى العمل بالسيارة. ← كيف يذهب أبوك إلى العمل؟', why: 'كتاب الأنشطة ص 5: Questions — "Does he travel every year?" — وسيلة النقل ← How + does + your father + go (goes ← does + المصدر، و my ← your).' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, exam: { year: 2023 }, q: 'Lara goes to the sea [because she likes swimming].', points: [P('Why does Lara go to the sea?', 'why does lara go to the sea', 'why does she go to the sea')], tr: 'تذهب لارا إلى البحر لأنها تحب السباحة. ← لماذا تذهب لارا إلى البحر؟', why: 'كتاب الأنشطة ص 5: Questions — "Does he travel every year?" — السبب (because …) ← Why + does + Lara + go.' },
        { kind: 'recall', ask: 'answer', page: 4, mark: 10, exam: { year: 2024 }, q: '[Salma] lives in a small village.', points: [P('Who lives in a small village?', 'who lives in a small village')], tr: 'تعيش سلمى في قرية صغيرة. ← من يعيش في قرية صغيرة؟', why: 'كتاب الأنشطة ص 4: Present simple — "Marsha goes to a sports club every Thursday." — السؤال عن الفاعل (Salma) ← Who + lives، بلا does والفعل بيضل مع s.' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, q: 'Ali:……………\nMrs. Al-Hroub: I use [balloons, hula-hoops, toy cars and puppets] to explain my lessons.', points: [P('What do you use to explain your lessons?', 'what do you use to explain your lessons', 'what do you use')], tr: 'أستخدم البالونات والأطواق وسيارات اللعب والدمى لشرح دروسي. ← ماذا تستخدمين لشرح دروسك؟', why: 'كتاب الطالب ص 5: "Mrs. Al-Hroub uses balloons, hula-hoops, toy cars and puppets to explain her lessons." — شي ← What + do + الفاعل + المصدر.' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, q: 'Salma: ……………\nJohn: Sally drives her kids to football practice [every Monday].', points: [P('When does Sally drive her kids to football practice?', 'when does sally drive her kids to football practice', 'when does she drive her kids to football practice', 'how often does sally drive her kids to football practice', 'how often does she drive her kids to football practice')], tr: 'توصل سالي أطفالها إلى تدريب كرة القدم كل يوم اثنين. ← متى توصل سالي أطفالها إلى تدريب كرة القدم؟', why: 'كتاب الأنشطة ص 5: "Every Monday, Sally drives her kids to football practice." — drives ← does + drive.' },
        { kind: 'recall', ask: 'answer', page: 7, mark: 10, q: 'Salma: ……………\nAdam: We usually meet [once a week].', points: [P('How often do you usually meet?', 'how often do you usually meet', 'how often do you meet')], tr: 'نجتمع عادة مرة في الأسبوع. ← كم مرة تجتمعون عادة؟', why: 'كتاب الطالب ص 7 (الدليل ص 64): "Our group usually meet once a week, on Friday from 2 to 4." — once a week ← How often.' },
        { kind: 'recall', ask: 'answer', page: 7, mark: 10, q: 'Rami: ……………\nAdam: Nowadays we are learning [sign language].', points: [P('What are you learning nowadays?', 'what are you learning nowadays', 'what are you learning')], tr: 'نتعلم هذه الأيام لغة الإشارة. ← ماذا تتعلمون هذه الأيام؟', why: 'كتاب الطالب ص 7 (الدليل ص 64): "Nowadays we are learning sign language." — مضارع مستمر ← What + are + you + learning.' },
        { kind: 'recall', ask: 'answer', page: 7, mark: 10, q: 'Rami: ……………\nAdam: I am [14].', points: [P('How old are you?', 'how old are you')], tr: 'عمري 14 سنة. ← كم عمرك؟', why: 'كتاب الطالب ص 7 (الدليل ص 64): "Now I am 14." — العمر ← How old.' },
        { kind: 'recall', ask: 'answer', page: 6, mark: 10, q: 'Salma: ……………\nJohn: I am studying [in the library] at the moment.', points: [P('Where are you studying at the moment?', 'where are you studying at the moment', 'where are you studying')], tr: 'أدرس في المكتبة في هذه اللحظة. ← أين تدرس في هذه اللحظة؟', why: 'كتاب الطالب ص 6: "I am studying in the library at the moment." — مكان ← Where + are + you + studying.' },
        { kind: 'recall', ask: 'answer', page: 6, mark: 10, q: 'Salma: ……………\nJohn: They are building [a new bridge] nowadays.', points: [P('What are they building nowadays?', 'what are they building nowadays', 'what are they building')], tr: 'إنهم يبنون جسرا جديدا هذه الأيام. ← ماذا يبنون هذه الأيام؟', why: 'كتاب الطالب ص 6: "They are building a new bridge nowadays."' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, q: 'Salma: ……………\nJohn: [Yes], parents often refuse the focus on play.', points: [P('Do parents often refuse the focus on play?', 'do parents often refuse the focus on play', 'do parents refuse the focus on play')], tr: 'نعم، غالبا ما يرفض الآباء التركيز على اللعب. ← هل يرفض الآباء غالبا التركيز على اللعب؟', why: 'كتاب الطالب ص 5: "Parents often refuse the focus on play." — Yes ← سؤال Do + الفاعل + المصدر.' },
        { kind: 'recall', ask: 'answer', page: 5, mark: 10, q: 'Employer: ……………\nThomas: [My father] always tells me to turn the TV off.', points: [P('Who always tells you to turn the TV off?', 'who always tells you to turn the tv off', 'who tells you to turn the tv off')], tr: 'أبي يقول لي دائما أن أطفئ التلفاز. ← من يقول لك دائما أن تطفئ التلفاز؟', why: 'كتاب الأنشطة ص 5 (الدليل ص 72): "He always tells me to turn the TV or the fan off" — السؤال عن الفاعل ← Who + tells (بلا does).' },
      ],
    },

    // ───────────── E: choose the wrong part ─────────────
    {
      q: 5,
      title: 'Choose the wrong part in each sentence',
      page: '3 – 6',
      hint: '',
      items: [
        // Official past paper
        { kind: 'mcq', page: 5, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: '(a) What are (b) the (c) child doing (d) in the garden?', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'ماذا يفعل الأطفال في الحديقة؟', why: 'كتاب الأنشطة ص 5: Questions (Present Progressive) — "Are they having a good time?" — مع are الفاعل جمع: الغلط child، والصح children: "What are the children doing in the garden?"' },
        { kind: 'mcq', page: 5, mark: 5, q: 'Besides her clown outfit, Mrs. Al-Hroub (a) use (b) balloons and (c) puppets to (d) explain her lessons.', options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'إلى جانب ملابس المهرج، تستخدم السيدة الحروب البالونات والدمى لشرح دروسها.', why: 'كتاب الطالب ص 5: "Mrs. Al-Hroub uses balloons…" — الغلط use، والصح uses (فاعل مفرد غائب بالمضارع البسيط).' },
        { kind: 'mcq', page: 4, mark: 5, q: `(a) I'm busy, I'm (b) doing my homework (c) on (d) the moment.`, options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'أنا مشغول، أنا أكتب وظيفتي في هذه اللحظة.', why: `كتاب الأنشطة ص 4: "I'm busy, I'm doing my homework at the moment." — الغلط on، والصح at.` },
        { kind: 'mcq', page: 4, mark: 5, q: 'The birds (a) return (b) to the island (c) every (d) mornings.', options: ['a', 'b', 'c', 'd'], answer: 3, tr: 'تعود الطيور إلى الجزيرة كل صباح.', why: 'كتاب الأنشطة ص 4: "The birds return to the island every morning." — الغلط mornings، والصح morning (بعد every مفرد).' },
        { kind: 'mcq', page: 5, mark: 5, q: `She (a) doesn't (b) always (c) drinks (d) tea.`, options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'هي لا تشرب الشاي دائما.', why: `كتاب الأنشطة ص 5: "She doesn't always drink tea." — الغلط drinks، والصح drink (بعد doesn't المصدر).` },
        { kind: 'mcq', page: 5, mark: 5, q: '(a) Is (b) they having (c) a good (d) time?', options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'هل يقضون وقتا ممتعا؟', why: 'كتاب الأنشطة ص 5: "Are they having a good time?" — الغلط Is، والصح Are (الفاعل they).' },
        { kind: 'mcq', page: 4, mark: 5, q: 'We (a) are (b) visit (c) our cousins (d) next week.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'سنزور أبناء عمنا الأسبوع القادم.', why: 'كتاب الأنشطة ص 4: "We are visiting our cousins next week." — الغلط visit، والصح visiting (مضارع مستمر للخطط).' },
        { kind: 'mcq', page: 5, mark: 5, q: 'Hanan Al-Hroub (a) was (b) a poorly paid teacher (c) on (d) the West Bank.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'كانت حنان الحروب معلمة ذات أجر قليل في الضفة الغربية.', why: 'كتاب الطالب ص 5: "a poorly paid teacher in the West Bank." — الغلط on، والصح in.' },
        { kind: 'mcq', page: 3, mark: 5, q: 'Within less (a) then 2 hours, he (b) sold all (c) the tomatoes (d) at 100% profit.', options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'في أقل من ساعتين، باع كل الطماطم بربح 100%.', why: 'كتاب الأنشطة ص 3: "Within less than 2 hours, he sold all the tomatoes at 100% profit." — الغلط then، والصح than.' },
      ],
    },

    // ───────────── F: write a paragraph ─────────────
    {
      q: 6,
      title: 'Write a 50-word paragraph about the following topic',
      page: '6 – 8',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 8,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "the importance of volunteering":\n- What are the benefits of volunteering?\n- How does it help you?\n- How does it help your community?',
          tr: 'اكتب فقرة من 50 كلمة عن «أهمية التطوع»: ما فوائد التطوع؟ كيف يساعدك؟ كيف يساعد مجتمعك؟',
          points: [
            P('The benefits of volunteering can be enormous.', 'benefits of volunteering', 'volunteering important', 'importance of volunteering'),
            P('Volunteering can help you make friends, learn new skills, advance your career, and even feel happier and healthier.', 'make friends', 'new skills', 'happier'),
            P('Nearly half of volunteers enjoy improved health and fitness, and two-thirds feel less stressed.', 'health', 'fitness', 'less stressed'),
            P('It helps people support their community and brings people together.', 'support community', 'help community', 'brings people together'),
            P('To sum up, by volunteering you can make a huge difference.', 'make a difference', 'huge difference', 'to sum up'),
          ],
          why: 'كتاب الطالب ص 8: الفقرة المرتّبة (2 – 1 – 3): "The benefits of volunteering can be enormous. Volunteering can help you make friends, learn new skills, advance your career, and even feel happier and healthier. … To sum up, by volunteering you can make a huge difference." — جملة رئيسية ← أفكار داعمة ← جملة ختامية.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 6,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "a job you would like to have in the future":\n- What is the job?\n- How will it make a difference to your life?\n- How will it make a difference to others\' lives?',
          tr: 'اكتب فقرة من 50 كلمة عن «وظيفة تحب أن تعمل بها في المستقبل»: ما هي الوظيفة؟ كيف ستحدث فرقا في حياتك؟ كيف ستحدث فرقا في حياة الآخرين؟',
          points: [
            P('I would like to be a teacher in the future.', 'would like to be', 'teacher', 'in the future'),
            P('I will make the classroom a calm and fun place for children.', 'calm and fun', 'classroom', 'children'),
            P('I will use games, videos and toys to explain my lessons.', 'explain lessons', 'games', 'videos'),
            P('This job will make my life better because I will learn new skills every day.', 'my life', 'new skills', 'better'),
            P('It will make a difference to others because I will help children learn and build their characters.', 'make a difference', 'help children', 'build their characters'),
          ],
          why: 'كتاب الأنشطة ص 6: "Think of a job you would like to have in the future and how it will make a difference to your life and to others\' lives." الدليل ص 27: Answers vary — الفقرة نموذج، وتذكّر: Topic sentence ← Supporting ideas ← Additional details ← Concluding sentence.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 5,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "a teacher who made a difference":\n- Who is she?\n- What is her teaching method?\n- What are her future plans?',
          tr: 'اكتب فقرة من 50 كلمة عن «معلمة أحدثت فرقا»: من هي؟ ما طريقتها في التدريس؟ ما خططها المستقبلية؟',
          points: [
            P('Hanan Al-Hroub was a poorly paid teacher in the West Bank who won the ＄1 million Global Teacher Prize.', 'hanan al-hroub', 'global teacher prize', 'west bank'),
            P('She uses a "play and learn" method.', 'play and learn', 'play'),
            P('She uses balloons, hula-hoops, toy cars and puppets to explain her lessons.', 'balloons', 'puppets', 'toy cars'),
            P('Her methods improve behaviour and academic results.', 'improve behaviour', 'academic results'),
            P('She plans to establish her own foundation and train other teachers.', 'foundation', 'train other teachers'),
          ],
          why: 'كتاب الطالب ص 5: «A Different Class» — "The committee praised Mrs. Al-Hroub\'s "play and learn" method … Mrs. Al-Hroub plans to establish her own foundation and use some of her winnings to train other teachers to follow her approach."',
        },
      ],
    },
  ],
}
