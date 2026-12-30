import { rupees, SHOP, SITE, SIZES } from '../lib/shop'
import { POSTERS, posterById, SPLIT, type Theme } from './posters'

/** One page per theme. The words here are what people see in Google, so keep them specific and true. */
export type ThemePage = { theme: Theme; path: string; name: string; intro: string }
export const THEME_PAGES: ThemePage[] = [
  { theme: 'Cars', path: '/car-posters', name: 'Car posters', intro: 'Low, wide and lit like a film. Put one over the desk, or line up three for a garage wall.' },
  { theme: 'Mindset', path: '/motivational-posters', name: 'Motivational posters', intro: 'Short lines for the study table, the gym corner or the wall you see first in the morning.' },
  { theme: 'Night', path: '/night-sky-posters', name: 'Night and sky posters', intro: 'Moons, city lights, mountains at dusk and a real photo from the Hubble telescope.' },
  { theme: 'Retro', path: '/retro-posters', name: 'Retro posters', intro: 'Old cameras and loud speakers in bright, flat colour. Good on a plain white wall.' },
  { theme: 'Tamil', path: '/tamil-posters', name: 'Tamil posters', intro: 'Tamil words, set big. முயற்சி for the days you need a push, சும்மா இரு for the days you don’t.' },
  { theme: 'Art', path: '/art-posters', name: 'Art posters', intro: 'Chrome, skulls and a glass dragon. For a wall that people ask about.' },
  { theme: 'Classics', path: '/famous-art-posters', name: 'Famous art posters', intro: 'Van Gogh, Hokusai, Munch and Turner, at the price of a cup of tea or two.' },
]
export const pageOf = (theme: Theme) => THEME_PAGES.find((p) => p.theme === theme)!

export const LINKS = [
  ...THEME_PAGES.map(({ path, name }) => ({ path, name })),
  { path: '/room-poster-sets', name: 'Room poster sets' },
  { path: '/custom-photo-posters', name: 'Custom photo posters' },
  { path: '/3-piece-car-poster', name: '3-piece car poster' },
]

export type Meta = { title: string; description: string; image: string; crumbs: { name: string; path: string }[]; product?: { name: string; low: number; high: number } }
const low = SIZES.A6.price
const high = SIZES.A4.price

/** Title, description and share image for every address. Returns null for pages that don't exist. */
export function metaFor(path: string): Meta | null {
  const crumb = (name: string) => [{ name: 'Home', path: '/' }, { name, path }]
  if (path === '/')
    return { title: `Wall posters online from ${rupees(low)} | Snap Hubz`, description: `Buy wall posters online from ${rupees(low)}. Any three A5 for ${rupees(SIZES.A5.packOf3!)}. Cars, Tamil, motivational and custom photo posters, delivered all over India.`, image: 'home', crumbs: [] }
  if (path === '/custom-photo-posters')
    return { title: `Custom photo posters from ${rupees(low)} | Snap Hubz`, description: `Print your own photo as a wall poster in A6, A5 or A4 from ${rupees(low)}. See it on a wall at real size, then order on WhatsApp. Delivery all over India.`, image: 'photo', crumbs: crumb('Custom photo posters'), product: { name: 'Custom photo poster', low, high } }
  if (path === '/room-poster-sets')
    return { title: 'Room poster sets for bedroom and desk | Snap Hubz', description: 'Ready-made wall poster sets for a bedroom, study desk or living room. See each set on a real-size wall and order all of it in one go. Delivery all over India.', image: 'rooms', crumbs: crumb('Room poster sets') }
  if (path === '/3-piece-car-poster')
    return { title: `3-piece car poster, ${rupees(high * 3)} for the set | Snap Hubz`, description: `One orange sports car split across three A4 posters, about 65 cm wide on the wall. ${rupees(high * 3)} for all three, delivered all over India.`, image: 'split', crumbs: crumb('3-piece car poster'), product: { name: `${SPLIT.name}, 3-piece car poster`, low: high * 3, high: high * 3 } }
  const theme = THEME_PAGES.find((p) => p.path === path)
  if (theme) {
    const names = POSTERS.filter((p) => p.theme === theme.theme).map((p) => p.name)
    return { title: `${theme.name} from ${rupees(low)} | Snap Hubz`, description: `${theme.name} in A6, A5 and A4 from ${rupees(low)}: ${names.slice(0, 4).join(', ')}. Order on WhatsApp, delivered all over India.`, image: POSTERS.find((p) => p.theme === theme.theme)!.id, crumbs: crumb(theme.name) }
  }
  const poster = path.startsWith('/posters/') ? posterById(path.slice(9)) : undefined
  if (poster) {
    const { name, path: up } = pageOf(poster.theme)
    return { title: `${poster.name} poster, ${rupees(low)} to ${rupees(high)} | Snap Hubz`, description: `${poster.line} ${poster.name} wall poster in A6, A5 and A4 from ${rupees(low)}, delivered all over India.`, image: poster.id, crumbs: [{ name: 'Home', path: '/' }, { name, path: up }, { name: poster.name, path }], product: { name: `${poster.name} poster`, low, high } }
  }
  return null
}

export const ALL_PATHS = ['/', ...LINKS.map((l) => l.path), ...POSTERS.map((p) => `/posters/${p.id}`)]

/** Facts for search engines. Only what the page itself says. */
export function structuredData(path: string, meta: Meta) {
  const graph: object[] = []
  const image = `${SITE}/share/${meta.image}.jpg`
  if (path === '/')
    graph.push(
      { '@type': 'WebSite', name: 'Snap Hubz', alternateName: ['snaphubz', 'Snap_Hub', 'snap_hubzz'], url: `${SITE}/` },
      { '@type': 'OnlineStore', name: 'Snap Hubz', alternateName: ['snaphubz', 'Snap_Hub', 'snap_hubzz'], url: `${SITE}/`, image, logo: `${SITE}/favicon.svg`, sameAs: [SHOP.instagram], contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: `+${SHOP.whatsapp}`, areaServed: 'IN' } },
    )
  if (meta.crumbs.length)
    graph.push({ '@type': 'BreadcrumbList', itemListElement: meta.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.path}` })) })
  if (meta.product) {
    const poster = path.startsWith('/posters/') ? `${SITE}${path}.webp` : image
    const { name, low, high } = meta.product
    graph.push({
      '@type': 'Product', name, description: meta.description, image: [poster], brand: { '@type': 'Brand', name: 'Snap Hubz' },
      offers: low === high
        ? { '@type': 'Offer', price: low, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: `${SITE}${path}` }
        : { '@type': 'AggregateOffer', lowPrice: low, highPrice: high, offerCount: 3, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: `${SITE}${path}` },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
