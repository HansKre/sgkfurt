import { ExternalLink, type LucideIcon } from 'lucide-react'
import { cn } from '~/lib/cn'

type LinkItem = {
  _key: string
  label: string
  url: string
}

type Props = {
  links: LinkItem[]
  icon?: LucideIcon
  /** `start`: Icon direkt vor dem Label, `end`: rechtsbündig hinter dem Label. */
  iconPosition?: 'start' | 'end'
}

export function LinkList({ links, icon: Icon = ExternalLink, iconPosition = 'end' }: Props) {
  const iconFirst = iconPosition === 'start'
  return (
    <ul data-testid="link-list" className="space-y-2">
      {links.map((link) => (
        <li key={link._key}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex min-h-6 items-start gap-2 font-semibold text-signal-dunkel underline decoration-signal/50 underline-offset-4 hover:decoration-signal',
              iconFirst ? 'w-fit' : 'justify-between gap-3',
            )}
          >
            {iconFirst ? <Icon aria-hidden className="mt-1 size-4 shrink-0" /> : null}
            <span className="text-pretty">{link.label}</span>
            {iconFirst ? null : <Icon aria-hidden className="mt-1 size-4 shrink-0" />}
            <span className="sr-only">(öffnet neues Fenster)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
