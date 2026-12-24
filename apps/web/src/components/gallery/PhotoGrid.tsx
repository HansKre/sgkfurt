import { useSetAtom } from 'jotai'
import { SanityImage } from '~/components/media/SanityImage'
import type { ImageWithAsset } from '~/sanity/imageTypes'
import { lightboxIndexAtom } from '~/state/ui'

export type GalleryPhoto = ImageWithAsset & { _key: string }

type Props = {
  photos: GalleryPhoto[]
  title: string
}

/** Masonry über CSS-Spalten; Klick öffnet die Lightbox. */
export function PhotoGrid({ photos, title }: Props) {
  const openAt = useSetAtom(lightboxIndexAtom)
  return (
    <ul data-testid="photo-grid" className="columns-2 gap-3 sm:columns-3 lg:columns-4">
      {photos.map((photo, index) => (
        <li key={photo._key} className="mb-3 break-inside-avoid">
          <button
            type="button"
            onClick={() => {
              openAt(index)
            }}
            className="relative block w-full overflow-hidden rounded-image"
          >
            <SanityImage
              image={photo}
              alt={photo.alt ?? `${title}, Foto ${index + 1}`}
              sizes="(min-width: 1024px) 18rem, (min-width: 640px) 33vw, 50vw"
            />
            <span className="sr-only">Foto {index + 1} vergrößern</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
