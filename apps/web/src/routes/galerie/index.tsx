import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '~/components/common/EmptyState'
import { AlbumGrid } from '~/components/gallery/AlbumGrid'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead } from '~/lib/head'
import { galleryListQuery } from '~/queries/content'

export const Route = createFileRoute('/galerie/')({
  loader: ({ context }) =>
    context.queryClient.query({ ...galleryListQuery(), staleTime: 'static' }),
  head: ({ loaderData }) =>
    pageHead({
      title: 'Galerie',
      description: 'Fotos von Regatten, Kindersegeln und Vereinsleben am Baggersee.',
      path: '/galerie',
      image: loaderData?.[0]?.cover,
    }),
  component: GalleryListPage,
})

function GalleryListPage() {
  const { data: albums } = useSuspenseQuery(galleryListQuery())
  return (
    <div data-testid="gallery-list-page">
      <PageHeader title="Galerie" intro="Bilder aus über zehn Jahren am Baggersee." />
      <Container className="py-12">
        {albums.length > 0 ? (
          <AlbumGrid albums={albums} />
        ) : (
          <EmptyState message="Noch keine Galerien vorhanden." />
        )}
      </Container>
    </div>
  )
}
