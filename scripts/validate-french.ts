// Sanity checks for the French lessons (grade 9): answers in range, page + why on every item, parts in the right lesson.
// Run: npx tsx scripts/validate-french.ts
import { FRENCH_LESSON_LIST } from '../src/module/lesson/content/french/lessons'

let bad = 0
const err = (id: string, m: string) => {
  bad++
  console.log(`${id}: ${m}`)
}
const SRC = /^(الكتاب|كتاب الأنشطة|الدليل|دورة|النص)/
const paras = (s: string) => s.split('\n').length
for (const l of FRENCH_LESSON_LIST) {
  let n = 0
  const perPart: Record<number, number> = {}
  for (const s of l.sections) {
    const allowed = l.id.endsWith('-1') ? [1, 2, 3] : [4, 5, 6]
    if (!allowed.includes(s.q ?? 0)) err(l.id, `section q${s.q} does not belong in this lesson`)
    for (const it of s.items) {
      n++
      perPart[s.q ?? 0] = (perPart[s.q ?? 0] ?? 0) + 1
      const tag = `${l.id} q${s.q} #${n}`
      if (!it.page) err(tag, 'no page')
      if (it.kind !== 'exercise' && (!it.why || !SRC.test(it.why))) err(tag, `why: ${(it.why ?? '').slice(0, 40)}`)
      if (it.kind === 'mcq') {
        if (it.answer < 0 || it.answer >= it.options.length) err(tag, 'answer out of range')
        if (new Set(it.options).size !== it.options.length) err(tag, 'duplicate options')
      }
      if ((it.kind === 'exercise' || it.kind === 'case') && it.tr && paras(it.tr) !== paras(it.q)) err(tag, `tr paragraphs ${paras(it.tr)} != q paragraphs ${paras(it.q)}`)
      if (it.kind === 'exercise')
        for (const p of it.parts)
          for (const st of p.steps) {
            if (st.answer < 0 || st.answer >= st.choices.length) err(tag, `step answer out of range: ${st.q}`)
            if (!st.why) err(tag, `step without why: ${st.q.slice(0, 40)}`)
          }
      if (it.kind === 'recall' && !it.points.every((p) => p.keys.length)) err(tag, 'point without keys')
      if (it.kind === 'case') for (const p of it.parts) if (!p.points.every((x) => x.keys.length)) err(tag, `case point without keys: ${p.q.slice(0, 40)}`)
      if (it.kind === 'order' && it.steps.length < 3) err(tag, 'order with < 3 steps')
    }
  }
  console.log(`${l.id}: ${n} items  ${Object.entries(perPart).map(([q, c]) => `q${q}=${c}`).join(' ')}`)
}
console.log(bad ? `${bad} problems` : 'OK')
