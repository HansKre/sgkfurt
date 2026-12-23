export type Span = { _type: 'span'; _key: string; text: string; marks: string[] }
export type LinkDef = { _type: 'link'; _key: string; href: string }
export type Block = {
  _type: 'block'
  _key: string
  style: 'normal' | 'h2' | 'h3'
  children: Span[]
  markDefs: LinkDef[]
}

/** `sanity dataset import` lädt Assets anhand dieser Kennzeichnung lokal herunter und zu Sanity hoch. */
export type RemoteImage = { _type: string; _sanityAsset: string; alt?: string; _key?: string }
export type RemoteFile = { _type: 'file'; _sanityAsset: string }
export type ContentImage = {
  _type: 'imageWithAlt'
  _key: string
  _sanityAsset: string
  alt: string
}
/** Rich-Text-Inhalt: Textblöcke und eingebettete Bilder. */
export type ContentItem = Block | ContentImage

export type SanityDocument = { _id: string; _type: string } & Record<string, unknown>

export type LegacySource = {
  /** Liefert eine Seite der alten Website, z. B. `regatta.html` oder `Bilder_12.10.2025/index.html`. */
  page: (path: string) => Promise<string>
  baseUrl: string
}
