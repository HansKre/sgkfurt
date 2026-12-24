import { describe, expect, it } from 'vitest'
import { hotspotPosition } from './hotspot'

const hotspot = (x: number, y: number) =>
  ({ _type: 'sanity.imageHotspot', x, y, width: 0.3, height: 0.3 }) as const

const crop = (top: number, right: number, bottom: number, left: number) =>
  ({ _type: 'sanity.imageCrop', top, right, bottom, left }) as const

describe('hotspotPosition', () => {
  it('returns undefined without hotspot', () => {
    expect(hotspotPosition({ hotspot: null, crop: null })).toBeUndefined()
  })

  it('maps hotspot to percentages', () => {
    expect(hotspotPosition({ hotspot: hotspot(0.3, 0.65) })).toBe('30% 65%')
  })

  it('accounts for the studio crop', () => {
    expect(hotspotPosition({ hotspot: hotspot(0.5, 0.5), crop: crop(0, 0, 0.5, 0.5) })).toBe(
      '0% 100%',
    )
    expect(hotspotPosition({ hotspot: hotspot(0.6, 0.4), crop: crop(0.2, 0.2, 0.2, 0.2) })).toBe(
      '66.67% 33.33%',
    )
  })

  it('clamps out-of-range values and rejects degenerate crops', () => {
    expect(hotspotPosition({ hotspot: hotspot(0.1, 0.5), crop: crop(0, 0, 0, 0.2) })).toBe('0% 50%')
    expect(
      hotspotPosition({ hotspot: hotspot(0.5, 0.5), crop: crop(0, 0.5, 0, 0.5) }),
    ).toBeUndefined()
  })
})
