import type { ReactNode } from 'react'
import { cn } from '~/lib/cn'

type Props = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: Props) {
  return (
    <div
      data-testid="container"
      className={cn('mx-auto w-full max-w-content px-5 sm:px-8', className)}
    >
      {children}
    </div>
  )
}
