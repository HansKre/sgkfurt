import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url'
import { publicEnv } from '~/env'
import type { ImageWithAsset } from './imageTypes'

const builder = createImageUrlBuilder({
  projectId: publicEnv.VITE_SANITY_PROJECT_ID,
  dataset: publicEnv.VITE_SANITY_DATASET,
})

export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto('format').fit('max')
}

export const IMAGE_WIDTHS = [320, 480, 640, 800, 1024, 1280, 1600, 2000] as const

export function buildSrcSet(
  source: SanityImageSource,
  aspectRatio?: number,
  widths: readonly number[] = IMAGE_WIDTHS,
): string {
  return widths
    .map((width) => {
      const image = urlFor(source).width(width)
      const sized = aspectRatio ? image.height(Math.round(width / aspectRatio)).fit('crop') : image
      return `${sized.url()} ${width}w`
    })
    .join(', ')
}

/** 1200×630 für Open Graph / WhatsApp. */
export function ogImageUrl(source: SanityImageSource): string {
  return urlFor(source).width(1200).height(630).fit('crop').format('jpg').quality(80).url()
}

/** Dateiendung aus der Asset-Referenz (`image-<hash>-<w>x<h>-<ext>`). */
export function imageExtension(assetRef: string): string | undefined {
  return /-([a-z0-9]+)$/i.exec(assetRef)?.[1]?.toLowerCase()
}

/** Originalbild (ohne Zuschnitt/Konvertierung) mit `Content-Disposition: attachment`. */
export function imageDownloadUrl(source: ImageWithAsset, filename: string): string {
  return builder.image(source.asset).forceDownload(filename).url()
}
