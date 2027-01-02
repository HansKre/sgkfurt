import { ExternalLink, Play, Sailboat, Users } from 'lucide-react'
import { SanityImage } from '~/components/media/SanityImage'
import { cn } from '~/lib/cn'
import { isYouTubeUrl } from '~/lib/youtube'
import { hasAsset } from '~/sanity/imageTypes'
import type { BOATS_QUERY_RESULT } from '~/sanity/sanity.types'

/** Kompaktes 16:9-Vorschaubild bei 1×/2×/3× Pixeldichte (7rem = 112px). */
const VIDEO_THUMB_WIDTHS = [120, 240, 360] as const

type Props = {
  boats: BOATS_QUERY_RESULT
  /** Karten heben sich auf weißem Abschnitt grau ab, sonst weiß. */
  onWhite: boolean
}

export function BoatList({ boats, onWhite }: Props) {
  return (
    <ul data-testid="boat-list" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {boats.map((boat) => (
        <BoatItem key={boat._id} boat={boat} onWhite={onWhite} />
      ))}
    </ul>
  )
}

type ItemProps = {
  boat: BOATS_QUERY_RESULT[number]
  onWhite: boolean
}

function BoatItem({ boat, onWhite }: ItemProps) {
  return (
    <li
      data-testid="boat-item"
      className={cn(
        'flex flex-col overflow-hidden rounded-image ring-1 ring-kiesgrau-dunkel/60',
        onWhite ? 'bg-kiesgrau/50' : 'bg-white',
      )}
    >
      <BoatPhoto photo={boat.photo} />
      <div className="flex flex-1 items-start gap-3 p-5">
        <Sailboat aria-hidden className="mt-1 size-6 shrink-0 text-wassertiefe" />
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-display text-2xl font-semibold text-seegrund">
            {boat.name}
            {boat.count > 1 ? (
              <span className="font-sans text-base font-normal text-tinte-leise">
                {' '}
                · {boat.count}×
              </span>
            ) : null}
          </h3>
          {boat.nickname ? <p className="text-sm text-tinte-leise">„{boat.nickname}“</p> : null}
          <BoatFacts crew={boat.crew} suitableFor={boat.suitableFor} onWhite={onWhite} />
          {boat.description ? <p className="mt-2 text-pretty">{boat.description}</p> : null}
          <BoatVideoLink
            boatName={boat.name}
            videoUrl={boat.videoUrl}
            thumbnail={boat.videoThumbnail}
          />
        </div>
      </div>
    </li>
  )
}

type PhotoProps = {
  photo: BOATS_QUERY_RESULT[number]['photo']
}

function BoatPhoto({ photo }: PhotoProps) {
  if (!hasAsset(photo)) {
    return (
      <div
        data-testid="boat-photo-placeholder"
        aria-hidden
        className="flex aspect-4/3 flex-col items-center justify-center gap-2 bg-linear-to-br from-kiesgrau to-wassertiefe/15 text-tinte-leise"
      >
        <Sailboat className="size-12 text-wassertiefe/45" />
        <span className="text-sm font-medium">Foto folgt</span>
      </div>
    )
  }
  return (
    <div
      data-testid="boat-photo"
      className="flex aspect-4/3 items-center justify-center overflow-hidden bg-seegrund/5"
    >
      <SanityImage
        image={photo}
        fit="contain"
        sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
      />
    </div>
  )
}

type VideoLinkProps = {
  boatName: string
  videoUrl: string | null
  thumbnail: BOATS_QUERY_RESULT[number]['videoThumbnail']
}

function BoatVideoLink({ boatName, videoUrl, thumbnail }: VideoLinkProps) {
  if (!videoUrl || !isYouTubeUrl(videoUrl) || !hasAsset(thumbnail)) return null
  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="boat-video-link"
      aria-label={`Erklärvideo zu ${boatName} auf YouTube ansehen (öffnet in neuem Tab)`}
      className="group -mx-1.5 mt-4 flex min-h-11 items-center gap-3 rounded-control p-1.5 transition-colors hover:bg-kiesgrau/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seegrund"
    >
      <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-control bg-seegrund">
        <SanityImage
          image={thumbnail}
          aspectRatio={16 / 9}
          sizes="7rem"
          widths={VIDEO_THUMB_WIDTHS}
          alt=""
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-seegrund/30 transition-colors group-hover:bg-seegrund/45"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-white/95 text-seegrund shadow-sm">
            <Play className="size-4 translate-x-0.5 fill-current" />
          </span>
        </span>
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold text-signal-dunkel group-hover:underline">
          Erklärvideo
        </span>
        <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-tinte-leise">
          YouTube <ExternalLink aria-hidden className="size-3.5 shrink-0" />
        </span>
      </span>
    </a>
  )
}

type FactsProps = {
  crew: string | null
  suitableFor: string | null
  onWhite: boolean
}

function BoatFacts({ crew, suitableFor, onWhite }: FactsProps) {
  if (!crew && !suitableFor) return null
  return (
    <ul data-testid="boat-facts" className="mt-2 flex flex-wrap gap-2 text-sm">
      {crew ? (
        <li
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold text-seegrund',
            onWhite ? 'bg-white' : 'bg-kiesgrau',
          )}
        >
          <Users aria-hidden className="size-3.5" /> {crew}
        </li>
      ) : null}
      {suitableFor ? (
        <li className="rounded-full bg-wassertiefe px-2.5 py-0.5 font-semibold text-white">
          {suitableFor}
        </li>
      ) : null}
    </ul>
  )
}
