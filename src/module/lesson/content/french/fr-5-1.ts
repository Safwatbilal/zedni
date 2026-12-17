import type { LessonContent, Point } from '../../types'

const P = (text: string, ...keys: string[]): Point => ({ text, keys })

// الفرنسي تاسع، الوحدة 5 «Je me sens bien»، الدرس الأول «Compréhension et vocabulaire»،
// الكتاب ص 61 – 67 (و«Goûter à la lecture» ص 73)، كتاب الأنشطة ص 33 – 34 و 48. المرجع: research/french-grade9/notes/u-5.md
// الأقسام = أجزاء الورقة: 1 I-A صح/غلط عن نص، 2 I-B معنى كلمة من النص (مربعات Vocabulaire)، 3 I-C أسئلة مفتوحة عن النص.
// النصوص: Forum «Experts santé» (ص 66)، شهادات التلاميذ (نص الاستماع ص 91)، «Se sentir bien» (كتاب الأنشطة ص 34)،
// مقابلة Eric DUGAL (نص الاستماع كتاب الأنشطة ص 48)، الحكاية «La chemise d'un homme heureux» (ص 73). منقولة جمل كاملة بلا إعادة صياغة.

// ── النصوص ──
const FORUM =
  'www.expertssante.com — EXPERTS SANTÉ · Forum\n' +
  'Sylvie, étudiante : Quelle est la meilleure façon pour rester en forme et de retrouver le bien-être ?\n' +
  "B. Dubois, nutritionniste : Il faut adopter un mode de vie sain, vous devez faire attention à votre alimentation : mangez équilibré et bio, beaucoup de légumes et de fruits, peu de viande, évitez les plats gras et les sucreries, buvez plus d'eau, surveillez votre poids, dormez suffisamment !\n" +
  'P. Richard, médecin : Ayez une bonne hygiène, il est nécessaire de nettoyer régulièrement la maison, de laver les aliments soigneusement et de se laver les mains avant de manger et après être allé aux toilettes. Dites non au tabac qui cause des problèmes de santé et des maladies.\n' +
  'L. Bernard, psychiatre : Entraînez votre esprit pour être positif et en forme mentale : Soyez optimiste, évitez la colère et le stress, profitez du soleil, faites des sorties en plein air, détendez-vous, prenez du temps pour vous et faites ce que vous aimez !\n' +
  "J. Martin, entraîneur sportif : « Un esprit sain dans un corps sain ». Bougez ; il est préférable d'augmenter l'activité physique quotidienne. Inscrivez-vous dans un club sportif ou pratiquez au moins une demi-heure de marche rapide par jour !"
const FORUM_TR =
  'www.expertssante.com — خبراء الصحة · منتدى\n' +
  'سيلفي، طالبة جامعية: ما أفضل طريقة للبقاء بصحة جيدة واستعادة الشعور بالراحة؟\n' +
  'ب. دوبوا، أخصائي تغذية: يجب اتّباع نمط حياة صحي، وعليكم الانتباه إلى غذائكم: كلوا طعاماً متوازناً وعضوياً، والكثير من الخضار والفواكه، والقليل من اللحم، وتجنّبوا الأطباق الدسمة والحلويات، واشربوا المزيد من الماء، وراقبوا وزنكم، وناموا بما يكفي!\n' +
  'ب. ريشار، طبيب: حافظوا على نظافة صحية جيدة، من الضروري تنظيف البيت بانتظام، وغسل الأطعمة بعناية، وغسل اليدين قبل الأكل وبعد الذهاب إلى الحمّام. قولوا لا للتبغ الذي يسبّب مشكلات صحية وأمراضاً.\n' +
  'ل. برنار، طبيب نفسي: درّبوا عقولكم لتكونوا إيجابيين وبصحة نفسية جيدة: كونوا متفائلين، وتجنّبوا الغضب والتوتر، واستفيدوا من الشمس، واخرجوا في الهواء الطلق، واسترخوا، وخصّصوا وقتاً لأنفسكم، وافعلوا ما تحبّون!\n' +
  'ج. مارتان، مدرّب رياضي: «العقل السليم في الجسم السليم». تحرّكوا؛ من الأفضل زيادة النشاط البدني اليومي. سجّلوا في نادٍ رياضي أو مارسوا على الأقل نصف ساعة من المشي السريع يومياً!'

const TEMOIGNAGES =
  "À l'occasion de la journée mondiale de la santé, nous avons demandé à des élèves : (Vous prenez soin de votre santé ? Comment ? Quelles sont vos habitudes ?)\n" +
  "– Je suis Nina, je préfère manger des légumes, je suis végétarienne, je ne supporte pas les plats gras. Pour garder la forme, je fais du tennis tous les jours, je consulte mon médecin si j'ai un problème de santé.\n" +
  "– Moi, c'est Laura, pour être en forme, j'adopte un mode de vie sain, c'est-à-dire trois repas par jour, beaucoup de fruits et de légumes frais, du poisson, des pâtes et des céréales. À part ça, je fais de la gym trois ou quatre fois par semaine et je me couche toujours de bonne heure.\n" +
  "– Moi je suis Léa, j'opte pour la viande et le gâteau parce qu'à mon avis les plats végétariens ont un goût fade. Parfois, je fais de la marche, je me déplace souvent en voiture.\n" +
  "– Je m'appelle Antoine, je suis fanatique du fast-food, je mange souvent des pizzas et des hamburgers. J'adore les sucreries et les boissons gazeuses. Pourquoi pas ? Je trouve ça très bon."
const TEMOIGNAGES_TR =
  'بمناسبة اليوم العالمي للصحة، سألنا بعض التلاميذ: (هل تعتنون بصحتكم؟ كيف؟ ما عاداتكم؟)\n' +
  '– أنا نينا، أفضّل أكل الخضار، أنا نباتية، ولا أتحمّل الأطباق الدسمة. للحفاظ على لياقتي ألعب التنس كل يوم، وأستشير طبيبي إذا كانت لديّ مشكلة صحية.\n' +
  '– أنا لورا، لأكون بصحة جيدة أتّبع نمط حياة صحياً، أي ثلاث وجبات في اليوم، والكثير من الفواكه والخضار الطازجة، والسمك والمعكرونة والحبوب. إلى جانب ذلك، أمارس الرياضة (الجمباز) ثلاث أو أربع مرات في الأسبوع، وأنام دائماً باكراً.\n' +
  '– أنا ليا، أختار اللحم والكعك لأن الأطباق النباتية برأيي طعمها ماسخ. أحياناً أمشي، وغالباً أتنقّل بالسيارة.\n' +
  '– اسمي أنطوان، أنا مولع بالوجبات السريعة، آكل غالباً البيتزا والهامبرغر. أحبّ كثيراً الحلويات والمشروبات الغازية. ولمَ لا؟ أجد ذلك لذيذاً جداً.'

const SE_SENTIR_BIEN =
  "Se sentir bien — Avoir une alimentation équilibrée et une pratique sportive régulière permettent d'être en bonne forme\n" +
  "Vous avez faim ? Alors, mangez ! Certains diététiciens conseillent de manger selon ses besoins, quand on a faim et à des heures régulières. Il est préférable de consommer beaucoup de fruits et de légumes, car ils sont riches en vitamines. Mais faites attention au sucre ! Ne mangez pas trop de viande non plus ! Mangez plus de poisson ; l'idéal est d'en manger trois fois par semaine. L'eau est la seule boisson indispensable, il faut en boire au moins un litre et demi par jour.\n" +
  "Faites de l'exercice physique ! Mais, manger bien ne suffit pas pour se sentir bien. Aujourd'hui, dans nos sociétés modernes, une activité physique régulière est vraiment conseillée. Pour rester en forme, Il faut également pratiquer un ou plusieurs sports quotidiennement pour faire travailler le cœur, les muscles, et aussi, pour bien dormir. Enfin, toute personne suivant ces conseils reste en bonne santé quel que soit son aspect physique : mince ou gros.\n" +
  'www.magazinesante.fr'
const SE_SENTIR_BIEN_TR =
  'الشعور بالراحة — الغذاء المتوازن وممارسة الرياضة بانتظام يسمحان لنا بأن نكون بصحة جيدة\n' +
  'هل أنتم جائعون؟ إذاً كلوا! ينصح بعض أخصائيي التغذية بالأكل حسب الحاجة، عندما نجوع وفي أوقات منتظمة. من الأفضل تناول الكثير من الفواكه والخضار لأنها غنية بالفيتامينات. لكن انتبهوا إلى السكر! ولا تأكلوا الكثير من اللحم أيضاً! كلوا المزيد من السمك؛ والأمثل أن نأكله ثلاث مرات في الأسبوع. الماء هو المشروب الوحيد الذي لا غنى عنه، ويجب أن نشرب منه لتراً ونصف اللتر على الأقل في اليوم.\n' +
  'مارسوا التمارين البدنية! لكن الأكل الجيد لا يكفي لنشعر بالراحة. اليوم، في مجتمعاتنا الحديثة، يُنصح حقاً بنشاط بدني منتظم. وللبقاء بصحة جيدة، يجب أيضاً ممارسة رياضة أو أكثر يومياً لتشغيل القلب والعضلات، وأيضاً للنوم جيداً. وأخيراً، كل شخص يتّبع هذه النصائح يبقى بصحة جيدة مهما كان مظهره الجسدي: نحيفاً أو سميناً.\n' +
  'www.magazinesante.fr'

const DUGAL =
  '– Mesdames, mesdemoiselles et messieurs, dans les studios de Radio Sport. Nous allons commencer notre émission avec un champion sportif. Eric DUGAL nous parle de ses habitudes alimentaires. Bonjour monsieur ! Faites-vous attention à votre alimentation ?\n' +
  "– Oui, bien sûr ! Et surtout, en période de compétition, j'ai une alimentation adaptée à mes besoins. C'est-à-dire une alimentation riche en énergie et pauvre en graisses ; jamais de beurre ni de fromage et je prends beaucoup de légumes et un peu d'huile d'olive.\n" +
  '– Vous mangez beaucoup de fruits ?\n' +
  '– Oui, cinq fruits frais par jour.\n' +
  '– Vous mangez de la viande et du poisson ?\n' +
  "– Je ne mange presque jamais de poisson, car je n'aime pas ça. Quant à la viande, je mange plutôt du poulet et rarement de la viande rouge.\n" +
  "– Et qu'est-ce que vous buvez ?\n" +
  "– Je bois trois litres d'eau par jour mais jamais de boissons gazeuses ni de café."
const DUGAL_TR =
  '– سيداتي وآنساتي وسادتي، أنتم في استوديوهات راديو سبورت. سنبدأ برنامجنا مع بطل رياضي. إريك دوغال يحدّثنا عن عاداته الغذائية. مرحباً سيدي! هل تنتبه إلى غذائك؟\n' +
  '– نعم، بالتأكيد! وخصوصاً في فترة المنافسات، لديّ غذاء مناسب لاحتياجاتي. أي غذاء غني بالطاقة وفقير بالدهون؛ أبداً لا زبدة ولا جبن، وآكل الكثير من الخضار وقليلاً من زيت الزيتون.\n' +
  '– هل تأكل الكثير من الفواكه؟\n' +
  '– نعم، خمس فواكه طازجة في اليوم.\n' +
  '– هل تأكل اللحم والسمك؟\n' +
  '– لا آكل السمك تقريباً أبداً لأنني لا أحبّه. أما اللحم، فآكل غالباً الدجاج ونادراً اللحم الأحمر.\n' +
  '– وماذا تشرب؟\n' +
  '– أشرب ثلاثة لترات من الماء في اليوم، لكن أبداً لا مشروبات غازية ولا قهوة.'

const CONTE =
  "La chemise d'un homme heureux\n" +
  "Il était une fois un roi qui avait un fils unique qui n'était jamais content et pleurait constamment. Un jour, il réunit tous ses médecins et leur donna trois jours et trois nuits pour trouver un remède pour son fils afin qu'il arrête de pleurer. Au bout de trois jours, les médecins annoncent au roi qu'il faut habiller son fils avec la chemise d'un homme heureux.\n" +
  "Après trois mois de recherche, un garde vit un homme dans son champ, il travaillait en chantant, il se contentait de ce qu'il avait dans sa vie : un toit, de quoi manger, un lit pour dormir. Le roi se déplaça alors chez cet homme et s'aperçut qu'il ne portait sur lui aucune chemise !\n" +
  "Conte de l'héritage africain"
const CONTE_TR =
  'قميص رجل سعيد\n' +
  'كان يا ما كان، ملك له ابن وحيد لم يكن راضياً أبداً ويبكي باستمرار. وفي يوم من الأيام جمع كل أطبائه وأعطاهم ثلاثة أيام وثلاث ليالٍ ليجدوا دواءً لابنه كي يتوقّف عن البكاء. وفي نهاية الأيام الثلاثة، أعلن الأطباء للملك أنه يجب أن يُلبِس ابنه قميص رجل سعيد.\n' +
  'وبعد ثلاثة أشهر من البحث، رأى حارسٌ رجلاً في حقله، كان يعمل وهو يغنّي، وكان قانعاً بما لديه في حياته: سقف، وما يأكله، وسرير لينام. فذهب الملك إلى بيت هذا الرجل، فانتبه إلى أنه لا يلبس أيّ قميص!\n' +
  'حكاية من التراث الأفريقي'

const VF = ['Vrai', 'Faux']
const VF_Q = 'Répondez par « Vrai » ou « Faux » :'
const SENS_Q = 'Choisissez, d’après le texte, le sens convenable :'

export const fr_5_1: LessonContent = {
  id: 'fr-5-1',
  title: 'Compréhension et vocabulaire',
  pages: '61 – 67',
  unitKey: 'fr-5',
  rules: { page: '61', lines: [] },
  sections: [
    // ───────────── I-A: صح أو غلط ─────────────
    {
      q: 1,
      title: '',
      page: '66',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 66,
          why: 'الكتاب ص 66: Compréhension de l’écrit «Experts santé – Forum».',
          q: FORUM,
          tr: FORUM_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: "Dans ce document, il s'agit d'un forum.", choices: VF, answer: 0, mark: 10, tr: 'في هذه الوثيقة، يتعلّق الأمر بمنتدى.', why: 'الكتاب ص 66: «EXPERTS SANTÉ Forum» — والكتاب ص 67 B1: «il s’agit d’un forum».' },
                { q: 'Dans ce document, cinq personnes donnent leurs avis.', choices: VF, answer: 1, mark: 10, tr: 'في هذه الوثيقة، خمسة أشخاص يعطون آراءهم.', why: 'الكتاب ص 67 B2: «Quatre personnes» — Sylvie بتسأل بس، والي بيعطوا نصائح أربعة: B. Dubois, P. Richard, L. Bernard, J. Martin.' },
                { q: 'Les personnes qui donnent des conseils sont des spécialistes.', choices: VF, answer: 0, mark: 10, tr: 'الأشخاص الذين يعطون النصائح هم مختصّون.', why: 'الكتاب ص 67 B4: «des spécialistes» — nutritionniste, médecin, psychiatre, entraîneur sportif.' },
                { q: "Selon le texte, il faut boire moins d'eau.", choices: VF, answer: 1, mark: 10, tr: 'حسب النص، يجب شرب كمية أقل من الماء.', why: 'الكتاب ص 66: «buvez plus d’eau» — يعني أكتر مو أقل.' },
                { q: '« Laver les aliments et se laver les mains ». Ce conseil est donné par L. Bernard.', choices: VF, answer: 1, mark: 10, tr: '«غسل الأطعمة وغسل اليدين». هذه النصيحة قدّمها ل. برنار.', why: 'الكتاب ص 66: «P. Richard, médecin : … de laver les aliments soigneusement et de se laver les mains» — النصيحة من الطبيب P. Richard، و L. Bernard طبيب نفسي.' },
                { q: 'Selon le texte, il est conseillé de faire des sorties en plein air.', choices: VF, answer: 0, mark: 10, tr: 'حسب النص، يُنصح بالخروج في الهواء الطلق.', why: 'الكتاب ص 66: «faites des sorties en plein air» (L. Bernard) — والكتاب ص 67 C1 «Sortir en plein air» عادة جيدة.' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 91,
          why: 'الكتاب ص 91: نص الاستماع «Témoignages d’élèves sur leurs habitudes de santé» (Compréhension orale ص 62 – 63).',
          q: TEMOIGNAGES,
          tr: TEMOIGNAGES_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: "Dans ce document, il s'agit de témoignages d'élèves.", choices: VF, answer: 0, mark: 10, tr: 'في هذه الوثيقة، يتعلّق الأمر بشهادات تلاميذ.', why: 'الكتاب ص 91: «nous avons demandé à des élèves» — والكتاب ص 62 B1 و B3: «des témoignages»، «élèves».' },
                { q: 'Les personnes interviewées parlent de leur vie sociale.', choices: VF, answer: 1, mark: 10, tr: 'الأشخاص الذين أُجريت معهم المقابلة يتحدثون عن حياتهم الاجتماعية.', why: 'الكتاب ص 62 B4: «De leurs habitudes de santé» — والنص ص 91: «Vous prenez soin de votre santé ? … Quelles sont vos habitudes ?».' },
                { q: 'Nina est végétarienne.', choices: VF, answer: 0, mark: 10, tr: 'نينا نباتية.', why: 'الكتاب ص 91: «Je suis Nina, je préfère manger des légumes, je suis végétarienne».' },
                { q: 'Laura fait de la gym tous les jours.', choices: VF, answer: 1, mark: 10, tr: 'لورا تمارس الجمباز كل يوم.', why: 'الكتاب ص 91: «je fais de la gym trois ou quatre fois par semaine» — نينا هي يلي بتلعب tennis «tous les jours».' },
                { q: 'Léa se déplace souvent à pied.', choices: VF, answer: 1, mark: 10, tr: 'ليا تتنقّل غالباً سيراً على الأقدام.', why: 'الكتاب ص 91: «Parfois, je fais de la marche, je me déplace souvent en voiture.»' },
                { q: 'Antoine adore les sucreries et les boissons gazeuses.', choices: VF, answer: 0, mark: 10, tr: 'أنطوان يحبّ كثيراً الحلويات والمشروبات الغازية.', why: 'الكتاب ص 91: «J’adore les sucreries et les boissons gazeuses.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 34,
          why: 'كتاب الأنشطة ص 34: Compréhension de l’écrit «Se sentir bien».',
          q: SE_SENTIR_BIEN,
          tr: SE_SENTIR_BIEN_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: 'Ce document est un article.', choices: VF, answer: 0, mark: 10, tr: 'هذه الوثيقة مقالة.', why: 'كتاب الأنشطة ص 34 تمرين 4 a: «Vrai» — مقال بعنوان ومصدر «www.magazinesante.fr».' },
                { q: "Dans ce document, il s'agit des conseils pour vivre sain.", choices: VF, answer: 0, mark: 10, tr: 'في هذه الوثيقة، يتعلّق الأمر بنصائح للعيش بشكل صحي.', why: 'كتاب الأنشطة ص 34 تمرين 4 b: «Vrai» — «Certains diététiciens conseillent…»، «une activité physique régulière est vraiment conseillée».' },
                { q: 'Il suffit de faire du sport pour être en bonne forme.', choices: VF, answer: 1, mark: 10, tr: 'تكفي ممارسة الرياضة لنكون بصحة جيدة.', why: 'كتاب الأنشطة ص 34 تمرين 4 c: «Faux» — «Avoir une alimentation équilibrée et une pratique sportive régulière permettent d’être en bonne forme».' },
                { q: 'Selon le document, se sentir bien veut dire manger bien.', choices: VF, answer: 1, mark: 10, tr: 'حسب الوثيقة، الشعور بالراحة يعني الأكل الجيد.', why: 'كتاب الأنشطة ص 34 تمرين 4 d: «Faux» — «Mais, manger bien ne suffit pas pour se sentir bien.»' },
                { q: "L'idéal est de manger du poisson trois fois par semaine.", choices: VF, answer: 0, mark: 10, tr: 'الأمثل أن نأكل السمك ثلاث مرات في الأسبوع.', why: 'كتاب الأنشطة ص 34: «Mangez plus de poisson ; l’idéal est d’en manger trois fois par semaine.»' },
                { q: "Il faut boire au moins trois litres d'eau par jour.", choices: VF, answer: 1, mark: 10, tr: 'يجب شرب ثلاثة لترات من الماء على الأقل في اليوم.', why: 'كتاب الأنشطة ص 34: «il faut en boire au moins un litre et demi par jour.»' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 48,
          why: 'كتاب الأنشطة ص 48: نص الاستماع «Radio Sport, Eric DUGAL» (Compréhension orale كتاب الأنشطة ص 33).',
          q: DUGAL,
          tr: DUGAL_TR,
          trOwn: true,
          parts: [
            {
              q: VF_Q,
              steps: [
                { q: 'Ce document est une interview.', choices: VF, answer: 0, mark: 10, tr: 'هذه الوثيقة مقابلة.', why: 'كتاب الأنشطة ص 33 تمرين 1 a: «Vrai» — سؤال وجواب: «Faites-vous attention à votre alimentation ? – Oui, bien sûr !».' },
                { q: "La personne à qui l'on parle est un sportif.", choices: VF, answer: 0, mark: 10, tr: 'الشخص الذي نتحدث إليه رياضي.', why: 'كتاب الأنشطة ص 48: «Nous allons commencer notre émission avec un champion sportif.»' },
                { q: 'Dans ce document, on parle des activités sportives.', choices: VF, answer: 1, mark: 10, tr: 'في هذه الوثيقة، نتحدث عن الأنشطة الرياضية.', why: 'كتاب الأنشطة ص 33 تمرين 1 c: «Faux» — «Eric DUGAL nous parle de ses habitudes alimentaires.»' },
                { q: 'Eric DUGAL mange beaucoup de poisson.', choices: VF, answer: 1, mark: 10, tr: 'إريك دوغال يأكل الكثير من السمك.', why: 'كتاب الأنشطة ص 48: «Je ne mange presque jamais de poisson, car je n’aime pas ça.»' },
                { q: 'Eric DUGAL mange cinq fruits frais par semaine.', choices: VF, answer: 1, mark: 10, tr: 'إريك دوغال يأكل خمس فواكه طازجة في الأسبوع.', why: 'كتاب الأنشطة ص 48: «Oui, cinq fruits frais par jour.» — par jour مو par semaine (تمرين 2 A).' },
                { q: "Eric DUGAL boit trois litres d'eau par jour.", choices: VF, answer: 0, mark: 10, tr: 'إريك دوغال يشرب ثلاثة لترات من الماء في اليوم.', why: 'كتاب الأنشطة ص 48: «Je bois trois litres d’eau par jour mais jamais de boissons gazeuses ni de café.»' },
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
      page: '62 – 66',
      hint: '',
      items: [
        {
          kind: 'exercise',
          page: 66,
          why: 'الكتاب ص 66: مربع Vocabulaire تحت نص «Experts santé – Forum».',
          q: FORUM,
          tr: FORUM_TR,
          trOwn: true,
          parts: [
            {
              q: SENS_Q,
              steps: [
                { q: 'Nutritionniste = ……', choices: ['compositeur', 'diététicien', 'champion', 'écologiste'], answer: 1, mark: 10, tr: 'أخصائي تغذية = ……', why: 'الكتاب ص 66 Vocabulaire: «Nutritionniste : diététicien, spécialiste de nourriture».' },
                { q: 'Éviter = ……', choices: ['se protéger de', 'se lever', 'se détendre', 'se coucher'], answer: 0, mark: 10, tr: 'يتجنّب = ……', why: 'الكتاب ص 66 Vocabulaire: «Éviter : se protéger de».' },
                { q: 'Surveiller = ……', choices: ['préférer', 'enrichir', 'consulter', 'contrôler'], answer: 3, mark: 10, tr: 'يراقب = ……', why: 'الكتاب ص 66 Vocabulaire: «Surveiller : contrôler».' },
                { q: 'Optimiste = ……', choices: ['pessimiste', 'triste', 'positif', 'fatigué'], answer: 2, mark: 10, tr: 'متفائل = ……', why: 'الكتاب ص 66 Vocabulaire: «Optimiste : positif ≠ pessimiste» — pessimiste هو العكس.' },
                { q: 'Se détendre = ……', choices: ['se dépêcher', 'se reposer', 'se lever', "s'habiller"], answer: 1, mark: 10, tr: 'يسترخي = ……', why: 'الكتاب ص 66 Vocabulaire: «Se détendre : se reposer».' },
              ],
            },
          ],
        },
        {
          kind: 'exercise',
          page: 62,
          why: 'الكتاب ص 62: مربع Vocabulaire لنص الاستماع «Témoignages d’élèves» (النص ص 91).',
          q: TEMOIGNAGES,
          tr: TEMOIGNAGES_TR,
          trOwn: true,
          parts: [
            {
              q: SENS_Q,
              steps: [
                { q: 'Adopter = ……', choices: ['suivre', 'refuser', 'quitter', 'oublier'], answer: 0, mark: 10, tr: 'يتبنّى / يتّبع = ……', why: 'الكتاب ص 62 Vocabulaire: «Adopter : suivre».' },
                { q: 'Fade = ……', choices: ['très sucré', 'sans goût', 'très salé', 'délicieux'], answer: 1, mark: 10, tr: 'ماسخ = ……', why: 'الكتاب ص 62 Vocabulaire: «Fade : ici, sans goût».' },
                { q: 'Fanatique = ……', choices: ['malade', 'fatigué', 'passionné', 'pauvre'], answer: 2, mark: 10, tr: 'مولع = ……', why: 'الكتاب ص 62 Vocabulaire: «Fanatique : qui aime beaucoup, passionné».' },
                { q: 'Opter pour = ……', choices: ['refuser', 'choisir', 'préparer', 'acheter'], answer: 1, mark: 10, tr: 'يختار = ……', why: 'الكتاب ص 62 Vocabulaire: «Opter pour : choisir».' },
                { q: "Consulter quelqu'un = ……", choices: ['demander son avis', 'lui téléphoner', "l'inviter", 'le saluer'], answer: 0, mark: 10, tr: 'يستشير شخصاً = ……', why: 'الكتاب ص 62 Vocabulaire: «Consulter quelqu’un : demander son avis».' },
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
      page: '62 – 73',
      hint: '',
      items: [
        {
          kind: 'case',
          page: 66,
          q: FORUM,
          tr: FORUM_TR,
          trOwn: true,
          why: 'الكتاب ص 66: 1) Sylvie: «Quelle est la meilleure façon pour rester en forme et de retrouver le bien-être ?». 2) P. Richard, médecin: «Dites non au tabac qui cause des problèmes de santé et des maladies». 3) L. Bernard, psychiatre: «Entraînez votre esprit pour être positif … évitez la colère et le stress». 4) J. Martin, entraîneur sportif: «Inscrivez-vous dans un club sportif ou pratiquez au moins une demi-heure de marche rapide par jour !».',
          parts: [
            { q: 'Quelle question Sylvie pose-t-elle ?', points: [P('Quelle est la meilleure façon pour rester en forme et de retrouver le bien-être ?', 'rester en forme', 'bien-etre', 'meilleure facon')], mark: 20 },
            { q: 'Pourquoi faut-il dire non au tabac selon le médecin ?', points: [P('Parce que le tabac cause des problèmes de santé et des maladies.', 'problemes de sante', 'maladies')], mark: 20 },
            { q: 'Que faut-il éviter pour être positif selon le psychiatre ?', points: [P('Il faut éviter la colère et le stress.', 'colere', 'stress')], mark: 20 },
            { q: "Que propose l'entraîneur sportif ?", points: [P("Il propose de s'inscrire dans un club sportif ou de pratiquer au moins une demi-heure de marche rapide par jour.", 'club sportif', 'demi-heure', 'marche rapide')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 91,
          q: TEMOIGNAGES,
          tr: TEMOIGNAGES_TR,
          trOwn: true,
          why: 'الكتاب ص 91 (نص الاستماع، تمارين ص 62 – 63): 1) «À l’occasion de la journée mondiale de la santé, nous avons demandé à des élèves». 2) Laura: «j’adopte un mode de vie sain, c’est-à-dire trois repas par jour, beaucoup de fruits et de légumes frais … je fais de la gym trois ou quatre fois par semaine et je me couche toujours de bonne heure» (الدليل ص 114: Laura). 3) Nina: «je fais du tennis tous les jours». 4) Léa: «à mon avis les plats végétariens ont un goût fade».',
          parts: [
            { q: 'À quelle occasion a-t-on demandé aux élèves leurs habitudes de santé ?', points: [P("À l'occasion de la journée mondiale de la santé.", 'journee mondiale', 'mondiale de la sante')], mark: 20 },
            { q: 'Quelle personne a une vie saine ? Pourquoi ?', points: [P('Laura.', 'laura'), P('Parce qu’elle prend trois repas par jour, mange beaucoup de fruits et de légumes, fait de la gym trois ou quatre fois par semaine et se couche de bonne heure.', 'trois repas', 'gym', 'bonne heure', 'mode de vie sain')], mark: 20 },
            { q: 'Quel sport Nina fait-elle et quand ?', points: [P('Elle fait du tennis', 'tennis'), P('tous les jours.', 'tous les jours', 'chaque jour')], mark: 20 },
            { q: "Pourquoi Léa n'aime-t-elle pas les plats végétariens ?", points: [P("Parce qu'à son avis les plats végétariens ont un goût fade.", 'fade', 'sans gout')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 34,
          q: SE_SENTIR_BIEN,
          tr: SE_SENTIR_BIEN_TR,
          trOwn: true,
          why: 'كتاب الأنشطة ص 34: 1) العنوان «Se sentir bien» والمصدر بالآخر «www.magazinesante.fr». 2) «consommer beaucoup de fruits et de légumes, car ils sont riches en vitamines». 3) «il faut en boire au moins un litre et demi par jour». 4) «pratiquer un ou plusieurs sports quotidiennement pour faire travailler le cœur, les muscles, et aussi, pour bien dormir».',
          parts: [
            { q: "Quel est le titre de ce document et d'où est-il tiré ?", points: [P('Le titre est « Se sentir bien ».', 'se sentir bien'), P('Il est tiré de www.magazinesante.fr.', 'magazinesante', 'site', 'internet')], mark: 20 },
            { q: 'Pourquoi est-il préférable de consommer beaucoup de fruits et de légumes ?', points: [P('Parce qu’ils sont riches en vitamines.', 'vitamines')], mark: 20 },
            { q: "Combien d'eau faut-il boire par jour ?", points: [P('Il faut en boire au moins un litre et demi par jour.', 'litre et demi')], mark: 20 },
            { q: 'Pourquoi faut-il pratiquer un ou plusieurs sports quotidiennement ?', points: [P('Pour faire travailler le cœur, les muscles, et aussi, pour bien dormir.', 'coeur', 'muscles', 'bien dormir')], mark: 20 },
          ],
        },
        {
          kind: 'case',
          page: 73,
          q: CONTE,
          tr: CONTE_TR,
          trOwn: true,
          why: 'الكتاب ص 73: 1) بيبلش «Il était une fois…» = un conte. 2) بالآخر «Conte de l’héritage africain». 3) «les médecins annoncent au roi qu’il faut habiller son fils avec la chemise d’un homme heureux». 4) الرجل السعيد «se contentait de ce qu’il avait» وما كان عندو ولا قميص: المال ما بيجيب السعادة (الدليل ص 133: «L’argent ne fait pas le bonheur»).',
          parts: [
            { q: "Qu'est-ce que tu viens de lire ?", points: [P('Un conte.', 'conte')], mark: 20 },
            { q: "Quelle est l'origine de ce conte ?", points: [P("L'héritage africain.", 'heritage africain', 'africain')], mark: 20 },
            { q: 'Quel remède les médecins annoncent-ils au roi ?', points: [P("Il faut habiller son fils avec la chemise d'un homme heureux.", 'chemise', 'homme heureux')], mark: 20 },
            { q: 'Quelle morale peut-on en tirer ?', points: [P("L'argent ne fait pas le bonheur.", 'argent', 'bonheur')], mark: 20 },
          ],
        },
      ],
    },
  ],
}
