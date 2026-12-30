// Prices, contact details and sizes. Change them here and the whole site follows.
export const SHOP = {
  name: 'Snap Hubz',
  whatsapp: '919944700198', // country code + number, no plus sign
  whatsappDisplay: '99447 00198',
  instagram: 'https://www.instagram.com/snap_hubzz',
}

/** The live address. Change it here if the shop moves to its own domain. */
export const SITE = 'https://snap-hubz.netlify.app'

export type Size = 'A6' | 'A5' | 'A4'

export const SIZES: Record<Size, { mm: [number, number]; price: number; packOf3?: number; note: string }> = {
  A6: { mm: [105, 148], price: 20, packOf3: 50, note: 'Postcard size' },
  A5: { mm: [148, 210], price: 40, packOf3: 100, note: 'Half a notebook page' },
  A4: { mm: [210, 297], price: 60, note: 'Full notebook page' },
}
export const SIZE_KEYS = Object.keys(SIZES) as Size[]
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
