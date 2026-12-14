// Takes 09XXXXXXXX or 9XXXXXXXX (Arabic-Indic digits converted) and returns 9XXXXXXXX
export function toLatinDigits(raw: string): string {
  return raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
}

export function normalizePhone(raw: string): string | null {
  const digits = toLatinDigits(raw).replace(/\D/g, '').replace(/^0/, '')
  return /^9\d{8}$/.test(digits) ? digits : null
}

/** For display: 9XXXXXXXX → +963 9XX XXX XXX */
export function formatPhone(local: string): string {
  return `+963 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
}
