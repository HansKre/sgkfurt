import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { Images } from 'lucide-react'
import { Breadcrumbs } from '~/components/common/Breadcrumbs'
import { Prose } from '~/components/content/Prose'
import { RegattaFacts } from '~/components/regatta/RegattaFacts'
import { ResultsBoard } from '~/components/regatta/ResultsBoard'
import { Container } from '~/components/ui/Container'
import { LinkButton } from '~/components/ui/LinkButton'
import { formatDate } from '~/lib/date'
import { pageHead, siteUrl } from '~/lib/head'
import { breadcrumbJsonLd, eventJsonLd } from '~/lib/jsonLd'
import { regattaDetailQuery } from '~/queries/content'
import type { REGATTA_DETAIL_QUERY_RESULT } from '~/sanity/sanity.types'

export const Route = createFileRoute('/regatten/$slug')({
  loader: async ({ context, params }) => {
    const regatta = await context.queryClient.query({
      ...regattaDetailQuery(params.slug),
      staleTime: 'static',
    })
    if (!regatta) throw notFound()
    return regatta
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}
    const path = `/regatten/${params.slug}`
    const winner = loaderData.results?.[0]
    return pageHead({
      title: `${loaderData.title} – Ergebnisse`,
      description: winner
        ? `${loaderData.title} am ${formatDate(loaderData.date)}: Sieg für ${winner.crew}. Alle Platzierungen.`
        : `${loaderData.title} am ${formatDate(loaderData.date)} auf dem Baggersee Kirchentellinsfurt.`,
      path,
      jsonLd: [
        eventJsonLd(siteUrl(), { title: loaderData.title, start: loaderData.date, path }),
        breadcrumbJsonLd(siteUrl(), [
          { name: 'Start', path: '/' },
          { name: 'Regatten', path: '/regatten' },
          { name: loaderData.title, path },
        ]),
      ],
    })
  },
  component: RegattaDetailPage,
})

function RegattaDetailPage() {
  const { slug } = Route.useParams()
  const { data: regatta } = useSuspenseQuery(regattaDetailQuery(slug))
  if (!regatta) return null
  return (
    <article data-testid="regatta-detail-page" className="pb-16">
      <header className="bg-white py-10">
        <Container>
          <Breadcrumbs items={[{ label: 'Regatten', to: '/regatten' }]} />
          <h1 className="text-4xl sm:text-5xl">{regatta.title}</h1>
          <time dateTime={regatta.date} className="mt-2 block text-tinte-leise">
            {formatDate(regatta.date)}
          </time>
        </Container>
      </header>
      <Container className="space-y-10 pt-10">
        <RegattaFacts
          participants={regatta.participants}
          boats={regatta.boats}
          trophy={regatta.trophy}
          youthTrophy={regatta.youthTrophy}
        />
        <RegattaResults regatta={regatta} />
        <Prose value={regatta.report} />
        <RegattaGalleryLink regatta={regatta} />
      </Container>
    </article>
  )
}

type SectionProps = {
  regatta: NonNullable<REGATTA_DETAIL_QUERY_RESULT>
}

function RegattaResults({ regatta }: SectionProps) {
  if (!regatta.results || regatta.results.length === 0) return null
  return (
    <section data-testid="regatta-results" aria-labelledby="ergebnisse" className="max-w-3xl">
      <h2 id="ergebnisse" className="mb-4 text-3xl">
        Ergebnisse
      </h2>
      <ResultsBoard results={regatta.results} />
    </section>
  )
}

function RegattaGalleryLink({ regatta }: SectionProps) {
  const gallery = regatta.gallery
  if (!gallery?.slug || !gallery.imageCount) return null
  return (
    <LinkButton to="/galerie/$slug" params={{ slug: gallery.slug }} variant="secondary">
      <Images aria-hidden className="size-5" /> Fotos ansehen ({gallery.imageCount})
    </LinkButton>
  )
}
