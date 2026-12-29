import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { imageOf, POSTERS, THEMES, type Poster, type Theme } from '../data/posters'
import { rupees, SIZES, SIZE_KEYS } from '../lib/shop'
import { useShop } from '../lib/store'
import { useMedia } from '../lib/useMedia'
import { Paper } from './Paper'
import { Tilt } from './Tilt'

export function Posters() {
  const [theme, setTheme] = useState<Theme | null>(null)
  const [near, setNear] = useState<Theme>('Cars')
  const grid = useRef<HTMLDivElement>(null)
  const wide = useMedia('(min-width: 900px)')
  const shown = POSTERS.filter((p) => !theme || p.theme === theme)
  const cols = wide ? 4 : 2
  const { scrollYProgress } = useScroll({ target: grid, offset: ['start end', 'end start'] })
  const calmScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const drift = useTransform(calmScroll, [0, 1], [90, -90])
  const moving = wide && !theme

  const choose = (t: Theme | null) => {
    setTheme(t)
    requestAnimationFrame(() => grid.current?.scrollIntoView({ block: 'start' }))
  }

  return (
    <section id="posters" aria-label="Posters">
      <div className="on-dark flex h-[26rem] gap-1 overflow-x-auto bg-ink p-1 text-white noscroll wide:h-[34rem] wide:overflow-hidden" onPointerLeave={() => setNear(theme ?? 'Cars')}>
        {THEMES.map((t) => {
          const open = near === t.id
          return (
            <motion.button
              key={t.id} onClick={() => choose(t.id)} onPointerEnter={() => setNear(t.id)} onFocus={() => setNear(t.id)} aria-pressed={theme === t.id}
              initial={false} animate={wide ? { flexGrow: open ? 3.4 : 1 } : { flexGrow: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 30 }}
              className="relative w-56 shrink-0 basis-56 overflow-hidden text-left -outline-offset-4! wide:w-auto wide:shrink wide:basis-0"
            >
              <motion.img src={imageOf(t.cover)} alt="" initial={false} animate={{ scale: open ? 1.04 : 1.16 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 size-full object-cover" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/85 via-transparent" />
              <span className="mid absolute bottom-4 left-4 text-3xl whitespace-nowrap wide:bottom-6 wide:left-5 wide:text-[clamp(1.4rem,2vw,2rem)]">{t.id}</span>
            </motion.button>
          )
        })}
      </div>

      <div ref={grid} className="scroll-mt-16 px-4 pt-14 pb-24 wide:px-8 wide:pt-20 wide:pb-44">
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="big text-[clamp(2.6rem,7.4vw,7.5rem)]">{theme ?? 'Take your pick'}</h2>
          <div role="group" aria-label="Show" className="noscroll -mx-4 flex gap-1 overflow-x-auto px-4 py-1 wide:mx-0 wide:px-0">
            {[null, ...THEMES.map((t) => t.id)].map((t) => (
              <button key={t ?? 'all'} aria-pressed={theme === t} onClick={() => setTheme(t)} className={`relative h-11 shrink-0 px-4 font-bold ${theme === t ? 'text-white' : 'hover:bg-white'}`}>
                {theme === t && <motion.span layoutId="theme" transition={{ type: 'spring', stiffness: 480, damping: 38 }} className="absolute inset-0 bg-ink" />}
                <span className="relative">{t ?? 'All'}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 wide:mt-16 wide:grid-cols-4 wide:gap-x-6 wide:gap-y-14">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <motion.li key={p.id} layout="position" initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.86 }} transition={{ type: 'spring', stiffness: 320, damping: 32 }}>
                <motion.div style={{ y: moving && (i % cols) % 2 ? drift : 0 }}><Card poster={p} /></motion.div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  )
}

function Card({ poster }: { poster: Poster }) {
  const { add, open } = useShop()
  const [done, setDone] = useState(0)
  const timer = useRef(0)
  const quick = (size: (typeof SIZE_KEYS)[number]) => {
    add([{ posterId: poster.id, size }], `${poster.name}, ${size}, added to your order.`)
    setDone((n) => n + 1)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setDone(0), 1300)
  }
  return (
    <article className="group relative">
      <button onClick={() => open({ kind: 'poster', id: poster.id })} aria-label={`Look at ${poster.name}`} className="block w-full">
        <Tilt><Paper id={poster.id} alt="" className="shadow-[0_18px_30px_-18px_rgb(11_11_15/0.55)]" /></Tilt>
      </button>
      <div className="mt-3 flex items-baseline justify-between gap-2 leading-tight">
        <h3 className="font-bold">{poster.name}</h3>
        <p className="text-[0.9375rem]">from {rupees(SIZES.A6.price)}</p>
      </div>
      <div className="relative mt-2.5 h-11 overflow-hidden">
        <div role="group" aria-label={`Add ${poster.name}`} className="grid h-full grid-cols-3 gap-1">
          {SIZE_KEYS.map((s) => (
            <button key={s} onClick={() => quick(s)} aria-label={`Add ${s} for ${rupees(SIZES[s].price)}`} className="bg-white text-[0.9375rem] leading-none font-bold transition-colors -outline-offset-3! hover:bg-ultra hover:text-white">
              {s} <span className="hidden font-medium xl:inline">{rupees(SIZES[s].price)}</span>
            </button>
          ))}
        </div>
        <AnimatePresence>
          {done > 0 && <motion.p initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} className="pointer-events-none absolute inset-0 grid place-items-center bg-sticker font-bold">{done > 1 ? `Added ${done}` : 'Added'}</motion.p>}
        </AnimatePresence>
      </div>
    </article>
  )
}
