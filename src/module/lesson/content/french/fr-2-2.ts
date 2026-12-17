import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 2 «Je suis solidaire»، الدرس 2: Mes outils et expression écrite، الكتاب ص 26 – 32
// (+ كتاب الأنشطة ص 14 – 16). المرجع: research/french-grade9/notes/u-2.md
// الأقسام = أجزاء الورقة: 4 II اختر الجواب الصح (Les verbes pronominaux: présent + passé composé)،
// 5 III-29 رتّب النص من 1 لـ 5 (مقابلات، إعلان، تقرير نشاط)، 6 III-30 تعبير كتابي (Je produis).
// من ورقة 2026: السؤالين 16 و 17 (verbes pronominaux). أسئلة من نموذج أ. أحمد للوحدة 2 بلا exam (رقم 20 مصحّح: promené).

const R = 'Remettez ce texte dans l’ordre de 1 à 5 :'

export const fr_2_2: LessonContent = {
  id: 'fr-2-2',
  title: 'Les verbes pronominaux (présent · passé composé)',
  pages: '26 – 32',
  unitKey: 'fr-2',
  rules: {
    page: '27',
    lines: [
      'Un verbe pronominal est un verbe accompagné d’un pronom réfléchi.',
      'Le pronom « se » varie selon le sujet : je me, tu te, il/elle/on se, nous nous, vous vous, ils/elles se.',
      'Au passé composé, on conjugue le verbe pronominal avec l’auxiliaire « être ».',
    ],
  },
  sections: [
    // ───────────── II: اختر الجواب الصح ─────────────
    {
      q: 4,
      title: '',
      page: '26 – 27',
      hint: '',
      items: [
        // ورقة 2026
        { kind: 'mcq', page: 27, exam: { year: 2026, q: '16' }, q: 'Je……… lave chaque jour.', options: ['se', 'me', 'te', 'nous'], answer: 1, mark: 10, tr: 'أغتسل كل يوم.', why: 'الكتاب ص 27 (D3): « Je me lave chaque jour. » — مع je الضمير me.' },
        { kind: 'mcq', page: 27, exam: { year: 2026, q: '17' }, q: '………… se sont rencontrés à Paris, il y a cinq jours.', options: ['Il', 'Je', 'Tu', 'Ils'], answer: 3, mark: 10, tr: 'التقوا في باريس منذ خمسة أيام.', why: 'كتاب الأنشطة ص 14 (6f): « Les bénévoles se sont rencontrés à Paris, il y a cinq jours. » — se + sont + participe بالجمع ← الفاعل ils.' },

        // الكتاب ص 26: Corpus
        { kind: 'mcq', page: 26, q: 'Chaque matin, je ……… les dents.', options: ['se brosse', 'me brosse', 'te brosses', 'me suis brossé'], answer: 1, mark: 10, tr: 'كل صباح، أنظّف أسناني بالفرشاة.', why: 'الكتاب ص 26 (a): « Chaque matin, je me brosse les dents. » — عادة (chaque matin) ← présent، ومع je ← me.' },
        { kind: 'mcq', page: 26, q: 'Il ……… avec ses amis.', options: ['m’amuse', 't’amuses', 's’amuse', 's’amusent'], answer: 2, mark: 10, tr: 'يلهو مع أصدقائه.', why: 'الكتاب ص 26 (b): « Il s’amuse avec ses amis. » — il ← se، وبتصير s’ قبل حرف صوتي.' },
        { kind: 'mcq', page: 26, q: 'Ces joueurs ……… à jouer au football dans un stade.', options: ['s’entraînent', 's’entraîner', 't’entraînes', 'm’entraîne'], answer: 0, mark: 10, tr: 'يتدرّب هؤلاء اللاعبون على لعب كرة القدم في ملعب.', why: 'الكتاب ص 26 (c): « Ils s’entraînent à jouer au football. » — ces joueurs = ils ← s’entraînent.' },
        { kind: 'mcq', page: 26, q: 'Tu ……… rapidement.', options: ['s’habille', 'm’habille', 'vous habillez', 't’habilles'], answer: 3, mark: 10, tr: 'ترتدي ملابسك بسرعة.', why: 'الكتاب ص 26 (d): « Tu t’habilles rapidement. » — tu ← te، وبتصير t’ قبل h.' },
        { kind: 'mcq', page: 26, q: 'Vous ……… à 7 h. du matin.', options: ['vous levez', 'nous levons', 'se lèvent', 'te lèves'], answer: 0, mark: 10, tr: 'تستيقظون في السابعة صباحاً.', why: 'الكتاب ص 26 (e): « Vous vous levez à 7 h. du matin. » — vous ← vous.' },
        { kind: 'mcq', page: 26, q: 'Hier, nous ……… pour prendre le train.', options: ['nous dépêchons', 'nous sommes dépêchés', 'nous avons dépêché', 'vous êtes dépêchés'], answer: 1, mark: 10, tr: 'أمس، أسرعنا لنلحق بالقطار.', why: 'الكتاب ص 26 (f): « Hier, nous nous sommes dépêchés pour prendre le train. » — hier ← passé composé مع المساعد être.' },

        // الكتاب ص 27: C – D – E
        { kind: 'mcq', page: 27, q: 'Il ……. rend à son bureau très tôt.', options: ['me', 'se', 'te', 'nous'], answer: 1, mark: 10, tr: 'يذهب إلى مكتبه باكراً جداً.', why: 'الكتاب ص 27 (C1): « Il se rend à son bureau très tôt. » — il ← se.' },
        { kind: 'mcq', page: 27, q: 'Nous ……. sommes couchés tard.', options: ['vous', 'se', 'nous', 'me'], answer: 2, mark: 10, tr: 'نمنا متأخرين.', why: 'الكتاب ص 27 (C2): « Nous nous sommes couchés tard. » — nous ← nous.' },
        { kind: 'mcq', page: 27, q: 'Hier, elle ……. est douchée le matin.', options: ['s’', 't’', 'm’', 'nous'], answer: 0, mark: 10, tr: 'أمس، استحمّت في الصباح.', why: 'الكتاب ص 27 (C3): « Hier, elle s’est douchée le matin. » — elle ← se، وبتصير s’ قبل est.' },
        { kind: 'mcq', page: 27, q: 'Tu ……. occupes des personnes âgées.', options: ['s’', 't’', 'm’', 'vous'], answer: 1, mark: 10, tr: 'تعتني بالأشخاص المسنّين.', why: 'الكتاب ص 27 (C4): « Tu t’occupes des personnes âgées. » — tu ← te، وبتصير t’ قبل حرف صوتي.' },
        { kind: 'mcq', page: 27, q: 'Tu ……… avant de sortir.', options: ['te coiffes', 'se coiffe', 'me coiffe', 'vous coiffez'], answer: 0, mark: 10, tr: 'تسرّح شعرك قبل أن تخرج.', why: 'الكتاب ص 27 (D1): « Tu te coiffes avant de sortir. » — tu ← te + نهاية es.' },
        { kind: 'mcq', page: 27, q: 'Mes amies ……… dans la forêt.', options: ['se promène', 'nous promenons', 'se promènent', 'vous promenez'], answer: 2, mark: 10, tr: 'تتنزّه صديقاتي في الغابة.', why: 'الكتاب ص 27 (D2): « Mes amies se promènent dans la forêt. » — mes amies = elles ← se + ent.' },
        { kind: 'mcq', page: 27, q: 'Elle ……… pour sortir.', options: ['s’est préparé', 's’est préparée', 'se sont préparées', 't’es préparée'], answer: 1, mark: 10, tr: 'استعدّت للخروج.', why: 'الكتاب ص 27 (E1): « Elle s’est préparée pour sortir. » — مع être الـ participe بيطابق الفاعل: elle ← préparée.' },
        { kind: 'mcq', page: 27, q: 'Nous ……… à cette activité.', options: ['nous avons intéressés', 'vous êtes intéressés', 'se sont intéressés', 'nous sommes intéressés'], answer: 3, mark: 10, tr: 'اهتممنا بهذا النشاط.', why: 'الكتاب ص 27 (E2): « Nous nous sommes intéressés à cette activité. » — الفعل الضميري بالـ passé composé مع être مو avoir.' },
        { kind: 'mcq', page: 27, q: 'Marie et Paul ……… au bureau.', options: ['s’est rencontré', 'se sont rencontrés', 'se sont rencontrées', 'nous sommes rencontrés'], answer: 1, mark: 10, tr: 'التقى ماري وبول في المكتب.', why: 'الكتاب ص 27 (E3): « Marie et Paul se sont rencontrés au bureau. » — مذكر + مؤنث ← مذكر جمع: rencontrés.' },
        { kind: 'mcq', page: 27, q: 'Tu ……… à l’eau froide.', options: ['t’as lavé', 's’est lavé', 't’es lavé', 'te sont lavé'], answer: 2, mark: 10, tr: 'اغتسلت بالماء البارد.', why: 'الكتاب ص 27 (E4): « Tu t’es lavé à l’eau froide. » — tu ← t’ + es (être).' },

        // كتاب الأنشطة ص 14: 5 و 6
        { kind: 'mcq', page: 14, q: 'Actuellement, Sami ……… aux activités caritatives.', options: ['s’intéressent', 's’intéresse', 'm’intéresse', 's’est intéressé'], answer: 1, mark: 10, tr: 'حالياً، يهتم سامي بالنشاطات الخيرية.', why: 'كتاب الأنشطة ص 14 (5a): « Actuellement, Sami s’intéresse aux activités caritatives. » — actuellement ← présent، Sami = il.' },
        { kind: 'mcq', page: 14, q: 'Chaque jour, nous ………, puis nous allons au travail.', options: ['vous douchez', 'se douchent', 'nous douchons', 'nous sommes douchés'], answer: 2, mark: 10, tr: 'كل يوم، نستحمّ ثم نذهب إلى العمل.', why: 'كتاب الأنشطة ص 14 (5b): « Chaque jour, nous nous douchons, puis nous allons au travail. » — chaque jour ← présent.' },
        { kind: 'mcq', page: 14, q: 'Je ………, puis je vais au siège de l’association.', options: ['me prépare', 'te prépares', 'se prépare', 'nous préparons'], answer: 0, mark: 10, tr: 'أستعدّ، ثم أذهب إلى مقر الجمعية.', why: 'كتاب الأنشطة ص 14 (5c): « Je me prépare, puis je vais au siège de l’association. » — je ← me.' },
        { kind: 'mcq', page: 14, q: 'Tout de suite, Line ……… et va pour rencontrer les sans domiciles fixes.', options: ['se maquillent', 'te maquilles', 's’est maquillée', 'se maquille'], answer: 3, mark: 10, tr: 'فوراً، تضع لين زينتها وتذهب لملاقاة المشرّدين.', why: 'كتاب الأنشطة ص 14 (5e): « Tout de suite, Line se maquille et va … » — tout de suite + va ← présent، Line = elle.' },
        { kind: 'mcq', page: 14, q: 'Les orphelins ……… à sept heures pour aller à l’école.', options: ['se sont réveillés', 's’est réveillé', 'se sont réveillées', 'nous sommes réveillés'], answer: 0, mark: 10, tr: 'استيقظ الأيتام في السابعة للذهاب إلى المدرسة.', why: 'كتاب الأنشطة ص 14 (6a): « Les orphelins se sont réveillés à sept heures » — les orphelins مذكر جمع ← réveillés.' },
        { kind: 'mcq', page: 14, q: 'Tu ……… tôt pour aller à l’organisation.', options: ['s’est levé', 't’es levé', 'me suis levé', 't’as levé'], answer: 1, mark: 10, tr: 'استيقظت باكراً للذهاب إلى المنظمة.', why: 'كتاب الأنشطة ص 14 (6b): « Tu t’es levé(e) tôt … » — tu ← t’ + es (être).' },
        { kind: 'mcq', page: 14, q: 'Vous ……… trop tard.', options: ['nous sommes couchés', 'vous avez couché', 'vous êtes couchés', 'se sont couchés'], answer: 2, mark: 10, tr: 'نمتم متأخرين جداً.', why: 'كتاب الأنشطة ص 14 (6c): « Vous vous êtes couchés trop tard. » — vous ← vous + êtes.' },
        { kind: 'mcq', page: 14, q: 'Hier, elle ……… rapidement car elle était en retard.', options: ['s’est habillé', 's’a habillée', 'se sont habillées', 's’est habillée'], answer: 3, mark: 10, tr: 'أمس، ارتدت ملابسها بسرعة لأنها كانت متأخرة.', why: 'كتاب الأنشطة ص 14 (6d): « Hier, elle s’est habillée rapidement » — hier ← passé composé مع être، ومؤنث ← habillée.' },
        { kind: 'mcq', page: 14, q: 'On ……… de notre mission.', options: ['s’est occupé', 't’es occupé', 'se sont occupés', 's’a occupé'], answer: 0, mark: 10, tr: 'اهتممنا بمهمتنا.', why: 'كتاب الأنشطة ص 14 (6e): « On s’est occupé de notre mission. » — on متل il ← s’est.' },

        // نموذج أ. أحمد (الوحدة 2) + جمل على نفس القاعدة
        { kind: 'mcq', page: 27, q: 'Les enfants se sont ……… en ville, ils étaient heureux.', options: ['promené', 'promenée', 'promenées', 'promenés'], answer: 3, mark: 10, tr: 'تنزّه الأطفال في المدينة، كانوا سعداء.', why: 'الكتاب ص 27: « Au passé composé, on conjugue le verbe pronominal avec l’auxiliaire « être » » — les enfants (ils) ← promenés.' },
        { kind: 'mcq', page: 27, q: 'Ma famille s’est ……… beaucoup pendant les dernières vacances.', options: ['amusée', 'amusé', 'amusées', 'amusés'], answer: 0, mark: 10, tr: 'استمتعت عائلتي كثيراً خلال العطلة الماضية.', why: 'الكتاب ص 27: « Hier, elle s’est douchée » — ma famille مؤنث مفرد ← amusée.' },
        { kind: 'mcq', page: 27, q: 'Hier, Rami s’est ……… au parc.', options: ['promené', 'promenée', 'promenés', 'promenées'], answer: 0, mark: 10, tr: 'أمس، تنزّه رامي في الحديقة.', why: 'الكتاب ص 27: الـ participe مع être بيطابق الفاعل — Rami مذكر مفرد ← promené.' },
        { kind: 'mcq', page: 27, q: 'Je ……… beaucoup aux activités sociales.', options: ['s’intéresse', 'm’intéresse', 'm’intéresser', 't’intéresses'], answer: 1, mark: 10, tr: 'أهتمّ كثيراً بالنشاطات الاجتماعية.', why: 'الكتاب ص 27: « Avec je me » — me بتصير m’ قبل حرف صوتي ← je m’intéresse.' },
        { kind: 'mcq', page: 26, q: 'Les garçons se sont ……… pour être à l’heure.', options: ['dépêché', 'dépêchée', 'dépêchés', 'dépêchées'], answer: 2, mark: 10, tr: 'أسرع الأولاد ليكونوا في الموعد.', why: 'الكتاب ص 26 (f): « nous nous sommes dépêchés » — les garçons مذكر جمع ← dépêchés.' },
        { kind: 'mcq', page: 27, q: 'Actuellement, les bénévoles ……… des personnes âgées.', options: ['s’occupe', 'se sont occupés', 's’occupent', 'vous occupez'], answer: 2, mark: 10, tr: 'حالياً، يعتني المتطوعون بالأشخاص المسنّين.', why: 'الكتاب ص 27 (C4): « Tu t’occupes des personnes âgées. » — actuellement ← présent، les bénévoles = ils ← s’occupent.' },
        { kind: 'mcq', page: 27, q: 'Hier soir, mes sœurs ……… tard.', options: ['se sont couchées', 'se sont couchés', 'se couchent', 's’est couchée'], answer: 0, mark: 10, tr: 'مساء أمس، نامت أخواتي متأخرات.', why: 'الكتاب ص 27 (C2): « Nous nous sommes couchés tard. » — hier soir ← passé composé، mes sœurs مؤنث جمع ← couchées.' },
      ],
    },

    // ───────────── III-29: رتّب النص ─────────────
    {
      q: 5,
      title: '',
      page: '20 – 29',
      hint: '',
      items: [
        {
          kind: 'order',
          page: 20,
          q: R + '\n(Extrait d’une entrevue avec un bénévole)',
          steps: [
            P('Le journaliste : Bonjour Monsieur, pourriez-vous vous présenter ?', 'presenter', 'pourriez'),
            P('Clément : Bonjour, je m’appelle Clément, j’ai vingt ans. Je travaille comme volontaire dans l’association humanitaire nommée « Un pour tous ».', 'clement', 'un pour tous'),
            P('Le journaliste : Et quel est votre rôle ?', 'votre role', 'role'),
            P('Clément : Je suis membre d’une équipe qui a comme mission d’aider les pauvres dans les quartiers.', 'membre', 'equipe'),
            P('Le journaliste : Bon courage Monsieur et je vous remercie.', 'bon courage', 'remercie'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا النص من 1 إلى 5 (مقتطف من مقابلة مع متطوع).',
          why: 'الكتاب ص 90 (نص الاستماع ص 20): تحية وتعريف ← الاسم والجمعية ← الدور ← المهمة ← الشكر بالآخر.',
        },
        {
          kind: 'order',
          page: 12,
          q: R + '\n(Interview à la radio)',
          steps: [
            P('Le présentateur : Bonjour monsieur, pour quelle association travaillez-vous ?', 'quelle association', 'travaillez'),
            P('Michel : Bonjour, je fais partie de l’association « Agir ensemble ».', 'agir ensemble', 'fais partie'),
            P('Le présentateur : Quelles sont les activités de cette association ?', 'activites', 'cette association'),
            P('Michel : Elle organise plusieurs activités : Faire des collectes de vêtements et de fonds pour aider les enfants démunis et les malades de cancer.', 'collectes', 'vetements'),
            P('Le présentateur : Merci et bon courage.', 'merci', 'bon courage'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا النص من 1 إلى 5 (مقابلة في الإذاعة).',
          why: 'كتاب الأنشطة ص 47 (نص الاستماع ص 12): « cette association » بالسؤال التاني بترجع للجمعية اللي انذكرت بالجواب الأول.',
        },
        {
          kind: 'order',
          page: 29,
          q: R + '\n(Une annonce d’une activité humanitaire)',
          steps: [
            P('« Ensemble pour dessiner un sourire ! »', 'sourire', 'ensemble'),
            P('Association « Les Fleurs »', 'les fleurs'),
            P('À l’occasion du festival du cirque, les bénévoles organisent une rencontre en faveur des enfants atteints du cancer,', 'festival', 'cancer'),
            P('sur la place centrale à Lattaquié,', 'place centrale', 'lattaquie'),
            P('Le samedi 12 juin à 20 h 30', 'samedi', '12 juin'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا النص من 1 إلى 5 (إعلان عن نشاط إنساني).',
          why: 'الكتاب ص 28 – 29 (B): خطة الإعلان — Slogan ← Nom de l’association ← Annoncer le but ← Lieu ← Date (بعدها Horaire، Activités، Prix، Renseignements).',
        },
        {
          kind: 'order',
          page: 15,
          q: R + '\n(Rapport d’activité)',
          steps: [
            P('L’association « Les Bons »', 'les bons'),
            P('Notre association a vécu des moments pleins d’actions et a pu réaliser des activités caritatives durant une année.', 'une annee', 'vecu'),
            P('Actions réalisées : On a collecté des vêtements. On a offert une aide sanitaire aux orphelins. On a donné des cours aux enfants démunis.', 'actions realisees', 'collecte'),
            P('Projets futurs : On offrira une aide médicale pour les malades de cancer. On collectera du matériel pour scolariser les démunis.', 'projets futurs', 'offrira'),
            P('Un rapport fait par Ahmad, membre de l’association. Le 6/12/2020', 'ahmad', 'rapport fait'),
          ],
          mark: 40,
          tr: 'أعد ترتيب هذا النص من 1 إلى 5 (تقرير نشاط).',
          why: 'كتاب الأنشطة ص 15 (9): اسم الجمعية ← المقدمة ← Actions réalisées (passé composé) ← Projets futurs (futur simple) ← التوقيع والتاريخ بالآخر.',
        },
      ],
    },

    // ───────────── III-30: التعبير الكتابي ─────────────
    {
      q: 6,
      title: '',
      page: '25 – 29',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 16,
          mark: 60,
          need: 3,
          q: 'Écris une lettre à ton ami(e) pour l’inviter à participer aux activités d’une association caritative (cite son nom, quatre activités « deux déjà réalisées et deux à réaliser » et leurs buts) !\n- forme d’une lettre : lieu et date, formule d’appel, formule de politesse, signature\n- deux activités réalisées (passé composé) et deux à réaliser (futur simple)\n- les buts avec pour / afin de',
          points: [
            P('Cher Sami, je t’invite à participer aux activités de notre association caritative « Les Bons ».', 'invite', 'association'),
            P('Le mois dernier, nous avons collecté des vêtements pour aider les enfants démunis.', 'vetements', 'demunis'),
            P('Nous avons aussi organisé un concert afin de collecter des fonds au profit des malades.', 'concert', 'fonds'),
            P('La semaine prochaine, nous distribuerons des repas aux pauvres et nous donnerons des cours aux orphelins.', 'repas', 'cours'),
            P('Viens avec nous, tu seras fier de ton travail !', 'viens', 'fier'),
            P('Amitiés, Rami.', 'amities', 'bises'),
          ],
          tr: 'اكتب رسالة إلى صديقك (صديقتك) لتدعوه للمشاركة في نشاطات جمعية خيرية (اذكر اسمها، وأربعة نشاطات «اثنان نُفّذا واثنان سيُنفّذان» وأهدافها)!',
          why: 'كتاب الأنشطة ص 16 (10): Production écrite — عناصر التقييم (الدليل ص 57): شكل الرسالة، مفردات النشاط الخيري، pour / afin de، نشاطين وهدفين على الأقل.',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 29,
          mark: 60,
          need: 3,
          q: 'Ton école organise une activité humanitaire. Tu rédiges une annonce pour inviter les parents à y participer.\n- slogan et nom de l’organisateur\n- le but, le lieu, la date et l’horaire\n- les activités, les renseignements et « Soyez nombreux ! »',
          points: [
            P('« Ensemble pour aider les démunis ! »', 'ensemble', 'demunis'),
            P('Notre école organise une collecte de vêtements et de livres au profit des enfants démunis.', 'collecte', 'au profit'),
            P('Elle aura lieu le samedi 15 mai à 10 h dans la cour de l’école.', 'samedi', 'cour'),
            P('Au programme : jeux, chansons et musique.', 'jeux', 'chansons'),
            P('Chers parents, participez avec vos enfants afin d’aider les pauvres !', 'parents', 'participez'),
            P('Renseignements au secrétariat de l’école. Soyez nombreux !', 'renseignements', 'soyez nombreux'),
          ],
          tr: 'تنظّم مدرستك نشاطاً إنسانياً. تكتب إعلاناً لدعوة الأهالي إلى المشاركة فيه.',
          why: 'الكتاب ص 29 (C): Je produis — خطة الإعلان ص 28 – 29: Slogan، Nom de l’association، le but، Lieu، Date، Horaire، Activités، Prix، Renseignements، Soyez nombreux !',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 25,
          mark: 60,
          need: 3,
          q: 'Tu es membre d’une association caritative. Quel est ton rôle ? À quelle activité participes-tu ? Quels sont tes sentiments ?\n- le nom de l’association et ton rôle\n- l’activité et son but (au profit de, afin de)\n- tes sentiments (fier, heureux, satisfait)',
          points: [
            P('Je suis membre de l’association caritative « Agir ensemble ».', 'membre', 'association'),
            P('Mon rôle est d’aider les enfants démunis à aller à l’école.', 'role', 'aider'),
            P('Chaque samedi, je participe à une collecte de fonds au profit des malades du cancer.', 'collecte', 'fonds'),
            P('Je donne aussi des cours aux orphelins pour améliorer leur vie.', 'cours', 'orphelins'),
            P('Je suis fier de mon travail et très heureux d’aider les autres.', 'fier', 'heureux'),
          ],
          tr: 'أنت عضو في جمعية خيرية. ما هو دورك؟ في أي نشاط تشارك؟ ما هي مشاعرك؟',
          why: 'الكتاب ص 25 (E): Je produis — مفردات «Mes outils» ص 23: collecter، participer، aider، fonds، bénévole، association، fier، heureux، satisfait، au profit de، afin de.',
        },
      ],
    },
  ],
}
