import type { LinkProps } from '@tanstack/react-router'

export type NavItem = {
  label: string
  to: LinkProps['to']
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Neuigkeiten', to: '/neuigkeiten' },
  { label: 'Termine', to: '/termine' },
  { label: 'Regatten', to: '/regatten' },
  { label: 'Galerie', to: '/galerie' },
  { label: 'Jugend', to: '/jugend' },
  { label: 'Verein', to: '/verein' },
  { label: 'Mitmachen', to: '/mitmachen' },
]

export const FOOTER_NAV: NavItem[] = [
  { label: 'Vorstand', to: '/verein/vorstand' },
  { label: 'Anleitungen', to: '/anleitungen' },
  { label: 'Spenden', to: '/spenden' },
  { label: 'Impressum', to: '/impressum' },
  { label: 'Datenschutz', to: '/datenschutz' },
]
