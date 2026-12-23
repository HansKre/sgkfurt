import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { Breadcrumbs } from '~/components/common/Breadcrumbs'
import { Prose } from '~/components/content/Prose'
import { SanityImage } from '~/components/media/SanityImage'
import { Container } from '~/components/ui/Container'
import { formatDate } from '~/lib/date'
import { pageHead, siteUrl } from '~/lib/head'
import { articleJsonLd, breadcrumbJsonLd } from '~/lib/jsonLd'
import { startsWithText } from '~/lib/portableText'
import { newsDetailQuery } from '~/queries/content'
import { ogImageUrl } from '~/sanity/image'
import { hasAsset } from '~/sanity/imageTypes'
import type { NEWS_DETAIL_QUERY_RESULT } from '~/sanity/sanity.types'

export const Route = createFileRoute('/neuigkeiten/$slug')({
  loader: async ({ context, params }) => {
    const post = await context.queryClient.query({
      ...newsDetailQuery(params.slug),
      staleTime: 'static',
    })
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}
    const path = `/neuigkeiten/${params.slug}`
    return pageHead({
      title: loaderData.title,
      description: loaderData.excerpt,
      path,
      image: loaderData.coverImage,
      type: 'article',
      publishedTime: loaderData.publishedAt,
      jsonLd: [
        articleJsonLd(siteUrl(), {
          title: loaderData.title,
          description: loaderData.excerpt,
          path,
          publishedAt: loaderData.publishedAt,
          image: hasAsset(loaderData.coverImage) ? ogImageUrl(loaderData.coverImage) : null,
        }),
        breadcrumbJsonLd(siteUrl(), [
          { name: 'Start', path: '/' },
          { name: 'Neuigkeiten', path: '/neuigkeiten' },
          { name: loaderData.title, path },
        ]),
      ],
    })
  },
  component: NewsDetailPage,
})

function NewsDetailPage() {
  const { slug } = Route.useParams()
  const { data: post } = useSuspenseQuery(newsDetailQuery(slug))
  if (!post) return null
  return (
    <article data-testid="news-detail-page" className="bg-white pb-16">
      <Container className="pt-10">
        <Breadcrumbs items={[{ label: 'Neuigkeiten', to: '/neuigkeiten' }]} />
        <h1 className="max-w-prose text-4xl sm:text-5xl">{post.title}</h1>
        <time dateTime={post.publishedAt} className="mt-3 block text-tinte-leise">
          {formatDate(post.publishedAt)}
        </time>
      </Container>
      <NewsCover post={post} />
      <Container>
        {startsWithText(post.body, post.excerpt) ? null : (
          <p className="mb-6 max-w-prose text-lg font-semibold">{post.excerpt}</p>
        )}
        <Prose value={post.body} />
      </Container>
    </article>
  )
}

type CoverProps = {
  post: NonNullable<NEWS_DETAIL_QUERY_RESULT>
}

function NewsCover({ post }: CoverProps) {
  if (!post.coverImage?.asset) return <div className="h-8" />
  return (
    <Container className="my-8">
      <SanityImage
        image={post.coverImage}
        sizes="(min-width: 1152px) 72rem, 100vw"
        priority
        className="max-h-[70vh] rounded-image"
      />
    </Container>
  )
}
