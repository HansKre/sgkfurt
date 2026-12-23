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
      <Container className="flex h-18 items-center justify-between gap-3 sm:gap-6">
        <Link to="/" aria-label="Startseite" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img
            src="/logo.png"
            alt=""
            width={201}
            height={80}
            className="h-7 w-auto shrink-0 sm:h-10"
          />
          <Wordmark className="hidden text-xl sm:inline xl:text-2xl" />
          <span className="font-display text-lg font-bold whitespace-nowrap text-seegrund min-[400px]:text-xl sm:hidden">
            <span className="text-startflagge">SGK</span>
            <span className="hidden min-[360px]:inline"> Kirchentellinsfurt</span>
          </span>
        </Link>
        <MainNav />
        <MobileNav />
      </Container>
    </header>
  )
}
