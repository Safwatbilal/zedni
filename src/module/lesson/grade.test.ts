// اختبار المصحّح بجمل حقيقية (شامي وفصحى، كتابة وصوت). التشغيل: node src/module/lesson/grade.test.ts
import {
  assignSegments,
  gradeCells,
  gradeMcq,
  gradeOrder,
  gradeRecall,
  gradeRecite,
  gradeTf,
  keyMatch,
  mapBlanks,
  matchTile,
  normalize,
  splitSegments,
  voiceOrder,
} from './grade.ts'
import type { MapNode, Point } from './types.ts'

let fails = 0
let passes = 0
const eq = (name: string, got: unknown, want: unknown) => {
  const g = JSON.stringify(got)
  const w = JSON.stringify(want)
  if (g === w) passes++
  else {
    fails++
    console.log(`✗ ${name}\n    got:  ${g}\n    want: ${w}`)
  }
}

// ── التوحيد ──
eq('tashkeel+hamza', normalize('الأُذُنُ الوُسْطى'), 'اذن وسطي')
eq('ta marbuta + digits', normalize('الخليّة ١٢ و۳'), 'خليه 12 و3')
eq('wal/bil/lil', normalize('والقلب بالدم للجسم'), 'قلب دم جسم')
eq('french accents', normalize('L’école, le cœur à Paris'), 'lecole le coeur a paris')
eq('tatweel', normalize('الدمـــاغ'), 'دماغ')

// ── المفتاح ──
eq('key multiword any order', keyMatch('يفرز هرمون', 'هرمونات بيفرزها'), true) // «بيفرزها» شامي
eq('key multiword', keyMatch('يفرز هرمون', 'بتفرز الغدة هرمون يفرز'), true)
eq('key plural', keyMatch('هرمون', 'الهرمونات'), true)
eq('key fuzzy 1 letter', keyMatch('ثلاثة', 'تلاتة'), true)
eq('key oxygen', keyMatch('اوكسجين', 'الأكسجين'), true)
eq('key wa-prefix', keyMatch('عضلات', 'وعضلات'), true)
eq('key wrong', keyMatch('النخاع الشوكي', 'الدماغ'), false)
eq('key stopword', keyMatch('نقل السيالة إلى الدماغ', 'بينقل السيالة للدماغ'), true)

// ── التقسيم ──
eq('split levantine numbers', splitSegments('واحد القلب اتنين الأوعية الدموية تلاتة الدم').map((s) => [s.n, s.text]), [
  [1, 'القلب'],
  [2, 'الأوعية الدموية'],
  [3, 'الدم'],
])
eq('split msa ordinals', splitSegments('أولاً: حماية الأعضاء، ثانياً: دعم الجسم، ثالثاً: الحركة').map((s) => s.n), [1, 2, 3])
eq('split digits', splitSegments('1- القرنية\n2- القزحية\n٣- العدسة').map((s) => [s.n, s.text]), [
  [1, 'القرنية'],
  [2, 'القزحية'],
  [3, 'العدسة'],
])
eq('split no numbers commas', splitSegments('القلب، الأوعية الدموية، الدم').length, 3)
eq('split wa', splitSegments('القلب والأوعية الدموية والدم').map((s) => s.text), ['القلب', 'الأوعية الدموية', 'الدم'])
eq('no split on content number', splitSegments('يحتوي على 23 زوج من الصبغيات').length, 1)
eq('no split on «نوع واحد»', splitSegments('يتكون من نوع واحد من الخلايا').length, 1)
eq('cardinal with al not marker', splitSegments('واحد الطبقات الثلاث للجلد اتنين البشرة').map((s) => s.n), [1, 2])
eq('speech mid-text start', splitSegments('الوظائف هي واحد حماية اتنين دعم').map((s) => s.n), [undefined, 1, 2])
eq('raqam', splitSegments('رقم واحد القرنية رقم اتنين العدسة').map((s) => s.text), ['القرنية', 'العدسة'])

// ── تسميع ──
const parts: Point[] = [
  { text: 'القلب', keys: ['قلب'] },
  { text: 'الأوعية الدموية', keys: ['أوعية دموية', 'شرايين', 'أوردة'] },
  { text: 'الدم', keys: ['دم'] },
]
let r = gradeRecall('القلب والأوعية الدموية والدم', parts, 12)
eq('recall all wa', [r.got, r.score, r.points], [3, 12, ['ok', 'ok', 'ok']])
r = gradeRecall('اتنين الدم واحد القلب', parts, 12, 2)
eq('recall need 2 any order', [r.got, r.score, r.missing], [2, 12, 0])
r = gradeRecall('القلب والرئتين', parts, 12)
eq('recall partial + wrong', [r.got, r.score, r.segs.map((s) => s.status), r.missing], [1, 4, ['ok', 'wrong'], 1])
r = gradeRecall('', parts, 12)
eq('recall empty', [r.got, r.score, r.missing], [0, 0, 3])
r = gradeRecall('لأن الشرايين جدرانها سميكة', [{ text: 'لأن جدرانها سميكة ومرنة لتتحمل ضغط الدم', keys: ['جدران سميكة', 'سميكه'] }], 10)
eq('reason', r.score, 10)

// ── رسمة / خانات ──
const labels: Point[] = [
  { text: 'القرنية', keys: ['قرنية'] },
  { text: 'القزحية', keys: ['قزحية'] },
  { text: 'العدسة', keys: ['عدسة'] },
  { text: 'الشبكية', keys: ['شبكية'] },
]
eq('assign numbered', assignSegments('تلاتة العدسة واحد القرنية اتنين القزحيه', 4), ['', '', '', ''].map((_, i) => ['القرنية', 'القزحيه', 'العدسة', ''][i]))
eq('assign ordered fallback', assignSegments('القرنية، القزحية، العدسة', 4), ['القرنية', 'القزحية', 'العدسة', ''])
eq(
  'label cells',
  gradeCells(assignSegments('واحد القرنيه اتنين العدسه تلاته العدسة', 4), labels).map((c) => c.status),
  ['ok', 'wrong', 'ok', 'missing'],
)

// ── رتّب ──
const steps: Point[] = [
  { text: 'تنبيه المستقبل الحسي', keys: ['مستقبل حسي', 'مستقبلات'] },
  { text: 'نقل السيالة عبر العصب الحسي', keys: ['عصب حسي'] },
  { text: 'المركز العصبي (النخاع الشوكي)', keys: ['نخاع شوكي', 'مركز عصبي'] },
  { text: 'العصب المحرك', keys: ['عصب محرك'] },
  { text: 'العضلة المستجيبة', keys: ['عضلة', 'عضلات'] },
]
const seq = voiceOrder('أول شي المستقبل الحسي بعدين العصب الحسي، بعدين النخاع الشوكي، العضلة، والعصب المحرك', steps)
eq('voice order', seq, [0, 1, 2, 4, 3])
eq('grade order', gradeOrder(seq, 5), ['ok', 'ok', 'ok', 'wrong', 'wrong'])
eq('grade order short', gradeOrder([0, 1], 3), ['ok', 'ok', 'missing'])

// ── مخطط ──
const map: MapNode = {
  node: 'الجهاز العصبي',
  children: [
    { node: { text: 'مركزي', keys: ['مركزي'] }, children: [{ node: { text: 'الدماغ', keys: ['دماغ'] } }, { node: 'النخاع الشوكي' }] },
    { node: { text: 'محيطي', keys: ['محيطي'] } },
  ],
}
eq('map blanks order', mapBlanks(map).map((p) => p.text), ['مركزي', 'محيطي', 'الدماغ'])

// ── اختر ──
const opts = ['الغدة النخامية', 'الغدة الدرقية', 'البنكرياس', 'الكظر']
eq('mcq letter', gradeMcq('ب', opts), 1)
eq('mcq letter spoken', gradeMcq('الجواب جيم', opts), 2)
eq('mcq alef', gradeMcq('ألف', opts), 0)
eq('mcq dal', gradeMcq('دال', opts), 3)
eq('mcq text', gradeMcq('الغده الدرقيه', opts), 1)
eq('mcq text short', gradeMcq('البنكرياس', opts), 2)
eq('mcq ordinal', gradeMcq('الخيار التاني', opts), 1)
eq('mcq none', gradeMcq('ما بعرف', opts), null)

// ── صح أو غلط ──
eq('tf sah', gradeTf('صح'), true)
eq('tf sahiha', gradeTf('العبارة صحيحة'), true)
eq('tf ghalat', gradeTf('غلط'), false)
eq('tf khata', gradeTf('خطأ'), false)
eq('tf khatia', gradeTf('خاطئة'), false)
eq('tf mo sah', gradeTf('مو صح'), false)
eq('tf ghair sahih', gradeTf('غير صحيحة'), false)
eq('tf naam', gradeTf('نعم'), true)
eq('tf unknown', gradeTf('يمكن'), null)

// ── أكمل ──
eq('tile exact', matchTile('الدماغ', ['النخاع', 'الدماغ', 'المخيخ']), 'الدماغ')
eq('tile number', matchTile('٦٫٧٥', ['$6.75$', '$7$']), '$6.75$')
eq('tile number not 675', matchTile('675', ['$6.75$', '$7$']), null)
eq('tile number plain', matchTile('7', ['$6.75$', '$7$']), '$7$')
eq('tile minus', matchTile('3', ['$−3$', '$3$']), '$3$')
eq('tile minus typed', matchTile('-3', ['$−3$', '$3$']), '$−3$')
eq('tile arabic fuzzy', matchTile('الغده الدرقيه', ['الغدة الدرقية', 'الغدة']), 'الغدة الدرقية')
eq('tile none', matchTile('القلب', ['النخاع', 'الدماغ']), null)

// ── تسميع الآيات والحديث ──
const VERSES = ['وَعِبَادُ ٱلرَّحۡمَٰنِ ٱلَّذِينَ يَمۡشُونَ عَلَى ٱلۡأَرۡضِ هَوۡنٗا', 'وَإِذَا خَاطَبَهُمُ ٱلۡجَٰهِلُونَ قَالُواْ سَلَٰمٗا']
eq('recite full plain spelling', gradeRecite('وعباد الرحمن الذين يمشون على الأرض هونا وإذا خاطبهم الجاهلون قالوا سلاما', VERSES, 20).score, 20)
eq('recite missing word marked', gradeRecite('وعباد الرحمن الذين يمشون على الأرض وإذا خاطبهم الجاهلون قالوا سلاما', VERSES, 20).lines[0].map((w) => w.ok), [true, true, true, true, true, true, false])
eq('recite half', gradeRecite('وعباد الرحمن الذين يمشون على الأرض هونا', VERSES, 20).score, 11.5)
eq('recite empty', gradeRecite('', VERSES, 20).score, 0)

console.log(`${passes} passed, ${fails} failed`)
if (fails) throw new Error(`${fails} failed`)
