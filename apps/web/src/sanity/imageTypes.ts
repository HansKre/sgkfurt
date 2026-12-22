import type { SanityImageAssetReference, SanityImageCrop, SanityImageHotspot } from './sanity.types'

/** Gemeinsame Form aller projizierten Bilder (siehe `imageFields` in queries.ts). */
export type ProjectedImage = {
  asset: SanityImageAssetReference | null
  hotspot?: SanityImageHotspot | null
  crop?: SanityImageCrop | null
  alt?: string | null
  lqip?: string | null
  dimensions?: { width: number; height: number } | null
}

export type ImageWithAsset = ProjectedImage & { asset: SanityImageAssetReference }

export function hasAsset<T extends ProjectedImage>(
  image: T | null | undefined,
): image is T & ImageWithAsset {
  return Boolean(image?.asset)
}
