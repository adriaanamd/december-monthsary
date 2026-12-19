import { useEffect, useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Outlet, useLocation } from "react-router"
import { poems } from "../../content/poems"

export function PageTransition() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const lastPath = useRef<string | undefined>(undefined)

  useEffect(() => {
    const changedPage = lastPath.current !== location.pathname
    const initial = lastPath.current === undefined
    lastPath.current = location.pathname
    const poem = poems.find((chapter) => chapter.slug === location.pathname)
    const title = poem
      ? poem.title || poem.themeTitle
      : location.pathname === "/poems"
        ? "The Words Between Us"
        : ""

    document.title = title
      ? `${title} · Six Months of Us`
      : location.pathname === "/"
        ? "Six Months of Us"
        : "Page not found · Six Months of Us"

    if (location.hash === "#letter") {
      const seal = location.state?.resealed
        ? document.querySelector<HTMLElement>('[data-testid="wax-seal"]')
        : null
      const target = seal ?? document.getElementById("letter-heading")
      target?.focus({ preventScroll: true })
      const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (seal) seal.scrollIntoView({ block: "center", behavior: "instant" })
      else {
        document.getElementById("letter")?.scrollIntoView({
          behavior: !initial && !changedPage && !location.state?.lockedRedirect && !noMotion ? "smooth" : "instant",
        })
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" })
      if (!initial) document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true })
    }
  }, [location.key, location.pathname, location.hash, location.state])

  return (
    <motion.div
      key={location.pathname}
      initial={reduced || location.pathname === "/" ? false : { opacity: 0.8 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      <Outlet />
    </motion.div>
  )
}
