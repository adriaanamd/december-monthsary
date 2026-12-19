import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import type { ReactNode } from "react"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router"
import Home from "./Home"
import { PoetryCollection } from "./features/poems/PoetryCollection"
import { PoemPage } from "./features/poems/PoemPage"
import { poem01 } from "./content/poems/poem01"
import { poem02 } from "./content/poems/poem02"
import { poem06 } from "./content/poems/poem06"
import { UnlockProvider } from "./unlock"

function renderRoute(path: string, route: ReactNode) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <UnlockProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/poems" element={<PoetryCollection />} />
          <Route path="/poems/:poemId" element={route} />
        </Routes>
      </UnlockProvider>
    </MemoryRouter>,
  )
}

describe("story pages", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it("opens the letter before offering the poetry collection", () => {
    vi.useFakeTimers()
    renderRoute("/", null)

    expect(screen.getByRole("heading", { name: /Six Monthsof Us/ })).toBeInTheDocument()
    expect(screen.queryByTestId("letter-content")).not.toBeInTheDocument()
    fireEvent.click(screen.getByTestId("wax-seal"))
    act(() => vi.advanceTimersByTime(2450))

    expect(screen.getByTestId("letter-content")).toBeInTheDocument()
    expect(screen.getByTestId("letter-content")).toHaveTextContent("Adriaan")
    expect(screen.getByTestId("unlock-poems-button")).toHaveAttribute("href", "/poems")
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true")
  })

  it("shows all six provisional poem chapters", () => {
    renderRoute("/poems", null)

    expect(screen.getByTestId("poetry-collection")).toBeInTheDocument()
    expect(screen.getAllByTestId(/poem-card-/)).toHaveLength(6)
    expect(screen.getByTestId("poem-card-01")).toHaveAttribute("href", "/poems/01")
  })

  it("shows poem text and chapter navigation", () => {
    renderRoute("/poems/01", <PoemPage poem={poem01} />)

    expect(screen.getByTestId("poem-content")).toHaveTextContent("Poem forthcoming.")
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(poem01.themeTitle)
    expect(screen.getByTestId("next-poem")).toHaveAttribute("href", poem02.slug)
  })

  it("includes the anniversary closing with its fallback photograph", () => {
    renderRoute("/poems/06", <PoemPage poem={poem06} />)

    expect(screen.getByRole("heading", { name: poem06.closingStatement! })).toBeInTheDocument()
    expect(screen.getByText("Golden anniversary photograph placeholder")).toBeInTheDocument()
    expect(screen.getByText("December 19, 2026")).toBeInTheDocument()
  })
})
