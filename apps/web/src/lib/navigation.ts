import type { LinkProps } from '@tanstack/react-router'

export type NavItem = {
  label: string
  to: LinkProps['to']
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Neuigkeiten', to: '/neuigkeiten' },
  { label: 'Termine', to: '/termine' },
  { label: 'Verein', to: '/verein' },
  { label: 'Vereinsboote', to: '/vereinsboote' },
  { label: 'Jugend', to: '/jugend' },
  { label: 'Regatten', to: '/regatten' },
  { label: 'Galerie', to: '/galerie' },
]

export const FOOTER_NAV: NavItem[] = [
  { label: 'Spenden', to: '/spenden' },
  { label: 'Impressum', to: '/impressum' },
  { label: 'Datenschutz', to: '/datenschutz' },
]
