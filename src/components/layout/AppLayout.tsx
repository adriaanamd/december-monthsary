import { UnlockProvider } from "../../unlock"
import { AppFooter } from "./AppFooter"
import { PageTransition } from "./PageTransition"

export function AppLayout() {
  return (
    <UnlockProvider>
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-[160%] bg-ivory px-4 py-3 text-sm font-semibold text-midnight focus:translate-y-0"
      >
        Skip to content
      </a>
      <PageTransition />
      <AppFooter />
    </UnlockProvider>
  )
}
