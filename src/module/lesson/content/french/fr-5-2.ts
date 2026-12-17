import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 5 «Je me sens bien»، الدرس التاني «Mes outils et expression écrite»،
// الكتاب ص 68 – 74، كتاب الأنشطة ص 35 – 37. المرجع: research/french-grade9/notes/u-5.md
// الأقسام = أجزاء الورقة: 4 II اختر (La pronominalisation: pronoms C.O.D / C.O.I، en، y، ضميرين قبل الفعل، الأمر، الأفعال الضميرية)،
// 5 III-29 رتّب (مقابلة Laura بدورة 2026، حوار كتاب الأنشطة ص 37، مقابلة Eric DUGAL، رسالة كتاب الأنشطة ص 36)،
// 6 III-30 تعبير (نصائح للعيش الصحي: الكتاب ص 71 C، كتاب الأنشطة ص 37 تمرين 12، الكتاب ص 67 E).
// من دورة 2026: أسئلة 19، 21، 22 (القواعد) و 29 (الترتيب).

const R = 'كتاب الأنشطة'

export const fr_5_2: LessonContent = {
  id: 'fr-5-2',
  title: 'La pronominalisation : pronoms C.O.D et C.O.I',
  pages: '68 – 74',
  unitKey: 'fr-5',
  rules: { page: '68', lines: [] },
  sections: [
    // ───────────── II: اختر الجواب الصح ─────────────
    {
      q: 4,
      title: '',
      page: '68 – 69',
      hint: '',
      items: [
        // الكتاب ص 68 A: الضمائر بالأمثلة
        { kind: 'mcq', page: 68, q: 'Tu connais cet homme ? – Oui, je …… connais bien.', options: ['la', 'le', 'lui', 'les'], answer: 1, mark: 10, tr: 'هل تعرف هذا الرجل؟ – نعم، أعرفه جيداً.', why: 'الكتاب ص 68: «Tu connais cet homme ? – Oui, je le connais bien.» — cet homme مفعول به مباشر (C.O.D) مذكر مفرد ← le.' },
        { kind: 'mcq', page: 68, q: 'Vous lavez les légumes ? – Oui, nous …… lavons soigneusement.', options: ['le', 'leur', 'les', 'en'], answer: 2, mark: 10, tr: 'هل تغسلون الخضار؟ – نعم، نغسلها بعناية.', why: 'الكتاب ص 68: «Oui, nous les lavons soigneusement.» — les légumes مفعول مباشر جمع ← les.' },
        { kind: 'mcq', page: 68, q: 'Les enfants regardent la télévision ? – Oui, ils …… regardent chaque jour.', options: ['la', 'lui', 'le', 'y'], answer: 0, mark: 10, tr: 'هل يشاهد الأطفال التلفاز؟ – نعم، يشاهدونه كل يوم.', why: 'الكتاب ص 68: «Oui, ils la regardent chaque jour.» — la télévision مفعول مباشر مؤنث مفرد ← la.' },
        { kind: 'mcq', page: 68, q: 'Le médecin conseille au malade de faire un régime ? – Oui, il …… conseille de faire un régime.', options: ['le', 'leur', 'lui', 'en'], answer: 2, mark: 10, tr: 'هل ينصح الطبيب المريض باتّباع حمية؟ – نعم، ينصحه باتّباع حمية.', why: 'الكتاب ص 68: «Oui, il lui conseille de faire un régime.» — conseiller à quelqu’un: au malade مفعول غير مباشر (C.O.I) مفرد ← lui.' },
        { kind: 'mcq', page: 68, q: 'La fille parle de son plat préféré ? – Oui, elle …… parle.', options: ['y', 'le', 'lui', 'en'], answer: 3, mark: 10, tr: 'هل تتحدث الفتاة عن طبقها المفضّل؟ – نعم، تتحدث عنه.', why: 'الكتاب ص 68: «Oui, elle en parle.» — parler de + شي (مو شخص) ← en.' },
        { kind: 'mcq', page: 68, q: 'Tu penses à ton projet ? – Oui, …… pense tout le temps.', options: ["j'en", "j'y", 'je le', 'je lui'], answer: 1, mark: 10, tr: 'هل تفكّر في مشروعك؟ – نعم، أفكّر فيه طوال الوقت.', why: 'الكتاب ص 68: «Oui, j’y pense tout le temps.» — penser à + شي ← y.' },
        { kind: 'mcq', page: 68, q: 'Salim prend du pain ? – Oui, il …… prend.', options: ['le', 'y', 'en', 'lui'], answer: 2, mark: 10, tr: 'هل يأخذ سليم خبزاً؟ – نعم، يأخذ منه.', why: 'الكتاب ص 68: «Oui, il en prend.» — du pain (أداة جزئية partitif) ← en (الكتاب ص 69: «Pronom C.O.D partitif : en»).' },
        { kind: 'mcq', page: 68, exam: { year: 2026, q: '19' }, q: 'Il a téléphoné……… ses parents.', options: ['à', 'aux', 'de', 'des'], answer: 0, mark: 10, tr: 'اتّصل بوالديه.', why: 'الكتاب ص 68: «Tu as téléphoné à tes parents ? – Oui, je leur ai téléphoné hier.» — téléphoner à، وقبل ses ما في أداة تعريف فبتضل à (aux = à + les).' },

        // الكتاب ص 69 C: J'applique la règle
        { kind: 'mcq', page: 69, q: 'Tu vois Karine ? – Oui, je …… vois tous les jours.', options: ['le', 'la', 'lui', 'les'], answer: 1, mark: 10, tr: 'هل ترى كارين؟ – نعم، أراها كل يوم.', why: 'الكتاب ص 69 C1: «Oui, je la vois tous les jours.» — voir quelqu’un: Karine مفعول مباشر مؤنث مفرد ← la.' },
        { kind: 'mcq', page: 69, q: 'Sandra mange du gâteau ? – Non, elle …… mange jamais.', options: ["n'y", 'ne lui', 'ne le', "n'en"], answer: 3, mark: 10, tr: 'هل تأكل ساندرا الكعك؟ – لا، لا تأكل منه أبداً.', why: 'الكتاب ص 69 C2: «Non, elle n’en mange jamais.» — du gâteau (partitif) ← en، والنفي ne … jamais بيحيط بالضمير والفعل.' },
        { kind: 'mcq', page: 69, q: "Nabil s'intéresse à sa santé ? – Oui, il …… intéresse beaucoup.", options: ["s'en", "s'y", 'se la', 'se lui'], answer: 1, mark: 10, tr: 'هل يهتمّ نبيل بصحته؟ – نعم، يهتمّ بها كثيراً.', why: 'الكتاب ص 69 C3: «Oui, il s’y intéresse beaucoup.» — s’intéresser à + شي ← y (الكتاب ص 69: «Je m’intéresse à ce projet. → Je m’y intéresse.»).' },
        { kind: 'mcq', page: 69, exam: { year: 2026, q: '21' }, q: "Tu fais souvent du vélo ? - Oui, j'…… fais tous les vendredis.", options: ['en', 'lui', 'y', 'les'], answer: 0, mark: 10, tr: 'هل تركب الدراجة غالباً؟ – نعم، أركبها كل يوم جمعة.', why: 'الكتاب ص 69 C4: «Tu fais souvent du vélo ? – Oui, j’en fais tous les weekends.» — du vélo (partitif) ← en.' },
        { kind: 'mcq', page: 69, q: 'Il a offert les fleurs à sa maman ? – Oui, il …… a offertes.', options: ['les la', 'les leur', 'leur les', 'les lui'], answer: 3, mark: 10, tr: 'هل أهدى الأزهار لأمّه؟ – نعم، أهداها لها.', why: 'الكتاب ص 69 C5: «Oui, il les lui a offertes.» — les fleurs ← les، à sa maman ← lui؛ وبالترتيب (الكتاب ص 69) le/la/les قبل lui/leur.' },
        { kind: 'mcq', page: 69, q: 'Ils vous connaissent ? – Non, ils ne …… connaissent pas.', options: ['nous', 'lui', 'leur', 'les'], answer: 0, mark: 10, tr: 'هل يعرفونكم؟ – لا، لا يعرفوننا.', why: 'الكتاب ص 69 C6: «Non, ils ne nous connaissent pas.» — السؤال بـ vous فالجواب بـ nous (الجماعة يلي عم تحكي).' },
        { kind: 'mcq', page: 69, q: 'Vous écrivez à vos amis ? – Oui, nous …… écrivons de temps en temps.', options: ['les', 'lui', 'leur', 'y'], answer: 2, mark: 10, tr: 'هل تكتبون لأصدقائكم؟ – نعم، نكتب لهم من وقت لآخر.', why: 'الكتاب ص 69 C7: «Oui, nous leur écrivons de temps en temps.» — écrire à + أشخاص جمع ← leur.' },
        { kind: 'mcq', page: 69, q: 'Le patient parle de ses problèmes à son médecin ? – Oui, il …… parle.', options: ['le en', 'lui les', 'lui en', 'en lui'], answer: 2, mark: 10, tr: 'هل يتحدث المريض عن مشكلاته مع طبيبه؟ – نعم، يتحدث معه عنها.', why: 'الكتاب ص 69 C8: «Oui, il lui en parle.» — à son médecin ← lui، de ses problèmes ← en؛ وبالترتيب lui/leur قبل y/en.' },
        { kind: 'mcq', page: 69, q: 'Parle de ton expérience à tes amis ! – Je vais …… parler demain.', options: ['leur y', 'leur en', 'les leur', 'la leur'], answer: 1, mark: 10, tr: 'تحدّث عن تجربتك مع أصدقائك! – سأحدّثهم عنها غداً.', why: 'الكتاب ص 69: ترتيب الضميرين «lui – leur» ثم «y · en» (متل «il lui en parle») — à tes amis ← leur، de ton expérience ← en.' },

        // الكتاب ص 68 – 69: القاعدة والمربعات
        { kind: 'mcq', page: 68, q: "Les pronoms C.O.D et C.O.I s'utilisent pour ne pas répéter …… C.O.D ou C.O.I.", options: ['un nom', 'un verbe', 'une préposition', 'un adjectif'], answer: 0, mark: 10, tr: 'تُستعمل ضمائر المفعول به المباشر وغير المباشر لعدم تكرار …… المفعول به.', why: 'الكتاب ص 68 B: «Les pronoms C.O.D et C.O.I s’utilisent pour ne pas répéter un nom C.O.D ou C.O.I.» (الدليل ص 125).' },
        { kind: 'mcq', page: 68, q: "On place les pronoms C.O.D et C.O.I …… (sauf à l'impératif).", options: ['avant le verbe', 'après le verbe', 'à la fin de la phrase', 'avant le sujet'], answer: 0, mark: 10, tr: 'نضع ضمائر المفعول به المباشر وغير المباشر …… (ما عدا في الأمر).', why: 'الكتاب ص 68 B: «On les place avant le verbe.» (الدليل ص 125)، والكتاب ص 69: بالأمر بتجي بعد الفعل.' },
        { kind: 'mcq', page: 69, q: 'Ouvre la porte ! → …… !', options: ['La ouvre', 'Ouvre-la', 'Ouvre-le', 'Ouvre-lui'], answer: 1, mark: 10, tr: 'افتح الباب! ← افتحه!', why: 'الكتاب ص 69: «Dans le cas d’un verbe à l’impératif le placement d’un pronom C.O.D et C.O.I est après le verbe. Ouvre la porte ! / Ouvre-la !» — la porte مؤنث ← la بعد الفعل.' },
        { kind: 'mcq', page: 69, q: 'Parle à Karim ! → …… !', options: ['Parle-le', 'Lui parle', 'Parle-lui', 'Parle-leur'], answer: 2, mark: 10, tr: 'تحدّث إلى كريم! ← تحدّث إليه!', why: 'الكتاب ص 69: «Parle à Karim ! / Parle-lui !» — بالأمر الضمير بعد الفعل، و à Karim (شخص مفرد) ← lui.' },
        { kind: 'mcq', page: 69, q: "Je m'occupe de mon travail. → Je …… occupe.", options: ["m'y", "me l'", "m'en", 'me lui'], answer: 2, mark: 10, tr: 'أهتمّ بعملي. ← أهتمّ به.', why: 'الكتاب ص 69: «Je m’occupe de mon travail. → Je m’en occupe.» — فعل ضميري + de ← en.' },
        { kind: 'mcq', page: 69, q: "Je m'intéresse à ce projet. → Je …… intéresse.", options: ["m'en", "m'y", 'me le', 'me lui'], answer: 1, mark: 10, tr: 'أهتمّ بهذا المشروع. ← أهتمّ به.', why: 'الكتاب ص 69: «Je m’intéresse à ce projet. → Je m’y intéresse.» — فعل ضميري + à + شي ← y.' },

        // كتاب الأنشطة ص 35 – 36
        { kind: 'mcq', page: 35, q: 'Il écoute la radio ? – Oui, il …… écoute souvent.', options: ['le', "l'", 'la', 'lui'], answer: 1, mark: 10, tr: 'هل يستمع إلى الراديو؟ – نعم، يستمع إليه غالباً.', why: `${R} ص 35 تمرين 6 b: «Oui, il l’écoute souvent.» — la radio ← la، وقبل حرف صوتي (écoute) بتصير l’.` },
        { kind: 'mcq', page: 35, q: 'Vous visiterez le musée ? – Oui, nous …… visiterons demain.', options: ['les', 'le', 'la', 'lui'], answer: 1, mark: 10, tr: 'هل ستزورون المتحف؟ – نعم، سنزوره غداً.', why: `${R} ص 35 تمرين 6 c: «Oui, nous le visiterons demain.» — le musée مذكر مفرد ← le.` },
        { kind: 'mcq', page: 35, q: 'Le diététicien peut nous aider à faire un régime ? – Oui, il peut …… aider.', options: ['les', 'vous', 'nous', 'leur'], answer: 1, mark: 10, tr: 'هل يستطيع أخصائي التغذية مساعدتنا في اتّباع حمية؟ – نعم، يستطيع مساعدتكم.', why: `${R} ص 35 تمرين 6 e: «Oui, il peut vous aider.» — السؤال بـ nous فالجواب لهم بـ vous، والضمير قبل الفعل يلي بيرجعله (aider).` },
        { kind: 'mcq', page: 35, exam: { year: 2026, q: '22' }, q: 'Maman, tu as acheté les fruits ? - Oui, je…… ai achetés.', options: ['le', 'leur', 'y', 'les'], answer: 3, mark: 10, tr: 'ماما، هل اشتريتِ الفواكه؟ – نعم، اشتريتها.', why: `${R} ص 35 تمرين 6 a: «Papa, tu as acheté les légumes ? – Oui, je les ai achetés.» — les fruits مفعول مباشر جمع ← les.` },
        { kind: 'mcq', page: 35, q: 'Tu envoies une carte de vœux à ton ami ? – Oui, je …… envoie une carte de vœux.', options: ['le', 'leur', 'lui', 'la'], answer: 2, mark: 10, tr: 'هل ترسل بطاقة تهنئة إلى صديقك؟ – نعم، أرسل له بطاقة تهنئة.', why: `${R} ص 35 تمرين 7 a: «Oui, je lui envoie une carte de vœux.» — à ton ami (شخص مفرد) ← lui.` },
        { kind: 'mcq', page: 35, q: 'Il a répondu à Laila ? – Oui, il …… a répondu.', options: ['la', 'lui', "l'", 'leur'], answer: 1, mark: 10, tr: 'هل ردّ على ليلى؟ – نعم، ردّ عليها.', why: `${R} ص 35 تمرين 7 b: «Oui, il lui a répondu.» — répondre à quelqu’un ← lui (مذكر ومؤنث).` },
        { kind: 'mcq', page: 35, q: 'Il y a du pain ? – Oui, il y …… a beaucoup.', options: ['le', 'en', 'y', 'lui'], answer: 1, mark: 10, tr: 'هل يوجد خبز؟ – نعم، يوجد منه الكثير.', why: `${R} ص 35 تمرين 8 b: «Oui, il y en a beaucoup.» — du pain (partitif) ← en.` },
        { kind: 'mcq', page: 35, q: "Tu t'occupes de ton alimentation ? – Oui, je …… occupe.", options: ["m'y", "m'en", 'me la', 'me lui'], answer: 1, mark: 10, tr: 'هل تهتمّ بغذائك؟ – نعم، أهتمّ به.', why: `${R} ص 35 تمرين 8 d: «Oui, je m’en occupe.» — s’occuper de + شي ← en.` },
        { kind: 'mcq', page: 35, q: 'Il parle toujours de ses souvenirs ? – Non, il …… parle jamais.', options: ["n'y", 'ne les', "n'en", 'ne leur'], answer: 2, mark: 10, tr: 'هل يتحدث دائماً عن ذكرياته؟ – لا، لا يتحدث عنها أبداً.', why: `${R} ص 35 تمرين 8 e: «Non, il n’en parle jamais.» — parler de + شي ← en.` },
        { kind: 'mcq', page: 36, q: 'Tu as donné la clé à ton père ? – Oui, je …… ai donnée.', options: ['la lui', 'lui la', "l'en", "l'y"], answer: 0, mark: 10, tr: 'هل أعطيت المفتاح لأبيك؟ – نعم، أعطيته إيّاه.', why: `${R} ص 36 تمرين 9 c: «Oui, je la lui ai donnée.» — la clé ← la، à ton père ← lui؛ le/la/les قبل lui/leur (الكتاب ص 69).` },
        { kind: 'mcq', page: 36, q: 'Tu me montreras ces DVD ? – Oui, je …… montrerai.', options: ['les te', 'te les', 'me les', 'les leur'], answer: 1, mark: 10, tr: 'هل ستريني هذه الأقراص؟ – نعم، سأريك إيّاها.', why: `${R} ص 36 تمرين 9 d: «Oui, je te les montrerai.» — me/te/nous/vous قبل le/la/les (الكتاب ص 69)، والسؤال بـ me فالجواب بـ te.` },
        { kind: 'mcq', page: 36, q: 'Ils ont écrit à leur ami ? – Oui, ils …… ont écrit.', options: ['le', 'leur', 'lui', "l'"], answer: 2, mark: 10, tr: 'هل كتبوا لصديقهم؟ – نعم، كتبوا له.', why: `${R} ص 36 تمرين 9 a: «Oui, ils lui ont écrit.» — à leur ami (شخص واحد) ← lui، و leur هون صفة ملكية مو ضمير.` },
      ],
    },

    // ───────────── III-29: رتّب ─────────────
    {
      q: 5,
      title: '',
      page: '62',
      hint: '',
      items: [
        {
          kind: 'order',
          page: 62,
          exam: { year: 2026, q: '29' },
          q: "Voici un extrait d'une interview avec une sportive sur un mode de vie sain. Remettez ce texte dans l'ordre de 1 à 5.",
          tr: 'هذا مقتطف من مقابلة مع رياضية حول نمط حياة صحي. أعِد ترتيب هذا النص من 1 إلى 5.',
          steps: [
            P('Chers auditeurs de Radio FM, bonjour, nous avons avec nous Mme Laura, une championne sportive. Pourriez-vous nous parler de vos habitudes alimentaires ?', 'auditeurs', 'radio fm'),
            P("Oui, bien sûr ! J'ai une alimentation adaptée à mes besoins ; je mange beaucoup de fruits et de légumes, et je bois plus de deux litres d'eau par jour.", 'adaptee', 'deux litres'),
            P('Et vous mangez encore de la viande ou du poisson ?', 'viande', 'poisson'),
            P("Pas du tout. Je suis une femme végétarienne et en plus, j'adore le sport.", 'pas du tout', 'vegetarienne'),
            P("Une bonne alimentation et un peu de sport c'est formidable. Merci Mme Laura.", 'formidable', 'merci'),
          ],
          mark: 40,
          why: 'دورة 2026 سؤال 29 (الترتيب 1-c · 2-e · 3-a · 4-d · 5-b)، على موضوع الكتاب ص 62 – 63 (Laura «mode de vie sain»، Nina «végétarienne»): التحية وسؤال المذيعة ← جواب الرياضية ← «Et vous mangez encore…» ← «Pas du tout» ← الشكر بالآخر.',
        },
        {
          kind: 'order',
          page: 37,
          q: 'Mets le dialogue suivant dans le bon ordre !',
          tr: 'رتّب الحوار التالي بالترتيب الصحيح!',
          steps: [
            P("Je ne me sens pas bien. J'ai pris du surpoids, je fais 75 kilos.", 'surpoids', '75 kilos'),
            P("Oh ! C'est trop ! Tu manges beaucoup de graisses et de sucreries ?", 'trop', 'graisses'),
            P("Oui, j'en mange beaucoup, j'aime ça !", "j'en mange", 'aime ca'),
            P('Tu as consulté le diététicien ?', 'consulte', 'dieteticien'),
            P('Oui, hier, je suis allé chez lui.', 'hier', 'chez lui'),
            P("C'est bien ! Et qu'est-ce qu'il t'a dit ?", "qu'il t'a dit", "c'est bien"),
            P("Il m'a conseillé de varier mon alimentation et de faire du sport régulièrement.", 'varier', 'conseille'),
          ],
          mark: 40,
          why: `${R} ص 37 تمرين 11 (الترتيب بالدليل ص 130: 1-g · 2-c · 3-e · 4-b · 5-a · 6-d · 7-f) — الشكوى ← السؤال عن الأكل ← «j’en mange» ← الديتيسيان ← «hier» ← «qu’est-ce qu’il t’a dit ?» ← النصيحة.`,
        },
        {
          kind: 'order',
          page: 48,
          q: "Voici le début d'une interview avec un champion sportif. Remettez ce texte dans l'ordre de 1 à 5.",
          tr: 'هذه بداية مقابلة مع بطل رياضي. أعِد ترتيب هذا النص من 1 إلى 5.',
          steps: [
            P('Mesdames, mesdemoiselles et messieurs, dans les studios de Radio Sport. Nous allons commencer notre émission avec un champion sportif.', 'radio sport', 'studios'),
            P('Eric DUGAL nous parle de ses habitudes alimentaires. Bonjour monsieur ! Faites-vous attention à votre alimentation ?', 'faites-vous attention', 'dugal'),
            P("Oui, bien sûr ! Et surtout, en période de compétition, j'ai une alimentation adaptée à mes besoins.", 'competition', 'adaptee'),
            P('Vous mangez beaucoup de fruits ?', 'fruits'),
            P('Oui, cinq fruits frais par jour.', 'cinq fruits'),
          ],
          mark: 40,
          why: `${R} ص 48: نص الاستماع «Radio Sport» (Compréhension orale ${R} ص 33) بترتيبه — تقديم البرنامج ← تقديم الضيف والسؤال ← «Oui, bien sûr !» ← سؤال الفواكه ← «cinq fruits frais par jour».`,
        },
        {
          kind: 'order',
          page: 36,
          q: "Remettez ce message électronique dans l'ordre de 1 à 5.",
          tr: 'أعِد ترتيب هذه الرسالة الإلكترونية من 1 إلى 5.',
          steps: [
            P("Cher ami, je me sens mal, peut-être, c'est à cause de mon mode de vie : tu sais, je mange souvent dans des fast-foods.", 'cher ami', 'mode de vie'),
            P("J'adore les plats gras et les sucreries, j'en mange tous les jours.", 'plats gras', 'tous les jours'),
            P("Le soir, je passe mon temps sur l'ordinateur, et je me couche tard.", 'ordinateur', 'tard'),
            P("Papa me dit que je dois changer mes habitudes, mais je n'y arrive pas.", 'papa', 'habitudes'),
            P('Je suis triste. Aide-moi !', 'triste', 'aide-moi'),
          ],
          mark: 40,
          why: `${R} ص 36 تمرين 10 (الرسالة كاملة بالدليل ص 130) — التحية «Cher ami» بالأول، وطلب المساعدة «Aide-moi !» بالآخر.`,
        },
      ],
    },

    // ───────────── III-30: التعبير الكتابي ─────────────
    {
      q: 6,
      title: '',
      page: '67 – 71',
      hint: '',
      items: [
        {
          kind: 'recall',
          ask: 'answer',
          page: 71,
          q:
            'Rédige un article dans le journal mural de ton école où tu proposes des conseils adressés aux fanatiques des fast-foods pour les aider à vivre sain.\n' +
            '- Le titre et la source\n' +
            '- Une introduction, un développement et une conclusion\n' +
            '- Des conseils pour vivre sain (Il faut… / Il est préférable de… / l’impératif)',
          tr: 'اكتب مقالاً في مجلة الحائط في مدرستك تقترح فيه نصائح موجّهة إلى المولعين بالوجبات السريعة لمساعدتهم على العيش بشكل صحي.',
          points: [
            P('Pour vivre sain ! – Journal mural de notre école.', 'vivre sain', 'journal'),
            P('Chers amis, vous êtes fanatiques des fast-foods et vous mangez souvent des pizzas et des hamburgers.', 'fast-food', 'pizzas', 'hamburgers'),
            P('Il faut adopter un mode de vie sain et manger équilibré.', 'mode de vie sain', 'equilibre'),
            P('Évitez les plats gras, les sucreries et les boissons gazeuses !', 'evitez', 'plats gras', 'sucreries'),
            P("Mangez beaucoup de fruits et de légumes et buvez plus d'eau.", 'fruits', 'legumes', 'eau'),
            P('Il est préférable de faire du sport régulièrement. Un esprit sain dans un corps sain !', 'sport', 'esprit sain'),
          ],
          need: 3,
          mark: 60,
          why: 'الكتاب ص 71 C (Je produis)، والمعايير بـ كتاب الأنشطة ص 37: شكل المقال بالعنوان والمصدر؛ مقدمة وعرض وخاتمة؛ نصائح للعيش الصحي؛ مفردات النصائح (الكتاب ص 70 – 71: Il faut / Il est préférable de / Je te conseille de / l’impératif).',
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 37,
          q:
            'Tu écris un article pour adresser des conseils aux jeunes pour vivre sain. (Écris au moins 5 conseils !)\n' +
            '- Respecte la forme d’un article : le titre et la source\n' +
            '- Écris une introduction, un développement et une conclusion\n' +
            '- Utilise le vocabulaire des conseils pour une bonne santé',
          tr: 'تكتب مقالاً لتوجيه نصائح إلى الشباب للعيش بشكل صحي. (اكتب 5 نصائح على الأقل!)',
          points: [
            P('Jeunes, prenez soin de votre santé ! – Journal de l’école.', 'jeunes', 'sante'),
            P('Chers jeunes, pour être en bonne santé, voici quelques conseils.', 'conseils', 'bonne sante'),
            P('Mangez équilibré : beaucoup de fruits et de légumes, peu de viande.', 'equilibre', 'fruits', 'legumes'),
            P('Il ne faut pas fumer et il faut dormir suffisamment.', 'fumer', 'dormir'),
            P('Faites du sport au moins une demi-heure par jour et surveillez votre poids.', 'sport', 'poids'),
            P('Enfin, soyez optimistes et évitez le stress !', 'optimistes', 'stress'),
          ],
          need: 3,
          mark: 60,
          why: `${R} ص 37 تمرين 12 (Réponse libre بالدليل ص 130) — شبكة «Je m’évalue»: شكل المقال بالعنوان والمصدر، مقدمة وعرض وخاتمة، نصائح للعيش الصحي، مفردات النصائح.`,
        },
        {
          kind: 'recall',
          ask: 'answer',
          page: 67,
          q:
            "C'est à toi maintenant d'écrire des conseils pour participer à ce forum.\n" +
            '- Choisis le métier d’un spécialiste (nutritionniste, médecin, psychiatre, entraîneur sportif)\n' +
            '- Réponds à Sylvie et donne tes conseils (l’impératif, il faut, il est nécessaire de, il est préférable de)',
          tr: 'دورك الآن لتكتب نصائح للمشاركة في هذا المنتدى.',
          points: [
            P('Karim, nutritionniste : Bonjour Sylvie !', 'nutritionniste', 'sylvie'),
            P('Pour rester en forme, il est nécessaire de prendre trois repas par jour.', 'trois repas', 'rester en forme'),
            P('Mangez beaucoup de légumes, de fruits frais et du poisson.', 'legumes', 'poisson'),
            P("Il est préférable d'éviter les sucreries et les boissons gazeuses.", 'eviter', 'sucreries', 'boissons gazeuses'),
            P("Buvez au moins un litre et demi d'eau par jour et couchez-vous de bonne heure.", 'eau', 'bonne heure'),
            P('Vous devez aussi faire du sport régulièrement !', 'sport'),
          ],
          need: 3,
          mark: 60,
          why: 'الكتاب ص 67 E (Je produis، Réponse libre بالدليل ص 122: كل طالب بيختار مهنة مختص وبيعطي نصائحه) — طرق النصيحة بالدليل ص 121 و 128: الأمر، il faut، il est nécessaire de، il est préférable de، devoir.',
        },
      ],
    },
  ],
}
