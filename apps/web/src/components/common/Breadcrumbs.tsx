import { Link, type LinkProps } from '@tanstack/react-router'

export type Crumb = {
  label: string
  to: LinkProps['to']
}

type Props = {
  items: Crumb[]
}

export function Breadcrumbs({ items }: Props) {
  return (
    <nav data-testid="breadcrumbs" aria-label="Brotkrumen" className="mb-4 text-sm">
      <ol className="flex flex-wrap items-center gap-2 text-tinte-leise">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <Link
              to={item.to}
              className="-my-2 inline-block py-2 hover:text-seegrund hover:underline"
            >
              {item.label}
            </Link>
            <span aria-hidden>/</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}
