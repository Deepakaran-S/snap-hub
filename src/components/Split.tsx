import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { SPLIT } from '../data/posters'
import { rupees, SIZES } from '../lib/shop'
import { useShop } from '../lib/store'
import { useMedia } from '../lib/useMedia'
import { Paper } from './Paper'

const START = [{ x: -34, y: 46, r: -13 }, { x: 5, y: -58, r: 7 }, { x: 36, y: 40, r: 15 }]

/** Three loose sheets slide together into one car as you scroll. */
export function Split({ title: Title = 'h2' }: { title?: 'h1' | 'h2' }) {
  const track = useRef<HTMLElement>(null)
  const calm = useMedia('(prefers-reduced-motion: reduce)')
  const { add, open } = useShop()
  const { scrollYProgress } = useScroll({ target: track, offset: ['start end', 'end end'] })
  const eased = useSpring(useTransform(scrollYProgress, [0.28, 0.86], [0, 1]), { stiffness: 110, damping: 26 })

  return (
    <section ref={track} aria-label="Three-sheet poster" className="relative bg-sticker" style={{ height: calm ? 'auto' : '230vh' }}>
      <div className="sticky top-0 flex min-h-svh flex-col items-center justify-center gap-[4.5vh] overflow-hidden px-4 pt-20 pb-8 wide:px-8">
        <Title className="big w-full text-center text-[clamp(2.7rem,6.3vw,7rem)]">{Title === 'h1' ? '3-piece car poster' : 'One car. Three sheets.'}</Title>
        <div className="flex w-full max-w-[min(64rem,112vh)] gap-[1.2%]">
          {SPLIT.sheets.map((id, i) => <Loose key={id} id={id} start={START[i]} done={eased} calm={calm} />)}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <p className="max-w-md text-lg leading-snug">Three A4 posters, 65 cm across on your wall. Leave a finger’s gap between them.</p>
          <button onClick={() => { add(SPLIT.sheets.map((posterId) => ({ posterId, size: 'A4' as const })), `${SPLIT.name}, three A4 sheets, added.`); open('cart') }} className="btn bg-ink text-white hover:bg-ultra">Get the set for {rupees(SIZES.A4.price * 3)}</button>
        </div>
      </div>
    </section>
  )
}

function Loose({ id, start, done, calm }: { id: string; start: (typeof START)[number]; done: MotionValue<number>; calm: boolean }) {
  const x = useTransform(done, [0, 1], [`${start.x}%`, '0%'])
  const y = useTransform(done, [0, 1], [`${start.y}%`, '0%'])
  const rotate = useTransform(done, [0, 1], [start.r, 0])
  return <motion.div style={calm ? undefined : { x, y, rotate }} className="flex-1"><Paper id={id} className="shadow-[0_24px_40px_-20px_rgb(60_40_0/0.6)]" /></motion.div>
}
