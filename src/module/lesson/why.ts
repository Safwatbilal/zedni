// «السبب» (why) بالداتا كتير منو مرجع صفحة بس («ص 125.»، «نشاط (1) ص 29.»).
// حالياً بلا أرقام صفحات: منشيل المرجع وقت العرض (الداتا متل ما هي)، وإذا ما ضل شي إلو معنى = ما في شرح.

// الإنكليزي إلو كتابين: «كتاب الطالب ص 5» / «كتاب الأنشطة ص 4» بيضل متل ما هو (لازم يبيّن أي كتاب)
const PAGE_REF = /(?<!(?:كتاب الطالب|كتاب الأنشطة|الدليل)\s*)(?:الكتاب\s*)?\(?\s*(?:ص|صفحة|الصفحة)\s*[0-9٠-٩]+(?:\s*[–-]\s*[0-9٠-٩]+)?\s*\)?/g

export function realWhy(why?: string): string | undefined {
  if (!why) return undefined
  if (!PAGE_REF.test(why)) return why
  PAGE_REF.lastIndex = 0
  const rest = why.replace(PAGE_REF, '').replace(/[^\S\n]+/g, ' ').replace(/^[\s.،,:؛-]+|[\s.،,:؛-]+$/g, '')
  // بقي بس «نشاط (1)» أو «أستنتج»… = مو شرح
  return rest.length < 25 ? undefined : rest
}

/**
 * The why names its own source (another book, an exam text, a line from outside the book),
 * so the default «من الكتاب · ص N» line must not show under it.
 */
const OWN_SOURCE = /^\s*(?:كتاب الطالب|كتاب الأنشطة|الدليل|دليل المعلم|بيت من خارج الكتاب|من خارج الكتاب|نص الدورة|النص|دورة|النموذج)/

export function ownSource(why?: string): boolean {
  return !!why && OWN_SOURCE.test(why)
}
