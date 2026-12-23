import { nextKey } from './blocks.ts'
import { slugify } from './html.ts'
import type { LegacyBoardMember } from './parsers/board.ts'
import type { LegacyBoat } from './parsers/boats.ts'
import type { LegacyDownload } from './parsers/downloads.ts'
import type { LegacyEvent } from './parsers/events.ts'
import type { LegacyGallery } from './parsers/galleries.ts'
import type { LegacyNews } from './parsers/news.ts'
import type { DonationAccount } from './parsers/pages.ts'
import type { LegacyRegatta } from './parsers/regattas.ts'
import type { ContentItem, SanityDocument } from './types.ts'

/** Deterministische IDs: erneuter Import überschreibt statt zu duplizieren. */
const id = (type: string, key: string) => `legacy-${type}-${slugify(key)}`

const slug = (current: string) => ({ _type: 'slug', current })

const remoteImage = (url: string, alt: string, type = 'image') => ({
  _type: type,
  _key: nextKey('img'),
  _sanityAsset: `image@${url}`,
  alt,
})

export function galleryDocument(gallery: LegacyGallery): SanityDocument {
  const [first] = gallery.imageUrls
  return {
    _id: id('gallery', gallery.slug),
    _type: 'gallery',
    title: gallery.title,
    slug: slug(gallery.slug),
    date: gallery.date,
    ...(first
      ? {
          coverImage: {
            _type: 'imageWithAlt',
            _sanityAsset: `image@${first}`,
            alt: `${gallery.title} am Baggersee Kirchentellinsfurt`,
          },
        }
      : {}),
    images: gallery.imageUrls.map((url, index) =>
      remoteImage(url, `${gallery.title}, Foto ${index + 1}`),
    ),
  }
}

export function regattaDocument(
  regatta: LegacyRegatta,
  gallerySlugs: Set<string>,
  youthTrophyFromNews: string | null = null,
): SanityDocument {
  // Der Wanderpokal wird beim Absegeln vergeben.
  const winner = regatta.title.startsWith('Absegeln')
    ? regatta.results.find((result) => result.place === 1)
    : undefined
  return {
    _id: id('regatta', regatta.slug),
    _type: 'regatta',
    title: regatta.title,
    slug: slug(regatta.slug),
    date: regatta.date,
    boats: regatta.results.length,
    trophy: winner?.crew ?? null,
    youthTrophy: regatta.youthTrophy ?? youthTrophyFromNews,
    results: regatta.results.map((result) => ({
      _type: 'regattaResult',
      _key: nextKey('r'),
      ...result,
    })),
    ...(gallerySlugs.has(regatta.slug)
      ? { gallery: { _type: 'reference', _ref: id('gallery', regatta.slug) } }
      : {}),
  }
}

export function newsDocument(news: LegacyNews): SanityDocument {
  return {
    _id: id('news', news.slug),
    _type: 'news',
    title: news.title,
    slug: slug(news.slug),
    publishedAt: news.publishedAt,
    excerpt: news.excerpt,
    body: news.body,
  }
}

export function eventDocument(event: LegacyEvent): SanityDocument {
  return {
    _id: id('event', event.id),
    _type: 'event',
    title: event.title,
    start: event.start,
    end: event.end,
    allDay: event.allDay,
    location: event.location,
    category: event.category,
    note: event.note,
  }
}

export function boardMemberDocument(member: LegacyBoardMember): SanityDocument {
  return { _id: id('board', member.role), _type: 'boardMember', ...member }
}

export function boatDocument(boat: LegacyBoat): SanityDocument {
  return { _id: id('boat', boat.name), _type: 'boat', ...boat }
}

export function downloadDocument(download: LegacyDownload): SanityDocument {
  return {
    _id: id('download', download.title),
    _type: 'download',
    title: download.title,
    category: download.category,
    file: { _type: 'file', _sanityAsset: `file@${download.url}` },
  }
}

type PageInput = { key: string; title: string; intro?: string; body: ContentItem[] }

export function pageDocument({ key, title, intro, body }: PageInput): SanityDocument {
  // IDs wie in der Studio-Struktur (`page-<key>`), damit die fixierten Einträge greifen.
  return { _id: `page-${key}`, _type: 'page', key, title, intro: intro ?? null, body }
}

export function siteSettingsDocument(
  account: DonationAccount,
  externalLinks: { label: string; url: string }[],
): SanityDocument {
  return {
    _id: 'siteSettings',
    _type: 'siteSettings',
    clubName: 'Segler-Gemeinschaft Kirchentellinsfurt e. V.',
    email: 'vorstand@sgkfurt.de',
    formRecipient: 'vorstand@sgkfurt.de',
    description:
      'Segeln auf dem Baggersee Kirchentellinsfurt: Regatten, Kindersegeln, Vereinsboote und Gemeinschaft seit 1969.',
    fees: [
      {
        _type: 'feeRow',
        _key: 'ordentlich',
        label: 'Ordentliche Mitglieder',
        annual: 60,
        admission: 50,
      },
      {
        _type: 'feeRow',
        _key: 'ermaessigt',
        label: 'Schüler / Studenten',
        annual: 30,
        admission: 25,
      },
      { _type: 'feeRow', _key: 'kinder', label: 'Kinder unter 18', annual: 20, admission: 25 },
    ],
    associations: [
      {
        _type: 'socialLink',
        _key: 'dsv',
        label: 'Deutschen Segler-Verband',
        url: 'https://www.dsv.org',
      },
      {
        _type: 'socialLink',
        _key: 'wlsb',
        label: 'Württembergischen Landessportbund',
        url: 'https://www.wlsb.de',
      },
    ],
    bankAccountHolder: account.holder,
    iban: account.iban,
    bic: account.bic,
    bankName: account.bankName,
    externalLinks: externalLinks.map((link) => ({
      _type: 'socialLink',
      _key: nextKey('x'),
      ...link,
    })),
  }
}
