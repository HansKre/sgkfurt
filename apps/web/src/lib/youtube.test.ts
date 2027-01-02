import { describe, expect, it } from 'vitest'
import { isYouTubeUrl } from './youtube'

describe('isYouTubeUrl', () => {
  it.each([
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtube.com/watch?v=dQw4w9WgXcQ&t=30',
    'https://m.youtube.com/watch?v=abcDEF_1234',
    'https://youtu.be/dQw4w9WgXcQ',
    'https://www.youtube.com/shorts/abcDEF12345',
    'https://www.youtube.com/embed/abcDEF12345',
    'https://www.youtube-nocookie.com/embed/abcDEF12345',
    'https://www.youtube.com/live/abcDEF12345',
  ])('accepts valid YouTube URL: %s', (url) => {
    expect(isYouTubeUrl(url)).toBe(true)
  })

  it.each([
    '',
    'not-a-url',
    'http://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'javascript:alert(1)',
    'https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ',
    'https://www.youtube.com/watch',
    'https://www.youtube.com/watch?v=123',
    'https://youtu.be/',
    'https://vimeo.com/123456789',
    'https://www.youtube.com/channel/UC123456',
  ])('rejects invalid or non-YouTube URL: %s', (url) => {
    expect(isYouTubeUrl(url)).toBe(false)
  })
})
