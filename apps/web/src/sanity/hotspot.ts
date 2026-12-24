import type { ProjectedImage } from './imageTypes'

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const percent = (value: number) => `${Number((clamp(value) * 100).toFixed(2))}%`

/**
 * CSS `object-position` aus dem im Studio gesetzten Bildfokus, damit `object-cover`
 * um den Fokus herum zuschneidet. Der Hotspot bezieht sich aufs Original; ein
 * Studio-Zuschnitt (`crop`) wird herausgerechnet, da die Bild-URL ihn schon anwendet.
 */
export function hotspotPosition(
  image: Pick<ProjectedImage, 'hotspot' | 'crop'>,
): string | undefined {
  const { hotspot, crop } = image
  if (!hotspot) return undefined
  const left = crop?.left ?? 0
  const right = crop?.right ?? 0
  const top = crop?.top ?? 0
  const bottom = crop?.bottom ?? 0
  const width = 1 - left - right
  const height = 1 - top - bottom
  if (width <= 0 || height <= 0) return undefined
  return `${percent((hotspot.x - left) / width)} ${percent((hotspot.y - top) / height)}`
}
