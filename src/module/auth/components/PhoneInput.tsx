import { useState, type ComponentProps } from 'react'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { Input } from '@/components/ui/input'
import { useDismissKeyboard } from '@/hooks/use-dismiss-keyboard'
import { useT } from '@/lib/i18n'
import { COUNTRIES, DEFAULT_COUNTRY, flagEmoji, joinPhone, splitPhone, type Country } from '@/lib/phone'

type Props = Omit<ComponentProps<'input'>, 'value' | 'onChange'> & { value?: string; onChange?: (value: string) => void }

/**
 * Mobile number: a country button (Syria by default) that opens a searchable list, then the field.
 * The value is "+DIAL NATIONAL" (lib/phone.ts). FormControl puts id and aria on the input.
 */
export default function PhoneInput({ value = '', onChange, ...props }: Props) {
  const { dial, national } = splitPhone(value)
  // Kept apart from the value: +1 is both Canada and the US
  const [country, setCountry] = useState<Country>(() => COUNTRIES.find((c) => c.dial === dial) ?? DEFAULT_COUNTRY)
  const [open, setOpen] = useState(false)

  return (
    <div dir="ltr" className="flex gap-2.5">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={country.name}
        className="flex h-13 shrink-0 items-center gap-2 rounded-xl border border-rule bg-sheet-card px-3.5 font-bold text-ink active:bg-surface"
      >
        <Flag code={country.code} />+{country.dial}
        <IconRenderer name="arrow_down_outlined" width={14} height={14} className="text-ink-3" />
      </button>
      <Input
        variant="paper"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder={country.code === 'SY' ? '9XXXXXXXX' : ''}
        className="flex-1 tracking-wide"
        {...props}
        value={national}
        onChange={(e) => onChange?.(joinPhone(country.dial, e.target.value))}
      />
      {open &&
        createPortal(
          <CountrySheet
            current={country.code}
            onClose={() => setOpen(false)}
            onPick={(c) => {
              setCountry(c)
              setOpen(false)
              onChange?.(joinPhone(c.dial, national))
            }}
          />,
          document.body,
        )}
    </div>
  )
}

export function Flag({ code }: { code: string }) {
  return code === 'SY' ? (
    <img src="/flags/SY.svg" alt="" className="h-4 rounded-[3px]" />
  ) : (
    <span aria-hidden className="text-lg leading-none">
      {flagEmoji(code)}
    </span>
  )
}

// Bottom sheet with a search box: Arabic name or dial code
function CountrySheet({ current, onPick, onClose }: { current: string; onPick: (c: Country) => void; onClose: () => void }) {
  const t = useT()
  useDismissKeyboard()
  const [q, setQ] = useState('')
  const query = q.trim().replace(/^\+/, '')
  const list = COUNTRIES.filter((c) => !query || c.name.includes(query) || c.dial.startsWith(query))

  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('phone.countryTitle')}>
      <button type="button" aria-label={t('home.close')} onClick={onClose} className="absolute inset-0 animate-[fade-in_0.2s_ease-out] sheet-backdrop" />
      <div className="relative flex max-h-[80dvh] w-full flex-col sheet-panel animate-[sheet-up_0.4s_cubic-bezier(0.2,0.9,0.3,1)] rounded-t-3xl bg-card px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+16px)] text-ink">
        <span className="mx-auto mb-4 block h-1.5 w-12 shrink-0 rounded-full bg-rule" />
        <h2 className="text-xl font-black">{t('phone.countryTitle')}</h2>
        <label className="mt-4 flex h-12 shrink-0 items-center gap-2 rounded-2xl border border-rule bg-surface px-4 focus-within:border-primary">
          <IconRenderer name="search_outlined" width={20} height={20} className="shrink-0 text-ink-3" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('phone.search')}
            className="h-full min-w-0 flex-1 bg-transparent text-base font-bold outline-none"
          />
        </label>
        <div role="radiogroup" className="mt-2 -mx-1 flex min-h-0 flex-col gap-1 overflow-y-auto p-1">
          {list.map((c) => (
            <button
              key={c.code}
              type="button"
              role="radio"
              aria-checked={c.code === current}
              onClick={() => onPick(c)}
              className={`flex h-12 shrink-0 items-center gap-3 rounded-2xl px-3 text-[15px] font-black ${c.code === current ? 'bg-soft text-primary ring-1 ring-soft-edge' : 'active:bg-surface'}`}
            >
              <Flag code={c.code} />
              <span className="flex-1 text-start">{c.name}</span>
              <span dir="ltr" className="text-sm font-bold text-ink-3">
                +{c.dial}
              </span>
            </button>
          ))}
          {!list.length && <p className="py-6 text-center text-sm font-bold text-ink-3">{t('phone.noResults')}</p>}
        </div>
      </div>
    </div>
  )
}
