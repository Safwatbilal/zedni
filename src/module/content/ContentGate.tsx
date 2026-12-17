import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { retryLive, type useSubjectContent } from './store'

type GateState = ReturnType<typeof useSubjectContent>

/** What to show while a backend subject is not here yet: loading online, offline and not downloaded, or failed. */
export function ContentGateBox({ subject, state, className }: { subject: string; state: GateState; className?: string }) {
  const t = useT()
  if (state === 'ready' || state === 'none') return null
  return (
    <div className={cn('rounded-2xl bg-card p-5 text-center shadow-sheet-card', className)} role="status">
      {state === 'loading' ? (
        <>
          <span className="mx-auto block size-7 animate-spin rounded-full border-[3px] border-soft-edge border-t-primary" />
          <p className="mt-3 text-sm font-bold text-ink-2">{t('download.loadingLessons')}</p>
        </>
      ) : (
        <>
          <IconRenderer name={state === 'offline' ? 'download_outlined' : 'search_error_outlined'} width={28} height={28} className="mx-auto text-ink-3" />
          <p className="mt-2 text-[15px] font-black">{t(state === 'offline' ? 'download.offlineTitle' : 'download.loadFailed')}</p>
          {state === 'offline' && <p className="mt-1 text-[13px] text-ink-2">{t('download.offlineText')}</p>}
          {state === 'error' && (
            <button type="button" onClick={() => retryLive(subject)} className="mt-3 h-10 rounded-xl bg-primary px-5 text-sm font-black text-primary-foreground active:scale-[0.97]">
              {t('download.retry')}
            </button>
          )}
        </>
      )}
    </div>
  )
}

/** A whole page in place of a lesson / practice page whose subject is not here yet. */
export default function ContentGatePage({ subject, state }: { subject: string; state: GateState }) {
  const t = useT()
  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t(`subjects.${subject}`)} />
      <ContentGateBox subject={subject} state={state} className="mx-4 mt-6" />
    </main>
  )
}
