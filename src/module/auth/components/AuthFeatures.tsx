import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'

// Selling points beside the auth form on tablets (same position as the shalash-erp login side panel)
const FEATURES = [
  { key: 'recite', icon: 'voice_outlined' },
  { key: 'paper', icon: 'test_outlined' },
  { key: 'papers', icon: 'history_outlined' },
  { key: 'level', icon: 'level_outlined' },
] as const

export default function AuthFeatures() {
  const t = useT()
  return (
    <ul className="flex flex-col gap-8">
      {FEATURES.map(({ key, icon }) => (
        <li key={key} className="flex gap-3">
          <IconRenderer name={icon} className="mt-0.5 size-5 shrink-0 text-paper/80" />
          <div>
            <p className="mb-1 font-bold text-paper">{t(`auth.features.${key}.title`)}</p>
            <p className="text-sm leading-relaxed text-paper/80">{t(`auth.features.${key}.body`)}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
