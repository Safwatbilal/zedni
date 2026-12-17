// تمارين الدرس بأشكال ورقة الامتحان الرسمية: اختر، صح أو غلط، أكمل، تمرين.
// كل بند إله درجة متل السلّم، والتمرين درجته موزّعة على خطواته (طريقة + تعويض + نتيجة).
// النص: الرياضيات بين $...$ (بتنعرض من اليسار لليمين، و a/b بالأرقام بيصير كسر).
// `why`: خلاصة الشرح (من الكتاب). `explain`: الشرح التفاعلي اللي بيفتح بـ «أظهر الشرح».

/** عدد للشرح: t شكله، و n/d قيمته ككسر. بلا n = عدد غير عادي (π، √2) */
export type Num = { t: string; n?: number; d?: number }

export type Explain =
  /** طبيعة عدد: عادي؟ ← القسمة ← منتهية؟ ← صحيح؟ */
  | ({ kind: 'nature' } & Num)
  /** القسمة الطويلة باقي ورا باقي، ولما يتكرر الباقي بيتلوّن */
  | { kind: 'division'; n: number; d: number }
  /** أشرطة الكسور: كل كسر شريط، بيتقسّم لـ den جزء، وبعدين بينجمعوا أو بينطرحوا */
  | { kind: 'bars'; a: [number, number]; b?: [number, number]; op?: '+' | '−'; den: number }
  /** نفس المقام: منجمع/منطرح البسطين بس */
  | { kind: 'sameDen'; a: [number, number]; b: [number, number]; op: '+' | '−' }
  /** مضاعفات عددين لحتى يبيّن المضاعف المشترك */
  | { kind: 'multiples'; a: number; b: number }
  /** قائمة أعداد: كل عدد بيتصنّف، والمطلوبين بيضووا */
  | { kind: 'list'; items: Num[]; pick: 'integer' | 'decimal' | 'rational' | 'irrational' }
  /** قواسم عدد، أو عددين مع المشتركة والـ GCD */
  | { kind: 'divisors'; a: number; b?: number }
  /** خوارزمية الطرح المتتالي (جدول الكتاب ص 10) */
  | { kind: 'subtract'; a: number; b: number }
  /** خوارزمية إقليدس: a = k × b + r سطر ورا سطر */
  | { kind: 'euclid'; a: number; b: number }
  /** اختزال كسر بقسمة حدّيه على الـ GCD */
  | { kind: 'reduce'; n: number; d: number }
  /** تبسيط a√c إلى الصيغة k√m (أكبر مربع بيقسم c) */
  | { kind: 'sqrt'; c: number; a?: number }
  /** كتابة a√b بالصيغة √c */
  | { kind: 'sqrtIn'; a: number; b: number }
  /** خطوات حساب: كل إطار سطر جديد، والأخير هو الناتج */
  | { kind: 'lines'; lines: string[] }
  /**
   * حل متراجحة على مستقيم الأعداد (ص 54 – 55): خطوات الحل (اختياري) سطر ورا سطر،
   * وبعدين المستقيم مع الجزء الملوّن. at = الحد (رقم)، op = اتجاه الحل النهائي x op at،
   * atText = كتابة الحد إذا كان كسر متل '$7/2$' (والرسم بياخد at كرقم 3.5).
   * القوس مغلق ([ أو ]) للمتراجحة الواسعة ≤ ≥ ، ومفتوح للتامة < >.
   */
  /**
   * رسم مستقيمات بمعلم (ص 68 – 72): خطوات (اختياري) سطر ورا سطر، بعدين كل مستقيم بإطار،
   * وبالآخر نقطة التقاطع meet (لو موجودة) و result كخلاصة.
   * guides = خطوط قراءة متقطعة من (x, 0) للخط البياني لـ (0, y): لقراءة الصورة/السلف (ص 83 – 84).
   */
  | { kind: 'graph'; graph: Graph; steps?: string[]; meet?: [number, number]; result?: string; guides?: { x: number; y: number }[] }
  /**
   * شرح على شكل هندسي: الشكل فوق، وكل إطار سطر من steps وبيضوّي (hl) قطع/زوايا/نقاط منه:
   * 'AB' = القطعة، '∠A' أو '∠BAC' = الزاوية، 'A' = النقطة، '○O' = الدائرة. hl العام بيضوّي بالخلاصة.
   */
  | { kind: 'figure'; figure: Figure; steps: { text: string; hl?: string[] }[]; result?: string; hl?: string[] }
  | { kind: 'numberLine'; at: number; op: '<' | '>' | '≤' | '≥'; atText?: string; lines?: string[] }
  /**
   * مطابقة شهيرة بنموذج المساحة (مربع/مستطيل مقسوم لقطع).
   * sum: (a + b)² = a² + 2ab + b² ، diff: (a − b)² = a² − 2ab + b² ، product: (a + b)(a − b) = a² − b²
   * a و b نصّهما (متل '$x$' و '$5$')، و terms حدود الناتج: [a², 2ab, b²] (أو [a², b²] لـ product)، متل ['$x²$', '$10x$', '$25$']
   */
  | { kind: 'identity'; id: 'sum' | 'diff' | 'product'; a: string; b: string; terms: string[] }

/** مستقيم بمعلم: y = mx + c ، أو عمودي x = عدد. eq نص المعادلة متل '$y = 2x − 1$' */
export type GLine = { eq: string; m?: number; c?: number; x?: number; color?: string; dashed?: boolean }
/** نقطة بالمعلم مع اسمها (اختياري) متل A */
export type GPoint = { x: number; y: number; label?: string }
/** شكل بمعلم متجانس: المستقيمات بالترتيب (الأول أزرق، التاني أحمر متل الكتاب)، range = حد المحاور (افتراضي 5) */
export type Graph = {
  lines: GLine[]
  points?: GPoint[]
  range?: number
  /** محاور غير متجانسة/مش من الصفر: [من، لـ، الخطوة] متل x: [0, 80, 10] ، y: [0, 400, 50] (بدل range) */
  x?: [number, number, number]
  y?: [number, number, number]
  /** خط بياني غير مستقيم: نقاط [x, y] بالترتيب؛ smooth = منحنٍ ناعم، بدونها = خط منكسر */
  curves?: { pts: [number, number][]; smooth?: boolean; color?: string }[]
}

/**
 * شكل هندسي متل رسومات الكتاب، بإحداثيات حرّة (y لفوق، الوحدة على كيفك؛ الرسم بيتقيّس لحاله).
 * points: نقاط بأسمائها (label لو الاسم غير id، at = جهة الاسم n/s/e/w/ne/nw/se/sw، hide = بلا نقطة واسم)
 * segments: قطع بين نقطتين (dashed للمخفي/المساعد، label طول متل '5 cm'، mark = 1/2/3 شحطات للقطع المتساوية)
 * circles: دائرة مركزها نقطة ونصف قطرها r أو مارة بنقطة through
 * angles: زاوية رأسها at بين from و to (right = مربع القائمة، label متل 'α' أو '30°')
 * fills: مضلع ملوّن بأسماء رؤوسه، texts: كتابة حرّة بمكان (x, y)
 */
export type Figure = {
  points: { id: string; x: number; y: number; label?: string; at?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'; hide?: boolean }[]
  segments?: { from: string; to: string; dashed?: boolean; color?: string; label?: string; mark?: 1 | 2 | 3 }[]
  circles?: { center: string; r?: number; through?: string; dashed?: boolean }[]
  angles?: { at: string; from: string; to: string; right?: boolean; label?: string; color?: string }[]
  fills?: { pts: string[]; color?: string }[]
  texts?: { x: number; y: number; text: string }[]
}

/**
 * محاكاة تفاعل كيميائي فوق نص السؤال: كل جزيء صيغته f وذرّاته atoms (رمز لكل ذرّة، متل ['Ca','C','O','O','O']).
 * الأمثال = الجزيء بينكتب أكتر من مرة. الذرّات لازم تكون نفسها بالطرفين (معادلة موزونة).
 * over = شرط فوق السهم (متل 'Δ' أو 'تيار كهربائي')، hideRight = صيغ النواتج «؟» (لما السؤال عنها).
 */
export type Reaction = { left: { f: string; atoms: string[] }[]; right: { f: string; atoms: string[] }[]; over?: string; hideRight?: boolean }

/** بند من دورة رسمية: السنة ورقم السؤال بالورقة */
export type ExamRef = { year: number; q?: string }

/**
 * مهمة رسم: line = ارسم مستقيم (بيكبس نقطتين صحيحتين عليه)، point = عيّن نقطة (كبسة وحدة، متل نقطة التقاطع).
 * explain اختياري: لو ما في، بيطلع شرح رسم تلقائي (المستقيم بنقطتين / النقطة).
 */
export type PlotTask =
  | { do: 'line'; q: string; line: GLine; mark: number; tag?: StepTag; why?: string; explain?: Explain }
  | { do: 'point'; q: string; x: number; y: number; label?: string; mark: number; tag?: StepTag; why?: string; explain?: Explain }

/** مهمة «اكبس على الشكل»: answer مفتاح العنصر الصح، result (اختياري) بيتجمّع تحت الشكل بعد كل مهمة متل '$sin B = AC/BC$' */
export type PickTask = { q: string; answer: string; mark: number; tag?: StepTag; why?: string; explain?: Explain; result?: string }

/** graph: معلم بيطلع مع نص السؤال، figure: شكل هندسي مع نص السؤال («في الشكل المجاور…») */
/** image: صورة من الكتاب مع نص السؤال («اعتمد على الشكل…»)؛ بنود recall/label/case إلها image خاص فيها */
/**
 * tr (الإنكليزي): الترجمة العربية. بـ exercise = ترجمة النص فقرة فقرة (مفصولة بـ \n متل q)، بتنفتح بزر «عربي» وقت التدريب بس.
 * بباقي البنود = معنى الجملة، بيطلع بالشرح بعد ما يجاوب (ما بينعرض قبل كرمال ما يفضح الجواب).
 * trOwn: الترجمة منّا (مش من نوطة الأستاذ) — بيطلع تحتها «ترجمة زدني».
 */
type Base = { page: number; why?: string; explain?: Explain; exam?: ExamRef; graph?: Graph; figure?: Figure; image?: Img; reaction?: Reaction; tr?: string; trOwn?: boolean }

/** وسم الخطوة متل السلّم */
export type StepTag = 'method' | 'sub' | 'result'

/** خطوة من تمرين: خيارات، ولها درجتها من السلّم */
/** فرع من شجرة الإمكانات: النتيجة واحتمالها، وفروعه للتجربة التانية */
export type TreeBranch = { label: string; p: string; children?: TreeBranch[] }

export type Step = { q: string; choices: string[]; answer: number; mark: number; tag?: StepTag; why?: string; explain?: Explain; /** الإنكليزي: معنى السؤال بالعربي (بالشرح بعد الجواب) */ tr?: string }

/** قطعة من سطر «أكمل»: نص، أو فراغ (ولو إله den بيطلع بسط كسر مقامه den) */
export type Seg = string | { blank: number; den?: string }

export type Blank = { answer: string; mark: number; why?: string; explain?: Explain }

export type Item =
  /** اختر الإجابة الصحيحة: أ/ب/ج/د. الدرجة الافتراضية 10 */
  | (Base & { kind: 'mcq'; q: string; options: string[]; answer: number; mark?: number; optionGraphs?: Graph[] })
  /** ضع صح أو غلط. الدرجة الافتراضية 10 */
  | (Base & { kind: 'tf'; q: string; answer: boolean; mark?: number })
  /** أكمل الفراغات: الطالب بيختار قطعة لكل فراغ بالترتيب */
  | (Base & { kind: 'complete'; q?: string; lines: Seg[][]; tiles: string[]; blanks: Blank[] })
  /** تمرين: نص (كل \n سطر جديد)، وطلبات مرقّمة، وكل طلب خطوات بدرجاتها */
  | (Base & { kind: 'exercise'; q: string; parts: { q: string; steps: Step[] }[] })
  /**
   * «ارسم في معلم متجانس» متل المسألة بالورقة: الطالب بيرسم بإيدو عالشبكة.
   * given = شي مرسوم من الأول (اختياري)، range = حد المحاور (افتراضي 5)، tasks بالترتيب وكل وحدة إلها درجتها.
   */
  | (Base & { kind: 'plot'; q: string; range?: number; given?: Graph; tasks: PlotTask[] })
  /**
   * «اكبس على الشكل»: الطالب بيعمل خطوة الفحص على الشكل نفسه (متل كتابة sin B = AC/BC: يكبس الضلع المقابل ثم الوتر).
   * كل مهمة جوابها مفتاح عنصر من figure: 'AC' قطعة (= 'CA')، 'A' نقطة، '∠BAC' زاوية (لازم تكون مرسومة بـ angles بنفس from/at/to أو بالعكس).
   */
  | (Base & { kind: 'pick'; q: string; figure: Figure; tasks: PickTask[] })
  /**
   * «مثّل حلول المتراجحة على مستقيم الأعداد» متل الورقة: الطالب بيرسم بإيدو بثلاث مهمات بالترتيب:
   * يكبس العدد على المستقيم ← يكبس جهة الحلول ← يختار القوس (مغلق/مفتوح). marks = درجة كل مهمة بنفس الترتيب.
   * lines: خطوات حل المتراجحة (للشرح)، atText: العدد إذا مو صحيح (متل '$\frac{2}{3}$')
   */
  | (Base & { kind: 'interval'; q: string; at: number; op: '<' | '>' | '≤' | '≥'; atText?: string; marks: [number, number, number]; lines?: string[] })
  /**
   * «ارسم شجرة الإمكانات»: الشجرة مرسومة بنتائجها، والطالب بيحط احتمال كل فرع من القطع (فرع فرع بالترتيب).
   * mark = درجة الشجرة كلها، بتتوزّع على الفروع.
   */
  | (Base & { kind: 'tree'; q: string; tree: TreeBranch[]; tiles: string[]; mark: number })

  // ── العلوم (علم الأحياء): أنماط النموذج الاستشرادي 2026 ──
  // كل هالأنواع بتنجاوب بالكتابة أو بالصوت (التسميع)، والتصحيح بند بند على `Point.keys`.
  /**
   * تسميع: عدّد / اذكر وظيفة / حدّد الموقع / ماذا ينتج / علّل / عرّف / سمِّ.
   * points = بنود الجواب الرسمي (دليل المعلم)، need = كم بند مطلوب (عدّد اثنين ← 2؛ بلاها كلهن).
   * الترتيب ما بيفرق. mark = درجة السؤال كله وبتتوزّع على البنود المطلوبة.
   */
  | (Base & { kind: 'recall'; ask: RecallAsk; q: string; points: Point[]; need?: number; mark: number; image?: Img })
  /**
   * رسمة مفرغة: صورة من الكتاب، وكل مسمّى عليها إله مستطيل (نسب مئوية من الصورة) بيغطي الكتابة الأصلية
   * وبيصير مكانه رقم. الطالب بيكتب/بيقول «واحد كذا، اتنين كذا». markEach = درجة كل مسمّى.
   */
  | (Base & {
      kind: 'label'
      q: string
      image: Img
      labels: LabelSpot[]
      markEach: number
      /** A big drawing split into parts (content/split-labels.ts): the other parts' spots, drawn as blank boxes */
      cover?: { x: number; y: number; w: number; h: number }[]
      /** Which part of the drawing this is */
      part?: { n: number; of: number }
    })
  /**
   * مقارنة: cols = الشيئين (أو أكتر) المقارنين، وكل صف وجه مقارنة (aspect) وخاناته بنفس ترتيب cols.
   * الخانة نص = معطاة (بتنعرض)، Point = فاضية والطالب بيعبيها. markEach = درجة كل خانة فاضية.
   */
  | (Base & { kind: 'compare'; q: string; cols: string[]; rows: { aspect: string; cells: (string | Point)[] }[]; markEach: number })
  /** رتّب بدقّة: steps بالترتيب الصح (بتنعرض للطالب مخلوطة). mark = درجة السؤال كله */
  | (Base & { kind: 'order'; q: string; steps: Point[]; mark: number })
  /**
   * خارطة مفاهيم / مخطط: شجرة صناديق، الصندوق نص معطى أو Point فاضي بيتعبّى (بيترقّم بالترتيب
   * من فوق لتحت، من اليمين لليسار). edge = الكلمة عالسهم من الأب (متل «يفرز هرمون»). markEach لكل صندوق فاضي.
   */
  | (Base & { kind: 'map'; q: string; root: MapNode; markEach: number })
  /** تفكير ناقد / دراسة حالة: نص الحالة (وصورة اختياري)، وتحته أسئلة تسميع */
  | (Base & { kind: 'case'; q: string; image?: Img; parts: { q: string; points: Point[]; need?: number; mark: number }[] })

  // ── التربية الدينية ──
  /**
   * تسميع نص محفوظ (أتمم الآيات / اكتب الحديث): الطالب بيكتبه أو بيقوله من حفظه،
   * والتصحيح كلمة كلمة على `lines` (آية آية أو جملة جملة، بالترتيب). mark = درجة السؤال كله.
   * q = نص السؤال متل الورقة (مثلاً «من قوله تعالى: ﴿…﴾ إلى قوله تعالى: ﴿…﴾»).
   */
  | (Base & { kind: 'recite'; q: string; lines: string[]; mark: number; pick?: RecitePick })

/**
 * «أتمم» عشوائي متل الفحص: `lines` = نص الحفظ كلّه (آية بكل سطر)، ومع كل زيارة بيطلع منه `count` سؤال،
 * كل واحد مقطع متّصل من min لـ max آية ببداية ونهاية جديدة. from = رقم أول آية (للشرح).
 */
export type RecitePick = { min: number; max: number; count: number; from: number; surah?: string; /** العربي: اسم القصيدة بدل السورة («اكتب أبياتاً» بدل «أتمم») */ poem?: string }

/**
 * بند جواب: text = الجواب متل ما بالكتاب/دليل المعلم (بينعرض بالتصحيح).
 * keys = عبارات قصيرة، أي وحدة منها بتكفي لنعتبر الطالب قال البند (بعد توحيد الهمزات/ال/التاء المربوطة/التشكيل).
 * العبارة بكلمتين أو أكتر = لازم كل كلماتها تنقال (بأي ترتيب). حط المصطلح الأساسي ومرادفاته الشائعة.
 */
export type Point = { text: string; keys: string[] }

/** دينية: guide «ما التوجيه / الدرس المستفاد من قوله تعالى»، fill «املأ الفراغات»، answer «أجب» (سؤال من دراسة الحديث)، cause «علّل» */
export type RecallAsk = 'enumerate' | 'function' | 'location' | 'result' | 'reason' | 'define' | 'name' | 'explain' | 'guide' | 'fill' | 'answer' | 'cause'

/** صورة مقصوصة من الكتاب بـ public/. w و h بالبكسل (للنسبة) */
export type Img = { src: string; w: number; h: number }

/** مسمّى على الرسمة: x, y, w, h نسب مئوية (0–100) من الصورة، المستطيل بيغطي الكتابة الأصلية */
export type LabelSpot = { x: number; y: number; w: number; h: number; answer: Point }

export type MapNode = { node: string | Point; edge?: string; children?: MapNode[] }

/**
 * فصل من كتاب العلوم (الجهاز العصبي…) بدروسه. key متل 'bio-1-2' (الوحدة 1، الفصل 2).
 * التربية الدينية بلا فصول: كل وحدة «فصل» واحد مفتاحه 'rel-1' ودروسه دروس الوحدة.
 */
export type SciChapter = {
  key: string
  unit: number
  n: number
  title: string
  pages: [number, number]
  /** exercises: a special part of the unit (no «الدرس n») */
  lessons: { id: string; title: string; pages: [number, number]; exercises?: boolean }[]
}

/** قسم من الدرس باسمه بالكتاب. كل قسم بيتفتح لحاله. */
/** q (رياضيات): رقم قسم ورقة الامتحان (1 اختر، 2 أكمل، 3 تمرينات، 4 مسائل) */
export type LessonSection = { title: string; page: string; hint: string; items: Item[]; q?: number }

/**
 * نص الدرس (العربي: القصيدة أو نص المطالعة) متل ما بالكتاب: بيطلع فوق كل سؤال من الدرس
 * باسمه وكاتبه، وبينفتح لسطوره المرقّمة (الأسئلة بتقول «البيت الثامن»). poem = سطر لكل بيت.
 */
export type LessonText = { title: string; by?: string; page: string; poem: boolean; lines: string[] }

export type LessonContent = {
  id: string
  title: string
  pages: string
  unitKey: string
  /** «تعلّم» من الكتاب: بيطلع بآخر كل شرح. text = نص الدرس فوق كل سؤال (العربي) */
  rules: { page: string; lines: string[]; text?: LessonText }
  sections: LessonSection[]
}

/** درجة البند كاملة */
export const itemMarks = (item: Item): number => {
  switch (item.kind) {
    case 'mcq':
    case 'tf':
      return item.mark ?? 10
    case 'complete':
      return item.blanks.reduce((s, b) => s + b.mark, 0)
    case 'exercise':
      return item.parts.reduce((s, p) => s + p.steps.reduce((x, st) => x + st.mark, 0), 0)
    case 'plot':
    case 'pick':
      return item.tasks.reduce((s, t) => s + t.mark, 0)
    case 'interval':
      return item.marks[0] + item.marks[1] + item.marks[2]
    case 'tree':
    case 'recall':
    case 'order':
    case 'recite':
      return item.mark
    case 'label':
      return item.labels.length * item.markEach
    case 'compare':
      return item.rows.reduce((s, r) => s + r.cells.filter((c) => typeof c !== 'string').length, 0) * item.markEach
    case 'map': {
      const blanks = (n: MapNode): number =>
        (typeof n.node === 'string' ? 0 : 1) + (n.children ?? []).reduce((s, c) => s + blanks(c), 0)
      return blanks(item.root) * item.markEach
    }
    case 'case':
      return item.parts.reduce((s, p) => s + p.mark, 0)
  }
}
