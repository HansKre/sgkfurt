import type { ComponentProps } from 'react'
import { type ButtonVariant, buttonClasses } from './buttonStyles'

type Props = ComponentProps<'button'> & {
  variant?: ButtonVariant
}

export function Button({ variant = 'primary', className, type = 'button', ...rest }: Props) {
  return (
    <button
      data-testid="button"
      type={type}
      className={buttonClasses(variant, className)}
      {...rest}
    />
  )
}
