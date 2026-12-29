import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { imageOf, nameOf, POSTERS } from '../data/posters'
import { useMedia } from '../lib/useMedia'
import { useShop } from '../lib/store'

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const label = useRef<HTMLDivElement>(null)
  const open = useShop((s) => s.open)
  const calm = useMedia('(prefers-reduced-motion: reduce)')
  const [flat, setFlat] = useState(false) // no WebGL: show a plain wall of images
  const [hot, setHot] = useState<string | null>(null)

  useEffect(() => {
    if (!canvas.current) return
    let stop: (() => void) | undefined
    let gone = false
    import('./wallScene')
      .then(({ startWall }) => {
        if (gone || !canvas.current) return
        stop = startWall(canvas.current, calm, { hover: setHot, pick: (id) => open({ kind: 'poster', id }), ready: () => {} })
      })
      .catch(() => setFlat(true))
    return () => { gone = true; stop?.() }
  }, [calm, open])

  const rise = (delay: number) => ({ initial: { y: '105%' }, animate: { y: 0 }, transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const } })

  return (
    <section
      id="top" className="on-dark relative h-svh min-h-[34rem] overflow-hidden bg-ink text-white"
      onPointerMove={(e) => { if (label.current) label.current.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 18}px)` }}
    >
      {flat ? (
        <div aria-hidden className="absolute inset-0 grid grid-cols-4 gap-1 wide:grid-cols-8">
          {[...POSTERS, ...POSTERS].map((p, i) => <img key={i} src={imageOf(p.id, true)} alt="" className="w-full" />)}
        </div>
      ) : (
        <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full touch-pan-y select-none ${hot ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}`} />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(11_11_15/0.94)_0%,rgb(11_11_15/0.74)_26%,transparent_60%),linear-gradient(to_bottom,rgb(11_11_15/0.92),rgb(11_11_15/0.6)_9%,transparent_20%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-7 wide:px-8 wide:pb-9">
        <h1 className="big text-[clamp(3.3rem,12.6vw,13.5rem)]">
          <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.25)}>Cover</motion.span></span>
          <span className="-mt-[0.06em] block overflow-hidden pb-[0.12em]"><motion.span className="block" {...rise(0.35)}>every inch</motion.span></span>
        </h1>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-5 *:pointer-events-auto">
          <p className="max-w-md text-lg leading-snug wide:text-xl">Wall posters from ₹20. Any three A5 for ₹100. Order on WhatsApp in a minute.</p>
          <div className="flex gap-2">
            <a href="#posters" className="btn bg-sticker text-ink hover:bg-white">Shop posters</a>
            <a href="#photo" className="btn bg-white/15 backdrop-blur-md hover:bg-white/25">Print my photo</a>
          </div>
        </div>
      </div>
      <div ref={label} aria-hidden className={`pointer-events-none fixed top-0 left-0 z-20 hidden bg-white px-3 py-1.5 text-sm font-bold text-ink transition-opacity mouse:block ${hot ? 'opacity-100' : 'opacity-0'}`}>{hot && nameOf(hot)}</div>
    </section>
  )
}
