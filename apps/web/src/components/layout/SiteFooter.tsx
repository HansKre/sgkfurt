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
        <Container className="py-4 text-sm">
          © {new Date().getFullYear()}{' '}
          {settings?.clubName ?? 'Segler-Gemeinschaft Kirchentellinsfurt e. V.'}
        </Container>
      </div>
    </footer>
  )
}

function FooterContact({ settings }: Props) {
  const email = settings?.email ?? 'vorstand@sgkfurt.de'
  return (
    <div data-testid="footer-contact" className="space-y-3">
      <Wordmark tone="light" className="block text-2xl" />
      {settings?.address ? <p className="whitespace-pre-line">{settings.address}</p> : null}
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 text-wimpel hover:underline"
      >
        <Mail aria-hidden className="size-4" /> {email}
      </a>
      {settings?.associations && settings.associations.length > 0 ? (
        <p className="text-sm">
          Mitglied im {settings.associations.map((association) => association.label).join(' und ')}
        </p>
      ) : null}
    </div>
  )
}

function FooterDonation({ settings }: Props) {
  if (!settings?.iban) return <div />
  return (
    <div data-testid="footer-donation" className="space-y-2">
      <h2 className="font-display text-xl text-wimpel">Spendenkonto</h2>
      <p className="font-mono text-sm">{formatIban(settings.iban)}</p>
      {settings.bankName ? <p className="text-sm">{settings.bankName}</p> : null}
      <Link to="/spenden" className="inline-block text-sm text-signal hover:underline">
        Mehr zum Spenden
      </Link>
    </div>
  )
}

function FooterNav() {
  return (
    <nav data-testid="footer-nav" aria-label="Weitere Seiten">
      <ul className="space-y-2">
        {FOOTER_NAV.map((item) => (
          <li key={item.label}>
            <Link to={item.to} className="hover:text-white hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
