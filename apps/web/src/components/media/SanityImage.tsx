import { cn } from '~/lib/cn'
import { hotspotPosition } from '~/sanity/hotspot'
import { IMAGE_WIDTHS, buildSrcSet, urlFor } from '~/sanity/image'
import { type ProjectedImage, hasAsset } from '~/sanity/imageTypes'

type Props = {
  image: ProjectedImage | null | undefined
  sizes: string
  /** Breite / Höhe; ohne Angabe wird das Originalformat verwendet. */
  aspectRatio?: number
  alt?: string
  priority?: boolean
  className?: string
  /** srcset-Breiten in px; für kleine Bilder (Avatare) passend klein wählen. */
  widths?: readonly number[]
  /** Zuschnitt-Modus: `contain` zeigt das gesamte Motiv ohne Beschnitt. */
  fit?: 'cover' | 'contain'
}

const DEFAULT_WIDTH = 1024

export function SanityImage({
  image,
  sizes,
  aspectRatio,
  alt,
  priority = false,
  className,
  widths = IMAGE_WIDTHS,
  fit = 'cover',
}: Props) {
  if (!hasAsset(image)) return null

  const ratio =
    aspectRatio ?? (image.dimensions ? image.dimensions.width / image.dimensions.height : 3 / 2)
  const width = Math.min(DEFAULT_WIDTH, Math.max(...widths))
  const height = Math.round(width / ratio)
  const base = urlFor(image).width(width)
  const src = (aspectRatio ? base.height(height).fit('crop') : base).url()

  return (
    <img
      data-testid="sanity-image"
      src={src}
      srcSet={buildSrcSet(image, aspectRatio, widths)}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt ?? image.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{
        objectPosition: hotspotPosition(image),
        ...(fit === 'cover' && image.lqip
          ? { backgroundImage: `url(${image.lqip})`, backgroundSize: 'cover' }
          : {}),
      }}
      className={cn(
        'w-full',
        fit === 'contain' ? 'h-full object-contain' : 'h-auto bg-kiesgrau-dunkel object-cover',
        className,
      )}
    />
  )
}
