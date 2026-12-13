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

/** لأسئلة «اختر»: ترتيب البنود وخيارات كل بند مخلوطين. باقي الأسئلة بترتيب الكتاب */
export const mixForVisit = (ps: PaperSubject, entries: Entry[], question: number): Entry[] =>
  ps.shuffle.includes(question) ? shuffle(entries).map((e) => ({ ...e, item: shuffleOptions(e.item) })) : entries
