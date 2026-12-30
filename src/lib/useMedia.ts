import { useSyncExternalStore } from 'react'

export function useMedia(query: string) {
  return useSyncExternalStore(
    (done) => {
      const m = matchMedia(query)
      m.addEventListener('change', done)
      return () => m.removeEventListener('change', done)
    },
    () => matchMedia(query).matches,
    () => false, // the ready-made HTML is the phone layout
  )
}
