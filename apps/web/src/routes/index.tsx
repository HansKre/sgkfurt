import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return <h1 data-testid="home-page">Segelgemeinschaft Kirchentellinsfurt</h1>
}
