import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { nameOf } from '../data/posters'
import { SETS } from '../data/rooms'
import { priceOrder } from '../lib/pricing'
import { rupees } from '../lib/shop'
import { Link } from '../lib/router'
import { useShop } from '../lib/store'
import { useMedia } from '../lib/useMedia'
import { Paper } from './Paper'
import { onWall, Room } from './Room'

export function Walls({ title: Title = 'h2' }: { title?: 'h1' | 'h2' }) {
  const [pick, setPick] = useState(0)
  const { add, open } = useShop()
  const wide = useMedia('(min-width: 900px)')
  const set = SETS[pick]
  const { full, total, saved } = priceOrder(set.posters)

  return (
    <section id="walls" className="on-dark relative flex flex-col justify-end bg-ink text-white wide:h-svh wide:min-h-[42rem]">
      <div className="relative h-[23rem] overflow-hidden wide:absolute wide:inset-0 wide:h-auto">
        <AnimatePresence initial={false}>
          <motion.div key={set.id} className="absolute inset-0" initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 0.999 }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>
            <Room id={set.id} zoom={wide ? 1.16 : 1.02} focus={[50, wide ? 34 : 12]}>
              {set.posters.map((p, i) => (
                <motion.div
                  key={p.posterId} className="absolute mix-blend-multiply" style={{ ...onWall(p.size, p.x, p.y), x: '-50%', y: '-50%' }}
                  initial={{ opacity: 0, scale: 1.35 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.35 + i * 0.07 }}
                >
                  <Link to={`/posters/${p.posterId}`} aria-label={`${nameOf(p.posterId)}, ${p.size}`} className="block w-full brightness-[1.32] saturate-[1.12] transition-transform duration-300 hover:scale-[1.06]">
                    <Paper id={p.posterId} alt="" className="shadow-[0_3px_8px_rgb(0_0_0/0.4)]" />
                  </Link>
                </motion.div>
              ))}
            </Room>
          </motion.div>
        </AnimatePresence>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[42%] bg-[linear-gradient(to_top,rgb(11_11_15/0.96)_15%,rgb(11_11_15/0.72)_48%,transparent)] wide:block" />
      <div className="relative grid items-end gap-x-10 gap-y-6 px-4 py-7 wide:grid-cols-[1.2fr_1fr_auto] wide:px-8 wide:py-8">
        <div>
          <Title className="big text-[clamp(2.4rem,5vw,5.2rem)] wide:whitespace-nowrap">{Title === 'h1' ? 'Room poster sets' : 'Steal this wall'}</Title>
          <div role="group" aria-label="Room" className="mt-5 flex flex-wrap gap-1">
            {SETS.map((s, i) => (
              <button key={s.id} aria-pressed={i === pick} onClick={() => setPick(i)} className={`h-11 px-4 font-bold ${i === pick ? 'bg-white text-ink' : 'bg-white/12 hover:bg-white/25'}`}>{s.name}</button>
            ))}
          </div>
        </div>
        <p className="max-w-sm text-lg leading-snug" aria-live="polite">{set.line} Tap any poster to see it up close.</p>
        <button onClick={() => { add(set.posters.map(({ posterId, size }) => ({ posterId, size })), `${set.name}, ${set.posters.length} posters, added.`); open('cart') }} className="btn bg-sticker text-ink hover:bg-white">
          Get all {set.posters.length} for {rupees(total)}{saved > 0 && <s className="font-medium"><span className="sr-only">instead of </span>{rupees(full)}</s>}
        </button>
      </div>
    </section>
  )
}
