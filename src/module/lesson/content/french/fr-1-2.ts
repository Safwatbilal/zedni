import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 1 «Mon entourage (La vie sociale)»، الدرس التاني «Mes outils et expression écrite».
// الكتاب ص 12 – 18، كتاب الأنشطة ص 7 – 9. المرجع: research/french-grade9/notes/u-1.md
// الأقسام = أجزاء ورقة الفحص (q): 4 II اختر (Le présent des verbes à trois bases ص 12، Le Futur simple ص 13)،
// 5 III-29 رتّب من 1 لـ 5، 6 III-30 موضوع تعبير (رسالة / مدونة دعوة لنشاط اجتماعي).
// من دورة 2026: س14 (présent -er)، س15 (futur simple)، س26 (possessif)، س27 (démonstratif)، س28 (ne … personne)، وموضوع 30-A.
// ترتيب «fête de la musique» من نموذج أ. أحمد (نموذج 1، III-28) لأنو مبني على الكتاب ص 15 وكتاب الأنشطة ص 47.

export const fr_1_2: LessonContent = {
  id: 'fr-1-2',
  title: 'Présent à trois bases · Futur simple',
  pages: '12 – 18',
  unitKey: 'fr-1',
  rules: {
    page: '12 – 13',
    lines: [
      'Le présent (ص 12) — Les verbes qui se terminent par (ir/re/oir) ont de différentes terminaisons :',
      '► une seule base + (e, es, e, ons, ez, ent) : offrir, ouvrir, couvrir, découvrir',
      '► une seule base + (s, s, t/-, ons, ez, ent) : rire, courir, entendre, perdre',
      '► deux bases + (s, s, t, ons, ez, ent) : partir, sortir, lire, vivre, connaître, savoir',
      '► trois bases + (s, s, t, ons, ez, ent) : venir, devenir, prendre, boire',
      '► trois bases + (x, x, t, ons, ez, ent) : pouvoir et vouloir',
      'Le Futur simple (ص 13) — on prend l’infinitif du verbe et on ajoute les terminaisons (ai, as, a, ons, ez, ont).',
      'Si le verbe se termine par (re) on supprime le (e) de la fin de l’infinitif. Certains verbes comme être sont irréguliers.',
      'Cas particuliers : je serai, j’aurai, j’irai, je ferai, je viendrai, je pourrai, je devrai, je voudrai, je verrai, j’enverrai.',
      'Indicateurs : demain, après demain, plus tard, le mois prochain, dans une semaine, bientôt.',
    ],
  },
  sections: [
    // ───────────── II: اختر الجواب الصح ─────────────
    {
      q: 4,
      title: '',
      page: '7 – 16',
      hint: '',
      items: [
        // ── Le présent des verbes à trois bases (ص 12) ──
        { kind: 'mcq', page: 12, q: 'J’……… un joli cadeau à Pierre.', options: ['offres', 'offre', 'offrez', 'offrent'], answer: 1, tr: 'أقدّم هدية جميلة لبيير.', why: 'الكتاب ص 12: «J’offre un joli cadeau à Pierre.» — offrir قاعدة وحدة ونهاياتو (e, es, e, ons, ez, ent)، مع je ← e.' },
        { kind: 'mcq', page: 12, q: 'Et vous, qu’est-ce que vous lui ……… ?', options: ['offre', 'offrons', 'offrez', 'offrent'], answer: 2, tr: 'وأنتم، ماذا تقدّمون له؟', why: 'الكتاب ص 12: «Et vous, qu’est-ce que vous lui offrez ?» — مع vous دايماً ez.' },
        { kind: 'mcq', page: 12, q: 'Je viens avec ma sœur. – Mes copines ……… avec moi.', options: ['viens', 'venez', 'vient', 'viennent'], answer: 3, tr: 'آتي مع أختي. – صديقاتي يأتين معي.', why: 'الكتاب ص 12: «Mes copines viennent avec moi.» — venir تلات قواعد (vien / ven / vienn)، مع elles ← vienn + ent.' },
        { kind: 'mcq', page: 12, q: 'Vous connaissez cette fille là-bas ? – Non, je ne la ……… pas.', options: ['connais', 'connaît', 'connaissez', 'connaissent'], answer: 0, tr: 'هل تعرفون تلك الفتاة هناك؟ – لا، لا أعرفها.', why: 'الكتاب ص 12: «Non, je ne la connais pas.» — connaître قاعدتين (connai / connaiss)، مع je ← s.' },
        { kind: 'mcq', page: 12, q: 'Vous pouvez assister au festival ? – Oui, je ………, avec plaisir.', options: ['peux', 'peut', 'pouvons', 'peuvent'], answer: 0, tr: 'هل تستطيعون حضور المهرجان؟ – نعم، أستطيع، بكل سرور.', why: 'الكتاب ص 12: «Oui, je peux, avec plaisir.» — pouvoir تلات قواعد ونهاياتو (x, x, t, ons, ez, ent)، مع je ← x.' },
        { kind: 'mcq', page: 12, q: 'Mes amis ………-ils m’accompagner ?', options: ['peut', 'pouvez', 'peuvent', 'peux'], answer: 2, tr: 'هل يستطيع أصدقائي مرافقتي؟', why: 'الكتاب ص 12: «Mes amis peuvent-ils m’accompagner ?» — مع ils ← peuv + ent.' },
        { kind: 'mcq', page: 12, q: 'Nous ……… participer à la fête des voisins.', options: ['voulons', 'voulez', 'veulent', 'veux'], answer: 0, tr: 'نريد أن نشارك في عيد الجيران.', why: 'الكتاب ص 12: «Des verbes à trois bases et qui prennent les terminaisons : (x, x, t, ons, ez, ent) Ex: pouvoir et vouloir.» — مع nous ← ons.' },
        { kind: 'mcq', page: 12, q: 'Tous les matins, ils ……… le bus pour aller à l’école.', options: ['prend', 'prennent', 'prenons', 'prenez'], answer: 1, tr: 'كل صباح، يأخذون الحافلة للذهاب إلى المدرسة.', why: 'الكتاب ص 12: prendre من «Des verbes à trois bases … (s, s, t( ), ons, ez, ent) Ex: venir, devenir, prendre, boire» — مع ils ← prenn + ent.' },
        { kind: 'mcq', page: 7, q: 'Elles ne ……… pas le problème.', options: ['comprend', 'comprenons', 'comprennent', 'comprenez'], answer: 2, tr: 'هنّ لا يفهمن المشكلة.', why: 'كتاب الأنشطة ص 7 (7-c): «Elles ne comprennent pas le problème.» — comprendre متل prendre (تلات قواعد)، مع elles ← ent.' },
        { kind: 'mcq', page: 7, q: 'Attention, vous ……… toujours les mêmes erreurs.', options: ['faites', 'faisons', 'font', 'fais'], answer: 0, tr: 'انتبهوا، أنتم ترتكبون دائماً الأخطاء نفسها.', why: 'كتاب الأنشطة ص 7 (7-a): «vous faites toujours les mêmes erreurs» — faire مع vous ← faites (شاذ).' },
        { kind: 'mcq', page: 7, q: 'Tu ……… qu’on célèbre la fête de l’amitié aujourd’hui ?', options: ['sait', 'savez', 'savent', 'sais'], answer: 3, tr: 'هل تعرف أننا نحتفل بعيد الصداقة اليوم؟', why: 'كتاب الأنشطة ص 7 (7-b): «Tu sais qu’on célèbre…» — savoir قاعدتين ونهاياتو (s, s, t, ons, ez, ent)، مع tu ← s.' },
        { kind: 'mcq', page: 12, q: 'En ce moment, elle ……… un livre intéressant.', options: ['lis', 'lisent', 'lit', 'lisons'], answer: 2, tr: 'في هذه اللحظة، هي تقرأ كتاباً ممتعاً.', why: 'الكتاب ص 12: lire من «Des verbes à deux bases et qui prennent les terminaisons : (s, s, t, ons, ez, ent)» — مع elle ← t.' },
        { kind: 'mcq', page: 7, q: 'L’étudiant reçoit la lettre attendue. → Les étudiants ……… la lettre attendue.', options: ['reçoit', 'recevons', 'reçoivent', 'recevez'], answer: 2, tr: 'يستلم الطالب الرسالة المنتظرة. ← يستلم الطلاب الرسالة المنتظرة.', why: 'كتاب الأنشطة ص 7 (9-a): «Les étudiants reçoivent…» — recevoir تلات قواعد (الكتاب ص 12 C)، مع ils ← reçoiv + ent.' },
        { kind: 'mcq', page: 12, q: 'Le téléphone portable ……… aujourd’hui de naviguer sur Internet.', options: ['permettez', 'permettons', 'permet', 'permettent'], answer: 2, tr: 'الهاتف المحمول يسمح اليوم بتصفح الإنترنت.', why: 'الكتاب ص 12 (C): mettre بالقواعد التنتين، و permettre متلو — مع il ← permet (s, s, t…).' },
        { kind: 'mcq', page: 7, q: '……… vit avec sa famille dans mon quartier.', options: ['Les gens', 'Mon ami', 'Vous', 'Nous'], answer: 1, tr: '…… يعيش مع عائلته في حيّي.', why: 'كتاب الأنشطة ص 7 (6-b): «Mon ami vit avec sa famille dans mon quartier.» — vit مفرد غائب (t)، و «sa famille» مفرد.' },
        {
          kind: 'mcq',
          page: 7,
          exam: { year: 2026 },
          q: 'Actuellement, nous……. nos affaires.',
          options: ['range', 'rangez', 'rangeons', 'rangent'],
          answer: 2,
          tr: 'حالياً، نحن نرتّب أغراضنا.',
          why: 'كتاب الأنشطة ص 7 (9-b): «Je range les affaires et je sors. → Nous rangeons les affaires et nous sortons.» — présent مع nous ← ons، والفعل المنتهي بـ ger بيضل فيه e (rangeons). ما في درس للمجموعة الأولى بكتاب 2027.',
        },

        // ── Le Futur simple (ص 13) ──
        { kind: 'mcq', page: 13, q: 'Je ……… mon déjeuner plus tard.', options: ['prendra', 'prendrai', 'prendras', 'prendront'], answer: 1, tr: 'سآخذ غدائي لاحقاً.', why: 'الكتاب ص 13: «Je prendrai mon déjeuner plus tard.» — prendre بينتهي بـ re: منشيل e ومنزيد ai مع je.' },
        { kind: 'mcq', page: 13, q: 'J’espère que vous ……… à ma soirée demain.', options: ['viendrons', 'viendront', 'viendrez', 'viendra'], answer: 2, tr: 'آمل أن تأتوا إلى سهرتي غداً.', why: 'الكتاب ص 13: «J’espère que vous viendrez à ma soirée demain.» — Venir : je viendrai (حالة خاصة)، مع vous ← ez، و demain = مستقبل.' },
        { kind: 'mcq', page: 13, q: 'Nous ……… heureux de vous rencontrer dans quelques jours.', options: ['serons', 'serez', 'seront', 'serai'], answer: 0, tr: 'سنكون سعداء بلقائكم بعد بضعة أيام.', why: 'الكتاب ص 13: «Nous serons heureux de vous rencontrer dans quelques jours.» — Être : je serai (شاذ)، مع nous ← ons.' },
        { kind: 'mcq', page: 13, q: 'Demain, tu ……… les résultats.', options: ['auras', 'aura', 'aurai', 'aurez'], answer: 0, tr: 'غداً، ستحصل على النتائج.', why: 'الكتاب ص 13 (C): «Demain, tu auras les résultats.» — Avoir : j’aurai / tu auras، و demain = مستقبل.' },
        { kind: 'mcq', page: 13, q: 'Après le bac, Patricia ……… ses études à l’université de Lyon.', options: ['feras', 'ferai', 'feront', 'fera'], answer: 3, tr: 'بعد البكالوريا، ستتابع باتريسيا دراستها في جامعة ليون.', why: 'الكتاب ص 13 (C): «Patricia fera ses études…» — Faire : je ferai / tu feras، مع elle ← a.' },
        { kind: 'mcq', page: 7, q: 'Dans deux jours, mon fils ……… ses études.', options: ['a terminé', 'terminera', 'terminent', 'terminais'], answer: 1, tr: 'بعد يومين، سينهي ابني دراسته.', why: 'كتاب الأنشطة ص 7 (8-a): «Dans deux jours, mon fils terminera ses études.» — dans + مدة = مستقبل، infinitif + a.' },
        { kind: 'mcq', page: 7, q: 'Ils ……… les préparations pour le mariage, il y a deux jours.', options: ['finiront', 'ont fini', 'finit', 'finiras'], answer: 1, tr: 'لقد أنهوا التحضيرات للعرس منذ يومين.', why: 'كتاب الأنشطة ص 7 (8-b): «Ils ont fini les préparations…, il y a deux jours.» — il y a = ماضي، فمنختار passé composé مو futur.' },
        { kind: 'mcq', page: 7, q: 'On ……… demain après les cours.', options: ['s’est vu', 'se verront', 'se verra', 'vous verrez'], answer: 2, tr: 'سنلتقي غداً بعد الدروس.', why: 'كتاب الأنشطة ص 7 (8-c): «On se verra demain après les cours.» — Voir : je verrai، مع on ← a، و demain = مستقبل.' },
        { kind: 'mcq', page: 7, q: 'Lundi prochain, mes parents et moi ……… le musée.', options: ['visite', 'avons visité', 'visiteront', 'visiterons'], answer: 3, tr: 'الإثنين القادم، سأزور أنا وأهلي المتحف.', why: 'كتاب الأنشطة ص 7 (8-d): «mes parents et moi visiterons le musée» — «… et moi» = nous ← ons، و prochain = مستقبل.' },
        { kind: 'mcq', page: 13, q: 'Nous voyagerons à Paris ……… .', options: ['hier', 'il y a dix jours', 'dans deux jours', 'jeudi dernier'], answer: 2, tr: 'سنسافر إلى باريس بعد يومين.', why: 'الكتاب ص 13: «Quelques indicateurs de temps : demain, après demain, plus tard, le mois prochain, dans une semaine, bientôt» — voyagerons مستقبل، فبدو مؤشر مستقبل: dans deux jours.' },
        { kind: 'mcq', page: 13, q: '……… les élèves organiseront une journée en plein air.', options: ['Hier', 'L’an passé', 'Le weekend dernier', 'Le mois prochain'], answer: 3, tr: 'الشهر القادم، سينظّم التلاميذ يوماً في الهواء الطلق.', why: 'الكتاب ص 13: «Quelques indicateurs de temps : … le mois prochain …» — organiseront مستقبل.' },
        { kind: 'mcq', page: 13, q: 'Demain, on ……… tôt à l’école pour préparer la Kermesse.', options: ['iront', 'ira', 'allait', 'est allé'], answer: 1, tr: 'غداً، سنذهب باكراً إلى المدرسة لتحضير الكيرميس.', why: 'الكتاب ص 13: «Aller : j’irai / tu iras» — مع on ← ira، و demain = مستقبل.' },
        { kind: 'mcq', page: 13, q: 'La semaine prochaine, j’……… à Damas.', options: ['irai', 'iras', 'ira', 'irons'], answer: 0, tr: 'الأسبوع القادم، سأذهب إلى دمشق.', why: 'الكتاب ص 13: «Aller : j’irai / tu iras» — مع je ← ai.' },
        { kind: 'mcq', page: 7, q: 'Tu courras au marathon le weekend prochain ? → Vous ……… au marathon le weekend prochain ?', options: ['courez', 'courrez', 'courrons', 'courront'], answer: 1, tr: 'هل ستركض في الماراثون نهاية الأسبوع القادم؟ ← هل ستركضون…؟', why: 'كتاب الأنشطة ص 7 (9-d): «Vous courrez au marathon le weekend prochain ?» — بالمستقبل rr (courrez)، و courez بـ r وحدة = présent.' },
        { kind: 'mcq', page: 13, q: 'Le week-end prochain, je ……… un roman de Victor Hugo.', options: ['lisais', 'lira', 'lirai', 'liras'], answer: 2, tr: 'نهاية الأسبوع القادم، سأقرأ رواية لفيكتور هوغو.', why: 'الكتاب ص 13: «Si le verbe se termine par (re) on supprime le (e) de la fin de l’infinitif» — lire ← lir + ai.' },
        {
          kind: 'mcq',
          page: 13,
          exam: { year: 2026 },
          q: 'Vous devrez présenter votre projet……….',
          options: ['maintenant', 'hier', 'demain', 'déjà'],
          answer: 2,
          tr: 'سيتوجب عليكم تقديم مشروعكم غداً.',
          why: 'الكتاب ص 13: «Devoir : je devrai / tu devras» + «Quelques indicateurs de temps : demain…» — devrez مستقبل، فبدو مؤشر مستقبل. (وكتاب الأنشطة ص 7 6-c: «Vous devrez présenter votre projet demain.»)',
        },

        // ── من دورة 2026: معلومات صفوف سابقة ──
        {
          kind: 'mcq',
          page: 16,
          exam: { year: 2026 },
          q: 'C’est ……… roman préféré, je veux l’acheter.',
          options: ['mon', 'ma', 'mes', 'leurs'],
          answer: 0,
          tr: 'إنها روايتي المفضّلة، أريد أن أشتريها.',
          why: 'الكتاب ص 16: «C’est mon oncle.» — صفة الملكية: roman مذكر مفرد ← mon (ma للمؤنث، mes للجمع). ما في درس إلها بكتاب 2027.',
        },
        {
          kind: 'mcq',
          page: 16,
          exam: { year: 2026 },
          q: '………. acteur parle bien français.',
          options: ['Ce', 'Cet', 'Cette', 'Ces'],
          answer: 1,
          tr: 'هذا الممثل يتكلم الفرنسية جيداً.',
          why: 'الكتاب ص 16: «Qui est cet homme là-bas ?» — اسم الإشارة: مذكر مفرد بيبلش بحرف صوتي أو h ← cet.',
        },
        {
          kind: 'mcq',
          page: 16,
          exam: { year: 2026 },
          q: 'Il voit quelqu’un ? - Non, il ne voit……….',
          options: ['rien', 'personne', 'pas', 'jamais'],
          answer: 1,
          tr: 'هل يرى أحداً؟ – لا، لا يرى أحداً.',
          why: 'الكتاب ص 16: «On sonne à la porte ? - Non, il n’y a personne.» — نفي quelqu’un ← ne … personne.',
        },
      ],
    },

    // ───────────── III-29: رتّب من 1 لـ 5 ─────────────
    {
      q: 5,
      title: '',
      page: '8 – 15',
      hint: '',
      items: [
        {
          kind: 'order',
          page: 14,
          q: 'Remettez ce message d’invitation dans l’ordre de 1 à 5.',
          tr: 'أعد ترتيب رسالة الدعوة هذه من 1 إلى 5.',
          why: 'الكتاب ص 14 (A) والدليل ص 31: الخطة «1- La date de l’événement. 2- Le lieu et l’horaire. 3- Les activités proposées. 4- Les sentiments éprouvés. 5- Une phrase finale.»',
          steps: [
            P('Demain c’est le Nouvel An. Pour cette occasion, la municipalité d’Alep va allumer le sapin de Noël.', 'nouvel an', 'sapin'),
            P('Vous êtes tous invités sur la place centrale de la ville vers 19h.00 pour participer à cet événement.', 'place centrale', '19h'),
            P('Il y aura des spectacles, des défilés et un groupe de musiciens sera présent durant l’activité.', 'spectacles', 'musiciens'),
            P('Vous vivrez des émotions d’enthousiasme et de joie que vous n’oublierez jamais.', 'emotions', 'oublierez'),
            P('Vous pouvez apporter quelque chose à boire et à manger. Ne tardez pas !', 'ne tardez pas', 'boire'),
          ],
          mark: 40,
        },
        {
          kind: 'order',
          page: 15,
          q: 'Remettez ce dialogue dans l’ordre de 1 à 5. (Voici un extrait d’une interview avec un des participants à la fête de la musique.)',
          tr: 'أعد ترتيب هذا الحوار من 1 إلى 5. (إليك مقتطفاً من مقابلة مع أحد المشاركين في عيد الموسيقى.)',
          why: 'النص: مقابلة: سؤال الصحفي «Pourriez-vous nous présenter la fête de la musique ?» أولاً، وجوابه «C’est un événement annuel qui existe depuis 1981…». بعدين السؤال التاني «Et vous, vous participez toujours à cette fête ?» وجوابه «Oui, j’ai l’habitude…»، والخاتمة «Vraiment, cette activité sociale est une vraie occasion…». المعلومات متل الكتاب ص 15: «La fête de la musique existe depuis 1981».',
          steps: [
            P('Pourriez-vous nous présenter la fête de la musique ?', 'presenter', 'pourriez'),
            P('C’est un événement annuel qui existe depuis 1981, tous les gens qui aiment jouer ou écouter de la musique y participent.', '1981', 'evenement annuel'),
            P('Et vous, vous participez toujours à cette fête ?', 'et vous', 'toujours'),
            P('Oui, j’ai l’habitude de participer à cette fête car cela me permet de m’amuser dans les rues.', 'habitude', 'amuser'),
            P('Vraiment, cette activité sociale est une vraie occasion de vivre des moments de convivialité et de joie.', 'vraiment', 'convivialite'),
          ],
          mark: 40,
        },
        {
          kind: 'order',
          page: 8,
          q: 'Remettez ce message d’invitation dans l’ordre de 1 à 5.',
          tr: 'أعد ترتيب رسالة الدعوة هذه من 1 إلى 5.',
          why: 'كتاب الأنشطة ص 8 (11) والدليل ص 33: التحية ← الدعوة والشعار ← الموعد ← الهدف ← جملة ختامية.',
          steps: [
            P('Chers amis,', 'chers amis'),
            P('Je vous invite à vivre avec moi les émotions de solidarité en participant à la campagne lancée par la communauté de notre ville qui a pour slogan : « Un arbre pour mon quartier »', 'je vous invite', 'slogan'),
            P('L’action aura lieu lundi le 20 avril.', '20 avril', 'aura lieu'),
            P('Plantons des arbres pour rendre notre quartier plus beau et plus vert !', 'plantons', 'plus vert'),
            P('Soyez nombreux !', 'soyez nombreux'),
          ],
          mark: 40,
        },
        {
          kind: 'order',
          page: 10,
          q: 'Remettez ce mél dans l’ordre de 1 à 5.',
          tr: 'أعد ترتيب هذا البريد الإلكتروني من 1 إلى 5.',
          why: 'الكتاب ص 10 (الوثيقة 2): التحية ← الحدث والتاريخ والمكان ← المواعيد ← التفاصيل ← جملة ختامية.',
          steps: [
            P('Chère Christa,', 'chere christa'),
            P('Le 23 mars, on va célébrer la fête du printemps à la maison de campagne.', '23 mars', 'printemps'),
            P('La fête commencera samedi matin à 9 h et finira dimanche, après-midi.', 'samedi', 'dimanche'),
            P('Les invitées vont porter des robes colorées avec des couronnes de fleurs sur la tête.', 'robes', 'couronnes'),
            P('J’espère que tu pourras venir. Gros bisous', 'j espere', 'bisous'),
          ],
          mark: 40,
        },
      ],
    },

    // ───────────── III-30: موضوع تعبير ─────────────
    {
      q: 6,
      title: '',
      page: '9 – 15',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 14,
          exam: { year: 2026 },
          q:
            'Rédigez une lettre à votre ami pour l’inviter à participer à une activité sociale. (50 mots au minimum.)\n' +
            '- Qui invite et à qui ?\n' +
            '- L’activité, la date et le lieu\n' +
            '- Le but de l’activité\n' +
            '- Les sentiments',
          tr: 'اكتب رسالة إلى صديقك لتدعوه إلى المشاركة في نشاط اجتماعي. (50 كلمة على الأقل.)',
          why: 'الكتاب ص 14 – 15 (Production écrite) والدليل ص 24: عناصر الدعوة «qui, à qui, la date, le lieu, le but et les sentiments». (بالورقة انكتبت غلط «pour lui inviter».)',
          points: [
            P('Cher Karim, je t’invite à participer à la fête des voisins de notre quartier.', 'invite', 'fete des voisins'),
            P('La fête aura lieu vendredi prochain à partir de 18 heures, dans le parc du quartier.', 'aura lieu', 'parc'),
            P('Chacun va apporter quelque chose à boire et à manger.', 'boire', 'manger'),
            P('Cette fête a pour but de renforcer les relations sociales et de réduire l’isolement.', 'a pour but', 'renforcer', 'isolement'),
            P('Nous vivrons des moments de joie inoubliables.', 'joie', 'inoubliables'),
            P('J’espère que tu pourras venir. À bientôt, Sami', 'j espere', 'venir'),
          ],
          need: 3,
          mark: 60,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 15,
          q:
            'Tu as maintenant toutes les informations sur la fête de la musique. Écris dans ton blog pour inviter tes amis à cette activité sociale !\n' +
            '- Qui ? À qui ?\n' +
            '- Où ? Quand ?\n' +
            '- Quelle activité ? Le but\n' +
            '- Les sentiments',
          tr: 'لديك الآن كل المعلومات عن عيد الموسيقى. اكتب في مدونتك لتدعو أصدقاءك إلى هذا النشاط الاجتماعي!',
          why: 'الكتاب ص 15 (C) والدليل ص 32: عناصر الدعوة «qui, à qui, où, quand, quelle activité, but, sentiment». المعلومات من الكتاب ص 15 (B).',
          points: [
            P('Chers amis, je vous invite à participer à la fête de la musique.', 'invite', 'fete de la musique'),
            P('Elle a lieu chaque année le 21 juin.', '21 juin'),
            P('Elle se passe dans la rue.', 'rue'),
            P('Tous ceux qui veulent jouer ou écouter de la musique peuvent y participer.', 'jouer', 'ecouter'),
            P('Nous partagerons un moment de convivialité et de joie.', 'convivialite', 'joie'),
            P('Venez nombreux !', 'venez nombreux'),
          ],
          need: 3,
          mark: 60,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 9,
          q:
            'Écris dans ton blog un message pour inviter tes amis à participer à une activité sociale.\n' +
            '- Le vocabulaire pour inviter quelqu’un\n' +
            '- La date et le lieu de l’événement\n' +
            '- Les activités de cet événement',
          tr: 'اكتب في مدونتك رسالة لتدعو أصدقاءك إلى المشاركة في نشاط اجتماعي.',
          why: 'كتاب الأنشطة ص 9 (12): معايير التقييم «vocabulaire pour inviter quelqu’un, la date et le lieu de l’événement, les activités de cet événement». الأفكار من نص الكيرميس كتاب الأنشطة ص 6.',
          points: [
            P('Chers amis, je vous invite à la Kermesse de notre école.', 'invite', 'kermesse'),
            P('Elle aura lieu samedi prochain à partir de 10 heures, dans la cour de l’école.', 'aura lieu', 'cour'),
            P('Il y aura des jeux, un spectacle des élèves et une exposition des travaux de classe.', 'jeux', 'spectacle', 'exposition'),
            P('Cette fête a pour but de permettre aux élèves de participer à la colonie de vacances.', 'a pour but', 'colonie'),
            P('Nous vivrons des moments heureux et enthousiastes.', 'heureux', 'enthousiastes'),
            P('Soyez nombreux !', 'soyez nombreux'),
          ],
          need: 3,
          mark: 60,
        },
      ],
    },
  ],
}
