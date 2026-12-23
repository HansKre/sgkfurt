import { MapPin } from 'lucide-react'
import { Section } from '~/components/ui/Section'
import type { SITE_SETTINGS_QUERY_RESULT } from '~/sanity/sanity.types'
import { LinkList } from './LinkList'
import { SiteMap } from './SiteMap'

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>

type Props = {
  links: Settings['externalLinks']
  mapLinks: Settings['mapLinks']
}

export function SiteMapSection({ links, mapLinks }: Props) {
  return (
    <Section title="Lageplan" titleId="lageplan" tone="white">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
        <div data-testid="site-map-column" className="space-y-8">
          <SiteMap />
          <MapLinks links={mapLinks} />
        </div>
        <WeatherLinks links={links} />
      </div>
    </Section>
  )
}

type LinksProps = {
  links: Settings['externalLinks']
}

function MapLinks({ links }: LinksProps) {
  if (!links || links.length === 0) return null
  return (
    <div data-testid="map-links" className="max-w-sm">
      <h3 className="mb-3 text-xl">Anfahrt</h3>
      <LinkList links={links} icon={MapPin} />
    </div>
  )
}

function WeatherLinks({ links }: LinksProps) {
  if (!links || links.length === 0) return null
  return (
    <div data-testid="weather-links">
      <h3 className="mb-3 text-xl">Wetter & Pegel</h3>
      <LinkList links={links} />
    </div>
  )
}
