import { createFileRoute } from '@tanstack/react-router'
import { BoardMemberCard } from '~/components/club/BoardMemberCard'
import { IbanCard } from '~/components/donation/IbanCard'
import { EventList } from '~/components/events/EventList'
import { Checkbox } from '~/components/form/Checkbox'
import { TextField } from '~/components/form/TextField'
import { Wordmark } from '~/components/layout/Wordmark'
import { FeeTable } from '~/components/membership/FeeTable'
import { ResultsBoard } from '~/components/regatta/ResultsBoard'
import { ColorSwatches } from '~/components/styleguide/ColorSwatches'
import { StyleguideBlock } from '~/components/styleguide/StyleguideBlock'
import { TypeScale } from '~/components/styleguide/TypeScale'
import { Button } from '~/components/ui/Button'
import { Container } from '~/components/ui/Container'
import { LinkButton } from '~/components/ui/LinkButton'
import { PageHeader } from '~/components/ui/PageHeader'
import { TextLink } from '~/components/ui/TextLink'
import { pageHead } from '~/lib/head'

const noop = () => undefined

export const Route = createFileRoute('/styleguide')({
  head: () => pageHead({ title: 'Styleguide', path: '/styleguide', noindex: true }),
  component: StyleguidePage,
})

function StyleguidePage() {
  return (
    <div data-testid="styleguide-page">
      <PageHeader
        title="Styleguide"
        intro="Design-System „Baggersee-Regatta“ – Farben, Schrift, Komponenten."
      />
      <Container className="space-y-12 py-12">
        <StyleguideBlock title="Wortmarke">
          <p className="text-4xl">
            <Wordmark />
          </p>
        </StyleguideBlock>
        <StyleguideBlock title="Farben">
          <ColorSwatches />
        </StyleguideBlock>
        <StyleguideBlock title="Typografie">
          <TypeScale />
        </StyleguideBlock>
        <StyleguideBlock title="Buttons & Links">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primär</Button>
            <Button variant="secondary">Sekundär</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Deaktiviert</Button>
            <LinkButton to="/termine">Link-Button</LinkButton>
            <TextLink to="/regatten">Textlink</TextLink>
          </div>
        </StyleguideBlock>
        <StyleguideBlock title="Ergebnistafel">
          <div className="max-w-2xl">
            <ResultsBoard
              results={[
                {
                  _key: '1',
                  place: 1,
                  crew: 'Arnim Höchst',
                  boatClass: 'Laser Standard',
                  boatName: null,
                },
                {
                  _key: '2',
                  place: 2,
                  crew: 'Stefan Mangold',
                  boatClass: 'Laser Standard',
                  boatName: null,
                },
                {
                  _key: '3',
                  place: 3,
                  crew: 'Nicolai Scott',
                  boatClass: 'RS Aero 7',
                  boatName: null,
                },
                {
                  _key: '4',
                  place: 4,
                  crew: 'Arnulf Hämmerle',
                  boatClass: 'Laser Radial',
                  boatName: null,
                },
              ]}
            />
          </div>
        </StyleguideBlock>
        <StyleguideBlock title="Termine">
          <EventList
            events={[
              {
                _id: 'e1',
                title: 'Ansegelregatta',
                start: '2027-04-11T08:00:00Z',
                end: null,
                allDay: false,
                recurrence: null,
                location: 'Baggersee Kirchentellinsfurt',
                category: 'regatta',
                note: 'Erster Start 11 Uhr',
              },
            ]}
          />
        </StyleguideBlock>
        <StyleguideBlock title="Beiträge, Spendenkonto, Vorstand">
          <div className="grid gap-6 lg:grid-cols-2">
            <FeeTable
              fees={[
                {
                  _key: 'a',
                  label: 'Ordentliche Mitglieder',
                  annual: 60,
                  admission: 50,
                  note: null,
                },
                { _key: 'b', label: 'Kinder unter 18', annual: 20, admission: 25, note: null },
              ]}
            />
            <IbanCard
              holder="SGK Kirchentellinsfurt"
              iban="DE96611616960263741001"
              bic="GENODES1NHB"
              bankName="Volksbank Filder"
            />
          </div>
          <ul className="max-w-md">
            <BoardMemberCard
              member={{
                _id: 'b',
                role: 'Regattawart',
                name: 'Max Mustermann',
                email: 'regatta@example.org',
                phone: null,
                photo: null,
              }}
            />
          </ul>
        </StyleguideBlock>
        <StyleguideBlock title="Formular">
          <div className="max-w-md space-y-5">
            <TextField
              id="sg-name"
              name="name"
              label="Name"
              required
              value=""
              onChange={noop}
              onBlur={noop}
            />
            <TextField
              id="sg-mail"
              name="email"
              label="E-Mail"
              value="nope"
              onChange={noop}
              onBlur={noop}
              error="Bitte gib eine gültige E-Mail-Adresse an."
            />
            <Checkbox id="sg-check" name="check" checked onChange={noop} onBlur={noop}>
              Einverstanden
            </Checkbox>
          </div>
        </StyleguideBlock>
      </Container>
    </div>
  )
}
