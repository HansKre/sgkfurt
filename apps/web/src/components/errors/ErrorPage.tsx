import { type ErrorComponentProps, useRouter } from '@tanstack/react-router'
import { Button } from '~/components/ui/Button'
import { Container } from '~/components/ui/Container'

export function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()
  return (
    <Container className="py-20">
      <div data-testid="error-page" role="alert" className="max-w-prose">
        <h1 className="text-4xl">Da ist etwas gekentert.</h1>
        <p className="mt-4 text-lg">
          Die Seite konnte gerade nicht geladen werden. Bitte versuche es gleich noch einmal.
        </p>
        <Button
          className="mt-8"
          onClick={() => {
            reset()
            void router.invalidate()
          }}
        >
          Erneut versuchen
        </Button>
      </div>
    </Container>
  )
}
