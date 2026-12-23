import { SanityImage } from '~/components/media/SanityImage'
import { Section, alternatingTone, type SectionTone } from '~/components/ui/Section'
import type { PAGE_QUERY_RESULT } from '~/sanity/sanity.types'
import { Prose } from './Prose'

type PageSection = NonNullable<NonNullable<PAGE_QUERY_RESULT>['sections']>[number]

type Props = {
  page: PAGE_QUERY_RESULT
}

/** Im Studio gepflegte Abschnitte einer Seite, abwechselnd hinterlegt (beginnend mit weiß). */
export function CmsSections({ page }: Props) {
  const sections = page?.sections ?? []
  if (sections.length === 0) return null
  return (
    <div data-testid="cms-sections">
      {sections.map((section, index) => (
        <CmsSection key={section._key} section={section} tone={alternatingTone(index + 1)} />
      ))}
    </div>
  )
}

type SectionProps = {
  section: PageSection
  tone: SectionTone
}

function CmsSection({ section, tone }: SectionProps) {
  return (
    <Section title={section.title} titleId={section.anchor} tone={tone}>
      <div data-testid="cms-section" className="space-y-8">
        {section.intro ? <p className="max-w-prose text-lg text-pretty">{section.intro}</p> : null}
        {section.image?.asset ? (
          <SanityImage
            image={section.image}
            sizes="(min-width: 1152px) 72rem, 100vw"
            aspectRatio={16 / 7}
            className="rounded-image"
          />
        ) : null}
        <Prose value={section.body} />
      </div>
    </Section>
  )
}
