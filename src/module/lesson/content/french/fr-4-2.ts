import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 4 «.com»، الدرس 2 «Mes outils et expression écrite»، الكتاب ص 54 – 60
// (ومعه كتاب الأنشطة ص 28 – 30). المرجع: research/french-grade9/notes/u-4.md
// الأقسام = أجزاء ورقة الفحص: 4 II اختر الجواب الصح (القواعد: le C.O.I ص 54 + l’imparfait ص 55)،
// 5 III-29 رتّب من 1 لـ 5، 6 III-30 التعبير الكتابي (Je produis ص 57 = موضوع دورة 2026 رقم 30 B).
// من دورة 2026: سؤال القواعد 20 (imparfait) والموضوع 30 B.

export const fr_4_2: LessonContent = {
  id: 'fr-4-2',
  title: 'Le complément d’objet indirect (C.O.I) · L’imparfait',
  pages: '54 – 60',
  unitKey: 'fr-4',
  rules: { page: '54', lines: [] },
  sections: [
    // ───────────── II: اختر الجواب الصح ─────────────
    {
      q: 4,
      title: '',
      page: '54 – 55',
      hint: '',
      items: [
        // ── le C.O.I (الكتاب ص 54) ──
        { kind: 'mcq', page: 54, q: 'À quoi penses-tu ? - Je pense …… mes vacances.', options: ['de', 'à', 'du', 'des'], answer: 1, tr: 'بماذا تفكّر؟ - أفكّر في عطلتي.', why: 'الكتاب ص 54 A4: «Je pense à mes vacances.» — penser à: الـ C.O.I بيجي بعد حرف الجر à.' },
        { kind: 'mcq', page: 54, q: 'Que fait Sami ? - Il s’occupe …… son petit frère.', options: ['à', 'au', 'de', 'le'], answer: 2, tr: 'ماذا يفعل سامي؟ - إنه يعتني بأخيه الصغير.', why: 'الكتاب ص 54 A2: «Il s’occupe de son petit frère.» — s’occuper de + C.O.I.' },
        { kind: 'mcq', page: 54, q: 'Tu te souviens …… dernier weekend ? - Oui, c’était super !', options: ['au', 'du', 'de la', 'le'], answer: 1, tr: 'هل تتذكّر عطلة نهاية الأسبوع الماضية؟ - نعم، كانت رائعة!', why: 'الكتاب ص 54 A5: «Tu te souviens du dernier weekend ?» — se souvenir de، و de + le = du.' },
        { kind: 'mcq', page: 54, q: 'Mon amie parle toujours …… ses vêtements, c’est ennuyeux !', options: ['de', 'à', 'aux', 'du'], answer: 0, tr: 'صديقتي تتحدّث دائماً عن ملابسها، هذا مملّ!', why: 'الكتاب ص 54 A6: «Mon amie parle toujours de ses vêtements» — parler de + C.O.I.' },
        { kind: 'mcq', page: 54, q: 'Non, mais je téléphone …… Rami pour savoir de ses nouvelles.', options: ['de', 'du', 'à', 'au'], answer: 2, tr: 'لا، لكنني أتّصل برامي لأطمئنّ عليه.', why: 'الكتاب ص 54 A3: «je téléphone à Rami pour savoir de ses nouvelles.» — téléphoner à + اسم علم.' },
        { kind: 'mcq', page: 54, q: 'Je pense …… dernières vacances.', options: ['à', 'aux', 'des', 'au'], answer: 1, tr: 'أفكّر في العطلة الماضية.', why: 'الكتاب ص 54 D1: «Je pense aux dernières vacances.» — à + les = aux (الاسم جمع).' },
        { kind: 'mcq', page: 54, q: 'Nous avons téléphoné …… nos parents.', options: ['à', 'aux', 'de', 'des'], answer: 0, tr: 'اتّصلنا بأهلنا.', why: 'الكتاب ص 54 D5: «Nous avons téléphoné à nos parents.» — قبل الصفة الملكية (nos) منحط à بس.' },
        { kind: 'mcq', page: 54, q: 'Dans la phrase « La mère prépare un gâteau à ses enfants. », le C.O.I est :', options: ['La mère', 'un gâteau', 'prépare', 'à ses enfants'], answer: 3, tr: 'في جملة «الأم تحضّر كعكة لأولادها»، المفعول به غير المباشر هو:', why: 'الكتاب ص 54 D2: الـ C.O.I «à ses enfants» (بعد حرف الجر à)، و«un gâteau» C.O.D.' },
        { kind: 'mcq', page: 54, q: 'Dans la phrase « Je me souviens de mes dernières aventures. », le C.O.I est :', options: ['Je', 'me souviens', 'de mes dernières aventures', 'dernières'], answer: 2, tr: 'في جملة «أتذكّر مغامراتي الأخيرة»، المفعول به غير المباشر هو:', why: 'الكتاب ص 54 D3: «Je me souviens de mes dernières aventures.» — se souvenir de + C.O.I.' },
        { kind: 'mcq', page: 54, q: 'Dans la phrase « Tu vois Fouad ? », « Fouad » est :', options: ['un C.O.I', 'un C.O.D', 'un sujet', 'une préposition'], answer: 1, tr: 'في جملة «هل ترى فؤاد؟»، «فؤاد» هو:', why: 'الكتاب ص 54 A (الجدول): «vois – Fouad» → C.O.D، لأنو بيجي مباشرة بعد الفعل بلا حرف جر.' },
        { kind: 'mcq', page: 54, q: 'Le C.O.I subit l’action du sujet de manière …… .', options: ['directe', 'indirecte', 'verbale', 'rapide'], answer: 1, tr: 'المفعول به غير المباشر يقع عليه فعل الفاعل بطريقة ……', why: 'الكتاب ص 54 C: «Il subit l’action du sujet de manière indirecte.»' },
        { kind: 'mcq', page: 54, q: 'Le C.O.I répond aux questions : ……', options: ['« qui ? » et « quoi ? »', '« où ? » et « quand ? »', '« à qui ? », « à quoi ? », « de qui ? », « de quoi ? »', '« comment ? » et « pourquoi ? »'], answer: 2, tr: 'المفعول به غير المباشر يجيب عن الأسئلة: ……', why: 'الكتاب ص 54 C: «Il complète un verbe suivi de la préposition « à » ou « de » et répond aux questions : « à qui », « à quoi », « de qui », « de quoi ».»' },
        { kind: 'mcq', page: 28, q: 'Sami offre une tablette …… son frère comme cadeau.', options: ['du', 'à', 'au', 'des'], answer: 1, tr: 'سامي يهدي أخاه جهازاً لوحياً كهدية.', why: 'كتاب الأنشطة ص 28 (6a): C.O.D «une tablette»، C.O.I «à son frère».' },
        { kind: 'mcq', page: 28, q: 'Je dis bonjour …… professeur.', options: ['à', 'aux', 'du', 'au'], answer: 3, tr: 'ألقي التحية على الأستاذ.', why: 'كتاب الأنشطة ص 28 (6b): C.O.I «au professeur» — à + le = au.' },
        { kind: 'mcq', page: 28, q: 'Le vendeur parle …… avantages du Smartphone.', options: ['des', 'aux', 'de', 'du'], answer: 0, tr: 'البائع يتحدّث عن مزايا الهاتف الذكي.', why: 'كتاب الأنشطة ص 28 (6e): «Le vendeur parle des avantages du Smartphone.» — parler de، و de + les = des.' },
        { kind: 'mcq', page: 28, q: 'Dans la phrase « Nadine a envoyé un SMS à son oncle. », le C.O.D est :', options: ['un SMS', 'à son oncle', 'Nadine', 'a envoyé'], answer: 0, tr: 'في جملة «أرسلت نادين رسالة قصيرة لعمّها»، المفعول به المباشر هو:', why: 'كتاب الأنشطة ص 28 (6c): C.O.D «un SMS» (مباشرة بعد الفعل)، و C.O.I «à son oncle».' },
        { kind: 'mcq', page: 28, q: 'La mère s’occupe …… .', options: ['à son bébé', 'son bébé', 'le bébé', 'de son bébé'], answer: 3, tr: 'الأم تعتني بطفلها.', why: 'كتاب الأنشطة ص 28 (7e) والكتاب ص 54: «Il s’occupe de son petit frère.» — s’occuper de + C.O.I.' },

        // ── l’imparfait (الكتاب ص 55) ──
        { kind: 'mcq', page: 55, q: 'Hier, je suis allé dans la forêt avec mes amis. Il …… beau !', options: ['fait', 'fera', 'faisait', 'va faire'], answer: 2, tr: 'أمس ذهبت إلى الغابة مع أصدقائي. كان الطقس جميلاً!', why: 'الكتاب ص 55 A(a): «Il faisait beau !» — وصف بالماضي ← imparfait.' },
        { kind: 'mcq', page: 55, q: 'Hier, le ciel …… bleu.', options: ['est', 'était', 'sera', 'va être'], answer: 1, tr: 'أمس كانت السماء زرقاء.', why: 'الكتاب ص 55 A(a): «Le ciel était bleu.» — وصف بالماضي (Hier) ← imparfait.' },
        { kind: 'mcq', page: 55, q: 'Rami ! Hier, tu …… malade ? - Oui, mais aujourd’hui ça va !', options: ['était', 'étiez', 'étions', 'étais'], answer: 3, tr: 'رامي! أمس كنت مريضاً؟ - نعم، لكنني اليوم بخير!', why: 'الكتاب ص 55 A(b): «Hier, tu étais malade ?» — être بالـ imparfait مع tu: étais.' },
        { kind: 'mcq', page: 55, q: 'Monsieur, je vous remercie. Vous …… gentil avec nous !', options: ['étiez', 'étais', 'était', 'étaient'], answer: 0, tr: 'سيدي، أشكرك. كنت لطيفاً معنا!', why: 'الكتاب ص 55 A(c): «Vous étiez gentil avec nous !» — vous ← iez.' },
        { kind: 'mcq', page: 55, q: 'Hier, il y …… beaucoup de monde. C’était superbe !', options: ['a', 'avait', 'aura', 'avaient'], answer: 1, tr: 'أمس كان هناك كثير من الناس. كان ذلك رائعاً!', why: 'الكتاب ص 55 A(a): «Il y avait beaucoup de monde.» — nous avons ← av + ait.' },
        { kind: 'mcq', page: 55, q: 'Elles …… les affaires. (finir)', options: ['finissait', 'finissions', 'finissaient', 'finissiez'], answer: 2, tr: 'كنّ ينهين الأغراض.', why: 'الكتاب ص 55 D1: «Elles finissaient les affaires.» — nous finissons ← finiss + aient مع Elles.' },
        { kind: 'mcq', page: 55, q: 'Nous …… vite. (manger)', options: ['mangeait', 'mangions', 'mangiez', 'mangeaient'], answer: 1, tr: 'كنّا نأكل بسرعة.', why: 'الكتاب ص 55 D2: «Nous mangions vite.» — nous ← ions.' },
        { kind: 'mcq', page: 55, q: 'Vous …… vos devoirs rapidement. (écrire)', options: ['écriviez', 'écrivais', 'écrivions', 'écrivaient'], answer: 0, tr: 'كنتم تكتبون وظائفكم بسرعة.', why: 'الكتاب ص 55 D3: «Vous écriviez vos devoirs rapidement.» — nous écrivons ← écriv + iez.' },
        { kind: 'mcq', page: 55, q: 'Nous jouons → Ils …… .', options: ['jouait', 'jouions', 'jouaient', 'jouiez'], answer: 2, tr: 'نحن نلعب ← هم كانوا يلعبون.', why: 'الكتاب ص 55 B: «Jouer – Nous jouons – Ils jouaient».' },
        { kind: 'mcq', page: 55, q: 'L’imparfait est formé d’un radical tiré du verbe conjugué au présent avec le pronom …… .', options: ['« je »', '« tu »', '« vous »', '« nous »'], answer: 3, tr: 'يتكوّن الماضي الناقص من جذر مأخوذ من الفعل المصرّف في المضارع مع الضمير ……', why: 'الكتاب ص 55 C2: «… au présent avec le pronom « nous », on supprime (ons) et on ajoute les terminaisons : ais – ais – ait – ions – iez – aient».' },
        { kind: 'mcq', page: 29, q: 'Les enfants …… toujours des émoticons.', options: ['envoyais', 'envoyaient', 'envoyait', 'envoyiez'], answer: 1, tr: 'كان الأطفال يرسلون دائماً الوجوه التعبيرية.', why: 'كتاب الأنشطة ص 29 (8a): «envoyaient» — الفاعل جمع (Les enfants = ils) ← aient.' },
        { kind: 'mcq', page: 29, q: 'Tous les soirs, Sami …… sur Internet.', options: ['surfais', 'surfions', 'surfaient', 'surfait'], answer: 3, tr: 'كل مساء كان سامي يتصفّح الإنترنت.', why: 'كتاب الأنشطة ص 29 (8b): «surfait» — عادة بالماضي، Sami = il ← ait.' },
        { kind: 'mcq', page: 29, q: 'L’année passée, je …… des photos sur Instagram.', options: ['publiais', 'publiiez', 'publiait', 'publiaient'], answer: 0, tr: 'في السنة الماضية كنت أنشر صوراً على إنستغرام.', why: 'كتاب الأنشطة ص 29 (8c): «publiais» — je ← ais.' },
        { kind: 'mcq', page: 29, q: 'Vous …… déjà de la musique ?', options: ['écoutaient', 'écoutions', 'écoutiez', 'écoutait'], answer: 2, tr: 'هل كنتم تستمعون إلى الموسيقى من قبل؟', why: 'كتاب الأنشطة ص 29 (8d): «écoutiez» — vous ← iez.' },
        { kind: 'mcq', page: 29, exam: { year: 2026 }, q: 'Quand elle avait quinze ans, ses parents ……. à Paris.', options: ['habitaient', 'habitiez', 'habitait', 'habitais'], answer: 0, tr: 'عندما كان عمرها خمسة عشر عاماً، كان أهلها يسكنون في باريس.', why: 'كتاب الأنشطة ص 29 (8e): «ses parents habitaient à Paris» — ses parents = ils ← aient (دورة 2026 سؤال 20).' },
        { kind: 'mcq', page: 29, q: 'Il …… une fois une petite fille qui aimait se promener dans la forêt.', options: ['est', 'était', 'sera', 'étaient'], answer: 1, tr: 'كان يا ما كان فتاة صغيرة تحبّ التنزّه في الغابة.', why: 'كتاب الأنشطة ص 29 (9): «Il était une fois une petite fille…» — être بالـ imparfait: il était.' },
        { kind: 'mcq', page: 29, q: 'La grand-mère était toujours malade, elle ne …… pas quitter le lit.', options: ['pouvais', 'pouvaient', 'pouvait', 'pouviez'], answer: 2, tr: 'كانت الجدّة مريضة دائماً، لم تكن تستطيع مغادرة السرير.', why: 'كتاب الأنشطة ص 29 (9): «elle ne pouvait pas quitter le lit» — nous pouvons ← pouv + ait.' },
        { kind: 'mcq', page: 55, q: 'L’année dernière, l’écologiste …… la situation de l’eau en Inde.', options: ['va expliquer', 'explique', 'expliquera', 'expliquait'], answer: 3, tr: 'في السنة الماضية كان عالم البيئة يشرح وضع المياه في الهند.', why: 'الكتاب ص 55 C1: «L’imparfait indique une action passée.» — L’année dernière = ماضي ← expliquait.' },
      ],
    },

    // ───────────── III-29: رتّب من 1 لـ 5 ─────────────
    {
      q: 5,
      title: '',
      page: '26 – 30',
      hint: '',
      items: [
        {
          kind: 'order',
          page: 30,
          q: 'Remettez ce texte dans l’ordre de 1 à 5 :',
          steps: [
            P('L’ordinateur portable est un outil facile à porter.', 'ordinateur portable', 'facile'),
            P('On l’utilise pour surfer sur Internet, chercher des informations, ...', 'surfer', 'chercher'),
            P('lire des livres et stocker des vidéos.', 'lire', 'stocker'),
            P('On peut aussi chatter sur Facebook ou Télégramme.', 'chatter', 'facebook'),
            P('En plus, on peut télécharger de nouveaux films.', 'en plus', 'telecharger'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا النص من 1 إلى 5: الحاسوب المحمول أداة سهلة الحمل. نستعمله لتصفّح الإنترنت والبحث عن المعلومات… وقراءة الكتب وتخزين الفيديوهات. ويمكننا أيضاً الدردشة على فيسبوك أو تلغرام. إضافة إلى ذلك، يمكننا تحميل أفلام جديدة.',
          why: 'كتاب الأنشطة ص 30 (11): الترتيب 1 b – 2 e – 3 a – 4 d – 5 c — التعريف بالأداة أولاً، بعدين «On l’utilise pour…» وتكملتها بحرف صغير «lire…»، بعدين «aussi»، وبالآخر «En plus».',
        },
        {
          kind: 'order',
          page: 49,
          q: 'Voici un extrait d’une conversation sur la nouvelle technologie. Remettez ce dialogue dans l’ordre de 1 à 5 :',
          steps: [
            P('Est-ce que la nouvelle technologie nous rend idiots ?', 'rend idiots'),
            P('Non, ça ne rend pas stupide, les outils numériques enrichissent nos sources d’information.', 'stupide', 'enrichissent'),
            P('Alors, pour toi, ces outils n’ont pas d’effets négatifs ?', 'effets negatifs'),
            P('À mon avis, l’utilisation abusive du numérique perd le temps et nuit aux relations sociales.', 'abusive', 'nuit'),
            P('Tu as raison, c’est pourquoi on doit avoir des pauses sociales.', 'raison', 'pauses sociales'),
          ],
          mark: 40,
          tr: 'إليك مقطعاً من محادثة عن التكنولوجيا الحديثة. أعد ترتيب الحوار من 1 إلى 5: هل تجعلنا التكنولوجيا الحديثة أغبياء؟ - لا، لا تجعلنا أغبياء، الأدوات الرقمية تُغني مصادر معلوماتنا. - إذن، برأيك، ليس لهذه الأدوات آثار سلبية؟ - برأيي، الاستعمال المفرط للرقمي يضيّع الوقت ويضرّ بالعلاقات الاجتماعية. - معك حق، لذلك يجب أن نأخذ استراحات اجتماعية.',
          why: 'النص: الحوار بيبلش بالسؤال «Est-ce que la nouvelle technologie nous rend idiots ?»، وجوابه «Non, ça ne rend pas stupide…». بعدين السؤال التاني «Alors, pour toi, ces outils n’ont pas d’effets négatifs ?» وجوابه «À mon avis, l’utilisation abusive…»، وبالآخر الموافقة «Tu as raison, c’est pourquoi on doit avoir des pauses sociales.» الأفكار نفسها بنص الاستماع الكتاب ص 91 (Mme Dupont و M. Legrand).',
        },
        {
          kind: 'order',
          page: 26,
          q: 'Remettez ce dialogue dans l’ordre de 1 à 5 :',
          steps: [
            P('Carl : Avec les nouvelles technologies, on peut créer de la musique. Tu sais Marc ?', 'creer', 'musique'),
            P('Marc : C’est vrai Carl ? Mais comment ?', 'mais comment'),
            P('Carl : C’est avec les services en ligne. Cela transforme notre façon de créer de la musique.', 'services en ligne'),
            P('Marc : Ah oui, c’est vrai ! Je connais aussi le phonotonic.', 'connais', 'phonotonic'),
            P('Carl : Ah bon ! C’est quoi ?', 'c est quoi', 'ah bon'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا الحوار من 1 إلى 5: كارل: بالتكنولوجيا الحديثة يمكننا أن نصنع الموسيقى. هل تعرف يا مارك؟ - مارك: حقاً يا كارل؟ لكن كيف؟ - كارل: بالخدمات على الإنترنت. هذا يغيّر طريقتنا في صنع الموسيقى. - مارك: آه نعم، هذا صحيح! وأنا أعرف أيضاً الـ phonotonic. - كارل: حقاً! ما هو؟',
          why: 'كتاب الأنشطة ص 26 (التفريغ ص 48): الفكرة ← «Mais comment ?» ← الجواب «avec les services en ligne» ← «Je connais aussi le phonotonic» ← «C’est quoi ?».',
        },
        {
          kind: 'order',
          page: 27,
          q: 'Remettez ce texte dans l’ordre de 1 à 5 :',
          steps: [
            P('Pour vous, est-il nécessaire de porter votre appareil numérique avec vous ?', 'necessaire', 'porter'),
            P('Alors, la tablette vous offre cette occasion.', 'alors', 'occasion'),
            P('C’est un outil plus petit et plus léger que l’ordinateur portable, mais avec sa petite taille, il a d’excellentes utilisations…', 'plus petit', 'leger'),
            P('En plus, la tablette a un écran tactile et séparé du clavier, ce qui la fait, à la fois, un ordinateur et un téléphone mobile.', 'en plus', 'ecran tactile'),
            P('Maintenant, pensez-vous à acheter une tablette ?', 'maintenant', 'acheter'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا النص من 1 إلى 5: بالنسبة إليكم، هل من الضروري أن تحملوا جهازكم الرقمي معكم؟ إذن، الجهاز اللوحي يقدّم لكم هذه الفرصة. إنه أداة أصغر وأخفّ من الحاسوب المحمول. إضافة إلى ذلك، للجهاز اللوحي شاشة لمس منفصلة عن لوحة المفاتيح. والآن، هل تفكّرون في شراء جهاز لوحي؟',
          why: 'كتاب الأنشطة ص 27: «La tablette» — سؤال ← «Alors…» الجواب ← وصف الأداة ← «En plus…» ← الخاتمة «Maintenant… ?». (الجملة التالتة مقصوصة لحد الفاصلة المنقوطة بالكتاب.)',
        },
      ],
    },

    // ───────────── III-30: التعبير الكتابي ─────────────
    {
      q: 6,
      title: '',
      page: '49 – 57',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 57,
          exam: { year: 2026 },
          q:
            'Dans ton blog, tu écris un article pour montrer à tes amis deux avantages et un effet nocif d’un outil technologique de ton choix. (50 mots au minimum)\n' +
            '- un titre et la source (Mon blog)\n' +
            '- introduction : présente l’outil\n' +
            '- développement : deux avantages et un effet nocif\n' +
            '- conclusion : ton avis\n' +
            '- vocabulaire de la technologie',
          points: [
            P('Mon blog : le Smartphone. Aujourd’hui, je vous présente mon outil préféré : le Smartphone.', 'smartphone', 'outil'),
            P('D’abord, il sert à chatter avec mes amis et à envoyer des SMS et des photos.', 'chatter', 'envoyer', 'sms'),
            P('Ensuite, il permet de naviguer sur Internet et de chercher des informations pour mes devoirs.', 'naviguer', 'internet', 'informations'),
            P('Mais l’utilisation abusive du Smartphone nuit à la santé et fait perdre le temps.', 'abusive', 'nuit', 'sante'),
            P('Alors, il faut faire des pauses sociales avec les amis.', 'pauses sociales'),
            P('Et vous, qu’en pensez-vous ?', 'pensez'),
          ],
          need: 3,
          mark: 60,
          tr: 'في مدوّنتك، تكتب مقالاً لتُظهر لأصدقائك ميزتين وأثراً ضاراً لأداة تكنولوجية من اختيارك (50 كلمة على الأقل).',
          why: 'الكتاب ص 57: Je produis D — نفس موضوع دورة 2026 رقم 30 B حرفياً. شكل المقال (كتاب الأنشطة ص 30 «Je m’évalue»): titre + source، مقدمة وعرض وخاتمة، مفردات التكنولوجيا. والمفردات من الكتاب ص 48 و 51 (chatter, envoyer, naviguer, nuire à, abusif, pauses sociales).',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 30,
          q:
            'Tu es journaliste dans un magazine. Tu as visité un salon des nouvelles technologies. Écris un article pour montrer les avantages d’un outil numérique de ton choix ! (Tu écris au moins 3 avantages)\n' +
            '- un titre et la source\n' +
            '- trois paragraphes : introduction, développement, conclusion\n' +
            '- un outil technologique et trois de ses avantages\n' +
            '- vocabulaire de la technologie',
          points: [
            P('La tablette, un outil formidable ! Hier, j’ai visité un salon des nouvelles technologies.', 'salon', 'tablette'),
            P('J’ai découvert la tablette, un outil plus petit et plus léger que l’ordinateur portable.', 'plus petit', 'leger'),
            P('Premier avantage : elle permet de naviguer sur Internet et de télécharger des applications.', 'naviguer', 'telecharger', 'applications'),
            P('Deuxième avantage : on peut travailler, jouer ou regarder des vidéos chez soi ou à l’extérieur.', 'travailler', 'videos', 'exterieur'),
            P('Troisième avantage : sa batterie a une longue vie.', 'batterie', 'longue vie'),
            P('À mon avis, c’est un outil très utile pour tout le monde.', 'avis', 'utile'),
          ],
          need: 3,
          mark: 60,
          tr: 'أنت صحفي في مجلة. زرت معرضاً للتكنولوجيا الحديثة. اكتب مقالاً لتُظهر مزايا أداة رقمية من اختيارك! (اكتب 3 مزايا على الأقل)',
          why: 'كتاب الأنشطة ص 30 (12): Production écrite — شبكة «Je m’évalue»: titre + source، trois paragraphes، un outil technologique et trois de ses avantages. المزايا بالنموذج من نص «La tablette» كتاب الأنشطة ص 27.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 49,
          q:
            'Selon toi, est-ce que les nouvelles technologies nous rendent idiots ? Pourquoi ? (50 mots au minimum)\n' +
            '- donne ton avis (À mon avis…)\n' +
            '- deux avantages des nouvelles technologies\n' +
            '- un effet négatif et une solution',
          points: [
            P('À mon avis, les nouvelles technologies ne nous rendent pas idiots.', 'avis', 'rendent pas idiots'),
            P('Elles nous aident à chercher l’information quand on en a besoin.', 'chercher', 'information'),
            P('Les outils technologiques enrichissent nos sources d’information.', 'enrichissent', 'sources'),
            P('Avec le Smartphone, je chatte avec mes amis et j’envoie des méls.', 'chatte', 'envoie'),
            P('Mais l’utilisation abusive de ces outils perd le temps et nuit à la santé.', 'abusive', 'nuit', 'temps'),
            P('Il faut donc faire des pauses sociales.', 'pauses sociales'),
          ],
          need: 3,
          mark: 60,
          tr: 'برأيك، هل تجعلنا التكنولوجيا الحديثة أغبياء؟ لماذا؟',
          why: 'الكتاب ص 49: Je produis D — الجواب المتوقع بالدليل ص 90: «Je pense que les nouvelles technologies nous aident à chatter avec les amis.» والأفكار من نص الاستماع ص 91 (Mme Dupont / M. Legrand).',
        },
      ],
    },
  ],
}
