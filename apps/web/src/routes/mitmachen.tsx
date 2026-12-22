import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { ContactForm } from '~/components/contact/ContactForm'
import { FeeTable } from '~/components/membership/FeeTable'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { REQUEST_TYPES, type RequestType } from '~/lib/contactSchema'
import { pageHead } from '~/lib/head'
import { siteSettingsQuery } from '~/queries/content'

const requestTypeKeys = Object.keys(REQUEST_TYPES) as [RequestType, ...RequestType[]]

const searchSchema = z.object({
  anliegen: z.enum(requestTypeKeys).optional().catch(undefined),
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
      <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_24rem]">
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
