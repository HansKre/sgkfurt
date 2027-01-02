import { defineQuery } from 'groq'

const imageFields = /* groq */ `
  asset,
  hotspot,
  crop,
  alt,
  "lqip": asset->metadata.lqip,
  "dimensions": asset->metadata.dimensions{width, height}
`

const richTextFields = /* groq */ `
  _key,
  _type,
  _type == "block" => {
    children, style, listItem, level,
    markDefs[]{
      _key,
      _type,
      _type == "link" => {href},
      _type == "downloadLink" => {"href": download->file.asset->url}
    }
  },
  _type == "imageWithAlt" => {${imageFields}, caption}
`

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    clubName,
    address,
    email,
    fees[]{_key, label, annual, admission, note},
    feesNote,
    associations[]{_key, label, url},
    bankAccountHolder,
    iban,
    bic,
    bankName,
    heroImage{${imageFields}},
    description,
    externalLinks[]{_key, label, url},
    mapLinks[]{_key, label, url},
    siteMap{"url": asset->url, alt, caption, "dimensions": asset->metadata.dimensions{width, height}},
    memberCount,
    seasonStatusEnabled,
    seasonStatusTitle,
    seasonStatusText,
    recurringEvents[]{${richTextFields}}
  }
`)

export const NEWS_LIST_QUERY = defineQuery(`
  *[_type == "news" && defined(slug.current)] | order(publishedAt desc) [$start...$end]{
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    coverImage{${imageFields}}
  }
`)

export const NEWS_COUNT_QUERY = defineQuery(`count(*[_type == "news" && defined(slug.current)])`)

export const NEWS_DETAIL_QUERY = defineQuery(`
  *[_type == "news" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    coverImage{${imageFields}},
    body[]{${richTextFields}}
  }
`)

export const UPCOMING_EVENTS_QUERY = defineQuery(`
  *[_type == "event" && (recurrence.until >= $today || coalesce(end, start) >= $now)] | order(start asc){
    _id,
    title,
    start,
    end,
    allDay,
    recurrence,
    location,
    category,
    note
  }
`)

export const ALL_EVENTS_QUERY = defineQuery(`
  *[_type == "event"] | order(start asc){
    _id,
    _updatedAt,
    title,
    start,
    end,
    allDay,
    recurrence,
    location,
    category,
    note
  }
`)

export const REGATTA_LIST_QUERY = defineQuery(`
  *[_type == "regatta" && defined(slug.current)] | order(date desc){
    _id,
    title,
    "slug": slug.current,
    date,
    participants,
    boats,
    trophy,
    "winner": results[place == 1][0]{crew, boatClass}
  }
`)

export const REGATTA_DETAIL_QUERY = defineQuery(`
  *[_type == "regatta" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    date,
    participants,
    boats,
    trophy,
    youthTrophy,
    results[] | order(place asc){_key, place, crew, boatClass, boatName},
    report[]{${richTextFields}},
    gallery->{title, "slug": slug.current, "imageCount": count(images)}
  }
`)

export const GALLERY_LIST_QUERY = defineQuery(`
  *[_type == "gallery" && defined(slug.current) && count(images) > 0] | order(date desc){
    _id,
    title,
    "slug": slug.current,
    date,
    "imageCount": count(images),
    "cover": coalesce(coverImage, images[0]){${imageFields}}
  }
`)

export const GALLERY_DETAIL_QUERY = defineQuery(`
  *[_type == "gallery" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    date,
    images[]{_key, ${imageFields}}
  }
`)

export const BOARD_MEMBERS_QUERY = defineQuery(`
  *[_type == "boardMember"] | order(order asc){
    _id,
    role,
    name,
    email,
    phone,
    photo{${imageFields}}
  }
`)

export const BOATS_QUERY = defineQuery(`
  *[_type == "boat"] | order(order asc){
    _id,
    name,
    nickname,
    count,
    crew,
    suitableFor,
    description,
    photo{${imageFields}},
    videoUrl,
    videoThumbnail{${imageFields}}
  }
`)

export const MEMBER_DOCUMENT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "memberDocument" && slug.current == $slug][0]{
    title,
    "url": file.asset->url,
    "originalFilename": file.asset->originalFilename,
    "mimeType": file.asset->mimeType,
    "extension": file.asset->extension,
    "size": file.asset->size
  }
`)

export const DOWNLOADS_QUERY = defineQuery(`
  *[_type == "download" && ($category == null || category == $category)] | order(title asc){
    _id,
    title,
    description,
    category,
    "url": file.asset->url,
    "size": file.asset->size,
    "extension": file.asset->extension
  }
`)

export const PAGE_QUERY = defineQuery(`
  *[_type == "page" && key == $key][0]{
    _id,
    title,
    intro,
    heroImage{${imageFields}},
    body[]{${richTextFields}},
    sections[]{
      _key,
      title,
      "anchor": anchor.current,
      intro,
      image{${imageFields}},
      body[]{${richTextFields}}
    },
    seo{description}
  }
`)

export const SITEMAP_QUERY = defineQuery(`{
  "news": *[_type == "news" && defined(slug.current)]{"slug": slug.current, _updatedAt},
  "regattas": *[_type == "regatta" && defined(slug.current)]{"slug": slug.current, _updatedAt},
  "galleries": *[_type == "gallery" && defined(slug.current)]{"slug": slug.current, _updatedAt}
}`)

export const FORM_RECIPIENT_QUERY = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0].formRecipient`,
)
