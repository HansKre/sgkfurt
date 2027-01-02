import { Link, type LinkProps } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

type QuickLink = {
  title: string
  text: string
  to: LinkProps['to']
}

const LINKS: QuickLink[] = [
  {
    title: 'Kindersegeln',
    text: 'Jeden Freitag während der Saison – vom Opti bis zum 420er.',
    to: '/jugend',
  },
  {
    title: 'Regatten',
    text: 'An- und Absegeln mit Ergebnistafel seit 2014.',
    to: '/regatten',
  },
  {
    title: 'Vereinsboote',
    text: 'RS 400, Laser, 420er, Optis und mehr für Mitglieder.',
    to: '/vereinsboote',
  },
]

export function QuickLinks() {
  return (
    <ul data-testid="quick-links" className="grid gap-4 md:grid-cols-3">
      {LINKS.map((link) => (
        <li key={link.title} className="group relative rounded-image bg-white p-6 shadow-sm">
          <h3 className="flex items-center justify-between text-2xl">
            <Link to={link.to} className="group-hover:underline after:absolute after:inset-0">
              {link.title}
            </Link>
            <ArrowRight
              aria-hidden
              className="size-5 text-signal-dunkel transition-transform group-hover:translate-x-1"
            />
          </h3>
          <p className="mt-2 text-tinte-leise">{link.text}</p>
        </li>
      ))}
    </ul>
  )
}
