import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 6 «J’ai besoin de toi !» — الدرس الأول «Compréhension et vocabulaire».
// الكتاب ص 75 – 81 (ونص الاستماع ص 92 وقصيدة Goûter à la lecture ص 87)، كتاب الأنشطة ص 40 – 42 (ونص الاستماع ص 48).
// المرجع: research/french-grade9/notes/u-6.md
// الأقسام = أجزاء ورقة الفحص (q): 1 I-A نص + Vrai/Faux، 2 I-B معنى الكلمة من النص، 3 I-C أسئلة مفتوحة عن النص.
// النصوص منقولة جمل كاملة متل ما بالكتاب بلا إعادة صياغة (شلنا بس أرقام المفردات الصغيرة).
// ⚠ اعتمدنا نص الكتاب: «adopter» (مو «adapter» تبع الدليل والنموذج)، و«un spécialiste d’écologie».

const T_ENERGIES =
  'Les énergies alternatives\n' +
  'Les énergies alternatives sont des énergies fondées sur l’utilisation des éléments naturels (terre, eau, vent) et de la lumière du soleil, renouvelées et inépuisables. La biomasse (bois, plantes, déchets agricoles...) est également une source d’énergie alternative.\n' +
  'Le recours aux énergies alternatives vise à réduire l’exploitation des ressources fossiles, comme le pétrole et le charbon. Elles sont souvent présentées, un peu rapidement, comme n’ayant aucun impact sur l’environnement. Les énergies alternatives qui sont des ressources illimitées servent à réduire sensiblement les émissions de gaz à effet de serre. Mais le recours aux énergies alternatives signifie adopter des projets chers à mettre en œuvre et elles ne peuvent pas satisfaire la demande énergétique.\n' +
  'Publié Par l’écologiste Guillaume Dumazet'

const TR_ENERGIES =
  'الطاقات البديلة\n' +
  'الطاقات البديلة هي طاقات قائمة على استخدام العناصر الطبيعية (التراب، الماء، الريح) وضوء الشمس، وهي متجدّدة ولا تنضب. والكتلة الحيوية (الخشب، النباتات، المخلّفات الزراعية...) هي أيضاً مصدر للطاقة البديلة.\n' +
  'يهدف اللجوء إلى الطاقات البديلة إلى تقليل استغلال الموارد الأحفورية، مثل النفط والفحم. وغالباً ما تُقدَّم، بشيء من التسرّع، على أنها ليس لها أي أثر على البيئة. والطاقات البديلة التي هي موارد غير محدودة تُستخدم لتقليل انبعاثات غازات الدفيئة بشكل ملحوظ. لكن اللجوء إلى الطاقات البديلة يعني تبنّي مشاريع مكلفة التنفيذ، وهي لا تستطيع تلبية الطلب على الطاقة.\n' +
  'نشره عالم البيئة غيوم دومازيه'

const T_RADIO =
  'Le présentateur : Radio France Internationale, bonjour chers auditeurs « L’Inde vit la pire crise de l’eau de son histoire ». Monsieur Legrand un spécialiste d’écologie bonjour ! Pourriez-vous nous donner une idée sur la situation de l’eau en Inde ?\n' +
  'Monsieur LEGRAND : Bonjour tout le monde ! En Inde, on souffre du manque d’eau parce qu’il y a une consommation superflue des nappes phréatiques.\n' +
  'Le présentateur : Quelles sont les conséquences de ce problème ?\n' +
  'Monsieur LEGRAND : Le gouvernement est obligé de puiser l’eau des rivières régionales ce qui prive les grandes régions d’eau.\n' +
  'Le présentateur : Est-ce que vous avez une solution à proposer ?\n' +
  'Monsieur LEGRAND : À mon avis, il faut sensibiliser la population à l’importance de l’eau.\n' +
  'Le présentateur : Pour terminer, je voudrais vous remercier pour votre participation.'

const TR_RADIO =
  'المذيع: إذاعة فرنسا الدولية، مرحباً أعزائي المستمعين «الهند تعيش أسوأ أزمة مياه في تاريخها». السيد لوغران، المختص في علم البيئة، مرحباً! هل يمكنك أن تعطينا فكرة عن وضع المياه في الهند؟\n' +
  'السيد لوغران: مرحباً بالجميع! في الهند، يعانون من نقص المياه لأن هناك استهلاكاً مفرطاً للمياه الجوفية.\n' +
  'المذيع: ما هي نتائج هذه المشكلة؟\n' +
  'السيد لوغران: الحكومة مجبرة على سحب المياه من الأنهار الإقليمية، مما يحرم مناطق كبيرة من الماء.\n' +
  'المذيع: هل لديك حلّ تقترحه؟\n' +
  'السيد لوغران: برأيي، يجب توعية السكان بأهمية الماء.\n' +
  'المذيع: في الختام، أودّ أن أشكرك على مشاركتك.'

const T_VERT =
  'Le journaliste : Pour notre émission « Vivons vert ». De nos jours, nous nous intéressons à la protection de notre planète. Voilà des personnes qui donnent leurs avis :\n' +
  'Pauline : Salut, moi c’est Pauline ! À mon avis, la planète souffre du manque d’eau parce qu’on la surconsomme. C’est pourquoi, on doit faire des campagnes de sensibilisation pour économiser l’eau.\n' +
  'Michel : Moi c’est Michel. Économiser l’énergie est très important. C’est pourquoi, il faut éteindre les lumières quand on sort de la chambre. Et pour diminuer la pollution, il faut utiliser les énergies alternatives.\n' +
  'Sami : Bonjour, c’est Sami ! Je pense qu’il faut utiliser un éco-transport comme le vélo ou prendre les transports en commun pour protéger l’air.\n' +
  'Line : Salut, c’est Line ! Pour garder notre planète propre, il ne faut pas jeter les déchets dans les cours d’eau, car cela nous obligera à puiser pour avoir de l’eau potable.'

const TR_VERT =
  'الصحفي: لبرنامجنا «لنعش أخضر». في أيامنا هذه، نهتم بحماية كوكبنا. هؤلاء أشخاص يعطون آراءهم:\n' +
  'بولين: مرحباً، أنا بولين! برأيي، يعاني الكوكب من نقص الماء لأننا نستهلكه بإفراط. لذلك يجب أن نقوم بحملات توعية لتوفير الماء.\n' +
  'ميشيل: أنا ميشيل. توفير الطاقة مهمّ جداً. لذلك يجب إطفاء الأضواء عندما نخرج من الغرفة. ولتقليل التلوث، يجب استخدام الطاقات البديلة.\n' +
  'سامي: مرحباً، أنا سامي! أعتقد أنه يجب استخدام وسيلة نقل صديقة للبيئة مثل الدراجة أو ركوب وسائل النقل العام لحماية الهواء.\n' +
  'لين: مرحباً، أنا لين! للحفاظ على كوكبنا نظيفاً، يجب ألّا نرمي النفايات في مجاري المياه، لأن ذلك سيجبرنا على سحب المياه للحصول على ماء الشرب.'

const T_PLANETE =
  'La planète a besoin de vous !\n' +
  'Une énergie est dite renouvelable lorsqu’elle provient de sources que la nature renouvelle.\n' +
  'Surnommée « énergie propre » ou « énergie verte » car son exploitation provoque très peu de déchets et d’émissions polluantes.\n' +
  'Les énergies renouvelables sont produites à partir de sources comme les rayons du soleil, le vent et l’eau qui sont théoriquement illimitées et inépuisables à l’échelle humaine.\n' +
  'Aujourd’hui, notre planète est menacée de la pollution de l’air à cause de l’impact négatif des activités humaines. Ce problème a des conséquences graves sur la santé car il provoque des maladies respiratoires.\n' +
  'Donc, il faut utiliser les énergies renouvelables et changer nos mauvaises habitudes pour réduire notre impact négatif. Cela signifie prendre des mesures comme :\n' +
  '- Diminuer notre consommation des ressources de la planète.\n' +
  '- Mettre en œuvre des projets écologiques.\n' +
  '- Employer des voitures électriques pour réduire les émissions à effets de serre pour protéger l’air.\n' +
  '- Recycler et réutiliser tout.\n' +
  'www.oms.fr'

const TR_PLANETE =
  'الكوكب بحاجة إليكم!\n' +
  'تُسمّى الطاقة متجدّدة عندما تأتي من مصادر تجدّدها الطبيعة.\n' +
  'تُلقَّب بـ«الطاقة النظيفة» أو «الطاقة الخضراء» لأن استغلالها يُنتج القليل جداً من النفايات والانبعاثات الملوِّثة.\n' +
  'تُنتَج الطاقات المتجدّدة من مصادر مثل أشعة الشمس والريح والماء، وهي نظرياً غير محدودة ولا تنضب على المستوى البشري.\n' +
  'اليوم، كوكبنا مهدَّد بتلوث الهواء بسبب الأثر السلبي للنشاطات البشرية. لهذه المشكلة نتائج خطيرة على الصحة لأنها تسبّب أمراضاً تنفسية.\n' +
  'إذن، يجب استخدام الطاقات المتجدّدة وتغيير عاداتنا السيئة لتقليل أثرنا السلبي. وهذا يعني اتخاذ إجراءات مثل:\n' +
  '- تقليل استهلاكنا لموارد الكوكب.\n' +
  '- تنفيذ مشاريع بيئية.\n' +
  '- استخدام السيارات الكهربائية لتقليل انبعاثات غازات الدفيئة لحماية الهواء.\n' +
  '- إعادة تدوير كل شيء وإعادة استخدامه.\n' +
  'www.oms.fr'

const T_POEME =
  'La planète de l’avenir\n' +
  'Jeter dans une poubelle\n' +
  'C’est rendre la planète plus belle.\n' +
  'Ne pas jeter dans la rue\n' +
  'Ça protègera la nature.\n' +
  'Les stations d’épuration\n' +
  'Servent à éviter la pollution.\n' +
  'Quand je jette par terre\n' +
  'Je pollue la Terre.\n' +
  'Pour faire un avenir meilleur\n' +
  'Laisser travailler les éboueurs\n' +
  'Si tout le monde s’y met\n' +
  'Il y aura moins de déchets\n' +
  'Alors la planète sera nettoyée\n' +
  'Pour les prochaines années\n' +
  'Les élèves de cinquième'

const TR_POEME =
  'كوكب المستقبل\n' +
  'الرمي في سلة المهملات\n' +
  'يجعل الكوكب أجمل.\n' +
  'عدم الرمي في الشارع\n' +
  'سيحمي الطبيعة.\n' +
  'محطات التنقية\n' +
  'تُستخدم لتجنّب التلوث.\n' +
  'عندما أرمي على الأرض\n' +
  'ألوّث الأرض.\n' +
  'لصنع مستقبل أفضل\n' +
  'دعوا عمّال النظافة يعملون\n' +
  'إذا شارك الجميع\n' +
  'ستكون النفايات أقل\n' +
  'وعندها سيصبح الكوكب نظيفاً\n' +
  'للسنوات القادمة\n' +
  'تلاميذ الصف الخامس'

const VF = 'Répondez par « Vrai » ou « Faux » :'
const SENS = 'Choisissez, d’après le texte, le sens convenable :'
const VRAI_FAUX = ['Vrai', 'Faux']

export const fr_6_1: LessonContent = {
  id: 'fr-6-1',
  title: 'Compréhension et vocabulaire',
  pages: '75 – 81',
  unitKey: 'fr-6',
  rules: { page: '80', lines: [] },
  sections: [
    // ───────────── I-A: نص + Vrai / Faux ─────────────
    {
      q: 1,
      title: '',
      page: '76 – 81',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 80,
          why: 'الكتاب ص 80: نص «Les énergies alternatives» (Compréhension de l’écrit)، والأسئلة من «Je lis et j’analyse» ص 81.',
          q: T_ENERGIES,
          tr: TR_ENERGIES,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'La nature est la source principale de l’énergie alternative.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'الطبيعة هي المصدر الرئيسي للطاقة البديلة.', why: 'الكتاب ص 81 (C-1): «des énergies fondées sur l’utilisation des éléments naturels (terre, eau, vent) et de la lumière du soleil».' },
                { q: 'La biomasse n’est pas une source d’énergie alternative.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'الكتلة الحيوية ليست مصدراً للطاقة البديلة.', why: 'الكتاب ص 81 (C-2): النص بيقول «La biomasse (bois, plantes, déchets agricoles...) est également une source d’énergie alternative.»' },
                { q: 'Les énergies alternatives diminuent l’exploitation des énergies fossiles.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'الطاقات البديلة تقلّل استغلال الطاقات الأحفورية.', why: 'الكتاب ص 81 (C-3): «Le recours aux énergies alternatives vise à réduire l’exploitation des ressources fossiles».' },
                { q: 'Le pétrole est l’un des éléments des énergies fossiles.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'النفط هو أحد عناصر الطاقات الأحفورية.', why: 'الكتاب ص 81 (C-4): «des ressources fossiles, comme le pétrole et le charbon».' },
                { q: 'Les sources renouvelables d’énergie sont inépuisables.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'المصادر المتجدّدة للطاقة لا تنضب.', why: 'الكتاب ص 81 (C-6): «renouvelées et inépuisables» و«des ressources illimitées».' },
                { q: 'L’énergie alternative adoptée peut satisfaire les besoins énergétiques.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'الطاقة البديلة المعتمدة تستطيع تلبية الاحتياجات من الطاقة.', why: 'الكتاب ص 81 (C-8): النص بيقول «elles ne peuvent pas satisfaire la demande énergétique.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 92,
          why: 'الكتاب ص 92: نص الاستماع «RadioFrance» (Compréhension orale ص 76 – 77)، والأسئلة من B و C ص 76 – 77.',
          q: T_RADIO,
          tr: TR_RADIO,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Ce document est une entrevue.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'هذه الوثيقة مقابلة.', why: 'الكتاب ص 76 (B-1): الجواب «une entrevue» — مذيع بيسأل والسيد Legrand بيجاوب.' },
                { q: 'En Inde, les ressources en eau augmentent.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'في الهند، الموارد المائية تزداد.', why: 'الكتاب ص 77 (C-1): النص بيقول «En Inde, on souffre du manque d’eau».' },
                { q: 'Selon le document, monsieur Legrand a proposé une solution pour ce problème.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'حسب الوثيقة، اقترح السيد لوغران حلاً لهذه المشكلة.', why: 'الكتاب ص 77 (C-2): «À mon avis, il faut sensibiliser la population à l’importance de l’eau.»' },
                { q: 'Puiser l’eau des rivières régionales prive certaines régions de l’eau potable.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'سحب المياه من الأنهار الإقليمية يحرم بعض المناطق من ماء الشرب.', why: 'الكتاب ص 77 (C-3): «puiser l’eau des rivières régionales ce qui prive les grandes régions d’eau.»' },
                { q: 'Selon monsieur Legrand, la surconsommation est la cause du manque d’eau.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'حسب السيد لوغران، الاستهلاك المفرط هو سبب نقص المياه.', why: 'الكتاب ص 77 (C-4): «on souffre du manque d’eau parce qu’il y a une consommation superflue des nappes phréatiques.» — consommation superflue = surconsommation (ص 76).' },
                { q: 'Monsieur Legrand est présentateur.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'السيد لوغران مذيع.', why: 'الكتاب ص 76 (B-4): «Monsieur Legrand un spécialiste d’écologie» — يعني écologiste، والمذيع هو le présentateur.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 40,
          why: 'كتاب الأنشطة ص 40: Compréhension orale «Comment protéger l’environnement ?» — النص المسموع بكتاب الأنشطة ص 48، والأسئلة من التمرين 1 و2 و3.',
          q: T_VERT,
          tr: TR_VERT,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Dans ce document, il s’agit d’un reportage.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'في هذه الوثيقة، الحديث عن تحقيق صحفي.', why: 'كتاب الأنشطة ص 40 (1-A): الجواب «un reportage» — «Le journaliste : … Voilà des personnes qui donnent leurs avis».' },
                { q: 'Les personnes interrogées donnent leurs avis sur le recyclage des déchets.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'الأشخاص الذين سُئلوا يعطون آراءهم حول إعادة تدوير النفايات.', why: 'كتاب الأنشطة ص 40 (1-B): الجواب «la protection de l’environnement» — «nous nous intéressons à la protection de notre planète».' },
                { q: 'Line parle de la pollution de l’eau.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'لين تتحدث عن تلوث المياه.', why: 'كتاب الأنشطة ص 40 (2-a): «il ne faut pas jeter les déchets dans les cours d’eau».' },
                { q: 'Sami parle des énergies alternatives.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'سامي يتحدث عن الطاقات البديلة.', why: 'كتاب الأنشطة ص 40 (2-b): سامي حكى عن «un éco-transport comme le vélo ou prendre les transports en commun»؛ Michel هو اللي حكى عن الطاقات البديلة.' },
                { q: 'Pauline voit que la surconsommation provoque le manque d’eau.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'ترى بولين أن الاستهلاك المفرط يسبّب نقص الماء.', why: 'كتاب الأنشطة ص 40 (2-c): «la planète souffre du manque d’eau parce qu’on la surconsomme.»' },
                { q: 'Michel parle de l’importance d’économiser l’électricité pour diminuer la pollution.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'يتحدث ميشيل عن أهمية توفير الكهرباء لتقليل التلوث.', why: 'كتاب الأنشطة ص 40 (2-d): «Économiser l’énergie est très important. C’est pourquoi, il faut éteindre les lumières…»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 41,
          why: 'كتاب الأنشطة ص 41: Compréhension écrite «La planète a besoin de vous !»، والأسئلة من التمرين 4 و5.',
          q: T_PLANETE,
          tr: TR_PLANETE,
          trOwn: true,
          parts: [
            {
              q: VF,
              steps: [
                { q: 'Ce texte est un article.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'هذا النص مقال.', why: 'كتاب الأنشطة ص 41 (4-A): الجواب «un article» (والمصدر www.oms.fr).' },
                { q: 'Dans ce texte, on parle d’un problème technologique.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'في هذا النص، يتم الحديث عن مشكلة تكنولوجية.', why: 'كتاب الأنشطة ص 41 (4-B): الجواب «un problème écologique» — «notre planète est menacée de la pollution de l’air».' },
                { q: 'L’énergie renouvelable est surnommée « énergie verte ».', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'تُلقَّب الطاقة المتجدّدة بـ«الطاقة الخضراء».', why: 'كتاب الأنشطة ص 41: «Surnommée « énergie propre » ou « énergie verte »».' },
                { q: 'Les sources des énergies renouvelables sont limitées.', choices: VRAI_FAUX, answer: 1, mark: 10, tr: 'مصادر الطاقات المتجدّدة محدودة.', why: 'كتاب الأنشطة ص 41: «les rayons du soleil, le vent et l’eau qui sont théoriquement illimitées et inépuisables».' },
                { q: 'La pollution de l’air provoque des maladies respiratoires.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'تلوث الهواء يسبّب أمراضاً تنفسية.', why: 'كتاب الأنشطة ص 41 (5): «Ce problème a des conséquences graves sur la santé car il provoque des maladies respiratoires.»' },
                { q: 'Pour réduire notre impact négatif, on peut employer des voitures électriques.', choices: VRAI_FAUX, answer: 0, mark: 10, tr: 'لتقليل أثرنا السلبي، يمكن استخدام السيارات الكهربائية.', why: 'كتاب الأنشطة ص 41: «Employer des voitures électriques pour réduire les émissions à effets de serre pour protéger l’air.»' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── I-B: معنى الكلمة من النص ─────────────
    {
      q: 2,
      title: '',
      page: '76 – 80',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 80,
          why: 'الكتاب ص 80: نص «Les énergies alternatives» ومربّع Vocabulaire تحته.',
          q: T_ENERGIES,
          tr: TR_ENERGIES,
          trOwn: true,
          parts: [
            {
              q: SENS,
              steps: [
                { q: 'Inépuisables = ……', choices: ['chères', 'durables', 'fossiles', 'limitées'], answer: 1, mark: 10, tr: 'لا تنضب = ……', why: 'الكتاب ص 80 (Vocabulaire 2): «Inépuisable : durable».' },
                { q: 'Impact = ……', choices: ['effet', 'projet', 'élément', 'problème'], answer: 0, mark: 10, tr: 'أثر = ……', why: 'الكتاب ص 80 (Vocabulaire 3): «Impact : effet».' },
                { q: 'Adopter = ……', choices: ['réduire', 'puiser', 'employer', 'priver'], answer: 2, mark: 10, tr: 'يتبنّى = ……', why: 'الكتاب ص 80 (Vocabulaire 7): «Adopter : employer».' },
                { q: 'Satisfaire = ……', choices: ['obliger à', 'sensibiliser à', 'viser à', 'répondre à'], answer: 3, mark: 10, tr: 'يلبّي = ……', why: 'الكتاب ص 80 (Vocabulaire 9): «Satisfaire : répondre à».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 92,
          why: 'الكتاب ص 92: نص الاستماع «RadioFrance»، والمعاني من مربّع Vocabulaire ص 76.',
          q: T_RADIO,
          tr: TR_RADIO,
          trOwn: true,
          parts: [
            {
              q: SENS,
              steps: [
                { q: 'Crise = ……', choices: ['solution', 'problème', 'pauvreté', 'campagne'], answer: 1, mark: 10, tr: 'أزمة = ……', why: 'الكتاب ص 76 (Vocabulaire): «La crise : le problème».' },
                { q: 'Consommation superflue = ……', choices: ['pollution', 'sensibilisation', 'surconsommation', 'participation'], answer: 2, mark: 10, tr: 'استهلاك مفرط = ……', why: 'الكتاب ص 76 (Vocabulaire): «La consommation superflue : la surconsommation».' },
                { q: 'Obligé = ……', choices: ['forcé', 'empêché', 'proposé', 'remercié'], answer: 0, mark: 10, tr: 'مُجبَر = ……', why: 'الكتاب ص 76 (Vocabulaire): «Obliger : forcer, mettre qqn. dans la nécessité de faire qqch.»' },
                { q: 'Puiser = ……', choices: ['donner', 'polluer', 'priver', 'prendre'], answer: 3, mark: 10, tr: 'يسحب (الماء) = ……', why: 'الكتاب ص 76 (Vocabulaire): «Puiser : prendre».' },
                { q: 'Prive = ……', choices: ['aide', 'empêche', 'prend', 'force'], answer: 1, mark: 10, tr: 'يحرم = ……', why: 'الكتاب ص 76 (Vocabulaire): «Priver : empêcher».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 41,
          why: 'كتاب الأنشطة ص 41: نص «La planète a besoin de vous !»، والمعاني من مربّع Vocabulaire بالكتاب ص 80.',
          q: T_PLANETE,
          tr: TR_PLANETE,
          trOwn: true,
          parts: [
            {
              q: SENS,
              steps: [
                { q: 'Illimitées = ……', choices: ['graves', 'polluantes', 'durables', 'rares'], answer: 2, mark: 10, tr: 'غير محدودة = ……', why: 'الكتاب ص 80 (Vocabulaire 4): «Illimité : durable».' },
                { q: 'Émissions = ……', choices: ['fumées', 'solutions', 'mesures', 'sources'], answer: 0, mark: 10, tr: 'انبعاثات = ……', why: 'الكتاب ص 80 (Vocabulaire 5): «Émission : ici, fumée».' },
                { q: 'Mettre en œuvre = ……', choices: ['changer', 'diminuer', 'recycler', 'appliquer'], answer: 3, mark: 10, tr: 'ينفّذ = ……', why: 'الكتاب ص 80 (Vocabulaire 8): «Mettre en œuvre : appliquer».' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── I-C: أسئلة مفتوحة عن النص ─────────────
    {
      q: 3,
      title: '',
      page: '76 – 87',
      hint: '',
      items: [
        {
          kind: 'case',
          page: 80,
          why: 'الكتاب ص 80: 1) العنوان «Les énergies alternatives». 2) بالآخر «Publié Par l’écologiste Guillaume Dumazet». 3) «Le recours aux énergies alternatives vise à réduire l’exploitation des ressources fossiles». 4) «adopter des projets chers à mettre en œuvre et elles ne peuvent pas satisfaire la demande énergétique».',
          q: T_ENERGIES,
          tr: TR_ENERGIES,
          trOwn: true,
          parts: [
            { q: 'Quel est le titre de ce texte ?', points: [P('Le titre de ce texte est « Les énergies alternatives ».', 'energies alternatives')], mark: 20 },
            { q: 'Qui a écrit ce document ?', points: [P('C’est l’écologiste Guillaume Dumazet.', 'dumazet', 'guillaume')], mark: 20 },
            { q: 'Quel est le but de l’utilisation des énergies alternatives ?', points: [P('Le recours aux énergies alternatives vise à réduire l’exploitation des ressources fossiles.', 'fossiles', 'reduire l exploitation')], mark: 20 },
            { q: 'Pourquoi les énergies alternatives ne remplacent-elles pas les énergies fossiles ?', points: [P('Parce qu’elles ne peuvent pas satisfaire la demande énergétique et les projets sont chers à mettre en œuvre.', 'satisfaire', 'demande energetique', 'chers')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 92,
          why: 'الكتاب ص 92 (نص الاستماع، تمارين ص 76 – 77): 1) «En Inde, on souffre du manque d’eau». 2) «parce qu’il y a une consommation superflue des nappes phréatiques». 3) «Le gouvernement est obligé de puiser l’eau des rivières régionales ce qui prive les grandes régions d’eau». 4) «À mon avis, il faut sensibiliser la population à l’importance de l’eau».',
          q: T_RADIO,
          tr: TR_RADIO,
          trOwn: true,
          parts: [
            { q: 'De quel problème souffre l’Inde ?', points: [P('En Inde, on souffre du manque d’eau.', 'manque', 'crise de l eau')], mark: 20 },
            { q: 'Quelle est la cause de ce problème ?', points: [P('Il y a une consommation superflue des nappes phréatiques.', 'superflue', 'surconsommation', 'nappes')], mark: 20 },
            { q: 'Quelles sont les conséquences de ce problème ?', points: [P('Le gouvernement est obligé de puiser l’eau des rivières régionales ce qui prive les grandes régions d’eau.', 'puiser', 'rivieres', 'prive')], mark: 20 },
            { q: 'Quelle solution propose monsieur Legrand ?', points: [P('Il faut sensibiliser la population à l’importance de l’eau.', 'sensibiliser', 'importance de l eau')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 41,
          why: 'كتاب الأنشطة ص 41: 1) «notre planète est menacée de la pollution de l’air». 2) «à cause de l’impact négatif des activités humaines». 3) «il provoque des maladies respiratoires». 4) الإجراءات: «Diminuer notre consommation des ressources de la planète. – Mettre en œuvre des projets écologiques. – Employer des voitures électriques… – Recycler et réutiliser tout.»',
          q: T_PLANETE,
          tr: TR_PLANETE,
          trOwn: true,
          parts: [
            { q: 'Quel est le problème présenté dans ce texte ?', points: [P('C’est la pollution de l’air.', 'pollution')], mark: 20 },
            { q: 'Quelle est la cause de ce problème ?', points: [P('L’impact négatif des activités humaines.', 'activites humaines', 'impact negatif')], mark: 20 },
            { q: 'Quelle est la conséquence de ce problème sur la santé ?', points: [P('Il provoque des maladies respiratoires.', 'maladies', 'respiratoires')], mark: 20 },
            {
              q: 'Dans ce texte, on précise des moyens pour réduire l’impact négatif de l’Homme. Citez-en deux.',
              points: [
                P('Diminuer notre consommation des ressources de la planète.', 'diminuer', 'consommation'),
                P('Mettre en œuvre des projets écologiques.', 'projets ecologiques', 'mettre en oeuvre'),
                P('Employer des voitures électriques.', 'voitures electriques'),
                P('Recycler et réutiliser tout.', 'recycler', 'reutiliser'),
              ],
              need: 2,
              mark: 20,
            },
          ],
        },
        {
          kind: 'case',
          page: 87,
          why: 'الكتاب ص 87: 1) نص بأبيات وقوافي (poubelle / belle، rue / nature) = poème. 2) الأبيات كلها عن النظافة: «Jeter dans une poubelle / C’est rendre la planète plus belle»، «Alors la planète sera nettoyée». 3) التوقيع بالآخر «Les élèves de cinquième». 4) القصيدة 14 سطر (vers) من «Jeter dans une poubelle» لـ «Pour les prochaines années».',
          q: T_POEME,
          tr: TR_POEME,
          trOwn: true,
          parts: [
            { q: 'Quelle est la nature de ce document ?', points: [P('Il s’agit d’un poème.', 'poeme')], mark: 20 },
            { q: 'Quel est le thème central de ce document ?', points: [P('Garder la planète propre.', 'propre', 'nettoyee')], mark: 20 },
            { q: 'Qui a écrit ce document ?', points: [P('Les élèves de cinquième.', 'eleves', 'cinquieme', '5eme')], mark: 20 },
            { q: 'Combien de vers a-t-on dans ce document ?', points: [P('Il y a 14 vers.', '14', 'quatorze')], mark: 20 },
          ],
        },
      ],
    },
  ],
}
