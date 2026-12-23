import { Maximize2 } from 'lucide-react'
import type { SITE_SETTINGS_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  siteMap: NonNullable<NonNullable<SITE_SETTINGS_QUERY_RESULT>['siteMap']>
}

export function SiteMap({ siteMap }: Props) {
  if (!siteMap.url) return null
  return (
    <figure data-testid="site-map">
      <a
        href={siteMap.url}
        target="_blank"
        rel="noopener"
        className="group relative block max-w-3xl"
      >
        <img
          src={siteMap.url}
          alt={siteMap.alt}
          width={siteMap.dimensions?.width}
          height={siteMap.dimensions?.height}
          loading="lazy"
          className="h-auto w-full rounded-image bg-white ring-1 ring-kiesgrau-dunkel"
        />
        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-seegrund shadow-sm group-hover:bg-white">
          <Maximize2 aria-hidden className="size-4" /> Vergrößern
          <span className="sr-only">(öffnet neues Fenster)</span>
        </span>
      </a>
      {siteMap.caption ? (
        <figcaption className="mt-2 text-sm text-tinte-leise">{siteMap.caption}</figcaption>
      ) : null}
    </figure>
  )
}
