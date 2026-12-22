import { collapseWhitespace, decodeEntities, attribute } from './html.ts'
import type { Block, LinkDef, Span } from './types.ts'

export type LinkMapper = (href: string) => string

let keyCounter = 0
export const nextKey = (prefix = 'k') => `${prefix}${(keyCounter++).toString(36)}`
export const resetKeys = () => {
  keyCounter = 0
}

function inlineToSpans(
  html: string,
  mapLink: LinkMapper,
): { children: Span[]; markDefs: LinkDef[] } {
  const children: Span[] = []
  const markDefs: LinkDef[] = []
  const pattern = /<a\b([^>]*)>([\s\S]*?)<\/a>|<(b|strong)>([\s\S]*?)<\/\3>/gi
  let cursor = 0
  const pushText = (raw: string, marks: string[]) => {
    const text = decodeEntities(raw.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ''))
      .replace(/[ \t\r\u00a0]+/g, ' ')
      .replace(/ *\n */g, '\n')
    if (text.trim()) children.push({ _type: 'span', _key: nextKey('s'), text, marks })
  }
  for (const match of html.matchAll(pattern)) {
    pushText(html.slice(cursor, match.index), [])
    if (match[1] !== undefined) {
      const href = attribute(`<a ${match[1]}>`, 'href')
      if (href) {
        const key = nextKey('l')
        markDefs.push({ _type: 'link', _key: key, href: mapLink(href) })
        pushText(match[2] ?? '', [key])
      } else {
        pushText(match[2] ?? '', [])
      }
    } else {
      pushText(match[4] ?? '', ['strong'])
    }
    cursor = match.index + match[0].length
  }
  pushText(html.slice(cursor), [])

  // Ränder säubern
  const first = children[0]
  if (first) first.text = first.text.trimStart()
  const last = children.at(-1)
  if (last) last.text = last.text.trimEnd()
  return { children: children.filter((span) => span.text !== ''), markDefs }
}

/** Zerlegt HTML in Absätze/Überschriften und erzeugt Portable-Text-Blöcke. */
export function htmlToBlocks(html: string, mapLink: LinkMapper = (href) => href): Block[] {
  const cleaned = html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/<\/?(div|span|font|center|table|tbody|tr|td|small)[^>]*>/gi, ' ')
  const segments = cleaned.split(
    /(<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>)|<\/?p[^>]*>|(?:<br\s*\/?>\s*){2,}/i,
  )
  const blocks: Block[] = []
  for (const segment of segments) {
    if (!segment) continue
    const heading = /^<h([1-4])[^>]*>([\s\S]*?)<\/h\1>$/i.exec(segment.trim())
    const style = heading
      ? heading[1] === '4'
        ? 'h3'
        : heading[1] === '3'
          ? 'h3'
          : 'h2'
      : 'normal'
    const content = heading ? (heading[2] ?? '') : segment
    if (!collapseWhitespace(decodeEntities(content.replace(/<[^>]+>/g, ' ')))) continue
    const { children, markDefs } = inlineToSpans(content, mapLink)
    if (children.length === 0) continue
    blocks.push({ _type: 'block', _key: nextKey('b'), style, children, markDefs })
  }
  return blocks
}

export function textBlock(text: string, style: Block['style'] = 'normal'): Block {
  return {
    _type: 'block',
    _key: nextKey('b'),
    style,
    children: [{ _type: 'span', _key: nextKey('s'), text, marks: [] }],
    markDefs: [],
  }
}
