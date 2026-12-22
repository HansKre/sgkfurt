import { createLink } from '@tanstack/react-router'
import type { ComponentProps } from 'react'
import { type ButtonVariant, buttonClasses } from './buttonStyles'

type Props = ComponentProps<'a'> & {
  variant?: ButtonVariant
}

function ButtonAnchor({ variant = 'primary', className, ref, children, ...rest }: Props) {
  return (
    <a ref={ref} data-testid="link-button" className={buttonClasses(variant, className)} {...rest}>
      {children}
    </a>
  )
}

/** Router-Link im Button-Look; typisiert `to`/`params` wie `<Link>`. */
export const LinkButton = createLink(ButtonAnchor)

/** Externer Link (z. B. webcal:, PDF) im Button-Look. */
export function ExternalLinkButton(props: Props) {
  return <ButtonAnchor {...props} />
}
