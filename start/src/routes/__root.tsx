import type { ReactNode } from 'react'
import { HeadContent, Link, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'
import styles from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'robots', content: 'noindex' },
      { title: 'Hercules Blauwe Ballen Toernooi · Prototype' },
    ],
    links: [{ rel: 'stylesheet', href: styles }],
  }),
  shellComponent: RootDocument,
  component: Layout,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="nl">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  )
}

function Layout() {
  const path = useLocation({ select: location => location.pathname })
  if (path !== '/organisator') return <Outlet />

  return (
    <>
      <nav className="demo-nav" aria-label="Prototype">
        <div className="wrap">
          <span>Prototype · fictieve gegevens</span>
          <Link to="/">Toernooi</Link>
          <Link to="/organisator" search={{ view: 'balie' }}>Organisator</Link>
        </div>
      </nav>
      <Outlet />
    </>
  )
}
