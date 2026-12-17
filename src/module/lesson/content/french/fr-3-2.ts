import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 3 «La culture»، الدرس 2 «Mes outils et expression écrite»،
// الكتاب ص 40 – 46 (مع ترتيب النص ص 37 والـ Je produis ص 35 و 39)، كتاب الأنشطة ص 21 – 23. المرجع: research/french-grade9/notes/u-3.md
// الأقسام = أجزاء ورقة الفحص: 4 (II) اختر الجواب الصح: Le futur proche (ص 40) و Le passé récent (ص 41)،
// 5 (III-29) رتّب النص، 6 (III-30) التعبير الكتابي (تقديم شخص مشهور / رواية / فيلم).
// من دورة 2026: سؤال 18 (futur proche) وسؤال 23 (passé récent).

const MCQ_FP = (s: string) => `الكتاب ص 40: «${s}» — Le futur proche = aller au présent + infinitif.`

export const fr_3_2: LessonContent = {
  id: 'fr-3-2',
  title: 'Futur proche · Passé récent',
  pages: '40 – 46',
  unitKey: 'fr-3',
  rules: {
    page: '40',
    lines: [
      'Pour exprimer une action qui va se dérouler dans un avenir très proche du présent, on utilise le futur proche. Il se forme avec le verbe « aller » conjugué au présent, suivi de l’infinitif du verbe à conjuguer. (p. 40)',
      'Pour exprimer une action qui se passe juste avant le moment où l’on parle : on utilise le passé récent. Il est formé du verbe « venir » conjugué au présent + la préposition « de » + l’infinitif du verbe à conjuguer. (p. 41)',
    ],
  },
  sections: [
    // ───────────── II: اختر الجواب الصح ─────────────
    {
      q: 4,
      title: '',
      page: '40 – 41',
      hint: '',
      items: [
        // دورة 2026
        { kind: 'mcq', page: 40, exam: { year: 2026 }, q: 'Le professeur ……… dans dix minutes.', options: ['a commencé', 'vient de commencer', 'va commencer', 'commençait'], answer: 2, tr: 'سيبدأ الأستاذ بعد عشر دقائق.', why: 'الكتاب ص 40: «Le match va commencer dans 3 minutes» — «dans dix minutes» = مستقبل قريب ← futur proche: va commencer.' },
        { kind: 'mcq', page: 41, exam: { year: 2026 }, q: 'Il y a quelques instants, les bénévoles ………', options: ['entrent', 'viennent d’entrer', 'vont entrer', 'entreront'], answer: 1, tr: 'منذ لحظات قليلة، دخل المتطوعون للتو.', why: 'الكتاب ص 41: «L’enseignant vient d’entrer il y a 3 minutes.» — «il y a quelques instants» = ماضي قريب ← passé récent، ils ← viennent d’entrer.' },

        // Le futur proche (ص 40)
        { kind: 'mcq', page: 40, q: 'Dans deux heures, je ……… à la campagne.', options: ['vais partir', 'viens de partir', 'vas partir', 'allons partir'], answer: 0, tr: 'بعد ساعتين، سأذهب إلى الريف.', why: 'الكتاب ص 40 (C1): «Dans deux heures, je (partir) … (Futur proche)» → vais partir — je ← vais.' },
        { kind: 'mcq', page: 40, q: 'L’émission ……… dans cinq minutes.', options: ['vient de commencer', 'a commencé', 'commençait', 'va commencer'], answer: 3, tr: 'سيبدأ البرنامج بعد خمس دقائق.', why: 'الكتاب ص 40 (C2): «L’émission (commencer) … dans cinq minutes. (Futur proche)» → va commencer — «dans cinq minutes» مستقبل قريب.' },
        { kind: 'mcq', page: 40, q: 'Dépêche-toi ! Le train ……… dans un instant.', options: ['vient de partir', 'va partir', 'est parti', 'partait'], answer: 1, tr: 'أسرع! سينطلق القطار بعد لحظة.', why: MCQ_FP('Dépêche-toi ! Le train va partir dans un instant.') + ' — «dans un instant» قريب جداً.' },
        { kind: 'mcq', page: 40, q: 'Le match va commencer dans 3 minutes ; on ……… bien s’amuser.', options: ['vais', 'vas', 'va', 'vont'], answer: 2, tr: 'ستبدأ المباراة بعد 3 دقائق؛ سنستمتع كثيراً.', why: MCQ_FP('Le match va commencer dans 3 minutes ; on va bien s’amuser.') + ' — on ← va.' },
        { kind: 'mcq', page: 21, q: 'Prochainement, cet auteur ……… son nouveau roman.', options: ['vont publier', 'va publier', 'vient de publier', 'a publié'], answer: 1, tr: 'قريباً، سينشر هذا المؤلف روايته الجديدة.', why: 'كتاب الأنشطة ص 21 (6a): «Prochainement, cet auteur va publier son nouveau roman.» — «prochainement» مستقبل قريب، il ← va.' },
        { kind: 'mcq', page: 21, q: 'Avec Ward, nous ……… l’histoire de Blanche-Neige et les sept nains.', options: ['vais lire', 'allez lire', 'allons lire', 'vont lire'], answer: 2, tr: 'مع وَرد، سنقرأ قصة بياض الثلج والأقزام السبعة.', why: 'كتاب الأنشطة ص 21 (6b): «nous allons lire» — futur proche، nous ← allons.' },
        { kind: 'mcq', page: 21, q: 'Entrons vite ! Le film ……… .', options: ['vais commencer', 'vas commencer', 'va commencer', 'vont commencer'], answer: 2, tr: 'لندخل بسرعة! سيبدأ الفيلم.', why: 'كتاب الأنشطة ص 21 (6c): «Le film va commencer.» — futur proche، le film (il) ← va.' },
        { kind: 'mcq', page: 21, q: 'Dans cette émission, je ……… la vie de notre chanteur préféré.', options: ['vais présenter', 'va présenter', 'vas présenter', 'allons présenter'], answer: 0, tr: 'في هذا البرنامج، سأقدّم حياة مغنّينا المفضّل.', why: 'كتاب الأنشطة ص 21 (6d): «je vais présenter» — futur proche، je ← vais.' },
        { kind: 'mcq', page: 21, q: 'Mesdames et messieurs, préparez vos caméras, vous ……… la Tour Eiffel.', options: ['venez de voir', 'allons voir', 'allez voir', 'vont voir'], answer: 2, tr: 'سيداتي سادتي، جهّزوا كاميراتكم، سترون برج إيفل.', why: 'كتاب الأنشطة ص 21 (8a): «vous allez voir la Tour Eiffel» — جهّزوا الكاميرات يعني لسّا رح تشوفوه ← futur proche، vous ← allez.' },
        { kind: 'mcq', page: 21, q: 'Nous ……… bientôt déménager dans un appartement plus grand.', options: ['allons', 'venons de', 'allez', 'vont'], answer: 0, tr: 'سننتقل قريباً إلى شقة أكبر.', why: 'كتاب الأنشطة ص 21 (8e): «Nous allons bientôt déménager» — «bientôt» مستقبل قريب، nous ← allons.' },
        { kind: 'mcq', page: 21, q: 'Éteins ton portable ! La scène ……… dans quelques secondes.', options: ['vient de commencer', 'va commencer', 'a commencé', 'commençait'], answer: 1, tr: 'أطفئ هاتفك! سيبدأ المشهد بعد بضع ثوانٍ.', why: 'كتاب الأنشطة ص 21 (8f): «La scène va commencer dans quelques secondes.» — «dans quelques secondes» ← futur proche.' },
        { kind: 'mcq', page: 40, q: 'Nous allons partir en vacances ……… .', options: ['dans deux heures', 'la semaine passée', 'le mois dernier', 'il y a deux heures'], answer: 0, tr: 'سنذهب في عطلة بعد ساعتين.', why: 'الكتاب ص 40: مؤشرات المستقبل القريب «dans un instant, dans 3 minutes» — مع futur proche منحط «dans + مدة»، مو «il y a» أو «dernier».' },
        { kind: 'mcq', page: 40, q: 'Nous ……… dans un instant.', options: ['arrivions', 'venons d’arriver', 'sommes arrivés', 'allons arriver'], answer: 3, tr: 'سنصل بعد لحظة.', why: MCQ_FP('Le train va partir dans un instant.') + ' — «dans un instant» ← nous allons arriver.' },
        { kind: 'mcq', page: 40, q: 'Attends-moi ! ……… prêt dans 5 minutes.', options: ['J’étais', 'Je vais être', 'J’ai été', 'Je viens d’être'], answer: 1, tr: 'انتظرني! سأكون جاهزاً بعد 5 دقائق.', why: MCQ_FP('Le match va commencer dans 3 minutes') + ' — «dans 5 minutes» ← je vais être.' },
        { kind: 'mcq', page: 40, q: 'Ils ……… partir dans un instant.', options: ['va', 'vont', 'allons', 'allez'], answer: 1, tr: 'سينطلقون بعد لحظة.', why: 'الكتاب ص 40: futur proche = «aller» au présent + infinitif — ils ← vont (aller : je vais, tu vas, il va, nous allons, vous allez, ils vont).' },

        // Futur proche أو futur simple (ص 40 A و C3)
        { kind: 'mcq', page: 40, q: 'Le mois prochain, mon père ……… du voyage.', options: ['arriverai', 'arrivera', 'arriveras', 'arriveront'], answer: 1, tr: 'في الشهر القادم، سيعود أبي من السفر.', why: 'الكتاب ص 40 (C3): «Le mois prochain, mon père (arriver) … (Futur simple)» → arrivera — mon père (il) ← -a.' },
        { kind: 'mcq', page: 40, q: 'L’année prochaine, je ……… en France pour continuer mes études.', options: ['voyagera', 'voyageras', 'voyagerai', 'voyagerons'], answer: 2, tr: 'في العام القادم، سأسافر إلى فرنسا لمتابعة دراستي.', why: 'الكتاب ص 40 (A): «L’année prochaine, je voyagerai en France pour continuer mes études.» — futur simple مع «l’année prochaine»، je ← -ai.' },
        { kind: 'mcq', page: 40, q: 'Dans quelques années, l’eau ……… plus rare.', options: ['deviendrai', 'deviendras', 'deviendront', 'deviendra'], answer: 3, tr: 'بعد بضع سنوات، سيصبح الماء أندر.', why: 'الكتاب ص 40 (A): «Dans quelques années, l’eau deviendra plus rare.» — futur simple، l’eau (elle) ← deviendra.' },

        // Le passé récent (ص 41)
        { kind: 'mcq', page: 41, q: 'L’enseignant ……… il y a 3 minutes.', options: ['va entrer', 'vient d’entrer', 'entrera', 'viennent d’entrer'], answer: 1, tr: 'دخل المعلم للتو منذ 3 دقائق.', why: 'الكتاب ص 41 (A): «L’enseignant vient d’entrer il y a 3 minutes.» — passé récent = venir + de + infinitif (de ← d’ قبل حرف علة).' },
        { kind: 'mcq', page: 41, q: 'Je n’ai pas faim, je ……… il y a quelques instants.', options: ['vais manger', 'vient de manger', 'viens de manger', 'mangerai'], answer: 2, tr: 'لست جائعاً، لقد أكلت للتو منذ لحظات.', why: 'الكتاب ص 41 (A): «Je n’ai pas faim, je viens de manger il y a quelques instants.» — passé récent، je ← viens.' },
        { kind: 'mcq', page: 41, q: 'La cloche ……… il y a cinq minutes.', options: ['viens de sonner', 'vient de sonner', 'viennent de sonner', 'venons de sonner'], answer: 1, tr: 'رنّ الجرس للتو منذ خمس دقائق.', why: 'الكتاب ص 41 (C1): «La cloche (sonner) … il y a cinq minutes.» → vient de sonner — la cloche (elle) ← vient.' },
        { kind: 'mcq', page: 41, q: 'Sami et Pierre ……… il y a deux minutes.', options: ['vient de sortir', 'viennent de sortir', 'venez de sortir', 'vont sortir'], answer: 1, tr: 'خرج سامي وبيير للتو منذ دقيقتين.', why: 'الكتاب ص 41 (C2): → viennent de sortir — Sami et Pierre (ils) ← viennent، و«il y a deux minutes» ← passé récent.' },
        { kind: 'mcq', page: 41, q: 'Nous ……… il y a quelques instants.', options: ['venons de partir', 'venez de partir', 'allons partir', 'viennent de partir'], answer: 0, tr: 'غادرنا للتو منذ لحظات.', why: 'الكتاب ص 41 (C3): → venons de partir — nous ← venons، و«il y a quelques instants» ← passé récent.' },
        { kind: 'mcq', page: 21, q: 'Cette chanteuse ……… son nouvel album.', options: ['viens d’enregistrer', 'vient d’enregistrer', 'viennent d’enregistrer', 'venons d’enregistrer'], answer: 1, tr: 'سجّلت هذه المغنية للتو ألبومها الجديد.', why: 'كتاب الأنشطة ص 21 (7a): «Cette chanteuse vient d’enregistrer son nouvel album.» — elle ← vient.' },
        { kind: 'mcq', page: 21, q: 'Les librairies ……… une deuxième édition de mon roman.', options: ['vient de demander', 'viens de demander', 'viennent de demander', 'venez de demander'], answer: 2, tr: 'طلبت المكتبات للتو طبعة ثانية من روايتي.', why: 'كتاب الأنشطة ص 21 (7b): «Les librairies viennent de demander …» — elles ← viennent.' },
        { kind: 'mcq', page: 21, q: 'Ce scénariste ……… un nouveau film adapté d’un roman célèbre.', options: ['vient de écrire', 'vient d’écrire', 'viennent d’écrire', 'venez d’écrire'], answer: 1, tr: 'كتب كاتب السيناريو هذا للتو فيلماً جديداً مقتبساً من رواية مشهورة.', why: 'كتاب الأنشطة ص 21 (7c): «Ce scénariste vient d’écrire …» — il ← vient، و de ← d’ قبل حرف العلة (écrire).' },
        { kind: 'mcq', page: 21, q: 'Vous ……… l’affiche de la semaine culturelle du lycée !', options: ['venons de rédiger', 'viennent de rédiger', 'vient de rédiger', 'venez de rédiger'], answer: 3, tr: 'لقد كتبتم للتو ملصق الأسبوع الثقافي للثانوية!', why: 'كتاب الأنشطة ص 21 (7d): «Vous venez de rédiger …» — vous ← venez.' },
        { kind: 'mcq', page: 21, q: 'Yasmina est là ? - Désolé, elle ……… il y a 2 minutes.', options: ['va sortir', 'vient de sortir', 'sortira', 'viennent de sortir'], answer: 1, tr: 'هل ياسمينة هنا؟ - آسف، لقد خرجت للتو منذ دقيقتين.', why: 'كتاب الأنشطة ص 21 (8b): «elle vient de sortir il y a 2 minutes» — «il y a 2 minutes» ← passé récent.' },
        { kind: 'mcq', page: 21, q: 'Michel, veux-tu déjeuner avec nous ? - Merci, je ……… .', options: ['vais manger', 'viens de manger', 'mangerai', 'vient de manger'], answer: 1, tr: 'ميشيل، هل تريد أن تتغدى معنا؟ - شكراً، لقد أكلت للتو.', why: 'كتاب الأنشطة ص 21 (8c): «Merci, je viens de manger.» — رفض لأنو أكل هلّق ← passé récent، je ← viens.' },
        { kind: 'mcq', page: 21, q: 'Regarde ! Le frigo est plein, je ……… les courses.', options: ['vais faire', 'viens de faire', 'ferai', 'vient de faire'], answer: 1, tr: 'انظر! البراد ممتلئ، لقد تسوّقت للتو.', why: 'كتاب الأنشطة ص 21 (8d): «je viens de faire les courses» — البراد مليان يعني التسوّق صار هلّق ← passé récent.' },
        { kind: 'mcq', page: 41, q: 'Le vainqueur ……… la ligne d’arrivée il y a quelques instants.', options: ['passera', 'vient de passer', 'va passer', 'passait'], answer: 1, tr: 'عبر الفائز خط الوصول للتو منذ لحظات.', why: 'الكتاب ص 40 – 41: رسمة «Il vient de gagner» و«… il y a quelques instants» ← passé récent: vient de passer.' },
        { kind: 'mcq', page: 41, q: 'Je viens de manger ……… .', options: ['dans un instant', 'l’année prochaine', 'il y a quelques instants', 'dans trois minutes'], answer: 2, tr: 'لقد أكلت للتو منذ لحظات.', why: 'الكتاب ص 41 (A): «je viens de manger il y a quelques instants» — مع passé récent منحط «il y a + مدة»؛ «dans …» و«prochaine» للمستقبل.' },
        { kind: 'mcq', page: 41, q: '……… , j’ai visité Palmyre.', options: ['L’année prochaine', 'Dans quelques années', 'Dans un instant', 'L’année dernière'], answer: 3, tr: 'في العام الماضي، زرت تدمر.', why: 'الكتاب ص 41 (A): «L’année dernière, j’ai visité Palmyre.» — j’ai visité ماضي (passé composé) ← «l’année dernière».' },
      ],
    },

    // ───────────── III-29: رتّب النص ─────────────
    {
      q: 5,
      title: '',
      page: '37 – 43',
      hint: '',
      items: [
        {
          kind: 'order',
          page: 37,
          mark: 40,
          q: 'Remets les phrases suivantes dans le bon ordre pour obtenir un texte cohérent !',
          tr: 'أعد ترتيب الجمل التالية للحصول على نص مترابط! (تقديم ممثل سوري مشهور)',
          steps: [
            P('Je vais vous présenter un acteur syrien très célèbre.', 'presenter', 'acteur syrien'),
            P('Gassan Massoud a commencé sa carrière comme enseignant à l’institut supérieur des sciences théâtrales.', 'enseignant', 'institut'),
            P('Puis, il a joué plusieurs films syriens et internationaux comme « Le Royaume du ciel ».', 'royaume', 'puis'),
            P('En 2020, il est revenu à la télévision comme acteur dans une série policière.', '2020', 'serie policiere'),
          ],
          why: 'الكتاب ص 37 (Je produis C)، الدليل ص 67: 4 – 2 – 3 – 1 — تقديم ← بداية المسيرة ← Puis ← En 2020.',
        },
        {
          kind: 'order',
          page: 43,
          mark: 40,
          q: 'Mets en bon ordre le résumé du conte Blanche-Neige !',
          tr: 'رتّب ملخّص حكاية بياض الثلج!',
          steps: [
            P('Il était une fois, un roi et une reine qui avaient une fille très belle. Elle s’appelle Blanche-Neige.', 'il etait une fois', 'roi'),
            P('Un jour d’hiver, la reine est morte. Le roi se marie avec une femme méchante. Elle décide de tuer Blanche-Neige parce qu’elle est la plus belle.', 'hiver', 'mechante'),
            P('Elle demande à un homme de tuer la belle fille, mais il n’a pas osé le faire. Il l’a laissée dans la forêt pour vivre dans une maison avec les sept nains.', 'nains', 'foret'),
            P('Un prince, en voyage de chasse, la rencontre et l’admire beaucoup. Ils se marient et vivent un grand bonheur.', 'prince', 'bonheur'),
          ],
          why: 'الكتاب ص 43 (B)، الدليل ص 78: b – a – d – c — situation initiale ← élément déclencheur ← événement perturbant ← situation finale.',
        },
        {
          kind: 'order',
          page: 22,
          mark: 40,
          q: 'Remets le dialogue suivant dans le bon ordre ! (Dans une bibliothèque, deux amis parlent d’un livre.)',
          tr: 'أعد ترتيب الحوار التالي! (في مكتبة، صديقان يتحدثان عن كتاب.)',
          steps: [
            P('Qu’est-ce que tu cherches exactement ?', 'cherches', 'exactement'),
            P('La nouvelle édition de " Les Misérables ".', 'edition', 'miserables'),
            P('J’ai lu plusieurs fois ce roman. J’aime beaucoup les romans réalistes !', 'plusieurs fois', 'realistes'),
            P('Moi aussi, je trouve que Victor Hugo a essayé de décrire la société française au 19e siècle à travers ses personnages comme : Cosette, Jean Valjean, Javert et d’autres.', 'victor hugo', 'cosette'),
            P('C’est un grand auteur, ses œuvres ont une renommée internationale.', 'grand auteur', 'renommee'),
            P('C’est vrai, elles sont traduites en plusieurs langues.', 'traduites', 'langues'),
          ],
          why: 'كتاب الأنشطة ص 22 (10)، الدليل ص 80: d – b – e – c – f – a — سؤال ← جواب ← رأي ← موافقة ← مدح الكاتب ← الترجمات.',
        },
      ],
    },

    // ───────────── III-30: التعبير الكتابي ─────────────
    {
      q: 6,
      title: '',
      page: '35 – 43',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          mark: 60,
          need: 3,
          page: 35,
          q: 'Utilise les informations suivantes pour présenter une personne célèbre !\n- Nom : JOBS\n- Prénom : Steve\n- Origine : Syrienne\n- Métiers : Entrepreneur, inventeur\n- Réussites : L’invention du baladeur numérique et de la tablette tactile',
          tr: 'استخدم المعلومات التالية لتقديم شخص مشهور! (الاسم: جوبز، الاسم الأول: ستيف، الأصل: سوري، المهن: رائد أعمال، مخترع، النجاحات: اختراع المشغّل الرقمي المحمول واللوح اللمسي)',
          points: [
            P('Je vais vous présenter une personne célèbre : Steve Jobs.', 'steve jobs', 'presenter'),
            P('Il est d’origine syrienne.', 'origine syrienne', 'syrienne'),
            P('Il est entrepreneur et inventeur.', 'entrepreneur', 'inventeur'),
            P('Il a connu un grand succès grâce à l’invention du baladeur numérique.', 'baladeur', 'succes'),
            P('Il a aussi inventé la tablette tactile.', 'tablette', 'tactile'),
            P('C’est une personne très célèbre dans le monde entier.', 'celebre', 'monde'),
          ],
          why: 'الكتاب ص 35 (Je produis F)، الدليل ص 66: «Présentation selon les données proposées.» — النموذج منّا من معطيات الجدول؛ مفردات «Mes outils» ص 37: célèbre, connu, succès.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          mark: 60,
          need: 3,
          page: 39,
          q: 'Présente, en quelques lignes, un roman que tu as lu en utilisant les données d’un descriptif !\n- le genre de l’œuvre et le titre\n- le nom de l’écrivain et la date de publication\n- l’idée générale et le public visé\n- la réputation',
          tr: 'قدّم، في بضعة أسطر، رواية قرأتها مستخدماً معطيات النبذة التعريفية! (نوع العمل والعنوان، اسم الكاتب وتاريخ النشر، الفكرة العامة والجمهور المستهدف، الشهرة)',
          points: [
            P('Je vais vous présenter une œuvre littéraire : Le Petit Prince.', 'petit prince', 'oeuvre litteraire'),
            P('C’est un roman d’Antoine de Saint-Exupéry.', 'exupery', 'antoine'),
            P('Il est publié en version anglaise à New York en 1943, puis en version française à Paris en 1945.', '1943', 'publie'),
            P('Chaque chapitre relate une rencontre du petit prince avec des gens adultes.', 'chapitre', 'adultes'),
            P('Le style est simple parce qu’il est conçu pour les enfants.', 'enfants', 'simple'),
            P('C’est le deuxième ouvrage le plus traduit au monde.', 'traduit', 'deuxieme'),
          ],
          why: 'الكتاب ص 39 (Je produis E)، الدليل ص 71 – 72: Réponse libre؛ عناصر الـ descriptif: le genre de l’œuvre, le nom de l’écrivain, le titre, la date de publication, l’idée générale, le public visé, la réputation — النموذج منّا من نص ص 38.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          mark: 60,
          need: 3,
          page: 43,
          q: 'En profitant de l’activité B et des données de l’affiche ci-dessous, écris une présentation du film « Blanche-Neige » !\n- Blanche-Neige et les 7 nains — Un film de Caroline Thompson\n- (Adapté d’un conte populaire)\n- Kristin Kreuk, Miranda Richardson, Tom Irwin\n- Sorti en 2001',
          tr: 'مستفيداً من النشاط B ومعطيات الملصق أدناه، اكتب تقديماً لفيلم «بياض الثلج»! (بياض الثلج والأقزام السبعة — فيلم لكارولين طومسون — مقتبس من حكاية شعبية — الممثلون — صدر عام 2001)',
          points: [
            P('Je vais vous présenter le film « Blanche-Neige et les 7 nains ».', 'blanche', 'nains'),
            P('C’est un film de Caroline Thompson, adapté d’un conte populaire.', 'caroline thompson', 'conte populaire'),
            P('Il est sorti en 2001.', '2001'),
            P('Les acteurs principaux sont Kristin Kreuk, Miranda Richardson et Tom Irwin.', 'kristin kreuk', 'tom irwin', 'acteurs'),
            P('Après la mort de la reine, le roi se marie avec une femme méchante qui décide de tuer Blanche-Neige.', 'mechante', 'tuer'),
            P('Enfin, un prince la rencontre, ils se marient et vivent un grand bonheur.', 'prince', 'bonheur'),
          ],
          why: 'الكتاب ص 43 (Je produis C)، الدليل ص 79: Réponses libres — النموذج منّا من الملصق وملخّص الحكاية (ص 43 B).',
        },
      ],
    },
  ],
}
