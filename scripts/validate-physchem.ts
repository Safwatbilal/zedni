// فحص محتوى الفيزياء والكيمياء: npx tsx scripts/validate-physchem.ts
import { existsSync } from 'node:fs'
import { PHYSCHEM_LESSON_LIST } from '../src/module/lesson/content/physchem/lessons'
import type { Item, MapNode } from '../src/module/lesson/types'

const errs: string[] = []
const seen = new Map<string, string>()
let total = 0
const dollars = (s: string) => (s.match(/\$/g) ?? []).length % 2 === 0
const uniq = (a: string[]) => new Set(a).size === a.length
const texts = (it: Item): string[] => {
  const out: string[] = []
  const walk = (v: unknown) => {
    if (typeof v === 'string') out.push(v)
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(it)
  return out
}

for (const l of PHYSCHEM_LESSON_LIST) {
  const chem = l.id.startsWith('chem-')
  for (const s of l.sections) {
    const where0 = `${l.id} q${s.q}`
    if (!s.q || (chem ? s.q < 7 || s.q > 12 : s.q < 1 || s.q > 6)) errs.push(`${where0}: q خارج مجال المادة`)
    s.items.forEach((it, i) => {
      total++
      const w = `${where0} #${i + 1} (${it.kind})`
      const e = (m: string) => errs.push(`${w}: ${m}`)
      for (const t of texts(it)) if (!dollars(t)) e(`$ مو مسكّرة: ${t.slice(0, 60)}`)
      if (it.image && !existsSync(`public${it.image.src}`)) e(`صورة ناقصة ${it.image.src}`)
      if ('q' in it && typeof it.q === 'string') {
        const key = `${it.kind}|${it.q.trim()}|${JSON.stringify(it.reaction ?? it.image ?? '')}|${'options' in it ? it.options.join('|') : ''}`
        if (seen.has(key) && it.kind !== 'complete') e(`مكرّر مع ${seen.get(key)}`)
        else seen.set(key, w)
      }
      if (it.reaction) {
        const count = (side: { atoms: string[] }[]) => side.flatMap((m) => m.atoms).sort().join(',')
        if (count(it.reaction.left) !== count(it.reaction.right)) e('المحاكاة مو موزونة')
      }
      switch (it.kind) {
        case 'mcq':
          if (it.answer < 0 || it.answer >= it.options.length) e('answer برّا الخيارات')
          if (!uniq(it.options)) e('خيارات مكرّرة')
          if (it.options.length < 2) e('أقل من خيارين')
          break
        case 'complete': {
          const n = it.lines.flat().filter((x) => typeof x !== 'string').length
          if (n !== it.blanks.length) e(`فراغات ${n} ≠ blanks ${it.blanks.length}`)
          it.lines.flat().forEach((x, k) => typeof x !== 'string' && x.blank >= it.blanks.length && e(`blank ${x.blank} برّا (${k})`))
          for (const b of it.blanks) if (!it.tiles.includes(b.answer)) e(`جواب مو بالقطع: ${b.answer}`)
          if (!uniq(it.tiles)) e('قطع مكرّرة')
          break
        }
        case 'exercise':
          it.parts.forEach((p, pi) =>
            p.steps.forEach((st, si) => {
              if (st.answer < 0 || st.answer >= st.choices.length) e(`خطوة ${pi + 1}.${si + 1}: answer برّا`)
              if (!uniq(st.choices)) e(`خطوة ${pi + 1}.${si + 1}: خيارات مكرّرة`)
            }),
          )
          if (!it.parts.length) e('بلا مطالب')
          break
        case 'recall':
          if (!it.points.length) e('بلا نقاط')
          if (it.need && it.need > it.points.length) e('need أكبر من النقاط')
          for (const p of it.points) if (!p.keys.length || p.keys.some((k) => !k.trim())) e(`نقطة بلا مفاتيح: ${p.text.slice(0, 40)}`)
          if (it.image && !existsSync(`public${it.image.src}`)) e(`صورة ناقصة ${it.image.src}`)
          break
        case 'label':
          if (!existsSync(`public${it.image.src}`)) e(`صورة ناقصة ${it.image.src}`)
          for (const lb of it.labels) if ([lb.x, lb.y, lb.w, lb.h].some((v) => v < 0 || v > 100) || lb.x + lb.w > 100.5 || lb.y + lb.h > 100.5) e('مستطيل برّا الصورة')
          break
        case 'compare':
          if (!it.rows.some((r) => r.cells.some((c) => typeof c !== 'string'))) e('مقارنة بلا خانات فاضية')
          for (const r of it.rows) if (r.cells.length !== it.cols.length) e(`صف «${r.aspect}» خاناته ≠ الأعمدة`)
          break
        case 'map': {
          const blanks = (n: MapNode): number => (typeof n.node === 'string' ? 0 : 1) + (n.children ?? []).reduce((s, c) => s + blanks(c), 0)
          if (!blanks(it.root)) e('خارطة بلا فراغات')
          break
        }
      }
    })
  }
}
console.log(`${PHYSCHEM_LESSON_LIST.length} درس، ${total} بند، ${errs.length} مشكلة`)
for (const x of errs) console.log(' -', x)
