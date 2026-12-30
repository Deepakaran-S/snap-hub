import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useEffect } from 'react'
import { Cart } from './components/Cart'
import { Header } from './components/Header'
import { Help } from './components/Help'
import { Hero } from './components/Hero'
import { Modal } from './components/Modal'
import { OrderBar } from './components/OrderBar'
import { PhotoPrint } from './components/PhotoPrint'
import { PosterPage } from './components/PosterPage'
import { Posters } from './components/Posters'
import { Split } from './components/Split'
import { ThemeView } from './components/ThemeView'
import { Walls } from './components/Walls'
import { metaFor, THEME_PAGES } from './data/pages'
import { posterById } from './data/posters'
import { Link, usePath } from './lib/router'
import { SITE } from './lib/shop'
import { useShop } from './lib/store'

function Page({ path }: { path: string }) {
  if (path === '/') return <><Hero /><Posters /><Walls /><Split /><PhotoPrint /></>
  if (path === '/room-poster-sets') return <><Walls title="h1" /><Posters /></>
  if (path === '/custom-photo-posters') return <><PhotoPrint title="h1" /><Posters /></>
  if (path === '/3-piece-car-poster') return <><Split title="h1" /><Posters /></>
  const theme = THEME_PAGES.find((p) => p.path === path)
  if (theme) return <ThemeView key={path} page={theme} />
  const poster = path.startsWith('/posters/') ? posterById(path.slice(9)) : undefined
  if (poster) return <PosterPage key={path} poster={poster} />
  return (
    <div className="flex min-h-svh flex-col items-start justify-center gap-6 px-4 pt-20 wide:px-8">
      <h1 className="big text-[clamp(2.7rem,8vw,8rem)]">This wall is empty</h1>
      <p className="text-lg">There’s no page at this address. The poster may have been taken down.</p>
      <Link to="/#posters" className="btn bg-ultra text-white hover:bg-ink">See all posters</Link>
    </div>
  )
}

export function App() {
  const path = usePath()
  const { panel, said, open } = useShop()
  const close = useCallback(() => open(null), [open])

  // The ready-made HTML already has the right title. This keeps it right as people move around.
  useEffect(() => {
    const meta = metaFor(path)
    document.title = meta?.title ?? 'Page not found | Snap Hubz'
    if (!meta) return
    document.querySelector('meta[name=description]')?.setAttribute('content', meta.description)
    document.querySelector('link[rel=canonical]')?.setAttribute('href', SITE + path)
  }, [path])

  return (
    <MotionConfig reducedMotion="user">
      <div id="page">
        <Header />
        <main><Page path={path} /></main>
        <Help />
        <OrderBar />
      </div>
      <AnimatePresence>
        {panel === 'cart' && <Modal key="cart" label="Your order" onClose={close}><Cart /></Modal>}
      </AnimatePresence>
      <p className="sr-only" aria-live="polite">{said}</p>
    </MotionConfig>
  )
}
