import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 4 «.com»، الدرس 1 «Compréhension et vocabulaire»، الكتاب ص 47 – 53
// (ومعه Goûter à la lecture ص 59 وكتاب الأنشطة ص 26 – 28). المرجع: research/french-grade9/notes/u-4.md
// الأقسام = أجزاء ورقة الفحص: 1 I-A صح/غلط عن النص، 2 I-B المعنى المناسب للكلمة، 3 I-C أسئلة مفتوحة عن النص.
// النصوص: «Le monde des nouvelles technologies» (ص 52)، نص الاستماع «Radio Star FM» (ص 48 – 49، التفريغ ص 91)،
// «La tablette» (كتاب الأنشطة ص 27)، حوار الـ phonotonic (كتاب الأنشطة ص 26، التفريغ ص 48)، الحكاية «L’aigle, l’huître et la corneille» (ص 59).
// النصوص منقولة جمل كاملة متل ما هي بالكتاب بلا إعادة صياغة.

const T_MONDE =
  'Comment vivre sans téléphone ? 54% des adolescents évoquent là une catastrophe ! Le téléphone portable est donc dans toutes les poches, que ce soient celles des adultes ou des adolescents.\n' +
  'Au départ, un « portable » sert à téléphoner et à envoyer des textos ou SMS et puis il sert à prendre des photos, à écouter de la musique, à consulter l’Internet. Aujourd’hui, où que tu te trouves dans le monde, tu peux envoyer tes courriels avec des photos, consulter des sites, des blogs, etc.\n' +
  'En France, des millions de personnes se connectent à Internet par leurs portables. Parmi ces nombreux utilisateurs, il y a beaucoup d’adolescents qui ont accès à Internet en toute liberté et sans contrôle, et cela pose un grand problème. C’est pourquoi les parents doivent avoir des moyens pour contrôler les va-et-vient de leurs enfants.\n' +
  'POP magazine, nº166 Octobre 2011'
const TR_MONDE =
  'كيف نعيش بلا هاتف؟ 54% من المراهقين يرون في ذلك كارثة! فالهاتف المحمول موجود إذن في كل الجيوب، سواء أكانت جيوب البالغين أم المراهقين.\n' +
  'في البداية، كان «المحمول» يُستعمل للاتصال ولإرسال الرسائل النصية أو الـ SMS، ثم صار يُستعمل لالتقاط الصور والاستماع إلى الموسيقى وتصفّح الإنترنت. واليوم، أينما كنت في العالم، يمكنك أن ترسل رسائلك الإلكترونية مع الصور، وأن تتصفّح المواقع والمدوّنات، إلخ.\n' +
  'في فرنسا، يتّصل ملايين الأشخاص بالإنترنت عبر هواتفهم المحمولة. ومن بين هؤلاء المستخدمين الكثيرين، هناك كثير من المراهقين الذين يصلون إلى الإنترنت بحرّية تامّة ومن دون رقابة، وهذا يطرح مشكلة كبيرة. لذلك يجب أن يكون لدى الأهل وسائل لمراقبة ذهاب أولادهم وإيابهم.\n' +
  'مجلة POP، العدد 166، تشرين الأول 2011'

const T_RADIO =
  'Le journaliste : Bonjour, ici Radio « Star FM ». Nous avons avec nous Mme Dupont, ingénieur, et M. Legrand, professeur, pour parler du numérique. Mme Dupont, est-ce que la technologie nous rend idiots ?\n' +
  'Mme Dupont : Non, ça ne rend pas idiot. C’est aller chercher l’information quand j’en ai besoin. Les outils technologiques enrichissent nos sources d’information.\n' +
  'Le journaliste : Qu’en pensez-vous M. Legrand ?\n' +
  'M. Legrand : À mon avis, l’utilisation abusive de ces outils perd le temps et nuit à la santé et aux relations sociales.\n' +
  'Le journaliste : Donc, Monsieur, vous êtes contre.\n' +
  'M. Legrand : Pas du tout ! Mais, il faut avoir des pauses sociales. C’est nécessaire ! Arrêter pour prendre un café avec les amis ou faire un tour dans un parc.\n' +
  'Le journaliste : Je vous remercie.'
const TR_RADIO =
  'الصحفي: مرحباً، هنا راديو «Star FM». معنا السيدة دوبون، مهندسة، والسيد لوغران، أستاذ، للحديث عن العالم الرقمي. سيدة دوبون، هل تجعلنا التكنولوجيا أغبياء؟\n' +
  'السيدة دوبون: لا، هي لا تجعلنا أغبياء. إنها الذهاب للبحث عن المعلومة عندما أحتاج إليها. الأدوات التكنولوجية تُغني مصادر معلوماتنا.\n' +
  'الصحفي: ما رأيك يا سيد لوغران؟\n' +
  'السيد لوغران: برأيي، الاستعمال المفرط لهذه الأدوات يضيّع الوقت ويضرّ بالصحة وبالعلاقات الاجتماعية.\n' +
  'الصحفي: إذن يا سيدي، أنت ضدّها.\n' +
  'السيد لوغران: أبداً! لكن يجب أن نأخذ استراحات اجتماعية. هذا ضروري! أن نتوقف لنشرب القهوة مع الأصدقاء أو نتنزّه في حديقة.\n' +
  'الصحفي: أشكركما.'

const T_TABLETTE =
  'La tablette\n' +
  'Pour vous, est-il nécessaire de porter votre appareil numérique avec vous ?\n' +
  'Alors, la tablette vous offre cette occasion.\n' +
  'C’est un outil plus petit et plus léger que l’ordinateur portable, mais avec sa petite taille, il a d’excellentes utilisations ; il vous permet de naviguer sur Internet et de télécharger beaucoup d’applications. Avec cet outil, vous pouvez travailler, jouer ou regarder des vidéos chez vous ou à l’extérieur.\n' +
  'En plus, la tablette a un écran tactile et séparé du clavier, ce qui la fait, à la fois, un ordinateur et un téléphone mobile. N’oublions pas sa batterie qui a une longue vie.\n' +
  'Maintenant, pensez-vous à acheter une tablette ?\n' +
  'www.vietechno.com'
const TR_TABLETTE =
  'الجهاز اللوحي\n' +
  'بالنسبة إليكم، هل من الضروري أن تحملوا جهازكم الرقمي معكم؟\n' +
  'إذن، الجهاز اللوحي يقدّم لكم هذه الفرصة.\n' +
  'إنه أداة أصغر وأخفّ من الحاسوب المحمول، لكنه مع حجمه الصغير له استعمالات ممتازة؛ فهو يسمح لكم بتصفّح الإنترنت وتحميل كثير من التطبيقات. بهذه الأداة يمكنكم أن تعملوا أو تلعبوا أو تشاهدوا الفيديوهات في البيت أو خارجه.\n' +
  'إضافة إلى ذلك، للجهاز اللوحي شاشة لمس منفصلة عن لوحة المفاتيح، وهذا يجعله في الوقت نفسه حاسوباً وهاتفاً محمولاً. ولا ننسَ بطاريته التي تدوم طويلاً.\n' +
  'والآن، هل تفكّرون في شراء جهاز لوحي؟\n' +
  'www.vietechno.com'

const T_PHONO =
  'Carl : Avec les nouvelles technologies, on peut créer de la musique. Tu sais Marc ?\n' +
  'Marc : C’est vrai Carl ? Mais comment ?\n' +
  'Carl : C’est avec les services en ligne. Cela transforme notre façon de créer de la musique.\n' +
  'Marc : Ah oui, c’est vrai ! Je connais aussi le phonotonic.\n' +
  'Carl : Ah bon ! C’est quoi ?\n' +
  'Marc : C’est une autre manière de création ; cet objet connecté crée de la musique à partir des mouvements corporels en les transformant en son et en rythme.\n' +
  'Carl : À mon avis, cela permet à tout le monde de faire sa propre musique.\n' +
  'Marc : Voilà, avec phonotonic, on est tous musiciens !'
const TR_PHONO =
  'كارل: بالتكنولوجيا الحديثة يمكننا أن نصنع الموسيقى. هل تعرف يا مارك؟\n' +
  'مارك: حقاً يا كارل؟ لكن كيف؟\n' +
  'كارل: بالخدمات على الإنترنت. هذا يغيّر طريقتنا في صنع الموسيقى.\n' +
  'مارك: آه نعم، هذا صحيح! وأنا أعرف أيضاً الـ phonotonic.\n' +
  'كارل: حقاً! ما هو؟\n' +
  'مارك: إنه طريقة أخرى للإبداع؛ هذا الجهاز المتّصل يصنع الموسيقى انطلاقاً من حركات الجسم بتحويلها إلى صوت وإيقاع.\n' +
  'كارل: برأيي، هذا يسمح للجميع بأن يصنعوا موسيقاهم الخاصة.\n' +
  'مارك: هكذا، مع الـ phonotonic، كلّنا موسيقيون!'

const T_FABLE =
  'L’aigle, l’huître et la corneille\n' +
  'Un aigle voulait manger une huître,\n' +
  'mais il ne trouvait pas le moyen de l’ouvrir.\n' +
  'Une corneille lui conseilla de s’envoler\n' +
  'le plus haut possible et de laisser tomber\n' +
  'l’huître pour la casser.\n' +
  'L’aigle écouta son avis.\n' +
  'et lorsqu’il fut très haut dans le ciel,\n' +
  'il lâcha sa proie, qui sous le choc s’ouvrit.\n' +
  'La corneille restée à terre,\n' +
  's’en saisait et s’en régala\n' +
  'sous les yeux de l’aigle, bien déconfit.\n' +
  'Fable grecque « ÉSOPE »'
const TR_FABLE =
  'النسر والمحارة والغراب\n' +
  'أراد نسرٌ أن يأكل محارة،\n' +
  'لكنه لم يجد طريقة لفتحها.\n' +
  'فنصحه غرابٌ بأن يطير\n' +
  'إلى أعلى ما يمكن وأن يُسقط\n' +
  'المحارة ليكسرها.\n' +
  'فعمل النسر بنصيحته.\n' +
  'وعندما صار عالياً جداً في السماء،\n' +
  'أفلت فريسته، فانفتحت من شدّة الصدمة.\n' +
  'أما الغراب الذي بقي على الأرض،\n' +
  'فأمسك بها وتلذّذ بأكلها\n' +
  'أمام عينَي النسر الخائب.\n' +
  'حكاية يونانية «إيسوب»'

export const fr_4_1: LessonContent = {
  id: 'fr-4-1',
  title: 'Compréhension et vocabulaire',
  pages: '47 – 53',
  unitKey: 'fr-4',
  rules: { page: '48', lines: [] },
  sections: [
    // ───────────── I-A: صح أو غلط ─────────────
    {
      q: 1,
      title: '',
      page: '48 – 53',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 52,
          why: 'الكتاب ص 52: Compréhension de l’écrit «Le monde des nouvelles technologies» (POP magazine).',
          q: T_MONDE,
          tr: TR_MONDE,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'Dans ce texte, il s’agit d’une interview.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'يتعلّق الأمر في هذا النص بمقابلة.', why: 'الكتاب ص 53 B1: النص «un article» — مصدره «POP magazine, nº166 Octobre 2011».' },
                { q: 'Le portable est utilisé par des personnes de plusieurs âges.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'يستعمل المحمولَ أشخاصٌ من أعمار مختلفة.', why: 'الكتاب ص 53 C1: «Le téléphone portable est donc dans toutes les poches, que ce soient celles des adultes ou des adolescents.»' },
                { q: 'Dans ce document, on parle d’une catastrophe naturelle.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'في هذه الوثيقة يجري الحديث عن كارثة طبيعية.', why: 'الكتاب ص 53 B2: on parle «de l’utilisation du téléphone portable» — «catastrophe» بالنص يعني حياة بلا هاتف.' },
                { q: 'Selon le texte, il y a plusieurs utilisations du portable.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'حسب النص، للمحمول استعمالات متعددة.', why: 'الكتاب ص 53 C2: «un « portable » sert à téléphoner et à envoyer des textos ou SMS et puis il sert à prendre des photos, à écouter de la musique, à consulter l’Internet.»' },
                { q: 'Dans ce texte, on cite un effet négatif de l’utilisation de l’Internet.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'في هذا النص يُذكر أثر سلبي لاستعمال الإنترنت.', why: 'الكتاب ص 53 C3: «des adolescents qui ont accès à Internet en toute liberté et sans contrôle, et cela pose un grand problème.»' },
                { q: 'Selon le texte, les parents n’ont pas besoin de contrôler leurs enfants.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'حسب النص، الأهل لا يحتاجون إلى مراقبة أولادهم.', why: 'الكتاب ص 53 C4: «les parents doivent avoir des moyens pour contrôler les va-et-vient de leurs enfants.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 49,
          why: 'الكتاب ص 48 – 49: Compréhension orale «Radio Star FM» — التفريغ الكتاب ص 91.',
          q: T_RADIO,
          tr: TR_RADIO,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'Dans ce document, il s’agit d’une rencontre à la radio.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'يتعلّق الأمر في هذه الوثيقة بلقاء في الإذاعة.', why: 'الكتاب ص 49 B1: «Bonjour, ici Radio « Star FM ». Nous avons avec nous Mme Dupont… et M. Legrand…»' },
                { q: 'M. Legrand est contre l’utilisation des nouvelles technologies.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'السيد لوغران ضدّ استعمال التكنولوجيا الحديثة.', why: 'الكتاب ص 49 C1: «Donc, Monsieur, vous êtes contre. — Pas du tout ! Mais, il faut avoir des pauses sociales.»' },
                { q: 'Selon M. Legrand, ces outils peuvent augmenter les sources d’information.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'حسب السيد لوغران، هذه الأدوات يمكن أن تزيد مصادر المعلومات.', why: 'الكتاب ص 49 C2: هي Mme Dupont اللي قالت «Les outils technologiques enrichissent nos sources d’information.»' },
                { q: 'Selon Mme Dupont, l’utilisation de ces outils nuit à la santé.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'حسب السيدة دوبون، استعمال هذه الأدوات يضرّ بالصحة.', why: 'الكتاب ص 49 C3: هو M. Legrand اللي قال «l’utilisation abusive de ces outils perd le temps et nuit à la santé».' },
                { q: 'D’après elle, grâce à ces outils, l’information est disponible quand on a besoin.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'حسبها، بفضل هذه الأدوات تكون المعلومة متاحة عند الحاجة.', why: 'الكتاب ص 49 C4: «C’est aller chercher l’information quand j’en ai besoin.»' },
                { q: 'Selon M. Legrand, ces outils servent à faire des pauses sociales.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'حسب السيد لوغران، هذه الأدوات تُستعمل لأخذ استراحات اجتماعية.', why: 'الكتاب ص 49 C5: الاستراحات الاجتماعية هي توقّف عن الأدوات: «Arrêter pour prendre un café avec les amis ou faire un tour dans un parc.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 27,
          why: 'كتاب الأنشطة ص 27: Compréhension écrite «La tablette».',
          q: T_TABLETTE,
          tr: TR_TABLETTE,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'Dans ce texte, on présente un appareil technologique.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'في هذا النص يُقدَّم جهاز تكنولوجي.', why: 'كتاب الأنشطة ص 28 (5a): «C’est un outil plus petit et plus léger que l’ordinateur portable».' },
                { q: 'Ce texte est tiré d’un site Web.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'هذا النص مأخوذ من موقع إلكتروني.', why: 'كتاب الأنشطة ص 27 (4B): المصدر «www.vietechno.com».' },
                { q: 'Cet appareil peut être utilisé partout.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'يمكن استعمال هذا الجهاز في كل مكان.', why: 'كتاب الأنشطة ص 28 (5b): «vous pouvez travailler, jouer ou regarder des vidéos chez vous ou à l’extérieur.»' },
                { q: 'La tablette ne sert pas à voir des films.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'الجهاز اللوحي لا يُستعمل لمشاهدة الأفلام.', why: 'كتاب الأنشطة ص 28 (5c): «vous pouvez… regarder des vidéos».' },
                { q: 'Dans ce texte, on trouve des effets négatifs de la tablette.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'نجد في هذا النص آثاراً سلبية للجهاز اللوحي.', why: 'كتاب الأنشطة ص 27 (4C): النص بيذكر «des effets positifs de la tablette» بس: «il a d’excellentes utilisations».' },
                { q: 'Selon le texte, la tablette remplace trois outils.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'حسب النص، الجهاز اللوحي يحلّ محلّ ثلاث أدوات.', why: 'كتاب الأنشطة ص 28 (5e): «ce qui la fait, à la fois, un ordinateur et un téléphone mobile» — أداتين بس.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 26,
          why: 'كتاب الأنشطة ص 26: Compréhension orale (حوار Carl و Marc) — التفريغ كتاب الأنشطة ص 48.',
          q: T_PHONO,
          tr: TR_PHONO,
          trOwn: true,
          parts: [
            {
              q: 'Répondez par « Vrai » ou « Faux » :',
              steps: [
                { q: 'Ce document est une conversation.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'هذه الوثيقة محادثة.', why: 'كتاب الأنشطة ص 26 (1A): حوار بين Carl و Marc — «Ce document est une conversation».' },
                { q: 'Dans ce document, on parle d’un instrument musical.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'في هذه الوثيقة يجري الحديث عن آلة موسيقية.', why: 'كتاب الأنشطة ص 26 (1B): on parle «d’un outil technologique»: «cet objet connecté crée de la musique».' },
                { q: 'L’Internet nous offre des services pour créer de la musique.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'الإنترنت يقدّم لنا خدمات لصنع الموسيقى.', why: 'كتاب الأنشطة ص 26 (2a): «C’est avec les services en ligne. Cela transforme notre façon de créer de la musique.»' },
                { q: 'C’est Carl qui présente un appareil pour faire de la musique.', choices: ['Vrai', 'Faux'], answer: 1, mark: 10, tr: 'كارل هو الذي يقدّم جهازاً لصنع الموسيقى.', why: 'كتاب الأنشطة ص 26 (2b): هو Marc: «Je connais aussi le phonotonic.»' },
                { q: 'Selon Marc, chacun de nous peut créer de la musique.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'حسب مارك، كل واحد منا يستطيع أن يصنع الموسيقى.', why: 'كتاب الأنشطة ص 26 (2c): «Voilà, avec phonotonic, on est tous musiciens !»' },
                { q: 'Le phonotonic est un outil qui sert à faire de la musique à partir des mouvements du corps.', choices: ['Vrai', 'Faux'], answer: 0, mark: 10, tr: 'الـ phonotonic أداة تُستعمل لصنع الموسيقى انطلاقاً من حركات الجسم.', why: 'كتاب الأنشطة ص 26 (2d): «cet objet connecté crée de la musique à partir des mouvements corporels» — Corporel : relatif au corps.' },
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
      page: '48 – 59',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 52,
          why: 'الكتاب ص 52: مربع Vocabulaire تحت نص «Le monde des nouvelles technologies».',
          q: T_MONDE,
          tr: TR_MONDE,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Catastrophe = ……', choices: ['création', 'désastre', 'liberté', 'contrôle'], answer: 1, mark: 10, tr: 'كارثة = ……', why: 'الكتاب ص 52: Vocabulaire «Catastrophe : désastre».' },
                { q: 'Avoir accès à = ……', choices: ['participer à', 'parler à', 'arriver à', 'penser à'], answer: 2, mark: 10, tr: 'الوصول إلى = ……', why: 'الكتاب ص 52: Vocabulaire «Avoir accès à : arriver à».' },
                { q: 'Textos = ……', choices: ['messages', 'poches', 'sites', 'photos'], answer: 0, mark: 10, tr: 'رسائل نصية = ……', why: 'الكتاب ص 52: Vocabulaire «Textos : messages».' },
                { q: 'Évoquer = ……', choices: ['faire disparaître', 'faire apparaître', 'faire tomber', 'faire peur'], answer: 1, mark: 10, tr: 'يستحضر = ……', why: 'الكتاب ص 52: Vocabulaire «Évoquer : faire apparaître».' },
                { q: 'Adolescents = ……', choices: ['personnes qui ont plus de 20 ans', 'enfants de moins de 5 ans', 'garçons et filles entre 12 ans et 18 ans', 'parents des enfants'], answer: 2, mark: 10, tr: 'المراهقون = ……', why: 'الكتاب ص 52: Vocabulaire «Adolescents : garçons et filles entre 12 ans et 18 ans».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 48,
          why: 'الكتاب ص 48: مربع Vocabulaire تبع نص الاستماع «Radio Star FM» (التفريغ ص 91).',
          q: T_RADIO,
          tr: TR_RADIO,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Idiot = ……', choices: ['intelligent', 'stupide', 'gentil', 'malade'], answer: 1, mark: 10, tr: 'غبي = ……', why: 'الكتاب ص 48: Vocabulaire «Idiot : stupide».' },
                { q: 'Outil = ……', choices: ['objet', 'avis', 'temps', 'parc'], answer: 0, mark: 10, tr: 'أداة = ……', why: 'الكتاب ص 48: Vocabulaire «Outil : objet».' },
                { q: 'Enrichir = ……', choices: ['rendre pauvre', 'rendre idiot', 'rendre riche', 'rendre visite'], answer: 2, mark: 10, tr: 'يُغني = ……', why: 'الكتاب ص 48: Vocabulaire «Enrichir : rendre riche».' },
                { q: 'Nuire à = ……', choices: ['faire du bien à', 'faire du mal à', 'penser à', 'téléphoner à'], answer: 1, mark: 10, tr: 'يضرّ بـ = ……', why: 'الكتاب ص 48: Vocabulaire «Nuire à : faire du mal à».' },
                { q: 'Abusif = ……', choices: ['nécessaire', 'social', 'numérique', 'excessif'], answer: 3, mark: 10, tr: 'مُفرِط = ……', why: 'الكتاب ص 48: Vocabulaire «Abusif : excessif».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 59,
          why: 'الكتاب ص 59: Goûter à la lecture «L’aigle, l’huître et la corneille» — مربع «Pour mieux comprendre».',
          q: T_FABLE,
          tr: TR_FABLE,
          trOwn: true,
          parts: [
            {
              q: 'Choisissez, d’après le texte, le sens convenable :',
              steps: [
                { q: 'Lâcher = ……', choices: ['prendre par la main', 'laisser quelque chose tomber', 'ouvrir quelque chose', 'manger vite'], answer: 1, mark: 10, tr: 'يُفلت = ……', why: 'الكتاب ص 59: Pour mieux comprendre «Lâcher : laisser quelque chose tomber».' },
                { q: 'Se régaler = ……', choices: ['avoir plaisir à manger', 'avoir peur', 'avoir faim', 'refuser de manger'], answer: 0, mark: 10, tr: 'يتلذّذ = ……', why: 'الكتاب ص 59: Pour mieux comprendre «Se régaler : avoir plaisir à manger».' },
                { q: 'Saisir = ……', choices: ['laisser tomber', 'regarder', 'prendre par la main', 'casser'], answer: 2, mark: 10, tr: 'يمسك = ……', why: 'الكتاب ص 59: Pour mieux comprendre «Saisir : prendre par la main» — بالنص مطبوعة «s’en saisait» (يعني s’en saisit: أمسكها).' },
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
      page: '48 – 59',
      hint: '',
      items: [
        {
          kind: 'case',
          page: 52,
          why: 'الكتاب ص 52: 1) العنوان «Le monde des nouvelles technologies» والمصدر بالآخر «POP magazine, nº166 Octobre 2011». 2) «Le téléphone portable est donc dans toutes les poches, que ce soient celles des adultes ou des adolescents». 3) «Au départ, un « portable » sert à téléphoner et à envoyer des textos ou SMS». 4) «beaucoup d’adolescents qui ont accès à Internet en toute liberté et sans contrôle, et cela pose un grand problème. C’est pourquoi les parents doivent…».',
          q: T_MONDE,
          tr: TR_MONDE,
          trOwn: true,
          parts: [
            { q: 'Quel est le titre du texte et d’où est-il tiré ?', points: [P('Le titre est « Le monde des nouvelles technologies » et il est tiré de POP magazine.', 'nouvelles technologies', 'pop magazine')], mark: 20 },
            { q: 'Où trouve-t-on aujourd’hui le téléphone portable ?', points: [P('Le téléphone portable est dans toutes les poches, celles des adultes ou des adolescents.', 'poches', 'adultes', 'adolescents')], mark: 20 },
            { q: 'À quoi servait le téléphone portable au départ ?', points: [P('Au départ, il servait à téléphoner et à envoyer des textos ou SMS.', 'telephoner', 'textos', 'sms')], mark: 20 },
            { q: 'Pourquoi les parents doivent-ils avoir des moyens pour contrôler leurs enfants ?', points: [P('Parce que beaucoup d’adolescents ont accès à Internet en toute liberté et sans contrôle, et cela pose un grand problème.', 'sans controle', 'liberte', 'probleme')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 49,
          why: 'الكتاب ص 91 (نص الاستماع، تمارين ص 48 – 49): 1) «Bonjour, ici Radio « Star FM »». 2) «Nous avons avec nous Mme Dupont, ingénieur, et M. Legrand, professeur». 3) Mme Dupont: «C’est aller chercher l’information quand j’en ai besoin. Les outils technologiques enrichissent nos sources d’information». 4) M. Legrand: «il faut avoir des pauses sociales … prendre un café avec les amis ou faire un tour dans un parc».',
          q: T_RADIO,
          tr: TR_RADIO,
          trOwn: true,
          parts: [
            { q: 'Où se passe la scène ?', points: [P('À la radio, à Radio « Star FM ».', 'radio', 'star fm')], mark: 20 },
            { q: 'Qui sont les invités du journaliste ?', points: [P('Mme Dupont, ingénieur, et M. Legrand, professeur.', 'dupont', 'legrand')], mark: 20 },
            { q: 'Selon Mme Dupont, pourquoi la technologie ne rend pas idiot ?', points: [P('Parce que c’est aller chercher l’information quand on en a besoin ; les outils technologiques enrichissent nos sources d’information.', 'chercher', 'information', 'enrichissent')], mark: 20 },
            { q: 'Selon M. Legrand, qu’est-ce qu’il faut faire ?', points: [P('Il faut avoir des pauses sociales : prendre un café avec les amis ou faire un tour dans un parc.', 'pauses sociales', 'cafe', 'parc')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 27,
          why: 'كتاب الأنشطة ص 27: 1) المصدر بالآخر «www.vietechno.com» (موقع إنترنت). 2) «il vous permet de naviguer sur Internet et de télécharger beaucoup d’applications. Avec cet outil, vous pouvez travailler, jouer ou regarder des vidéos». 3) «chez vous ou à l’extérieur». 4) «la tablette a un écran tactile et séparé du clavier, ce qui la fait, à la fois, un ordinateur et un téléphone mobile».',
          q: T_TABLETTE,
          tr: TR_TABLETTE,
          trOwn: true,
          parts: [
            { q: 'D’où est tiré ce texte ?', points: [P('D’un site Web : www.vietechno.com.', 'site', 'vietechno')], mark: 20 },
            { q: 'Selon le texte, quelles sont les utilisations de la tablette ? Citez-en deux.', points: [P('Elle permet de naviguer sur Internet.', 'naviguer'), P('Elle permet de télécharger beaucoup d’applications.', 'telecharger', 'applications'), P('On peut travailler avec la tablette.', 'travailler'), P('On peut jouer avec la tablette.', 'jouer'), P('On peut regarder des vidéos.', 'videos')], need: 2, mark: 20 },
            { q: 'Où peut-on utiliser la tablette ?', points: [P('Chez nous ou à l’extérieur.', 'chez', 'exterieur')], mark: 20 },
            { q: 'Pourquoi la tablette est-elle, à la fois, un ordinateur et un téléphone mobile ?', points: [P('Parce qu’elle a un écran tactile et séparé du clavier.', 'ecran tactile', 'clavier')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 59,
          why: 'الكتاب ص 59: 1) بالآخر «Fable grecque « ÉSOPE »» — حكاية (fable) بأبيات. 2) الحكاية بين «Un aigle» و«Une corneille». 3) المؤلف «ÉSOPE». 4) «Une corneille lui conseilla de s’envoler le plus haut possible et de laisser tomber l’huître pour la casser.»',
          q: T_FABLE,
          tr: TR_FABLE,
          trOwn: true,
          parts: [
            { q: 'Qu’est-ce qu’on vient de lire ?', points: [P('Une fable grecque (en vers).', 'fable')], mark: 20 },
            { q: 'Qui sont les personnages ?', points: [P('L’aigle', 'aigle'), P('la corneille', 'corneille')], mark: 20 },
            { q: 'Qui est l’auteur ?', points: [P('Ésope.', 'esope')], mark: 20 },
            { q: 'Qu’est-ce que la corneille conseilla à l’aigle ?', points: [P('De s’envoler le plus haut possible et de laisser tomber l’huître pour la casser.', 'envoler', 'laisser tomber', 'casser')], mark: 20 },
          ],
        },
      ],
    },
  ],
}
