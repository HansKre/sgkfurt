import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { ProseLink } from '~/components/content/Prose'
import { type RichTextInput, toPortableText } from '~/lib/portableText'

type Props = {
  /** Gepflegt in Sanity unter Einstellungen → Termine; jeder Absatz ist ein Listenpunkt. */
  items: RichTextInput | null | undefined
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    underline: ({ children }) => <span className="underline underline-offset-4">{children}</span>,
    link: ProseLink,
  },
}

/** Wiederkehrende Termine im Vereinsjahr, die nicht einzeln im Kalender stehen. */
export function RecurringEvents({ items }: Props) {
  const blocks = toPortableText(items)
  if (blocks.length === 0) return null
  return (
    <aside
      data-testid="recurring-events"
      className="rounded-image bg-white p-6 shadow-sm"
      aria-labelledby="regelmaessige-termine"
    >
      <h2 id="regelmaessige-termine" className="text-2xl">
        Regelmäßige Termine
      </h2>
      <ul data-testid="recurring-events-list" className="mt-3 list-disc space-y-2 pl-5 text-pretty">
        <PortableText value={blocks} components={components} />
      </ul>
    </aside>
  )
}
