// Report, per subject, how many questions have no real explanation (why/explain) or no page.
// Run: npx tsx scripts/audit-why.ts [subjectPrefix]   e.g. bio- rel- alg-
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { realWhy } from '../src/module/lesson/why'
import type { Item, LessonContent } from '../src/module/lesson/types'

const ROOT = join(import.meta.dirname, '..', 'src', 'module', 'lesson', 'content')

async function load(): Promise<LessonContent[]> {
  const out: LessonContent[] = []
  const dirs = ['science/part-a', 'science/part-b', 'science/part-c', 'science/part-d', 'science/part-e', 'science/part-f', 'science/part-g', '', 'science', 'physchem', 'social', 'english', 'arabic', 'french', 'religion']
  for (const d of dirs) {
    const dir = join(ROOT, d)
    for (const f of readdirSync(dir)) {
      if (!/^[a-z]+-[\w-]+\.ts$/.test(f) || /exam-parts|split-labels|math-exam/.test(f)) continue
      const m = await import('file://' + join(dir, f).replace(/\\/g, '/'))
      for (const v of Object.values(m)) if (v && typeof v === 'object' && 'sections' in (v as object) && 'id' in (v as object)) out.push(v as LessonContent)
    }
  }
  return out
}

/** does this item (or every sub-step) carry an explanation? */
function hasWhy(it: Item): boolean {
  if (it.explain || realWhy(it.why)) return true
  const a = it as Record<string, any>
  const subs: any[] = [...(a.blanks ?? []), ...(a.tasks ?? []), ...((a.parts ?? []).flatMap((p: any) => p.steps ?? [p]))]
  return subs.length > 0 && subs.every((s) => s.explain || realWhy(s.why))
}

const only = process.argv[2]
const lessons = (await load()).filter((l) => !only || l.id.startsWith(only))
const bySubj: Record<string, { items: number; noWhy: number; noPage: number; lessons: Set<string> }> = {}
const detail: Record<string, number> = {}
for (const l of lessons) {
  const s = l.id.split('-')[0]
  const r = (bySubj[s] ??= { items: 0, noWhy: 0, noPage: 0, lessons: new Set() })
  r.lessons.add(l.id)
  for (const sec of l.sections)
    for (const it of sec.items) {
      r.items++
      if (!hasWhy(it)) { r.noWhy++; detail[l.id] = (detail[l.id] ?? 0) + 1 }
      if (!it.page) r.noPage++
    }
}
for (const [s, r] of Object.entries(bySubj)) console.log(`${s.padEnd(6)} lessons ${r.lessons.size}  items ${r.items}  noWhy ${r.noWhy}  noPage ${r.noPage}`)
if (only) console.log(Object.entries(detail).map(([k, v]) => `${k}:${v}`).join(' '))

// per-lesson item counts: npx tsx scripts/audit-why.ts --counts
if (process.argv.includes('--counts')) {
  const all = await load()
  console.log(all.map((l) => `${l.id}:${l.sections.reduce((n, s) => n + s.items.length, 0)}`).join(' '))
}
