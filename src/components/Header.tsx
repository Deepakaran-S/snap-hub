import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { Link, usePath } from '../lib/router'
import { useShop } from '../lib/store'

export const Logo = ({ className = '' }: { className?: string }) => (
  <span className={`mid inline-flex items-center gap-2 ${className}`}>
    <svg viewBox="0 0 32 26" className="h-[0.95em]" aria-hidden><path fill="currentColor" fillRule="evenodd" d="M10 0h12l3 5h7v21H0V5h7Zm6 8a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z" /></svg>
    Snap Hubz
  </span>
)

export function Header() {
  const count = useShop((s) => s.items.length)
  const open = useShop((s) => s.open)
  const home = usePath() === '/'
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > innerHeight - 80))
  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 text-white ${solid || !home ? 'bg-ink' : ''} on-dark`}>
      <div className="flex h-16 items-center justify-between gap-4 px-4 wide:px-8">
        <Link to="/" aria-label="Snap Hubz home"><Logo className="text-xl wide:text-2xl" /></Link>
        <nav aria-label="Main" className="flex items-center gap-7 font-semibold">
          <Link to="/#posters" className="hidden hover:text-sticker wide:block">Posters</Link>
          <Link to="/room-poster-sets" className="hidden hover:text-sticker wide:block">Whole walls</Link>
          <Link to="/custom-photo-posters" className="hidden hover:text-sticker wide:block">Your photo</Link>
          <Link to="/#help" className="hidden hover:text-sticker wide:block">Rates and help</Link>
          <button onClick={() => open('cart')} className="flex h-10 items-center gap-2 bg-white px-4 font-bold text-ink hover:bg-sticker">
            Order
            <motion.span key={count} initial={{ scale: count ? 1.7 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 16 }} className="grid h-5 min-w-5 place-items-center bg-ultra px-1 text-sm leading-none text-white">{count}</motion.span>
          </button>
        </nav>
      </div>
    </header>
  )
}
