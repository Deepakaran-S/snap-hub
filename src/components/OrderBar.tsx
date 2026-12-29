import { AnimatePresence, motion } from 'motion/react'
import { nextPack, priceOrder } from '../lib/pricing'
import { rupees } from '../lib/shop'
import { useShop } from '../lib/store'

/** Phones only: keeps the order and the next pack in reach of a thumb. */
export function OrderBar() {
  const { items, open } = useShop()
  const pack = nextPack(items)
  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.button onClick={() => open({ kind: 'cart' })} initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ type: 'spring', stiffness: 340, damping: 34 }} className="fixed inset-x-0 bottom-0 z-40 flex min-h-16 items-center justify-between gap-4 bg-sticker px-4 py-2 text-left leading-tight wide:hidden">
          <span className="font-semibold">{pack ? `${pack.need} more ${pack.size} = three for ${rupees(pack.price)}` : `${items.length} in your order`}</span>
          <span className="shrink-0 bg-ink px-4 py-3 font-bold text-white">Order {rupees(priceOrder(items).total)}</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
