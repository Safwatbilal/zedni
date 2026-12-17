// Sanity checks for the Arabic lessons (grade 9): answers in range, page + why on every item,
// no removed (Tishreen-era) material, outside-the-book lines marked, recite segments well formed.
// Run: npx tsx scripts/validate-arabic.ts
import { ARABIC_LESSON_LIST } from '../src/module/lesson/content/arabic/lessons'
import { ARABIC_CHAPTERS } from '../src/module/lesson/content/arabic'
import { ARABIC_PARTS } from '../src/module/lesson/content/arabic/exam-parts'
import { itemMarks } from '../src/module/lesson/types'

// Removed from the curriculum (research/arabic-grade9/removed/REMOVED.md)
const REMOVED = [/تشرين/, /عزّ?كما/, /البعث/, /المذكّ?رات اليوميّ?ة/]

let bad = 0
const err = (id: string, m: string) => {
  bad++
  console.log(`${id}: ${m}`)
}
const books = new Map(ARABIC_CHAPTERS.flatMap((c) => c.lessons.map((l) => [l.id, l] as const)))
const perPart = new Map<number, number>()

for (const l of ARABIC_LESSON_LIST) {
  const ref = books.get(l.id)
  if (!ref) err(l.id, 'not in index.ts BOOK')
  else if (`${ref.pages[0]} – ${ref.pages[1]}` !== l.pages && String(ref.pages[0]) !== l.pages) err(l.id, `pages ${l.pages} != ${ref.pages.join(' – ')}`)
  let n = 0
  for (const s of l.sections) {
    if (!ARABIC_PARTS.some((p) => p.n === s.q)) err(l.id, `section q ${s.q} is not a paper part`)
    for (const it of s.items) {
      n++
      perPart.set(s.q ?? 0, (perPart.get(s.q ?? 0) ?? 0) + 1)
      const tag = `${l.id} q${s.q} #${n}`
      const text = JSON.stringify(it)
      if (!it.page) err(tag, 'no page')
      if (REMOVED.some((r) => r.test(text))) err(tag, 'removed material')
      if (text.includes('$')) err(tag, '$ in text (math rendering)')
      const outside = 'q' in it && typeof it.q === 'string' && it.q.startsWith('(بيت من خارج الكتاب)')
      if (outside) {
        const whys = it.kind === 'complete' ? [it.why, ...it.blanks.map((x) => x.why)] : [it.why]
        if (!whys.some((w) => w?.startsWith('بيت من خارج الكتاب'))) err(tag, 'outside line: why must say so')
        // Real past-paper questions on a line outside the book may sit in any part
        if (!it.exam && ![1, 2, 5, 6, 7].includes(s.q ?? 0)) err(tag, 'outside line in a part where it is not allowed')
      } else if (it.kind !== 'complete' && (!it.why || !/^(الكتاب ص|بيت من خارج الكتاب|دورة \d{4})/.test(it.why))) err(tag, `why: ${(it.why ?? '').slice(0, 40)}`)
      if (it.kind === 'mcq') {
        if (it.answer < 0 || it.answer >= it.options.length) err(tag, 'answer out of range')
        if (new Set(it.options).size !== it.options.length) err(tag, 'duplicate options')
      }
      if (it.kind === 'complete') {
        const blanks = it.lines.flat().filter((x) => typeof x !== 'string').length
        if (blanks !== it.blanks.length) err(tag, `blanks ${blanks} != ${it.blanks.length}`)
        for (const b of it.blanks) if (!it.tiles.includes(b.answer)) err(tag, `blank answer not in tiles: ${b.answer}`)
      }
      if (it.kind === 'recall' && !it.points.every((p) => p.keys.length)) err(tag, 'point without keys')
      if (it.kind === 'recite') {
        // Free verse (شعر التفعيلة, e.g. سأقاوم) has no halves: then no line has « … »
        const halves = it.lines.filter((x) => x.includes(' … ')).length
        if (halves && halves !== it.lines.length) err(tag, 'recite line without « … » between the halves')
        if (it.pick && !it.pick.poem) err(tag, 'recite pick without poem')
      }
      if (!itemMarks(it)) err(tag, 'no marks')
    }
  }
  console.log(`${l.id}: ${n} items`)
}
console.log('per part:', [...perPart.entries()].sort((a, b) => a[0] - b[0]).map(([q, c]) => `${q}:${c}`).join(' '))
console.log(bad ? `${bad} problems` : 'OK')
