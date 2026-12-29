import { SIZES, SIZE_KEYS, type Size } from './shop'

type Sized = { size: Size }
const count = (items: Sized[], size: Size) => items.filter((i) => i.size === size).length

export function priceOrder(items: Sized[]) {
  let full = 0
  let total = 0
  for (const size of SIZE_KEYS) {
    const n = count(items, size)
    const { price, packOf3 } = SIZES[size]
    full += n * price
    total += packOf3 ? Math.floor(n / 3) * packOf3 + (n % 3) * price : n * price
  }
  return { full, total, saved: full - total }
}

/** The pack of three this order is closest to finishing. */
export function nextPack(items: Sized[]) {
  const open = SIZE_KEYS.filter((s) => SIZES[s].packOf3)
    .map((size) => ({ size, have: count(items, size) % 3 }))
    .filter((p) => p.have > 0)
    .sort((a, b) => b.have - a.have)[0]
  return open ? { ...open, need: 3 - open.have, price: SIZES[open.size].packOf3! } : null
}
