import { MapPin } from 'lucide-react'
import { Section, type SectionTone } from '~/components/ui/Section'
import type { SITE_SETTINGS_QUERY_RESULT } from '~/sanity/sanity.types'
import { LinkList } from './LinkList'
import { SiteMap } from './SiteMap'

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>

type Props = {
  tone: SectionTone
  siteMap: Settings['siteMap'] | null
  links: Settings['externalLinks']
  mapLinks: Settings['mapLinks']
}

export function SiteMapSection({ siteMap, links, mapLinks, tone }: Props) {
  return (
    <Section title="Lageplan" titleId="lageplan" tone={tone}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
        <div data-testid="site-map-column" className="space-y-8">
          {siteMap ? <SiteMap siteMap={siteMap} /> : null}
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
    <div data-testid="map-links">
      <h3 className="mb-3 text-xl">Anfahrt</h3>
      <LinkList links={links} icon={MapPin} iconPosition="start" />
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
