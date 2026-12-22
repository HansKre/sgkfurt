import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
}

export function StyleguideBlock({ title, children }: Props) {
  return (
    <section
      data-testid="styleguide-block"
      className="space-y-4 border-t border-kiesgrau-dunkel pt-8"
    >
      <h2 className="text-2xl">{title}</h2>
      {children}
    </section>
  )
}
