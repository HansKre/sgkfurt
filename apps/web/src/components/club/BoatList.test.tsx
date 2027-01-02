import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { BOATS_QUERY_RESULT } from '~/sanity/sanity.types'
import { BoatList } from './BoatList'

const baseBoat: BOATS_QUERY_RESULT[number] = {
  _id: 'boat-1',
  name: 'Laser',
  nickname: null,
  count: 2,
  crew: '1 Person',
  suitableFor: 'Fortgeschrittene',
  description: 'Sportliche Einhandjolle.',
  photo: null,
  videoUrl: null,
  videoThumbnail: null,
}

const sampleThumbnail: BOATS_QUERY_RESULT[number]['videoThumbnail'] = {
  asset: { _ref: 'image-abc123def456-800x450-jpg', _type: 'reference' },
  hotspot: null,
  crop: null,
  alt: null,
  lqip: null,
  dimensions: { width: 800, height: 450 },
}

describe('BoatList', () => {
  it('renders the boat photo with 4:3 cover crop when a photo asset is present', () => {
    render(
      <BoatList
        boats={[
          {
            ...baseBoat,
            photo: {
              asset: { _ref: 'image-boat123456-800x600-jpg', _type: 'reference' },
              hotspot: null,
              crop: null,
              alt: 'Laser auf dem Baggersee',
              lqip: null,
              dimensions: { width: 800, height: 600 },
            },
          },
        ]}
        onWhite={false}
      />,
    )
    expect(screen.getByTestId('boat-photo')).toBeInTheDocument()
    const img = screen.getByAltText('Laser auf dem Baggersee')
    expect(img).toHaveClass('object-cover', 'h-full')
    expect(img).not.toHaveClass('object-contain')
    const src = img.getAttribute('src') ?? ''
    expect(src).toContain('fit=crop')
    expect(src).toContain('w=1024')
    expect(src).toContain('h=768')
    expect(img.getAttribute('srcset')).toContain('fit=crop')
    expect(screen.queryByTestId('boat-photo-placeholder')).not.toBeInTheDocument()
  })

  it('applies Sanity studio crop and hotspot to the boat photo', () => {
    render(
      <BoatList
        boats={[
          {
            ...baseBoat,
            photo: {
              asset: { _ref: 'image-boat999-1200x1600-jpg', _type: 'reference' },
              crop: { _type: 'sanity.imageCrop', top: 0.1, bottom: 0.1, left: 0.1, right: 0.1 },
              hotspot: { _type: 'sanity.imageHotspot', x: 0.5, y: 0.25, width: 0.3, height: 0.2 },
              alt: 'Laser im Zuschnitt',
              lqip: null,
              dimensions: { width: 1200, height: 1600 },
            },
          },
        ]}
        onWhite={false}
      />,
    )
    const img = screen.getByAltText('Laser im Zuschnitt')
    const src = img.getAttribute('src') ?? ''
    expect(src).toContain('rect=120,160,960,720')
    expect(src).toContain('fit=crop')
    expect(img.style.objectPosition).toBe('50% 18.75%')
  })

  it('renders the placeholder when no boat photo is present', () => {
    render(<BoatList boats={[baseBoat]} onWhite={false} />)
    expect(screen.queryByTestId('boat-photo')).not.toBeInTheDocument()
    expect(screen.getByTestId('boat-photo-placeholder')).toBeInTheDocument()
    expect(screen.getByText('Foto folgt')).toBeInTheDocument()
  })

  it('renders a YouTube video thumbnail link when URL and thumbnail are present', () => {
    render(
      <BoatList
        boats={[
          {
            ...baseBoat,
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            videoThumbnail: sampleThumbnail,
          },
        ]}
        onWhite={false}
      />,
    )
    const link = screen.getByTestId('boat-video-link')
    expect(link).toHaveAttribute('href', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link).toHaveClass('flex-col')
    expect(link).toHaveTextContent('Erklärvideo')
    expect(link).toHaveTextContent('YouTube')
    const img = screen.getByTestId('sanity-image')
    expect(img).toHaveAttribute(
      'sizes',
      '(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw',
    )
    expect(img.getAttribute('srcset')).toContain('640w')
    expect(img.getAttribute('srcset')).toContain('1024w')
  })

  it('omits the video link when the thumbnail is missing', () => {
    render(
      <BoatList
        boats={[{ ...baseBoat, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }]}
        onWhite={false}
      />,
    )
    expect(screen.queryByTestId('boat-video-link')).not.toBeInTheDocument()
  })

  it('omits the video link when the URL is not a valid YouTube URL', () => {
    render(
      <BoatList
        boats={[
          {
            ...baseBoat,
            videoUrl: 'https://evil.example/video',
            videoThumbnail: sampleThumbnail,
          },
        ]}
        onWhite={false}
      />,
    )
    expect(screen.queryByTestId('boat-video-link')).not.toBeInTheDocument()
  })
})
