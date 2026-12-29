import type { ReactNode } from 'react'
import { WALL, type RoomId } from '../data/rooms'
import { SIZES, type Size } from '../lib/shop'

const url = (id: RoomId) => `${import.meta.env.BASE_URL}rooms/${id}.webp`

/** A room picture that fills its box. Anything inside is placed in wall millimetres, so sizes are real. */
export function Room({ id, zoom = 1, focus = [50, 40], children }: { id: RoomId; zoom?: number; focus?: [number, number]; children?: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
      <div
        className="absolute aspect-[8/5]"
        style={{
          width: `calc(max(100cqw, 160cqh) * ${zoom})`,
          left: `calc((100cqw - max(100cqw, 160cqh) * ${zoom}) * ${focus[0] / 100})`,
          top: `calc((100cqh - max(62.5cqw, 100cqh) * ${zoom}) * ${focus[1] / 100})`,
        }}
      >
        <img src={url(id)} alt="" className="absolute inset-0 size-full" draggable={false} />
        {children}
      </div>
    </div>
  )
}

/** Multiplying the print over the lit wall gives it the room's own light and shadows. */
export const onWall = (size: Size, x: number, y: number) => ({
  left: `${50 + (x / WALL.w) * 100}%`,
  top: `${(y / WALL.h) * 100}%`,
  width: `${(SIZES[size].mm[0] / WALL.w) * 100}%`,
})
