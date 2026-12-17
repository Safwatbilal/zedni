import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 6 «J’ai besoin de toi !» — الدرس التاني «Mes outils et expression écrite».
// الكتاب ص 82 – 88 (Mes outils «L’accord du participe passé» ص 82 – 83، Production écrite ص 84 – 85)،
// كتاب الأنشطة ص 42 – 44 (تمارين 7، 8، 10، 11). المرجع: research/french-grade9/notes/u-6.md
// الأقسام = أجزاء ورقة الفحص (q): 4 II اختر (passé composé + accord du participe passé، مع سؤالي 2026 رقم 24 و25)،
// 5 III-29 رتّب الحوار/النص، 6 III-30 تعبير كتابي ≥ 50 كلمة.
// بنود نماذج الأستاذ (exams/models.md، نموذج 6) منقولة بلا `exam` وبلا البنود المعلّمة ⚠.
// ⚠ الدليل غلطان بتمرين الأنشطة 7-e («ont puisé»)؛ الصح «a puisé» متل الكتاب.

const RULE_ETRE = 'الكتاب ص 83 (La règle): «Le participe passé des verbes conjugués avec l’auxiliaire être s’accorde en genre et en nombre avec le sujet.»'
const RULE_AVOIR = 'الكتاب ص 83 (La règle): «Le participe passé des verbes conjugués avec l’auxiliaire avoir s’accorde en genre et en nombre avec le COD placé avant le verbe.»'

export const fr_6_2: LessonContent = {
  id: 'fr-6-2',
  title: 'Passé composé · Accord du participe passé',
  pages: '82 – 88',
  unitKey: 'fr-6',
  rules: {
    page: '83',
    lines: [
      'Le participe passé des verbes conjugués avec l’auxiliaire être s’accorde en genre et en nombre avec le sujet.',
      'Le participe passé des verbes conjugués avec l’auxiliaire avoir s’accorde en genre et en nombre avec le COD placé avant le verbe.',
    ],
  },
  sections: [
    // ───────────── II: Grammaire — اختر ─────────────
    {
      q: 4,
      title: '',
      page: '82 – 83',
      hint: '',
      items: [
        // دورة 2026
        { kind: 'mcq', page: 83, exam: { year: 2026, q: '24' }, q: 'Salma est ….. en Inde pour participer à une compétition.', options: ['parti', 'partis', 'parties', 'partie'], answer: 3, mark: 10, tr: 'سلمى ذهبت إلى الهند للمشاركة في مسابقة.', why: `${RULE_ETRE} — مع être بيتوافق مع الفاعل Salma (مؤنث مفرد) → partie. متل الكتاب ص 83 (D-3) «Mon père est parti(...)».` },
        { kind: 'mcq', page: 83, exam: { year: 2026, q: '25' }, q: 'Ces efforts, le responsable les a ……. pour protéger la planète.', options: ['pris', 'prise', 'prises', 'prendre'], answer: 0, mark: 10, tr: 'هذه الجهود، قام بها المسؤول لحماية الكوكب.', why: `الكتاب ص 83 (D-1): «Ces efforts, le gouvernement les a pris pour protéger l’environnement.» — الـ COD «les» = ces efforts (مذكر جمع) قبل avoir، و pris بيضل pris.` },

        // corpus الكتاب ص 82
        { kind: 'mcq', page: 82, q: 'Tu as vu l’émission d’hier sur le manque d’eau ? – Oui, je l’ai ……… .', options: ['vu', 'vue', 'vus', 'vues'], answer: 1, mark: 10, tr: 'هل رأيت برنامج الأمس عن نقص المياه؟ – نعم، رأيته.', why: 'الكتاب ص 82: «Oui, je l’ai vue.» — l’ = l’émission (مؤنث مفرد) COD قبل الفعل مع avoir → vue.' },
        { kind: 'mcq', page: 82, q: 'Quelles solutions a-t-on ……… pour ce problème ?', options: ['proposé', 'proposés', 'proposée', 'proposées'], answer: 3, mark: 10, tr: 'ما الحلول التي اقتُرحت لهذه المشكلة؟', why: 'الكتاب ص 82: «Quelles solutions a-t-on proposées pour ce problème ?» — الـ COD «solutions» (مؤنث جمع) جاي قبل الفعل بالسؤال → proposées.' },
        { kind: 'mcq', page: 82, q: 'Le présentateur nous en a ……… plusieurs.', options: ['proposé', 'proposés', 'proposée', 'proposées'], answer: 0, mark: 10, tr: 'اقترح علينا المذيع عدّة (حلول).', why: 'الكتاب ص 82: «Le présentateur nous en a proposé plusieurs» — «en» و«nous» (proposer à) مو COD بيعمل توافق، فبيضل proposé.' },
        { kind: 'mcq', page: 82, q: 'Moi-même, je lui ……… pour en donner une.', options: ['suis téléphoné', 'ai téléphoné', 'ai téléphonée', 'avons téléphoné'], answer: 1, mark: 10, tr: 'أنا نفسي اتصلت به لأعطي حلاً.', why: 'الكتاب ص 82: «je lui ai téléphoné pour en donner une.» — téléphoner بياخد avoir، و«lui» مو COD (téléphoner à) فما في توافق.' },

        // J’applique la règle — الكتاب ص 83 (C)
        { kind: 'mcq', page: 83, q: 'Hier, je ……… une émission sur les problèmes écologiques.', options: ['regarde', 'ai regardé', 'suis regardé', 'ai regardée'], answer: 1, mark: 10, tr: 'أمس، شاهدت برنامجاً عن المشكلات البيئية.', why: 'الكتاب ص 83 (C-1): «ai regardé» — passé composé لأنو في hier، والـ COD (une émission) بعد الفعل فما في توافق.' },
        { kind: 'mcq', page: 83, q: 'Les écologistes ……… de la situation de l’eau.', options: ['a parlé', 'sont parlés', 'ont parlé', 'ont parlés'], answer: 2, mark: 10, tr: 'تحدّث علماء البيئة عن وضع المياه.', why: 'الكتاب ص 83 (C-2): «ont parlé» — avoir مع ils، وما في COD قبل الفعل.' },
        { kind: 'mcq', page: 83, q: 'Les responsables ……… à Paris pour assister à une conférence sur l’écologie.', options: ['ont arrivé', 'sont arrivé', 'est arrivé', 'sont arrivés'], answer: 3, mark: 10, tr: 'وصل المسؤولون إلى باريس لحضور مؤتمر عن علم البيئة.', why: `الكتاب ص 83 (C-3): «sont arrivés» — arriver بياخد être. ${RULE_ETRE}` },
        { kind: 'mcq', page: 83, q: 'Les enfants ……… dans les forêts.', options: ['se sont promenés', 'ont promené', 'se sont promené', 's’est promené'], answer: 0, mark: 10, tr: 'تنزّه الأطفال في الغابات.', why: 'الكتاب ص 83 (C-4): «se sont promenés» — الفعل الضميري بياخد être، فبيتوافق مع الفاعل les enfants (مذكر جمع).' },

        // Accorde, s’il y a lieu — الكتاب ص 83 (D)
        { kind: 'mcq', page: 83, q: 'Le prof nous a ……… des idées pour préserver l’eau.', options: ['proposés', 'proposé', 'proposée', 'proposer'], answer: 1, mark: 10, tr: 'اقترح علينا الأستاذ أفكاراً للحفاظ على الماء.', why: 'الكتاب ص 83 (D-2): «proposé» — «nous» هون COI (proposer à qqn)، والـ COD «des idées» بعد الفعل → ما في توافق.' },
        { kind: 'mcq', page: 83, q: 'Mon père est ……… pour acheter des ampoules écologiques.', options: ['parti', 'partie', 'partis', 'parties'], answer: 0, mark: 10, tr: 'ذهب أبي لشراء مصابيح صديقة للبيئة.', why: `الكتاب ص 83 (D-3): «parti» — ${RULE_ETRE.replace('الكتاب ص 83 (La règle): ', '')} والفاعل mon père مذكر مفرد.` },
        { kind: 'mcq', page: 83, q: 'Hier, Samia s’est ……… dans la nature.', options: ['promené', 'promenée', 'promenés', 'promenées'], answer: 1, mark: 10, tr: 'أمس، تنزّهت سامية في الطبيعة.', why: 'الكتاب ص 83 (D-4): «promenée» — فعل ضميري مع être، بيتوافق مع الفاعل Samia (مؤنث مفرد).' },
        { kind: 'mcq', page: 83, q: 'Notre amie nous a ……… à protéger l’environnement.', options: ['invité', 'invitée', 'invités', 'inviter'], answer: 2, mark: 10, tr: 'دعتنا صديقتنا إلى حماية البيئة.', why: `الكتاب ص 83 (D-5): «invités» — «nous» COD (inviter qqn) قبل avoir → جمع. ${RULE_AVOIR}` },

        // كتاب الأنشطة ص 42 — تمرين 7
        { kind: 'mcq', page: 42, q: 'L’écologiste ……… la situation de l’eau en Inde.', options: ['a expliqué', 'ont expliqué', 'est expliqué', 'as expliqué'], answer: 0, mark: 10, tr: 'شرح عالم البيئة وضع المياه في الهند.', why: 'كتاب الأنشطة ص 42 (7-a): «a expliqué» — avoir مع il (L’écologiste)، والـ COD بعد الفعل.' },
        { kind: 'mcq', page: 42, q: 'Il ……… plusieurs solutions pour résoudre ce problème.', options: ['as proposé', 'a proposé', 'est proposé', 'ont proposé'], answer: 1, mark: 10, tr: 'اقترح عدّة حلول لحل هذه المشكلة.', why: 'كتاب الأنشطة ص 42 (7-b): «a proposé» — il → a، والـ COD «plusieurs solutions» بعد الفعل فما في توافق.' },
        { kind: 'mcq', page: 42, q: 'Les responsables ……… des mesures pour diminuer la pollution.', options: ['a pris', 'sont pris', 'ont pris', 'ont prises'], answer: 2, mark: 10, tr: 'اتخذ المسؤولون إجراءات لتقليل التلوث.', why: 'كتاب الأنشطة ص 42 (7-c): «ont pris» — ils → ont، و«des mesures» بعد الفعل → بلا توافق.' },
        { kind: 'mcq', page: 42, q: 'Les indiennes ……… beaucoup d’eau dans les travaux ménagers.', options: ['ont consommé', 'ont consommées', 'sont consommées', 'a consommé'], answer: 0, mark: 10, tr: 'استهلكت الهنديات الكثير من الماء في الأعمال المنزلية.', why: 'كتاب الأنشطة ص 42 (7-d): «ont consommé» — avoir ما بيتوافق مع الفاعل، والـ COD بعد الفعل.' },
        { kind: 'mcq', page: 42, q: 'Pour résoudre le problème de l’eau, le gouvernement ……… dans les rivières régionales.', options: ['ont puisé', 'est puisé', 'a puisé', 'a puisée'], answer: 2, mark: 10, tr: 'لحلّ مشكلة المياه، سحبت الحكومة (الماء) من الأنهار الإقليمية.', why: 'كتاب الأنشطة ص 42 (7-e): «a puisé» — le gouvernement مفرد → a (الدليل كاتب «ont puisé» وهو غلط).' },

        // كتاب الأنشطة ص 42 — تمرين 8
        { kind: 'mcq', page: 42, q: 'Le gouvernement a ……… des plans pour réduire la pollution de l’air.', options: ['mis', 'mise', 'mises', 'mettre'], answer: 0, mark: 10, tr: 'وضعت الحكومة خططاً لتقليل تلوث الهواء.', why: 'كتاب الأنشطة ص 42 (8-a): «mis» — الـ COD «des plans» بعد الفعل → ما في توافق.' },
        { kind: 'mcq', page: 42, q: 'Les habitants se sont ……… des solutions adaptées par les responsables.', options: ['contenté', 'contentée', 'contentés', 'contentées'], answer: 2, mark: 10, tr: 'اكتفى السكان بالحلول التي اعتمدها المسؤولون.', why: 'كتاب الأنشطة ص 42 (8-b): «contentés» — فعل ضميري مع être، بيتوافق مع les habitants (مذكر جمع).' },
        { kind: 'mcq', page: 42, q: 'Les énergies propres ont ……… l’impact de la pollution.', options: ['réduites', 'réduits', 'réduite', 'réduit'], answer: 3, mark: 10, tr: 'قلّلت الطاقات النظيفة أثر التلوث.', why: 'كتاب الأنشطة ص 42 (8-c): «réduit» — مع avoir ما منوافق مع الفاعل، والـ COD «l’impact» بعد الفعل.' },
        { kind: 'mcq', page: 42, q: 'Beaucoup d’espèces animales sont ……… à cause de la pollution.', options: ['mort', 'morts', 'morte', 'mortes'], answer: 3, mark: 10, tr: 'ماتت أنواع حيوانية كثيرة بسبب التلوث.', why: `كتاب الأنشطة ص 42 (8-d): «mortes» — mourir بياخد être، والفاعل espèces مؤنث جمع. ${RULE_ETRE}` },
        { kind: 'mcq', page: 42, q: 'L’eau est rare en Inde parce que les indiens l’ont abusivement ……… .', options: ['consommé', 'consommée', 'consommés', 'consommées'], answer: 1, mark: 10, tr: 'الماء نادر في الهند لأن الهنود استهلكوه بإفراط.', why: 'كتاب الأنشطة ص 42 (8-e): «consommée» — l’ = l’eau (مؤنث مفرد) COD قبل avoir.' },
        { kind: 'mcq', page: 42, q: 'Nada est ……… en Inde pour discuter le problème de l’eau.', options: ['parti', 'partis', 'partie', 'parties'], answer: 2, mark: 10, tr: 'ذهبت ندى إلى الهند لمناقشة مشكلة المياه.', why: 'كتاب الأنشطة ص 42 (8-f): «partie» — مع être بيتوافق مع الفاعل Nada (مؤنث مفرد).' },
        { kind: 'mcq', page: 42, q: 'La population a ……… aux responsables de résoudre le problème de pollution.', options: ['demandée', 'demandé', 'demandés', 'demandées'], answer: 1, mark: 10, tr: 'طلب السكان من المسؤولين حلّ مشكلة التلوث.', why: 'كتاب الأنشطة ص 42 (8-g): «demandé» — مع avoir ما منوافق مع الفاعل la population، و«aux responsables» مو COD.' },

        // تطبيق القاعدة (من نماذج الأستاذ، نموذج 6)
        { kind: 'mcq', page: 83, q: 'Les parents ! Nous les avons ……… pour leur participation.', options: ['remercié', 'remerciés', 'remerciées', 'remerciée'], answer: 1, mark: 10, tr: 'الأهل! شكرناهم على مشاركتهم.', why: `${RULE_AVOIR} — «les» = les parents (مذكر جمع) → remerciés.` },
        { kind: 'mcq', page: 83, q: 'Ces activités caritatives, je les ai beaucoup ……… .', options: ['aimé', 'aimée', 'aimés', 'aimées'], answer: 3, mark: 10, tr: 'هذه الأنشطة الخيرية، أحببتها كثيراً.', why: `${RULE_AVOIR} — «les» = ces activités (مؤنث جمع) → aimées.` },
        { kind: 'mcq', page: 83, q: 'Est-ce que tu as acheté la voiture rouge ? – Oui, je l’ai ……… .', options: ['acheté', 'achetés', 'achetée', 'achetées'], answer: 2, mark: 10, tr: 'هل اشتريت السيارة الحمراء؟ – نعم، اشتريتها.', why: `${RULE_AVOIR} — l’ = la voiture (مؤنث مفرد) → achetée، متل «je l’ai vue» ص 82.` },
        { kind: 'mcq', page: 83, q: 'L’énergie alternative est très utile, on l’a ……… l’année dernière.', options: ['utilisé', 'utilisée', 'utilisées', 'utilisés'], answer: 1, mark: 10, tr: 'الطاقة البديلة مفيدة جداً، استخدمناها العام الماضي.', why: `${RULE_AVOIR} — l’ = l’énergie (مؤنث مفرد) → utilisée.` },
        { kind: 'mcq', page: 83, q: 'Nous leur avons ……… une lettre.', options: ['écrit', 'écrits', 'écrite', 'écrites'], answer: 0, mark: 10, tr: 'كتبنا لهم رسالة.', why: `${RULE_AVOIR} — الـ COD «une lettre» بعد الفعل، و«leur» مو COD → écrit.` },
        { kind: 'mcq', page: 83, q: 'Hier, les enfants ont ……… leurs amis.', options: ['rencontrée', 'rencontrés', 'rencontrées', 'rencontré'], answer: 3, mark: 10, tr: 'أمس، قابل الأطفال أصدقاءهم.', why: `${RULE_AVOIR} — الـ COD «leurs amis» بعد الفعل → rencontré بلا توافق.` },
        { kind: 'mcq', page: 83, q: 'Est-ce qu’elles sont ……… en Allemagne l’été passé ?', options: ['allé', 'allée', 'allées', 'allés'], answer: 2, mark: 10, tr: 'هل ذهبن إلى ألمانيا الصيف الماضي؟', why: `${RULE_ETRE} — elles (مؤنث جمع) → allées.` },
        { kind: 'mcq', page: 83, q: 'Vous avez fait les devoirs ? – Oui, nous les avons ……… hier.', options: ['faits', 'faites', 'faite', 'fait'], answer: 0, mark: 10, tr: 'هل أنجزتم الواجبات؟ – نعم، أنجزناها أمس.', why: `${RULE_AVOIR} — «les» = les devoirs (مذكر جمع) → faits.` },
      ],
    },

    // ───────────── III-29: رتّب ─────────────
    {
      q: 5,
      title: '',
      page: '82 – 92',
      hint: '',
      items: [
        {
          kind: 'order',
          page: 43,
          q: 'Remettez ce dialogue dans l’ordre de 1 à 6 :\nUn journaliste fait une interview avec un écologiste sur les énergies alternatives.',
          tr: 'أعد ترتيب هذا الحوار من 1 إلى 6: صحفي يجري مقابلة مع عالم بيئة عن الطاقات البديلة.',
          why: 'كتاب الأنشطة ص 43 (تمرين 10): الترتيب الصحيح c – a – f – b – d – e (الدليل ص 156).',
          steps: [
            P('Pourriez-vous nous donner une idée sur l’énergie renouvelable ?', 'idee', 'energie renouvelable'),
            P('C’est une énergie dite « verte », on l’utilise pour réduire la pollution de l’air.', 'verte', 'pollution de l air'),
            P('Cela signifie que tout le monde en profite dans la vie quotidienne ?', 'tout le monde', 'vie quotidienne'),
            P('Certainement pas, car son exploitation coûte cher.', 'certainement pas', 'coute cher'),
            P('Alors, est-ce qu’il y a d’autres solutions pour protéger l’air ?', 'autres solutions', 'proteger l air'),
            P('Bien sûr, on peut exploiter des gaz moins polluants.', 'gaz', 'moins polluants'),
          ],
          mark: 40,
        },
        {
          kind: 'order',
          page: 92,
          q: 'Remettez ce texte dans l’ordre de 1 à 5 :\nExtrait d’une entrevue à la radio sur la crise de l’eau en Inde.',
          tr: 'أعد ترتيب هذا النص من 1 إلى 5: مقتطف من مقابلة إذاعية عن أزمة المياه في الهند.',
          why: 'الكتاب ص 92: نص الاستماع «RadioFrance» (ص 76) — السؤال عن النتائج، جوابه، السؤال عن الحل، جوابه، الشكر بالآخر.',
          steps: [
            P('Le présentateur : Quelles sont les conséquences de ce problème ?', 'consequences'),
            P('Monsieur LEGRAND : Le gouvernement est obligé de puiser l’eau des rivières régionales ce qui prive les grandes régions d’eau.', 'puiser', 'rivieres regionales'),
            P('Le présentateur : Est-ce que vous avez une solution à proposer ?', 'solution a proposer'),
            P('Monsieur LEGRAND : À mon avis, il faut sensibiliser la population à l’importance de l’eau.', 'sensibiliser', 'importance de l eau'),
            P('Le présentateur : Pour terminer, je voudrais vous remercier pour votre participation.', 'remercier', 'pour terminer'),
          ],
          mark: 40,
        },
        {
          kind: 'order',
          page: 48,
          q: 'Remettez ce texte dans l’ordre de 1 à 5 :\nVoici un extrait d’une présentation d’un problème écologique.',
          tr: 'أعد ترتيب هذا النص من 1 إلى 5: إليك مقتطفاً من عرض لمشكلة بيئية.',
          why: 'النص: بيبلش بالتحية «Chers auditeurs…» وبعدها «Donc, je vais vous donner des conseils…». كل سطر بعدها بيكمّل الجملة المقطوعة قبلو: «Vous savez que notre …» ← «planète souffre du manque d’eau…»، «et faire …» ← «des campagnes pour sensibiliser…»، «il ne faut pas…» ← «jeter les déchets dans les cours d’eau…». الأفكار متل نص الاستماع بكتاب الأنشطة ص 48 (Pauline و Line).',
          steps: [
            P('Chers auditeurs tout le monde s’intéresse aujourd’hui à la protection de notre planète. Mais on ne sait ce qu’on doit faire.', 'chers auditeurs', 'protection'),
            P('Donc, je vais vous donner des conseils pour participer à la protection de l’eau. Vous savez que notre …', 'conseils', 'vous savez'),
            P('planète souffre du manque d’eau à cause de la surconsommation. Il faut économiser l’eau et faire …', 'surconsommation', 'economiser'),
            P('des campagnes pour sensibiliser les gens à l’importance de l’eau potable et il ne faut pas…', 'campagnes', 'sensibiliser'),
            P('jeter les déchets dans les cours d’eau, car cela oblige le gouvernement à puiser pour avoir de l’eau potable.', 'dechets', 'cours d eau'),
          ],
          mark: 40,
        },
        {
          kind: 'order',
          page: 82,
          q: 'Remettez ce dialogue dans l’ordre de 1 à 4 :\nDeux amis parlent ensemble d’une émission.',
          tr: 'أعد ترتيب هذا الحوار من 1 إلى 4: صديقان يتحدثان معاً عن برنامج.',
          why: 'الكتاب ص 82 (Mes outils، A — J’analyse): الحوار بيبلّش بالسؤال عن البرنامج، والجواب «je l’ai vue»، وبعدين السؤال عن الحلول وجوابه.',
          steps: [
            P('Eh Samia ! Tu as vu l’émission d’hier sur le manque d’eau ?', 'samia', 'emission d hier'),
            P('Oui, je l’ai vue. Elle était très intéressante.', 'je l ai vue', 'interessante'),
            P('Quelles solutions a-t-on proposées pour ce problème ?', 'quelles solutions'),
            P('Le présentateur nous en a proposé plusieurs et moi-même, je lui ai téléphoné pour en donner une.', 'plusieurs', 'telephone'),
          ],
          mark: 40,
        },
      ],
    },

    // ───────────── III-30: تعبير كتابي ─────────────
    {
      q: 6,
      title: '',
      page: '81 – 85',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 85,
          q: 'Pour une campagne visant à encourager les gens à utiliser les énergies durables, tu rédiges une liste de conseils.\n- Pour conseiller : il faut…, on doit…, il est nécessaire de…\n- Les avantages des énergies durables',
          tr: 'لحملة تهدف إلى تشجيع الناس على استخدام الطاقات المستدامة، تكتب قائمة نصائح.',
          why: 'الكتاب ص 85 (Production écrite، D — Je produis): قائمة نصائح عن الطاقات المستدامة؛ الدليل (ص 152 – 154): «Pour conseiller» و«Avantages des énergies durables». المفردات من الكتاب ص 80 و85.',
          points: [
            P('Utilisons les énergies durables pour sauver notre planète !', 'energies durables', 'planete'),
            P('Il faut utiliser l’énergie solaire et l’énergie éolienne à la maison.', 'solaire', 'eolienne'),
            P('On doit réduire l’exploitation des ressources fossiles comme le pétrole et le charbon.', 'fossiles', 'petrole'),
            P('Il est nécessaire d’employer des voitures électriques pour réduire les émissions de gaz à effet de serre.', 'voitures electriques', 'effet de serre'),
            P('Ces énergies sont inépuisables et illimitées.', 'inepuisables', 'illimitees'),
            P('Elles protègent l’environnement et diminuent la pollution de l’air.', 'environnement', 'pollution'),
          ],
          need: 3,
          mark: 60,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 44,
          q: 'Les énergies fossiles causent beaucoup de problèmes écologiques ;\n- Identifie un de ces problèmes !\n- Cite ses causes et ses conséquences !\n- Propose une autre énergie qui remplace l’énergie fossile que tu as choisie !\nPour traiter ces idées, rédige un article pour le journal de l’école !',
          tr: 'الطاقات الأحفورية تسبّب الكثير من المشكلات البيئية؛ حدّد إحدى هذه المشكلات، واذكر أسبابها ونتائجها، واقترح طاقة أخرى تحلّ محلّ الطاقة الأحفورية التي اخترتها. لمعالجة هذه الأفكار، اكتب مقالاً لصحيفة المدرسة.',
          why: 'كتاب الأنشطة ص 44 (تمرين 11): مقال بعنوان ومقدمة فيها مشكلة وأسبابها ونتائجها واقتراح. المفردات من الكتاب ص 78 (La pollution de l’air · Les fumées des transports · Des maladies respiratoires) وص 84.',
          points: [
            P('Aujourd’hui, notre planète souffre de la pollution de l’air.', 'pollution de l air', 'pollution'),
            P('Les fumées des transports qui utilisent le pétrole causent ce problème.', 'fumees', 'transports'),
            P('Cette pollution provoque des maladies respiratoires.', 'maladies respiratoires', 'maladies'),
            P('Elle augmente aussi les émissions de gaz à effet de serre.', 'emissions', 'effet de serre'),
            P('Pour remplacer le pétrole, on doit utiliser l’énergie solaire car elle est propre et inépuisable.', 'solaire', 'inepuisable'),
            P('Il faut aussi diminuer les transports au centre-ville.', 'diminuer', 'centre ville'),
          ],
          need: 3,
          mark: 60,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 81,
          q: 'Parle de l’utilisation des énergies alternatives dans ton pays ! Comment et dans quel but ?',
          tr: 'تحدّث عن استخدام الطاقات البديلة في بلدك! كيف ولأي هدف؟',
          why: 'الكتاب ص 81 (Compréhension de l’écrit، E — Je produis). الأفكار من نص ص 80 ومن Production écrite ص 84 (الدليل ص 153: «Les plateaux solaires stockent l’énergie»، «L’énergie hydraulique fournit une électricité stable»).',
          points: [
            P('Dans mon pays, la Syrie, on utilise de plus en plus les énergies alternatives.', 'syrie', 'energies alternatives'),
            P('Beaucoup de familles mettent des plateaux solaires sur les toits pour avoir de l’électricité.', 'plateaux solaires', 'solaire'),
            P('On utilise aussi l’énergie hydraulique pour avoir une électricité stable.', 'hydraulique', 'electricite stable'),
            P('Le but est de réduire l’exploitation des ressources fossiles comme le pétrole.', 'fossiles', 'petrole'),
            P('Ces énergies réduisent aussi la pollution de l’air et protègent l’environnement.', 'pollution', 'environnement'),
          ],
          need: 3,
          mark: 60,
        },
      ],
    },
  ],
}
