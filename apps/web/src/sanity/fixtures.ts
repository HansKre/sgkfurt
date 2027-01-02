import type { QueryParams } from '@sanity/client'
import {
  ALL_EVENTS_QUERY,
  BOARD_MEMBERS_QUERY,
  BOATS_QUERY,
  DOWNLOADS_QUERY,
  FORM_RECIPIENT_QUERY,
  GALLERY_DETAIL_QUERY,
  GALLERY_LIST_QUERY,
  MEMBER_DOCUMENT_BY_SLUG_QUERY,
  NEWS_COUNT_QUERY,
  NEWS_DETAIL_QUERY,
  NEWS_LIST_QUERY,
  PAGE_QUERY,
  REGATTA_DETAIL_QUERY,
  REGATTA_LIST_QUERY,
  SITEMAP_QUERY,
  SITE_SETTINGS_QUERY,
  UPCOMING_EVENTS_QUERY,
} from './queries'
import type {
  ALL_EVENTS_QUERY_RESULT,
  NEWS_DETAIL_QUERY_RESULT,
  PAGE_QUERY_RESULT,
  REGATTA_DETAIL_QUERY_RESULT,
  SITE_SETTINGS_QUERY_RESULT,
} from './sanity.types'

const block = (key: string, text: string, style: 'normal' | 'h2' | 'h3' = 'normal') => ({
  _key: key,
  _type: 'block' as const,
  children: [{ _key: `${key}-s`, _type: 'span' as const, text, marks: [] }],
  style,
  listItem: null,
  level: null,
  markDefs: [],
})

type FixtureParagraph = NonNullable<
  NonNullable<SITE_SETTINGS_QUERY_RESULT>['recurringEvents']
>[number]

/** Absatz aus Textstücken; `{ text, href }` wird zum Link. */
function fixtureParagraph(
  key: string,
  parts: (string | { text: string; href: string })[],
): FixtureParagraph {
  const markDefs: NonNullable<FixtureParagraph['markDefs']> = []
  const children = parts.map((part, index) => {
    const spanKey = `${key}s${String(index)}`
    if (typeof part === 'string')
      return { _key: spanKey, _type: 'span' as const, text: part, marks: [] }
    const markKey = `${key}m${String(index)}`
    markDefs.push({ _key: markKey, _type: 'link', href: part.href })
    return { _key: spanKey, _type: 'span' as const, text: part.text, marks: [markKey] }
  })
  return {
    _key: key,
    _type: 'block',
    style: 'normal',
    listItem: null,
    level: null,
    children,
    markDefs,
  }
}

const settings: NonNullable<SITE_SETTINGS_QUERY_RESULT> = {
  clubName: 'Segler-Gemeinschaft Kirchentellinsfurt e. V.',
  address: 'Am Baggersee\n72138 Kirchentellinsfurt',
  email: 'vorstand@sgkfurt.de',
  fees: [
    { _key: 'f1', label: 'Ordentliche Mitglieder', annual: 60, admission: 50, note: null },
    { _key: 'f2', label: 'Schüler / Studenten', annual: 30, admission: 25, note: null },
    { _key: 'f3', label: 'Kinder unter 18', annual: 20, admission: 25, note: null },
  ],
  feesNote: 'Beiträge werden jährlich per Lastschrift eingezogen.',
  associations: [
    { _key: 'a1', label: 'Deutschen Segler-Verband', url: 'https://www.dsv.org' },
    { _key: 'a2', label: 'Württembergischen Landessportbund', url: 'https://www.wlsb.de' },
  ],
  bankAccountHolder: 'SGK Kirchentellinsfurt',
  iban: 'DE96611616960263741001',
  bic: 'GENODES1NHB',
  bankName: 'Volksbank Filder',
  // Offline-Fixtures haben keine Sanity-Assets: der Hero zeigt dann nur den Hintergrund.
  heroImage: {
    asset: null,
    hotspot: null,
    crop: null,
    alt: 'Jollen mit gesetzten Segeln auf der Wiese am Baggersee vor dem Absegeln',
    lqip: null,
    dimensions: null,
  },
  description:
    'Segeln auf dem Baggersee Kirchentellinsfurt: Regatten, Kindersegeln, Vereinsboote und Gemeinschaft seit 1969.',
  externalLinks: [
    {
      _key: 'l1',
      label: 'Wetter in Tübingen',
      url: 'https://www.wetteronline.de/wetter/tuebingen',
    },
    {
      _key: 'l2',
      label: 'Pegel Neckar (Kirchentellinsfurt)',
      url: 'https://www.hvz.baden-wuerttemberg.de',
    },
  ],
  mapLinks: [
    { _key: 'm1', label: 'Fischerparkplatz', url: 'https://maps.app.goo.gl/jFhSvuXQpSpGhVR68' },
    {
      _key: 'm2',
      label: 'Offizieller Parkplatz',
      url: 'https://maps.app.goo.gl/a8ugFMN6dACFqeLYA',
    },
    { _key: 'm3', label: 'SGK-Gelände', url: 'https://maps.app.goo.gl/9mnR8akXDiGDyvt9A' },
  ],
  siteMap: {
    url: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"%3E%3Crect width="800" height="600" fill="%23cfe3ec"/%3E%3C/svg%3E',
    alt: 'Lageplan: SGK-Gelände am Baggersee Kirchentellinsfurt zwischen B 27 und Neckar',
    caption: 'Das Vereinsgelände liegt am Baggersee zwischen Kirchentellinsfurt und dem Neckar.',
    dimensions: { width: 800, height: 600 },
  },
  memberCount: 125,
  seasonStatusEnabled: true,
  seasonStatusTitle: null,
  seasonStatusText: null,
  recurringEvents: [
    fixtureParagraph('r1', [
      'Jedes Jahr zu Saisonbeginn und Ende Ansegel- und Absegelregatta, jeweils als Yardstickregatta.',
    ]),
    fixtureParagraph('r2', ['Abendregatta dienstags ab 16:00 Uhr während der Saison.']),
    fixtureParagraph('r3', [
      { text: 'Kindersegeln', href: '/jugend' },
      ' freitags ab 15:30\u00a0Uhr während der Saison (nicht in den Schulferien).',
    ]),
  ],
}

const events: ALL_EVENTS_QUERY_RESULT = [
  ['e1', 'Ansegelregatta', '2027-04-11T08:00:00Z', 'regatta', false, 'Erster Start 11 Uhr'],
  ['e2', 'Arbeitseinsatz: Platzpflege', '2027-03-20T08:00:00Z', 'arbeitseinsatz', false, null],
  ['e3', 'Kinder- und Jugendtraining', '2027-04-16T13:00:00Z', 'training', false, null],
  ['e4', 'Ferienprogramm', '2027-08-02T07:00:00Z', 'sonstiges', false, null],
  ['e5', 'Absegelregatta', '2027-10-17T08:00:00Z', 'regatta', false, 'Erster Start 11 Uhr'],
  ['e6', 'Jahreshauptversammlung', '2027-11-18T18:00:00Z', 'versammlung', false, null],
]
  .map(([id, title, start, category, allDay, note]) => ({
    _id: String(id),
    _updatedAt: '2026-12-01T00:00:00Z',
    title: String(title),
    start: String(start),
    end: null,
    allDay: Boolean(allDay),
    location: 'SGK-Gelände, Baggersee Kirchentellinsfurt',
    category: category as ALL_EVENTS_QUERY_RESULT[number]['category'],
    note: note === null ? null : String(note),
    recurrence:
      id === 'e3'
        ? { frequency: 'weekly' as const, until: '2027-10-15', exceptions: ['2027-05-21'] }
        : null,
  }))
  .sort((a, b) => a.start.localeCompare(b.start))

const regattas: NonNullable<REGATTA_DETAIL_QUERY_RESULT>[] = [
  {
    _id: 'r-absegeln-2025',
    title: 'Absegeln 2025',
    slug: 'absegeln-2025',
    date: '2025-10-12',
    participants: 26,
    boats: 22,
    trophy: 'Arnim Höchst',
    youthTrophy: 'Nicolai Scott',
    results: [
      ['Arnim Höchst', 'Laser Standard'],
      ['Stefan Mangold', 'Laser Standard'],
      ['Nicolai Scott', 'RS Aero 7'],
      ['Arnulf Hämmerle', 'Laser Radial'],
      ['Kai Castner', 'Laser Standard'],
    ].map(([crew, boatClass], index) => ({
      _key: `res${index}`,
      place: index + 1,
      crew: crew ?? '',
      boatClass: boatClass ?? null,
      boatName: null,
    })),
    report: [
      block(
        'b1',
        'Vom Opti bis zum 505er: 26 Teilnehmer auf 22 Booten in 10 Bootsklassen. Nach drei spannenden Wettfahrten gewann Arnim Höchst auf einem Laser Standard.',
      ),
    ],
    gallery: { title: 'Absegeln 2025', slug: 'absegeln-2025', imageCount: 0 },
  },
  {
    _id: 'r-ansegeln-2025',
    title: 'Ansegeln 2025',
    slug: 'ansegeln-2025',
    date: '2025-04-06',
    participants: 16,
    boats: 9,
    trophy: 'Arnim Höchst',
    youthTrophy: null,
    results: [
      { _key: 'a1', place: 1, crew: 'Arnim Höchst', boatClass: 'Laser Standard', boatName: null },
      { _key: 'a2', place: 2, crew: 'Nicolai Scott', boatClass: 'RS Aero 9', boatName: null },
      { _key: 'a3', place: 3, crew: 'Martin Scott', boatClass: 'RS Aero 7', boatName: null },
    ],
    report: null,
    gallery: null,
  },
]

const news: NonNullable<NEWS_DETAIL_QUERY_RESULT>[] = [
  {
    _id: 'n-absegeln-2025',
    title: 'Absegeln 2025: 22 Boote, 10 Klassen',
    slug: 'absegeln-2025',
    publishedAt: '2025-10-14T10:00:00Z',
    excerpt:
      'Vom Opti bis zum 505er: Bei der Absegelregatta waren 26 Teilnehmer auf 22 Booten am Start. Den Jugendpokal ersegelte Nicolai Scott.',
    coverImage: null,
    body: [
      block('n1', 'Nach drei spannenden Wettfahrten gewann Arnim Höchst auf einem Laser Standard.'),
    ],
  },
  {
    _id: 'n-jhv-2025',
    title: 'Jahreshauptversammlung 2025',
    slug: 'jahreshauptversammlung-2025',
    publishedAt: '2025-11-22T10:00:00Z',
    excerpt: 'Am 21.11.2025 wurde der Vorstand neu- bzw. wiedergewählt.',
    coverImage: null,
    body: [
      block(
        'j1',
        'Der Vorstand berichtete über Aktivitäten, Finanzen und die Termine der kommenden Saison.',
      ),
    ],
  },
]

const pages: Record<string, NonNullable<PAGE_QUERY_RESULT>> = {
  verein: {
    _id: 'page-verein',
    title: 'Verein & Revier',
    intro:
      'Die Segler-Gemeinschaft Kirchentellinsfurt wurde 1969 gegründet und hat rund 125 Mitglieder.',
    heroImage: null,
    body: [
      block('v1', 'Der Baggersee', 'h2'),
      block(
        'v2',
        'Der Baggersee ist zwischen 1929 und 1984 durch Kiesabbau entstanden. Er ist rund 1200 m lang, 250 m breit und bis zu 5 m tief. Vom 1. November bis 28. Februar ist das Befahren aus Naturschutzgründen untersagt.',
      ),
    ],
    sections: null,
    seo: null,
  },
  vereinsboote: {
    _id: 'page-vereinsboote',
    title: 'Vereinsboote',
    intro:
      'Für Mitglieder stehen auf dem SGK-Gelände vereinseigene Boote zur Verfügung. Außerdem haben wir einen zugelassenen Trailer, der bei Bedarf geliehen werden kann.',
    heroImage: null,
    body: null,
    sections: null,
    seo: null,
  },
  jugend: {
    _id: 'page-jugend',
    title: 'Jugend & Kindersegeln',
    intro:
      'Während der Saison treffen wir uns jeden Freitag ab 15:30 Uhr (außer in den Schulferien).',
    heroImage: null,
    body: [
      block(
        'k1',
        'Wir treffen uns, um gemeinsam Spaß zu haben und Segeln zu lernen – vom Optimisten bis zum 420er.',
      ),
    ],
    sections: [
      {
        _key: 's1',
        title: 'Ferienprogramm',
        anchor: 'ferienprogramm',
        intro: 'Einmal im Jahr beteiligen wir uns am Kirchentellinsfurter Ferienprogramm.',
        image: null,
        body: null,
      },
    ],
    seo: null,
  },
  spenden: {
    _id: 'page-spenden',
    title: 'Spenden',
    intro: 'Auf Wunsch stellen wir gerne eine Spendenbescheinigung aus.',
    heroImage: null,
    body: null,
    sections: null,
    seo: null,
  },
  impressum: {
    _id: 'page-impressum',
    title: 'Impressum',
    intro: null,
    heroImage: null,
    body: [
      block('i1', 'Segler-Gemeinschaft Kirchentellinsfurt e. V. – vertreten durch den Vorstand.'),
    ],
    sections: null,
    seo: null,
  },
  datenschutz: {
    _id: 'page-datenschutz',
    title: 'Datenschutzerklärung',
    intro: null,
    heroImage: null,
    body: [block('d1', 'Entwurf – wird vom Verein geprüft.')],
    sections: null,
    seo: null,
  },
}

const str = (params: QueryParams, key: string) => {
  const value: unknown = params[key]
  return typeof value === 'string' ? value : null
}

const num = (params: QueryParams, key: string, fallback: number) => {
  const value: unknown = params[key]
  return typeof value === 'number' ? value : fallback
}

type FixtureMap = {
  [Q in keyof SanityQueries]: (params: QueryParams) => SanityQueries[Q]
}

const fixtures: FixtureMap = {
  [SITE_SETTINGS_QUERY]: () => settings,
  [NEWS_LIST_QUERY]: (params) =>
    news.slice(num(params, 'start', 0), num(params, 'end', 12)).map((item) => ({
      _id: item._id,
      title: item.title,
      slug: item.slug,
      publishedAt: item.publishedAt,
      excerpt: item.excerpt,
      coverImage: item.coverImage,
    })),
  [NEWS_COUNT_QUERY]: () => news.length,
  [NEWS_DETAIL_QUERY]: (params) => news.find((item) => item.slug === str(params, 'slug')) ?? null,
  [UPCOMING_EVENTS_QUERY]: (params) =>
    events
      .filter(
        (event) =>
          (event.recurrence?.until ?? '') >= (str(params, 'today') ?? '') ||
          (event.end ?? event.start) >= (str(params, 'now') ?? ''),
      )
      .map((event) => ({
        _id: event._id,
        title: event.title,
        start: event.start,
        end: event.end,
        allDay: event.allDay,
        recurrence: event.recurrence,
        location: event.location,
        category: event.category,
        note: event.note,
      })),
  [ALL_EVENTS_QUERY]: () => events,
  [REGATTA_LIST_QUERY]: () =>
    regattas.map((regatta) => ({
      _id: regatta._id,
      title: regatta.title,
      slug: regatta.slug,
      date: regatta.date,
      participants: regatta.participants,
      boats: regatta.boats,
      trophy: regatta.trophy,
      winner: regatta.results?.[0]
        ? { crew: regatta.results[0].crew, boatClass: regatta.results[0].boatClass }
        : null,
    })),
  [REGATTA_DETAIL_QUERY]: (params) =>
    regattas.find((regatta) => regatta.slug === str(params, 'slug')) ?? null,
  // Wie die Query: Alben ohne Fotos werden nicht gelistet.
  [GALLERY_LIST_QUERY]: () =>
    [
      {
        _id: 'g-absegeln-2025',
        title: 'Absegeln 2025',
        slug: 'absegeln-2025',
        date: '2025-10-12',
        imageCount: 0,
        cover: null,
      },
    ].filter((album) => album.imageCount > 0),
  [GALLERY_DETAIL_QUERY]: (params) =>
    str(params, 'slug') === 'absegeln-2025'
      ? {
          _id: 'g-absegeln-2025',
          title: 'Absegeln 2025',
          slug: 'absegeln-2025',
          date: '2025-10-12',
          images: [],
        }
      : null,
  [BOARD_MEMBERS_QUERY]: () =>
    [
      ['1. Vorstand', 'Georg Denninger', 'vorstand@sgkfurt.de'],
      ['2. Vorstand', 'Dr. Roland Bürkle', '2.vorstand@sgkfurt.de'],
      ['Kassenwart', 'Arnim Höchst', 'finanzen@sgkfurt.de'],
      ['Sport- und Jugendwart', 'Christian Manthey', 'jugend@sgkfurt.de'],
      ['Regattawart', 'Arnulf Hämmerle', 'wettfahrtsleiter@sgkfurt.de'],
      ['Schriftführer', 'Christoph Hebestreit', 'schriftfuehrer@sgkfurt.de'],
    ].map(([role, name, email], index) => ({
      _id: `b${index}`,
      role: role ?? '',
      name: name ?? '',
      email: email ?? null,
      phone: null,
      photo: null,
    })),
  [BOATS_QUERY]: () => [
    {
      _id: 'boat0',
      name: 'RS 400',
      nickname: null,
      count: 1,
      crew: '2 Personen',
      suitableFor: 'Fortgeschrittene',
      description:
        'Sportliche Zweimann-Jolle mit Gennaker – schnell, spritzig und ideal für Regatten.',
      photo: null,
      videoUrl: null,
      videoThumbnail: null,
    },
    {
      _id: 'boat1',
      name: 'RS 100',
      nickname: null,
      count: 1,
      crew: '1 Person',
      suitableFor: 'Fortgeschrittene',
      description:
        'Moderne Einhandjolle mit Gennaker für alle, die allein richtig Fahrt aufnehmen wollen.',
      photo: null,
      videoUrl: null,
      videoThumbnail: null,
    },
    {
      _id: 'boat2',
      name: 'Laser II',
      nickname: null,
      count: 1,
      crew: '2 Personen',
      suitableFor: 'Fortgeschrittene',
      description:
        'Zweimann-Jolle mit Trapez und Spinnaker – der nächste Schritt nach der Ausbildung.',
      photo: null,
      videoUrl: null,
      videoThumbnail: null,
    },
    {
      _id: 'boat3',
      name: '420er',
      nickname: null,
      count: 2,
      crew: '2 Personen',
      suitableFor: 'Jugend',
      description:
        'Klassische Ausbildungs- und Regattajolle mit Fock und Spinnaker, bei Jugendlichen sehr beliebt.',
      photo: null,
      videoUrl: null,
      videoThumbnail: null,
    },
    {
      _id: 'boat4',
      name: 'Youngster',
      nickname: 'Tigerente',
      count: 1,
      crew: '2 Personen',
      suitableFor: 'Einsteiger',
      description: 'Gutmütige, stabile Jolle für die ersten Schläge – auch für Familien geeignet.',
      photo: null,
      videoUrl: null,
      videoThumbnail: null,
    },
    {
      _id: 'boat5',
      name: 'Laser',
      nickname: null,
      count: 3,
      crew: '1 Person',
      suitableFor: 'Fortgeschrittene',
      description:
        'Die weltweit verbreitete olympische Einhandjolle (heute ILCA) – schlicht und sportlich.',
      photo: null,
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      videoThumbnail: null,
    },
    {
      _id: 'boat6',
      name: 'Optimist',
      nickname: null,
      count: 2,
      crew: '1 Person',
      suitableFor: 'Kinder',
      description: 'Das klassische Einsteigerboot für Kinder bis etwa 15 Jahre.',
      photo: null,
      videoUrl: null,
      videoThumbnail: null,
    },
  ],
  [DOWNLOADS_QUERY]: (params) =>
    [
      {
        _id: 'download-bootsinfos',
        title: 'Revierinfos & Bootsnutzung',
        description: 'Wichtige Hinweise zur Nutzung der Vereinsboote am Baggersee.',
        category: 'vereinsboote' as const,
        url: 'https://example.org/revierinfos-bootsnutzung.pdf',
        size: 774927,
        extension: 'pdf',
      },
    ].filter((download) => (str(params, 'category') ?? download.category) === download.category),
  [MEMBER_DOCUMENT_BY_SLUG_QUERY]: (params) =>
    str(params, 'slug') === 'beispiel-mitgliedsantrag'
      ? {
          title: 'Beispiel-Mitgliedsantrag (Dummy)',
          url: 'https://cdn.sanity.io/files/placeholder/production/dummy.pdf',
          originalFilename: 'beispiel-mitgliedsantrag.pdf',
          mimeType: 'application/pdf',
          extension: 'pdf',
          size: 512,
        }
      : null,
  [PAGE_QUERY]: (params) => pages[str(params, 'key') ?? ''] ?? null,
  [SITEMAP_QUERY]: () => ({
    news: news.map((item) => ({ slug: item.slug, _updatedAt: item.publishedAt })),
    regattas: regattas.map((regatta) => ({
      slug: regatta.slug,
      _updatedAt: `${regatta.date}T00:00:00Z`,
    })),
    galleries: [{ slug: 'absegeln-2025', _updatedAt: '2025-10-12T00:00:00Z' }],
  }),
  [FORM_RECIPIENT_QUERY]: () => 'vorstand@sgkfurt.de',
}

export function fixtureFetch<Q extends keyof SanityQueries>(
  query: Q,
  params: QueryParams,
): SanityQueries[Q] {
  return fixtures[query](params)
}
