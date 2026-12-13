import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import type { Item } from '../types'
import CompleteItem from './CompleteItem'
import ExerciseItem from './ExerciseItem'
import McqItem from './McqItem'
import IntervalItem from './IntervalItem'
import PickItem from './PickItem'
import TreeItem from './TreeItem'
import PlotItem from './PlotItem'
import TfItem from './TfItem'
import CaseItem from './CaseItem'
import CompareItem from './CompareItem'
import LabelItem from './LabelItem'
import MapItem from './MapItem'
import OrderItem from './OrderItem'
import RecallItem from './RecallItem'
import ReciteItem from './ReciteItem'

/** البند حسب شكله بالورقة */
export default function ItemView({ item, onDone, onProgress }: { item: Item; onDone: (perfect: boolean) => void; onProgress: (p: number) => void }) {
  switch (item.kind) {
    case 'mcq':
      return <McqItem item={item} onDone={onDone} />
    case 'tf':
      return <TfItem item={item} onDone={onDone} />
    case 'complete':
      return <CompleteItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'exercise':
      return <ExerciseItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'plot':
      return <PlotItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'pick':
      return <PickItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'interval':
      return <IntervalItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'tree':
      return <TreeItem item={item} onDone={onDone} onProgress={onProgress} />
    // العلوم: بتنجاوب بالكتابة أو بالصوت، وبتتصحّح بند بند (module/lesson/grade.ts)
    case 'recall':
      return <RecallItem item={item} onDone={onDone} />
    case 'label':
      return <LabelItem item={item} onDone={onDone} />
    case 'compare':
      return <CompareItem item={item} onDone={onDone} />
    case 'order':
      return <OrderItem item={item} onDone={onDone} />
    case 'map':
      return <MapItem item={item} onDone={onDone} />
    case 'case':
      return <CaseItem item={item} onDone={onDone} />
    // التربية الدينية: تسميع الآيات والحديث من الحفظ
    case 'recite':
      return <ReciteItem item={item} onDone={onDone} />
  }
}

/** شاشة التدريب الكاملة: إغلاق + شريط التقدّم + العدّاد، وتحتها المحتوى */
export function RunShell({ progress, count, closeTo, onClose, aside, children }: { progress: number; count?: string; closeTo: string; onClose?: () => void; /** جنب العدّاد (متل المؤقت) */ aside?: ReactNode; children: ReactNode }) {
  const t = useT()
  const navigate = useNavigate()
  return (
    <div className="flex h-dvh flex-col bg-cream text-ink">
      <div className="flex shrink-0 items-center gap-3 px-4 pt-[calc(env(safe-area-inset-top)+12px)] pb-1">
        <button
          type="button"
          aria-label={t('home.close')}
          onClick={() => (onClose ? onClose() : navigate(closeTo, { replace: true }))}
          className="grid size-9 shrink-0 place-items-center rounded-full bg-sheet-card text-ink-2 active:scale-95"
        >
          <IconRenderer name="close_outlined" width={20} height={20} />
        </button>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sheet-card">
          <div
            className="relative h-full rounded-full bg-primary transition-[width] duration-500 after:absolute after:inset-x-1.5 after:top-[2px] after:h-[3px] after:rounded-full after:bg-white/35"
            style={{ width: `${Math.max(progress * 100, 4)}%` }}
          />
        </div>
        {aside}
        {count && <span className="min-w-9 shrink-0 text-center text-sm font-black text-ink-3 tabular-nums" dir="ltr">{count}</span>}
      </div>
      {children}
    </div>
  )
}

/** فوق البند: اسم القسم وصفحته بالكتاب */
export function SectionLine({ title, page, extra }: { title: string; page: string; extra?: ReactNode }) {
  const t = useT()
  return (
    <div className="flex shrink-0 items-center gap-2.5 px-5 pt-3 pb-1">
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <IconRenderer name="textbook_outlined" width={18} height={18} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-black text-ink">{title}</p>
        {extra}
      </div>
      <span className="shrink-0 rounded-full border border-rule px-2.5 py-1 text-xs font-bold text-ink-3">{t('lesson.page', { page })}</span>
    </div>
  )
}
