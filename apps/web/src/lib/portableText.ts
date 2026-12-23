import type { PortableTextBlock } from '@portabletext/react'
import type { ProjectedImage } from '~/sanity/imageTypes'

type Span = { _key: string; _type: 'span'; text?: string; marks?: string[] }
/** `downloadLink` verweist auf ein Download-Dokument; GROQ löst es zur aktuellen Datei-URL auf. */
type LinkDef = { _key: string; _type: 'link' | 'downloadLink'; href?: string | null }

export type RichTextInput = (
  | {
      _key: string
      _type: 'block'
      children: Span[] | null
      style: string | null
      listItem: 'bullet' | 'number' | null
      level: number | null
      markDefs: LinkDef[] | null
    }
  | ({ _key: string; _type: 'imageWithAlt'; caption: string | null } & ProjectedImage)
)[]

export type RichImageBlock = ProjectedImage & {
  _key: string
  _type: 'imageWithAlt'
  caption: string | null
}

export type RichTextValue = (PortableTextBlock | RichImageBlock)[]

/** Normalisiert GROQ-Nulls in die von @portabletext/react erwartete Form. */
export function toPortableText(input: RichTextInput | null | undefined): RichTextValue {
  if (!input) return []
  return input.map((block) => {
    if (block._type === 'imageWithAlt') return block
    return {
      _key: block._key,
      _type: 'block',
      style: block.style ?? 'normal',
      children: (block.children ?? []).map((span) => ({
        _key: span._key,
        _type: 'span',
        text: span.text ?? '',
        marks: span.marks ?? [],
      })),
      markDefs: block.markDefs ?? [],
      ...(block.listItem ? { listItem: block.listItem, level: block.level ?? 1 } : {}),
    }
  })
}

/** Reiner Text, z. B. als Fallback-Beschreibung. */
export function toPlainText(input: RichTextInput | null | undefined): string {
  if (!input) return ''
  return input
    .flatMap((block) =>
      block._type === 'block'
        ? [(block.children ?? []).map((span) => span.text ?? '').join('')]
        : [],
    )
    .join(' ')
    .trim()
}

const normalize = (text: string) => text.replace(/\s+/g, ' ').replace(/\s*…$/, '').trim()

/** Ob der Text mit dem Kurztext beginnt – dann wäre ein Vorspann doppelt. */
export function startsWithText(input: RichTextInput | null | undefined, text: string): boolean {
  const lead = normalize(text)
  return lead !== '' && normalize(toPlainText(input)).startsWith(lead)
}
