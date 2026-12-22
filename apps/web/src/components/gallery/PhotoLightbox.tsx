import { useAtom } from 'jotai'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { urlFor } from '~/sanity/image'
import { lightboxIndexAtom } from '~/state/ui'
import type { GalleryPhoto } from './PhotoGrid'

type Props = {
  photos: GalleryPhoto[]
}

const SLIDE_WIDTHS = [640, 1280, 2000]

export function PhotoLightbox({ photos }: Props) {
  const [index, setIndex] = useAtom(lightboxIndexAtom)
  const slides = photos.map((photo) => {
    const ratio = photo.dimensions ? photo.dimensions.height / photo.dimensions.width : 2 / 3
    return {
      src: urlFor(photo).width(1600).url(),
      alt: photo.alt ?? '',
      width: 1600,
      height: Math.round(1600 * ratio),
      srcSet: SLIDE_WIDTHS.map((width) => ({
        src: urlFor(photo).width(width).url(),
        width,
        height: Math.round(width * ratio),
      })),
    }
  })

  return (
    <Lightbox
      open={index >= 0}
      index={Math.max(index, 0)}
      close={() => {
        setIndex(-1)
      }}
      on={{
        view: ({ index: current }) => {
          setIndex(current)
        },
      }}
      slides={slides}
      labels={{
        Previous: 'Vorheriges Foto',
        Next: 'Nächstes Foto',
        Close: 'Schließen',
      }}
    />
  )
}
