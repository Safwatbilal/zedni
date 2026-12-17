// Sanity checks for the English lessons (grade 9): answers in range, page + why on every item.
import { ENGLISH_LESSON_LIST } from '../src/module/lesson/content/english/lessons'

let bad = 0
const err = (id: string, m: string) => { bad++; console.log(`${id}: ${m}`) }
for (const l of ENGLISH_LESSON_LIST) {
  let n = 0
  for (const s of l.sections) {
    for (const it of s.items) {
      n++
      const tag = `${l.id} q${s.q} #${n}`
      if (!it.page) err(tag, 'no page')
      if (!it.why || !/^(كتاب الطالب|كتاب الأنشطة|الدليل|النص:|دورة \d{4})/.test(it.why)) if (it.kind !== 'exercise') err(tag, `why: ${(it.why ?? '').slice(0, 40)}`)
      if (it.kind === 'mcq') {
        if (it.answer < 0 || it.answer >= it.options.length) err(tag, 'answer out of range')
        if (new Set(it.options).size !== it.options.length) err(tag, 'duplicate options')
        if (s.q === 5 && it.options.join() !== 'a,b,c,d') err(tag, 'E options must be a,b,c,d')
      }
      if (it.kind === 'exercise' && it.tr && it.tr.split('\n').length !== it.q.split('\n').length)
        err(tag, `tr paragraphs ${it.tr.split('\n').length} != q paragraphs ${it.q.split('\n').length}`)
      if (it.kind === 'exercise')
        for (const p of it.parts) for (const st of p.steps) {
          if (st.answer < 0 || st.answer >= st.choices.length) err(tag, `step answer out of range: ${st.q}`)
          if (!st.why) err(tag, `step without why: ${st.q.slice(0, 40)}`)
        }
      if (it.kind === 'recall' && !it.points.every((p) => p.keys.length)) err(tag, 'point without keys')
    }
  }
  console.log(`${l.id}: ${n} items`)
}
console.log(bad ? `${bad} problems` : 'OK')
