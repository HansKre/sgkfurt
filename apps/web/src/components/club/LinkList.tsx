import { ExternalLink } from 'lucide-react'

type LinkItem = {
  _key: string
  label: string
  url: string
}

type Props = {
  links: LinkItem[]
}

export function LinkList({ links }: Props) {
  return (
    <ul data-testid="link-list" className="space-y-2">
      {links.map((link) => (
        <li key={link._key}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-signal-dunkel underline decoration-signal/50 underline-offset-4 hover:decoration-signal"
          >
            {link.label}
            <ExternalLink aria-hidden className="size-4" />
            <span className="sr-only">(öffnet neues Fenster)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
