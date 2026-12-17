import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { useOwned } from '../store'

// Shown on the home page only while the student has no subject yet (everything locked):
// says so plainly, that the first lesson of each subject is free, and opens the subscribe sheet
// (where they pick one subject or several).
export default function LockedNotice() {
  const t = useT()
  const owned = useOwned()
  const show = useSubscribeSheet((s) => s.show)
  if (owned.length) return null

  return (
    <section className="px-4 pt-5 md:px-6">
      <div className="mx-auto flex max-w-xl items-center gap-3 rounded-3xl bg-promo p-4 ring-1 ring-promo-edge">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-card text-primary ring-1 ring-promo-edge">
          <IconRenderer name="lock_outlined" width={22} height={22} />
        </span>
        <span className="min-w-0 flex-1 leading-snug">
          <span className="block text-[15px] font-black">{t('home.lockedNotice.title')}</span>
          <span className="mt-0.5 block text-xs text-ink-2">{t('home.lockedNotice.text')}</span>
        </span>
        <button
          type="button"
          onClick={() => show({})}
          className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-black text-primary-foreground transition active:scale-95"
        >
          {t('home.subscribe')}
        </button>
      </div>
    </section>
  )
}
