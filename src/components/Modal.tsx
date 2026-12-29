import { motion } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'

/** The page behind goes inert, Escape closes, and focus returns to where it was. */
export function Modal({ label, onClose, children, side = false }: { label: string; onClose: () => void; children: ReactNode; side?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const page = document.getElementById('page')
    page?.setAttribute('inert', '')
    document.documentElement.style.overflow = 'hidden'
    box.current?.focus({ preventScroll: true })
    return () => {
      page?.removeAttribute('inert')
      document.documentElement.style.overflow = ''
      before?.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [onClose])

  return (
    <div className={`fixed inset-0 z-50 flex ${side ? 'justify-end' : 'items-end wide:items-stretch wide:p-6'}`}>
      <motion.div aria-hidden onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-ink/70" />
      <motion.div
        ref={box} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}
        initial={side ? { x: '100%' } : { y: '100%' }} animate={{ x: 0, y: 0 }} exit={side ? { x: '100%' } : { y: '105%' }} transition={{ type: 'spring', stiffness: 300, damping: 36 }}
        className={`relative overflow-y-auto bg-white outline-none ${side ? 'h-dvh w-full max-w-md' : 'max-h-[94dvh] w-full wide:max-h-none'}`}
      >
        <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-20 grid size-11 place-items-center bg-ink text-white hover:bg-ultra">
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.4" /></svg>
        </button>
        {children}
      </motion.div>
    </div>
  )
}
