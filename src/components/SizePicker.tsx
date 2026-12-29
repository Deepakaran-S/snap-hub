import { motion } from 'motion/react'
import { useId } from 'react'
import { rupees, SIZES, SIZE_KEYS, type Size } from '../lib/shop'

export function SizePicker({ value, onChange }: { value: Size; onChange: (s: Size) => void }) {
  const id = useId()
  return (
    <fieldset className="w-full min-w-0">
      <legend className="mb-2 font-bold">Size</legend>
      <div className="grid grid-cols-3 gap-1">
        {SIZE_KEYS.map((s) => {
          const on = value === s
          return (
            <label key={s} className={`relative cursor-pointer px-4 py-3 leading-tight has-focus-visible:outline-3 has-focus-visible:outline-offset-2 ${on ? 'text-white' : 'bg-ink/8 hover:bg-ink/15'}`}>
              <input type="radio" name={id} checked={on} onChange={() => onChange(s)} className="sr-only" />
              {on && <motion.span layoutId={id} transition={{ type: 'spring', stiffness: 520, damping: 38 }} className="absolute inset-0 bg-ultra" />}
              <span className="relative block"><b className="block text-lg">{s}</b>{rupees(SIZES[s].price)}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
