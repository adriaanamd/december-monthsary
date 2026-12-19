import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router'

type Phase = 'locked' | 'opening' | 'unlocked'
const key = 'monthsary.scrollUnlocked.v1'
const UnlockContext = createContext({
  phase: 'locked' as Phase, open: () => {}, reset: () => {},
})

function readUnlock(): Phase {
  try { return localStorage.getItem(key) === 'true' ? 'unlocked' : 'locked' }
  catch { return 'locked' }
}

function saveUnlock(value: boolean) {
  try { localStorage.setItem(key, String(value)) } catch { /* Use in-memory state. */ }
}

export function UnlockProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>(readUnlock)
  const current = useRef(phase)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function open() {
    if (current.current !== 'locked') return
    const complete = () => {
      if (current.current !== 'opening') return
      current.current = 'unlocked'
      setPhase('unlocked')
      saveUnlock(true)
    }
    current.current = 'opening'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) complete()
    else {
      setPhase('opening')
      timer.current = window.setTimeout(complete, 2450)
    }
  }

  function reset() {
    window.clearTimeout(timer.current)
    current.current = 'locked'
    setPhase('locked')
    saveUnlock(false)
  }
  return <UnlockContext.Provider value={{ phase, open, reset }}>{children}</UnlockContext.Provider>
}

export const useUnlock = () => useContext(UnlockContext)

export function ProtectedRoute() {
  return useUnlock().phase === 'unlocked'
    ? <Outlet />
    : <Navigate to="/#letter" replace state={{ lockedRedirect: true }} />
}
