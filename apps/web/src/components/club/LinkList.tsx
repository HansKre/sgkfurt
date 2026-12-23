import { ExternalLink, type LucideIcon } from 'lucide-react'

type LinkItem = {
  _key: string
  label: string
  url: string
}

type Props = {
  links: LinkItem[]
  icon?: LucideIcon
}

export function LinkList({ links, icon: Icon = ExternalLink }: Props) {
  return (
    <ul data-testid="link-list" className="space-y-2">
      {links.map((link) => (
        <li key={link._key}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-6 items-start justify-between gap-3 font-semibold text-signal-dunkel underline decoration-signal/50 underline-offset-4 hover:decoration-signal"
          >
            <span className="text-pretty">{link.label}</span>
            <Icon aria-hidden className="mt-1 size-4 shrink-0" />
            <span className="sr-only">(öffnet neues Fenster)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
