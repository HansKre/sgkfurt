import { Wordmark } from '~/components/layout/Wordmark'
import { SanityImage } from '~/components/media/SanityImage'
import { Container } from '~/components/ui/Container'
import { LinkButton } from '~/components/ui/LinkButton'
import type { ProjectedImage } from '~/sanity/imageTypes'

type Props = {
  image: ProjectedImage | null | undefined
  description: string
}

export function Hero({ image, description }: Props) {
  return (
    <section data-testid="hero" className="relative isolate overflow-hidden bg-seegrund">
      <HeroImage image={image} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-seegrund/90 via-seegrund/30 to-transparent"
      />
      <Container className="flex min-h-[70svh] flex-col justify-end pt-40 pb-10 sm:pb-14">
        <div className="max-w-3xl rounded-image bg-white/95 p-6 shadow-lg sm:p-8">
          <h1 className="text-3xl hyphens-manual min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
            <Wordmark />
          </h1>
          <p className="mt-4 max-w-prose text-lg">{description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton to="/mitmachen">Mitsegeln</LinkButton>
            <LinkButton to="/termine" variant="secondary">
              Termine
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  )
}

type HeroImageProps = {
  image: ProjectedImage | null | undefined
}

function HeroImage({ image }: HeroImageProps) {
  if (image?.asset) {
    return (
      <SanityImage
        image={image}
        sizes="100vw"
        priority
        className="absolute inset-0 -z-20 h-full object-cover"
      />
    )
  }
  return (
    <img
      data-testid="hero-fallback-image"
      src="/hero.jpg"
      alt="Jollen mit gesetzten Segeln auf der Wiese am Baggersee vor dem Absegeln"
      width={1024}
      height={768}
      fetchPriority="high"
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    />
  )
}
