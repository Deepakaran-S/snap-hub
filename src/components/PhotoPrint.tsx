import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import { readPhoto } from '../lib/photo'
import { rupees, SIZES, type Size } from '../lib/shop'
import { useShop, type PhotoStyle } from '../lib/store'
import { useMedia } from '../lib/useMedia'
import { Paper } from './Paper'
import { onWall, Room } from './Room'
import { SizePicker } from './SizePicker'

const STYLES: PhotoStyle[] = ['edge to edge', 'white border']

export function PhotoPrint({ title: Title = 'h2' }: { title?: 'h1' | 'h2' }) {
  const [src, setSrc] = useState('')
  const [style, setStyle] = useState<PhotoStyle>('white border')
  const [size, setSize] = useState<Size>('A4')
  const [error, setError] = useState('')
  const [over, setOver] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const { add, open } = useShop()
  const wide = useMedia('(min-width: 900px)')

  const load = async (file?: File) => {
    if (!file) return
    setError('')
    try { setSrc(await readPhoto(file)) } catch { setError('We can’t open that file. Try a JPG or PNG photo.') }
  }
  const choose = () => input.current?.click()

  return (
    <section
      id="photo" className="relative grid bg-white wide:min-h-svh wide:grid-cols-[minmax(24rem,1fr)_1.7fr]"
      onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); void load(e.dataTransfer.files[0]) }}
    >
      <div className="relative order-first h-[30rem] wide:order-last wide:h-auto">
        <Room id="evening" zoom={wide ? 1.12 : 1.15} focus={[54, 28]}>
          <motion.div className="absolute mix-blend-multiply" style={{ x: '-50%', y: '-50%' }} initial={false} animate={onWall(size, 60, 400)} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
            <AnimatePresence mode="popLayout" initial={false}>
              {src ? (
                <motion.div key={src} initial={{ opacity: 0, scale: 1.5, rotate: 6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} className="brightness-[1.35]">
                  <Paper photo={{ src, style }} className="shadow-[0_4px_10px_rgb(0_0_0/0.4)]" />
                </motion.div>
              ) : (
                <motion.button key="empty" exit={{ opacity: 0 }} onClick={choose} tabIndex={-1} aria-hidden className={`grid aspect-[210/297] w-full place-items-center border-3 border-dashed border-ink p-3 text-center leading-tight font-bold ${over ? 'bg-sticker' : 'bg-white/50'}`}>{over ? 'Drop it' : 'Your photo here'}</motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        </Room>
      </div>
      <div className="flex flex-col items-start justify-center gap-6 px-4 py-12 wide:px-8 wide:py-24">
        <Title className="big text-[clamp(2.7rem,5.4vw,5.6rem)]">{Title === 'h1' ? 'Custom photo posters' : 'Print your own'}</Title>
        <p className="max-w-md text-lg leading-snug">Your trip, your gang, your dog. See it on a wall at real size before you order. Same price as any poster.</p>
        <input ref={input} type="file" accept="image/*" tabIndex={-1} aria-label="Photo file" className="sr-only" onChange={(e) => { void load(e.target.files?.[0]); e.target.value = '' }} />
        <button onClick={choose} aria-describedby="photo-error" className={`btn ${src ? 'bg-ink/8 hover:bg-ink/15' : 'bg-ultra text-white hover:bg-ink'}`}>{src ? 'Change photo' : 'Choose a photo'}</button>
        <p id="photo-error" aria-live="polite" className={error ? 'font-bold text-[#b3001b]' : 'hidden'}>{error}</p>
        {src && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex w-full max-w-md flex-col items-start gap-6">
            <div role="group" aria-label="Edge" className="flex gap-1">
              {STYLES.map((s) => <button key={s} aria-pressed={style === s} onClick={() => setStyle(s)} className={`h-11 px-4 font-bold first-letter:uppercase ${style === s ? 'bg-ink text-white' : 'bg-ink/8 hover:bg-ink/15'}`}>{s}</button>)}
            </div>
            <SizePicker value={size} onChange={setSize} />
            <button onClick={() => { add([{ photo: { src, style }, size }], 'Your photo is in your order.'); open('cart') }} className="btn bg-ultra text-white hover:bg-ink">Add my photo, {rupees(SIZES[size].price)}</button>
            <p className="text-[0.9375rem]">Your photo stays on this phone or computer. You send us the original on WhatsApp.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
