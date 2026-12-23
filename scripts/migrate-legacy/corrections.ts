import type { SanityDocument } from './types.ts'

/**
 * Tipp- und Rechtschreibfehler der alten Seite, korrigiert beim Übernehmen. Ersetzt wird
 * wörtlich in allen Texten, nicht in IDs, Slugs, Links oder Asset-Adressen.
 */
export const CORRECTIONS: readonly (readonly [string | RegExp, string])[] = [
  // Verein & Revier
  ['Zur Zeit hat er', 'Zurzeit hat er'],
  [/(Mitglied im Deutschen Segler-Verband und Württembergischen Landessportbund)$/, '$1.'],
  [/^(Unser Segelrevier ist der Baggersee in Kirchentellinsfurt)$/, '$1.'],
  ['Kirchentellinsfurter Baggersee:', 'Kirchentellinsfurter Baggersees:'],
  ['Sönbuch', 'Schönbuch'],
  ['fällt er den engen Talraum', 'füllt er den engen Talraum'],
  [
    'rund 1200m lang lang und 250m breit und bis zu 5m tief',
    'rund 1200 m lang, 250 m breit und bis zu 5 m tief',
  ],
  ['einschliesslich 28. Februaur', 'einschließlich 28. Februar'],
  ['am See in sind', 'am See sind'],
  // Jugend & Ferienprogramm
  ['Wann wo, und wer ?', 'Wann, wo und wer?'],
  ['der Segler Gemeinschaft Kirchentellinsfurt', 'der Segler-Gemeinschaft Kirchentellinsfurt'],
  ['zusammen mit Kinder und Jugendlichen', 'zusammen mit Kindern und Jugendlichen'],
  ['Intereßierte Kinder Jugendliche', 'Interessierte Kinder und Jugendliche'],
  [/Interesse\?,\s*Kontakt/, 'Interesse? Kontakt'],
  [
    'schau doch einfach Freitags mal vorbei oder sendet eine Mail',
    'schau doch einfach freitags mal vorbei oder schick eine Mail',
  ],
  ['Email: ', 'E-Mail: '],
  ["auf's Wasser", 'aufs Wasser'],
  ['müßen', 'müssen'],
  ['Alterklaße', 'Altersklasse'],
  [
    'vom "Optimisten" bis zum "420er",der wie die großen "richtigen" Schiffe',
    'vom „Optimisten“ bis zum „420er“, der wie die großen „richtigen“ Schiffe',
  ],
  [
    'Meistens ist der Wind uns gut gewillt, so daß',
    'Meistens ist uns der Wind wohlgesinnt, sodass',
  ],
  ['geübt werden...', 'geübt werden …'],
  ['Kirchentellinfurt', 'Kirchentellinsfurt'],
  // Neuigkeiten
  ['vom Opti bis zum 505er - Bei', 'vom Opti bis zum 505er: Bei'],
  ['Vom Opti bis zum 505er - Bei', 'Vom Opti bis zum 505er: Bei'],
  ['Bootklassen', 'Bootsklassen'],
  ['ein spürbare', 'eine spürbare'],
  ['ILCA7 / Laser Standard', 'ILCA 7 / Laser Standard.'],
  [/^ zur Veranstaltung$/, ' zur Veranstaltung.'],
  [/^hier im Flyer$/, 'hier im Flyer.'],
  ['15.November', '15. November'],
  ['bereichtete', 'berichtete'],
  ['Trotzdem es bei', 'Obwohl es bei'],
  ['Hämmerle Alles Gute', 'Hämmerle alles Gute'],
  ['eine Interaktive Karte', 'eine interaktive Karte'],
  ['Christof Hebestreit', 'Christoph Hebestreit'],
  // Termine
  ['Gemarkungsputzede', 'Gemarkungsputzete'],
  ['Kinder- und Jugendtraining', 'Kinder- und Jugendtrainings'],
  ['Bootscheck und einlagern', 'Bootscheck und Einlagern'],
  [/^Auswintern, Bootscheck$/, 'Auswintern und Bootscheck'],
  ['Schluchsee WE ', 'Schluchsee-Wochenende '],
  ['Segelkurs für unerfahrene', 'Segelkurs für Unerfahrene'],
  ['südl. Stp mit Schotter auffüllen', 'Südlichen Stellplatz mit Schotter auffüllen'],
  // Vorstand, Impressum, Spenden
  ['Sport-und Jugendwart', 'Sport- und Jugendwart'],
  ['Amtsgerichts Tübingen', 'Amtsgericht Tübingen'],
  ['eine Spendenbescheinigung', 'eine Spendenbescheinigung.'],
  // Namen und Bootsklassen in Ergebnislisten (eindeutige Schreibfehler)
  ['Jonas Srondel', 'Jonas Sprondel'],
  ['Steven Chrurch', 'Steven Church'],
  ['Christiam Heyming', 'Christian Heyming'],
  ['Christan Manthey', 'Christian Manthey'],
  ['Christian Mantey', 'Christian Manthey'],
  ['Georg Deininger', 'Georg Denninger'],
  ['Achim Siedler', 'Achim Sieder'],
  ['Achim Waltzer', 'Achim Walzer'],
  ['Phillipp Hämmerle', 'Philipp Hämmerle'],
  ['Martin, Hiam + Nicolai Scott', 'Martin, Liam + Nicolai Scott'],
  ['Guiliana und Lian Scott', 'Giuliana und Liam Scott'],
  ['Guiliana', 'Giuliana'],
  ['Philip Bretflug / Leo Hammel', 'Philip Breitling / Leo Lammel'],
  ['Jhinjer, Baljinder Singh', 'Baljinder Singh Jhinjer'],
  ['Jona (J) Otto (J)', 'Jona (J), Otto (J)'],
  [/^Vaurian$/, 'Vaurien'],
]

/** Felder mit technischen Werten, die nie korrigiert werden. */
const SKIP_KEYS = new Set(['_id', '_type', '_key', '_ref', '_sanityAsset', 'href', 'url', 'slug'])

export function correctText(text: string): string {
  return CORRECTIONS.reduce(
    (result, [pattern, replacement]) =>
      typeof pattern === 'string'
        ? result.replaceAll(pattern, replacement)
        : result.replace(pattern, replacement),
    text,
  )
}

function correctValue(value: unknown): unknown {
  if (typeof value === 'string') return correctText(value)
  if (Array.isArray(value)) return value.map(correctValue)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        SKIP_KEYS.has(key) ? entry : correctValue(entry),
      ]),
    )
  }
  return value
}

export function correctDocument(document: SanityDocument): SanityDocument {
  return { ...document, ...(correctValue(document) as Record<string, unknown>) }
}
