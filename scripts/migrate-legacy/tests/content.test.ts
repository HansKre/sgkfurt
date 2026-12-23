import { describe, expect, it } from 'vitest'
import { parseBoard } from '../parsers/board.ts'
import { parseBoats } from '../parsers/boats.ts'
import { parseDownloads } from '../parsers/downloads.ts'
import { ensureUniqueSlugs, parseGallery, parseGalleryLabels } from '../parsers/galleries.ts'
import { excerptFor, parseNews, youthTrophyFor } from '../parsers/news.ts'
import { correctDocument } from '../corrections.ts'
import { parseDonationAccount } from '../parsers/pages.ts'
import { createLinkMapper } from '../links.ts'

const page = (body: string) => `<div id="left"><h1>SGK</h1>${body}</div><div id="right"></div>`
const BASE = 'https://www.sgkfurt.de'

describe('parseBoard', () => {
  it('reads roles, transliterated e-mails and phone numbers', () => {
    expect(
      parseBoard(
        page(`1. Vorstand: Georg Denninger vorstand@sgkfurt.de<br>Tel. 0157 71956054<br>
        Schriftführer: Christoph Hebestreit schriftführer@sgkfurt.de`),
      ),
    ).toEqual([
      {
        role: '1. Vorstand',
        name: 'Georg Denninger',
        email: 'vorstand@sgkfurt.de',
        phone: '0157 71956054',
        order: 10,
      },
      {
        role: 'Schriftführer',
        name: 'Christoph Hebestreit',
        email: 'schriftfuehrer@sgkfurt.de',
        phone: null,
        order: 20,
      },
    ])
  })
})

describe('parseBoats', () => {
  it('reads counts and nicknames', () => {
    expect(
      parseBoats(
        page('<b>Vereinsboote</b><br>- 420er (2 Stück)<br>- Youngster (die tigerente)<br>Ende'),
      ),
    ).toEqual([
      { name: '420er', nickname: null, count: 2, order: 10 },
      { name: 'Youngster', nickname: 'Tigerente', count: 1, order: 20 },
    ])
  })
})

describe('galleries', () => {
  it('builds absolute image urls and titles from the overview label', () => {
    const labels = parseGalleryLabels(
      '<a href="Bilder_03.08.2015/index.html" class="rmenu_link">Ferienprogramm<br />03.08.2015<br /></a>',
    )
    const gallery = parseGallery(
      'Bilder_03.08.2015',
      page(
        '<a href="images/P1.JPG"><img></a><a href="images/P1.JPG">x</a><a href="images/P2.jpg">y</a>',
      ),
      BASE,
      labels.get('Bilder_03.08.2015'),
    )
    expect(gallery).toEqual({
      folder: 'Bilder_03.08.2015',
      title: 'Ferienprogramm 2015',
      slug: 'ferienprogramm-2015',
      date: '2015-08-03',
      imageUrls: [
        `${BASE}/Bilder_03.08.2015/images/P1.JPG`,
        `${BASE}/Bilder_03.08.2015/images/P2.jpg`,
      ],
    })
  })

  it('disambiguates duplicate slugs with the date', () => {
    const base = { folder: '', title: 'Bilder 2015', slug: 'bilder-2015', imageUrls: [] }
    expect(
      ensureUniqueSlugs([
        { ...base, date: '2015-04-19' },
        { ...base, date: '2015-10-11' },
      ]).map((gallery) => gallery.slug),
    ).toEqual(['bilder-2015-04-19', 'bilder-2015-10-11'])
  })
})

describe('createLinkMapper', () => {
  const mapLink = createLinkMapper(BASE, new Map([['Bilder_12.10.2025', 'absegeln-2025']]))

  it('maps legacy pages, galleries and pdfs to new routes', () => {
    expect(mapLink('regatta.html')).toBe('/regatten')
    expect(mapLink('Bilder_12.10.2025')).toBe('/galerie/absegeln-2025')
    expect(mapLink('Bilder_1.1.2000/index.html')).toBe('/galerie')
    expect(mapLink('schnuppersegeln.pdf')).toBe('/jugend')
  })

  it('keeps external and mail links, trimming stray quotes', () => {
    expect(mapLink('https://blauwassergeschichten.de/die-reise/"')).toBe(
      'https://blauwassergeschichten.de/die-reise/',
    )
    expect(mapLink('mailto:vorstand@sgkfurt.de')).toBe('mailto:vorstand@sgkfurt.de')
  })
})

describe('parseNews', () => {
  it('dates paragraphs from text, known regattas or by estimate', () => {
    const news = parseNews(
      page(`<p><h3>Hallo Segler,</h3>
        <p>unsere Absegelregatta wurde am 18. Oktober erfolgreich abgeschlossen, hier das Ergebnis.</p>
        <p>mit etwas Verspätung hier die Ergebnisse des Ansegelns, das Stefan Mangold gewann.</p>
        <p>am 21.11.2025 fand die Jahreshauptversammlung statt. Bei den Wahlen wurden gewählt.</p>`),
      (href) => href,
      new Date('2026-12-01T00:00:00Z'),
      new Map([['Ansegeln 2026', '2026-04-19']]),
    )
    expect(news.map(({ title, publishedAt }) => [title, publishedAt.slice(0, 10)])).toEqual([
      ['Absegeln 2026', '2026-10-18'],
      ['Ansegeln 2026', '2026-04-19'],
      ['Jahreshauptversammlung 2025', '2025-11-21'],
    ])
  })
})

describe('parseDownloads', () => {
  it('collects linked pdfs once', () => {
    const html = page(
      '<a href="Aufbauanleitung_Laser_V2.pdf">hier</a><a href=schnuppersegeln.pdf>Flyer</a>',
    )
    expect(
      parseDownloads([
        { html, url: `${BASE}/a.html` },
        { html, url: `${BASE}/b.html` },
      ]),
    ).toEqual([
      {
        title: 'Aufbauanleitung Laser',
        url: `${BASE}/Aufbauanleitung_Laser_V2.pdf`,
        category: 'anleitung',
      },
      { title: 'Flyer Schnuppersegeln', url: `${BASE}/schnuppersegeln.pdf`, category: 'jugend' },
    ])
  })
})

describe('parseDonationAccount', () => {
  it('reads holder, iban, bic and bank', () => {
    expect(
      parseDonationAccount(
        page(
          '<b>Kontoinhaber:</b> SGK Kirchentellinsfurt<br><b>IBAN:</b> DE96 6116 1696 0263 7410 01<br><b>Bank:</b> Bank Volksbank Filder <b>BIC:</b> GENODES1NHB',
        ),
      ),
    ).toEqual({
      holder: 'SGK Kirchentellinsfurt',
      iban: 'DE96611616960263741001',
      bic: 'GENODES1NHB',
      bankName: 'Volksbank Filder',
    })
  })
})

describe('news texts', () => {
  it('builds excerpts from whole sentences and ignores ordinal dots', () => {
    const text =
      'am 21.11.2025 fand die Jahreshauptversammlung statt. Bei den Wahlen wurden gewählt: 1. Vorstand: Georg Denninger 2. Vorstand: Roland Bürkle Sport- und Jugendwart: Christian Manthey Regattawart: Arnulf Hämmerle Kassier: Arnim Höchst'
    expect(excerptFor(text)).toBe('Am 21.11.2025 fand die Jahreshauptversammlung statt.')
    expect(excerptFor('Kurz und gut.')).toBe('Kurz und gut.')
  })

  it('finds the youth trophy winner', () => {
    expect(youthTrophyFor('Der Jugendpokal ging an Otto Schäufele. Er hat')).toBe('Otto Schäufele')
    expect(youthTrophyFor('den Jugendpokal konnte sich Nicolai Scott auf einer RS Aero')).toBe(
      'Nicolai Scott',
    )
  })
})

describe('corrections', () => {
  it('fixes typos in texts but not in ids, slugs or links', () => {
    const doc = correctDocument({
      _id: 'legacy-x-bootklassen',
      _type: 'news',
      slug: { _type: 'slug', current: 'bootklassen' },
      title: '10 Bootklassen',
      body: [{ markDefs: [{ href: '/Bootklassen' }], children: [{ text: 'Vaurian' }] }],
    })
    expect(doc).toMatchObject({
      _id: 'legacy-x-bootklassen',
      slug: { current: 'bootklassen' },
      title: '10 Bootsklassen',
      body: [{ markDefs: [{ href: '/Bootklassen' }], children: [{ text: 'Vaurien' }] }],
    })
  })
})
