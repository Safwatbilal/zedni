import type { MapNode, Point } from './types'

// تصحيح أجوبة العلوم (كتابة أو صوت): بلا واجهة، TS صافي.
// 1. توحيد النص العربي (تشكيل، همزات، ة، ى، «ال»، أرقام)
// 2. مطابقة البند: مفتاح من `Point.keys` بينحسب إذا كل كلماته موجودة بالجواب (بأي ترتيب، مع تسامح بالكلمة)
// 3. تقسيم الجواب لبنود مرقّمة: «واحد … اتنين …» أو «أولاً … ثانياً …» أو 1 2 3، وإلا بالفواصل و«و»

export type Status = 'ok' | 'wrong' | 'missing'

// ── التوحيد ──

const TASHKEEL = /[ً-ٰٟۖ-ۭـ]/g
const PUNCT = /[^\p{L}\p{N}\s]/gu

/** توحيد الحروف بلا ما نشيل «ال» (للحروف أ ب ج د ولكشف الأرقام) */
export function normChars(s: string): string {
  return s
    // الفرنسي: «école» = «ecole»، «cœur» = «coeur» (الحركات اللاتينية بس، العربي ما بيتأثر)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .replace(/œ/gi, 'oe')
    .replace(TASHKEEL, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\$/g, ' ')
    // الفاصلة العشرية بتضل جوّا الرقم: «6.75» = «٦٫٧٥»
    .replace(/(\d)[.٫](?=\d)/g, '$1p')
    // الإنكليزي: «couldn't» = «couldnt» (الفاصلة العليا بتنحذف، ما بتصير مسافة)
    .replace(/['’]/g, '')
    .replace(PUNCT, ' ')
    .toLowerCase()
}

/** «ال» بأول الكلمة (ومعها و/ب/ف/ك/ل): «والقلب» ← «قلب»، «للدم» ← «دم» */
const stripAl = (w: string): string => {
  for (const p of ['وبال', 'وال', 'بال', 'فال', 'كال', 'لل', 'ال']) {
    if (w.startsWith(p) && w.length - p.length >= 2) return w.slice(p.length)
  }
  return w
}

/** كلمات النص بعد التوحيد وشيل «ال» */
export function words(s: string): string[] {
  return normChars(s).split(/\s+/).filter(Boolean).map(stripAl)
}

export const normalize = (s: string): string => words(s).join(' ')

// ── مطابقة الكلمة والمفتاح ──

// كلمات صغيرة بالمفتاح ما منطلب الطالب يقولها
const STOP = new Set(['في', 'من', 'الي', 'علي', 'عن', 'و', 'او', 'ما', 'هو', 'هي', 'مع', 'ب', 'ل', 'ان', 'به', 'بها', 'فيه', 'فيها'])

function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      best = Math.min(best, cur[j])
    }
    if (best > max) return max + 1
    prev = cur
  }
  return prev[b.length]
}

// لواحق شائعة: جمع، تأنيث، ضمائر، نسبة
const SUFFIXES = ['يات', 'ات', 'ين', 'ون', 'ان', 'يه', 'ها', 'هم', 'ه', 'ي', 'ا']
const stem = (w: string): string => {
  for (const s of SUFFIXES) if (w.length - s.length >= 3 && w.endsWith(s)) return w.slice(0, -s.length)
  return w
}

/** الشامي بيلفظ ث ت، ذ د، ظ ض: منقارن بعد هالتوحيد كمان */
const fold = (w: string) => w.replace(/ث/g, 'ت').replace(/ذ/g, 'د').replace(/ظ/g, 'ض')

/**
 * صيغ كلمة الطالب: هي نفسها، وبلا حرف عطف/جر لاصق بأولها («وعضلات» ← «عضلات»)،
 * وبلا بادئة المضارع («بينقل» ← «ينقل» ← «نقل»، «بتفرز» ← «فرز»)
 */
function variants(w: string): string[] {
  const out = new Set([fold(w)])
  for (const v of [...out]) {
    if (v.length > 3 && 'وفبلك'.includes(v[0])) out.add(stripAl(v.slice(1)))
  }
  for (const v of [...out]) {
    if (v.length >= 4 && 'يتن'.includes(v[0])) out.add(v.slice(1))
  }
  return [...out]
}

/**
 * الأرقام والحروف اللاتينية بالحكي: المفتاح «2» أو «d» والطالب قال «اتنين» أو «دي».
 * (بعد fold: ث←ت، ذ←د، ة←ه)
 */
const SPOKEN: Record<string, string> = {
  واحد: '1', وحده: '1', اتنين: '2', اتنان: '2', تنين: '2', تلاته: '3', تلات: '3', اربعه: '4', اربع: '4',
  خمسه: '5', خمس: '5', سته: '6', ست: '6', سبعه: '7', سبع: '7', تمانيه: '8', تماني: '8', تمنه: '8',
  تسعه: '9', تسع: '9', عشره: '10', عشر: '10',
  اي: 'a', بي: 'b', سي: 'c', دي: 'd', كي: 'k',
}

/** كلمة من المفتاح (k) بتطابق كلمة من جواب الطالب (w)؟ */
export function wordMatch(key: string, w: string): boolean {
  const k = fold(key)
  for (const v of variants(w)) {
    if (v === k) return true
    if (SPOKEN[v] === k) return true
    if (/^\d+$/.test(k) || /^\d+$/.test(v)) continue
    // بادئة: «هرمون» ↔ «هرمونات»، «عصب» ↔ «عصبي»
    if (k.length >= 3 && v.startsWith(k) && v.length - k.length <= 3) return true
    if (v.length >= 3 && k.startsWith(v) && k.length - v.length <= 2) return true
    const sk = stem(k)
    const sv = stem(v)
    if (sk.length >= 3 && sk === sv) return true
    // غلطة حرف (أو حرفين بالكلمات الطويلة): «تلاتة» ↔ «ثلاثة»، «اكسجين» ↔ «اوكسجين»
    if (k.length >= 4 && v.length >= 4) {
      const max = Math.min(k.length, v.length) >= 7 ? 2 : 1
      if (editDistance(k, v, max) <= max) return true
    }
  }
  return false
}

/** المفتاح موجود بالجواب: كل كلمة (غير الصغيرة) من المفتاح إلها كلمة مطابقة بالجواب */
export function keyMatch(key: string, answer: string[] | string): boolean {
  const ws = typeof answer === 'string' ? words(answer) : answer
  const kw = words(key)
  const need = kw.filter((w) => !STOP.has(w))
  const list = need.length ? need : kw
  if (!list.length) return false
  return list.every((k) => ws.some((w) => wordMatch(k, w)))
}

/** الجواب فيه البند؟ (أي مفتاح من مفاتيحه) */
export const pointMatch = (answer: string[] | string, p: Point): boolean => {
  const ws = typeof answer === 'string' ? words(answer) : answer
  return p.keys.some((k) => keyMatch(k, ws))
}

// ── تقسيم الجواب لبنود ──

// الأعداد والترتيبيات (بعد توحيد الحروف): مكتوبة أو محكية شامي أو فصحى
const CARDINAL: Record<string, number> = {}
const ORDINAL: Record<string, number> = {}
const addNums = (map: Record<string, number>, n: number, list: string) => list.split(' ').forEach((w) => (map[w] = n))
addNums(CARDINAL, 1, 'واحد واحده')
addNums(CARDINAL, 2, 'اتنين اثنين اثنان تنين ثنين')
addNums(CARDINAL, 3, 'تلاته ثلاثه تلات ثلاث تلاتة')
addNums(CARDINAL, 4, 'اربعه اربع')
addNums(CARDINAL, 5, 'خمسه خمس')
addNums(CARDINAL, 6, 'سته ست سته')
addNums(CARDINAL, 7, 'سبعه سبع')
addNums(CARDINAL, 8, 'تمانيه ثمانيه تمنيه ثماني تماني تمان ثمان')
addNums(CARDINAL, 9, 'تسعه تسع')
addNums(CARDINAL, 10, 'عشره عشر')
addNums(ORDINAL, 1, 'اول اولا اولي')
addNums(ORDINAL, 2, 'ثاني تاني ثانيا تانيا ثانيه تانيه')
addNums(ORDINAL, 3, 'ثالث تالت ثالثا تالتا ثالثه تالته')
addNums(ORDINAL, 4, 'رابع رابعا رابعه')
addNums(ORDINAL, 5, 'خامس خامسا خامسه')
addNums(ORDINAL, 6, 'سادس سادسا سادسه')
addNums(ORDINAL, 7, 'سابع سابعا سابعه')
addNums(ORDINAL, 8, 'ثامن تامن ثامنا تامنا ثامنه تامنه')
addNums(ORDINAL, 9, 'تاسع تاسعا تاسعه')
addNums(ORDINAL, 10, 'عاشر عاشرا عاشره')

/** قيمة الكلمة كرقم بند (أو undefined). الأعداد بـ «ال» ما بتنحسب («الطبقات الثلاث»)، الترتيبيات بتنحسب («الثاني») */
function markerValue(raw: string): number | undefined {
  const w = normChars(raw).trim()
  if (!w) return undefined
  if (/^\d{1,2}$/.test(w)) return Number(w)
  if (ORDINAL[w]) return ORDINAL[w]
  const noAl = stripAl(w)
  if (noAl !== w && ORDINAL[noAl]) return ORDINAL[noAl]
  if (CARDINAL[w]) return CARDINAL[w]
  return undefined
}

export type Segment = { n?: number; text: string }

/**
 * تقسيم الجواب لبنود: لو فيه أرقام 1 و 2 (وبعدها 3، 4…) كل رقم بيفتح بند، بأي ترتيب انقالوا.
 * أول ظهور لكل رقم بس هو العلامة، والأعداد بـ «ال» ما بتنحسب، والأرقام فوق 12 لأ («23 زوج»).
 * رقم واحد لحاله بينحسب بس بأول الجواب («1- القرنية»).
 * بلا أرقام: بالأسطر والفواصل، وإذا طلع بند واحد بـ «و» بين البنود.
 */
export function splitSegments(text: string): Segment[] {
  // الكلمات مع الفواصل كعلامات؛ «1-القرنية» و«(2)» بينفصل رقمها
  const tokens = text
    .replace(/(^|[\s(])(\d{1,2})\s*[-–).:](?!\d)/g, '$1$2 ')
    .replace(/([\n،,؛;!؟?:]|\.(?!\d))/g, ' $1 ')
    .split(/[ \t\r]+/)
    .filter(Boolean)
  const isSep = (t: string) => /^[\n،,؛;.:!؟?]$/.test(t)
  const SKIP = ['رقم', 'بند', 'البند', 'النقطه', 'نقطه']

  // العلامات: أول ظهور لكل رقم من 1 لـ k (k ≥ 2)
  const first = new Map<number, number>()
  tokens.forEach((tok, i) => {
    const v = isSep(tok) ? undefined : markerValue(tok)
    if (v !== undefined && v >= 1 && v <= 12 && !first.has(v)) first.set(v, i)
  })
  let k = 0
  while (first.has(k + 1)) k++
  const markers = new Map<number, number>() // مكان الكلمة ← الرقم
  if (k >= 2) for (let v = 1; v <= k; v++) markers.set(first.get(v)!, v)
  else {
    const i0 = tokens.findIndex((t) => !isSep(t) && !SKIP.includes(normChars(t).trim()))
    if (i0 >= 0 && markerValue(tokens[i0]) === 1 && tokens.length > i0 + 1) markers.set(i0, 1)
  }

  if (markers.size) {
    const segs: Segment[] = []
    let cur: string[] = []
    let curN: number | undefined
    const flush = () => {
      const s = cur.filter((t) => !isSep(t)).join(' ').trim()
      if (s || curN !== undefined) segs.push({ n: curN, text: s })
      cur = []
    }
    tokens.forEach((tok, i) => {
      const v = markers.get(i)
      if (v !== undefined) {
        // «رقم واحد»: «رقم» قبل العلامة بينشال
        if (cur.length && SKIP.includes(normChars(cur[cur.length - 1]).trim())) cur.pop()
        if (curN !== undefined || cur.some((t) => !isSep(t))) flush()
        cur = []
        curN = v
      } else cur.push(tok)
    })
    flush()
    return segs.filter((s) => s.text || s.n !== undefined)
  }

  // بلا أرقام: بالفواصل
  let parts = text
    .split(/[\n،,؛;]+|\.(?!\d)/)
    .map((s) => s.trim())
    .filter(Boolean)
  if (parts.length <= 1) parts = splitOnWa(text)
  return parts.map((t) => ({ text: t }))
}

/** «القلب والأوعية الدموية والدم» ← 3 بنود: بنقسم عند «و» لحالها أو «وال…» */
function splitOnWa(text: string): string[] {
  const out: string[][] = [[]]
  for (const tok of text.trim().split(/\s+/).filter(Boolean)) {
    const n = normChars(tok).trim()
    if (n === 'و') {
      out.push([])
      continue
    }
    if (/^وال./.test(n) && out[out.length - 1].length) {
      out.push([tok.replace(/^و[\u064B-\u065F]*/, '')])
      continue
    }
    out[out.length - 1].push(tok)
  }
  return out.map((w) => w.join(' ').trim()).filter(Boolean)
}

/**
 * جواب صوتي واحد لعدّة خانات (رسمة، جدول، مخطط): البند n بالخانة n،
 * وإذا ما في أرقام بالترتيب.
 */
export function assignSegments(text: string, count: number): string[] {
  const out: string[] = Array(count).fill('')
  const segs = splitSegments(text)
  const numbered = segs.some((s) => s.n !== undefined)
  let k = 0
  for (const s of segs) {
    const i = numbered ? (s.n ?? 0) - 1 : k++
    if (i < 0 || i >= count || !s.text) continue
    out[i] = out[i] ? `${out[i]} ${s.text}` : s.text
  }
  return out
}

// ── التصحيح حسب النوع ──

/** الدرجة المستحقة من درجة كاملة: نسبة صح، مدوّرة لأقرب نص درجة */
export const share = (mark: number, got: number, of: number) => (of ? Math.round(((mark * Math.min(got, of)) / of) * 2) / 2 : 0)

export type RecallResult = {
  /** بنود الطالب بالترتيب: صح (ومعها رقم البند الرسمي) أو غلط */
  segs: { text: string; status: 'ok' | 'wrong'; point?: number }[]
  /** حالة كل بند رسمي: ok أو missing */
  points: Status[]
  /** كم بند مطلوب ما انقال (للمربعات الرمادية) */
  missing: number
  got: number
  need: number
  score: number
}

/** تسميع (عدّد / علّل / وظيفة…): الترتيب ما بيفرق، والمطلوب need بند (أو كلهن) */
export function gradeRecall(answer: string, points: Point[], mark: number, need?: number): RecallResult {
  const req = Math.min(need ?? points.length, points.length)
  const used = new Set<number>()
  const segs: RecallResult['segs'] = splitSegments(answer)
    .filter((s) => s.text.trim())
    .map((s) => {
      const ws = words(s.text)
      const i = points.findIndex((p, j) => !used.has(j) && pointMatch(ws, p))
      if (i < 0) return { text: s.text, status: 'wrong' as const }
      used.add(i)
      return { text: s.text, status: 'ok' as const, point: i }
    })
  // البند ممكن ينقال على حدود بندين (التقسيم غلط): منفحص النص كله
  const all = words(answer)
  points.forEach((p, j) => {
    if (!used.has(j) && pointMatch(all, p)) used.add(j)
  })
  const got = Math.min(used.size, req)
  return {
    segs,
    points: points.map((_, j) => (used.has(j) ? 'ok' : 'missing')),
    missing: Math.max(0, req - got - segs.filter((s) => s.status === 'wrong').length),
    got,
    need: req,
    score: share(mark, got, req),
  }
}

export type CellResult = { status: Status; said: string }

/** خانات (رسمة / جدول / مخطط): كل خانة بجوابها */
export function gradeCells(cells: string[], answers: Point[]): CellResult[] {
  return answers.map((p, i) => {
    const said = (cells[i] ?? '').trim()
    if (!said) return { status: 'missing', said }
    return { status: pointMatch(said, p) ? 'ok' : 'wrong', said }
  })
}

/** رتّب: seq = ترتيب الطالب (أرقام الخطوات بالترتيب الصح). كل مكان صح بينحسب */
export function gradeOrder(seq: number[], count: number): Status[] {
  return Array.from({ length: count }, (_, i) => (seq[i] === undefined ? 'missing' : seq[i] === i ? 'ok' : 'wrong'))
}

/**
 * رتّب بالصوت/الكتابة: كل خطوة بتنحط بمكان ما انقالت بالكلام (مكان آخر كلمة من مفتاحها)،
 * والنتيجة ترتيب الخطوات اللي انقالت
 */
export function voiceOrder(answer: string, steps: Point[]): number[] {
  const ws = words(answer)
  const posOf = (key: string): number => {
    const kw = words(key).filter((w) => !STOP.has(w))
    if (!kw.length) return -1
    let pos = -1
    for (const k of kw) {
      const i = ws.findIndex((w) => wordMatch(k, w))
      if (i < 0) return -1
      pos = Math.max(pos, i)
    }
    return pos
  }
  return steps
    .map((p, j) => ({ j, pos: Math.min(...p.keys.map(posOf).map((x) => (x < 0 ? Infinity : x))) }))
    .filter((x) => x.pos !== Infinity)
    .sort((a, b) => a.pos - b.pos || a.j - b.j)
    .map((x) => x.j)
}

export type ReciteResult = {
  /** كل سطر من النص الأصلي: كلماته (بشكلها الأصلي) وكل كلمة انقالت أو لأ */
  lines: { word: string; ok: boolean }[][]
  got: number
  total: number
  score: number
}

/**
 * تسميع نص محفوظ (آيات / حديث): مطابقة كلمة كلمة بالترتيب (أطول تسلسل مشترك) بين النص والجواب،
 * فالكلمة الناقصة أو المبدّلة بتبيّن مكانها. التشكيل والرسم العثماني والهمزات ما بيفرقوا، وغلطة حرف مسموحة.
 * الدرجة على قد الكلمات الصح، و95% وفوق = الدرجة كاملة (سماحية للصوت).
 */
export function gradeRecite(answer: string, lines: string[], mark: number): ReciteResult {
  const target = lines.map((l) => l.split(/\s+/).filter((w) => words(w).length))
  const flat = target.flatMap((ws, li) => ws.map((w) => ({ li, n: words(w)[0] })))
  const ans = words(answer)
  const T = flat.length
  const A = ans.length
  // dp[i][j] = أطول تسلسل مشترك بين flat[i..] و ans[j..]
  const dp: number[][] = Array.from({ length: T + 1 }, () => new Array<number>(A + 1).fill(0))
  for (let i = T - 1; i >= 0; i--)
    for (let j = A - 1; j >= 0; j--) dp[i][j] = wordMatch(flat[i].n, ans[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const ok = new Array<boolean>(T).fill(false)
  for (let i = 0, j = 0; i < T && j < A; ) {
    if (wordMatch(flat[i].n, ans[j]) && dp[i][j] === dp[i + 1][j + 1] + 1) {
      ok[i] = true
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++
    else j++
  }
  let k = 0
  const res = target.map((ws) => ws.map((word) => ({ word, ok: ok[k++] })))
  const got = ok.filter(Boolean).length
  return { lines: res, got, total: T, score: T && got / T >= 0.95 ? mark : share(mark, got, T) }
}

/** الخانات الفاضية بالمخطط بالترتيب: من فوق لتحت، ومن اليمين لليسار (أول ولد = يمين) */
export function mapBlanks(root: MapNode): Point[] {
  const out: Point[] = []
  let level: MapNode[] = [root]
  while (level.length) {
    for (const n of level) if (typeof n.node !== 'string') out.push(n.node)
    level = level.flatMap((n) => n.children ?? [])
  }
  return out
}

/** الخانات الفاضية بالجدول بالترتيب: صف صف، ومن اليمين لليسار */
export function compareBlanks(rows: { cells: (string | Point)[] }[]): Point[] {
  return rows.flatMap((r) => r.cells.filter((c): c is Point => typeof c !== 'string'))
}

// اختر: الحرف (أ ب ج د) بالكتابة أو بالصوت
const LETTER_WORDS: Record<string, number> = {
  ا: 0, الف: 0, اليف: 0, a: 0,
  ب: 1, با: 1, باء: 1, بي: 1, b: 1,
  ج: 2, جيم: 2, جي: 2, c: 2,
  د: 3, دال: 3, دي: 3, d: 3,
}

/** اختر بالكتابة/الصوت: نص الخيار أو حرفه أو «الأول/التاني». null = ما انفهم */
export function gradeMcq(answer: string, options: string[]): number | null {
  const raw = normChars(answer).split(/\s+/).filter(Boolean)
  if (!raw.length) return null
  const ws = raw.map(stripAl)
  // نص الخيار: نسبة كلماته الموجودة بالجواب
  const scores = options.map((o) => {
    const ow = words(o).filter((w) => !STOP.has(w))
    if (!ow.length) return 0
    return ow.filter((k) => ws.some((w) => wordMatch(k, w))).length / ow.length
  })
  const best = Math.max(...scores)
  const winners = scores.filter((s) => s === best).length
  if (best >= 0.6 && winners === 1) return scores.indexOf(best)
  // الحرف أو الترتيب: بجواب قصير («ب»، «الجواب جيم»، «الخيار التاني»)
  if (raw.length <= 4) {
    for (let i = raw.length - 1; i >= 0; i--) {
      const w = raw[i]
      if (LETTER_WORDS[w] !== undefined && LETTER_WORDS[w] < options.length) return LETTER_WORDS[w]
      const o = ORDINAL[stripAl(w)] ?? (/^\d$/.test(w) ? Number(w) : undefined)
      if (o && o <= options.length) return o - 1
    }
  }
  return null
}

const TRUE_WORDS = new Set(['صح', 'صحيح', 'صحيحه', 'نعم', 'اي', 'ايوه', 'ايه', 'اكيد', 'صواب', 'true'])
const FALSE_WORDS = new Set(['غلط', 'خطا', 'خطاء', 'خاطي', 'خاطيه', 'غلطانه', 'غلطان', 'لا', 'لاء', 'false'])
const NEG = new Set(['مو', 'مش', 'ليس', 'ليست', 'غير', 'مانو', 'مانها', 'ما'])

/** صح أو غلط بالكتابة/الصوت. null = ما انفهم */
export function gradeTf(answer: string): boolean | null {
  const ws = normChars(answer).split(/\s+/).filter(Boolean)
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i]
    const neg = i > 0 && NEG.has(ws[i - 1])
    if (TRUE_WORDS.has(w) || /^صحيح/.test(w)) return !neg
    if (FALSE_WORDS.has(w) || /^خاطي/.test(w)) return neg && w !== 'لا' ? true : false
  }
  return null
}

/** شكل مضغوط للمقارنة الحرفية: بلا $ ومسافات وتشكيل، والأرقام والإشارات موحّدة (الإشارات بتضل: −3 ≠ 3) */
const compact = (s: string) =>
  s
    .replace(TASHKEEL, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٫]/g, '.')
    .replace(/[−–]/g, '-')
    .replace(/[$\s]/g, '')
    .replace(/^ال/, '')

/** أكمل بالكتابة/الصوت: القطعة اللي بتطابق الجواب (null = ولا وحدة). المطابقة التقريبية للكلام العربي بس */
export function matchTile(answer: string, tiles: string[]): string | null {
  const a = compact(answer)
  if (!a) return null
  const exact = tiles.find((t) => compact(t) === a)
  if (exact) return exact
  const ws = words(answer)
  const fuzzy = tiles.filter((t) => {
    if (!/[\u0621-\u064A]/.test(t)) return false
    const tw = words(t)
    return tw.length > 0 && tw.every((k) => ws.some((w) => wordMatch(k, w)))
  })
  // الأطول أول: «عصبي مركزي» قبل «عصبي»
  return fuzzy.sort((x, y) => words(y).length - words(x).length)[0] ?? null
}
