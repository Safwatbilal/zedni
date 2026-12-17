import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 3 «La culture»، الدرس 1 «Compréhension et vocabulaire»،
// الكتاب ص 33 – 39 (مع Goûter à la lecture ص 45)، كتاب الأنشطة ص 19 – 21. المرجع: research/french-grade9/notes/u-3.md
// الأقسام = أجزاء ورقة الفحص: 1 (I-A) صح/غلط عن النص، 2 (I-B) المعنى المناسب، 3 (I-C) أسئلة مفتوحة.
// نص «Le Petit Prince» إجا بدورة 2026 (بصيغة الورقة)، ومعه نسخة الكتاب. النصوص التانية: William Hanna (نص الاستماع ص 90 – 91)،
// Suheil ARAFA (كتاب الأنشطة ص 19، التفريغ ص 47)، «La Belle et la Bête» (كتاب الأنشطة ص 20)، «Acheter du temps» (ص 45).

// ── النصوص ──
const PP_EXAM =
  'www.notrebibliothèque.com — Bibliothèque Numérique — Résumé · Copie complète · Descriptif\n' +
  'Le Petit Prince est une œuvre littéraire d’Antoine de Saint-Exupéry. Publié, en version anglaise à New York en 1943, et aussi en version française à Paris en 1945 avec des illustrations de l’auteur.\n' +
  'Le style de ce roman est simple parce qu’il est conçu pour être compris de la part des enfants. C’était le moyen préféré du narrateur pour présenter une idée symbolique de la vie. Chaque chapitre relate une rencontre du petit prince avec des gens adultes pour chercher des réponses à ses questions sur la vie, mais sans avoir des réponses. Les dessins participent à la simplicité du style.\n' +
  'Le Petit Prince est le deuxième ouvrage le plus traduit au monde parce qu’il a été traduit en plus de trois cent soixante langues. Il était aussi l’objet de plusieurs adaptations sur le grand écran, puis à la télévision.'
const PP_EXAM_TR =
  'www.notrebibliothèque.com — مكتبة رقمية — ملخّص · نسخة كاملة · نبذة تعريفية\n' +
  '«الأمير الصغير» عمل أدبي لأنطوان دو سانت إكزوبيري. نُشر بنسخة إنكليزية في نيويورك عام 1943، وكذلك بنسخة فرنسية في باريس عام 1945 مع رسوم توضيحية للمؤلف.\n' +
  'أسلوب هذه الرواية بسيط لأنها مصمَّمة ليفهمها الأطفال. كانت هذه الوسيلة المفضّلة لدى الراوي لتقديم فكرة رمزية عن الحياة. يروي كل فصل لقاءً للأمير الصغير مع أشخاص بالغين بحثاً عن أجوبة لأسئلته عن الحياة، ولكن دون أن يحصل على أجوبة. وتساهم الرسوم في بساطة الأسلوب.\n' +
  '«الأمير الصغير» هو ثاني أكثر كتاب مترجَم في العالم لأنه تُرجم إلى أكثر من ثلاثمئة وستين لغة. وكان أيضاً موضوعاً لعدة اقتباسات على الشاشة الكبيرة، ثم على التلفزيون.'

const PP_BOOK =
  'www.notrebibliotheque.com — Bibliothèque Numérique — Résumé · Copie complète · Descriptif\n' +
  'Le Petit Prince est une œuvre littéraire d’Antoine de Saint-Exupéry. Publié, en version anglaise à New York en 1943, avec des illustrations de l’auteur, et aussi en version française à Paris en 1945. Le style est simple parce qu’il est conçu pour être compris de la part des enfants. C’était le moyen préféré du narrateur pour présenter une idée symbolique de la vie. Chaque chapitre relate une rencontre du petit prince avec des gens adultes pour chercher des réponses à ses questions sur la vie, mais sans avoir des réponses. Les dessins font partie du texte et participent à cette simplicité du style.\n' +
  'Le Petit Prince est le deuxième ouvrage le plus traduit au monde parce qu’il a été traduit en plus de trois cent soixante langues. Il était aussi l’objet de plusieurs adaptations sur le grand écran, puis à la télévision.'
const PP_BOOK_TR =
  'www.notrebibliotheque.com — مكتبة رقمية — ملخّص · نسخة كاملة · نبذة تعريفية\n' +
  '«الأمير الصغير» عمل أدبي لأنطوان دو سانت إكزوبيري. نُشر بنسخة إنكليزية في نيويورك عام 1943 مع رسوم توضيحية للمؤلف، وكذلك بنسخة فرنسية في باريس عام 1945. الأسلوب بسيط لأنه مصمَّم ليفهمه الأطفال. كانت هذه الوسيلة المفضّلة لدى الراوي لتقديم فكرة رمزية عن الحياة. يروي كل فصل لقاءً للأمير الصغير مع أشخاص بالغين بحثاً عن أجوبة لأسئلته عن الحياة، ولكن دون أن يحصل على أجوبة. الرسوم جزء من النص وتساهم في بساطة الأسلوب هذه.\n' +
  '«الأمير الصغير» هو ثاني أكثر كتاب مترجَم في العالم لأنه تُرجم إلى أكثر من ثلاثمئة وستين لغة. وكان أيضاً موضوعاً لعدة اقتباسات على الشاشة الكبيرة، ثم على التلفزيون.'

const HANNA =
  'Chers auditeurs, bonjour, vous êtes sur Radio FM, aujourd’hui, nous allons parler d’une des légendes des dessins animés.\n' +
  'William Denby Hanna connu « Bill Hanna », est un producteur et auteur américain d’origine syrienne.\n' +
  'Ingénieur et journaliste de formation, il a commencé sa carrière dans les films d’animation à Hollywood.\n' +
  'Travaillant principalement au département des scénarios, il sera également compositeur.\n' +
  'Plus tard, il a rencontré Joseph Barbera. Les deux hommes vont créer le duo Tom et Jerry qui connaîtra un incroyable succès (remportant notamment pas moins de sept Oscars) ce qui a donné à ce duo une renommée mondiale. Ensuite, William Hanna et Joseph Barbera fondent leur propre maison de production, Hanna-Barbera, et se tournent vers la télévision, continuant le duo de Tom et Jerry et ils deviennent de grands personnages de l’animation.'
const HANNA_TR =
  'أعزائي المستمعين، مرحباً، أنتم على راديو FM، اليوم سنتحدث عن إحدى أساطير الرسوم المتحركة.\n' +
  'ويليام دنبي هانا المعروف بـ«بيل هانا»، منتج ومؤلف أمريكي من أصل سوري.\n' +
  'مهندس وصحفي بالدراسة، بدأ مسيرته المهنية في أفلام الرسوم المتحركة في هوليوود.\n' +
  'وبعمله بشكل أساسي في قسم السيناريوهات، سيصبح أيضاً مؤلفاً موسيقياً.\n' +
  'لاحقاً، التقى بجوزيف باربيرا. سيبتكر الرجلان الثنائي توم وجيري الذي سيحقق نجاحاً مذهلاً (إذ فاز بما لا يقل عن سبع جوائز أوسكار) مما منح هذا الثنائي شهرة عالمية. بعد ذلك، أسّس ويليام هانا وجوزيف باربيرا دار إنتاجهما الخاصة «هانا-باربيرا»، واتجها نحو التلفزيون مكمّلَين ثنائي توم وجيري، وأصبحا من كبار شخصيات الرسوم المتحركة.'

const ARAFA =
  'Mesdames et messieurs bonjour ! Vous êtes sur Radio Musique FM, nous allons parler d’une des légendes syriennes dans le domaine de la musique.\n' +
  'C’est le compositeur syrien Suheil ARAFA. Très jeune, il a commencé sa carrière comme compositeur des chansons pour les grands chanteurs arabes. Il a également participé à la fondation du « Festival de la Chanson Syrienne », il a travaillé aussi au cinéma où il a composé les pistes musicales de nombreux films…. Plus tard, il s’est tourné vers la télévision où il a composé la bande sonore de plusieurs séries. Ensuite, il est devenu chef d’orchestre de la télévision syrienne.\n' +
  'Les nombreux prix locaux et internationaux qu’il a remportés le rendent maître des compositeurs syriens.'
const ARAFA_TR =
  'سيداتي سادتي مرحباً! أنتم على راديو Musique FM، سنتحدث عن إحدى الأساطير السورية في مجال الموسيقى.\n' +
  'إنه الملحّن السوري سهيل عرفة. بدأ مسيرته المهنية صغيراً جداً ملحّناً للأغاني لكبار المطربين العرب. وشارك أيضاً في تأسيس «مهرجان الأغنية السورية»، وعمل كذلك في السينما حيث لحّن المقاطع الموسيقية لأفلام عديدة…. لاحقاً، اتجه إلى التلفزيون حيث لحّن الموسيقى التصويرية لعدة مسلسلات. بعد ذلك، أصبح قائد أوركسترا التلفزيون السوري.\n' +
  'الجوائز المحلية والدولية العديدة التي فاز بها تجعله أستاذ الملحّنين السوريين.'

const BELLE =
  '« La Belle et la Bête » est un conte populaire très célèbre. Ce conte est connu dans le monde entier avec de variantes versions locales. Il est publié dans les quatre coins du monde. Toutes ces traductions tournent autour des thèmes de l’amour et du mystère. On y voit également des illustrations qui attirent l’attention des lecteurs.\n' +
  'Le conte relate l’histoire d’une jeune fille, prénommée Belle, qui a accepté de vivre avec un monstre pour sauver la vie de son père. Le conte a fait l’objet de nombreuses adaptations au cinéma, au théâtre et à la télévision au cours du XXe siècle, notamment un long-métrage de Jean Cocteau et deux adaptations ; l’une d’animation, l’autre en prise de vue réelle, par les Studios Disney.'
const BELLE_TR =
  '«الجميلة والوحش» حكاية شعبية مشهورة جداً. هذه الحكاية معروفة في العالم كله بنسخ محلية متنوعة. وهي منشورة في أرجاء العالم الأربعة. تدور كل هذه الترجمات حول موضوعَي الحب والغموض. ونرى فيها أيضاً رسوماً توضيحية تجذب انتباه القرّاء.\n' +
  'تروي الحكاية قصة فتاة شابة اسمها «بيل»، قبلت أن تعيش مع وحش لتنقذ حياة أبيها. كانت الحكاية موضوعاً لاقتباسات عديدة في السينما والمسرح والتلفزيون خلال القرن العشرين، ولا سيما فيلم طويل لجان كوكتو واقتباسان من استوديوهات ديزني: أحدهما رسوم متحركة، والآخر بتصوير حقيقي.'

const TEMPS =
  'Acheter du temps\n' +
  'Un jour, le père, revenant tard du travail, fatigué et stressé, trouva son fils de 5 ans à la porte.\n' +
  '- Papa, je peux te poser une question ? - Quoi ? - Combien tu gagnes par heure ? - Pourquoi tu me demandes ça ? - Je veux juste savoir, s’il te plaît ! - Je gagne 3000 L.S. par heure. Répondit l’homme d’une façon nerveuse.\n' +
  '- Ah !!! Prête-moi seulement 500 L.S. Le père dérangé : - Penses-tu que c’est comme ça que tu peux obtenir de l’argent ? Va vite au lit !\n' +
  'Plus tard, l’homme pensait que son fils avait vraiment besoin d’acheter quelque chose. L’homme alla dans la chambre de l’enfant et il lui demanda : - Tu dors mon petit ? - Non papa ! Répondit le petit. L’homme lui donne 500 L.S. et lui demanda : - Qu’est-ce que tu vas en faire ?\n' +
  'L’enfant compta son argent doucement, puis regarda son père et lui dit : - Maintenant, j’ai 3000 L.S. . Puis-je acheter une heure de ton temps papa ? Rentre demain une heure en avance …. j’aimerais dîner avec toi, s’il te plaît !\n' +
  'Le père, le cœur brisé, a embrassé l’enfant et lui a demandé pardon.'
const TEMPS_TR =
  'شراء الوقت\n' +
  'في يوم من الأيام، وجد الأب، العائد متأخراً من العمل متعباً ومتوتراً، ابنه ذا السنوات الخمس عند الباب.\n' +
  '- بابا، هل يمكنني أن أطرح عليك سؤالاً؟ - ماذا؟ - كم تربح في الساعة؟ - لماذا تسألني هذا؟ - أريد فقط أن أعرف، من فضلك! - أربح 3000 ليرة سورية في الساعة. أجاب الرجل بطريقة عصبية.\n' +
  '- آه!!! أقرضني 500 ليرة سورية فقط. قال الأب منزعجاً: - أتظن أنه بهذه الطريقة يمكنك الحصول على المال؟ اذهب بسرعة إلى السرير!\n' +
  'لاحقاً، فكّر الرجل أن ابنه كان حقاً بحاجة لشراء شيء ما. ذهب الرجل إلى غرفة الطفل وسأله: - هل أنت نائم يا صغيري؟ - لا يا بابا! أجاب الصغير. أعطاه الرجل 500 ليرة سورية وسأله: - ماذا ستفعل بها؟\n' +
  'عدّ الطفل نقوده ببطء، ثم نظر إلى أبيه وقال له: - الآن معي 3000 ليرة سورية. هل يمكنني أن أشتري ساعة من وقتك يا بابا؟ عُد غداً قبل موعدك بساعة …. أودّ أن أتناول العشاء معك، من فضلك!\n' +
  'الأب، بقلب مكسور، عانق الطفل وطلب منه السماح.'

const VF = ['Vrai', 'Faux']
const VF_Q = 'Répondez par « Vrai » ou « Faux » :'
const SENS_Q = 'Choisissez, d’après le texte, le sens convenable :'

export const fr_3_1: LessonContent = {
  id: 'fr-3-1',
  title: 'Compréhension et vocabulaire',
  pages: '33 – 39',
  unitKey: 'fr-3',
  rules: { page: '38', lines: [] },
  sections: [
    // ───────────── I-A: صح أو غلط ─────────────
    {
      q: 1,
      title: '',
      page: '34 – 45',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 38,
          exam: { year: 2026 },
          why: 'الكتاب ص 38: نص «Le Petit Prince» (Bibliothèque Numérique) — نص دورة 2026 بصيغة الورقة.',
          q: PP_EXAM,
          tr: PP_EXAM_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: 'Dans le document, il s’agit d’un texte descriptif.', choices: VF, answer: 0, mark: 10, tr: 'في المستند، يتعلق الأمر بنص وصفي.', why: 'دورة 2026، النص: بالترويسة «Résumé · Copie complète · Descriptif»، والنص كلو بيوصف رواية (عنوانها، كاتبها، نشرها، أسلوبها). متل الكتاب ص 39 B2: «Le texte sert à décrire un livre.» = Vrai.' },
                { q: 'Le texte est publié dans une revue.', choices: VF, answer: 1, mark: 10, tr: 'النص منشور في مجلة.', why: 'دورة 2026، النص: Faux — النص منشور على موقع إنترنت: «www.notrebibliothèque.com — Bibliothèque Numérique»، مو بمجلة (متل الكتاب ص 39 B1).' },
                { q: 'Selon le texte, l’auteur a utilisé les dessins pour simplifier ses idées.', choices: VF, answer: 0, mark: 10, tr: 'حسب النص، استخدم المؤلف الرسوم لتبسيط أفكاره.', why: 'دورة 2026، النص: «Les dessins participent à la simplicité du style.» — الرسوم بتبسّط الأسلوب، يعني Vrai (متل الكتاب ص 39 D2).' },
                { q: 'Le Petit Prince est une œuvre scientifique.', choices: VF, answer: 1, mark: 10, tr: '«الأمير الصغير» عمل علمي.', why: 'دورة 2026، النص: Faux — «Le Petit Prince est une œuvre littéraire d’Antoine de Saint-Exupéry.» أدبي مو علمي (متل الكتاب ص 39 D3).' },
                { q: 'D’après le texte, Le Petit Prince a des adaptations au cinéma.', choices: VF, answer: 0, mark: 10, tr: 'حسب النص، لـ«الأمير الصغير» اقتباسات في السينما.', why: 'دورة 2026، النص: «Il était aussi l’objet de plusieurs adaptations sur le grand écran, puis à la télévision.» — le grand écran = السينما، يعني Vrai.' },
                { q: 'Selon le texte, Le Petit Prince a deux versions.', choices: VF, answer: 0, mark: 10, tr: 'حسب النص، لـ«الأمير الصغير» نسختان.', why: 'دورة 2026، النص: «Publié, en version anglaise à New York en 1943, et aussi en version française à Paris en 1945» — نسختين: إنكليزية وفرنسية، يعني Vrai.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 38,
          why: 'الكتاب ص 38: نص «Le Petit Prince» متل ما بالكتاب (الأسئلة من ص 39 B و D ومن النص).',
          q: PP_BOOK,
          tr: PP_BOOK_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: 'Le but du texte est de présenter une œuvre.', choices: VF, answer: 0, mark: 10, tr: 'هدف النص هو تقديم عمل (أدبي).', why: 'الكتاب ص 39 D1: Vrai — النص «descriptif» بيقدّم «une œuvre littéraire d’Antoine de Saint-Exupéry».' },
                { q: 'Le Petit Prince est publié d’abord en version française.', choices: VF, answer: 1, mark: 10, tr: 'نُشر «الأمير الصغير» أولاً بنسخة فرنسية.', why: 'الكتاب ص 38: Faux — «Publié, en version anglaise à New York en 1943 … et aussi en version française à Paris en 1945.»' },
                { q: 'Chaque chapitre relate une rencontre du petit prince avec des enfants.', choices: VF, answer: 1, mark: 10, tr: 'يروي كل فصل لقاء الأمير الصغير مع أطفال.', why: 'الكتاب ص 38: Faux — «Chaque chapitre relate une rencontre du petit prince avec des gens adultes».' },
                { q: 'Le petit prince trouve des réponses à toutes ses questions sur la vie.', choices: VF, answer: 1, mark: 10, tr: 'يجد الأمير الصغير أجوبة لكل أسئلته عن الحياة.', why: 'الكتاب ص 38: Faux — «pour chercher des réponses à ses questions sur la vie, mais sans avoir des réponses».' },
                { q: 'Les dessins font partie du texte.', choices: VF, answer: 0, mark: 10, tr: 'الرسوم جزء من النص.', why: 'الكتاب ص 38: «Les dessins font partie du texte et participent à cette simplicité du style.»' },
                { q: 'Le Petit Prince est traduit en plus de trois cent soixante langues.', choices: VF, answer: 0, mark: 10, tr: 'تُرجم «الأمير الصغير» إلى أكثر من ثلاثمئة وستين لغة.', why: 'الكتاب ص 38: «il a été traduit en plus de trois cent soixante langues».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 34,
          why: 'الكتاب ص 34 – 35: émission radio sur William Hanna (نص الاستماع ص 90 – 91).',
          q: HANNA,
          tr: HANNA_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: 'William Hanna a commencé sa carrière dans le domaine des dessins animés.', choices: VF, answer: 0, mark: 10, tr: 'بدأ ويليام هانا مسيرته المهنية في مجال الرسوم المتحركة.', why: 'الكتاب ص 35 D1: Vrai — «il a commencé sa carrière dans les films d’animation à Hollywood».' },
                { q: 'William Hanna est d’origine française.', choices: VF, answer: 1, mark: 10, tr: 'ويليام هانا من أصل فرنسي.', why: 'الكتاب ص 90: Faux — «un producteur et auteur américain d’origine syrienne».' },
                { q: 'Il a écrit des scénarios.', choices: VF, answer: 0, mark: 10, tr: 'كتب سيناريوهات.', why: 'الكتاب ص 35 D2: Vrai — «Travaillant principalement au département des scénarios».' },
                { q: 'Cette personne a inventé toute seule Tom & Jerry.', choices: VF, answer: 1, mark: 10, tr: 'اخترع هذا الشخص «توم وجيري» وحده.', why: 'الكتاب ص 35 D3: Faux — «il a rencontré Joseph Barbera. Les deux hommes vont créer le duo Tom et Jerry».' },
                { q: 'Le duo Tom et Jerry a remporté sept Oscars.', choices: VF, answer: 0, mark: 10, tr: 'فاز ثنائي توم وجيري بسبع جوائز أوسكار.', why: 'الكتاب ص 91: «remportant notamment pas moins de sept Oscars» (ص 35 C: Réussites : 7 Oscars).' },
                { q: 'William Hanna et Joseph Barbera ont créé une chaîne de télévision.', choices: VF, answer: 1, mark: 10, tr: 'أسّس ويليام هانا وجوزيف باربيرا قناة تلفزيونية.', why: 'الكتاب ص 35 E2: Faux — «William Hanna et Joseph Barbera fondent leur propre maison de production, Hanna-Barbera».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 19,
          why: 'كتاب الأنشطة ص 19: Compréhension orale «Suheil ARAFA» (التفريغ كتاب الأنشطة ص 47).',
          q: ARAFA,
          tr: ARAFA_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: 'Suheil ARAFA est un compositeur syrien.', choices: VF, answer: 0, mark: 10, tr: 'سهيل عرفة ملحّن سوري.', why: 'كتاب الأنشطة ص 47: «C’est le compositeur syrien Suheil ARAFA.»' },
                { q: 'Au début de sa carrière, Suheil ARAFA a travaillé pour le cinéma.', choices: VF, answer: 1, mark: 10, tr: 'في بداية مسيرته المهنية، عمل سهيل عرفة للسينما.', why: 'كتاب الأنشطة ص 19 (3a): Faux — «Très jeune, il a commencé sa carrière comme compositeur des chansons pour les grands chanteurs arabes.»' },
                { q: 'Il a fondé le Festival de la Chanson Arabe.', choices: VF, answer: 1, mark: 10, tr: 'أسّس مهرجان الأغنية العربية.', why: 'كتاب الأنشطة ص 19 (3b): Faux — «Il a également participé à la fondation du « Festival de la Chanson Syrienne »».' },
                { q: 'Il a tourné plusieurs films.', choices: VF, answer: 1, mark: 10, tr: 'صوّر (أخرج) عدة أفلام.', why: 'كتاب الأنشطة ص 19 (3c): Faux — «il a composé les pistes musicales de nombreux films».' },
                { q: 'À la télévision, il a composé la bande sonore de plusieurs séries.', choices: VF, answer: 0, mark: 10, tr: 'في التلفزيون، لحّن الموسيقى التصويرية لعدة مسلسلات.', why: 'كتاب الأنشطة ص 47: «il s’est tourné vers la télévision où il a composé la bande sonore de plusieurs séries».' },
                { q: 'Il est considéré comme chef des compositeurs syriens.', choices: VF, answer: 0, mark: 10, tr: 'يُعتبر رئيس الملحّنين السوريين.', why: 'كتاب الأنشطة ص 19 (3d): Vrai — «Les nombreux prix … le rendent maître des compositeurs syriens.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 20,
          why: 'كتاب الأنشطة ص 20 – 21: Compréhension écrite «La Belle et la Bête».',
          q: BELLE,
          tr: BELLE_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: '« La Belle et la Bête » est connu seulement en France.', choices: VF, answer: 1, mark: 10, tr: '«الجميلة والوحش» معروفة في فرنسا فقط.', why: 'كتاب الأنشطة ص 20: Faux — «Ce conte est connu dans le monde entier».' },
                { q: 'Selon le document, on a une idée concernant les personnages.', choices: VF, answer: 0, mark: 10, tr: 'حسب المستند، لدينا فكرة عن الشخصيات.', why: 'كتاب الأنشطة ص 21 (5a): Vrai — «l’histoire d’une jeune fille, prénommée Belle, qui a accepté de vivre avec un monstre pour sauver la vie de son père».' },
                { q: 'Dans l’histoire, on parle d’une jeune fille qui vit avec un monstre.', choices: VF, answer: 0, mark: 10, tr: 'في القصة، يدور الحديث عن فتاة شابة تعيش مع وحش.', why: 'كتاب الأنشطة ص 21 (5b): Vrai — «une jeune fille … qui a accepté de vivre avec un monstre».' },
                { q: 'La jeune fille a accepté de vivre avec un monstre pour sauver la vie de sa mère.', choices: VF, answer: 1, mark: 10, tr: 'قبلت الفتاة الشابة أن تعيش مع وحش لتنقذ حياة أمها.', why: 'كتاب الأنشطة ص 20: Faux — «pour sauver la vie de son père».' },
                { q: 'Jean Cocteau est l’écrivain de ce conte.', choices: VF, answer: 1, mark: 10, tr: 'جان كوكتو هو كاتب هذه الحكاية.', why: 'كتاب الأنشطة ص 21 (5c): Faux — «notamment un long-métrage de Jean Cocteau»: عمل فيلم مقتبس، مو كاتب الحكاية.' },
                { q: 'Disney en profite pour produire deux films.', choices: VF, answer: 0, mark: 10, tr: 'تستفيد ديزني من ذلك لإنتاج فيلمين.', why: 'كتاب الأنشطة ص 21 (5d): Vrai — «deux adaptations ; l’une d’animation, l’autre en prise de vue réelle, par les Studios Disney».' },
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
      page: '34 – 38',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 38,
          exam: { year: 2026 },
          why: 'الكتاب ص 38: نص «Le Petit Prince» — أسئلة المعاني بدورة 2026 من مربع Vocabulaire.',
          q: PP_EXAM,
          tr: PP_EXAM_TR,
          trOwn: true,
          parts: [
            {
              q: SENS_Q,
              steps: [
                { q: 'Conçu pour = ……', choices: ['créé pour', 'pris pour', 'donné pour', 'lu pour'], answer: 0, mark: 10, tr: 'مصمَّم لـ = ……', why: 'الكتاب ص 38 (Vocabulaire): «Conçu pour : créé pour».' },
                { q: 'Relater = ……', choices: ['donner', 'raconter', 'écrire', 'faire'], answer: 1, mark: 10, tr: 'يروي = ……', why: 'الكتاب ص 38 (Vocabulaire): «Relater : raconter, parler».' },
                { q: 'Bibliothèque numérique = Bibliothèque ……', choices: ['de la rue', 'sur internet', 'générale', 'de la ville'], answer: 1, mark: 10, tr: 'مكتبة رقمية = مكتبة ……', why: 'الكتاب ص 38 (Vocabulaire): «Une bibliothèque numérique : une bibliothèque sur Internet».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 34,
          why: 'الكتاب ص 34: émission radio sur William Hanna — الكلمات من مربع Vocabulaire ص 34.',
          q: HANNA,
          tr: HANNA_TR,
          trOwn: true,
          parts: [
            {
              q: SENS_Q,
              steps: [
                { q: 'Une légende = ……', choices: ['une émission de radio', 'une personne très importante', 'un prix de cinéma', 'une chanson'], answer: 1, mark: 10, tr: 'أسطورة = ……', why: 'الكتاب ص 34 (Vocabulaire): «Une légende : ici, une personne ou une création très importante».' },
                { q: 'Auteur = ……', choices: ['lecteur', 'acteur', 'inventeur', 'chanteur'], answer: 2, mark: 10, tr: 'مؤلّف = ……', why: 'الكتاب ص 34 (Vocabulaire): «Auteur : ici, inventeur».' },
                { q: 'Compositeur = ……', choices: ['peintre', 'musicien', 'écrivain', 'journaliste'], answer: 1, mark: 10, tr: 'ملحّن = ……', why: 'الكتاب ص 34 (Vocabulaire): «Compositeur : musicien».' },
                { q: 'Carrière = ……', choices: ['vie familiale', 'vie scolaire', 'vie sportive', 'vie professionnelle'], answer: 3, mark: 10, tr: 'مسيرة مهنية = ……', why: 'الكتاب ص 34 (Vocabulaire): «Carrière : vie professionnelle».' },
                { q: 'Renommée = ……', choices: ['réputation', 'nomination', 'création', 'adaptation'], answer: 0, mark: 10, tr: 'شهرة = ……', why: 'الكتاب ص 34 (Vocabulaire): «Renommée : réputation».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 20,
          why: 'كتاب الأنشطة ص 20: «La Belle et la Bête» — المعاني من مربعات Vocabulaire الكتاب ص 38 و«Mes outils» ص 37.',
          q: BELLE,
          tr: BELLE_TR,
          trOwn: true,
          parts: [
            {
              q: SENS_Q,
              steps: [
                { q: 'Relate = ……', choices: ['raconte', 'publie', 'traduit', 'adapte'], answer: 0, mark: 10, tr: 'يروي = ……', why: 'الكتاب ص 38 (Vocabulaire): «Relater : raconter, parler» — «Le conte relate l’histoire d’une jeune fille».' },
                { q: 'Célèbre = ……', choices: ['nouveau', 'connu', 'petit', 'triste'], answer: 1, mark: 10, tr: 'مشهور = ……', why: 'الكتاب ص 37 (Mes outils): «des adjectifs : célèbre – connu(e) – réputé(e)» — «un conte populaire très célèbre … connu dans le monde entier».' },
                { q: 'Traductions = textes écrits ……', choices: ['dans une autre langue', 'pour les enfants', 'au cinéma', 'sur un site'], answer: 0, mark: 10, tr: 'ترجمات = نصوص مكتوبة ……', why: 'الكتاب ص 38 (Vocabulaire): «Traduire : écrire le texte dans une autre langue».' },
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
      page: '34 – 45',
      hint: '',
      items: [
        {
          kind: 'case',
          page: 38,
          exam: { year: 2026 },
          why: 'دورة 2026، النص: 1) «Le Petit Prince est une œuvre littéraire d’Antoine de Saint-Exupéry». 2) «plusieurs adaptations sur le grand écran, puis à la télévision». 3) «Le style de ce roman est simple parce qu’il est conçu pour être compris de la part des enfants». 4) «Publié, en version anglaise à New York en 1943».',
          q: PP_EXAM,
          tr: PP_EXAM_TR,
          trOwn: true,
          parts: [
            { q: 'Quel est le titre et qui est l’écrivain du roman cité dans le texte ?', points: [P('Le titre est Le Petit Prince', 'petit prince'), P('l’écrivain est Antoine de Saint-Exupéry.', 'exupery', 'antoine')], mark: 20 },
            { q: 'Où est-ce que « Le Petit Prince » a eu des adaptations ?', points: [P('Sur le grand écran', 'grand ecran', 'cinema'), P('puis à la télévision.', 'television')], mark: 20 },
            { q: 'Pourquoi le style de ce roman est simple ?', points: [P('Parce qu’il est conçu pour être compris de la part des enfants.', 'enfants', 'compris')], mark: 20 },
            { q: 'Où et quand ce roman a-t-il été publié en version anglaise ?', points: [P('À New York', 'new york'), P('en 1943.', '1943')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 34,
          why: 'الكتاب ص 90 – 91 (نص الاستماع، تمارين ص 34 – 35): 1) و 2) «William Denby Hanna … est un producteur et auteur américain d’origine syrienne». 3) «il a commencé sa carrière dans les films d’animation à Hollywood». 4) «fondent leur propre maison de production, Hanna-Barbera».',
          q: HANNA,
          tr: HANNA_TR,
          trOwn: true,
          parts: [
            { q: 'Qui est William Hanna ?', points: [P('C’est un producteur et auteur américain d’origine syrienne.', 'producteur', 'auteur')], mark: 20 },
            { q: 'Quelle est l’origine de William Hanna ?', points: [P('Il est d’origine syrienne.', 'syrienne', 'syrie')], mark: 20 },
            { q: 'Où a-t-il commencé sa carrière ?', points: [P('Dans les films d’animation à Hollywood.', 'hollywood', 'animation')], mark: 20 },
            { q: 'Qu’est-ce que William Hanna et Joseph Barbera ont fondé ?', points: [P('Ils ont fondé leur propre maison de production, Hanna-Barbera.', 'maison de production', 'production')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 19,
          why: 'كتاب الأنشطة ص 47 (تفريغ الاستماع ص 19): 1) «C’est le compositeur syrien Suheil ARAFA». 2) «il a commencé sa carrière comme compositeur des chansons pour les grands chanteurs arabes». 3) «il a composé les pistes musicales de nombreux films». 4) «Ensuite, il est devenu chef d’orchestre de la télévision syrienne».',
          q: ARAFA,
          tr: ARAFA_TR,
          trOwn: true,
          parts: [
            { q: 'De qui parle-t-on dans ce document ?', points: [P('On parle du compositeur syrien Suheil ARAFA.', 'arafa', 'compositeur')], mark: 20 },
            { q: 'Comment a-t-il commencé sa carrière ?', points: [P('Comme compositeur des chansons pour les grands chanteurs arabes.', 'chansons', 'chanteurs')], mark: 20 },
            { q: 'Qu’est-ce qu’il a composé au cinéma ?', points: [P('Il a composé les pistes musicales de nombreux films.', 'pistes musicales', 'pistes')], mark: 20 },
            { q: 'Qu’est-ce qu’il est devenu ensuite ?', points: [P('Il est devenu chef d’orchestre de la télévision syrienne.', 'orchestre')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 45,
          why: 'الكتاب ص 45: 1) القصة بين «le père» و«son fils de 5 ans». 2) «Je gagne 3000 L.S. par heure». 3) «Puis-je acheter une heure de ton temps papa ?». 4) الولد بدو يتعشى مع أبوه، والأب «le cœur brisé … lui a demandé pardon»: الدرس = أهمية قضاء وقت أكثر مع العائلة (الدليل ص 82).',
          q: TEMPS,
          tr: TEMPS_TR,
          trOwn: true,
          parts: [
            { q: 'Qui sont les personnages de ce conte ?', points: [P('Le père', 'pere'), P('et son fils.', 'fils', 'enfant')], mark: 20 },
            { q: 'Combien le père gagne-t-il par heure ?', points: [P('Il gagne 3000 L.S. par heure.', '3000')], mark: 20 },
            { q: 'Qu’est-ce que l’enfant veut acheter avec son argent ?', points: [P('Une heure du temps de son père.', 'une heure', 'temps')], mark: 20 },
            { q: 'Quelle morale peut-on en tirer ?', points: [P('Montrer l’importance de passer plus de temps avec la famille.', 'famille', 'plus de temps')], mark: 20 },
          ],
        },
      ],
    },
  ],
}
