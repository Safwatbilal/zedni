// حسابات الشروح (القواسم، الطرح المتتالي، إقليدس، الجذور): الأرقام بتنحسب، ما بتنكتب باليد.

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

export const divisors = (n: number) => {
  const out: number[] = []
  for (let k = 1; k <= n; k++) if (n % k === 0) out.push(k)
  return out
}

/** خوارزمية الطرح المتتالي متل الكتاب ص 10: كل سطر a − b، والزوج الجديد الأصغر والناتج */
export const subtractChain = (a: number, b: number) => {
  const rows: { a: number; b: number; r: number }[] = []
  let x = Math.max(a, b)
  let y = Math.min(a, b)
  while (y > 0 && rows.length < 40) {
    const r = x - y
    rows.push({ a: x, b: y, r })
    ;[x, y] = [Math.max(y, r), Math.min(y, r)]
  }
  return rows
}

/** خوارزمية إقليدس متل الكتاب ص 12: a = k × b + r */
export const euclidChain = (a: number, b: number) => {
  const rows: { a: number; b: number; k: number; r: number }[] = []
  let x = Math.max(a, b)
  let y = Math.min(a, b)
  while (y > 0) {
    rows.push({ a: x, b: y, k: Math.floor(x / y), r: x % y })
    ;[x, y] = [y, x % y]
  }
  return rows
}

/** √c = k√m: أكبر مربع k² بيقسم c */
export const sqrtSplit = (c: number) => {
  let k = 1
  for (let i = 1; i * i <= c; i++) if (c % (i * i) === 0) k = i
  return { k, m: c / (k * k) }
}
