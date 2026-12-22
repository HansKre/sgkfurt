export function SiteMap() {
  return (
    <figure data-testid="site-map">
      <img
        src="/lageplan.png"
        alt="Lageplan: SGK-Gelände am Baggersee Kirchentellinsfurt zwischen B 27 und Neckar"
        width={499}
        height={461}
        loading="lazy"
        className="h-auto w-full max-w-xl rounded-image bg-white"
      />
      <figcaption className="mt-2 text-sm text-tinte-leise">
        Das Vereinsgelände liegt am Baggersee zwischen Kirchentellinsfurt und dem Neckar.
      </figcaption>
    </figure>
  )
}
