import { motion, useMotionTemplate, useSpring, useTransform } from 'motion/react'
import type { ReactNode } from 'react'

/** Leans towards the cursor and catches the light like glossy paper. */
export function Tilt({ children, amount = 9, className = '' }: { children: ReactNode; amount?: number; className?: string }) {
  const px = useSpring(0.5, { stiffness: 260, damping: 24 })
  const py = useSpring(0.5, { stiffness: 260, damping: 24 })
  const on = useSpring(0, { stiffness: 200, damping: 26 })
  const rotateY = useTransform(px, [0, 1], [-amount, amount])
  const rotateX = useTransform(py, [0, 1], [amount, -amount])
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const shine = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.38), transparent 55%)`
  return (
    <motion.span
      className={`relative block ${className}`} style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const b = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - b.left) / b.width); py.set((e.clientY - b.top) / b.height); on.set(1)
      }}
      onPointerLeave={() => { px.set(0.5); py.set(0.5); on.set(0) }}
    >
      {children}
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: shine, opacity: on }} />
    </motion.span>
  )
}
