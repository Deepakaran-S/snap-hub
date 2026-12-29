import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { nameOf, posterById, POSTERS, SPLIT } from '../data/posters'
import { rupees, SIZES, type Size } from '../lib/shop'
import { useShop } from '../lib/store'
import { Paper } from './Paper'
import { onWall, Room } from './Room'
import { SizePicker } from './SizePicker'
import { Tilt } from './Tilt'

export function PosterView({ id, startSize = 'A5' }: { id: string; startSize?: Size }) {
  const [size, setSize] = useState<Size>(startSize)
  const [wall, setWall] = useState(false)
  const { add, open } = useShop()
  const poster = posterById(id)
  const { mm, note, packOf3, price } = SIZES[size]
  const alike = POSTERS.filter((p) => p.id !== id).sort((a, b) => Number(b.theme === poster?.theme) - Number(a.theme === poster?.theme)).slice(0, 4)

  return (
    <div className="grid wide:h-full wide:grid-cols-[1.6fr_minmax(24rem,1fr)]">
      <div className="relative h-[54dvh] overflow-hidden bg-wall wide:h-auto">
        <AnimatePresence initial={false}>
          {wall ? (
            <motion.div key="wall" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
              <Room id="night" zoom={1.25} focus={[50, 42]}>
                <motion.div className="absolute mix-blend-multiply" style={{ x: '-50%', y: '-50%' }} initial={false} animate={onWall(size, 0, 470)} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
                  <div className="brightness-[1.34] saturate-[1.12]"><Paper id={id} className="shadow-[0_3px_9px_rgb(0_0_0/0.45)]" /></div>
                </motion.div>
              </Room>
            </motion.div>
          ) : (
            <motion.div key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center p-5 pb-20 wide:p-10 wide:pb-24">
              <motion.div initial={{ rotateY: 50, scale: 0.8 }} animate={{ rotateY: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 140, damping: 18 }} style={{ transformPerspective: 1200 }} className="aspect-[210/297] h-full max-w-full">
                <Tilt amount={13}><Paper id={id} className="shadow-[0_40px_60px_-30px_rgb(11_11_15/0.7)]" /></Tilt>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <div role="group" aria-label="View" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 bg-white p-1 shadow-lg">
          {[false, true].map((w) => <button key={String(w)} aria-pressed={wall === w} onClick={() => setWall(w)} className={`h-10 px-4 font-bold whitespace-nowrap ${wall === w ? 'bg-ink text-white' : ''}`}>{w ? 'On a wall' : 'Up close'}</button>)}
        </div>
      </div>
      <div className="flex flex-col items-start gap-6 p-5 pb-8 wide:justify-center wide:overflow-y-auto wide:p-10">
        <div>
          <h2 className="big pr-12 text-[clamp(2.4rem,4.4vw,4.6rem)]">{nameOf(id)}</h2>
          <p className="mt-4 text-lg leading-snug">{poster?.line ?? `Part of the ${SPLIT.name} set.`}</p>
        </div>
        <SizePicker value={size} onChange={(s) => { setSize(s); setWall(true) }} />
        <p>{note}, {mm[0] / 10} × {mm[1] / 10} cm.{packOf3 && ` Mix any three ${size} posters for ${rupees(packOf3)}.`}</p>
        <button onClick={() => { add([{ posterId: id, size }], `${nameOf(id)}, ${size}, added.`); open({ kind: 'cart' }) }} className="btn w-full bg-ultra text-white hover:bg-ink">Add to order, {rupees(price)}</button>
        <div className="w-full">
          <h3 className="font-bold">Goes well with</h3>
          <ul className="mt-2 grid grid-cols-4 gap-2">
            {alike.map((p) => <li key={p.id}><button onClick={() => open({ kind: 'poster', id: p.id, size })} aria-label={p.name} className="block w-full transition-transform hover:-translate-y-1"><Paper id={p.id} small alt="" /></button></li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
