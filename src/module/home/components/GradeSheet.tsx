import { useEffect } from 'react'
import { useBackClose } from '@/hooks/use-back-button'
import { useT } from '@/lib/i18n'
import GradePicker from '@/module/auth/components/GradePicker'
import { useHomeStore } from '../store'

// لوحة من تحت لتغيير الصف (نفس أزرار الصف تبع التسجيل)
export default function GradeSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const setGrade = useHomeStore((s) => s.setGrade)
  useBackClose(open, onClose)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('home.changeGrade')}>
      <button type="button" aria-label={t('home.close')} onClick={onClose} className="absolute inset-0 bg-black/40" />
      <div className="relative w-full sheet-panel rounded-t-3xl bg-cream px-6 pt-3 pb-[calc(env(safe-area-inset-bottom)+24px)] text-ink shadow-[0_-6px_18px_rgb(0_0_0/0.15)]">
        <span className="mx-auto mb-5 block h-1.5 w-12 rounded-full bg-rule" />
        <h2 className="mb-4 text-xl font-black">{t('home.changeGrade')}</h2>
        <GradePicker
          value={grade}
          onChange={(g) => {
            setGrade(g)
            onClose()
          }}
        />
      </div>
    </div>
  )
}
