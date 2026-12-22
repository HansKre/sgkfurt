import type { NEWS_LIST_QUERY_RESULT } from '~/sanity/sanity.types'
import { NewsCard } from './NewsCard'

type Props = {
  items: NEWS_LIST_QUERY_RESULT
}

export function NewsGrid({ items }: Props) {
  return (
    <div data-testid="news-grid" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <NewsCard key={item._id} item={item} />
      ))}
    </div>
  )
}
