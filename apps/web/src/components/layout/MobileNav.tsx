import { Link } from '@tanstack/react-router'
import { useAtom } from 'jotai'
import { Menu, X } from 'lucide-react'
import { useEffect, useId } from 'react'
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
        <MobileNavOverlay
          id={panelId}
          onClose={() => {
            setOpen(false)
          }}
        />
      ) : null}
    </div>
  )
}

type OverlayProps = {
  id: string
  onClose: () => void
}

function MobileNavOverlay({ id, onClose }: OverlayProps) {
  useScrollLock()
  useEscapeKey(onClose)
  return (
    <>
      <MobileNavBackdrop onClose={onClose} />
      <MobileNavPanel id={id} onNavigate={onClose} />
    </>
  )
}

type BackdropProps = {
  onClose: () => void
}

function MobileNavBackdrop({ onClose }: BackdropProps) {
  return (
    <button
      type="button"
      data-testid="mobile-nav-backdrop"
      tabIndex={-1}
      aria-hidden
      onClick={onClose}
      className="absolute inset-x-0 top-full h-svh cursor-default bg-tinte/40"
    />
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
      className="absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto overscroll-contain border-b border-kiesgrau-dunkel bg-white shadow-lg"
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

/** Verhindert, dass die Seite hinter dem geöffneten Menü mitscrollt. */
function useScrollLock() {
  useEffect(() => {
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [])
}

function useEscapeKey(onEscape: () => void) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape()
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
    }
  }, [onEscape])
}
