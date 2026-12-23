import type { ReactNode } from 'react'
import { Container } from './Container'

type Props = {
  title: string | null | undefined
  intro?: string | null
  children?: ReactNode
}

export function PageHeader({ title, intro, children }: Props) {
  return (
    <header
      data-testid="page-header"
      className="border-b border-kiesgrau-dunkel bg-white py-10 sm:py-14"
    >
      <Container>
        {children}
        {title ? <h1 className="text-4xl sm:text-5xl">{title}</h1> : null}
        {intro ? <p className="mt-4 max-w-prose text-lg text-tinte-leise">{intro}</p> : null}
      </Container>
    </header>
  )
}
