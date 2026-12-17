import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 1 «Mon entourage (La vie sociale)»، الدرس الأول «Compréhension et vocabulaire».
// الكتاب ص 5 – 11 (+ Goûter à la lecture ص 17)، كتاب الأنشطة ص 5 – 6. المرجع: research/french-grade9/notes/u-1.md
// الأقسام = أجزاء ورقة الفحص (q): 1 I-A صح/غلط عن نص، 2 I-B المعنى المناسب للكلمة، 3 I-C أسئلة مفتوحة عن النص.
// النصوص: «La fête des voisins» (المسموع ص 6، النص ص 90)، وثائق الدعوات ص 10، المسموع بكتاب الأنشطة ص 5 (النص ص 47)،
// «Kermesse» كتاب الأنشطة ص 6، «Joyeux Noël !» ص 17. مقصوصة جمل كاملة متل ما بالكتاب.
// الوثيقة 5 حسب الكتاب الحالي (soirée musicale … élégants)، مو متل الدليل والنموذج (bal masqué … déguisés).

// ── النصوص ──
const VOISINS =
  '– Bonjour cher voisin, mais c’est quoi cette affiche collée là dans notre quartier ?\n' +
  '– Ah ! Joseph, tu n’es pas au courant ? Demain c’est le dernier vendredi du mai, c’est la fête des voisins.\n' +
  '– J’ai participé juste une seule fois à cette fête ; c’est une vraie occasion pour se rencontrer de façon conviviale, pour réduire l’isolement et l’anonymat qui peuvent parfois exister dans nos immeubles.\n' +
  '– Mais cette fois-ci, elle va être différente puisqu’elle est organisée dans le parc du quartier et chacun va apporter quelque chose à boire et à manger.\n' +
  '– L’association « Paris d’Amis » a créé cette fête pour renforcer les relations sociales entre les voisins.\n' +
  '– Tu sais ? Cet événement a maintenant dépassé la France, car 36 pays dans le monde célèbrent cette fête.'
const VOISINS_TR =
  '– مرحباً يا جاري العزيز، ولكن ما هذا الملصق الملصوق هناك في حيّنا؟\n' +
  '– آه! يا جوزيف، ألا تعرف؟ غداً هو آخر جمعة من شهر أيار، إنه عيد الجيران.\n' +
  '– شاركت مرة واحدة فقط في هذا العيد؛ إنه فرصة حقيقية للالتقاء بطريقة ودية، وللتخفيف من العزلة وعدم معرفة الأسماء اللذين قد يوجدان أحياناً في أبنيتنا.\n' +
  '– ولكن هذه المرة سيكون مختلفاً لأنه منظَّم في حديقة الحي، وكل واحد سيحضر شيئاً للشرب والأكل.\n' +
  '– جمعية «باريس الأصدقاء» أنشأت هذا العيد لتقوية العلاقات الاجتماعية بين الجيران.\n' +
  '– هل تعلم؟ لقد تجاوز هذا الحدث الآن فرنسا، لأن 36 دولة في العالم تحتفل بهذا العيد.'

const DOCS_A =
  'Vous êtes jeunes de 15 à 18 ans ? Vous aimez la course à pied ? Venez encourager les coureurs au Marathon des jeunes ! La course sera organisée le 27 septembre par le Club D’Annecy à 13h.00. Ce marathon est une occasion de rassembler un grand nombre de jeunes pour vivre des moments d’enthousiasme et des émotions inoubliables.\n' +
  'De : tia231@gmail.com · À : christaNA@gmail.com · Objet : Invitation · Chère Christa, Le 23 mars, on va célébrer la fête du printemps à la maison de campagne. La fête commencera samedi matin à 9 h et finira dimanche, après-midi. Les invitées vont porter des robes colorées avec des couronnes de fleurs sur la tête. J’espère que tu pourras venir. Gros bisous\n' +
  'Les Niçois vous invitent à chanter, danser et s’amuser durant une semaine au CARNAVAL. Dès le 12 mai, les rues de Nice seront animées, comme chaque année, par des spectacles et des défilés. Soyez nombreux !'
const DOCS_A_TR =
  'هل أنتم شباب من 15 إلى 18 سنة؟ هل تحبون الجري؟ تعالوا لتشجيع العدّائين في ماراثون الشباب! سيُنظَّم السباق في 27 أيلول من قِبل نادي آنسي الساعة 13:00. هذا الماراثون فرصة لجمع عدد كبير من الشباب ليعيشوا لحظات من الحماس ومشاعر لا تُنسى.\n' +
  'من: tia231@gmail.com · إلى: christaNA@gmail.com · الموضوع: دعوة · عزيزتي كريستا، في 23 آذار سنحتفل بعيد الربيع في البيت الريفي. سيبدأ الحفل صباح السبت الساعة 9 وينتهي يوم الأحد بعد الظهر. ستلبس المدعوات فساتين ملونة مع أكاليل من الزهور على الرأس. آمل أن تستطيعي المجيء. قبلات كثيرة\n' +
  'أهل نيس يدعونكم للغناء والرقص والتسلية لمدة أسبوع في الكرنفال. ابتداءً من 12 أيار ستكون شوارع نيس مفعمة بالحياة، كما في كل عام، بالعروض والمواكب. تعالوا بأعداد كبيرة!'

const DOCS_B =
  'Chers voisins, Nous serons heureux de vous accueillir dans notre nouvelle maison pour fêter la crémaillère. Le 6 juin · À partir de 21 heures · Rendez-vous au 112, Rue Du Parc 34 000 Lyon · Sally et Damien\n' +
  'Chers Francophones, L’Institut Français vous invite à une soirée musicale à l’occasion de la semaine culturelle française · Le 5 mai à partir de 19h.00 · Venez nombreux et élégants ! · Salle des fêtes · Rue des Fleurs'
const DOCS_B_TR =
  'أعزاءنا الجيران، سنكون سعداء باستقبالكم في بيتنا الجديد للاحتفال بحفلة السكن الجديد. في 6 حزيران · ابتداءً من الساعة 21 · الموعد في 112، شارع الحديقة 34000 ليون · سالي وداميان\n' +
  'أعزاءنا الناطقين بالفرنسية، المعهد الفرنسي يدعوكم إلى أمسية موسيقية بمناسبة الأسبوع الثقافي الفرنسي · في 5 أيار ابتداءً من الساعة 19:00 · تعالوا بأعداد كبيرة وبأناقة! · صالة الحفلات · شارع الزهور'

const AVIS =
  'Bonjour, aujourd’hui je vais demander à des personnes de nous partager leurs avis concernant leur participation à des activités sociales.\n' +
  '– Bonjour, je m’appelle Joseph. Le 21 juin de chaque année, j’ai l’habitude de participer à la fête de la musique, et cela me permet de retrouver mon goût à la musique, de rêver et de m’amuser dans les rues.\n' +
  '– Moi, c’est Patricia. À mon avis, être avec les autres à travers des activités sociales, comme la fête du voisinage, est très important parce qu’elle aide à renforcer les relations avec les voisins.\n' +
  '– Salut, je m’appelle Anthony. Malheureusement, je n’ai pas eu la chance de participer à une activité sociale à cause de mon travail. Mais je sais bien que c’est une vraie occasion de vivre des moments de convivialité et de joie.\n' +
  '– Bonjour, je suis Christa, je participe avec mes amis au Carnaval annuel de ma ville. Les défilés et les spectacles présentés dans les rues, nous permettent de vivre des émotions d’enthousiasme et des moments inoubliables.'
const AVIS_TR =
  'مرحباً، اليوم سأطلب من بعض الأشخاص أن يشاركونا آراءهم حول مشاركتهم في الأنشطة الاجتماعية.\n' +
  '– مرحباً، اسمي جوزيف. في 21 حزيران من كل عام، اعتدت أن أشارك في عيد الموسيقى، وهذا يسمح لي باستعادة ذوقي للموسيقى، وبالحلم والتسلية في الشوارع.\n' +
  '– أنا باتريسيا. برأيي، أن نكون مع الآخرين من خلال الأنشطة الاجتماعية، مثل عيد الجيرة، أمر مهم جداً لأنه يساعد على تقوية العلاقات مع الجيران.\n' +
  '– أهلاً، اسمي أنتوني. للأسف، لم تُتح لي فرصة المشاركة في نشاط اجتماعي بسبب عملي. لكنني أعرف جيداً أنه فرصة حقيقية لعيش لحظات من الودّ والفرح.\n' +
  '– مرحباً، أنا كريستا، أشارك مع أصدقائي في الكرنفال السنوي لمدينتي. المواكب والعروض المقدَّمة في الشوارع تسمح لنا بأن نعيش مشاعر الحماس ولحظات لا تُنسى.'

const KERMESSE =
  'KERMESSE ET FÊTES DE FIN D’ANNÉE\n' +
  'Chaque année au mois de juin, on fait la fête !\n' +
  'La Kermesse est une fête en plein air, dans la cour de l’école, avec des jeux et des activités amusants. Elle est faite pour permettre aux élèves de participer à la colonie de vacances. La Kermesse est souvent organisée par les parents avec l’aide des enseignants qui se retrouvent ensemble pour préparer les activités et animer les jeux.\n' +
  'Une fois la date fixée, il faut annoncer la Kermesse, réaliser des affiches et les coller aux endroits convenables pour inviter même le voisinage. La Kermesse commence par un spectacle donné par les élèves ou par des jeux sportifs ; elle peut être l’occasion d’une exposition des travaux de classe.\n' +
  'Les participants et les visiteurs partagent un moment heureux et enthousiaste.\n' +
  'C’est vraiment une très bonne journée ! — Marie, Classe de terminale'
const KERMESSE_TR =
  'الكيرميس واحتفالات نهاية العام\n' +
  'كل عام في شهر حزيران، نقيم الاحتفال!\n' +
  'الكيرميس احتفال في الهواء الطلق، في باحة المدرسة، مع ألعاب ونشاطات مسلية. وهو مُقام ليسمح للتلاميذ بالمشاركة في المخيم الصيفي. غالباً ما يُنظَّم الكيرميس من قِبل الأهل بمساعدة المعلمين الذين يجتمعون معاً لتحضير النشاطات وإدارة الألعاب.\n' +
  'بعد تحديد الموعد، يجب الإعلان عن الكيرميس، وصنع ملصقات وإلصاقها في الأماكن المناسبة لدعوة حتى الجيران. يبدأ الكيرميس بعرض يقدّمه التلاميذ أو بألعاب رياضية؛ ويمكن أن يكون مناسبة لمعرض أعمال الصف.\n' +
  'يتشارك المشاركون والزوار لحظة سعيدة ومليئة بالحماس.\n' +
  'إنه حقاً يوم جيد جداً! — ماري، صف البكالوريا'

const NOEL =
  'C’est la veille de Noël, il gèle, les étoiles brillent dans le ciel. Dans la rue où flottent des odeurs de cuisine et de pâtisserie, les maisons restent éclairées.\n' +
  'Gaston, Simon et Marion, trop jeunes pour assister au réveillon « le 24 décembre », ont écrit au Père Noël avant de se coucher pour lui demander le jouet qu’ils préfèrent : Gaston désire un ballon, Simon, un avion et Marion un violon.\n' +
  'Le matin de Noël, les enfants aussitôt réveillés, ils se dépêcheront vers la cheminée devant laquelle ils ont aligné leurs chaussures.\n' +
  'Quels cris joyeux ils pousseront lorsque les jouets tant désirés apparaîtront à leurs yeux émerveillés !\n' +
  'La gaieté et l’animation des enfants réjouiront les parents ; et toute la journée, la maison sera en fête.'
const NOEL_TR =
  'إنها ليلة عيد الميلاد، الجو متجمّد، والنجوم تلمع في السماء. في الشارع الذي تعبق فيه روائح الطبخ والحلويات، تبقى البيوت مضاءة.\n' +
  'غاستون وسيمون وماريون، صغار جداً على حضور سهرة العيد «24 كانون الأول»، كتبوا إلى بابا نويل قبل أن يناموا ليطلبوا منه اللعبة التي يفضّلونها: غاستون يرغب بكرة، وسيمون بطائرة، وماريون بكمان.\n' +
  'في صباح عيد الميلاد، ما إن يستيقظ الأطفال حتى يُسرعوا نحو المدفأة التي صفّوا أمامها أحذيتهم.\n' +
  'يا لها من صيحات فرح سيطلقونها عندما تظهر الألعاب المنتظرة كثيراً أمام أعينهم المندهشة!\n' +
  'مرح الأطفال وحيويتهم سيُفرحان الأهل؛ وطوال اليوم سيكون البيت في عيد.'

const VF = ['Vrai', 'Faux']

export const fr_1_1: LessonContent = {
  id: 'fr-1-1',
  title: 'Compréhension et vocabulaire',
  pages: '5 – 11',
  unitKey: 'fr-1',
  rules: { page: '5', lines: [] },
  sections: [
    // ───────────── I-A: صح أو غلط ─────────────
    {
      q: 1,
      title: '',
      page: '6 – 17',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 6,
          why: 'الكتاب ص 6 – 7: «La fête des voisins» (النص المسموع ص 90).',
          q: VOISINS,
          tr: VOISINS_TR,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'L’événement aura lieu le premier vendredi du mois de mai.', choices: VF, answer: 1, mark: 10, tr: 'سيقام الحدث في أول جمعة من شهر أيار.', why: 'الكتاب ص 7 (C-1): «Demain c’est le dernier vendredi du mai» — آخر جمعة، مو أول جمعة.' },
                { q: 'Joseph n’a jamais participé à cette activité sociale.', choices: VF, answer: 1, mark: 10, tr: 'جوزيف لم يشارك أبداً في هذا النشاط الاجتماعي.', why: 'الكتاب ص 7 (C-2): «J’ai participé juste une seule fois à cette fête» — شارك مرة وحدة.' },
                { q: 'Cette action sert à réduire l’anonymat entre les voisins.', choices: VF, answer: 0, mark: 10, tr: 'هذا العمل يفيد في التخفيف من عدم معرفة الأسماء بين الجيران.', why: 'الكتاب ص 7 (C-3): «pour réduire l’isolement et l’anonymat qui peuvent parfois exister dans nos immeubles».' },
                { q: 'C’est en France seulement qu’on célèbre cette fête.', choices: VF, answer: 1, mark: 10, tr: 'في فرنسا فقط يحتفلون بهذا العيد.', why: 'الكتاب ص 7 (C-4): «Cet événement a maintenant dépassé la France, car 36 pays dans le monde célèbrent cette fête.»' },
                { q: 'Cette fois-ci, la fête est organisée dans le parc du quartier.', choices: VF, answer: 0, mark: 10, tr: 'هذه المرة العيد منظَّم في حديقة الحي.', why: 'الكتاب ص 6: «elle est organisée dans le parc du quartier».' },
                { q: 'Pour la fête, les voisins vont apporter des cadeaux.', choices: VF, answer: 1, mark: 10, tr: 'من أجل العيد، سيحضر الجيران هدايا.', why: 'الكتاب ص 6: «chacun va apporter quelque chose à boire et à manger» — أكل وشرب، مو هدايا.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 10,
          why: 'الكتاب ص 10: «Compréhension de l’écrit» — الوثائق 1 و 2 و 4.',
          q: DOCS_A,
          tr: DOCS_A_TR,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'Le CARNAVAL est une activité sociale annuelle.', choices: VF, answer: 0, mark: 10, tr: 'الكرنفال نشاط اجتماعي سنوي.', why: 'الكتاب ص 11 (E-a): «les rues de Nice seront animées, comme chaque année».' },
                { q: 'Les participants au marathon éprouveront des sentiments inoubliables.', choices: VF, answer: 0, mark: 10, tr: 'المشاركون في الماراثون سيشعرون بمشاعر لا تُنسى.', why: 'الكتاب ص 11 (E-b): «pour vivre des moments d’enthousiasme et des émotions inoubliables».' },
                { q: 'La fête de printemps va durer une seule journée.', choices: VF, answer: 1, mark: 10, tr: 'عيد الربيع سيستمر يوماً واحداً فقط.', why: 'الكتاب ص 11 (E-d): «La fête commencera samedi matin à 9 h et finira dimanche, après-midi.»' },
                { q: 'Le marathon s’adresse aux jeunes de 15 à 18 ans.', choices: VF, answer: 0, mark: 10, tr: 'الماراثون موجَّه للشباب من 15 إلى 18 سنة.', why: 'الكتاب ص 10: «Vous êtes jeunes de 15 à 18 ans ? … Venez encourager les coureurs au Marathon des jeunes !»' },
                { q: 'Le Carnaval de Nice dure un seul jour.', choices: VF, answer: 1, mark: 10, tr: 'كرنفال نيس يستمر يوماً واحداً.', why: 'الكتاب ص 10: «s’amuser durant une semaine au CARNAVAL» — أسبوع كامل.' },
                { q: 'Dans le mél, Christa invite Tia à la fête du printemps.', choices: VF, answer: 1, mark: 10, tr: 'في البريد الإلكتروني، كريستا تدعو تيا إلى عيد الربيع.', why: 'الكتاب ص 10: «De : tia231@gmail.com · À : christaNA@gmail.com · Chère Christa» — تيا هي اللي عم تدعي كريستا (الدليل ص 23: Qui invite ? Tia).' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 5,
          why: 'كتاب الأنشطة ص 5: Compréhension orale (النص المسموع ص 47).',
          q: AVIS,
          tr: AVIS_TR,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'La fête de la musique est une activité annuelle.', choices: VF, answer: 0, mark: 10, tr: 'عيد الموسيقى نشاط سنوي.', why: 'كتاب الأنشطة ص 5 (2-a): «Le 21 juin de chaque année, j’ai l’habitude de participer à la fête de la musique».' },
                { q: 'Joseph parle de sa participation à des défilés pendant la fête.', choices: VF, answer: 1, mark: 10, tr: 'جوزيف يتحدث عن مشاركته في مواكب خلال العيد.', why: 'كتاب الأنشطة ص 5 (2-b): Joseph بيحكي عن «retrouver mon goût à la musique, de rêver et de m’amuser dans les rues» — المواكب حكت عنها Christa.' },
                { q: 'Deux des fêtes mentionnées dans ce document se déroulent dans la rue.', choices: VF, answer: 0, mark: 10, tr: 'اثنان من الأعياد المذكورة في هذه الوثيقة يجريان في الشارع.', why: 'كتاب الأنشطة ص 5 (2-c): عيد الموسيقى «m’amuser dans les rues» والكرنفال «présentés dans les rues».' },
                { q: 'Anthony a participé à plusieurs activités sociales.', choices: VF, answer: 1, mark: 10, tr: 'أنتوني شارك في عدة أنشطة اجتماعية.', why: 'كتاب الأنشطة ص 5: «je n’ai pas eu la chance de participer à une activité sociale à cause de mon travail».' },
                { q: 'Selon Patricia, la fête du voisinage aide à renforcer les relations avec les voisins.', choices: VF, answer: 0, mark: 10, tr: 'حسب باتريسيا، عيد الجيرة يساعد على تقوية العلاقات مع الجيران.', why: 'كتاب الأنشطة ص 5: «comme la fête du voisinage, est très important parce qu’elle aide à renforcer les relations avec les voisins».' },
                { q: 'Christa participe seule au Carnaval de sa ville.', choices: VF, answer: 1, mark: 10, tr: 'كريستا تشارك وحدها في كرنفال مدينتها.', why: 'كتاب الأنشطة ص 5: «je participe avec mes amis au Carnaval annuel de ma ville».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 6,
          why: 'كتاب الأنشطة ص 6: Compréhension écrite «Kermesse et fêtes de fin d’année».',
          q: KERMESSE,
          tr: KERMESSE_TR,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'La Kermesse a lieu chaque année au même mois.', choices: VF, answer: 0, mark: 10, tr: 'يقام الكيرميس كل عام في الشهر نفسه.', why: 'كتاب الأنشطة ص 6 (5-a): «Chaque année au mois de juin, on fait la fête !»' },
                { q: 'Ce sont les enseignants seuls qui organisent la Kermesse.', choices: VF, answer: 1, mark: 10, tr: 'المعلمون وحدهم هم الذين ينظّمون الكيرميس.', why: 'كتاب الأنشطة ص 6 (5-b): «La Kermesse est souvent organisée par les parents avec l’aide des enseignants».' },
                { q: 'À la Kermesse, il y a plein d’activités.', choices: VF, answer: 0, mark: 10, tr: 'في الكيرميس هناك الكثير من النشاطات.', why: 'كتاب الأنشطة ص 6 (5-c): «avec des jeux et des activités amusants … un spectacle … des jeux sportifs … une exposition des travaux de classe».' },
                { q: 'On profite de cette fête pour acheter du matériel scolaire.', choices: VF, answer: 1, mark: 10, tr: 'نستفيد من هذا العيد لشراء أدوات مدرسية.', why: 'كتاب الأنشطة ص 6 (5-d): «Elle est faite pour permettre aux élèves de participer à la colonie de vacances.»' },
                { q: 'La Kermesse réunit les élèves, les parents et les voisins.', choices: VF, answer: 0, mark: 10, tr: 'الكيرميس يجمع التلاميذ والأهل والجيران.', why: 'كتاب الأنشطة ص 6 (5-e): «organisée par les parents … pour inviter même le voisinage».' },
                { q: 'Pour annoncer la fête, les élèves écrivent des lettres aux voisins.', choices: VF, answer: 1, mark: 10, tr: 'للإعلان عن العيد، يكتب التلاميذ رسائل إلى الجيران.', why: 'كتاب الأنشطة ص 6 (5-f): «réaliser des affiches et les coller aux endroits convenables» — ملصقات مو رسائل.' },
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
      page: '6 – 17',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 6,
          why: 'الكتاب ص 6: «La fête des voisins» + مربع Vocabulaire.',
          q: VOISINS,
          tr: VOISINS_TR,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Une affiche = ……', choices: ['une fenêtre', 'une annonce', 'une lettre', 'une rue'], answer: 1, mark: 10, tr: 'ملصق = إعلان', why: 'الكتاب ص 6 (Vocabulaire): «Une affiche : une annonce».' },
                { q: 'Une occasion = ……', choices: ['une chance', 'une opinion', 'une relation', 'une adresse'], answer: 0, mark: 10, tr: 'مناسبة = فرصة', why: 'الكتاب ص 6 (Vocabulaire): «Une occasion : une chance».' },
                { q: 'Réduire = ……', choices: ['augmenter', 'organiser', 'diminuer', 'renforcer'], answer: 2, mark: 10, tr: 'يخفّف = يقلّل', why: 'الكتاب ص 6 (Vocabulaire): «Réduire : diminuer ≠ augmenter».' },
                { q: 'Convivial = ……', choices: ['triste', 'seul', 'anonyme', 'accueillant'], answer: 3, mark: 10, tr: 'ودّي = مضياف، اجتماعي', why: 'الكتاب ص 6 (Vocabulaire): «Convivial : accueillant, sociable».' },
                { q: 'Renforcer = ……', choices: ['rendre plus fort', 'rendre triste', 'diminuer', 'oublier'], answer: 0, mark: 10, tr: 'يقوّي = يجعله أقوى', why: 'الكتاب ص 6 (Vocabulaire): «Renforcer : rendre plus fort».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 10,
          why: 'الكتاب ص 10: الوثائق 1 و 2 و 4 + مربع Vocabulaire.',
          q: DOCS_A,
          tr: DOCS_A_TR,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Enthousiasme = ……', choices: ['tristesse', 'vivacité', 'solitude', 'fatigue'], answer: 1, mark: 10, tr: 'حماس = حيوية، إثارة', why: 'الكتاب ص 10 (Vocabulaire 1): «Enthousiasme : vivacité, excitation».' },
                { q: 'Une émotion = ……', choices: ['un spectacle', 'un événement', 'un sentiment', 'un moment'], answer: 2, mark: 10, tr: 'عاطفة = شعور', why: 'الكتاب ص 10 (Vocabulaire 2): «Une émotion : un sentiment».' },
                { q: 'Un défilé = ……', choices: ['une course à pied', 'une fête dans une maison', 'une soirée musicale', 'la marche de personnes, de voitures en file'], answer: 3, mark: 10, tr: 'موكب = سير أشخاص أو سيارات في صف', why: 'الكتاب ص 10 (Vocabulaire 5): «Un défilé : la marche de personnes, de voitures en file».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 10,
          why: 'الكتاب ص 10: الوثيقتان 3 و 5 + مربع Vocabulaire.',
          q: DOCS_B,
          tr: DOCS_B_TR,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Accueillir = ……', choices: ['envoyer', 'oublier', 'quitter', 'recevoir'], answer: 3, mark: 10, tr: 'يستقبل = يتلقّى', why: 'الكتاب ص 10 (Vocabulaire 3): «Accueillir : recevoir».' },
                { q: 'Une crémaillère = ……', choices: ['fête pour l’installation dans un nouveau logement', 'fête de fin d’année', 'fête de la musique', 'fête du printemps'], answer: 0, mark: 10, tr: 'حفلة السكن الجديد = حفلة الانتقال إلى مسكن جديد', why: 'الكتاب ص 10 (Vocabulaire 4): «Une crémaillère : fête pour l’installation dans un nouveau logement».' },
                { q: 'Un Francophone = ……', choices: ['une personne qui parle anglais', 'une personne qui parle français', 'une personne qui habite en France', 'un professeur de français'], answer: 1, mark: 10, tr: 'ناطق بالفرنسية = شخص يتكلم الفرنسية', why: 'الكتاب ص 10 (Vocabulaire 6): «Un Francophone : une personne qui parle français».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 17,
          why: 'الكتاب ص 17: Goûter à la lecture «Joyeux Noël !» + «Pour mieux comprendre».',
          q: NOEL,
          tr: NOEL_TR,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Flotter = ……', choices: ['tomber', 'voler', 'briller', 'couler'], answer: 1, mark: 10, tr: 'يطفو، يعبق = يطير (يبقى معلّقاً في الهواء)', why: 'الكتاب ص 17 (Pour mieux comprendre): «Flotter : voler (être en suspension dans l’air)».' },
                { q: 'Aligner = ……', choices: ['ranger sur une ligne droite', 'laver', 'cacher', 'acheter'], answer: 0, mark: 10, tr: 'يصفّ = يرتّب على خط مستقيم', why: 'الكتاب ص 17 (Pour mieux comprendre): «Aligner : ranger sur une ligne droite».' },
                { q: 'Émerveillé = ……', choices: ['fatigué', 'triste', 'étonné', 'endormi'], answer: 2, mark: 10, tr: 'مندهش = متعجّب', why: 'الكتاب ص 17 (Pour mieux comprendre): «Emerveillé : étonné, admiré».' },
                { q: 'Réjouir = ……', choices: ['rendre triste', 'rendre joyeux', 'réveiller', 'inviter'], answer: 1, mark: 10, tr: 'يُفرح = يجعله سعيداً', why: 'الكتاب ص 17 (Pour mieux comprendre): «Réjouir : rendre joyeux, faire plaisir à».' },
              ],
            },
          ],
        },
      ],
    },

    // ───────────── I-C: أسئلة مفتوحة ─────────────
    {
      q: 3,
      title: '',
      page: '6 – 17',
      hint: '',
      items: [
        {
          kind: 'case',
          page: 6,
          why: 'الكتاب ص 6 (النص المسموع ص 90): 1) «Demain c’est le dernier vendredi du mai» — الحفلة آخر جمعة من أيار. 2) «elle est organisée dans le parc du quartier». 3) «chacun va apporter quelque chose à boire et à manger». 4) «L’association « Paris d’Amis » a créé cette fête».',
          q: VOISINS,
          tr: VOISINS_TR,
          trOwn: true,
          parts: [
            { q: 'Quand la fête des voisins aura-t-elle lieu ?', points: [P('Elle aura lieu le dernier vendredi du mai.', 'dernier vendredi', 'demain')], mark: 20 },
            { q: 'Où va-t-elle se passer ?', points: [P('Elle va se passer dans le parc du quartier.', 'parc')], mark: 20 },
            { q: 'Comment les voisins vont-ils célébrer cette fête ?', points: [P('Chacun va apporter quelque chose à boire et à manger.', 'boire', 'manger')], mark: 20 },
            { q: 'Qui a créé la fête des voisins ?', points: [P('L’association « Paris d’Amis » a créé cette fête.', 'paris d amis', 'association')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 10,
          why: 'الكتاب ص 10: 1) الكرت موقَّع «Sally et Damien» وموجَّه إلى «Chers voisins … pour fêter la crémaillère». 2) «Le 6 juin · À partir de 21 heures · Rendez-vous au 112, Rue Du Parc 34 000 Lyon» (بيتهم الجديد: «dans notre nouvelle maison»). 3) «L’Institut Français vous invite à une soirée musicale à l’occasion de la semaine culturelle française». 4) الشرط: «Venez nombreux et élégants !».',
          q: DOCS_B,
          tr: DOCS_B_TR,
          trOwn: true,
          parts: [
            { q: 'Qui invite les voisins et pour quelle occasion ?', points: [P('Sally et Damien invitent les voisins', 'sally', 'damien'), P('pour fêter la crémaillère.', 'cremaillere')], mark: 20 },
            { q: 'Où et quand aura lieu la crémaillère ?', points: [P('Au 112, Rue Du Parc 34 000 Lyon (leur nouvelle maison)', 'rue du parc', 'lyon', 'nouvelle maison'), P('le 6 juin, à partir de 21 heures.', '6 juin')], mark: 20 },
            { q: 'Qui organise la soirée musicale et à quelle occasion ?', points: [P('L’Institut Français', 'institut francais'), P('à l’occasion de la semaine culturelle française.', 'semaine culturelle')], mark: 20 },
            { q: 'L’Institut Français a proposé une condition pour assister à la soirée, laquelle ?', points: [P('Venir élégants : « Venez nombreux et élégants ! »', 'elegant', 'elegants')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 6,
          why: 'كتاب الأنشطة ص 6: 1) «Chaque année au mois de juin, on fait la fête !». 2) «une fête en plein air, dans la cour de l’école». 3) «organisée par les parents avec l’aide des enseignants». 4) «Elle est faite pour permettre aux élèves de participer à la colonie de vacances.»',
          q: KERMESSE,
          tr: KERMESSE_TR,
          trOwn: true,
          parts: [
            { q: 'Quand a lieu la Kermesse ?', points: [P('Chaque année au mois de juin.', 'juin')], mark: 20 },
            { q: 'Où se déroule la Kermesse ?', points: [P('En plein air, dans la cour de l’école.', 'cour', 'ecole', 'plein air')], mark: 20 },
            { q: 'Qui organise la Kermesse ?', points: [P('Les parents', 'parents'), P('avec l’aide des enseignants.', 'enseignants')], mark: 20 },
            { q: 'Pourquoi la Kermesse est-elle faite ?', points: [P('Pour permettre aux élèves de participer à la colonie de vacances.', 'colonie')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 17,
          why: 'الكتاب ص 17: 1) الشخصيات «Gaston, Simon et Marion». 2) «Gaston désire un ballon, Simon, un avion et Marion un violon». 3) «ont écrit au Père Noël … pour lui demander le jouet qu’ils préfèrent». 4) «la cheminée devant laquelle ils ont aligné leurs chaussures».',
          q: NOEL,
          tr: NOEL_TR,
          trOwn: true,
          parts: [
            { q: 'Qui sont les personnages principaux ?', points: [P('Gaston', 'gaston'), P('Simon', 'simon'), P('Marion', 'marion')], mark: 20 },
            { q: 'Quel jouet chaque enfant désire-t-il ?', points: [P('Gaston désire un ballon', 'ballon'), P('Simon, un avion', 'avion'), P('Marion un violon.', 'violon')], mark: 20 },
            { q: 'Pourquoi les enfants ont-ils écrit au Père Noël ?', points: [P('Pour lui demander le jouet qu’ils préfèrent.', 'jouet')], mark: 20 },
            { q: 'Où les enfants ont-ils aligné leurs chaussures ?', points: [P('Devant la cheminée.', 'cheminee')], mark: 20 },
          ],
        },
      ],
    },
  ],
}
