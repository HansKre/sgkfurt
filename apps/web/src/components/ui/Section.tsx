import type { ReactNode } from 'react'
import { cn } from '~/lib/cn'
import { Container } from './Container'

export type SectionTone = 'plain' | 'white' | 'navy'

/** Abwechselnde Hinterlegung: gerade Positionen schlicht, ungerade weiß. */
export const alternatingTone = (index: number): SectionTone => (index % 2 === 0 ? 'plain' : 'white')

type Props = {
  title?: string
  titleId?: string
  action?: ReactNode
  children: ReactNode
  tone?: SectionTone
  className?: string
}

const toneClasses = {
  plain: '',
  white: 'bg-white',
  navy: 'bg-seegrund text-white [&_h2]:text-wimpel',
} as const

export function Section({ title, titleId, action, children, tone = 'plain', className }: Props) {
  return (
    <section
      data-testid="section"
      aria-labelledby={title ? titleId : undefined}
      className={cn('py-12 sm:py-16', toneClasses[tone], className)}
    >
      <Container>
        {title ? <SectionHeader title={title} titleId={titleId} action={action} /> : null}
        {children}
      </Container>
    </section>
  )
}

type HeaderProps = {
  title: string
  titleId?: string
  action?: ReactNode
}

function SectionHeader({ title, titleId, action }: HeaderProps) {
  return (
    <div
      data-testid="section-header"
      className="mb-6 flex flex-wrap items-baseline justify-between gap-4"
    >
      <h2 id={titleId} className="text-2xl sm:text-3xl">
        {title}
      </h2>
      {action}
    </div>
  )
}
