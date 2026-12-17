// Phone numbers. A form keeps the phone as "+DIAL NATIONAL" ("+963 0912345678"): PhoneInput writes it,
// normalizePhone turns it into E.164 for the backend. A value without "+DIAL " is Syrian (older saved values).

export type Country = { code: string; dial: string; name: string; /** national number without the trunk 0 */ pattern: RegExp }

const ANY = /^\d{6,12}$/

/** Syria first (the default), then the neighbours and where most Syrians abroad live */
export const COUNTRIES: Country[] = [
  { code: 'SY', dial: '963', name: 'سوريا', pattern: /^9\d{8}$/ },
  { code: 'LB', dial: '961', name: 'لبنان', pattern: /^\d{7,8}$/ },
  { code: 'JO', dial: '962', name: 'الأردن', pattern: /^7\d{8}$/ },
  { code: 'IQ', dial: '964', name: 'العراق', pattern: /^7\d{9}$/ },
  { code: 'TR', dial: '90', name: 'تركيا', pattern: /^5\d{9}$/ },
  { code: 'EG', dial: '20', name: 'مصر', pattern: /^1\d{9}$/ },
  { code: 'SA', dial: '966', name: 'السعودية', pattern: /^5\d{8}$/ },
  { code: 'AE', dial: '971', name: 'الإمارات', pattern: /^5\d{8}$/ },
  { code: 'QA', dial: '974', name: 'قطر', pattern: /^\d{8}$/ },
  { code: 'KW', dial: '965', name: 'الكويت', pattern: /^\d{8}$/ },
  { code: 'BH', dial: '973', name: 'البحرين', pattern: /^\d{8}$/ },
  { code: 'OM', dial: '968', name: 'عُمان', pattern: /^\d{8}$/ },
  { code: 'YE', dial: '967', name: 'اليمن', pattern: /^7\d{8}$/ },
  { code: 'PS', dial: '970', name: 'فلسطين', pattern: /^5\d{8}$/ },
  { code: 'LY', dial: '218', name: 'ليبيا', pattern: /^9\d{8}$/ },
  { code: 'TN', dial: '216', name: 'تونس', pattern: /^\d{8}$/ },
  { code: 'DZ', dial: '213', name: 'الجزائر', pattern: /^[5-7]\d{8}$/ },
  { code: 'MA', dial: '212', name: 'المغرب', pattern: /^[67]\d{8}$/ },
  { code: 'SD', dial: '249', name: 'السودان', pattern: /^\d{9}$/ },
  { code: 'DE', dial: '49', name: 'ألمانيا', pattern: ANY },
  { code: 'NL', dial: '31', name: 'هولندا', pattern: /^6\d{8}$/ },
  { code: 'SE', dial: '46', name: 'السويد', pattern: /^7\d{8}$/ },
  { code: 'AT', dial: '43', name: 'النمسا', pattern: ANY },
  { code: 'DK', dial: '45', name: 'الدنمارك', pattern: /^\d{8}$/ },
  { code: 'NO', dial: '47', name: 'النرويج', pattern: /^\d{8}$/ },
  { code: 'BE', dial: '32', name: 'بلجيكا', pattern: /^4\d{8}$/ },
  { code: 'CH', dial: '41', name: 'سويسرا', pattern: /^7\d{8}$/ },
  { code: 'FR', dial: '33', name: 'فرنسا', pattern: /^[67]\d{8}$/ },
  { code: 'GB', dial: '44', name: 'بريطانيا', pattern: /^7\d{9}$/ },
  { code: 'CY', dial: '357', name: 'قبرص', pattern: /^9\d{7}$/ },
  { code: 'RU', dial: '7', name: 'روسيا', pattern: /^9\d{9}$/ },
  { code: 'CA', dial: '1', name: 'كندا', pattern: /^\d{10}$/ },
  { code: 'US', dial: '1', name: 'أمريكا', pattern: /^\d{10}$/ },
]

export const DEFAULT_COUNTRY = COUNTRIES[0]

export function toLatinDigits(raw: string): string {
  return raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
}

/** "+963 0912…" → { dial: '963', national: '0912…' }. No "+DIAL " = Syrian. */
export function splitPhone(value: string): { dial: string; national: string } {
  const m = /^\+(\d{1,3}) (.*)$/.exec(value)
  return m ? { dial: m[1], national: m[2] } : { dial: DEFAULT_COUNTRY.dial, national: value }
}

export const joinPhone = (dial: string, national: string) => `+${dial} ${national}`

/** Valid number → E.164 ("+9639XXXXXXXX"), otherwise null. Arabic-Indic digits and the trunk 0 are accepted. */
export function normalizePhone(raw: string): string | null {
  const { dial, national } = splitPhone(raw.trim())
  const digits = toLatinDigits(national).replace(/\D/g, '').replace(/^0/, '')
  const countries = COUNTRIES.filter((c) => c.dial === dial)
  if (!countries.length || !countries.some((c) => c.pattern.test(digits))) return null
  return `+${dial}${digits}`
}

/** For display: E.164 (or an old 9XXXXXXXX) → "+963 9XX XXX XXX"; other countries "+DIAL NUMBER" */
export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  const syrian = /^(?:963)?(9\d{8})$/.exec(digits)
  if (syrian) {
    const l = syrian[1]
    return `+963 ${l.slice(0, 3)} ${l.slice(3, 6)} ${l.slice(6)}`
  }
  // Country codes are prefix-free, so the first match is the right one
  const c = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length).find((x) => digits.startsWith(x.dial))
  return c ? `+${c.dial} ${digits.slice(c.dial.length)}` : phone
}

/** 🇸🇾-style flag from the ISO code (Syria uses /flags/SY.svg: the new flag, emoji fonts may still show the old one) */
export const flagEmoji = (code: string) => String.fromCodePoint(...[...code].map((ch) => 0x1f1a5 + ch.charCodeAt(0)))
