import { SanityImage } from '~/components/media/SanityImage'
import type { PAGE_QUERY_RESULT } from '~/sanity/sanity.types'
import { Prose } from './Prose'

type Props = {
  page: PAGE_QUERY_RESULT
}

/** Pflegbarer Seiteninhalt aus dem CMS (Titelbild + Fließtext). */
export function CmsPageBody({ page }: Props) {
  if (!page) return null
  return (
    <div data-testid="cms-page-body" className="space-y-8">
      {page.heroImage?.asset ? (
        <SanityImage
          image={page.heroImage}
          sizes="(min-width: 1152px) 72rem, 100vw"
          aspectRatio={16 / 7}
          priority
          className="rounded-image"
        />
      ) : null}
      <Prose value={page.body} />
    </div>
  )
}
