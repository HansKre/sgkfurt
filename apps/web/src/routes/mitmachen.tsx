import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod/mini'
import { ContactForm } from '~/components/contact/ContactForm'
import { FeeTable } from '~/components/membership/FeeTable'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { REQUEST_TYPE_KEYS } from '~/lib/requestTypes'
import { pageHead } from '~/lib/head'
import { siteSettingsQuery } from '~/queries/content'

const searchSchema = z.object({
  anliegen: z.catch(z.optional(z.enum(REQUEST_TYPE_KEYS)), undefined),
})

export const Route = createFileRoute('/mitmachen')({
  validateSearch: searchSchema,
  loader: ({ context }) =>
    context.queryClient.query({ ...siteSettingsQuery(), staleTime: 'static' }),
  head: () =>
    pageHead({
      title: 'Mitmachen',
      description:
        'Mitglied werden, Schnuppersegeln anfragen oder einfach Fragen stellen – Beiträge und Antrag online.',
      path: '/mitmachen',
    }),
  component: JoinPage,
})

function JoinPage() {
  const { anliegen } = Route.useSearch()
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  const fees = settings?.fees ?? []
  return (
    <div data-testid="join-page">
      <PageHeader
        title="Mitmachen"
        intro="Ob Mitgliedschaft, Schnuppersegeln oder eine Frage: Schreib uns, wir melden uns."
      />
      <Container className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-[1fr_24rem]">
        <section aria-labelledby="anfrage">
          <h2 id="anfrage" className="mb-6 text-3xl">
            Anfrage & Mitgliedsantrag
          </h2>
          <ContactForm initialType={anliegen} />
        </section>
        {fees.length > 0 ? (
          <section aria-labelledby="beitraege" className="lg:sticky lg:top-6 lg:self-start">
            <h2 id="beitraege" className="mb-6 text-3xl">
              Beiträge
            </h2>
            <FeeTable fees={fees} note={settings?.feesNote} />
          </section>
        ) : null}
      </Container>
    </div>
  )
}
