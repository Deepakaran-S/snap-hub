import { imageOf, nameOf } from '../data/posters'
import type { Photo } from '../lib/store'

/** One printed sheet: a poster or the customer's photo. Fills the width it is given. */
export function Paper({ id, photo, small, eager, alt, className = '' }: { id?: string; photo?: Photo; small?: boolean; eager?: boolean; alt?: string; className?: string }) {
  return (
    <span className={`relative block aspect-[210/297] w-full overflow-hidden bg-white ${className}`}>
      <img
        src={photo ? photo.src : imageOf(id!, small)} alt={alt ?? (photo ? 'Your photo' : `${nameOf(id)} wall poster`)} width={780} height={1103} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} draggable={false}
        className={`absolute object-cover ${photo?.style === 'white border' ? 'inset-[6%] h-[88%] w-[88%]' : 'inset-0 size-full'}`}
      />
    </span>
  )
}
