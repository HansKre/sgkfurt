import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { SanityImage } from '~/components/media/SanityImage'
import { cn } from '~/lib/cn'
import { type RichImageBlock, type RichTextInput, toPortableText } from '~/lib/portableText'

type Props = {
  value: RichTextInput | null | undefined
  className?: string
}

export function Prose({ value, className }: Props) {
  const blocks = toPortableText(value)
  if (blocks.length === 0) return null
  return (
    <div data-testid="prose" className={cn('max-w-prose space-y-5', className)}>
      <PortableText value={blocks} components={components} />
    </div>
  )
}

type FigureProps = {
  value: RichImageBlock
}

function ProseFigure({ value }: FigureProps) {
  return (
    <figure data-testid="prose-figure" className="my-8">
      <SanityImage image={value} sizes="(min-width: 768px) 68ch, 100vw" className="rounded-image" />
      {value.caption ? (
        <figcaption className="mt-2 text-sm text-tinte-leise">{value.caption}</figcaption>
      ) : null}
    </figure>
  )
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

type ProseLinkProps = {
  children: React.ReactNode
  value?: { href?: string | null }
}

export function ProseLink({ children, value }: ProseLinkProps) {
  if (!value?.href) return <>{children}</>
  const { href } = value
  return (
    <a
      data-testid="prose-link"
      href={href}
      className="font-semibold text-signal-dunkel underline decoration-signal/50 underline-offset-4 hover:decoration-signal"
      {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

const components: PortableTextComponents = {
  types: {
    imageWithAlt: ProseFigure,
  },
  block: {
    h2: ({ children }) => <h2 className="mb-2 pt-6 text-2xl first:pt-0 sm:text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-2 pt-4 text-xl first:pt-0 sm:text-2xl">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-signal pl-4 text-lg text-tinte-leise italic">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-1 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-1 pl-6">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ProseLink,
    downloadLink: ProseLink,
  },
}
