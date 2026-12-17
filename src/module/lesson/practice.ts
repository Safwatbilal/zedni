import { isEvalChapter } from '@/module/home/data'
import { LESSONS } from './content'
import type { MistakeRef } from './mistakes'
import type { PaperSubject } from './paper-subjects'
import type { Item } from './types'

// تدريب مواد ورقة الفحص (العلوم، التربية الدينية): بنود سؤال واحد من وحدة أو أكتر (أو الكتاب كله) بترتيب الكتاب،
// وخلط أسئلة «اختر» مرة بكل زيارة: ترتيب البنود وخيارات كل اختر.

/** البند مع مكانه الأصلي بالدرس (للأخطاء: ما منعتمد على ترتيب العرض) */
export type Entry = { item: Item; ref: Omit<MistakeRef, 'at'> }

/** دروس المادة بترتيب الكتاب (الوحدة ← الفصل ← الدرس، والتقويم بآخر الوحدة). units فاضية = الكتاب كله */
export function scopeLessons(ps: PaperSubject, units: number[]): string[] {
  const us = units.length ? units : ps.units.map((u) => u.n)
  return [...us]
    .sort((a, b) => a - b)
    .flatMap((u) => ps.chapters(u))
    .sort((a, b) => a.unit - b.unit || Number(isEvalChapter(a.key)) - Number(isEvalChapter(b.key)) || a.n - b.n)
    .flatMap((c) => c.lessons.map((l) => l.id))
    .filter((id) => LESSONS[id])
}

/** كل بنود سؤال الفحص n من هالدروس، بترتيب الكتاب */
export function questionEntries(ps: PaperSubject, n: number, lessonIds: string[]): Entry[] {
  return lessonIds.flatMap((lessonId) =>
    LESSONS[lessonId].sections.flatMap((s, si) => (ps.sectionQuestion(s) === n ? s.items.map((item, ii) => ({ item, ref: { lessonId, si, ii } })) : [])),
  )
}

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

// «جميع ما سبق» وأخواتها بتضل بمكانها، وإلا بيخرب معناها
const FIXED_OPTION = /ما سبق|مما سبق|ممّا سبق|لا شيء|لا شي[ءئ] مما/

/** خيارات اختر مخلوطة، والجواب (والرسومات) بيلحقوا الترتيب الجديد */
export function shuffleOptions(item: Item): Item {
  if (item.kind !== 'mcq') return item
  const free = item.options.map((_, i) => i).filter((i) => !FIXED_OPTION.test(item.options[i]))
  const mixed = shuffle(free)
  const perm = item.options.map((_, i) => (free.includes(i) ? mixed[free.indexOf(i)] : i))
  return {
    ...item,
    options: perm.map((i) => item.options[i]),
    answer: perm.indexOf(item.answer),
    optionGraphs: item.optionGraphs && perm.map((i) => item.optionGraphs![i]),
  }
}

/** أول كلمات الآية أو آخرها متل رأس سؤال الفحص: ﴿وَعِبَادُ ٱلرَّحْمَٰنِ…﴾ / ﴿…قَالُوا۟ سَلَٰمًا﴾ */
const verseEdge = (verse: string, end: boolean, n = 3) => {
  const ws = verse.split(/\s+/).filter(Boolean)
  if (ws.length <= n + 1) return verse
  return end ? `…${ws.slice(-n).join(' ')}` : `${ws.slice(0, n).join(' ')}…`
}

/**
 * «أتمم» عشوائي: بند بنص الحفظ كلّه بيصير `count` سؤال، كل واحد مقطع متّصل (min – max آية)
 * ببداية جديدة متل ما الواضع بيختار. المقاطع بتختلف ببدايتها، وما بتقطع آية بالنص.
 */
export function pickRecites(item: Item): Item[] {
  if (item.kind !== 'recite' || !item.pick) return [item]
  const { min, max, count, from, surah, poem } = item.pick
  const n = item.lines.length
  const ranges: [number, number][] = []
  for (let s = 0; s < n; s++) for (let len = min; len <= max && s + len <= n; len++) ranges.push([s, s + len - 1])
  // أول مرة: مقاطع ما بتتداخل متل نصّي الورقة، وإذا ما كفّوا: بس ببدايات مختلفة
  const out: [number, number][] = []
  const mixed = shuffle(ranges)
  for (const apart of [true, false])
    for (const r of mixed) {
      if (out.length >= count) break
      if (out.some(([s, e]) => s === r[0] || (apart && r[0] <= e && s <= r[1]))) continue
      out.push(r)
    }
  return out
    .sort((a, b) => a[0] - b[0])
    .map(([s, e]) => ({
      ...item,
      pick: undefined,
      // العربي: «اكتب أبياتاً» من القصيدة، والسطر «الشطر الأول … الشطر الثاني»
      q: poem
        ? `اكتب ${e - s + 1} ${item.lines[s].includes(' … ') ? 'أبيات' : 'أسطر'} من قصيدة «${poem}» تبدأ بقول الشاعر: «${item.lines[s].split(' … ')[0]}…»`
        : `أتمم: من قوله تعالى: ﴿${verseEdge(item.lines[s], false)}﴾ إلى قوله تعالى: ﴿${verseEdge(item.lines[e], true)}﴾`,
      lines: item.lines.slice(s, e + 1),
      why: `${poem ? `قصيدة «${poem}»، ${item.lines[s].includes(' … ') ? 'الأبيات' : 'الأسطر'}` : `سورة ${surah}، الآيات`} (${from + s} – ${from + e}).${item.why ? ` ${item.why}` : ''}`,
    }))
}

/** كم سؤال بيطلع البند بالزيارة («أتمم» العشوائي أكتر من واحد) */
export const visitCount = (items: Item[]) => items.reduce((n, it) => n + (it.kind === 'recite' && it.pick ? it.pick.count : 1), 0)

/**
 * لكل زيارة: «أتمم» العشوائي بيطلع مقاطعه، ولأسئلة «اختر» ترتيب البنود وخيارات كل بند مخلوطين.
 * باقي الأسئلة بترتيب الكتاب.
 */
export const mixForVisit = (ps: PaperSubject, entries: Entry[], question: number): Entry[] => {
  const es = entries.flatMap((e) => pickRecites(e.item).map((item) => ({ ...e, item })))
  return ps.shuffle.includes(question) ? shuffle(es).map((e) => ({ ...e, item: shuffleOptions(e.item) })) : es
}
