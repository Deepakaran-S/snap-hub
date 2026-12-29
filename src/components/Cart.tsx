import { AnimatePresence, motion } from 'motion/react'
import { nameOf, POSTERS } from '../data/posters'
import { nextPack, priceOrder } from '../lib/pricing'
import { rupees, SIZE_KEYS, SIZES, type Size } from '../lib/shop'
import { useShop } from '../lib/store'
import { whatsappLink } from '../lib/whatsapp'
import { Paper } from './Paper'

export function Cart() {
  const { items, resize, remove, add, open } = useShop()
  const { full, total, saved } = priceOrder(items)
  const pack = nextPack(items)
  const photos = items.filter((i) => i.photo).length
  const ideas = POSTERS.filter((p) => !items.some((i) => i.posterId === p.id)).slice(0, 4)

  if (!items.length)
    return (
      <div className="flex min-h-full flex-col items-start gap-5 p-6">
        <h2 className="big text-5xl">Nothing here yet</h2>
        <p className="text-lg">Add a poster and it shows up here.</p>
        <button onClick={() => { open(null); setTimeout(() => document.getElementById('posters')?.scrollIntoView(), 60) }} className="btn bg-ultra text-white hover:bg-ink">Shop posters</button>
      </div>
    )

  return (
    <div className="flex min-h-full flex-col">
      <h2 className="big px-6 pt-6 text-5xl">Your order</h2>
      <ul className="flex-1 px-6 pt-5">
        <AnimatePresence initial={false}>
          {items.map((item) => {
            const name = item.photo ? 'Your photo' : nameOf(item.posterId)
            return (
              <motion.li key={item.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden border-b border-ink/15">
                <div className="flex items-center gap-3 py-3">
                  <span className="w-12 shrink-0"><Paper id={item.posterId} photo={item.photo} small={!item.posterId?.startsWith('split')} alt="" /></span>
                  <span className="min-w-0 flex-1 leading-tight font-bold">{name}</span>
                  <select aria-label={`Size of ${name}`} value={item.size} onChange={(e) => resize(item.id, e.target.value as Size)} className="h-11 bg-ink/8 px-2 font-semibold">
                    {SIZE_KEYS.map((s) => <option key={s} value={s}>{s}, {rupees(SIZES[s].price)}</option>)}
                  </select>
                  <button onClick={() => remove(item.id)} aria-label={`Remove ${name}`} className="grid size-11 shrink-0 place-items-center hover:bg-ink/8"><svg viewBox="0 0 16 16" className="size-4" aria-hidden><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="2" /></svg></button>
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>
      {pack && (
        <div className="mx-6 mt-5 bg-sticker p-4">
          <p className="leading-tight font-bold">Add {pack.need} more {pack.size}, get three for {rupees(pack.price)}</p>
          <ul className="mt-3 grid grid-cols-4 gap-2">
            {ideas.map((p) => <li key={p.id}><button onClick={() => add([{ posterId: p.id, size: pack.size }], `${p.name}, ${pack.size}, added.`)} aria-label={`Add ${p.name}, ${pack.size}`} className="relative block w-full transition-transform hover:-translate-y-1"><Paper id={p.id} small alt="" /><span aria-hidden className="absolute right-0 bottom-0 grid size-6 place-items-center bg-ink font-bold text-white">+</span></button></li>)}
          </ul>
        </div>
      )}
      <div className="sticky bottom-0 bg-white px-6 pt-4 pb-6">
        {saved > 0 && <p className="flex justify-between"><span>Pack price saves you {rupees(saved)}</span><s><span className="sr-only">Before: </span>{rupees(full)}</s></p>}
        <p className="mid flex items-baseline justify-between text-3xl"><span>Total</span><span>{rupees(total)}</span></p>
        <p className="mt-2 text-[0.9375rem] leading-snug">Delivery is extra. We confirm it and payment in the chat.{photos > 0 && ` Send your ${photos === 1 ? 'photo' : `${photos} photos`} there too.`}</p>
        <a href={whatsappLink(items)} target="_blank" rel="noreferrer" className="btn mt-4 w-full bg-whatsapp text-lg text-white">Order on WhatsApp</a>
      </div>
    </div>
  )
}
