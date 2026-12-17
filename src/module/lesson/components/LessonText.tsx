import { useContext, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Item } from '../types'
import { RulesContext } from './rules-context'

const HARAKAT = /[ً-ْٰ]/g

// The lesson's text (Arabic: the poem or reading text) above every question of the lesson, like the printed paper:
// its title and author always, the numbered lines on tap (questions say «البيت الثامن»).
// Hidden where it would give the answer away: «اكتب أبياتاً ممّا تحفظ» and «قائل البيت».
// For «اضبط أواخر الكلمات» the lines show without diacritics.
export function LessonTextBox({ item }: { item: Item }) {
  const t = useT()
  const text = useContext(RulesContext)?.text
  const [open, setOpen] = useState(false)
  if (!text) return null
  const q = 'q' in item && typeof item.q === 'string' ? item.q : ''
  if (item.kind === 'recite' || q.includes('قائل')) return null
  const bare = q.includes('اضبط') || q.includes('ضبط')
  return (
    <div className="basis-full rounded-2xl bg-card ring-1 ring-ink/10">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-start">
        <IconRenderer name="textbook_outlined" width={18} height={18} className="shrink-0 text-primary" />
        <span className="min-w-0 flex-1 text-[14px] font-black text-ink">
          «{text.title}»{text.by && <span className="font-bold text-ink-2"> – {text.by}</span>}
        </span>
        <span className="shrink-0 text-xs font-bold text-primary">{open ? t('lesson.textHide') : t('lesson.textShow')}</span>
      </button>
      {open && (
        <div className="max-h-[50vh] overflow-y-auto border-t border-ink/10 px-3.5 py-3">
          <div className="flex flex-col gap-1.5">
            {text.lines.map((l, i) => {
              const line = bare ? l.replace(HARAKAT, '') : l
              if (l.startsWith('—')) return <p key={i} className="pt-1 text-center text-xs font-black text-ink-3">{line.replace(/—/g, '').trim()}</p>
              return (
                <p key={i} className={cn('leading-[2]', text.poem ? 'text-[16px] font-bold' : 'text-[15px]')}>
                  {line}
                </p>
              )
            })}
          </div>
          <p className="mt-2 text-xs font-bold text-ink-3">{t('lesson.textPage', { page: text.page })}</p>
        </div>
      )}
    </div>
  )
}
