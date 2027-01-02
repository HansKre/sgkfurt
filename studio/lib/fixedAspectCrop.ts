export type ParsedImageAsset = {
  id: string
  width: number
  height: number
  format: string
}

export type SanityCrop = {
  _type: 'sanity.imageCrop'
  top: number
  right: number
  bottom: number
  left: number
}

export type SanityHotspot = {
  _type: 'sanity.imageHotspot'
  x: number
  y: number
  width: number
  height: number
}

export type CropBox = {
  left: number
  top: number
  width: number
  height: number
  zoom: number
}

export type CropLike =
  | {
      top?: number
      right?: number
      bottom?: number
      left?: number
    }
  | null
  | undefined

export type HotspotLike =
  | {
      x?: number
      y?: number
      width?: number
      height?: number
    }
  | null
  | undefined

export const MIN_ZOOM = 1
export const MAX_ZOOM = 3

const ASSET_REF_RE = /^image-([a-z0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/i
const ASPECT_TOLERANCE = 0.02

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const round6 = (value: number) => Number(value.toFixed(6))
const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

export function parseImageAssetRef(ref: string | undefined): ParsedImageAsset | null {
  if (!ref) return null
  const match = ASSET_REF_RE.exec(ref)
  if (!match) return null
  const [, id, widthRaw, heightRaw, format] = match
  if (!id || !widthRaw || !heightRaw || !format) return null
  const width = Number(widthRaw)
  const height = Number(heightRaw)
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null
  }
  return { id, width, height, format: format.toLowerCase() }
}

export function buildOriginalImageUrl(
  projectId: string,
  dataset: string,
  asset: ParsedImageAsset,
  maxWidth = 1200,
): string {
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${asset.id}-${asset.width}x${asset.height}.${asset.format}?w=${maxWidth}&auto=format`
}

export function maxBoxSize(
  imageAspect: number,
  targetAspect: number,
): { width: number; height: number } {
  if (imageAspect >= targetAspect) {
    return { width: targetAspect / imageAspect, height: 1 }
  }
  return { width: 1, height: imageAspect / targetAspect }
}

export function createBoxFromCenter(
  imageAspect: number,
  targetAspect: number,
  centerX: number,
  centerY: number,
  zoom: number,
): CropBox {
  const safeZoom = clamp(zoom, MIN_ZOOM, MAX_ZOOM)
  const max = maxBoxSize(imageAspect, targetAspect)
  const width = Math.min(1, max.width / safeZoom)
  const height = Math.min(1, max.height / safeZoom)
  const left = clamp(centerX - width / 2, 0, Math.max(0, 1 - width))
  const top = clamp(centerY - height / 2, 0, Math.max(0, 1 - height))
  return { left, top, width, height, zoom: safeZoom }
}

export function initCropBox(
  imageAspect: number,
  targetAspect: number,
  crop?: CropLike,
  hotspot?: HotspotLike,
): CropBox {
  if (
    crop &&
    isFiniteNumber(crop.top) &&
    isFiniteNumber(crop.right) &&
    isFiniteNumber(crop.bottom) &&
    isFiniteNumber(crop.left)
  ) {
    const w = 1 - crop.left - crop.right
    const h = 1 - crop.top - crop.bottom
    if (w > 0.01 && h > 0.01) {
      const pixelAspect = (w / h) * imageAspect
      const diff = Math.abs(pixelAspect - targetAspect) / targetAspect
      if (diff <= ASPECT_TOLERANCE) {
        const max = maxBoxSize(imageAspect, targetAspect)
        const zoom = clamp(max.width / w, MIN_ZOOM, MAX_ZOOM)
        const centerX = crop.left + w / 2
        const centerY = crop.top + h / 2
        return createBoxFromCenter(imageAspect, targetAspect, centerX, centerY, zoom)
      }
    }
  }

  const centerX = hotspot && isFiniteNumber(hotspot.x) ? hotspot.x : 0.5
  const centerY = hotspot && isFiniteNumber(hotspot.y) ? hotspot.y : 0.5
  return createBoxFromCenter(imageAspect, targetAspect, centerX, centerY, MIN_ZOOM)
}

export function moveCropBox(box: CropBox, deltaX: number, deltaY: number): CropBox {
  const left = clamp(box.left + deltaX, 0, Math.max(0, 1 - box.width))
  const top = clamp(box.top + deltaY, 0, Math.max(0, 1 - box.height))
  return { ...box, left, top }
}

export function zoomCropBox(
  box: CropBox,
  imageAspect: number,
  targetAspect: number,
  nextZoom: number,
): CropBox {
  const centerX = box.left + box.width / 2
  const centerY = box.top + box.height / 2
  return createBoxFromCenter(imageAspect, targetAspect, centerX, centerY, nextZoom)
}

export function toSanityCropAndHotspot(box: CropBox): {
  crop: SanityCrop
  hotspot: SanityHotspot
} {
  const left = round6(clamp(box.left, 0, 1))
  const top = round6(clamp(box.top, 0, 1))
  const width = round6(clamp(box.width, 0, 1 - left))
  const height = round6(clamp(box.height, 0, 1 - top))
  const right = round6(clamp(1 - left - width, 0, 1))
  const bottom = round6(clamp(1 - top - height, 0, 1))

  return {
    crop: {
      _type: 'sanity.imageCrop',
      top,
      right,
      bottom,
      left,
    },
    hotspot: {
      _type: 'sanity.imageHotspot',
      x: round6(left + width / 2),
      y: round6(top + height / 2),
      width,
      height,
    },
  }
}
