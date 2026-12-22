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
      <Initial letter="S" />
      egler-
      <Initial letter="G" />
      emeinschaft <Initial letter="K" />
      irchentellinsfurt
    </span>
  )
}

type InitialProps = {
  letter: string
}

function Initial({ letter }: InitialProps) {
  return (
    <span data-testid="wordmark-initial" className="text-startflagge">
      {letter}
    </span>
  )
}
