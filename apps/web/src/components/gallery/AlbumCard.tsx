import { Link } from '@tanstack/react-router'
import { SanityImage } from '~/components/media/SanityImage'
import type { GALLERY_LIST_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  album: GALLERY_LIST_QUERY_RESULT[number]
}

export function AlbumCard({ album }: Props) {
  return (
    <article data-testid="album-card" className="group relative">
      <div className="overflow-hidden rounded-image bg-wassertiefe">
        <SanityImage
          image={album.cover}
          aspectRatio={4 / 3}
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-3 text-xl">
        <Link
          to="/galerie/$slug"
          params={{ slug: album.slug }}
          className="group-hover:underline after:absolute after:inset-0"
        >
          {album.title}
        </Link>
      </h3>
      <p className="text-sm text-tinte-leise">
        {new Date(album.date).getFullYear()} · {album.imageCount ?? 0} Fotos
      </p>
    </article>
  )
}
