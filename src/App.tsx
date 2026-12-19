import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { createBrowserRouter, Link, Outlet, RouterProvider, useLocation } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import Home from './Home'
import { poems } from './content/poems'
import { ProtectedRoute, UnlockProvider } from './unlock'
import { ResetExperienceDialog } from './ResetExperienceDialog'

function Footer() {
  return <footer className="border-t border-[#ad8b65]/40 bg-[#21151d] px-5 py-5 text-ivory sm:px-10 lg:px-[5vw]">
    <div className="mx-auto flex min-h-12 max-w-[1550px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <p className="font-signature text-3xl text-[#eed6be]">Adriaan</p>
      <ResetExperienceDialog />
    </div>
  </footer>
}

function PageTransition() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const lastPath = useRef<string | undefined>(undefined)
  useEffect(() => {
    const changedPage = lastPath.current !== location.pathname
    const initial = lastPath.current === undefined
    lastPath.current = location.pathname
    const poem = poems.find(chapter => chapter.slug === location.pathname)
    const label = poem ? (poem.title || poem.themeTitle) : location.pathname === '/poems' ? 'The Words Between Us' : ''
    document.title = label ? `${label} · Six Months of Us` : location.pathname === '/' ? 'Six Months of Us' : 'Page not found · Six Months of Us'
    if (location.hash === '#letter') {
      const seal = location.state?.resealed ? document.querySelector<HTMLElement>('[data-testid="wax-seal"]') : null
      const target = seal ?? document.getElementById('letter-heading')
      target?.focus({ preventScroll: true })
      const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (seal) seal.scrollIntoView({ block: 'center', behavior: 'instant' })
      else document.getElementById('letter')?.scrollIntoView({ behavior: !initial && !changedPage && !location.state?.lockedRedirect && !noMotion ? 'smooth' : 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (!initial) document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
    }
  }, [location.key, location.pathname, location.hash, location.state])
  return <motion.div key={location.pathname} initial={reduced || location.pathname === '/' ? false : { opacity: .8 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : .3 }}><Outlet /></motion.div>
}

function Layout() {
  return <UnlockProvider>
    <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-[160%] bg-ivory px-4 py-3 text-sm font-semibold text-midnight focus:translate-y-0">Skip to content</a>
    <PageTransition />
    <Footer />
  </UnlockProvider>
}

function NotFoundPage() {
  return <main id="main" tabIndex={-1} className="grid min-h-[75svh] place-items-center bg-[radial-gradient(ellipse_at_top,#492934,#291820_70%)] px-5 py-20 text-center">
    <div>
      <p className="text-sm font-medium tracking-[.2em] text-[#edc18c]">404</p>
      <h1 tabIndex={-1} className="mt-4 font-display text-6xl font-medium outline-none sm:text-8xl">A missing page</h1>
      <p className="mx-auto mt-4 max-w-sm font-prose text-base leading-relaxed text-[#f4ded0]">That page isn’t part of this story.</p>
      <Link to="/" className="mt-6 inline-flex min-h-12 items-center gap-2 border border-gold/70 px-4 text-sm text-[#f0cca0] hover:bg-wine"><ArrowLeft size={17} aria-hidden="true" /> Back home</Link>
    </div>
  </main>
}

const router = createBrowserRouter([{
  Component: Layout,
  children: [
    { index: true, Component: Home },
    {
      Component: ProtectedRoute,
      children: [
        { path: 'poems', lazy: async () => ({ Component: (await import('./Poetry')).PoetryCollection }) },
        ...poems.map(poem => ({
          path: poem.slug,
          lazy: async () => {
            const { PoemPage } = await import('./Poetry')
            return { Component: () => <PoemPage poem={poem} /> }
          },
        })),
      ],
    },
    { path: '404', Component: NotFoundPage },
    { path: '*', Component: NotFoundPage },
  ],
}])

export default function App() {
  return <RouterProvider router={router} />
}
