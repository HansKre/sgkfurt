import { cn } from '~/lib/cn'

type Props = {
  tone?: 'light' | 'dark'
  className?: string
}

/** Wortmarke mit roten Initialen S·G·K wie auf der historischen Vereinsseite. */
export function Wordmark({ tone = 'dark', className }: Props) {
  const textColor = tone === 'dark' ? 'text-seegrund' : 'text-white'
  return (
    <span
      data-testid="wordmark"
      className={cn('font-display leading-none font-bold tracking-tight', textColor, className)}
    >
      <Initial letter="S" tone={tone} />
      egler-
      <Initial letter="G" tone={tone} />
      emeinschaft <Initial letter="K" tone={tone} />
      irchentellinsfurt
    </span>
  )
}

type InitialProps = {
  letter: string
  tone: 'light' | 'dark'
}

/** Auf dunklem Grund ein helleres Rot, damit die Initialen lesbar bleiben (≥ 3:1). */
function Initial({ letter, tone }: InitialProps) {
  return (
    <span
      data-testid="wordmark-initial"
      className={tone === 'dark' ? 'text-startflagge' : 'text-startflagge-hell'}
    >
      {letter}
    </span>
  )
}
