import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الإنكليزي – الوحدة 7 «Critical Moments» من الموديول 4 «On The Edge»، كتاب الطالب ص 42 – 46، كتاب الأنشطة ص 32 – 36.
// المحتوى من الكتابين. المرجع: research/english-grade9/notes/u-7.md
// الأقسام = أجزاء ورقة الفحص (q): 1 A نص + اختر، 2 B نص + صح/غلط، 3 C اختر (مفردات، Past Perfect، /ei/، أحرف جر، أفعال شاذة)،
// 4 D اسأل عن المسطّر، 5 E الجزء الغلط، 6 F فقرة 50 كلمة.
// النصوص: Titanic (كتاب الطالب ص 43)، Back to Life (كتاب الأنشطة ص 32)، استماع Mrs. Tyler (ص 45) و On The Safe Edge (أنشطة ص 35).
export const eng_7: LessonContent = {
  id: 'eng-7',
  title: 'Critical Moments',
  pages: '42 – 46',
  unitKey: 'eng-4',
  rules: { page: '44', lines: [] },
  sections: [
    // ───────────── A: Read and choose ─────────────
    {
      q: 1,
      title: '',
      page: '43',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 43,
          q: 'In 1912, the "Titanic" hit an iceberg on its first trip across the Atlantic. The Titanic was the largest ship that had ever travelled on the sea. It was carrying 2207 people, but it had taken on enough lifeboats for only 1178 people.\nNobody had prepared for such a tragedy. Nobody had believed that the Titanic could sink. The steamship company had thought that its ship would be completely safe in all situations. They had followed an old rule for the number of lifeboats, so they had supplied lifeboats for only half the people.\nThe ship had already received 6 ice warnings on its radio when it struck the iceberg. Nevertheless, it had not changed its direction or its speed.',
          tr: 'في عام 1912، اصطدمت "التايتانيك" بجبل جليدي في أول رحلة لها عبر المحيط الأطلسي. كانت التيتانيك أكبر سفينة سافرت في البحر على الإطلاق. كانت تحمل 2207 شخصًا، لكنها استوعبت قوارب النجاة كافية لـ 1178 شخصًا فقط.\nلم يستعد أحد لمثل هذه المأساة. لم يصدق أحد أن التيتانيك يمكن أن تغرق. اعتقدت شركة البواخر أن سفينتها ستكون آمنة تمامًا في جميع المواقف. لقد اتبعوا قاعدة قديمة تتعلق بعدد قوارب النجاة، لذلك قاموا بتوفير قوارب النجاة لنصف الأشخاص فقط.\nكانت السفينة قد تلقت بالفعل 6 تحذيرات من الجليد على الراديو الخاص بها عندما اصطدمت بالجبل الجليدي. ومع ذلك، لم تغير اتجاهها أو سرعتها.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The Titanic hit an iceberg on its first trip across …………', choices: ['the Atlantic', 'the Pacific', 'the Mediterranean', 'the Indian Ocean'], answer: 0, mark: 10, why: 'كتاب الطالب ص 43: "In 1912, the "Titanic" hit an iceberg on its first trip across the Atlantic."', tr: 'اصطدمت التيتانيك بجبل جليدي في أول رحلة لها عبر ……' },
                { q: 'The Titanic had taken on enough lifeboats for only ………… people.', choices: ['1178', '2207', '651', '1502'], answer: 0, why: 'كتاب الطالب ص 43: "it had taken on enough lifeboats for only 1178 people."', mark: 10, tr: 'كانت التيتانيك قد استوعبت قوارب نجاة كافية لـ …… شخصًا فقط.' },
                { q: 'The steamship company had thought that its ship would be …………', choices: ['completely safe in all situations', 'in danger', 'too slow', 'too small'], answer: 0, mark: 10, why: 'كتاب الطالب ص 43: "The steamship company had thought that its ship would be completely safe in all situations."', tr: 'اعتقدت شركة البواخر أن سفينتها ستكون ……' },
                { q: 'Because they had followed an old rule, they had supplied lifeboats for …………', choices: ['only half the people', 'all the people', 'the crew only', 'twice the people'], answer: 0, mark: 10, why: 'كتاب الطالب ص 43: "They had followed an old rule for the number of lifeboats, so they had supplied lifeboats for only half the people."', tr: 'لأنهم اتبعوا قاعدة قديمة، وفّروا قوارب النجاة لـ ……' },
                { q: 'After receiving 6 ice warnings, the ship …………', choices: ['had not changed its direction or its speed', 'had changed its direction', 'had slowed down', 'had gone back home'], answer: 0, mark: 10, why: 'كتاب الطالب ص 43: "Nevertheless, it had not changed its direction or its speed."', tr: 'بعد تلقي 6 تحذيرات من الجليد، السفينة ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 32,
          q: 'Frane Selak was born in Croatia in 1929. He led a relatively unremarkable life as a music teacher. Selak\'s near-death experiences began in January 1962 when he was travelling by a train from Sarajevo to Dubrovnik. The train left its railway tracks and ended up in a river. Fortunately, an unknown person pulled him to be safe, while 17 other passengers drowned.\nThe next year, Selak boarded a plane from Zagreb to Rijeka. Unfortunately, he was blown out of its door and luckily landed in a haystack; the plane crashed, killing 19 people but Selak survived. Three years after that, in 1966, he got on a bus. The bus skidded on the road and fell into a river, drowning four passengers, and by sheer luck Selak swam to the shore with only a few cuts and bruises.',
          tr: 'ولد فران سيلاك في كرواتيا عام 1929. عاش حياة عادية نسبيًا كمدرس موسيقى. بدأت تجارب الاقتراب من الموت لسيلاك في يناير 1962 عندما كان يسافر بالقطار من سراييفو إلى دوبروفنيك. ترك القطار سكته الحديدية وانتهى به المطاف في النهر. لحسن الحظ، سحبه شخص مجهول ليكون في مأمن، بينما غرق 17 راكبًا آخر.\nفي العام التالي، استقل سيلاك طائرة من زغرب إلى ريكا. لسوء الحظ، تم قذفه من بابها وحطّ لحسن الحظ في كومة قش؛ تحطمت الطائرة وقُتل 19 شخصًا ونجا سيلاك. بعد ذلك بثلاث سنوات، في عام 1966، استقل حافلة. انزلقت الحافلة على الطريق وسقطت في النهر، وأغرقت أربعة ركاب، وبمحض الحظ سبح سيلاك إلى الشاطئ ببعض الجروح والكدمات فقط.',
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'Frane Selak worked as …………', choices: ['a music teacher', 'a train driver', 'a pilot', 'a bus driver'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "He led a relatively unremarkable life as a music teacher."', tr: 'كان فران سيلاك يعمل ……' },
                { q: 'In 1962, the train Selak was travelling by ended up in …………', choices: ['a river', 'a haystack', 'the sea', 'a mountain road'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "The train left its railway tracks and ended up in a river."', tr: 'في عام 1962، انتهى المطاف بالقطار الذي كان يسافر فيه سيلاك في ……' },
                { q: 'In the train accident, ………… other passengers drowned.', choices: ['17', '19', 'four', '73'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "an unknown person pulled him to be safe, while 17 other passengers drowned."', tr: 'في حادث القطار، غرق …… من الركاب الآخرين.' },
                { q: 'When Selak was blown out of the plane\'s door, he landed in …………', choices: ['a haystack', 'a river', 'a tree', 'the sea'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "he was blown out of its door and luckily landed in a haystack".', tr: 'عندما قُذف سيلاك من باب الطائرة، حطّ في ……' },
                { q: 'In 1966, Selak swam to the shore with …………', choices: ['only a few cuts and bruises', 'a broken leg', 'serious injuries', 'four other passengers'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "by sheer luck Selak swam to the shore with only a few cuts and bruises."', tr: 'في عام 1966، سبح سيلاك إلى الشاطئ مع ……' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 35,
          q: 'How do Olympic athletes handle the pressure of competing when the whole world is watching? The key to their success is called being «on the safe edge.» Their mind and body are working perfectly together, and they are at their best level of performance.\nHow do they get «on the safe edge»? It\'s a matter of training both body and mind. Athletes train their muscles to remember specific movements and skills. They take care of their bodies they eat right and get rest. Their breakfast is of complex carbohydrates and lean protein, then they eat again every 3-4 hours and within 90 minutes of working out and drink pure water. High-level athletes that are training hard need 8-10 hours of sleep.\nSimilarly they train their minds. They learn to concentrate and control their emotions. Instead of worrying about failing, they practise being calm, thinking positive thoughts, and imagining success.',
          tr: 'كيف يتعامل الرياضيون الأولمبيون مع ضغط المنافسة عندما يكون العالم كله يشاهد؟ مفتاح نجاحهم يسمى أن تكون «على الحافة الآمنة». يعمل عقلهم وجسمهم معًا بشكل مثالي، ويكونون في أفضل مستوى من الأداء.\nكيف يصلون إلى «الحافة الآمنة»؟ إنها مسألة تدريب الجسم والعقل معًا. يدرّب الرياضيون عضلاتهم على تذكر حركات ومهارات محددة. ويعتنون بأجسامهم؛ فيأكلون جيدًا ويحصلون على الراحة. فطورهم من الكربوهيدرات المعقدة والبروتين قليل الدهن، ثم يأكلون مرة أخرى كل 3-4 ساعات وخلال 90 دقيقة من التمرين، ويشربون الماء النقي. يحتاج الرياضيون ذوو المستوى العالي الذين يتدربون بجد إلى 8-10 ساعات من النوم.\nوبالمثل يدرّبون عقولهم. يتعلمون التركيز والتحكم في مشاعرهم. وبدلًا من القلق بشأن الفشل، يتدربون على الهدوء والتفكير الإيجابي وتخيّل النجاح.',
          trOwn: true,
          parts: [
            {
              q: 'Choose the correct answer a, b, c or d:',
              steps: [
                { q: 'The key to the athletes\' success is called being …………', choices: ['on the safe edge', 'on the correct edge', 'on the edge of death', 'at the top'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 35 (نص الاستماع، الدليل ص 77): "The key to their success is called being «on the safe edge.»"', tr: 'يسمى مفتاح نجاح الرياضيين ……' },
                { q: 'Athletes\' breakfast is of …………', choices: ['complex carbohydrates and lean protein', 'fat and sugar', 'sugar and pure water', 'fat and lean protein'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 35: "Their breakfast is of complex carbohydrates and lean protein".', tr: 'يتكون فطور الرياضيين من ……' },
                { q: 'Athletes eat within ………… minutes of working out.', choices: ['90', '60', '30', '11'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 35: "they eat again every 3-4 hours and within 90 minutes of working out".', tr: 'يأكل الرياضيون خلال …… دقيقة من التمرين.' },
                { q: 'High-level athletes that are training hard need ………… of sleep.', choices: ['8-10 hours', '3-4 hours', '6 hours', '12 hours'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 35: "High-level athletes that are training hard need 8-10 hours of sleep."', tr: 'يحتاج الرياضيون ذوو المستوى العالي الذين يتدربون بجد إلى …… من النوم.' },
                { q: 'Instead of worrying about failing, athletes practise …………', choices: ['being calm', 'eating more', 'sleeping late', 'training alone'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 35: "Instead of worrying about failing, they practise being calm, thinking positive thoughts, and imagining success."', tr: 'بدلًا من القلق بشأن الفشل، يتدرب الرياضيون على ……' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── B: Read and write True or False ─────────────
    {
      q: 2,
      title: '',
      page: '43',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 43,
          q: 'In 1912, the "Titanic" hit an iceberg on its first trip across the Atlantic. The Titanic was the largest ship that had ever travelled on the sea. It was carrying 2207 people, but it had taken on enough lifeboats for only 1178 people. Not more than 651 of the passengers were able to get into lifeboats.\nSome of the survivors had been in the icy water for hours when they were saved. Most of the passengers hadn\'t lived long; 1502 people had lost their lives.\nThe passengers had not yet received their lifeboat numbers, nor had they practiced lifeboat drill before the accident. Many of them had not even dressed warmly, the ship had hit the iceberg late at night, and they did not believe they were in danger.',
          tr: 'في عام 1912، اصطدمت "التايتانيك" بجبل جليدي في أول رحلة لها عبر المحيط الأطلسي. كانت التيتانيك أكبر سفينة سافرت في البحر على الإطلاق. كانت تحمل 2207 شخصًا، لكنها استوعبت قوارب النجاة كافية لـ 1178 شخصًا فقط. لم يتمكن أكثر من 651 من الركاب من ركوب قوارب النجاة.\nكان بعض الناجين في المياه الجليدية لساعات عندما تم إنقاذهم. معظم الركاب لم يعيشوا طويلًا؛ 1502 شخص فقدوا حياتهم.\nلم يكن الركاب قد استلموا بعد أرقام قوارب النجاة الخاصة بهم، ولم يمارسوا التدريبات على قوارب النجاة قبل وقوع الحادث. لم يكن الكثير منهم حتى يرتدون ملابس دافئة، فالسفينة ضربت الجبل الجليدي في وقت متأخر من الليل، ولم يصدقوا أنهم في خطر.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'The Titanic was carrying 2207 people.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 43: "It was carrying 2207 people".', tr: 'كانت التيتانيك تحمل 2207 شخصًا.' },
                { q: 'More than 651 passengers were able to get into lifeboats.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 43: "Not more than 651 of the passengers were able to get into lifeboats."', tr: 'تمكن أكثر من 651 راكبًا من ركوب قوارب النجاة.' },
                { q: '1502 people had lost their lives.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 43: "1502 people had lost their lives."', tr: 'فقد 1502 شخص حياتهم.' },
                { q: 'The passengers had practiced lifeboat drill before the accident.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 43: "The passengers had not yet received their lifeboat numbers, nor had they practiced lifeboat drill before the accident."', tr: 'كان الركاب قد تدربوا على قوارب النجاة قبل الحادث.' },
                { q: 'The ship hit the iceberg early in the morning.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 43: "the ship had hit the iceberg late at night".', tr: 'اصطدمت السفينة بالجبل الجليدي في الصباح الباكر.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 32,
          q: 'In 1970, the fuel in his car\'s tank exploded on the motorway. But Selak just escaped with his life. The final famous disaster was in 1996 when a truck came barreling towards his car as he was driving around a mountain road. Selak was ejected from the car but he managed to hold onto a tree, and watched his car in horror plummet down.\nIn 2003, two days after his 73rd birthday, Selak won the lottery in Croatia. With this, he bought a luxurious home. Then he changed his mind, sold it in 2010 and lived a humble life with his fifth wife.',
          tr: 'في عام 1970، انفجر الوقود في خزان سيارته على الطريق السريع. لكن سيلاك نجا بحياته فقط. كانت الكارثة الشهيرة الأخيرة في عام 1996 عندما انطلقت شاحنة بسرعة نحو سيارته بينما كان يقودها حول طريق جبلي. تم قذف سيلاك من السيارة لكنه تمكن من التمسك بشجرة، وشاهد برعب سيارته تنحدر بسرعة.\nفي عام 2003، بعد يومين من عيد ميلاده الثالث والسبعين، فاز سيلاك باليانصيب في كرواتيا. بهذا المال اشترى منزلًا فخمًا. ثم غيّر رأيه وباعه في عام 2010 وعاش حياة متواضعة مع زوجته الخامسة.',
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'In 1970, the fuel in Selak\'s car exploded on the motorway.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "In 1970, the fuel in his car\'s tank exploded on the motorway."', tr: 'في عام 1970، انفجر الوقود في سيارة سيلاك على الطريق السريع.' },
                { q: 'In 1996, Selak held onto a tree and watched his car plummet down.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "he managed to hold onto a tree, and watched his car in horror plummet down."', tr: 'في عام 1996، تمسك سيلاك بشجرة وشاهد سيارته تنحدر بسرعة.' },
                { q: 'Selak won the lottery two days before his 73rd birthday.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 32: "In 2003, two days after his 73rd birthday, Selak won the lottery in Croatia."', tr: 'فاز سيلاك باليانصيب قبل يومين من عيد ميلاده الثالث والسبعين.' },
                { q: 'Selak kept his luxurious home all his life.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الأنشطة ص 32: "Then he changed his mind, sold it in 2010 and lived a humble life".', tr: 'احتفظ سيلاك بمنزله الفخم طوال حياته.' },
                { q: 'Selak lived a humble life with his fifth wife.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الأنشطة ص 32: "lived a humble life with his fifth wife."', tr: 'عاش سيلاك حياة متواضعة مع زوجته الخامسة.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 45,
          q: 'The cabin crew put out a desperate call to the passengers: "If there\'s a doctor on the plane, could you please press your call bell?"\nThe cabin crew waited curiously and wished they could hear the sound of one of the call bells because they knew that there was little hope to find a doctor on the plane. But and fortunately there were 15 doctors on it, and all of them were cardiologists. They were from different countries. They were travelling to the U.S.A for a medical conference. Doctors rushed to give emergency treatment to Mrs. Tyler. At one moment they thought she had died, but finally they managed to save her life. The plane made an emergency landing and Mrs. Tyler was taken to hospital. After she had been at hospital for few days, she was able to go to her daughter\'s wedding.',
          tr: 'وجّه طاقم الطائرة نداءً يائسًا إلى الركاب: "إذا كان هناك طبيب على متن الطائرة، هل يمكنك من فضلك أن تضغط جرس النداء؟"\nانتظر طاقم الطائرة بلهفة وتمنوا أن يسمعوا صوت أحد أجراس النداء لأنهم كانوا يعرفون أن الأمل ضعيف في إيجاد طبيب على الطائرة. ولكن لحسن الحظ كان على متنها 15 طبيبًا، وكلهم أطباء قلب. كانوا من بلدان مختلفة. كانوا مسافرين إلى الولايات المتحدة الأمريكية لحضور مؤتمر طبي. أسرع الأطباء لتقديم العلاج الإسعافي للسيدة تايلر. في لحظة ما ظنوا أنها ماتت، لكنهم في النهاية تمكنوا من إنقاذ حياتها. هبطت الطائرة هبوطًا اضطراريًا ونُقلت السيدة تايلر إلى المستشفى. بعد أن بقيت في المستشفى بضعة أيام، تمكنت من الذهاب إلى حفل زفاف ابنتها.',
          trOwn: true,
          parts: [
            {
              q: 'Write True or False:',
              steps: [
                { q: 'There were 50 doctors on the plane.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 45 (نص الاستماع، الدليل ص 68): "there were 15 doctors on it".', tr: 'كان هناك 50 طبيبًا على متن الطائرة.' },
                { q: 'The doctors thought Mrs. Tyler had died on the plane.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 45: "At one moment they thought she had died".', tr: 'ظن الأطباء أن السيدة تايلر قد ماتت على متن الطائرة.' },
                { q: 'The doctors were travelling to the U.S.A for a medical conference.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 45: "They were travelling to the U.S.A for a medical conference."', tr: 'كان الأطباء مسافرين إلى الولايات المتحدة الأمريكية لحضور مؤتمر طبي.' },
                { q: 'Mrs. Tyler had been at hospital for one month.', choices: ['True', 'False'], answer: 1, mark: 10, why: 'كتاب الطالب ص 45: "After she had been at hospital for few days, she was able to go to her daughter\'s wedding."', tr: 'بقيت السيدة تايلر في المستشفى لمدة شهر واحد.' },
                { q: 'Mrs. Tyler was able to go to her daughter\'s wedding.', choices: ['True', 'False'], answer: 0, mark: 10, why: 'كتاب الطالب ص 45: "she was able to go to her daughter\'s wedding."', tr: 'تمكنت السيدة تايلر من الذهاب إلى حفل زفاف ابنتها.' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── C: Choose a, b, c or d ─────────────
    {
      q: 3,
      title: '',
      page: '44',
      hint: '',
      items: [
        // official past-paper items
        { kind: 'mcq', page: 34, mark: 5, exam: { year: 2022 }, q: 'I felt better after I …… the medicine.', options: ['have taken', 'was taking', 'had taken', 'take'], answer: 2, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "I felt a little better after I had taken the medicine." — أخد الدوا صار أول، فبالماضي التام had + v3.', tr: 'شعرت بتحسن بعد أن تناولت الدواء.' },
        { kind: 'mcq', page: 34, mark: 5, exam: { year: 2022, q: 'استثنائية' }, q: 'By the time Tom……, I had finished my work.', options: ['has come', 'came', 'comes', 'is coming'], answer: 1, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "By the time mom came, I had prepared dinner." — الحدث الأول بالماضي التام، والتاني (بعد by the time) بالماضي البسيط came.', tr: 'عندما جاء توم، كنت قد أنهيت عملي.' },
        { kind: 'mcq', page: 34, mark: 5, exam: { year: 2023 }, q: 'By the time we arrived, the match……', options: ['starts', 'is starting', 'had started', 'started'], answer: 2, why: 'كتاب الأنشطة ص 34: "Karen had already left by the time Sally got there." — "We use the past perfect to show which of the two past events happened first": الماتش بلّش قبل ما نوصل، فـ had started.', tr: 'عندما وصلنا، كانت المباراة قد بدأت.' },
        { kind: 'mcq', page: 45, mark: 5, exam: { year: 2024 }, q: 'The word which has a different vowel sound is……', options: ['wait', 'hate', 'bet', 'shake'], answer: 2, why: 'كتاب الطالب ص 44 – 45 (الدليل ص 44): wait (ص 44) و hate و shake فيها /ei/؛ "Not /ei/: sheep, bet, key" — فـ bet مختلفة.' },
        // vocabulary (TB)
        { kind: 'mcq', page: 44, mark: 5, q: 'A large mass of ice floating in the sea is ……', options: ['an iceberg', 'a lifeboat', 'a haystack', 'a survivor'], answer: 0, why: 'كتاب الطالب ص 44: "iceberg: a large mass of ice floating in the sea".', tr: 'معنى الكلمة iceberg: كتلة كبيرة من الجليد تطفو في البحر (جبل جليدي).' },
        { kind: 'mcq', page: 44, mark: 5, q: 'A small boat to save people on board if the ship sinks is ……', options: ['a lifeboat', 'an iceberg', 'a yacht', 'a truck'], answer: 0, why: 'كتاب الطالب ص 44: "lifeboat: a small boat to save people on board if the ship sinks".', tr: 'معنى الكلمة lifeboat: قارب صغير لإنقاذ الأشخاص على متن السفينة إذا غرقت (قارب نجاة).' },
        { kind: 'mcq', page: 44, mark: 5, q: 'A person who continues to live after danger is ……', options: ['a survivor', 'a passenger', 'a cardiologist', 'a sailor'], answer: 0, why: 'كتاب الطالب ص 44: "survivor: a person who continues to live after danger".', tr: 'معنى الكلمة survivor: شخص يستمر في العيش بعد الخطر (ناجٍ).' },
        { kind: 'mcq', page: 44, mark: 5, q: 'To go down below the surface or towards the bottom of a liquid means to ……', options: ['sink', 'supply', 'skid', 'barrel'], answer: 0, why: 'كتاب الطالب ص 44: "to sink: to go down below the surface or towards the bottom of a liquid or soft substance".', tr: 'معنى الكلمة sink: أن ينزل تحت السطح أو نحو قاع سائل (يغرق).' },
        { kind: 'mcq', page: 44, mark: 5, q: 'They had …… lifeboats for only half the people.', options: ['supplied', 'sunk', 'skidded', 'plummeted'], answer: 0, why: 'كتاب الطالب ص 43 – 44: "they had supplied lifeboats for only half the people"؛ "to supply: to provide".', tr: 'كانوا قد وفّروا قوارب النجاة لنصف الأشخاص فقط.' },
        // vocabulary (WB key words)
        { kind: 'mcq', page: 32, mark: 5, q: 'The bus …… on the road and fell into a river.', options: ['skidded', 'supplied', 'cooked up', 'boarded'], answer: 0, why: 'كتاب الأنشطة ص 32: "The bus skidded on the road and fell into a river"؛ "to skid: to suddenly move smoothly sideways or forwards in an uncontrolled way".', tr: 'انزلقت الحافلة على الطريق وسقطت في نهر.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'To fall suddenly and quickly from a high level or position means to ……', options: ['plummet', 'barrel', 'supply', 'survive'], answer: 0, why: 'كتاب الأنشطة ص 32: "to plummet: to fall suddenly and quickly from a high level or position".', tr: 'معنى الكلمة plummet: أن يسقط فجأة وبسرعة من مستوى أو موقع عالٍ (يهوي).' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Selak swam to the shore by …… luck.', options: ['sheer', 'humble', 'relative', 'proud'], answer: 0, why: 'كتاب الأنشطة ص 32: "by sheer luck Selak swam to the shore"؛ "sheer: complete".', tr: 'سبح سيلاك إلى الشاطئ بمحض الحظ.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'A large pile of hay is ……', options: ['a haystack', 'an iceberg', 'a lifeboat', 'a shore'], answer: 0, why: 'كتاب الأنشطة ص 32: "haystack: a large pile of hay".', tr: 'معنى الكلمة haystack: كومة كبيرة من القش (كومة قش).' },
        { kind: 'mcq', page: 32, mark: 5, q: 'To invent something, especially to make somebody believe something that is not true means to ……', options: ['cook up', 'sink', 'skid', 'plummet'], answer: 0, why: 'كتاب الأنشطة ص 32: "to cook up: to invent something, especially to make somebody believe something that is not true".', tr: 'معنى الكلمة cook up: أن يختلق شيئًا، خاصة ليجعل شخصًا يصدق شيئًا غير صحيح (يختلق).' },
        { kind: 'mcq', page: 33, mark: 5, q: 'The opposite of "proud" is ……', options: ['humble', 'lucky', 'safe', 'remarkable'], answer: 0, why: 'كتاب الأنشطة ص 33 (الدليل ص 46): "proud ↔ humble"؛ "humble: low in social status/ unimportant" (ص 32).', tr: 'عكس كلمة "proud" (متكبّر) هو "humble" (متواضع).' },
        { kind: 'mcq', page: 33, mark: 5, q: 'He led a …… unremarkable life as a music teacher.', options: ['relatively', 'relative', 'relation', 'relate'], answer: 0, why: 'كتاب الأنشطة ص 32 – 33: "He led a relatively unremarkable life"؛ relative (adjective) → relatively (adverb) — بعد الفعل وقبل الصفة منحط ظرف.', tr: 'عاش حياة عادية نسبيًا كمدرس موسيقى.' },
        // grammar: past perfect
        { kind: 'mcq', page: 43, mark: 5, q: 'The Titanic was the largest ship that …… on the sea.', options: ['had ever travelled', 'has ever travelled', 'ever travels', 'will ever travel'], answer: 0, why: 'كتاب الطالب ص 43 – 44: "The Titanic was the largest ship that had ever travelled on the sea." — الماضي التام (had + v3) لشي صار قبل حدث ماضي.', tr: 'كانت التيتانيك أكبر سفينة سافرت في البحر على الإطلاق.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'I …… the matter with my teacher before I told my father.', options: ['had discussed', 'discuss', 'have discussed', 'am discussing'], answer: 0, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "I had discussed the matter with my teacher before I told my father." — الحدث الأول بالماضي التام.', tr: 'كنت قد ناقشت الأمر مع معلمي قبل أن أخبر والدي.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'The lesson …… when we arrived.', options: ['had already begun', 'has already begun', 'already begins', 'is beginning'], answer: 0, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "The lesson had already begun when we arrived."', tr: 'كان الدرس قد بدأ بالفعل عندما وصلنا.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'I …… snow until I went to Canada.', options: ['had never seen', 'have never seen', 'never see', 'will never see'], answer: 0, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "I had never seen snow until I went to Canada."', tr: 'لم أكن قد رأيت الثلج أبدًا حتى ذهبت إلى كندا.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'By the time mom ……, I had prepared dinner.', options: ['came', 'comes', 'will come', 'is coming'], answer: 0, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "By the time mom came, I had prepared dinner." — الحدث التاني بالماضي البسيط.', tr: 'عندما جاءت أمي، كنت قد حضّرت العشاء.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'Dinosaurs …… extinct by the time humankind first appeared.', options: ['had become', 'have become', 'become', 'are becoming'], answer: 0, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "Dinosaurs had become extinct by the time humankind first appeared."', tr: 'كانت الديناصورات قد انقرضت عندما ظهر الإنسان لأول مرة.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'Karen had already left by the time Sally …… there.', options: ['got', 'gets', 'has got', 'will get'], answer: 0, why: 'كتاب الأنشطة ص 34: "Karen had already left by the time Sally got there." — الحدث الأول بالماضي التام والتاني بالماضي البسيط.', tr: 'كانت كارين قد غادرت بالفعل عندما وصلت سالي إلى هناك.' },
        // sounds /ei/
        { kind: 'mcq', page: 45, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['sheep', 'gaze', 'shape', 'sail'], answer: 0, why: 'كتاب الطالب ص 45 (الدليل ص 44): gaze, shape, sail فيها /ei/، و sheep لا.' },
        { kind: 'mcq', page: 45, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['hate', 'day', 'bet', 'James'], answer: 2, why: 'كتاب الطالب ص 45 (الدليل ص 44): hate, day, James فيها /ei/، و bet لا.' },
        { kind: 'mcq', page: 45, mark: 5, q: 'The word which has a different vowel sound is ……', options: ['shake', 'ape', 'bate', 'key'], answer: 3, why: 'كتاب الطالب ص 45 (الدليل ص 44): shake, ape, bate فيها /ei/، و key لا.' },
        { kind: 'mcq', page: 44, mark: 5, q: 'The word which has the /ei/ sound is ……', options: ['weight', 'sheep', 'bet', 'key'], answer: 0, why: 'كتاب الطالب ص 44: "Listen and repeat the /ei/ sound: fail · bake · wait · weight …"؛ و sheep, bet, key مو /ei/ (ص 45).' },
        // prepositions
        { kind: 'mcq', page: 43, mark: 5, q: 'The Titanic hit an iceberg on its first trip …… the Atlantic.', options: ['across', 'under', 'into', 'off'], answer: 0, why: 'كتاب الطالب ص 43: "on its first trip across the Atlantic".', tr: 'اصطدمت التيتانيك بجبل جليدي في أول رحلة لها عبر المحيط الأطلسي.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Frane Selak was born …… Croatia in 1929.', options: ['in', 'on', 'at', 'to'], answer: 0, why: 'كتاب الأنشطة ص 32: "Frane Selak was born in Croatia in 1929."', tr: 'ولد فران سيلاك في كرواتيا عام 1929.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Selak managed to hold …… a tree.', options: ['onto', 'at', 'for', 'off'], answer: 0, why: 'كتاب الأنشطة ص 32: "he managed to hold onto a tree".', tr: 'تمكن سيلاك من التمسك بشجرة.' },
        // irregular verbs
        { kind: 'mcq', page: 43, mark: 5, q: 'The ship had already received 6 ice warnings when it …… the iceberg.', options: ['struck', 'striked', 'stricken', 'strike'], answer: 0, why: 'كتاب الطالب ص 43: "when it struck the iceberg" — strike – struck – struck.', tr: 'كانت السفينة قد تلقت بالفعل 6 تحذيرات من الجليد عندما اصطدمت بالجبل الجليدي.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Selak was …… out of the plane\'s door.', options: ['blown', 'blowed', 'blew', 'blow'], answer: 0, why: 'كتاب الأنشطة ص 32: "he was blown out of its door" — blow – blew – blown.', tr: 'قُذف سيلاك من باب الطائرة.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'With the lottery money, Selak …… a luxurious home.', options: ['bought', 'buyed', 'brought', 'buys'], answer: 0, why: 'كتاب الأنشطة ص 32: "With this, he bought a luxurious home." — buy – bought – bought.', tr: 'بأموال اليانصيب، اشترى سيلاك منزلًا فخمًا.' },
        // word order (unit writing)
        { kind: 'mcq', page: 46, mark: 5, q: 'You will have to write ……', options: ['this drill twice', 'twice this drill', 'this twice drill', 'drill this twice'], answer: 0, why: 'كتاب الطالب ص 46 (الدليل ص 44 – 45): "You will have to write this drill twice." — ترتيب الجملة: Subject / Verb / Object / the rest of the sentence.', tr: 'سيكون عليك أن تكتب هذا التدريب مرتين.' },
      ],
    },

    // ───────────── D: Ask about the underlined words ─────────────
    {
      q: 4,
      title: '',
      page: '43',
      hint: 'الكلمات بين [ ] هي المسطّر تحتها.',
      items: [
        { kind: 'recall', ask: 'answer', page: 43, mark: 10, q: 'Rami: ……………\nSami: The Titanic hit an iceberg [in 1912].', points: [P('When did the Titanic hit an iceberg?', 'when did the titanic hit an iceberg', 'when did it hit an iceberg', 'when did the titanic hit')], why: 'كتاب الطالب ص 43: "In 1912, the "Titanic" hit an iceberg" — الزمن ← When، والماضي البسيط ← did + hit.', tr: 'اصطدمت التيتانيك بجبل جليدي في عام 1912. ← متى اصطدمت التيتانيك بجبل جليدي؟' },
        { kind: 'recall', ask: 'answer', page: 43, mark: 10, q: 'Rami: ……………\nSami: It was carrying [2207] people.', points: [P('How many people was it carrying?', 'how many people was it carrying', 'how many people was the titanic carrying')], why: 'كتاب الطالب ص 43: "It was carrying 2207 people" — العدد ← How many.', tr: 'كانت تحمل 2207 شخصًا. ← كم شخصًا كانت تحمل؟' },
        { kind: 'recall', ask: 'answer', page: 43, mark: 10, q: 'Rami: ……………\nSami: Some of the survivors had been in the icy water [for hours] when they were saved.', points: [P('How long had some of the survivors been in the icy water?', 'how long had some of the survivors been in the icy water', 'how long had the survivors been in the icy water', 'how long had they been in the icy water')], why: 'كتاب الطالب ص 43: "Some of the survivors had been in the icy water for hours" — المدة ← How long، والماضي التام ← had + الفاعل + v3.', tr: 'كان بعض الناجين في المياه الجليدية لساعات عندما تم إنقاذهم. ← كم من الوقت بقي بعض الناجين في المياه الجليدية؟' },
        { kind: 'recall', ask: 'answer', page: 43, mark: 10, q: 'Rami: ……………\nSami: The ship had already received [6] ice warnings on its radio.', points: [P('How many ice warnings had the ship received?', 'how many ice warnings had the ship received', 'how many warnings had the ship received', 'how many ice warnings had it received')], why: 'كتاب الطالب ص 43: "The ship had already received 6 ice warnings on its radio".', tr: 'كانت السفينة قد تلقت بالفعل 6 تحذيرات من الجليد على الراديو الخاص بها. ← كم تحذيرًا من الجليد كانت السفينة قد تلقت؟' },
        { kind: 'recall', ask: 'answer', page: 32, mark: 10, q: 'Rami: ……………\nSami: Frane Selak was born [in Croatia].', points: [P('Where was Frane Selak born?', 'where was frane selak born', 'where was selak born', 'where was he born')], why: 'كتاب الأنشطة ص 32: "Frane Selak was born in Croatia in 1929." — المكان ← Where.', tr: 'ولد فران سيلاك في كرواتيا. ← أين ولد فران سيلاك؟' },
        { kind: 'recall', ask: 'answer', page: 32, mark: 10, q: 'Rami: ……………\nSami: [Selak] won the lottery in Croatia.', points: [P('Who won the lottery in Croatia?', 'who won the lottery in croatia', 'who won the lottery')], why: 'كتاب الأنشطة ص 32: "Selak won the lottery in Croatia" — السؤال عن الفاعل ← Who بلا did.', tr: 'فاز سيلاك باليانصيب في كرواتيا. ← من فاز باليانصيب في كرواتيا؟' },
        { kind: 'recall', ask: 'answer', page: 32, mark: 10, q: 'Rami: ……………\nSami: Selak sold his luxurious home [in 2010].', points: [P('When did Selak sell his luxurious home?', 'when did selak sell his luxurious home', 'when did selak sell his home', 'when did he sell his home', 'when did he sell his luxurious home')], why: 'كتاب الأنشطة ص 32: "sold it in 2010" — When + did + الفعل بالمصدر (sell).', tr: 'باع سيلاك منزله الفخم في عام 2010. ← متى باع سيلاك منزله الفخم؟' },
        { kind: 'recall', ask: 'answer', page: 34, mark: 10, q: 'Rami: ……………\nSami: Maram had been [a newspaper reporter] before she became an ambassador.', points: [P('What had Maram been before she became an ambassador?', 'what had maram been before she became an ambassador', 'what had maram been', 'what had she been before she became an ambassador')], why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "Maram had been a newspaper reporter before she became an ambassador."', tr: 'كانت مرام صحفية في جريدة قبل أن تصبح سفيرة. ← ماذا كانت مرام قبل أن تصبح سفيرة؟' },
        { kind: 'recall', ask: 'answer', page: 34, mark: 10, q: 'Rami: ……………\nSami: [Yes], the lesson had already begun when we arrived.', points: [P('Had the lesson already begun when you arrived?', 'had the lesson already begun', 'had the lesson begun')], why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "The lesson had already begun when we arrived." — Yes/No ← منبلّش بـ Had، و we ← you.', tr: 'نعم، كان الدرس قد بدأ بالفعل عندما وصلنا. ← هل كان الدرس قد بدأ بالفعل عندما وصلتم؟' },
        { kind: 'recall', ask: 'answer', page: 35, mark: 10, q: 'Rami: ……………\nSami: Athletes eat again [every 3-4 hours].', points: [P('How often do athletes eat?', 'how often do athletes eat', 'how often do they eat')], why: 'كتاب الأنشطة ص 35 (نص الاستماع، الدليل ص 77): "they eat again every 3-4 hours" — التكرار ← How often.', tr: 'يأكل الرياضيون مرة أخرى كل 3-4 ساعات. ← كم مرة يأكل الرياضيون؟' },
      ],
    },

    // ───────────── E: Choose the wrong part ─────────────
    {
      q: 5,
      title: '',
      page: '43',
      hint: '',
      items: [
        { kind: 'mcq', page: 43, mark: 5, q: 'The Titanic (a) was the (b) larger ship that (c) had ever travelled (d) on the sea.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 43: "The Titanic was the largest ship that had ever travelled on the sea." — الصح largest (تفضيل مطلق بعد the).', tr: 'كانت التيتانيك أكبر سفينة سافرت في البحر على الإطلاق.' },
        { kind: 'mcq', page: 43, mark: 5, q: 'Nobody (a) had (b) believe that (c) the Titanic (d) could sink.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الطالب ص 43: "Nobody had believed that the Titanic could sink." — بعد had منحط التصريف التالت believed.', tr: 'لم يصدق أحد أن التيتانيك يمكن أن تغرق.' },
        { kind: 'mcq', page: 43, mark: 5, q: 'The ship had already (a) receive 6 ice warnings (b) on its radio (c) when it (d) struck the iceberg.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الطالب ص 43: "The ship had already received 6 ice warnings on its radio when it struck the iceberg." — الصح received.', tr: 'كانت السفينة قد تلقت بالفعل 6 تحذيرات من الجليد على الراديو الخاص بها عندما اصطدمت بالجبل الجليدي.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'When I arrived home, my son (a) has already (b) made (c) an enormous (d) carrot cake.', options: ['a', 'b', 'c', 'd'], answer: 0, why: 'كتاب الأنشطة ص 34: "When I arrived home, my son had already made an enormous carrot cake." — الحدث الأول بالماضي التام had، مو has.', tr: 'عندما وصلت إلى المنزل، كان ابني قد صنع بالفعل كعكة جزر ضخمة.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'After the guests (a) had left, I (b) go (c) to (d) bed.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 34: "After the guests had left, I went to bed." — الحدث التاني بالماضي البسيط went.', tr: 'بعد أن غادر الضيوف، ذهبت إلى السرير.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Frane Selak (a) was born (b) on Croatia (c) in (d) 1929.', options: ['a', 'b', 'c', 'd'], answer: 1, why: 'كتاب الأنشطة ص 32: "Frane Selak was born in Croatia in 1929." — مع البلد منستخدم in.', tr: 'ولد فران سيلاك في كرواتيا عام 1929.' },
        { kind: 'mcq', page: 32, mark: 5, q: 'Selak swam (a) to the shore (b) with only (c) a (d) little cuts and bruises.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الأنشطة ص 32: "Selak swam to the shore with only a few cuts and bruises." — مع الجمع المعدود few، مو little.', tr: 'سبح سيلاك إلى الشاطئ ببعض الجروح والكدمات فقط.' },
        { kind: 'mcq', page: 34, mark: 5, q: 'Dinosaurs (a) had become extinct (b) by the time (c) humankind first (d) appears.', options: ['a', 'b', 'c', 'd'], answer: 3, why: 'كتاب الأنشطة ص 34 (الدليل ص 46): "Dinosaurs had become extinct by the time humankind first appeared." — الصح appeared (ماضي بسيط).', tr: 'كانت الديناصورات قد انقرضت عندما ظهر الإنسان لأول مرة.' },
      ],
    },

    // ───────────── F: Write a paragraph ─────────────
    {
      q: 6,
      title: '',
      page: '36',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 36,
          mark: 40,
          need: 3,
          q: 'Many species of animals are in danger.\n- In your opinion, what are the ways we can adopt to protect animals on the edge of extinction?',
          tr: 'العديد من أنواع الحيوانات في خطر. برأيك، ما الطرق التي يمكننا اتباعها لحماية الحيوانات المهددة بالانقراض؟',
          points: [
            P('Many species of animals are in danger, so we must protect them.', 'protect them', 'in danger', 'must protect'),
            P('We can create safe places where they can live without fear.', 'safe places', 'without fear'),
            P('Governments should stop illegal hunting and control pollution.', 'illegal hunting', 'stop hunting', 'pollution'),
            P('People can help by saving water, planting trees, and keeping the environment clean.', 'planting trees', 'saving water', 'environment clean'),
            P('In my opinion, teaching children to respect animals is one of the best ways to protect them.', 'respect animals', 'teaching children'),
          ],
          why: 'كتاب الأنشطة ص 36: "Many species of animals are in danger. In your opinion, what are the ways we can adopt to protect animals on the edge of extinction?" (الدليل ص 46: Answers vary). انتبه لترتيب الجملة: Subject / Verb / Object / the rest of the sentence.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 42,
          mark: 40,
          need: 3,
          q: 'A dangerous experience that happened to you, you heard about, or watched in a film.\n- What happened?\n- How did you feel?\n- How did it end?',
          tr: 'تجربة خطيرة حدثت لك، أو سمعت عنها، أو شاهدتها في فيلم: ماذا حدث؟ بماذا شعرت؟ كيف انتهت؟',
          points: [
            P('I watched a film about the Titanic, the largest ship that had ever travelled on the sea.', 'titanic', 'watched a film'),
            P('In 1912, it hit an iceberg on its first trip across the Atlantic.', 'hit an iceberg', 'iceberg'),
            P('There were not enough lifeboats, and 1502 people had lost their lives.', 'lifeboats', 'lost their lives'),
            P('I felt very sad and afraid when I watched the ship sink.', 'felt sad', 'afraid', 'sad'),
            P('A tragedy like this should never happen again.', 'never happen again', 'tragedy'),
          ],
          why: 'كتاب الطالب ص 42 (Speaking 2): "Speak about a dangerous experience that happened to you, you heard about, or watched in a film." (الدليل ص 44: Students\' own answers). الفقرة النموذجية مبنية على نص Titanic ص 43.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 32,
          mark: 40,
          need: 3,
          q: 'Do you think that you are a lucky person?\n- Are you lucky?\n- Why?',
          tr: 'هل تعتقد أنك شخص محظوظ؟ هل أنت محظوظ؟ لماذا؟',
          points: [
            P('I think that I am a lucky person.', 'lucky person', 'i am lucky'),
            P('I have a kind family and good friends who help me.', 'family', 'friends'),
            P('Last year I had a bad accident on my way to school, but I survived with only a few cuts and bruises.', 'accident', 'survived', 'cuts and bruises'),
            P('I am healthy and I can go to school every day.', 'healthy', 'school'),
            P('I thank God for everything I have.', 'thank god', 'everything'),
          ],
          why: 'كتاب الأنشطة ص 32 (Speaking): "Do you think that you are a lucky person? Why?" (الدليل ص 46: Students\' own answers). الفقرة نموذج مقترح.',
        },
      ],
    },
  ],
}
