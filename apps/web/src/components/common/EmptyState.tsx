type Props = {
  message: string
}

export function EmptyState({ message }: Props) {
  return (
    <p data-testid="empty-state" className="rounded-image bg-white p-6 text-tinte-leise">
      {message}
    </p>
  )
}
