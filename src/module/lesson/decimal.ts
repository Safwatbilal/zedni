/** القسمة الطويلة لـ n/d: الجزء الصحيح، الخانات قبل الدور، الدور، وكل خطوة (الباقي ← الخانة) */
export function longDivision(n: number, d: number, max = 30) {
  const negative = n < 0 !== d < 0
  const a = Math.abs(n)
  const b = Math.abs(d)
  const int = Math.floor(a / b)
  let rem = a % b
  const digits: number[] = []
  const steps: { rem: number; digit: number; next: number }[] = []
  const seen = new Map<number, number>()
  let cycleAt = -1
  while (rem !== 0 && digits.length < max) {
    if (seen.has(rem)) {
      cycleAt = seen.get(rem)!
      break
    }
    seen.set(rem, digits.length)
    const digit = Math.floor((rem * 10) / b)
    const next = (rem * 10) % b
    steps.push({ rem, digit, next })
    digits.push(digit)
    rem = next
  }
  return {
    sign: negative ? '−' : '',
    int: String(int),
    firstRem: a % b,
    pre: (cycleAt < 0 ? digits : digits.slice(0, cycleAt)).join(''),
    cycle: cycleAt < 0 ? '' : digits.slice(cycleAt).join(''),
    cycleAt,
    steps,
    finite: rem === 0,
  }
}

/** طبيعة عدد: 0 صحيح، 1 عشري غير صحيح، 2 عادي غير عشري، 3 غير عادي */
export function natureOf(n?: number, d?: number): 0 | 1 | 2 | 3 {
  if (n === undefined || d === undefined) return 3
  if (n % d === 0) return 0
  return longDivision(n, d).finite ? 1 : 2
}
