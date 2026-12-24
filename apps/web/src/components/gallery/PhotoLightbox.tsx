import { useAtom } from 'jotai'
import Lightbox from 'yet-another-react-lightbox'
import Counter from 'yet-another-react-lightbox/plugins/counter'
import 'yet-another-react-lightbox/plugins/counter.css'
import Download from 'yet-another-react-lightbox/plugins/download'
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import { imageDownloadUrl, imageExtension, urlFor } from '~/sanity/image'
import { lightboxIndexAtom } from '~/state/ui'
import type { GalleryPhoto } from './PhotoGrid'

type Props = {
  photos: GalleryPhoto[]
  /** Basis für Download-Dateinamen, z. B. der Galerie-Slug. */
  downloadName: string
}

/**
 * Die Sanity-URL (`?dl=`) liefert `Content-Disposition: attachment`: ein einfacher Seitenaufruf
 * startet den Download, ohne dass die Seite wechselt. Spart den CORS-Test per XHR des Plugins.
 */
const DOWNLOAD_SETTINGS = {
  download: ({ slide }: { slide: { download?: unknown } }) => {
    const { download } = slide
    if (typeof download === 'object' && download !== null && 'url' in download) {
      window.location.assign(String(download.url))
    }
  },
}

const SLIDE_WIDTHS = [640, 1280, 2000, 3000]
const FALLBACK_WIDTH = 2000
const PLUGINS = [Zoom, Download, Fullscreen, Counter]

const LABELS = {
  Previous: 'Vorheriges Foto',
  Next: 'Nächstes Foto',
  Close: 'Schließen',
  'Zoom in': 'Vergrößern',
  'Zoom out': 'Verkleinern',
  Download: 'Herunterladen',
  'Enter Fullscreen': 'Vollbild',
  'Exit Fullscreen': 'Vollbild beenden',
  Lightbox: 'Fotoansicht',
  'Photo gallery': 'Fotogalerie',
  Carousel: 'Fotos',
  Slide: 'Foto',
  '{index} of {total}': '{index} von {total}',
}

function toSlide(photo: GalleryPhoto, index: number, downloadName: string) {
  // Nie über die Originalbreite hinaus skalieren: der Zoom nutzt die größte Variante.
  const originalWidth = photo.dimensions?.width ?? FALLBACK_WIDTH
  const ratio = photo.dimensions ? photo.dimensions.height / photo.dimensions.width : 2 / 3
  const widths = [...SLIDE_WIDTHS.filter((width) => width < originalWidth), originalWidth]
  const extension = imageExtension(photo.asset._ref) ?? 'jpg'
  const filename = `${downloadName}-${String(index + 1)}.${extension}`
  return {
    src: urlFor(photo).width(originalWidth).url(),
    alt: photo.alt ?? '',
    width: originalWidth,
    height: Math.round(originalWidth * ratio),
    srcSet: widths.map((width) => ({
      src: urlFor(photo).width(width).url(),
      width,
      height: Math.round(width * ratio),
    })),
    download: { url: imageDownloadUrl(photo, filename), filename },
  }
}

export function PhotoLightbox({ photos, downloadName }: Props) {
  const [index, setIndex] = useAtom(lightboxIndexAtom)
  const slides = photos.map((photo, photoIndex) => toSlide(photo, photoIndex, downloadName))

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
      plugins={PLUGINS}
      download={DOWNLOAD_SETTINGS}
      zoom={{ maxZoomPixelRatio: 2, scrollToZoom: true }}
      controller={{ closeOnPullDown: true, closeOnBackdropClick: true }}
      labels={LABELS}
    />
  )
}
