import { Link } from '@tanstack/react-router'
import { Container } from '~/components/ui/Container'
import { MainNav } from './MainNav'
import { MobileNav } from './MobileNav'
import { Wordmark } from './Wordmark'

export function SiteHeader() {
  return (
    <header
      data-testid="site-header"
      className="relative z-40 border-b border-kiesgrau-dunkel bg-white"
    >
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="Startseite" className="flex items-center gap-3">
          <img src="/logo.png" alt="" width={201} height={80} className="h-10 w-auto" />
          <Wordmark className="hidden text-xl sm:inline xl:text-2xl" />
          <span className="font-display text-2xl font-bold text-seegrund sm:hidden">
            <span className="text-startflagge">SGK</span> Kirchentellinsfurt
          </span>
        </Link>
        <MainNav />
        <MobileNav />
      </Container>
    </header>
  )
}
