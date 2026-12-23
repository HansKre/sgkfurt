import { Maximize2 } from 'lucide-react'

const SRC = '/lageplan.svg'

export function SiteMap() {
  return (
    <figure data-testid="site-map">
      <a href={SRC} target="_blank" rel="noopener" className="group relative block max-w-3xl">
        <img
          src={SRC}
          alt="Lageplan: SGK-Gelände am Baggersee Kirchentellinsfurt zwischen B 27 und Neckar"
          width={800}
          height={600}
          loading="lazy"
          className="h-auto w-full rounded-image bg-white ring-1 ring-kiesgrau-dunkel"
        />
        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-seegrund shadow-sm group-hover:bg-white">
          <Maximize2 aria-hidden className="size-4" /> Vergrößern
          <span className="sr-only">(öffnet neues Fenster)</span>
        </span>
      </a>
      <figcaption className="mt-2 text-sm text-tinte-leise">
        Das Vereinsgelände liegt am Baggersee zwischen Kirchentellinsfurt und dem Neckar.
      </figcaption>
    </figure>
  )
}
