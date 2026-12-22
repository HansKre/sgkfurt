export function SkipLink() {
  return (
    <a
      data-testid="skip-link"
      href="#inhalt"
      className="sr-only rounded-control bg-white px-4 py-2 font-semibold text-seegrund focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      Zum Inhalt springen
    </a>
  )
}
