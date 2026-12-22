type Swatch = {
  name: string
  token: string
  hex: string
  usage: string
}

const SWATCHES: Swatch[] = [
  { name: 'Seegrund', token: 'seegrund', hex: '#0F3657', usage: 'Primär, Überschriften, Flächen' },
  { name: 'Wassertiefe', token: 'wassertiefe', hex: '#1D5A80', usage: 'Hover, Sekundärflächen' },
  { name: 'Kiesgrau', token: 'kiesgrau', hex: '#E6ECEF', usage: 'Seitenhintergrund' },
  { name: 'Signalorange', token: 'signal', hex: '#E8830C', usage: 'CTA, Links auf Navy' },
  {
    name: 'Signal dunkel',
    token: 'signal-dunkel',
    hex: '#9A4F00',
    usage: 'Links auf hellem Grund',
  },
  { name: 'Startflaggenrot', token: 'startflagge', hex: '#D7261E', usage: 'Initialen, Fehler' },
  { name: 'Wimpelgelb', token: 'wimpel', hex: '#FEF3A0', usage: 'Highlights auf Navy' },
  { name: 'Tinte', token: 'tinte', hex: '#14202B', usage: 'Fließtext' },
]

export function ColorSwatches() {
  return (
    <ul data-testid="color-swatches" className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {SWATCHES.map((swatch) => (
        <li key={swatch.token} className="overflow-hidden rounded-image bg-white shadow-sm">
          <div className="h-20 border-b border-kiesgrau" style={{ backgroundColor: swatch.hex }} />
          <div className="p-3 text-sm">
            <p className="font-bold">{swatch.name}</p>
            <p className="font-mono text-tinte-leise">
              {swatch.token} · {swatch.hex}
            </p>
            <p className="mt-1">{swatch.usage}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
