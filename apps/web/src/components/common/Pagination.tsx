import { Link } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type Props = {
  page: number
  pageCount: number
}

export function Pagination({ page, pageCount }: Props) {
  if (pageCount <= 1) return null
  return (
    <nav
      data-testid="pagination"
      aria-label="Seiten"
      className="mt-10 flex items-center justify-between gap-4"
    >
      {page > 1 ? (
        <Link
          to="/neuigkeiten"
          search={{ seite: page - 1 }}
          className="inline-flex items-center gap-1 font-semibold text-signal-dunkel hover:underline"
        >
          <ChevronLeft aria-hidden className="size-5" /> Neuere
        </Link>
      ) : (
        <span />
      )}
      <span className="text-sm text-tinte-leise">
        Seite {page} von {pageCount}
      </span>
      {page < pageCount ? (
        <Link
          to="/neuigkeiten"
          search={{ seite: page + 1 }}
          className="inline-flex items-center gap-1 font-semibold text-signal-dunkel hover:underline"
        >
          Ältere <ChevronRight aria-hidden className="size-5" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
