// Lists official (exam-tagged) items in the English lessons and flags duplicates across lessons.
import { ENGLISH_LESSON_LIST } from '../src/module/lesson/content/english/lessons'

const seen = new Map<string, string[]>()
const count: Record<string, number> = {}
for (const l of ENGLISH_LESSON_LIST)
  for (const s of l.sections)
    s.items.forEach((it, i) => {
      if (!it.exam) return
      const y = `${it.exam.year}${it.exam.q ? '-' + it.exam.q : ''}`
      count[`${y} q${s.q}`] = (count[`${y} q${s.q}`] ?? 0) + 1
      const text = ('q' in it ? String(it.q) : '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 60)
      const k = `${y}|${text}`
      seen.set(k, [...(seen.get(k) ?? []), `${l.id} q${s.q} #${i}`])
    })
for (const [k, v] of seen) if (v.length > 1) console.log('DUP', k.slice(0, 70), v.join(', '))
console.log(Object.entries(count).sort().map(([k, n]) => `${k}: ${n}`).join('\n'))
