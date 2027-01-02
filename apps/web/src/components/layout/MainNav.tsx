import { Link } from '@tanstack/react-router'
import { MAIN_NAV } from '~/lib/navigation'

export function MainNav() {
  return (
    <nav data-testid="main-nav" aria-label="Hauptnavigation" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {MAIN_NAV.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              className="rounded-control px-2.5 py-2 font-semibold whitespace-nowrap text-seegrund hover:bg-kiesgrau xl:px-3"
              activeProps={{
                className:
                  'bg-kiesgrau underline decoration-signal decoration-2 underline-offset-8',
              }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
