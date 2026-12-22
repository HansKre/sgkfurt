import { publicEnv } from '~/env'
import { ogImageUrl } from '~/sanity/image'
import { type ProjectedImage, hasAsset } from '~/sanity/imageTypes'
import { type JsonLd, serializeJsonLd } from './jsonLd'
import { type SeoInput, buildSeo } from './seo'

type PageHeadInput = Omit<SeoInput, 'siteUrl' | 'image' | 'imageAlt'> & {
  image?: ProjectedImage | null
  jsonLd?: JsonLd[]
}

export const siteUrl = () => publicEnv.VITE_SITE_URL

/** Baut `head()` einer Route: Meta-, OG-, Twitter-Tags, Canonical und JSON-LD. */
export function pageHead({ image, jsonLd = [], ...input }: PageHeadInput) {
  const seo = buildSeo({
    ...input,
    siteUrl: siteUrl(),
    image: hasAsset(image) ? ogImageUrl(image) : null,
    imageAlt: image?.alt ?? null,
  })
  return {
    meta: seo.meta,
    links: seo.links,
    scripts: jsonLd.map((data) => ({
      type: 'application/ld+json',
      children: serializeJsonLd(data),
    })),
  }
}
