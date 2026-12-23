/** Minimaler HTML-Werkzeugkasten für die handgeschriebenen Seiten der alten Website. */

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  auml: 'ä',
  ouml: 'ö',
  uuml: 'ü',
  Auml: 'Ä',
  Ouml: 'Ö',
  Uuml: 'Ü',
  szlig: 'ß',
  eacute: 'é',
  egrave: 'è',
  aacute: 'á',
  agrave: 'à',
  ccedil: 'ç',
  euro: '€',
  ndash: '–',
  mdash: '—',
  bdquo: '„',
  ldquo: '“',
  rdquo: '”',
  copy: '©',
  reg: '®',
}

/** Dekodiert benannte und numerische Entities, auch ohne abschließendes Semikolon (`&uuml`). */
export function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);?/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);?/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);?/gi, (match, name: string) => {
      const exact = NAMED_ENTITIES[name]
      if (exact) return exact
      // Ohne Semikolon: längstes bekanntes Präfix, z. B. „&uumlr“ → „ür“.
      for (let length = name.length - 1; length >= 2; length--) {
        const entity = NAMED_ENTITIES[name.slice(0, length)]
        if (entity) return entity + name.slice(length)
      }
      return match
    })
}

export function decodeBytes(bytes: Uint8Array): string {
  const utf8 = new TextDecoder('utf-8').decode(bytes)
  return utf8.includes('\uFFFD') ? new TextDecoder('latin1').decode(bytes) : utf8
}

export function collapseWhitespace(text: string): string {
  return text.replace(/[\s\u00a0]+/g, ' ').trim()
}

/** Inhalt der linken Spalte ohne Kopf (Vereinsname, Verbandszeile, Logo). */
export function mainContent(html: string): string {
  const start = html.search(/<div id="left">/i)
  const end = html.search(/<div id="right">/i)
  const body = start >= 0 ? html.slice(start, end > start ? end : undefined) : html
  return body
    .replace(/<div id="left">/i, '')
    .replace(/<h1>[\s\S]*?<\/h1>/i, '')
    .replace(/<small>[\s\S]*?<\/small>/i, '')
    .replace(/<img[^>]*logo\.gif[^>]*>/gi, '')
}

export function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, ' '))
}

/** Zeilen reinen Texts; `<br>`, `<p>`, Überschriften und Listenpunkte trennen Zeilen. */
export function textLines(html: string): string[] {
  return stripTags(
    html
      .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<br\s*\/?>|<\/?p[^>]*>|<\/h\d>|<h\d[^>]*>|<\/li>|<\/tr>/gi, '\n'),
  )
    .split('\n')
    .map(collapseWhitespace)
    .filter(Boolean)
}

export function attribute(tag: string, name: string): string | null {
  const match = new RegExp(`${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag)
  if (!match) return null
  return decodeEntities(match[1] ?? match[2] ?? match[3] ?? '')
}

export type Anchor = { href: string; text: string }

export function anchors(html: string): Anchor[] {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].flatMap(
    ([, attrs = '', inner = '']) => {
      const href = attribute(`<a ${attrs}>`, 'href')
      return href ? [{ href, text: collapseWhitespace(stripTags(inner)) }] : []
    },
  )
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}
