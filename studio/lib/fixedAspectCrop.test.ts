import { describe, expect, it } from 'vitest'
import {
  buildOriginalImageUrl,
  createBoxFromCenter,
  initCropBox,
  moveCropBox,
  parseImageAssetRef,
  toSanityCropAndHotspot,
  zoomCropBox,
} from './fixedAspectCrop'

const TARGET_4_3 = 4 / 3

describe('parseImageAssetRef', () => {
  it('parses valid Sanity image asset refs', () => {
    expect(parseImageAssetRef('image-1bc776fcfa01ab-980x843-png')).toEqual({
      id: '1bc776fcfa01ab',
      width: 980,
      height: 843,
      format: 'png',
    })
  })

  it('returns null for undefined or invalid refs', () => {
    expect(parseImageAssetRef(undefined)).toBeNull()
    expect(parseImageAssetRef('file-abc-pdf')).toBeNull()
    expect(parseImageAssetRef('image-abc-0x800-jpg')).toBeNull()
    expect(parseImageAssetRef('image-abc-800x0-jpg')).toBeNull()
  })
})

describe('buildOriginalImageUrl', () => {
  it('builds a Sanity CDN URL without crop or hotspot parameters', () => {
    const asset = { id: 'abc123', width: 980, height: 843, format: 'png' }
    expect(buildOriginalImageUrl('vosbmvlj', 'production', asset)).toBe(
      'https://cdn.sanity.io/images/vosbmvlj/production/abc123-980x843.png?w=1200&auto=format',
    )
    expect(buildOriginalImageUrl('vosbmvlj', 'production', asset, 800)).toBe(
      'https://cdn.sanity.io/images/vosbmvlj/production/abc123-980x843.png?w=800&auto=format',
    )
  })
})

describe('initCropBox', () => {
  it('initializes the 420er (980x843) from its hotspot when crop is full frame', () => {
    const aspect = 980 / 843
    const box = initCropBox(
      aspect,
      TARGET_4_3,
      { top: 0, right: 0, bottom: 0, left: 0 },
      { x: 0.5, y: 0.464, width: 0.85, height: 0.85 },
    )
    expect(box.zoom).toBe(1)
    expect(box.width).toBeCloseTo(1, 5)
    expect(box.height).toBeCloseTo(735 / 843, 5)
    expect(box.left).toBeCloseTo(0, 5)
    expect(box.top).toBeCloseTo(24 / 843, 2)
  })

  it('centers a 4:3 window on wide panoramas (2400x1000)', () => {
    const box = initCropBox(2400 / 1000, TARGET_4_3)
    expect(box.zoom).toBe(1)
    expect(box.height).toBeCloseTo(1, 5)
    expect(box.width).toBeCloseTo(TARGET_4_3 / 2.4, 5)
    expect(box.left).toBeCloseTo((1 - box.width) / 2, 5)
    expect(box.top).toBe(0)
  })

  it('centers a 4:3 window on tall portraits (1000x2000)', () => {
    const box = initCropBox(1000 / 2000, TARGET_4_3)
    expect(box.zoom).toBe(1)
    expect(box.width).toBeCloseTo(1, 5)
    expect(box.height).toBeCloseTo(0.5 / TARGET_4_3, 5)
    expect(box.left).toBe(0)
    expect(box.top).toBeCloseTo((1 - box.height) / 2, 5)
  })

  it('restores an existing zoomed 4:3 crop accurately', () => {
    const aspect = 1600 / 1200
    const existing = { left: 0.1, right: 0.4, top: 0.2, bottom: 0.3 }
    const box = initCropBox(aspect, TARGET_4_3, existing)
    expect(box.zoom).toBeCloseTo(2, 5)
    expect(box.width).toBeCloseTo(0.5, 5)
    expect(box.height).toBeCloseTo(0.5, 5)
    expect(box.left).toBeCloseTo(0.1, 5)
    expect(box.top).toBeCloseTo(0.2, 5)
  })

  it('resets a non-4:3 portrait strip crop to zoom=1 centered on hotspot', () => {
    const aspect = 980 / 843
    const oldBadCrop = { top: 0, bottom: 0, left: 0.3, right: 0.32 }
    const hotspot = { x: 0.49, y: 0.4, width: 0.38, height: 1 }
    const box = initCropBox(aspect, TARGET_4_3, oldBadCrop, hotspot)
    expect(box.zoom).toBe(1)
    expect(box.width).toBeCloseTo(1, 5)
    expect(box.height).toBeCloseTo(735 / 843, 5)
    expect(box.top).toBeCloseTo(0, 5)
  })
})

describe('moveCropBox', () => {
  it('clamps movement cleanly within [0, 1] at all four edges', () => {
    const box = createBoxFromCenter(1600 / 1200, TARGET_4_3, 0.5, 0.5, 2)
    expect(moveCropBox(box, -1, -1)).toMatchObject({ left: 0, top: 0 })
    expect(moveCropBox(box, 1, 1)).toMatchObject({ left: 0.5, top: 0.5 })
    expect(moveCropBox(box, 0.1, -0.1)).toMatchObject({ left: 0.35, top: 0.15 })
  })
})

describe('zoomCropBox', () => {
  it('zooms around the current center and clamps when zooming out near an edge', () => {
    const aspect = 1600 / 1200
    const initial = createBoxFromCenter(aspect, TARGET_4_3, 0.25, 0.25, 2)
    const zoomedIn = zoomCropBox(initial, aspect, TARGET_4_3, 2.5)
    expect(zoomedIn.left + zoomedIn.width / 2).toBeCloseTo(0.25, 5)
    expect(zoomedIn.top + zoomedIn.height / 2).toBeCloseTo(0.25, 5)

    const zoomedOut = zoomCropBox(initial, aspect, TARGET_4_3, 1.2)
    expect(zoomedOut.left).toBe(0)
    expect(zoomedOut.top).toBe(0)
    expect(zoomedOut.width).toBeCloseTo(1 / 1.2, 5)
    expect(zoomedOut.height).toBeCloseTo(1 / 1.2, 5)
  })
})

describe('toSanityCropAndHotspot', () => {
  it('outputs valid Sanity crop and centered hotspot preserving the 4:3 pixel aspect ratio', () => {
    const aspect = 980 / 843
    const box = createBoxFromCenter(aspect, TARGET_4_3, 0.5, 0.464, 1)
    const { crop, hotspot } = toSanityCropAndHotspot(box)

    expect(crop._type).toBe('sanity.imageCrop')
    expect(hotspot._type).toBe('sanity.imageHotspot')
    expect(crop.left).toBe(0)
    expect(crop.right).toBe(0)
    expect(crop.top + crop.bottom + hotspot.height).toBeCloseTo(1, 5)
    expect(hotspot.x).toBeCloseTo(crop.left + hotspot.width / 2, 5)
    expect(hotspot.y).toBeCloseTo(crop.top + hotspot.height / 2, 5)

    const w = 1 - crop.left - crop.right
    const h = 1 - crop.top - crop.bottom
    expect((w / h) * aspect).toBeCloseTo(TARGET_4_3, 4)
  })
})
