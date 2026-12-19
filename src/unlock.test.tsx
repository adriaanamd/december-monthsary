import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes, useLocation } from "react-router"
import { ProtectedRoute, UnlockProvider, useUnlock } from "./unlock"

function UnlockControls() {
  const { phase, open, reset } = useUnlock()

  return (
    <>
      <output aria-label="unlock phase">{phase}</output>
      <button onClick={open}>Open</button>
      <button onClick={reset}>Reset</button>
    </>
  )
}

function CurrentLocation() {
  const location = useLocation()
  const lockedRedirect = Boolean(location.state?.lockedRedirect)

  return (
    <output aria-label="current route">
      {location.pathname}{location.hash}:{lockedRedirect ? "locked" : ""}
    </output>
  )
}

describe("unlock experience", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: true,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it("opens immediately for reduced motion and persists access", () => {
    render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    )

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked")
    fireEvent.click(screen.getByRole("button", { name: "Open" }))

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked")
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true")
  })

  it("restores saved access and clears it on reset", () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true")
    const view = render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    )

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked")
    fireEvent.click(screen.getByRole("button", { name: "Reset" }))

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked")
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("false")
    view.unmount()
  })

  it("redirects locked poem visits to the letter", () => {
    render(
      <MemoryRouter initialEntries={["/poems"]}>
        <UnlockProvider>
          <Routes>
            <Route path="/" element={<CurrentLocation />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/poems" element={<p>Poems</p>} />
            </Route>
          </Routes>
        </UnlockProvider>
      </MemoryRouter>,
    )

    expect(screen.getByLabelText("current route")).toHaveTextContent("/#letter:locked")
  })

  it("allows direct poem visits when access was already saved", () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true")
    render(
      <MemoryRouter initialEntries={["/poems"]}>
        <UnlockProvider>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/poems" element={<p>Poems</p>} />
            </Route>
          </Routes>
        </UnlockProvider>
      </MemoryRouter>,
    )

    expect(screen.getByText("Poems")).toBeInTheDocument()
  })
})
