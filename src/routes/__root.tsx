import {HeadContent, Link, Scripts, createRootRoute,
  type ErrorComponentProps,
  type NotFoundRouteProps,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import Footer from '../components/Footer'
import Header from '../components/Header'

import appCss from '../styles.css?url'

function RootError({ error, reset }: ErrorComponentProps) {
  const message = error instanceof Error ? error.message : String(error)
  return (
    <main className="page-wrap px-4 pb-28 pt-10 sm:pt-14">
      <div className="island-shell rounded-2xl border border-amber-900/20 bg-[#f8e8e0] p-6">
        <h1 className="display-title m-0 text-2xl font-bold text-(--ink)">Something went wrong</h1>
        <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap wrap-break-words rounded-xl border border-amber-900/15 bg-(--surface-strong) p-4 text-left text-sm text-[#6b2e28]">
          {message}
        </pre>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl border border-(--line) bg-(--chip-bg) px-4 py-2 text-sm font-semibold text-(--ink)"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center rounded-xl border border-(--accent-hover) bg-(--accent) px-4 py-2 text-sm font-semibold text-(--surface-strong) no-underline"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}

function RootNotFound(_props: NotFoundRouteProps) {
  return (
    <main className="page-wrap px-4 pb-28 pt-10 text-center sm:pt-14">
      <section className="island-shell mx-auto max-w-md rounded-2xl p-8">
        <h1 className="display-title m-0 text-2xl font-bold text-(--ink)">Page not found</h1>
        <p className="mt-2 text-(--ink-soft)">That URL does not match any route in this app.</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl border border-(--accent-hover) bg-(--accent) px-5 py-2.5 text-sm font-semibold text-(--surface-strong) no-underline"
        >
          Go home
        </Link>
      </section>
    </main>
  )
}

export const Route = createRootRoute({
  errorComponent: RootError,
  notFoundComponent: RootNotFound,
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'DevJokes',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="font-sans antialiased wrap:anywhere selection:bg-[rgba(107,143,111,0.35)]">
        <Header />
        {children}
        <Footer />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
