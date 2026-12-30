import { nameOf } from '../data/posters'
import { priceOrder } from './pricing'
import { rupees, SHOP } from './shop'
import type { Item } from './store'

export function whatsappLink(items: Item[]) {
  const lines = new Map<string, number>()
  for (const item of items) {
    const key = `${item.photo ? `My photo (${item.photo.style})` : nameOf(item.posterId)}, ${item.size}`
    lines.set(key, (lines.get(key) ?? 0) + 1)
  }
  const photos = items.filter((i) => i.photo).length
  const text = [
    'Hi Snap Hubz! I want to order:',
    '',
    ...[...lines].map(([name, n]) => `${n} x ${name}`),
    '',
    `Total: ${rupees(priceOrder(items).total)} + delivery`,
    ...(photos ? ['', `I'll send ${photos === 1 ? 'my photo' : `my ${photos} photos`} in this chat.`] : []),
  ].join('\n')
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`
}
