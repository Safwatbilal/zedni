import { useEffect } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { DOWNLOADABLE, useContent } from './store'

const kb = (bytes: number) => Math.max(1, Math.round(bytes / 1024))

/**
 * The subject's download state, at the top of the subject page (and its units):
 * before: what it is + size + «تحميل»; during: progress bar; after: one quiet line «محمّلة ✓».
 * Offline before the first download: says the first download needs internet.
 */
export default function DownloadCard({ subject, className }: { subject: string; className?: string }) {
  const t = useT()
  const saved = useContent((s) => s.saved[subject])
  const status = useContent((s) => s.status[subject])
  const online = useContent((s) => s.online)
  const size = useContent((s) => s.manifest?.subjects.find((x) => x.id === subject)?.gzipSize)
  const access = useContent((s) => s.manifest?.subjects.find((x) => x.id === subject)?.access)
  const download = useContent((s) => s.download)
  const loadManifest = useContent((s) => s.loadManifest)
  const known = (DOWNLOADABLE as readonly string[]).includes(subject)

  useEffect(() => {
    if (known && saved === undefined) void loadManifest()
  }, [known, saved, loadManifest])

  // Without a subscription only the free lesson has content: nothing to download (backend plan §4.4)
  if (!known || access === 'free') return null

  if (status?.state === 'downloading') {
    const pct = Math.round(status.progress * 100)
    return (
      <div className={cn('rounded-2xl bg-card p-4 shadow-sheet-card', className)} role="status">
        <div className="flex items-center justify-between text-sm font-black">
          <span>{t('download.downloading')}</span>
          <span className="tabular-nums text-primary" dir="ltr">{pct}%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-sheet-card">
          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>
    )
  }

  if (saved !== undefined) {
    return (
      <p className={cn('flex items-center gap-1.5 text-[13px] font-bold text-good', className)}>
        <IconRenderer name="tick_outlined" width={16} height={16} />
        {t('download.saved')}
      </p>
    )
  }

  const failed = status?.state === 'error'
  const needNet = !online && !failed
  return (
    // A slim strip, not a big card: one line on what it does (+ size), and a small button
    <div className={cn('flex items-center gap-2.5 rounded-2xl border border-rule bg-card px-3 py-2', className)}>
      <IconRenderer name="download_outlined" width={20} height={20} className="shrink-0 text-primary" />
      <span className="min-w-0 flex-1 leading-tight">
        <span className={cn('block text-[13px] font-bold', failed ? 'text-bad' : 'text-ink-2')}>
          {failed ? t('download.failed') : needNet ? t('download.needNet') : t('download.short')}
        </span>
        {size && !needNet && !failed && <span className="mt-0.5 block text-[11px] text-ink-3">{t('download.size', { kb: kb(size) })}</span>}
      </span>
      <button
        type="button"
        disabled={needNet}
        onClick={() => void download(subject)}
        className="h-8 shrink-0 rounded-lg bg-primary px-3 text-[13px] font-black text-primary-foreground disabled:opacity-40 active:scale-[0.97]"
      >
        {failed ? t('download.retry') : t('download.cta')}
      </button>
    </div>
  )
}
