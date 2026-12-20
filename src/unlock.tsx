import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { letter } from "./content/letter";

type Phase = "loading" | "locked" | "opening" | "unlocked" | "closing";

const scrollKey = "monthsary.scrollUnlocked.v1";
const poemsKey = "monthsary.poemsUnlocked.v1";
const pageKey = "monthsary.letterPage.v1";
const maxPage = Math.max(0, letter.pages.length - 1);

const UnlockContext = createContext({
  phase: "loading" as Phase,
  poemsUnlocked: false,
  letterPage: 0,
  open: () => {},
  reseal: () => {},
  reset: () => {},
  setLetterPage: (_page: number) => {},
  unlockPoems: () => {},
});

function readFlag(storageKey: string): boolean {
  try {
    return localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

function saveFlag(storageKey: string, value: boolean) {
  try {
    localStorage.setItem(storageKey, String(value));
  } catch {
    // Keep the in-memory state when storage is unavailable.
  }
}

function clampPage(page: number): number {
  if (!Number.isFinite(page)) return 0;
  return Math.min(maxPage, Math.max(0, Math.trunc(page)));
}

function readPage(): number {
  try {
    const raw = localStorage.getItem(pageKey);
    if (raw === null) return 0;
    return clampPage(Number(raw));
  } catch {
    return 0;
  }
}

function savePage(page: number) {
  try {
    localStorage.setItem(pageKey, String(clampPage(page)));
  } catch {
    // Keep the in-memory state when storage is unavailable.
  }
}

export function UnlockProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const [poemsUnlocked, setPoemsUnlocked] = useState(false);
  const [letterPage, setLetterPageState] = useState(0);
  const current = useRef(phase);
  const poemsUnlockedRef = useRef(poemsUnlocked);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const scrollOpen = readFlag(scrollKey);
    const initialPhase: Phase = scrollOpen ? "unlocked" : "locked";
    const initialPoems = scrollOpen && readFlag(poemsKey);
    const initialPage = scrollOpen ? readPage() : 0;

    current.current = initialPhase;
    poemsUnlockedRef.current = initialPoems;
    setPhase(initialPhase);
    setPoemsUnlocked(initialPoems);
    setLetterPageState(initialPage);
    return () => window.clearTimeout(timer.current);
  }, []);

  function open() {
    if (current.current === "loading") {
      const scrollOpen = readFlag(scrollKey);
      const initialPhase: Phase = scrollOpen ? "unlocked" : "locked";
      const initialPoems = scrollOpen && readFlag(poemsKey);
      current.current = initialPhase;
      poemsUnlockedRef.current = initialPoems;
      setPhase(initialPhase);
      setPoemsUnlocked(initialPoems);
    }
    if (current.current !== "locked") return;
    const complete = () => {
      if (current.current !== "opening") return;
      current.current = "unlocked";
      setPhase("unlocked");
      setLetterPageState(0);
      saveFlag(scrollKey, true);
      savePage(0);
    };
    current.current = "opening";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) complete();
    else {
      setPhase("opening");
      timer.current = window.setTimeout(complete, 2450);
    }
  }

  function setLetterPage(page: number) {
    const next = clampPage(page);
    setLetterPageState(next);
    savePage(next);
  }

  function unlockPoems() {
    if (current.current !== "unlocked") return;
    if (poemsUnlockedRef.current) return;
    poemsUnlockedRef.current = true;
    setPoemsUnlocked(true);
    saveFlag(poemsKey, true);
  }

  function reseal() {
    if (current.current !== "unlocked") return;
    saveFlag(scrollKey, false);
    saveFlag(poemsKey, false);
    savePage(0);
    poemsUnlockedRef.current = false;
    setPoemsUnlocked(false);

    const complete = () => {
      if (current.current !== "closing") return;
      current.current = "locked";
      setPhase("locked");
      setLetterPageState(0);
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
    poemsUnlockedRef.current = false;
    setPhase("locked");
    setPoemsUnlocked(false);
    setLetterPageState(0);
    saveFlag(scrollKey, false);
    saveFlag(poemsKey, false);
    savePage(0);
  }

  return (
    <UnlockContext.Provider
      value={{
        phase,
        poemsUnlocked,
        letterPage,
        open,
        reseal,
        reset,
        setLetterPage,
        unlockPoems,
      }}
    >
      {children}
    </UnlockContext.Provider>
  );
}

export const useUnlock = () => useContext(UnlockContext);
