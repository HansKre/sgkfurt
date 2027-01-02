import { ContactForm } from '~/components/contact/ContactForm'
import { FeeTable } from '~/components/membership/FeeTable'
import { Section, type SectionTone } from '~/components/ui/Section'
import type { RequestType } from '~/lib/requestTypes'
import type { SITE_SETTINGS_QUERY_RESULT } from '~/sanity/sanity.types'

type Fee = NonNullable<NonNullable<SITE_SETTINGS_QUERY_RESULT>['fees']>[number]

type Props = {
  tone: SectionTone
  initialType?: RequestType
  fees: Fee[]
  feesNote?: string | null
}

export function MembershipSection({ tone, initialType, fees, feesNote }: Props) {
  return (
    <Section title="Mitglied werden" titleId="mitglied-werden" tone={tone}>
      <p className="mb-8 max-w-prose text-lg text-tinte-leise">
        Ob Mitgliedschaft, Schnuppersegeln oder eine Frage: Schreib uns, wir melden uns.
      </p>
      <div
        data-testid="membership-section"
        className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_24rem]"
      >
        <div aria-labelledby="anfrage">
          <h3 id="anfrage" className="mb-6 text-2xl sm:text-3xl">
            Anfrage & Mitgliedsantrag
          </h3>
          <ContactForm key={initialType ?? 'default'} initialType={initialType} />
        </div>
        {fees.length > 0 ? (
          <div aria-labelledby="beitraege" className="lg:sticky lg:top-6 lg:self-start">
            <h3 id="beitraege" className="mb-6 text-2xl sm:text-3xl">
              Beiträge
            </h3>
            <FeeTable fees={fees} note={feesNote} onWhite={tone === 'white'} />
          </div>
        ) : null}
      </div>
    </Section>
  )
}
