import { Link } from '@tanstack/react-router'
import { useAtom } from 'jotai'
import { Menu, X } from 'lucide-react'
import { useId } from 'react'
import { MAIN_NAV } from '~/lib/navigation'
import { mobileNavOpenAtom } from '~/state/ui'

export function MobileNav() {
  const [open, setOpen] = useAtom(mobileNavOpenAtom)
  const panelId = useId()

  return (
    <div data-testid="mobile-nav" className="shrink-0 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen(!open)
        }}
        className="inline-flex size-11 items-center justify-center rounded-control text-seegrund hover:bg-kiesgrau"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        <span className="sr-only">{open ? 'Menü schließen' : 'Menü öffnen'}</span>
      </button>
      {open ? (
        <MobileNavPanel
          id={panelId}
          onNavigate={() => {
            setOpen(false)
          }}
        />
      ) : null}
    </div>
  )
}

type PanelProps = {
  id: string
  onNavigate: () => void
}

function MobileNavPanel({ id, onNavigate }: PanelProps) {
  return (
    <nav
      id={id}
      data-testid="mobile-nav-panel"
      aria-label="Hauptnavigation"
      className="absolute inset-x-0 top-full border-b border-kiesgrau-dunkel bg-white shadow-lg"
    >
      <ul className="mx-auto flex max-w-content flex-col px-5 py-3">
        {MAIN_NAV.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              onClick={onNavigate}
              className="block rounded-control px-3 py-3 text-lg font-semibold text-seegrund hover:bg-kiesgrau"
              activeProps={{ className: 'bg-kiesgrau' }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
