import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 2 «Je suis solidaire»، الدرس 1: Compréhension et vocabulaire، الكتاب ص 19 – 25
// (+ Goûter à la lecture ص 31 وكتاب الأنشطة ص 12 – 13). المرجع: research/french-grade9/notes/u-2.md
// الأقسام = أجزاء الورقة: 1 I-A صح/غلط، 2 I-B المعنى المناسب (من مربعات Vocabulaire)، 3 I-C أسئلة مفتوحة عن النص.
// النصوص منقولة حرفياً من الكتاب: مقابلة Clément (ص 90)، www.benevolespartout.com (ص 24)، مقابلة Michel (الأنشطة ص 47)،
// «Vivons ensemble !» (الأنشطة ص 13)، قصيدة «Au pays des gorilles» (ص 31).
// تمرين الأنشطة 3a «Ce texte est un article» ما بنينا عليه سؤال (محل جدل، انظر الملاحظات).

const CLEMENT =
  'Le journaliste : Bonjour, aujourd’hui on se retrouve au jardin public où il y a des jeunes bénévoles qui distribuent des repas aux enfants pauvres. Je vais parler à un bénévole. Bonjour Monsieur, pourriez-vous vous présenter ?\n' +
  'Clément : Bonjour, je m’appelle Clément, j’ai vingt ans. Je travaille comme volontaire dans l’association humanitaire nommée « Un pour tous ».\n' +
  'Le journaliste : Et quel est votre rôle ?\n' +
  'Clément : Je suis membre d’une équipe qui a comme mission d’aider les pauvres dans les quartiers et maintenant on est là pour distribuer des repas aux enfants pauvres.\n' +
  'Le journaliste : Vous avez d’autres missions à faire ?\n' +
  'Clément : Certainement, soutenir les sans domiciles fixes, leur offrir des repas afin de lutter contre la faim et aider à scolariser les enfants démunis. Le mois dernier, notre équipe a organisé un concert de musique pour collecter des fonds au profit des handicapés. En fait, je suis fier de notre travail !\n' +
  'Le journaliste : Bon courage Monsieur et je vous remercie.'

const CLEMENT_TR =
  'الصحفي: مرحباً، نلتقي اليوم في الحديقة العامة حيث يوجد شباب متطوعون يوزّعون الوجبات على الأطفال الفقراء. سأتحدث إلى أحد المتطوعين. مرحباً سيدي، هل يمكنك أن تعرّفنا بنفسك؟\n' +
  'كليمان: مرحباً، اسمي كليمان، عمري عشرون عاماً. أعمل متطوعاً في الجمعية الإنسانية المسمّاة «واحد للجميع».\n' +
  'الصحفي: وما هو دورك؟\n' +
  'كليمان: أنا عضو في فريق مهمته مساعدة الفقراء في الأحياء، ونحن هنا الآن لتوزيع الوجبات على الأطفال الفقراء.\n' +
  'الصحفي: هل لديكم مهام أخرى تقومون بها؟\n' +
  'كليمان: بالتأكيد، دعم المشرّدين (من لا مسكن ثابتاً لهم)، وتقديم الوجبات لهم من أجل مكافحة الجوع، والمساعدة في إدخال الأطفال المحتاجين إلى المدرسة. في الشهر الماضي، نظّم فريقنا حفلاً موسيقياً لجمع الأموال لصالح ذوي الإعاقة. في الحقيقة، أنا فخور بعملنا!\n' +
  'الصحفي: بالتوفيق يا سيدي وأشكرك.'

const BENEVOLES =
  'www.benevolespartout.com\n' +
  'Des bénévoles partout dans le monde s’engagent chaque année dans des associations à but non lucratif. Certains présentent leurs témoignages :\n' +
  'Georgina, J’ai trente ans et je fais du bénévolat depuis l’âge de 20 ans. Chaque dimanche, je fais une collecte de fonds au profit des malades du cancer. Quelle satisfaction lorsque l’on vous remercie pour avoir apporté du réconfort, du soutien psychologique et un peu de joie !\n' +
  'Youssef, Je suis entré en tant que bénévole dans une association dans ma ville Damas depuis cinq ans. Mon rôle est de protéger et d’aider les personnes qui ont des difficultés sociales à trouver un emploi. J’en suis très heureux !\n' +
  'François, Je suis membre dans une association caritative et je suis fier d’être bénévole, c’est bien, surtout quand on est médecin. Ce qui m’intéresse, c’est d’aider les orphelins et les gens pauvres qui ont des difficultés sanitaires.\n' +
  'Marine, Je cherchais sur Internet une organisation avec laquelle je peux travailler comme volontaire ! Et me voilà, je passe des moments précieux auprès des enfants défavorisés et je leur apprends à lire et à écrire. Pour moi, améliorer la vie des autres est une source de bonheur !'

const BENEVOLES_TR =
  'www.benevolespartout.com (متطوعون في كل مكان)\n' +
  'يلتزم متطوعون في كل أنحاء العالم كل عام بالعمل في جمعيات غير ربحية. بعضهم يقدّم شهاداته:\n' +
  'جورجينا: عمري ثلاثون عاماً وأقوم بالعمل التطوعي منذ سن العشرين. كل يوم أحد أقوم بجمع الأموال لصالح مرضى السرطان. يا له من رضا عندما يشكرك الناس لأنك قدّمت لهم المواساة والدعم النفسي وقليلاً من الفرح!\n' +
  'يوسف: دخلت كمتطوع في جمعية في مدينتي دمشق منذ خمس سنوات. دوري هو حماية ومساعدة الأشخاص الذين لديهم صعوبات اجتماعية في إيجاد عمل. أنا سعيد جداً بذلك!\n' +
  'فرانسوا: أنا عضو في جمعية خيرية وأنا فخور بأنني متطوع، هذا جيد، خصوصاً عندما يكون المرء طبيباً. ما يهمّني هو مساعدة الأيتام والناس الفقراء الذين لديهم صعوبات صحية.\n' +
  'مارين: كنت أبحث على الإنترنت عن منظمة أستطيع أن أعمل معها كمتطوعة! وها أنا ذا، أقضي لحظات ثمينة مع الأطفال المحرومين وأعلّمهم القراءة والكتابة. بالنسبة لي، تحسين حياة الآخرين مصدر للسعادة!'

const MICHEL =
  'Le présentateur : Chers auditeurs de Radio FM, notre invité M. Michel, bénévole dans une association humanitaire, bonjour monsieur, pour quelle association travaillez-vous ?\n' +
  'Michel : Bonjour, je fais partie de l’association « Agir ensemble ».\n' +
  'Le présentateur : Quelles sont les activités de cette association ?\n' +
  'Michel : Elle organise plusieurs activités : Faire des collectes de vêtements et de fonds pour aider les enfants démunis et les malades de cancer.\n' +
  'Le présentateur : Avez-vous participé à toutes ces activités ?\n' +
  'Michel : En fait, j’ai participé à une collecte de vêtements pour les enfants démunis et à une collecte de fonds au profit des malades de cancer.\n' +
  'Le présentateur : Qui offre des fonds à votre association ?\n' +
  'Michel : plusieurs donneurs dans le monde.\n' +
  'Le présentateur : Merci et bon courage.'

const MICHEL_TR =
  'المقدّم: أعزاءنا مستمعي إذاعة FM، ضيفنا السيد ميشيل، متطوع في جمعية إنسانية، مرحباً سيدي، لأي جمعية تعمل؟\n' +
  'ميشيل: مرحباً، أنا جزء من جمعية «لنعمل معاً».\n' +
  'المقدّم: ما هي نشاطات هذه الجمعية؟\n' +
  'ميشيل: إنها تنظّم عدة نشاطات: القيام بحملات جمع ملابس وأموال لمساعدة الأطفال المحتاجين ومرضى السرطان.\n' +
  'المقدّم: هل شاركت في كل هذه النشاطات؟\n' +
  'ميشيل: في الحقيقة، شاركت في جمع ملابس للأطفال المحتاجين وفي جمع أموال لصالح مرضى السرطان.\n' +
  'المقدّم: من يقدّم الأموال لجمعيتكم؟\n' +
  'ميشيل: متبرّعون كثيرون في العالم.\n' +
  'المقدّم: شكراً وبالتوفيق.'

const APE =
  'Vivons ensemble !\n' +
  '« A.P.E » est une association non lucrative créée en 1998. Son objectif est de s’intéresser aux enfants qui ont besoin d’aide. Depuis plusieurs années, elle a mis un programme afin de protéger les orphelins pauvres et d’améliorer leur avenir !\n' +
  'Ce programme leur donne un soin médical et une vie scolaire normale. Chaque orphelin reçoit tout le matériel scolaire nécessaire et même un cadeau en fin d’année et pendant les fêtes. L’association leur offre aussi l’occasion de participer à des fêtes sociales et à des camps d’été où ils font des activités sportives, des balades, etc. En plus, au début de chaque mois, un groupe de bénévoles de l’association rend visite à ces orphelins pour leur donner un soutien psychologique ; parler de leurs problèmes et de leurs besoins, jouer avec eux, faire des pique-niques et faire des courses.\n' +
  'Chers jeunes, si vous êtes intéressés, inscrivez-vous sur notre site.'

const APE_TR =
  'لنعِش معاً!\n' +
  '«A.P.E» جمعية غير ربحية أُسّست عام 1998. هدفها الاهتمام بالأطفال الذين يحتاجون إلى المساعدة. منذ عدة سنوات، وضعت برنامجاً من أجل حماية الأيتام الفقراء وتحسين مستقبلهم!\n' +
  'يقدّم لهم هذا البرنامج رعاية طبية وحياة مدرسية طبيعية. يتلقى كل يتيم كل اللوازم المدرسية الضرورية وحتى هدية في نهاية العام وخلال الأعياد. وتمنحهم الجمعية أيضاً فرصة المشاركة في حفلات اجتماعية وفي مخيمات صيفية يمارسون فيها نشاطات رياضية ونزهات وغيرها. إضافة إلى ذلك، في بداية كل شهر، تزور مجموعة من متطوعي الجمعية هؤلاء الأيتام لتقديم الدعم النفسي لهم؛ والتحدث عن مشكلاتهم واحتياجاتهم، واللعب معهم، والقيام بنزهات والتسوّق.\n' +
  'أيها الشباب الأعزاء، إن كنتم مهتمين، سجّلوا في موقعنا.'

const GORILLES =
  'Au pays des gorilles,\nIl y a une petite fille\nQui cherche sa famille.\n' +
  'Au pays des gorilles,\nLa petite fille gentille\nS’est tordue la cheville.\n' +
  'Au pays des gorilles,\nAvec quelques brindilles,\nElle s’est fait des béquilles.\n' +
  'Au pays des gorilles,\nPas plus vite qu’une chenille,\nElle rejoint sa famille.\n' +
  'Auteur : Bruno Basset'

const GORILLES_TR =
  'في بلاد الغوريلا،\nهناك فتاة صغيرة\nتبحث عن عائلتها.\n' +
  'في بلاد الغوريلا،\nالفتاة الصغيرة اللطيفة\nالتوى كاحلها.\n' +
  'في بلاد الغوريلا،\nببعض الأغصان الصغيرة،\nصنعت لنفسها عكّازات.\n' +
  'في بلاد الغوريلا،\nليس بأسرع من يرقة،\nتعود إلى عائلتها.\n' +
  'المؤلف: برونو باسيه'

const VF = 'Répondez par « Vrai » ou « Faux » :'
const SENS = 'Choisissez, d’après le texte, le sens convenable :'
const TF = ['Vrai', 'Faux']

export const fr_2_1: LessonContent = {
  id: 'fr-2-1',
  title: 'Compréhension et vocabulaire',
  pages: '19 – 25',
  unitKey: 'fr-2',
  rules: { page: '20', lines: [] },
  sections: [
    // ───────────── I-A: صح أو غلط ─────────────
    {
      q: 1,
      title: '',
      page: '20 – 25',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 20,
          why: 'الكتاب ص 90: نص الاستماع «Entrevue avec Clément, bénévole» (تمارين الكتاب ص 20 – 21).',
          q: CLEMENT,
          tr: CLEMENT_TR,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Dans ce document, il s’agit d’une entrevue.', choices: TF, answer: 0, mark: 10, tr: 'في هذه الوثيقة، يتعلق الأمر بمقابلة.', why: 'الكتاب ص 20 (B1): « Tu entends … une entrevue » — صحفي بيسأل وكليمان بيجاوب.' },
                { q: 'Clément distribue tout seul les repas.', choices: TF, answer: 1, mark: 10, tr: 'كليمان يوزّع الوجبات وحده.', why: 'الكتاب ص 21 (C1): Faux — « Je suis membre d’une équipe qui a comme mission d’aider les pauvres ».' },
                { q: 'On distribue les repas à tous les habitants du quartier.', choices: TF, answer: 1, mark: 10, tr: 'توزَّع الوجبات على كل سكان الحي.', why: 'الكتاب ص 21 (C2): Faux — « on est là pour distribuer des repas aux enfants pauvres ».' },
                { q: '« Un pour tous » est le nom de l’association.', choices: TF, answer: 0, mark: 10, tr: '«واحد للجميع» هو اسم الجمعية.', why: 'الكتاب ص 21 (C3): Vrai — « l’association humanitaire nommée « Un pour tous » ».' },
                { q: 'Clément est satisfait de son travail.', choices: TF, answer: 0, mark: 10, tr: 'كليمان راضٍ عن عمله.', why: 'الكتاب ص 21 (C4): Vrai — « En fait, je suis fier de notre travail ! »' },
                { q: 'Le mois dernier, l’équipe a organisé un concert de musique au profit des malades.', choices: TF, answer: 1, mark: 10, tr: 'في الشهر الماضي، نظّم الفريق حفلاً موسيقياً لصالح المرضى.', why: 'الكتاب ص 90: Faux — « notre équipe a organisé un concert de musique pour collecter des fonds au profit des handicapés ».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          why: 'الكتاب ص 24: Compréhension de l’écrit «www.benevolespartout.com».',
          q: BENEVOLES,
          tr: BENEVOLES_TR,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Dans ce document, il s’agit des expériences personnelles.', choices: TF, answer: 0, mark: 10, tr: 'في هذه الوثيقة، يتعلق الأمر بتجارب شخصية.', why: 'الكتاب ص 25 (B1): الجواب b « des expériences personnelles » — « Certains présentent leurs témoignages ».' },
                { q: 'Ce texte est tiré d’un journal.', choices: TF, answer: 1, mark: 10, tr: 'هذا النص مأخوذ من جريدة.', why: 'الكتاب ص 25 (B2): Faux — النص من موقع إنترنت « www.benevolespartout.com ».' },
                { q: 'Les quatre personnes sont bénévoles.', choices: TF, answer: 0, mark: 10, tr: 'الأشخاص الأربعة متطوعون.', why: 'الكتاب ص 25 (C1): Vrai — « Des bénévoles partout dans le monde … Certains présentent leurs témoignages ».' },
                { q: 'Georgina travaille dans une association depuis cinq ans.', choices: TF, answer: 1, mark: 10, tr: 'تعمل جورجينا في جمعية منذ خمس سنوات.', why: 'الكتاب ص 25 (C3): Faux — « je fais du bénévolat depuis l’âge de 20 ans » (يوسف هو اللي «depuis cinq ans»).' },
                { q: 'François aide les personnes qui ont des difficultés sociales.', choices: TF, answer: 1, mark: 10, tr: 'يساعد فرانسوا الأشخاص الذين لديهم صعوبات اجتماعية.', why: 'الكتاب ص 25 (C4): Faux — « c’est d’aider les orphelins et les gens pauvres qui ont des difficultés sanitaires » (يوسف هو اللي بيساعد أصحاب الصعوبات الاجتماعية).' },
                { q: 'Ces personnes sont contentes de leur travail.', choices: TF, answer: 0, mark: 10, tr: 'هؤلاء الأشخاص راضون عن عملهم.', why: 'الكتاب ص 25 (C2): Vrai — « Quelle satisfaction », « J’en suis très heureux ! », « je suis fier d’être bénévole », « une source de bonheur ».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 12,
          why: 'كتاب الأنشطة ص 47: نص الاستماع (تمرين كتاب الأنشطة ص 12 رقم 1 و 2).',
          q: MICHEL,
          tr: MICHEL_TR,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Ce document est une interview.', choices: TF, answer: 0, mark: 10, tr: 'هذه الوثيقة مقابلة.', why: 'كتاب الأنشطة ص 12 (1-A): الجواب b « une interview » — المقدّم بيسأل ضيفه.' },
                { q: 'L’association « Agir ensemble » reçoit des fonds de plusieurs pays.', choices: TF, answer: 0, mark: 10, tr: 'تتلقى جمعية «لنعمل معاً» أموالاً من عدة بلدان.', why: 'كتاب الأنشطة ص 12 (2-a): Vrai — « plusieurs donneurs dans le monde ».' },
                { q: 'Les enfants démunis peuvent profiter des activités de l’association.', choices: TF, answer: 0, mark: 10, tr: 'يمكن للأطفال المحتاجين الاستفادة من نشاطات الجمعية.', why: 'كتاب الأنشطة ص 12 (2-b): Vrai — « pour aider les enfants démunis et les malades de cancer ».' },
                { q: 'La collecte de vêtements est faite pour aider les orphelins.', choices: TF, answer: 1, mark: 10, tr: 'جمع الملابس يتم لمساعدة الأيتام.', why: 'كتاب الأنشطة ص 12 (2-c): Faux — « une collecte de vêtements pour les enfants démunis ».' },
                { q: 'L’invité a participé à une seule collecte.', choices: TF, answer: 1, mark: 10, tr: 'شارك الضيف في حملة جمع واحدة فقط.', why: 'كتاب الأنشطة ص 12 (2-d): Faux — « j’ai participé à une collecte de vêtements … et à une collecte de fonds ».' },
                { q: 'La personne interrogée est un journaliste.', choices: TF, answer: 1, mark: 10, tr: 'الشخص الذي تُجرى معه المقابلة صحفي.', why: 'كتاب الأنشطة ص 12 (1-C): Faux — الجواب b « un volontaire »: « notre invité M. Michel, bénévole dans une association humanitaire ».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 13,
          why: 'كتاب الأنشطة ص 13: نص «Vivons ensemble !» (www.ape.com).',
          q: APE,
          tr: APE_TR,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Le thème principal de ce document est de présenter une association caritative.', choices: TF, answer: 0, mark: 10, tr: 'الموضوع الرئيسي لهذه الوثيقة هو تقديم جمعية خيرية.', why: 'كتاب الأنشطة ص 13 (3-b): Vrai — « « A.P.E » est une association non lucrative créée en 1998 ».' },
                { q: 'L’association APE a mis un programme pour améliorer la vie des orphelins.', choices: TF, answer: 0, mark: 10, tr: 'وضعت جمعية APE برنامجاً لتحسين حياة الأيتام.', why: 'كتاب الأنشطة ص 13 (3-c): Vrai — « elle a mis un programme afin de protéger les orphelins pauvres et d’améliorer leur avenir ».' },
                { q: 'L’association s’occupe des orphelins depuis un mois.', choices: TF, answer: 1, mark: 10, tr: 'تهتم الجمعية بالأيتام منذ شهر.', why: 'كتاب الأنشطة ص 13 (3-d): Faux — « Depuis plusieurs années, elle a mis un programme » (والجمعية « créée en 1998 »).' },
                { q: 'Selon le programme proposé, les orphelins participent à des activités sociales.', choices: TF, answer: 0, mark: 10, tr: 'حسب البرنامج المقترح، يشارك الأيتام في نشاطات اجتماعية.', why: 'كتاب الأنشطة ص 13 (3-e): Vrai — « l’occasion de participer à des fêtes sociales et à des camps d’été ».' },
                { q: 'Des gens de tous les âges peuvent participer aux activités de cette association.', choices: TF, answer: 1, mark: 10, tr: 'يمكن لأشخاص من كل الأعمار المشاركة في نشاطات هذه الجمعية.', why: 'كتاب الأنشطة ص 13 (3-f): Faux — الدعوة للشباب بس: « Chers jeunes, si vous êtes intéressés, inscrivez-vous sur notre site ».' },
                { q: 'Un groupe de bénévoles rend visite aux orphelins à la fin de chaque mois.', choices: TF, answer: 1, mark: 10, tr: 'تزور مجموعة من المتطوعين الأيتام في نهاية كل شهر.', why: 'كتاب الأنشطة ص 13: Faux — « au début de chaque mois, un groupe de bénévoles de l’association rend visite à ces orphelins ».' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── I-B: المعنى المناسب ─────────────
    {
      q: 2,
      title: '',
      page: '20 – 31',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 20,
          why: 'الكتاب ص 20: مربع Vocabulaire لنص الاستماع «Entrevue avec Clément, bénévole».',
          q: CLEMENT,
          tr: CLEMENT_TR,
          trOwn: true,
          parts: [
            {
              q: SENS,
              steps: [
                { q: 'Un bénévole = ……', choices: ['un volontaire', 'un journaliste', 'un malade', 'un habitant'], answer: 0, mark: 10, tr: 'متطوّع = ……', why: 'الكتاب ص 20 (Vocabulaire): « Un bénévole : qui aide les autres gratuitement, un volontaire ».' },
                { q: 'Afin de = ……', choices: ['malgré', 'pour', 'avant de', 'loin de'], answer: 1, mark: 10, tr: 'من أجل = ……', why: 'الكتاب ص 20 (Vocabulaire): « Afin de : pour ».' },
                { q: 'Les démunis = ……', choices: ['les plus riches', 'les bénévoles', 'les plus pauvres', 'les journalistes'], answer: 2, mark: 10, tr: 'المحتاجون = ……', why: 'الكتاب ص 20 (Vocabulaire): « Les démunis : les plus pauvres ».' },
                { q: 'Scolariser = ……', choices: ['quitter l’école', 'faire aller à l’école', 'construire une école', 'fermer l’école'], answer: 1, mark: 10, tr: 'يُدخل إلى المدرسة = ……', why: 'الكتاب ص 20 (Vocabulaire): « Scolariser : faire aller à l’école ».' },
                { q: 'Les fonds = ……', choices: ['les repas', 'les vêtements', 'les livres', 'l’argent'], answer: 3, mark: 10, tr: 'الأموال = ……', why: 'الكتاب ص 20 (Vocabulaire): « Les fonds : l’argent ».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 24,
          why: 'الكتاب ص 24: مربع Vocabulaire لنص «www.benevolespartout.com».',
          q: BENEVOLES,
          tr: BENEVOLES_TR,
          trOwn: true,
          parts: [
            {
              q: SENS,
              steps: [
                { q: 'S’engager = ……', choices: ['se mettre au service de', 'se reposer', 'se promener', 'se cacher'], answer: 0, mark: 10, tr: 'يلتزم (يتطوّع) = ……', why: 'الكتاب ص 24 (Vocabulaire 1): « S’engager : se mettre au service de ».' },
                { q: 'Non lucratif = ……', choices: ['qui cherche de l’argent', 'qui ne cherche pas de bénéfice', 'qui coûte cher', 'qui est payant'], answer: 1, mark: 10, tr: 'غير ربحي = ……', why: 'الكتاب ص 24 (Vocabulaire 2): « Non lucratif : qui ne cherche pas de bénéfice ».' },
                { q: 'Un réconfort = ……', choices: ['une maladie', 'un problème', 'aide, soutien', 'une fête'], answer: 2, mark: 10, tr: 'مواساة = ……', why: 'الكتاب ص 24 (Vocabulaire 3): « Un réconfort : aide, soutien ».' },
                { q: 'Défavorisé = ……', choices: ['riche', 'fier', 'content', 'démuni'], answer: 3, mark: 10, tr: 'محروم = ……', why: 'الكتاب ص 24 (Vocabulaire 4): « Défavorisé : démuni ».' },
                { q: 'Améliorer = ……', choices: ['changer en mieux', 'changer en pire', 'oublier', 'arrêter'], answer: 0, mark: 10, tr: 'يحسّن = ……', why: 'الكتاب ص 24 (Vocabulaire 5): « Améliorer : changer en mieux ».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 31,
          why: 'الكتاب ص 31: Goûter à la lecture «Au pays des gorilles» ومربع «Pour mieux comprendre».',
          q: GORILLES,
          tr: GORILLES_TR,
          trOwn: true,
          parts: [
            {
              q: SENS,
              steps: [
                { q: 'Se tordre = ……', choices: ['se lever', 'se plier', 'se laver', 'se coucher'], answer: 1, mark: 10, tr: 'يلتوي = ……', why: 'الكتاب ص 31 (Pour mieux comprendre): « Se tordre : se plier ».' },
                { q: 'Une brindille = ……', choices: ['une petite branche d’arbre', 'une grande maison', 'une petite fille', 'une fleur'], answer: 0, mark: 10, tr: 'غُصين = ……', why: 'الكتاب ص 31 (Pour mieux comprendre): « Brindille : petite branche d’arbre ».' },
                { q: 'Une béquille = ……', choices: ['une chaussure', 'une chenille', 'une canne, un bâton', 'une famille'], answer: 2, mark: 10, tr: 'عكّاز = ……', why: 'الكتاب ص 31 (Pour mieux comprendre): « Béquille : canne, bâton ».' },
                { q: 'La cheville = ……', choices: ['une partie de la main', 'attache située entre la jambe et le pied', 'une partie de la tête', 'le dos'], answer: 1, mark: 10, tr: 'الكاحل = ……', why: 'الكتاب ص 31 (Pour mieux comprendre): « La cheville : attache située entre la jambe et le pied ».' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── I-C: أسئلة عن النص ─────────────
    {
      q: 3,
      title: '',
      page: '20 – 31',
      hint: '',
      items: [
        {
          kind: 'case',
          page: 20,
          why: 'الكتاب ص 90 (نص الاستماع، تمارين ص 20 – 21): 1) «on se retrouve au jardin public où il y a des jeunes bénévoles qui distribuent des repas aux enfants pauvres». 2) «je m’appelle Clément, j’ai vingt ans». 3) «l’association humanitaire nommée « Un pour tous »». 4) «notre équipe a organisé un concert de musique pour collecter des fonds au profit des handicapés».',
          q: CLEMENT,
          tr: CLEMENT_TR,
          trOwn: true,
          parts: [
            { q: 'Où se retrouve le journaliste et que font les jeunes bénévoles ?', points: [P('Il se retrouve au jardin public où des jeunes bénévoles distribuent des repas aux enfants pauvres.', 'jardin public', 'repas')], mark: 20 },
            { q: 'Comment s’appelle le bénévole et quel âge a-t-il ?', points: [P('Il s’appelle Clément', 'clement'), P('il a vingt ans.', 'vingt', '20')], mark: 20 },
            { q: 'Quel est le nom de l’association de Clément ?', points: [P('L’association humanitaire s’appelle « Un pour tous ».', 'un pour tous')], mark: 20 },
            { q: 'Pourquoi l’équipe a-t-elle organisé un concert de musique le mois dernier ?', points: [P('Pour collecter des fonds au profit des handicapés.', 'fonds', 'handicapes')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 24,
          why: 'الكتاب ص 24: 1) Georgina: «Chaque dimanche, je fais une collecte de fonds au profit des malades du cancer». 2) Youssef: «dans une association dans ma ville Damas … Mon rôle est de protéger et d’aider les personnes qui ont des difficultés sociales à trouver un emploi». 3) François: «surtout quand on est médecin … d’aider les orphelins et les gens pauvres qui ont des difficultés sanitaires». 4) Marine: «je leur apprends à lire et à écrire».',
          q: BENEVOLES,
          tr: BENEVOLES_TR,
          trOwn: true,
          parts: [
            { q: 'Que fait Georgina chaque dimanche et pour qui ?', points: [P('Elle fait une collecte de fonds au profit des malades du cancer.', 'collecte de fonds', 'cancer')], mark: 20 },
            { q: 'Où Youssef est-il bénévole et quel est son rôle ?', points: [P('Dans une association à Damas', 'damas'), P('son rôle est de protéger et d’aider les personnes qui ont des difficultés sociales à trouver un emploi.', 'emploi', 'aider', 'proteger')], mark: 20 },
            { q: 'Quel est le métier de François et qui aide-t-il ?', points: [P('Il est médecin', 'medecin'), P('il aide les orphelins et les gens pauvres qui ont des difficultés sanitaires.', 'orphelins', 'pauvres')], mark: 20 },
            { q: 'Que fait Marine pour les enfants défavorisés ?', points: [P('Elle leur apprend à lire et à écrire.', 'lire', 'ecrire')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 13,
          why: 'كتاب الأنشطة ص 13: 1) «une association non lucrative créée en 1998». 2) «Son objectif est de s’intéresser aux enfants qui ont besoin d’aide». 3) «Chaque orphelin reçoit tout le matériel scolaire nécessaire et même un cadeau en fin d’année et pendant les fêtes». 4) «au début de chaque mois, un groupe de bénévoles … rend visite à ces orphelins pour leur donner un soutien psychologique».',
          q: APE,
          tr: APE_TR,
          trOwn: true,
          parts: [
            { q: 'Quand l’association « A.P.E » a-t-elle été créée ?', points: [P('Elle a été créée en 1998.', '1998')], mark: 20 },
            { q: 'Quel est l’objectif de l’association ?', points: [P('Son objectif est de s’intéresser aux enfants qui ont besoin d’aide.', 'enfants', 'besoin')], mark: 20 },
            { q: 'Que reçoit chaque orphelin ?', points: [P('Chaque orphelin reçoit tout le matériel scolaire nécessaire et même un cadeau en fin d’année et pendant les fêtes.', 'materiel scolaire', 'cadeau')], mark: 20 },
            { q: 'Que fait un groupe de bénévoles au début de chaque mois ?', points: [P('Il rend visite aux orphelins pour leur donner un soutien psychologique.', 'visite', 'soutien')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 31,
          why: 'الكتاب ص 31: 1) نص مكتوب بأبيات وقوافي = un poème (الدليل ص 60). 2) «Auteur : Bruno Basset». 3) أربع مقاطع (strophes)، كل مقطع 3 أسطر (vers) = 12 vers. 4) «Il y a une petite fille / Qui cherche sa famille».',
          q: GORILLES,
          tr: GORILLES_TR,
          trOwn: true,
          parts: [
            { q: 'Quel est le genre de ce document ?', points: [P('C’est un poème.', 'poeme')], mark: 20 },
            { q: 'Qui est l’auteur de ce document ?', points: [P('L’auteur est Bruno Basset.', 'basset', 'bruno')], mark: 20 },
            { q: 'De combien de strophes et de vers se compose ce texte ?', points: [P('Il se compose de 4 strophes et de 12 vers (3 vers chacune).', '4 strophes', 'quatre strophes', '12 vers')], mark: 20 },
            { q: 'Que cherche la petite fille ?', points: [P('Elle cherche sa famille.', 'famille')], mark: 20 },
          ],
        },
      ],
    },
  ],
}
