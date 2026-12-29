import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback } from 'react'
import { Cart } from './components/Cart'
import { Header } from './components/Header'
import { Help } from './components/Help'
import { Hero } from './components/Hero'
import { Modal } from './components/Modal'
import { OrderBar } from './components/OrderBar'
import { PhotoPrint } from './components/PhotoPrint'
import { Posters } from './components/Posters'
import { PosterView } from './components/PosterView'
import { Split } from './components/Split'
import { Walls } from './components/Walls'
import { nameOf } from './data/posters'
import { useShop } from './lib/store'

export function App() {
  const panel = useShop((s) => s.panel)
  const said = useShop((s) => s.said)
  const open = useShop((s) => s.open)
  const close = useCallback(() => open(null), [open])
  return (
    <MotionConfig reducedMotion="user">
      <div id="page">
        <Header />
        <main>
          <Hero />
          <Posters />
          <Walls />
          <Split />
          <PhotoPrint />
        </main>
        <Help />
        <OrderBar />
      </div>
      <AnimatePresence>
        {panel?.kind === 'poster' && <Modal key="poster" label={nameOf(panel.id)} onClose={close}><PosterView key={panel.id} id={panel.id} startSize={panel.size} /></Modal>}
        {panel?.kind === 'cart' && <Modal key="cart" side label="Your order" onClose={close}><Cart /></Modal>}
      </AnimatePresence>
      <p className="sr-only" aria-live="polite">{said}</p>
    </MotionConfig>
  )
}
