import { useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Item, LessonText } from '../types'
import { RulesContext } from './rules-context'

const HARAKAT = /[ً-ْٰ]/g

/**
 * How the lesson's text goes with this question: hidden where it gives the answer away
 * («اكتب أبياتاً ممّا تحفظ», «قائل البيت»), without diacritics for «اضبط», else as printed.
 */
export function textMode(item: Item): 'plain' | 'bare' | null {
  const q = 'q' in item && typeof item.q === 'string' ? item.q : ''
  if (item.kind === 'recite' || q.includes('قائل')) return null
  return q.includes('اضبط') || q.includes('ضبط') ? 'bare' : 'plain'
}

// The lesson's text (Arabic: the poem or reading text) printed above its questions like the exam paper:
// «قال الشاعر … :», then each line with its two halves side by side, each half on one line, edge to edge.
export function LessonTextBox({ item, className }: { item: Item; className?: string }) {
  const text = useContext(RulesContext)?.text
  const mode = textMode(item)
  if (!text || !mode) return null
  return <PrintedText text={text} bare={mode === 'bare'} className={className} />
}

const BASE = 14.5
const GAP = 34

// One font size for the whole poem, the largest at which every half-line fits its column on one line
function useFitSize(halves: string[]) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState(BASE)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !halves.length) return
    const ctx = document.createElement('canvas').getContext('2d')
    const fit = () => {
      if (!ctx) return
      const cs = getComputedStyle(el)
      ctx.font = `700 ${BASE}px ${cs.fontFamily}`
      const widest = Math.max(...halves.map((h) => ctx.measureText(h).width))
      const col = (el.clientWidth - GAP) / 2
      setSize(Math.min(BASE, Math.floor(((BASE * col) / widest) * 0.94 * 10) / 10))
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [halves])
  return { ref, size }
}

function PrintedText({ text, bare, className }: { text: LessonText; bare: boolean; className?: string }) {
  const t = useT()
  const clean = (s: string) => (bare ? s.replace(HARAKAT, '') : s)
  const rows = useMemo(
    () =>
      text.lines.map((l) => {
        if (l.startsWith('—')) return { mark: l.replace(/—/g, '').trim() }
        const body = clean(l.replace(/^\d+\.\s*/, ''))
        const halves = body.split(' … ')
        return halves.length === 2 ? { halves } : { body }
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [text, bare],
  )
  const allHalves = useMemo(() => rows.flatMap((r) => r.halves ?? []), [rows])
  const { ref, size } = useFitSize(allHalves)
  const head = text.poem
    ? text.by
      ? text.title
        ? t('lesson.textSaidIn', { by: text.by, title: text.title })
        : t('lesson.textSaid', { by: text.by })
      : `«${text.title}»:`
    : `«${text.title}»${text.by ? ` – ${text.by}` : ''}`
  return (
    <div className={cn('-mx-3 basis-full border-b border-ink/10 pb-3', className)}>
      <p className="mb-2 px-1 text-[14px] font-black text-ink">{head}</p>
      <div ref={ref} className="flex flex-col gap-0.5 px-1">
        {rows.map((r, i) =>
          r.mark ? (
            <p key={i} className="pt-1.5 text-center text-[12px] font-black text-ink-3">
              {r.mark}
            </p>
          ) : r.halves ? (
            <div key={i} className="grid grid-cols-2 leading-[2.1] font-bold text-ink" style={{ fontSize: size, columnGap: GAP }}>
              <span className="text-justify [text-align-last:justify]">{r.halves[0]}</span>
              <span className="text-justify [text-align-last:justify]">{r.halves[1]}</span>
            </div>
          ) : (
            <p key={i} className={cn('leading-[2] text-ink', text.poem ? 'text-[13.5px] font-bold' : 'text-[14px]')}>
              {r.body}
            </p>
          ),
        )}
      </div>
      <p className="mt-1 px-1 text-end text-[11px] font-bold text-ink-3">{t('lesson.textPage', { page: text.page })}</p>
    </div>
  )
}
