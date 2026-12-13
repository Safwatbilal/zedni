// «السبب» (why) بالداتا كتير منو مرجع صفحة بس («ص 125.»، «نشاط (1) ص 29.»).
// حالياً بلا أرقام صفحات: منشيل المرجع وقت العرض (الداتا متل ما هي)، وإذا ما ضل شي إلو معنى = ما في شرح.

const PAGE_REF = /\(?\s*(?:ص|صفحة|الصفحة)\s*[0-9٠-٩]+(?:\s*[–-]\s*[0-9٠-٩]+)?\s*\)?/g

export function realWhy(why?: string): string | undefined {
  if (!why) return undefined
  if (!PAGE_REF.test(why)) return why
  PAGE_REF.lastIndex = 0
  const rest = why.replace(PAGE_REF, '').replace(/\s+/g, ' ').replace(/^[\s.،,:؛-]+|[\s.،,:؛-]+$/g, '')
  // بقي بس «نشاط (1)» أو «أستنتج»… = مو شرح
  return rest.length < 25 ? undefined : rest
}
