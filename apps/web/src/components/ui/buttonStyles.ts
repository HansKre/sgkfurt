import { cn } from '~/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-control px-5 py-2.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-signal text-tinte hover:bg-wimpel',
  secondary: 'bg-seegrund text-white hover:bg-wassertiefe',
  ghost: 'text-seegrund underline-offset-4 hover:underline',
}

export function buttonClasses(variant: ButtonVariant = 'primary', className?: string) {
  return cn(base, variants[variant], className)
}
