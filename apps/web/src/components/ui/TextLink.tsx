import { createLink } from '@tanstack/react-router'
import type { ComponentProps } from 'react'
import { cn } from '~/lib/cn'

const textLinkClasses =
  'font-semibold text-signal-dunkel underline decoration-signal/50 underline-offset-4 hover:decoration-signal'

type Props = ComponentProps<'a'>

function TextAnchor({ className, ref, children, ...rest }: Props) {
  return (
    <a ref={ref} data-testid="text-link" className={cn(textLinkClasses, className)} {...rest}>
      {children}
    </a>
  )
}

export const TextLink = createLink(TextAnchor)

export function ExternalTextLink({ className, children, ...rest }: Props) {
  return (
    <a
      data-testid="external-text-link"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(textLinkClasses, className)}
      {...rest}
    >
      {children}
    </a>
  )
}
