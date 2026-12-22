import { Container } from '~/components/ui/Container'
import { LinkButton } from '~/components/ui/LinkButton'

export function NotFound() {
  return (
    <Container className="py-20">
      <div data-testid="not-found" className="max-w-prose">
        <p className="font-display text-7xl font-bold text-startflagge">404</p>
        <h1 className="mt-2 text-4xl">Hier ist kein Wasser.</h1>
        <p className="mt-4 text-lg">
          Diese Seite gibt es nicht (mehr). Vielleicht wurde sie beim Umzug der Website verschoben.
        </p>
        <LinkButton to="/" className="mt-8">
          Zur Startseite
        </LinkButton>
      </div>
    </Container>
  )
}
