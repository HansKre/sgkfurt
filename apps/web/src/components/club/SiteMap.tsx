export function SiteMap() {
  return (
    <figure data-testid="site-map">
      <img
        src="/lageplan.png"
        alt="Lageplan: SGK-Gelände am Baggersee Kirchentellinsfurt zwischen B 27 und Neckar"
        width={966}
        height={600}
        loading="lazy"
        className="h-auto w-full rounded-image bg-white"
      />
      <figcaption className="mt-2 text-sm text-tinte-leise">
        Das Vereinsgelände liegt am Baggersee zwischen Kirchentellinsfurt und dem Neckar.
      </figcaption>
    </figure>
  )
}
