/** Gruppiert eine IBAN in Viererblöcke: „DE12 3456 …“. */
export function formatIban(iban: string): string {
  return iban
    .replace(/\s+/g, '')
    .toUpperCase()
    .replace(/(.{4})(?=.)/g, '$1 ')
}

export function compactIban(iban: string): string {
  return iban.replace(/\s+/g, '').toUpperCase()
}
