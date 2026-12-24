import type { QueryClient } from '@tanstack/react-query'
import { useSuspenseQuery } from '@tanstack/react-query'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouterState,
} from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { ErrorPage } from '~/components/errors/ErrorPage'
import { NotFound } from '~/components/errors/NotFound'
import { NavigationProgress } from '~/components/layout/NavigationProgress'
import { SiteFooter } from '~/components/layout/SiteFooter'
import { SiteHeader } from '~/components/layout/SiteHeader'
import { SkipLink } from '~/components/layout/SkipLink'
import { analyticsScripts } from '~/lib/analytics'
import { siteUrl } from '~/lib/head'
import { headCleanupScript } from '~/lib/headCleanup'
import { organizationJsonLd, serializeJsonLd } from '~/lib/jsonLd'
import { SITE_NAME } from '~/lib/site'
import { siteSettingsQuery } from '~/queries/content'
import appCss from '~/styles/app.css?url'

type RouterContext = {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({
  loader: ({ context }) =>
    context.queryClient.query({ ...siteSettingsQuery(), staleTime: 'static' }),
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0f3657' },
      { title: SITE_NAME },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'alternate', type: 'text/calendar', href: '/termine.ics', title: 'Termine' },
    ],
    scripts: [
      { children: headCleanupScript },
      { type: 'application/ld+json', children: serializeJsonLd(organizationJsonLd(siteUrl())) },
      ...analyticsScripts(),
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorPage,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

type Props = {
  children: ReactNode
}

function RootDocument({ children }: Props) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-dvh flex-col">
        <NavigationProgress />
        <SkipLink />
        <SiteHeader />
        <MainContent>{children}</MainContent>
        <RootFooter />
        <Scripts />
      </body>
    </html>
  )
}

function MainContent({ children }: Props) {
  const isLoading = useRouterState({ select: (state) => state.isLoading })
  return (
    <main
      id="inhalt"
      data-testid="main-content"
      aria-busy={isLoading}
      className="flex-1 bg-kiesgrau"
    >
      {children}
    </main>
  )
}

function RootFooter() {
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  return <SiteFooter settings={settings} />
}
