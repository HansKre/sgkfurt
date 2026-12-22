import { Link } from '@tanstack/react-router'
import { SanityImage } from '~/components/media/SanityImage'
import { formatDate } from '~/lib/date'
import type { NEWS_LIST_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  item: NEWS_LIST_QUERY_RESULT[number]
}

export function NewsCard({ item }: Props) {
  return (
    <article
      data-testid="news-card"
      className="group relative flex flex-col overflow-hidden rounded-image bg-white shadow-sm"
    >
      <NewsCardImage item={item} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <time dateTime={item.publishedAt} className="text-sm text-tinte-leise">
          {formatDate(item.publishedAt)}
        </time>
        <h3 className="text-xl">
          <Link
            to="/neuigkeiten/$slug"
            params={{ slug: item.slug }}
            className="group-hover:underline after:absolute after:inset-0"
          >
            {item.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-tinte-leise">{item.excerpt}</p>
      </div>
    </article>
  )
}

function NewsCardImage({ item }: Props) {
  if (!item.coverImage?.asset) {
    return <div data-testid="news-card-placeholder" className="aspect-3/2 bg-wassertiefe" />
  }
  return (
    <SanityImage
      image={item.coverImage}
      aspectRatio={3 / 2}
      sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
    />
  )
}
