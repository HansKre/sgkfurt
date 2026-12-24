import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { Breadcrumbs } from '~/components/common/Breadcrumbs'
import { EmptyState } from '~/components/common/EmptyState'
import { type GalleryPhoto, PhotoGrid } from '~/components/gallery/PhotoGrid'
import { PhotoLightbox } from '~/components/gallery/PhotoLightbox'
import { Container } from '~/components/ui/Container'
import { formatDate } from '~/lib/date'
import { pageHead, siteUrl } from '~/lib/head'
import { breadcrumbJsonLd, imageGalleryJsonLd } from '~/lib/jsonLd'
import { galleryDetailQuery } from '~/queries/content'
import { urlFor } from '~/sanity/image'
import { hasAsset } from '~/sanity/imageTypes'
import type { GALLERY_DETAIL_QUERY_RESULT } from '~/sanity/sanity.types'

const MAX_JSON_LD_IMAGES = 20

function toPhotos(gallery: NonNullable<GALLERY_DETAIL_QUERY_RESULT>): GalleryPhoto[] {
  return (gallery.images ?? []).filter(hasAsset)
}

export const Route = createFileRoute('/galerie/$slug')({
  loader: async ({ context, params }) => {
    const gallery = await context.queryClient.query({
      ...galleryDetailQuery(params.slug),
      staleTime: 'static',
    })
    if (!gallery) throw notFound()
    return gallery
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}
    const path = `/galerie/${params.slug}`
    const photos = toPhotos(loaderData)
    return pageHead({
      title: loaderData.title,
      description: `${photos.length} Fotos: ${loaderData.title} (${formatDate(loaderData.date)}) – Segler-Gemeinschaft Kirchentellinsfurt.`,
      path,
      image: photos[0],
      jsonLd: [
        imageGalleryJsonLd(siteUrl(), {
          title: loaderData.title,
          path,
          date: loaderData.date,
          images: photos
            .slice(0, MAX_JSON_LD_IMAGES)
            .map((photo) => urlFor(photo).width(1200).url()),
        }),
        breadcrumbJsonLd(siteUrl(), [
          { name: 'Start', path: '/' },
          { name: 'Galerie', path: '/galerie' },
          { name: loaderData.title, path },
        ]),
      ],
    })
  },
  component: GalleryDetailPage,
})

function GalleryDetailPage() {
  const { slug } = Route.useParams()
  const { data: gallery } = useSuspenseQuery(galleryDetailQuery(slug))
  if (!gallery) return null
  const photos = toPhotos(gallery)
  return (
    <div data-testid="gallery-detail-page" className="pb-16">
      <header className="bg-white py-10">
        <Container>
          <Breadcrumbs items={[{ label: 'Galerie', to: '/galerie' }]} />
          <h1 className="text-4xl sm:text-5xl">{gallery.title}</h1>
          <p className="mt-2 text-tinte-leise">
            <time dateTime={gallery.date}>{formatDate(gallery.date)}</time> · {photos.length} Fotos
          </p>
        </Container>
      </header>
      <Container className="pt-8">
        {photos.length > 0 ? (
          <PhotoGrid photos={photos} title={gallery.title} />
        ) : (
          <EmptyState message="Diese Galerie enthält noch keine Fotos." />
        )}
      </Container>
      <PhotoLightbox photos={photos} downloadName={slug} />
    </div>
  )
}
