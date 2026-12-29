import { SIZES, type Size } from '../lib/shop'

export type RoomId = 'night' | 'morning' | 'evening'
export type Hung = { posterId: string; size: Size; x: number; y: number }

// The room pictures show 1964 mm of wall across and 1227 mm down. Positions are in mm:
// x from the middle, y from the top edge, both to the poster's centre.
export const WALL = { w: 1964, h: 1227 }

const row = (y: number, gap: number, posters: [string, Size][]): Hung[] => {
  const width = posters.reduce((sum, [, s]) => sum + SIZES[s].mm[0], 0) + gap * (posters.length - 1)
  let x = -width / 2
  return posters.map(([posterId, size]) => {
    const w = SIZES[size].mm[0]
    const at = { posterId, size, x: x + w / 2, y }
    x += w + gap
    return at
  })
}

export const SETS: { id: RoomId; name: string; line: string; posters: Hung[] }[] = [
  {
    id: 'night', name: 'Night desk', line: 'Nine posters for the wall behind your screen.',
    posters: [
      ...row(352, 14, [['redline', 'A4'], ['city', 'A4'], ['ghost', 'A4']]),
      ...row(300, 14, [['skull', 'A5'], ['chrome', 'A5']]).map((p, i) => ({ ...p, x: i ? 406 : -406 })),
      ...row(520, 14, [['moon', 'A5'], ['king', 'A5']]).map((p, i) => ({ ...p, x: i ? 406 : -406, y: 524 })),
      { posterId: 'dune', size: 'A5', x: -568, y: 412 },
      { posterId: 'dragon', size: 'A5', x: 568, y: 412 },
    ],
  },
  {
    id: 'morning', name: 'Slow morning', line: 'Six soft ones for above the bed.',
    posters: [
      ...row(400, 40, [['peaks', 'A4'], ['grow', 'A4'], ['lens', 'A4']]),
      { posterId: 'tired', size: 'A5', x: -460, y: 444 },
      { posterId: 'loud', size: 'A5', x: 460, y: 444 },
      { posterId: 'summa', size: 'A5', x: 648, y: 444 },
    ],
  },
  {
    id: 'evening', name: 'Lamp light', line: 'Five warm ones for the living room.',
    posters: [
      ...row(410, 26, [['muyarchi', 'A4'], ['lantern', 'A4'], ['loud', 'A4']]).map((p) => ({ ...p, x: p.x + 90 })),
      { posterId: 'peaks', size: 'A5', x: 540, y: 340 },
      { posterId: 'dune', size: 'A5', x: 540, y: 566 },
    ],
  },
]
