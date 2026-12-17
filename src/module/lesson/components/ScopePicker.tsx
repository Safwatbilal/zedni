import { useEffect, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useBackClose } from '@/hooks/use-back-button'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

// «من أين الأسئلة؟» بصفحات التدريب: زر واحد صغير بنفس شكل زر تبديل الصف بالهيدر («الكتاب كلّه ▾»)،
// وبيفتح لوحة من تحت فيها الوحدات كقائمة بصح ✓ (والرياضيات: كل كتاب ووحداته).

/** زر النطاق: نص + سهم (متل زر الصف بـ HomeHeader) */
export function ScopeButton({ label, open, onClick }: { label: string; open: boolean; onClick: () => void }) {
  const t = useT()
  return (
    // «الأسئلة من: [الكتاب كله ▾]» — كرمال يكون واضح شو هالزر
    <div className="flex min-w-0 items-center gap-2">
    <span className="shrink-0 text-sm font-bold text-ink-2">{t('sciExam.scopeLead')}</span>
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-label={`${t('sciExam.scope')} ${label}`}
      className="flex h-10 max-w-full items-center gap-1 rounded-full border border-border bg-background ps-3.5 pe-2.5 text-sm font-bold transition-colors active:bg-muted"
    >
      <span className="truncate">{label}</span>
      <IconRenderer name="caret_down_outlined" className={cn('size-4 shrink-0 text-muted-foreground transition-transform duration-300', open && 'rotate-180')} />
    </button>
    </div>
  )
}

type Row = { key: string; label: string; sub?: string; on: boolean; onClick: () => void }

/** سطر بالقائمة: النص (وتحته اسم الوحدة) وعالطرف دائرة صح */
function Row({ row, strong, nested }: { row: Row; strong?: boolean; /** وحدة جوّا كتاب: مزاحة شوي لليسار تحت «الجبر كلّه» */ nested?: boolean }) {
  return (
    <button type="button" aria-pressed={row.on} onClick={row.onClick} className={cn('flex w-full items-center gap-3 py-3 text-start active:opacity-70', nested && 'ps-8')}>
      <span className="min-w-0 flex-1">
        <span className={cn('block text-[15px]', strong ? 'font-black' : 'font-bold')}>{row.label}</span>
        {row.sub && <span className="mt-0.5 block truncate text-xs text-ink-3">{row.sub}</span>}
      </span>
      <span className={cn('grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors', row.on ? 'border-primary bg-primary text-primary-foreground' : 'border-rule')}>
        {row.on && <IconRenderer name="tick_outlined" width={14} height={14} />}
      </span>
    </button>
  )
}

export type ScopeUnit = { key: string; label: string; sub?: string }
/** مجموعة وحدات (بالرياضيات: كتاب، وفوقها «الجبر كلّه») */
export type ScopeGroup = { title?: string; wholeLabel?: string; units: ScopeUnit[] }

/**
 * اللوحة: «الكل» فوق، وبعدين المجموعات. الاختيار مسودة جوّا اللوحة وبيتطبّق بـ «تمّ»:
 *   «الكل» أو «الجبر كلّه» مختار وبينكبس ← بيشيل كل وحداته (عدم اختيار)، وإذا مش مختار ← بيختارها كلها.
 *   «تمّ» معطّل لحد ما يختار وحدة وحدة على الأقل. كل الوحدات = [] («الكتاب كله»).
 */
export function ScopeSheet({ open, onClose, allLabel, groups, value, onApply }: { open: boolean; onClose: () => void; allLabel: string; groups: ScopeGroup[]; value: string[]; onApply: (keys: string[]) => void }) {
  const t = useT()
  const allKeys = groups.flatMap((g) => g.units.map((u) => u.key))
  const [draft, setDraft] = useState<string[]>([])
  // كل ما تنفتح: من الاختيار الحالي (فاضي = الكل)
  useEffect(() => {
    if (open) setDraft(value.length ? value : allKeys)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])
  useBackClose(open, onClose)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null

  const has = (k: string) => draft.includes(k)
  const every = (keys: string[]) => keys.length > 0 && keys.every(has)
  // اختيار/عدم اختيار مجموعة كاملة
  const flip = (keys: string[]) => setDraft((d) => (keys.every((k) => d.includes(k)) ? d.filter((k) => !keys.includes(k)) : [...new Set([...d, ...keys])]))
  const toggle = (k: string) => setDraft((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]))
  const apply = () => {
    onApply(draft.length === allKeys.length ? [] : allKeys.filter(has))
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('sciExam.scope')}>
      <button type="button" aria-label={t('home.close')} onClick={onClose} className="absolute inset-0 animate-[fade-in_0.3s_ease-out] sheet-backdrop" />
      <div className="relative flex max-h-[85dvh] w-full sheet-panel animate-[sheet-up_0.45s_cubic-bezier(0.22,1,0.36,1)] flex-col rounded-t-3xl bg-background text-ink">
        <span className="mx-auto mt-3 block h-1.5 w-10 shrink-0 rounded-full bg-ink/20" />
        <h2 className="shrink-0 px-5 pt-4 text-lg font-black">{t('sciExam.scopeTitle')}</h2>
        <p className="shrink-0 px-5 pt-1 pb-2 text-[13px] leading-5 text-ink-3">{t('sciExam.scopeHint')}</p>
        <div className="flex-1 divide-y divide-border overflow-y-auto px-5">
          <Row row={{ key: 'all', label: allLabel, on: every(allKeys), onClick: () => flip(allKeys) }} strong />
          {groups.map((g, gi) => {
            const keys = g.units.map((u) => u.key)
            return (
              <div key={gi} className="pt-2">
                {g.title && <p className="pt-2 text-xs font-black text-ink-3">{g.title}</p>}
                <div className="divide-y divide-border">
                  {g.wholeLabel && <Row row={{ key: `${gi}-whole`, label: g.wholeLabel, on: every(keys), onClick: () => flip(keys) }} strong />}
                  {g.units.map((u) => (
                    <Row key={u.key} row={{ ...u, on: has(u.key), onClick: () => toggle(u.key) }} nested={!!g.wholeLabel} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <div className="shrink-0 border-t border-border px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)]">
          <button
            type="button"
            disabled={!draft.length}
            onClick={apply}
            className="h-12 w-full rounded-2xl bg-primary text-base font-black text-primary-foreground active:scale-[0.98] disabled:bg-sheet-card disabled:text-ink-3"
          >
            {draft.length ? t('sciExam.scopeDone') : t('sciExam.scopePickOne')}
          </button>
        </div>
      </div>
    </div>
  )
}
