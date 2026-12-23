import { Link } from '@tanstack/react-router'
import { Mail } from 'lucide-react'
import { Container } from '~/components/ui/Container'
import { formatIban } from '~/lib/iban'
import { FOOTER_NAV } from '~/lib/navigation'
import type { SITE_SETTINGS_QUERY_RESULT } from '~/sanity/sanity.types'
import { Wordmark } from './Wordmark'

type Props = {
  settings: SITE_SETTINGS_QUERY_RESULT
}

export function SiteFooter({ settings }: Props) {
  return (
    <footer data-testid="site-footer" className="bg-seegrund text-kiesgrau">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <FooterContact settings={settings} />
        <FooterDonation settings={settings} />
        <FooterNav />
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-4 text-sm text-pretty">
          © {new Date().getFullYear()} {settings?.clubName}
        </Container>
      </div>
    </footer>
  )
}

function FooterContact({ settings }: Props) {
  return (
    <div data-testid="footer-contact" className="space-y-3">
      <Wordmark tone="light" className="block text-2xl" />
      {settings?.address ? <p className="whitespace-pre-line">{settings.address}</p> : null}
      {settings?.email ? <FooterEmail email={settings.email} /> : null}
      {settings?.associations && settings.associations.length > 0 ? (
        <p className="text-sm">
          Mitglied im {settings.associations.map((association) => association.label).join(' und ')}
        </p>
      ) : null}
    </div>
  )
}

type FooterEmailProps = {
  email: string
}

function FooterEmail({ email }: FooterEmailProps) {
  return (
    <a
      data-testid="footer-email"
      href={`mailto:${email}`}
      className="inline-flex items-center gap-2 py-1 text-wimpel hover:underline"
    >
      <Mail aria-hidden className="size-4" /> {email}
    </a>
  )
}

function FooterDonation({ settings }: Props) {
  if (!settings?.iban) return <div />
  return (
    <div data-testid="footer-donation" className="space-y-2">
      <h2 className="font-display text-xl text-wimpel">Spendenkonto</h2>
      <p className="font-mono text-sm">{formatIban(settings.iban)}</p>
      {settings.bankName ? <p className="text-sm">{settings.bankName}</p> : null}
      <Link to="/spenden" className="inline-block py-1 text-sm text-signal hover:underline">
        Mehr zum Spenden
      </Link>
    </div>
  )
}

function FooterNav() {
  return (
    <nav data-testid="footer-nav" aria-label="Weitere Seiten">
      <ul className="space-y-1">
        {FOOTER_NAV.map((item) => (
          <li key={item.label}>
            <Link to={item.to} className="inline-block py-1.5 hover:text-white hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
