import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Phase = "loading" | "locked" | "opening" | "unlocked" | "closing";
const key = "monthsary.scrollUnlocked.v1";
const UnlockContext = createContext({
  phase: "loading" as Phase,
  open: () => {},
  reseal: () => {},
  reset: () => {},
});

function readUnlock(): boolean {
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function saveUnlock(value: boolean) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Keep the in-memory state when storage is unavailable.
  }
}

export function UnlockProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const current = useRef(phase);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    const initialPhase = readUnlock() ? "unlocked" : "locked";
    current.current = initialPhase;
    setPhase(initialPhase);
    return () => window.clearTimeout(timer.current);
  }, []);

  function open() {
    if (current.current === "loading") {
      const initialPhase = readUnlock() ? "unlocked" : "locked";
      current.current = initialPhase;
      setPhase(initialPhase);
    }
    if (current.current !== "locked") return;
    const complete = () => {
      if (current.current !== "opening") return;
      current.current = "unlocked";
      setPhase("unlocked");
      saveUnlock(true);
    };
    current.current = "opening";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) complete();
    else {
      setPhase("opening");
      timer.current = window.setTimeout(complete, 2450);
    }
  }

  function reseal() {
    if (current.current !== "unlocked") return;
    saveUnlock(false);
    const complete = () => {
      if (current.current !== "closing") return;
      current.current = "locked";
      setPhase("locked");
    };
    current.current = "closing";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) complete();
    else {
      setPhase("closing");
      timer.current = window.setTimeout(complete, 1800);
    }
  }

  function reset() {
    window.clearTimeout(timer.current);
    current.current = "locked";
    setPhase("locked");
    saveUnlock(false);
  }
  return (
    <UnlockContext.Provider value={{ phase, open, reseal, reset }}>
      {children}
    </UnlockContext.Provider>
  );
}

export const useUnlock = () => useContext(UnlockContext);
