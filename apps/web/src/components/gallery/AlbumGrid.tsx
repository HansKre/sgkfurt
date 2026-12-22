import type { GALLERY_LIST_QUERY_RESULT } from '~/sanity/sanity.types'
import { AlbumCard } from './AlbumCard'

type Props = {
  albums: GALLERY_LIST_QUERY_RESULT
}

export function AlbumGrid({ albums }: Props) {
  return (
    <div data-testid="album-grid" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {albums.map((album) => (
        <AlbumCard key={album._id} album={album} />
      ))}
    </div>
  )
}
