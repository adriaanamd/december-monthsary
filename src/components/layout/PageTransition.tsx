import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Outlet, useRouterState } from "@tanstack/react-router";

export function PageTransition() {
  const location = useRouterState({ select: (state) => state.location });
  const reduced = useReducedMotion();
  const lastPath = useRef<string | undefined>(undefined);

  useEffect(() => {
    const changedPage = lastPath.current !== location.pathname;
    const initial = lastPath.current === undefined;
    lastPath.current = location.pathname;

    if (location.hash === "#letter") {
      const state = location.state as { lockedRedirect?: boolean; resealed?: boolean };
      const seal = state.resealed
        ? document.querySelector<HTMLElement>('[data-testid="wax-seal"]')
        : null;
      const target = seal ?? document.getElementById("letter-heading");
      target?.focus({ preventScroll: true });
      const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (seal) seal.scrollIntoView({ block: "center", behavior: "instant" });
      else {
        document.getElementById("letter")?.scrollIntoView({
          behavior:
            !initial && !changedPage && !state.lockedRedirect && !noMotion ? "smooth" : "instant",
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (!initial) document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
    }
  }, [
    location.hash,
    location.pathname,
    location.state.key,
    location.state.lockedRedirect,
    location.state.resealed,
  ]);

  return (
    <motion.div
      key={location.pathname}
      initial={reduced || location.pathname === "/" ? false : { opacity: 0.8 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      <Outlet />
    </motion.div>
  );
}
