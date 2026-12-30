import { createContext, useContext, useSyncExternalStore, type ComponentProps } from 'react'
import { flushSync } from 'react-dom'

/** A tiny router: real addresses, normal links, no reloads. */
const listeners = new Set<() => void>()
const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p)
const tell = () => listeners.forEach((l) => l())

export const StartPath = createContext('/')
export function usePath() {
  const start = useContext(StartPath)
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l) },
    () => clean(location.pathname),
    () => start,
  )
}

export function go(to: string) {
  const [path, hash] = to.split('#')
  const next = clean(path || location.pathname)
  const moved = next !== clean(location.pathname)
  history.replaceState({ y: scrollY }, '')
  history.pushState({ y: 0 }, '', to)
  if (moved) flushSync(tell)
  const target = hash && document.getElementById(hash)
  if (target) target.scrollIntoView({ behavior: moved ? 'instant' : 'smooth' })
  else scrollTo({ top: 0, behavior: moved ? 'instant' : 'smooth' })
}

if (typeof window !== 'undefined') {
  history.scrollRestoration = 'manual'
  let timer = 0
  addEventListener('scroll', () => { clearTimeout(timer); timer = window.setTimeout(() => history.replaceState({ y: scrollY }, ''), 120) }, { passive: true })
  addEventListener('popstate', (e) => {
    clearTimeout(timer)
    flushSync(tell)
    scrollTo({ top: e.state?.y ?? 0, behavior: 'instant' })
  })
}

export function Link({ to, onClick, ...rest }: Omit<ComponentProps<'a'>, 'href'> & { to: string }) {
  return (
    <a
      {...rest} href={to}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        go(to)
      }}
    />
  )
}
