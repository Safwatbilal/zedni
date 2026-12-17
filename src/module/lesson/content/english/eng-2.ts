import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي تاسع، الوحدة 2 «Creativity & Initiatives» من الموديول 1 «Make a difference».
// كتاب الطالب ص 9 – 14 (ص 13 – 14 = Focus on + Project آخر الموديول)، كتاب الأنشطة ص 7 – 10. المرجع: research/english-grade9/notes/u-2.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر (Light Initiative، Pay It Forward)، 2 B نص + صح/غلط (Light Initiative وتسجيلات الاستماع)،
// 3 C اختر (مفردات، المضارع التام مع since/for/yet/already/just، حروف جر، تصريف شاذ)، 4 D اسأل عن المسطّر، 5 E اختر الجزء الغلط، 6 F فقرة 50 كلمة.
// ما في أصوات بهالوحدة بالكتاب، فما حطينا أسئلة أصوات. وما بنينا شي على أغلاط الكتاب (She misses the bus، arrived to our city، Sima/Janie عم تسقي).
export const eng_2: LessonContent = {
  id: 'eng-2',
  title: 'Creativity & Initiatives',
  pages: '9 – 14',
  unitKey: 'eng-1',
  rules: { page: '11', lines: [] },
  sections: [
    // ───────────── A: نص + اختر ─────────────
    {
      q: 1,
      title: '',
      page: '10',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 10,
          why: 'كتاب الطالب ص 10: نص «Light Initiative».',
          q: "Light Initiative started with two people and now it includes more than 350 volunteers. They voluntarily record school and college books for the benefit of the visually impaired people. They started recording the books of the 9th and the 12th grades; they also record university books and references. Their aim is to meet the visually impaired people's actual needs whatever they are.\nUsually, the visually impaired person who has the desire to study a curriculum or a reference, contacts the initiative administration and provides them with the books needed. Then, the book is divided into tasks for a number of volunteers to record them.\nThey use a Facebook page and a YouTube channel. On the Facebook page they announce that they finished this book or this curriculum, and they use the YouTube channel to publish the recordings. These records are saved in mp3 format.",
          tr: 'بدأت مبادرة الضوء بشخصين وهي الآن تضم أكثر من 350 متطوعا. يقومون طواعية بتسجيل الكتب المدرسية والجامعية لصالح الأشخاص ضعاف البصر. بدؤوا بتسجيل كتب الصفين التاسع والثاني عشر، كما يقومون بتسجيل الكتب والمراجع الجامعية. هدفهم هو تلبية الاحتياجات الفعلية للأشخاص ضعاف البصر مهما كانت.\nعادة، الشخص ضعيف البصر الذي لديه الرغبة في دراسة منهاج أو مرجع، يتصل بإدارة المبادرة ويزودهم بالكتب اللازمة. ثم يتم تقسيم الكتاب إلى مهام يقوم بتسجيلها عدد من المتطوعين.\nيستخدمون صفحة فيسبوك وقناة يوتيوب. على صفحة الفيسبوك يعلنون أنهم انتهوا من هذا الكتاب أو هذا المنهاج، ويستخدمون قناة اليوتيوب لنشر التسجيلات. يتم حفظ هذه التسجيلات بتنسيق إم بي ثري.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Light Initiative started with …… .', choices: ['two people', '350 volunteers', 'twelve people', 'nine volunteers'], answer: 0, mark: 10, tr: 'بدأت مبادرة الضوء بـ ……', why: 'كتاب الطالب ص 10: «Light Initiative started with two people and now it includes more than 350 volunteers.»' },
                { q: 'The volunteers record books for the benefit of …… .', choices: ['old people', 'the visually impaired people', 'university teachers', 'the poor'], answer: 1, mark: 10, tr: 'يسجل المتطوعون الكتب لصالح ……', why: 'كتاب الطالب ص 10: «They voluntarily record school and college books for the benefit of the visually impaired people.»' },
                { q: 'They started recording the books of …… .', choices: ['the 7th and the 8th grades', 'the 10th and the 11th grades', 'the 9th and the 12th grades', 'university only'], answer: 2, mark: 10, tr: 'بدؤوا بتسجيل كتب ……', why: 'كتاب الطالب ص 10: «They started recording the books of the 9th and the 12th grades; they also record university books and references.»' },
                { q: 'The books needed are provided by …… .', choices: ['the volunteers', 'the school', 'the university', 'the visually impaired person'], answer: 3, mark: 10, tr: 'الكتب اللازمة يقدمها ……', why: 'كتاب الطالب ص 10: «the visually impaired person … contacts the initiative administration and provides them with the books needed.»' },
                { q: 'The volunteers publish the recordings on …… .', choices: ['a YouTube channel', 'a Facebook page', 'a website', 'CDs'], answer: 0, mark: 10, tr: 'ينشر المتطوعون التسجيلات على ……', why: 'كتاب الطالب ص 10: «they use the YouTube channel to publish the recordings» — أما صفحة الفيسبوك فللإعلان فقط.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 7,
          why: 'كتاب الأنشطة ص 7: نص «Pay It Forward».',
          q: 'On March 27, 2013, John Sweeney, a plumber from Ireland, started a Facebook page called Suspended Coffees. His message was simple: Buy a cup of coffee for a stranger, because an act of kindness can change a life and make a difference. Eight hours later, the page had attracted more than 20,000 likes.\nSuspended coffee is a tradition that comes from Naples, Italy, and dates back to the 20th century. When customers buy coffee, they also pay in advance for a cup to be given to somebody else; usually someone who otherwise couldn\'t afford it. This initiative was forgotten, but then it revived again in 2011. That\'s when "Suspended Coffee Day" started to be celebrated each December.\nYou can buy it for anyone in need.',
          tr: 'في 27 آذار 2013، بدأ جون سويني، وهو سباك من أيرلندا، صفحة على الفيسبوك تسمى القهوة المعلقة. كانت رسالته بسيطة: اشتر فنجانا من القهوة لشخص غريب، لأن العمل اللطيف يمكن أن يغير حياة ويحدث فرقا. بعد ثماني ساعات، جذبت الصفحة أكثر من 20000 إعجاب.\nالقهوة المعلقة هي تقليد ينحدر من نابولي بإيطاليا ويعود تاريخه إلى القرن العشرين. عندما يشتري الزبائن القهوة، فإنهم يدفعون أيضا مقدما مقابل فنجان يعطى لشخص آخر؛ عادة شخص لا يستطيع بغير ذلك تحمل كلفته. تم نسيان هذه المبادرة، ولكن تم إحياؤها مرة أخرى في عام 2011. وذلك عندما بدأ الاحتفال بـ «يوم القهوة المعلقة» في كانون الأول من كل عام.\nيمكنك شراؤها لأي شخص محتاج.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'John Sweeney was …… .', choices: ['a coffee seller from Italy', 'a plumber from Ireland', 'a student from Naples', 'a teacher from Ireland'], answer: 1, mark: 10, tr: 'كان جون سويني ……', why: 'كتاب الأنشطة ص 7: «John Sweeney, a plumber from Ireland, started a Facebook page called Suspended Coffees.»' },
                { q: 'Eight hours later, the page had attracted more than …… likes.', choices: ['2,000', '2013', '20,000', '200,000'], answer: 2, mark: 10, tr: 'بعد ثماني ساعات، جذبت الصفحة أكثر من …… إعجاب.', why: 'كتاب الأنشطة ص 7: «Eight hours later, the page had attracted more than 20,000 likes.»' },
                { q: 'Suspended coffee is a tradition that comes from …… .', choices: ['Naples, Italy', 'Dublin, Ireland', 'Rome, Italy', 'Paris, France'], answer: 0, mark: 10, tr: 'القهوة المعلقة تقليد ينحدر من ……', why: 'كتاب الأنشطة ص 7: «Suspended coffee is a tradition that comes from Naples, Italy, and dates back to the 20th century.»' },
                { q: 'The suspended coffee initiative revived again in …… .', choices: ['2013', 'the 20th century', 'December', '2011'], answer: 3, mark: 10, tr: 'أعيد إحياء مبادرة القهوة المعلقة مرة أخرى في ……', why: 'كتاب الأنشطة ص 7: «This initiative was forgotten, but then it revived again in 2011.»' },
                { q: '"Suspended Coffee Day" is celebrated each …… .', choices: ['March', 'January', 'December', 'May'], answer: 2, mark: 10, tr: 'يحتفل بـ «يوم القهوة المعلقة» في كل ……', why: 'كتاب الأنشطة ص 7: «That\'s when "Suspended Coffee Day" started to be celebrated each December.»' },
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
      page: '10 – 12',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 10,
          why: 'كتاب الطالب ص 10: نص «Light Initiative» (Service Cost، Tools، What\'s New، Target).',
          q: "Light Initiative started with two people and now it includes more than 350 volunteers.\nTheir services are absolutely free; i.e. the volunteer is not paid, and it doesn't cost the visually impaired person anything. Anyone with a network can have access to their records.\nVolunteers need very simple things. They use mobiles for recording and laptops to do the montage. No professional tools are needed.\nLight Initiative's new project is turning the Syrian curriculum into Braille. This will help Syrian students who suffer from sight problems.\nLight Initiative is trying to bring some light into the visually impaired people's lives.",
          tr: 'بدأت مبادرة الضوء بشخصين وهي الآن تضم أكثر من 350 متطوعا.\nخدماتهم مجانية تماما؛ أي أن المتطوع لا يتقاضى أجرا، ولا يكلف الشخص ضعيف البصر شيئا. يمكن لأي شخص لديه شبكة الوصول إلى تسجيلاتهم.\nيحتاج المتطوعون إلى أشياء بسيطة جدا. يستخدمون الهواتف المحمولة للتسجيل وأجهزة الكمبيوتر المحمولة للقيام بالمونتاج. ولا حاجة إلى أدوات احترافية.\nإن مشروع مبادرة الضوء الجديد هو تحويل المناهج السورية إلى لغة برايل. سيساعد هذا الطلاب السوريين الذين يعانون من مشاكل في البصر.\nتحاول مبادرة الضوء إدخال بعض النور إلى حياة الأشخاص ضعاف البصر.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The volunteers are paid for their work.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'يتقاضى المتطوعون أجرا على عملهم.', why: 'كتاب الطالب ص 10: «Their services are absolutely free; i.e. the volunteer is not paid».' },
                { q: 'Anyone with a network can have access to the records.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'يمكن لأي شخص لديه شبكة الوصول إلى التسجيلات.', why: 'كتاب الطالب ص 10: «Anyone with a network can have access to their records.»' },
                { q: 'Volunteers need professional tools to record the books.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'يحتاج المتطوعون إلى أدوات احترافية لتسجيل الكتب.', why: 'كتاب الطالب ص 10: «Volunteers need very simple things. … No professional tools are needed.»' },
                { q: 'Volunteers use laptops to do the montage.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'يستخدم المتطوعون أجهزة الكمبيوتر المحمولة للقيام بالمونتاج.', why: 'كتاب الطالب ص 10: «They use mobiles for recording and laptops to do the montage.»' },
                { q: "Light Initiative's new project is turning the Syrian curriculum into Braille.", choices: ['True', 'False'], answer: 0, mark: 10, tr: 'مشروع مبادرة الضوء الجديد هو تحويل المنهاج السوري إلى لغة برايل.', why: "كتاب الطالب ص 10: «Light Initiative's new project is turning the Syrian curriculum into Braille.»" },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 12,
          why: 'كتاب الطالب ص 12 (الاستماع): Shaza و Daniel و Ahmad يتحدثون عن مبادراتهم.',
          q: "Shaza: I once visited my daughters' school and was surprised to see some girls who don't wear suitable clothes or shoes for winter. So, I contacted everyone I know that can help by either buying new clothes for them or sharing some clothes with them.\nDaniel: On my way to work, I used to come across a house with no windows and a tin ceiling. I felt responsible for repairing this house because it is in my street. And so, I did. I asked my friends to offer the family who live in this house some help, and all were cooperative.\nAhmad: I am 15 years old. I noticed that many old people in my street face difficulties in carrying their groceries. So, I thought of offering them some help. Every day, after I come back from school, I visit them and ask them about what they need, then I do the shopping for them.",
          tr: 'شذا: زرت مرة مدرسة بناتي وتفاجأت برؤية بعض الفتيات اللواتي لا يرتدين ملابس أو أحذية مناسبة للشتاء. لذلك تواصلت مع كل من أعرفه ممن يستطيع المساعدة، إما بشراء ملابس جديدة لهن أو بمشاركتهن بعض الملابس.\nدانيال: في طريقي إلى العمل، كنت أمر بمنزل بلا نوافذ وسقفه من التنك. شعرت بأنني مسؤول عن إصلاح هذا المنزل لأنه في شارعي، وهكذا فعلت. طلبت من أصدقائي أن يقدموا بعض المساعدة للعائلة التي تعيش في هذا المنزل، وكان الجميع متعاونين.\nأحمد: عمري 15 سنة. لاحظت أن كثيرا من كبار السن في شارعي يواجهون صعوبة في حمل مشترياتهم. لذلك فكرت في تقديم بعض المساعدة لهم. كل يوم، بعد أن أعود من المدرسة، أزورهم وأسألهم عما يحتاجون، ثم أتسوق لهم.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Shaza tried to provide the girls with money.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'حاولت شذا أن تزود الفتيات بالمال.', why: 'كتاب الطالب ص 12: Shaza helped «by either buying new clothes for them or sharing some clothes with them» — clothes, not money.' },
                { q: 'Daniel wanted to repair the house.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'أراد دانيال إصلاح المنزل.', why: 'كتاب الطالب ص 12: «I felt responsible for repairing this house because it is in my street. And so, I did.»' },
                { q: "Daniel's friends refused to help the family.", choices: ['True', 'False'], answer: 1, mark: 10, tr: 'رفض أصدقاء دانيال مساعدة العائلة.', why: 'كتاب الطالب ص 12: «I asked my friends to offer the family who live in this house some help, and all were cooperative.»' },
                { q: 'Ahmad is 15 years old.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'عمر أحمد 15 سنة.', why: 'كتاب الطالب ص 12: «I am 15 years old.»' },
                { q: "Ahmad's project was to help the old people in crossing the street.", choices: ['True', 'False'], answer: 1, mark: 10, tr: 'كان مشروع أحمد مساعدة كبار السن على عبور الشارع.', why: 'كتاب الطالب ص 12: «many old people in my street face difficulties in carrying their groceries … then I do the shopping for them.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 9,
          why: 'كتاب الأنشطة ص 9 (الاستماع): Sima و Janie يتحدثون عن أهمية الشجر.',
          q: "Sima: you know trees are very important for us. they give us oxygen and take carbon dioxide in. Trees are very helpful to us\nJanie: that's why we must save nature\nSima: yeah and we must stop wasting paper. 17 trees are cut down to make a ton of paper.\nJanie: People are so selfish they cut down trees for their home needs\nSima: we must save trees.\nJanie: I have decided that on my birthday every year I am going to plant a small tree.\nSima: yes. Yes, why not for sure we will ask our class mates also to do so\nJanie: that's a great idea. let's go.",
          tr: 'سيما: تعرفين أن الأشجار مهمة جدا لنا. إنها تعطينا الأكسجين وتأخذ ثاني أكسيد الكربون. الأشجار مفيدة جدا لنا.\nجيني: لهذا يجب أن نحافظ على الطبيعة.\nسيما: نعم، ويجب أن نتوقف عن هدر الورق. تقطع 17 شجرة لصنع طن واحد من الورق.\nجيني: الناس أنانيون جدا، يقطعون الأشجار من أجل حاجات منازلهم.\nسيما: يجب أن نحافظ على الأشجار.\nجيني: لقد قررت أن أزرع شجرة صغيرة في عيد ميلادي كل عام.\nسيما: نعم، نعم، ولم لا؟ بالتأكيد سنطلب من زملائنا في الصف أن يفعلوا ذلك أيضا.\nجيني: هذه فكرة رائعة. هيا بنا.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'Sima suggests telling her neighbours about the idea.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'تقترح سيما أن تخبر جيرانها بالفكرة.', why: 'كتاب الأنشطة ص 9: «for sure we will ask our class mates also to do so» — her class mates, not her neighbours.' },
                { q: 'Janie decided to plant a small tree on her birthday.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'قررت جيني أن تزرع شجرة صغيرة في عيد ميلادها.', why: 'كتاب الأنشطة ص 9: «I have decided that on my birthday every year I am going to plant a small tree.»' },
                { q: '20 trees are needed to make a ton of paper.', choices: ['True', 'False'], answer: 1, mark: 10, tr: 'نحتاج إلى 20 شجرة لصنع طن من الورق.', why: 'كتاب الأنشطة ص 9: «17 trees are cut down to make a ton of paper.»' },
                { q: 'Trees give us oxygen and take carbon dioxide in.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'تعطينا الأشجار الأكسجين وتأخذ ثاني أكسيد الكربون.', why: 'كتاب الأنشطة ص 9: «they give us oxygen and take carbon dioxide in.»' },
                { q: 'Janie thinks people cut down trees for their home needs.', choices: ['True', 'False'], answer: 0, mark: 10, tr: 'تعتقد جيني أن الناس يقطعون الأشجار من أجل حاجات منازلهم.', why: 'كتاب الأنشطة ص 9: «People are so selfish they cut down trees for their home needs»' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: اختر (مفردات وقواعد وحروف جر) ─────────────
    {
      q: 3,
      title: '',
      page: '7 – 12',
      hint: '',
      items: [
        // Official past papers (2022 – 2024)
        { kind: 'mcq', page: 10, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'To tell people something officially is to …… it.', options: ['pronounce', 'ignore', 'announce', 'knock'], answer: 2, tr: 'معنى الكلمة announce: يعلن، أي يخبر الناس بشيء بشكل رسمي.', why: 'كتاب الطالب ص 10 (Key Words): «announce: to tell people something officially». (في نسخة الورقة طُبعت sell بدل tell، وهو خطأ طباعي.)' },
        { kind: 'mcq', page: 11, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'They …… money for the charity.', options: ['help', 'raise', 'reject', 'fine'], answer: 1, tr: 'يجمعون المال للجمعية الخيرية.', why: 'كتاب الطالب ص 11: «They have raised enough money for the charity this year.» — raise money = يجمع المال.' },
        { kind: 'mcq', page: 10, mark: 5, exam: { year: 2024 }, q: 'People should work together to …… the society.', options: ['benefit', 'fine', 'allow', 'avoid'], answer: 0, tr: 'يجب أن يعمل الناس معا لإفادة المجتمع.', why: 'كتاب الطالب ص 10: «They voluntarily record school and college books for the benefit of the visually impaired people.» — benefit = فائدة/يفيد، وهي هنا فعل بعد to: to benefit the society.' },
        { kind: 'mcq', page: 9, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'They haven\'t discovered a cure …… cancer.', options: ['on', 'off', 'for', 'in'], answer: 2, tr: 'لم يكتشفوا علاجا للسرطان.', why: 'كتاب الأنشطة ص 9: «They haven\'t discovered a cure for the common cold yet.» — a cure for.' },
        { kind: 'mcq', page: 9, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'My sister …… a big prize recently.', options: ['has won', 'was winning', 'wins', 'will win'], answer: 0, tr: 'فازت أختي بجائزة كبيرة مؤخرا.', why: 'كتاب الأنشطة ص 9: «to talk about actions that happened at an indefinite time in the past. … They have won several awards.» — recently مع المضارع التام: has won.' },
        { kind: 'mcq', page: 9, mark: 5, exam: { year: 2023 }, q: 'My father …… in the same factory since 1999.', options: ['worked', 'has worked', 'works', 'was working'], answer: 1, tr: 'يعمل أبي في المصنع نفسه منذ عام 1999.', why: 'كتاب الأنشطة ص 9: «with "since" and "for" to talk about actions that began in the past and continue up to now. … I have been in this city since last year.» — since ← has worked.' },
        { kind: 'mcq', page: 9, mark: 5, exam: { year: 2022 }, q: 'Maya …… for this company since 2000.', options: ['has worked', 'is working', 'was working', 'worked'], answer: 0, tr: 'تعمل مايا لدى هذه الشركة منذ عام 2000.', why: 'كتاب الأنشطة ص 9 (Grammar B3): «Maya has taught English since 2019.» — since ← المضارع التام: has worked.' },
        { kind: 'mcq', page: 11, mark: 5, exam: { year: 2024 }, q: 'Salma …… to Paris recently.', options: ['has travelled', 'travels', 'will travel', 'is travelling'], answer: 0, tr: 'سافرت سلمى إلى باريس مؤخرا.', why: 'كتاب الطالب ص 11: «I haven\'t been to Paris before.» وكتاب الأنشطة ص 9: «actions that happened at an indefinite time in the past» — recently مع المضارع التام: has travelled.' },
        // مفردات كتاب الطالب ص 10 – 11
        { kind: 'mcq', page: 10, mark: 5, q: 'The word which means "a new plan for dealing with a particular problem" is …… .', options: ['initiative', 'reference', 'curriculum', 'montage'], answer: 0, tr: 'معنى الكلمة initiative: مبادرة، أي خطة جديدة للتعامل مع مشكلة معينة.', why: 'كتاب الطالب ص 10 (Key Words): «initiative: a new plan for dealing with a particular problem».' },
        { kind: 'mcq', page: 10, mark: 5, q: 'People with sight problems are …… .', options: ['homeless', 'visually impaired', 'volunteers', 'stressed'], answer: 1, tr: 'معنى الكلمة visually impaired: ضعاف البصر، أي الأشخاص الذين لديهم مشاكل في البصر.', why: 'كتاب الطالب ص 10 (Key Words): «visually impaired: people with sight problems».' },
        { kind: 'mcq', page: 10, mark: 5, q: 'A source of information like books or articles is a …… .', options: ['channel', 'format', 'reference', 'network'], answer: 2, tr: 'معنى الكلمة reference: مرجع، أي مصدر للمعلومات مثل الكتب أو المقالات.', why: 'كتاب الطالب ص 10 (Key Words): «reference: source of information like books or articles».' },
        { kind: 'mcq', page: 10, mark: 5, q: 'The word which means "to give somebody something or to supply" is …… .', options: ['announce', 'revive', 'afford', 'provide'], answer: 3, tr: 'معنى الكلمة provide: يزود، أي يعطي شخصا شيئا.', why: 'كتاب الطالب ص 10 (Key Words): «provide: to give somebody something or to supply».' },
        { kind: 'mcq', page: 10, mark: 5, q: 'The subjects that are taught by a school or college are the …… .', options: ['curriculum', 'initiative', 'administration', 'recordings'], answer: 0, tr: 'معنى الكلمة curriculum: منهاج، أي المواد التي تدرس في المدرسة أو الكلية.', why: 'كتاب الطالب ص 10 (Key Words): «curriculum: the subjects that are taught by a school, college ...etc./ syllabus».' },
        { kind: 'mcq', page: 10, mark: 5, q: 'The word which means "to tell people something officially" is …… .', options: ['divide', 'announce', 'record', 'contact'], answer: 1, tr: 'معنى الكلمة announce: يعلن، أي يخبر الناس بشيء بشكل رسمي.', why: 'كتاب الطالب ص 10 (Key Words): «announce: to tell people something officially».' },
        { kind: 'mcq', page: 10, mark: 5, q: 'A system of printing for blind people in which the letters and the numbers are printed as raised dots is …… .', options: ['mp3', 'montage', 'Braille', 'Facebook'], answer: 2, tr: 'معنى الكلمة Braille: طريقة برايل، أي نظام طباعة للمكفوفين تطبع فيه الحروف والأرقام على شكل نقاط بارزة.', why: 'كتاب الطالب ص 10 (Key Words): «Braille: a system of printing for blind people in which the letters and the numbers are printed as raised dots».' },
        { kind: 'mcq', page: 11, mark: 5, q: 'This party was done …… the poor.', options: ['in need of', 'access to', 'instead of', 'for the benefit of'], answer: 3, tr: 'أقيمت هذه الحفلة لصالح الفقراء.', why: 'كتاب الطالب ص 11 (Vocabulary): «This party was done for the benefit of the poor.»' },
        { kind: 'mcq', page: 11, mark: 5, q: 'Some people in Africa do not …… to safe drinking water.', options: ['have access', 'meet needs', 'pay forward', 'have benefit'], answer: 0, tr: 'بعض الناس في أفريقيا لا يحصلون على مياه شرب آمنة.', why: 'كتاب الطالب ص 11 (Vocabulary): «Some people in Africa do not have access to safe drinking water.»' },
        // مفردات كتاب الأنشطة ص 7 – 8
        { kind: 'mcq', page: 7, mark: 5, q: 'A person whose job is to repair water pipes, toilets, etc is a …… .', options: ['volunteer', 'plumber', 'customer', 'stranger'], answer: 1, tr: 'معنى الكلمة plumber: سباك، أي شخص عمله إصلاح أنابيب المياه والمراحيض وغيرها.', why: 'كتاب الأنشطة ص 7 (Key Words): «plumber: a person whose job is to repair water pipes, toilets, etc».' },
        { kind: 'mcq', page: 7, mark: 5, q: 'They pay for a cup to be given to someone who otherwise couldn\'t …… it.', options: ['revive', 'announce', 'afford', 'provide'], answer: 2, tr: 'يدفعون ثمن فنجان يعطى لشخص لا يستطيع بغير ذلك تحمل كلفته.', why: 'كتاب الأنشطة ص 7: «usually someone who otherwise couldn\'t afford it» — afford: to have enough money to pay for something.' },
        { kind: 'mcq', page: 7, mark: 5, q: 'The word which means "to bring something back after it has not been used or existed for a period of time" is …… .', options: ['suspend', 'forget', 'judge', 'revive'], answer: 3, tr: 'معنى الكلمة revive: يحيي أو ينعش، أي يعيد شيئا بعد أن توقف استخدامه أو وجوده لفترة من الزمن.', why: 'كتاب الأنشطة ص 7 (Key Words): «revive: to bring something back after it has not been used or existed for a period of time».' },
        { kind: 'mcq', page: 7, mark: 5, q: 'The act of looking for work is …… .', options: ['job hunting', 'pay forward', 'montage', 'shopping'], answer: 0, tr: 'معنى الكلمة job hunting: البحث عن عمل.', why: 'كتاب الأنشطة ص 7 (Key Words): «job hunting: the act of looking for work».' },
        { kind: 'mcq', page: 7, mark: 5, q: 'The word which means "stopped for a while" is …… .', options: ['stressed', 'suspended', 'revived', 'divided'], answer: 1, tr: 'معنى الكلمة suspended: معلق، أي متوقف لفترة.', why: 'كتاب الأنشطة ص 7 (Key Words): «suspended: stopped for a while».' },
        { kind: 'mcq', page: 8, mark: 5, q: 'The opposite of "complicated" is …… .', options: ['stressed', 'different', 'simple', 'forgotten'], answer: 2, tr: 'عكس كلمة complicated (معقد) هو simple (بسيط).', why: 'كتاب الأنشطة ص 8 (Vocabulary): complicated ≠ simple — «His message was simple».' },
        { kind: 'mcq', page: 8, mark: 5, q: 'The opposite of "remember" is …… .', options: ['buy', 'start', 'stress', 'forget'], answer: 3, tr: 'عكس كلمة remember (يتذكر) هو forget (ينسى).', why: 'كتاب الأنشطة ص 8 (Vocabulary): remember ≠ forget — «This initiative was forgotten».' },
        // القواعد: المضارع التام (كتاب الطالب ص 11، كتاب الأنشطة ص 8 – 9)
        { kind: 'mcq', page: 11, mark: 5, q: "She's very experienced now. She has been a volunteer …… two years.", options: ['for', 'since', 'yet', 'already'], answer: 0, tr: 'إنها خبيرة جدا الآن. إنها متطوعة منذ سنتين.', why: 'كتاب الطالب ص 11: «She has been a volunteer for two years.» — for + مدة، since + بداية.' },
        { kind: 'mcq', page: 11, mark: 5, q: "He's hungry. He hasn't …… for four days.", options: ['ate', 'eaten', 'eat', 'eating'], answer: 1, tr: 'إنه جائع. لم يأكل منذ أربعة أيام.', why: 'كتاب الطالب ص 11: «He hasn\'t eaten for four days.» — have/has + التصريف الثالث (eat – ate – eaten).' },
        { kind: 'mcq', page: 11, mark: 5, q: 'Good news! They …… enough money for the charity this year.', options: ['has raised', 'have raise', 'have raised', 'has raising'], answer: 2, tr: 'أخبار جيدة! لقد جمعوا ما يكفي من المال للجمعية الخيرية هذا العام.', why: 'كتاب الطالب ص 11: «They have raised enough money for the charity this year.» — They ← have + V3.' },
        { kind: 'mcq', page: 11, mark: 5, q: 'Have you done your homework? Yes, I …… .', options: ['do', 'did', 'am', 'have'], answer: 3, tr: 'هل كتبت وظيفتك؟ نعم، كتبتها.', why: 'كتاب الطالب ص 11: «Have you done your homework? Yes, I have.» — الجواب القصير بالمساعد نفسه have.' },
        { kind: 'mcq', page: 11, mark: 5, q: 'She has …… arrived. She will speak to you in a minute.', options: ['just', 'yet', 'since', 'for'], answer: 0, tr: 'لقد وصلت للتو. ستتحدث إليك بعد دقيقة.', why: 'كتاب الطالب ص 11: «She has just arrived. She will speak to you in a minute.»' },
        { kind: 'mcq', page: 9, mark: 5, q: 'I have been in this city …… last year.', options: ['for', 'since', 'yet', 'ago'], answer: 1, tr: 'أنا في هذه المدينة منذ العام الماضي.', why: 'كتاب الأنشطة ص 9: «I have been in this city since last year.» — since + نقطة بداية.' },
        { kind: 'mcq', page: 9, mark: 5, q: "They haven't discovered a cure for the common cold …… .", options: ['already', 'just', 'yet', 'since'], answer: 2, tr: 'لم يكتشفوا علاجا لنزلة البرد الشائعة بعد.', why: 'كتاب الأنشطة ص 9: «They haven\'t discovered a cure for the common cold yet.» — yet بالنفي والسؤال بآخر الجملة.' },
        { kind: 'mcq', page: 9, mark: 5, q: 'I am not hungry. I have already …… .', options: ['ate', 'eat', 'eats', 'eaten'], answer: 3, tr: 'لست جائعا. لقد أكلت مسبقا.', why: 'كتاب الأنشطة ص 9: «I have already eaten.»' },
        { kind: 'mcq', page: 9, mark: 5, q: '…… Amer bought a car yet?', options: ['Has', 'Have', 'Did', 'Does'], answer: 0, tr: 'هل اشترى عامر سيارة بعد؟', why: 'كتاب الأنشطة ص 9: «Has Amer bought a car yet?» — السؤال: Have/Has + subject + V3، و Amer مفرد ← Has.' },
        { kind: 'mcq', page: 9, mark: 5, q: "She hasn't …… the cat yet.", options: ['feed', 'fed', 'feeding', 'feeds'], answer: 1, tr: 'لم تطعم القطة بعد.', why: 'كتاب الأنشطة ص 9: «She hasn\'t fed the cat yet.» — feed – fed – fed.' },
        { kind: 'mcq', page: 9, mark: 5, q: 'Mr. Smith has been a teacher …… nine years.', options: ['since', 'ago', 'for', 'yet'], answer: 2, tr: 'السيد سميث معلم منذ تسع سنوات.', why: 'كتاب الأنشطة ص 9: «Mr. Smith has been a teacher for nine years.»' },
        // حروف الجر من النصوص
        { kind: 'mcq', page: 10, mark: 5, q: 'The book is divided …… tasks for a number of volunteers to record them.', options: ['with', 'from', 'onto', 'into'], answer: 3, tr: 'يقسم الكتاب إلى مهام يقوم بتسجيلها عدد من المتطوعين.', why: 'كتاب الطالب ص 10: «Then, the book is divided into tasks for a number of volunteers to record them.»' },
        { kind: 'mcq', page: 10, mark: 5, q: 'This will help Syrian students who suffer …… sight problems.', options: ['from', 'of', 'on', 'at'], answer: 0, tr: 'سيساعد هذا الطلاب السوريين الذين يعانون من مشاكل في البصر.', why: 'كتاب الطالب ص 10: «This will help Syrian students who suffer from sight problems.»' },
        { kind: 'mcq', page: 7, mark: 5, q: 'Suspended coffee is a tradition that dates back …… the 20th century.', options: ['from', 'to', 'on', 'at'], answer: 1, tr: 'القهوة المعلقة تقليد يعود تاريخه إلى القرن العشرين.', why: 'كتاب الأنشطة ص 7: «…comes from Naples, Italy, and dates back to the 20th century.»' },
        { kind: 'mcq', page: 12, mark: 5, q: 'I felt responsible …… repairing this house because it is in my street.', options: ['of', 'with', 'for', 'on'], answer: 2, tr: 'شعرت بأنني مسؤول عن إصلاح هذا المنزل لأنه في شارعي.', why: 'كتاب الطالب ص 12 (الاستماع): «I felt responsible for repairing this house because it is in my street.»' },
      ],
    },

    // ───────────── D: اسأل عن المسطّر ─────────────
    {
      q: 4,
      title: '',
      page: '7 – 12',
      hint: '',
      items: [
        // Official past papers (2022 – 2024)
        { kind: 'recall', ask: 'answer', page: 9, mark: 10, exam: { year: 2022, q: 'استثنائية' }, q: 'Salma: ……………\nJohn: He has studied English [for ten years].', points: [P('How long has he studied English?', 'how long has he studied english', 'since when has he studied english')], tr: 'لقد درس الإنكليزية لمدة عشر سنوات. ← منذ متى يدرس الإنكليزية؟', why: 'كتاب الأنشطة ص 9 (Grammar B3): «Maya has taught English since 2019. → How long has Maya taught English?» — المدة (for …) ← How long + has + الفاعل + V3.' },
        { kind: 'recall', ask: 'answer', page: 9, mark: 10, exam: { year: 2024 }, q: 'My brother has worked [for two hours].', points: [P('How long has your brother worked?', 'how long has your brother worked', 'how long has he worked')], tr: 'عمل أخي لمدة ساعتين. ← كم من الوقت عمل أخوك؟', why: 'كتاب الأنشطة ص 9 (Grammar B3): «Maya has taught English since 2019. → How long has Maya taught English?» — المدة (for …) ← How long + has + your brother + worked (my ← your).' },
        { kind: 'recall', ask: 'answer', page: 10, mark: 10, q: 'Sami:……………\nRana: Light Initiative started with [two people].', points: [P('How many people did Light Initiative start with?', 'how many people did light initiative start with', 'how many people did it start with', 'who did light initiative start with')], tr: 'بدأت مبادرة الضوء بشخصين. ← بكم شخصا بدأت مبادرة الضوء؟', why: 'كتاب الطالب ص 10: «Light Initiative started with two people» — عدد ← How many + did (ماضي).' },
        { kind: 'recall', ask: 'answer', page: 11, mark: 10, q: 'Huda: ……………\nAli: The recorded books are published [on a YouTube channel].', points: [P('Where are the recorded books published?', 'where are the recorded books published', 'where are the books published')], tr: 'تنشر الكتب المسجلة على قناة يوتيوب. ← أين تنشر الكتب المسجلة؟', why: 'كتاب الطالب ص 11 (Reading A2): «Where are the recorded books published? → They are published on a YouTube channel.»' },
        { kind: 'recall', ask: 'answer', page: 11, mark: 10, q: 'Huda: ……………\nAli: Volunteers use [mobile phones] to record books.', points: [P('What do volunteers use to record books?', 'what do volunteers use to record books', 'what do the volunteers use to record books', 'what do they use to record books')], tr: 'يستخدم المتطوعون الهواتف المحمولة لتسجيل الكتب. ← ماذا يستخدم المتطوعون لتسجيل الكتب؟', why: 'كتاب الطالب ص 11 (Reading A3): «What do volunteers use to record books? → Volunteers use mobile phones to record books.»' },
        { kind: 'recall', ask: 'answer', page: 7, mark: 10, q: 'Reporter: ……………\nSalma: John Sweeney started a Facebook page [on March 27, 2013].', points: [P('When did John Sweeney start a Facebook page?', 'when did john sweeney start a facebook page', 'when did he start a facebook page', 'when did john sweeney start the page')], tr: 'بدأ جون سويني صفحة على الفيسبوك في 27 آذار 2013. ← متى بدأ جون سويني صفحة على الفيسبوك؟', why: 'كتاب الأنشطة ص 7: «On March 27, 2013, John Sweeney … started a Facebook page» — تاريخ ← When + did.' },
        { kind: 'recall', ask: 'answer', page: 8, mark: 10, q: 'Reporter: ……………\nSalma: The idea of suspended coffee started [in Naples, Italy].', points: [P('Where did the idea of suspended coffee start?', 'where did the idea of suspended coffee start', 'where did this idea start', 'where did the idea start')], tr: 'بدأت فكرة القهوة المعلقة في نابولي بإيطاليا. ← أين بدأت فكرة القهوة المعلقة؟', why: 'كتاب الأنشطة ص 8 (Reading A2): «Where did this idea start? → It started in Naples, Italy.»' },
        { kind: 'recall', ask: 'answer', page: 9, mark: 10, q: 'Nada: ……………\nLina: Maya has taught English [since 2019].', points: [P('How long has Maya taught English?', 'how long has maya taught english', 'how long has she taught english', 'since when has maya taught english')], tr: 'تدرس مايا الإنكليزية منذ عام 2019. ← منذ متى تدرس مايا الإنكليزية؟', why: 'كتاب الأنشطة ص 9 (Grammar B3): «Maya has taught English since 2019. → How long has Maya taught English?» — المضارع التام: How long + has + V3.' },
        { kind: 'recall', ask: 'answer', page: 9, mark: 10, q: 'Nada: ……………\nLina: He has returned [from Europe].', points: [P('Where has he returned from?', 'where has he returned from')], tr: 'لقد عاد من أوروبا. ← من أين عاد؟', why: 'كتاب الأنشطة ص 9 (Grammar B2): «He has returned from Europe. → Where has he returned from?»' },
        { kind: 'recall', ask: 'answer', page: 9, mark: 10, q: 'Nada: ……………\nLina: This car belongs to [Martin].', points: [P('Who does this car belong to?', 'who does this car belong to', 'whose car is this', 'whose car is it')], tr: 'هذه السيارة تعود إلى مارتن. ← لمن تعود هذه السيارة؟', why: 'كتاب الأنشطة ص 9 (Grammar B5): «This car belongs to Martin. → Who does this car belong to? / Whose car is this?»' },
        { kind: 'recall', ask: 'answer', page: 9, mark: 10, q: 'Nada: ……………\nLina: Susan enjoys [reading].', points: [P('What does Susan enjoy?', 'what does susan enjoy', 'what does she enjoy')], tr: 'تستمتع سوزان بالقراءة. ← بماذا تستمتع سوزان؟', why: 'كتاب الأنشطة ص 9 (Grammar B4): «Susan enjoys reading. → What does Susan enjoy?»' },
        { kind: 'recall', ask: 'answer', page: 11, mark: 10, q: 'Mother: ……………\nSami: [Yes], I have done my homework.', points: [P('Have you done your homework?', 'have you done your homework')], tr: 'نعم، لقد كتبت وظيفتي. ← هل كتبت وظيفتك؟', why: 'كتاب الطالب ص 11 (Grammar B1): «Have you done your homework? Yes, I have.» — Yes/No ← سؤال يبدأ بـ Have.' },
        { kind: 'recall', ask: 'answer', page: 12, mark: 10, q: 'Reporter: ……………\nAhmad: I am [15] years old.', points: [P('How old are you?', 'how old are you')], tr: 'عمري 15 سنة. ← كم عمرك؟', why: 'كتاب الطالب ص 12 (الاستماع): «I am 15 years old.» — عمر ← How old.' },
      ],
    },

    // ───────────── E: اختر الجزء الغلط ─────────────
    {
      q: 5,
      title: '',
      page: '9 – 11',
      hint: '',
      items: [
        // Official past paper
        { kind: 'mcq', page: 8, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'Have (a) you (b) ever (c) visited Palmyra (d) .', options: ['a', 'b', 'c', 'd'], answer: 3, tr: 'هل زرت تدمر من قبل؟', why: 'كتاب الأنشطة ص 8: Question — «Have/Has + subject + past participle: Have you tried sushi?» — السؤال بيخلص بإشارة استفهام: الغلط النقطة (.)، والصح «Have you ever visited Palmyra?»' },
        { kind: 'mcq', page: 11, mark: 5, q: 'She (a) has (b) been a volunteer (c) since (d) two years.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'إنها متطوعة منذ سنتين.', why: 'كتاب الطالب ص 11: «She has been a volunteer for two years.» — since ← for (مع المدة).' },
        { kind: 'mcq', page: 11, mark: 5, q: 'He (a) hasn\'t (b) ate (c) for (d) four days.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'لم يأكل منذ أربعة أيام.', why: 'كتاب الطالب ص 11: «He hasn\'t eaten for four days.» — ate ← eaten (V3).' },
        { kind: 'mcq', page: 9, mark: 5, q: 'We (a) haven\'t (b) plan (c) for our holiday (d) yet.', options: ['a', 'b', 'c', 'd'], answer: 1, tr: 'لم نخطط لعطلتنا بعد.', why: 'كتاب الأنشطة ص 9: «We haven\'t planned for our holiday yet.» — plan ← planned.' },
        { kind: 'mcq', page: 9, mark: 5, q: '(a) Has (b) Amer (c) buy (d) a car yet?', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'هل اشترى عامر سيارة بعد؟', why: 'كتاب الأنشطة ص 9: «Has Amer bought a car yet?» — buy ← bought.' },
        { kind: 'mcq', page: 9, mark: 5, q: 'Mr. Smith (a) have (b) been (c) a teacher (d) for nine years.', options: ['a', 'b', 'c', 'd'], answer: 0, tr: 'السيد سميث معلم منذ تسع سنوات.', why: 'كتاب الأنشطة ص 9: «Mr. Smith has been a teacher for nine years.» — المفرد ← has.' },
        { kind: 'mcq', page: 9, mark: 5, q: 'They (a) haven\'t discovered (b) a cure (c) for the common cold (d) already.', options: ['a', 'b', 'c', 'd'], answer: 3, tr: 'لم يكتشفوا علاجا لنزلة البرد الشائعة بعد.', why: 'كتاب الأنشطة ص 9: «They haven\'t discovered a cure for the common cold yet.» — بالنفي ← yet وليس already.' },
        { kind: 'mcq', page: 10, mark: 5, q: 'Light Initiative (a) started (b) with two people and now it (c) include (d) more than 350 volunteers.', options: ['a', 'b', 'c', 'd'], answer: 2, tr: 'بدأت مبادرة الضوء بشخصين وهي الآن تضم أكثر من 350 متطوعا.', why: 'كتاب الطالب ص 10: «…and now it includes more than 350 volunteers.» — it ← includes.' },
      ],
    },

    // ───────────── F: فقرة 50 كلمة ─────────────
    {
      q: 6,
      title: '',
      page: '12',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 12,
          mark: 40,
          need: 3,
          q: 'Ahmed is your neighbour. He has a problem with his legs, so he can\'t walk. You always see him watching you sadly playing with your friends. Write a 50-word paragraph about an idea to help him:\n- What is his problem?\n- What steps will you follow to help him? (First, Then, Finally)\n- How will it make him feel?',
          tr: 'أحمد جارك. لديه مشكلة في ساقيه فلا يستطيع المشي، وتراه دائما يراقبك بحزن وأنت تلعب مع أصدقائك. اكتب فقرة من 50 كلمة عن فكرة لمساعدته: ما مشكلته؟ ما الخطوات التي ستتبعها لمساعدته؟ (أولا، ثم، أخيرا) كيف ستجعله يشعر؟',
          points: [
            P('Ahmed is my neighbour. He has a problem with his legs, so he can\'t walk.', 'problem with his legs', 'can\'t walk', 'cannot walk'),
            P('He always watches us playing sadly, so I decided to help him by following some steps.', 'decided to help', 'steps'),
            P('First, I will sit with him, talk to him, and help him do simple activities like drawing.', 'first', 'talk to him', 'drawing'),
            P('Then, I will teach him to play table tennis.', 'then', 'table tennis', 'teach him'),
            P('Finally, I will encourage him to be strong and believe in himself.', 'finally', 'encourage', 'believe in himself'),
            P('Helping people is important and makes everyone happy.', 'helping people', 'happy'),
          ],
          why: 'كتاب الطالب ص 12 (Writing): «Think of an idea to help him and write the steps you will follow to solve his problem.» — فقرة خطوات (process paragraph): First, Then, Finally.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 10,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "a personal initiative to help your community":\n- What is your initiative?\n- How are you and your friends going to apply it? (Step 1, Step 2 …)\n- How will it help your community?',
          tr: 'اكتب فقرة من 50 كلمة عن «مبادرة شخصية لمساعدة مجتمعك»: ما مبادرتك؟ كيف ستطبقها أنت وأصدقاؤك؟ (الخطوة 1، الخطوة 2 …) كيف ستساعد مجتمعك؟',
          points: [
            P('I want to start a small community clean-up initiative in my neighbourhood.', 'clean-up', 'clean up', 'initiative'),
            P('First, we will announce the initiative in the school magazine.', 'announce', 'school magazine'),
            P('Then, we will assign a task for each member of the team.', 'assign a task', 'each member', 'team'),
            P('My friends and I are going to meet every weekend to collect trash and plant small trees.', 'every weekend', 'collect trash', 'plant trees'),
            P('We will also talk to children about keeping the streets clean.', 'children', 'streets clean'),
            P('Together we can make our area healthier and more beautiful.', 'healthier', 'beautiful'),
          ],
          why: 'كتاب الأنشطة ص 10 (Writing: Process Paragraph): «Think of a personal initiative that you can launch to help your community. Write about how you and your friends are going to apply it.» — «Step 1: (announce for the initiative in the school magazine) Step 2: (assign a task for each member of the team)».',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 10,
          mark: 40,
          need: 3,
          q: 'Write a 50-word paragraph about "Light Initiative":\n- Who does it help?\n- How do the volunteers work?\n- What do you think of such initiatives?',
          tr: 'اكتب فقرة من 50 كلمة عن «مبادرة الضوء»: من تساعد؟ كيف يعمل المتطوعون؟ ما رأيك بمثل هذه المبادرات؟',
          points: [
            P('Light Initiative started with two people and now it includes more than 350 volunteers.', 'two people', '350 volunteers', 'volunteers'),
            P('They record school and college books for the benefit of the visually impaired people.', 'record books', 'visually impaired'),
            P('They use mobiles for recording and laptops to do the montage.', 'mobiles', 'laptops', 'montage'),
            P('They publish the recordings on a YouTube channel and their services are absolutely free.', 'youtube', 'free'),
            P('Their new project is turning the Syrian curriculum into Braille.', 'braille', 'curriculum'),
            P('I think such initiatives are great because they bring light into people\'s lives.', 'great', 'bring light', 'help people'),
          ],
          why: 'كتاب الطالب ص 10: نص «Light Initiative» — «They voluntarily record school and college books for the benefit of the visually impaired people. … They use mobiles for recording and laptops to do the montage.»',
        },
      ],
    },
  ],
}
