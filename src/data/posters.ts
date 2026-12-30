export type Theme = 'Cars' | 'Mindset' | 'Night' | 'Retro' | 'Tamil' | 'Art' | 'Classics'

export type Poster = { id: string; name: string; theme: Theme; line: string }

/**
 * Each poster needs two files in public/posters:
 *   <id>.webp      780 x 1103, used everywhere
 *   <id>-s.webp    390 x 552, used on the moving wall at the top
 */
export const POSTERS: Poster[] = [
  { id: 'redline', name: 'Redline', theme: 'Cars', line: 'One strip of light, one very fast car.' },
  { id: 'skull', name: 'Nothing lasts', theme: 'Art', line: 'So put it on the wall while you can.' },
  { id: 'city', name: 'Late shift', theme: 'Night', line: 'Every lit window is someone still at it.' },
  { id: 'chrome', name: 'Liquid', theme: 'Art', line: 'Chrome that looks wet from across the room.' },
  { id: 'muyarchi', name: 'Muyarchi', theme: 'Tamil', line: 'முயற்சி. Effort, in letters you can’t ignore.' },
  { id: 'moon', name: 'Far from shore', theme: 'Night', line: 'A small boat and a very big moon.' },
  { id: 'dune', name: 'No road', theme: 'Cars', line: 'Seen from above, parked where it shouldn’t be.' },
  { id: 'tired', name: 'Do it tired', theme: 'Mindset', line: 'For the wall you see at 6 am.' },
  { id: 'dragon', name: 'Jade', theme: 'Art', line: 'A glass dragon that catches the light.' },
  { id: 'king', name: 'Your move', theme: 'Mindset', line: 'For anyone thinking three steps ahead.' },
  { id: 'peaks', name: 'Above all this', theme: 'Night', line: 'The last ten minutes of a sunset.' },
  { id: 'loud', name: 'Turn it up', theme: 'Retro', line: 'The one that lived on top of the fridge.' },
  { id: 'ghost', name: 'Quiet storm', theme: 'Cars', line: 'Rear lights, cold air, empty street.' },
  { id: 'summa', name: 'Summa iru', theme: 'Tamil', line: 'சும்மா இரு. Just be.' },
  { id: 'lantern', name: 'Power cut', theme: 'Night', line: 'One lamp left on in the dark.' },
  { id: 'lens', name: 'Hold still', theme: 'Retro', line: 'From when a photo took some patience.' },
  { id: 'starry-night', name: 'Starry night', theme: 'Classics', line: 'Van Gogh’s 1889 night sky, swirls and all.' },
  { id: 'great-wave', name: 'Great wave', theme: 'Classics', line: 'Hokusai’s wave, printed in Japan around 1831.' },
  { id: 'scream', name: 'Scream', theme: 'Classics', line: 'Edvard Munch, 1893. Still how Mondays feel.' },
  { id: 'shipwreck', name: 'Hold on', theme: 'Classics', line: 'Turner’s Shipwreck of the Minotaur, all storm and gold light.' },
  { id: 'deep-field', name: 'Every dot a galaxy', theme: 'Night', line: 'A Hubble photo from NASA and ESA. Nearly every speck is a galaxy.' },
  { id: 'grow', name: 'Grow slow', theme: 'Mindset', line: 'No rush. Water it anyway.' },
]

/** One picture printed across three sheets. Sold as a set. */
export const SPLIT = { id: 'split', name: 'Flat out', sheets: ['split-1', 'split-2', 'split-3'] }

export const THEMES: { id: Theme; cover: string }[] = [
  { id: 'Cars', cover: 'ghost' },
  { id: 'Mindset', cover: 'king' },
  { id: 'Night', cover: 'city' },
  { id: 'Retro', cover: 'loud' },
  { id: 'Tamil', cover: 'muyarchi' },
  { id: 'Art', cover: 'skull' },
  { id: 'Classics', cover: 'starry-night' },
]

export const posterById = (id?: string) => POSTERS.find((p) => p.id === id)
export function nameOf(id?: string) {
  const sheet = SPLIT.sheets.indexOf(id ?? '')
  return sheet >= 0 ? `${SPLIT.name}, sheet ${sheet + 1} of 3` : (posterById(id)?.name ?? 'Poster')
}
export const imageOf = (id: string, small = false) => `/posters/${id}${small ? '-s' : ''}.webp`
