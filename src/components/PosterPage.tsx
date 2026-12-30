import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { pageOf } from '../data/pages'
import { POSTERS, type Poster } from '../data/posters'
import { Link } from '../lib/router'
import { rupees, SIZES, type Size } from '../lib/shop'
import { useShop } from '../lib/store'
import { Paper } from './Paper'
import { Card } from './Posters'
import { onWall, Room } from './Room'
import { SizePicker } from './SizePicker'
import { Tilt } from './Tilt'

export function PosterPage({ poster }: { poster: Poster }) {
  const [size, setSize] = useState<Size>('A5')
  const [wall, setWall] = useState(false)
  const { add, open } = useShop()
  const { mm, note, packOf3, price } = SIZES[size]
  const theme = pageOf(poster.theme)
  const alike = POSTERS.filter((p) => p.id !== poster.id).sort((a, b) => Number(b.theme === poster.theme) - Number(a.theme === poster.theme)).slice(0, 4)

  return (
    <>
      <article className="grid bg-white pt-16 wide:min-h-[46rem] wide:h-svh wide:grid-cols-[1.6fr_minmax(26rem,1fr)]">
        <div className="relative h-[62svh] overflow-hidden bg-wall wide:h-auto">
          <AnimatePresence initial={false}>
            {wall ? (
              <motion.div key="wall" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <Room id="night" zoom={1.25} focus={[50, 42]}>
                  <motion.div className="absolute mix-blend-multiply" style={{ x: '-50%', y: '-50%' }} initial={false} animate={onWall(size, 0, 470)} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
                    <div className="brightness-[1.34] saturate-[1.12]"><Paper id={poster.id} className="shadow-[0_3px_9px_rgb(0_0_0/0.45)]" /></div>
                  </motion.div>
                </Room>
              </motion.div>
            ) : (
              <motion.div key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center p-5 pb-20 wide:p-10 wide:pb-24">
                <div className="aspect-[210/297] h-full max-w-full">
                  <Tilt amount={13}><Paper id={poster.id} eager alt={`${poster.name} wall poster`} className="shadow-[0_40px_60px_-30px_rgb(11_11_15/0.7)]" /></Tilt>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div role="group" aria-label="View" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 bg-white p-1 shadow-lg">
            {[false, true].map((w) => <button key={String(w)} aria-pressed={wall === w} onClick={() => setWall(w)} className={`h-10 px-4 font-bold whitespace-nowrap ${wall === w ? 'bg-ink text-white' : ''}`}>{w ? 'On a wall' : 'Up close'}</button>)}
          </div>
        </div>
        <div className="flex flex-col items-start justify-center gap-6 p-5 pb-10 wide:overflow-y-auto wide:p-10">
          <nav aria-label="Breadcrumb" className="font-semibold"><Link to="/" className="underline underline-offset-4">Home</Link><span aria-hidden> / </span><Link to={theme.path} className="underline underline-offset-4">{theme.name}</Link></nav>
          <div>
            <h1 className="big text-[clamp(2.4rem,4.4vw,4.6rem)]">{poster.name}</h1>
            <p className="mt-4 text-lg leading-snug">{poster.line}</p>
          </div>
          <SizePicker value={size} onChange={(s) => { setSize(s); setWall(true) }} />
          <p>{note}, {mm[0] / 10} × {mm[1] / 10} cm.{packOf3 && ` Mix any three ${size} posters for ${rupees(packOf3)}.`}</p>
          <button onClick={() => { add([{ posterId: poster.id, size }], `${poster.name}, ${size}, added.`); open('cart') }} className="btn w-full bg-ultra text-white hover:bg-ink">Add to order, {rupees(price)}</button>
          <p className="text-[0.9375rem]">Delivered all over India. We confirm the delivery charge on WhatsApp before you pay.</p>
        </div>
      </article>
      <section aria-labelledby="alike" className="px-4 pt-16 pb-24 wide:px-8">
        <h2 id="alike" className="big text-[clamp(2.2rem,5vw,4.5rem)]">Goes well with</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 wide:grid-cols-4 wide:gap-x-6">{alike.map((p) => <li key={p.id}><Card poster={p} /></li>)}</ul>
      </section>
    </>
  )
}
