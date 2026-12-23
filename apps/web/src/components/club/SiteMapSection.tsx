import { Section } from '~/components/ui/Section'
import type { SITE_SETTINGS_QUERY_RESULT } from '~/sanity/sanity.types'
import { LinkList } from './LinkList'
import { SiteMap } from './SiteMap'

type Props = {
  links: NonNullable<SITE_SETTINGS_QUERY_RESULT>['externalLinks']
}

export function SiteMapSection({ links }: Props) {
  return (
    <Section title="Lageplan" titleId="lageplan" tone="white">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
        <SiteMap />
        {links && links.length > 0 ? (
          <div data-testid="weather-links">
            <h3 className="mb-3 text-xl">Wetter & Pegel</h3>
            <LinkList links={links} />
          </div>
        ) : null}
      </div>
    </Section>
  )
}
