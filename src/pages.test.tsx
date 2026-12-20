import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { RouterProvider } from "@tanstack/react-router";
import { createStoryTestRouter } from "./test/storyRouter";
import { poems } from "./content/poems";

function renderRoute(path: string) {
  return render(<RouterProvider router={createStoryTestRouter(path)} />);
}

describe("story pages", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("opens the letter before offering the poetry collection", async () => {
    renderRoute("/");

    expect(await screen.findByRole("heading", { name: /Six Monthsof Us/ })).toBeInTheDocument();
    expect(screen.queryByTestId("letter-content")).not.toBeInTheDocument();
    expect(screen.queryByTestId("unlock-poems-button")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /poems|words/i })).not.toBeInTheDocument();
    vi.useFakeTimers();
    fireEvent.click(screen.getByTestId("wax-seal"));
    act(() => vi.advanceTimersByTime(2450));

    expect(screen.getByTestId("letter-content")).toBeInTheDocument();
    expect(screen.getByTestId("letter-content")).toHaveTextContent("Adriaan");
    expect(screen.getByTestId("unlock-poems-button")).toHaveAttribute("href", "/poems");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true");

    fireEvent.click(screen.getByTestId("reseal-letter"));
    fireEvent.click(screen.getByRole("button", { name: "Reseal and lock poems" }));
    expect(screen.getByText("Resealing the letter…")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1800));
    expect(screen.queryByTestId("letter-content")).not.toBeInTheDocument();
    expect(screen.getByTestId("wax-seal")).toBeInTheDocument();
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("false");
  });

  it("shows all six provisional poem chapters", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    renderRoute("/poems");

    expect(await screen.findByTestId("poetry-collection")).toBeInTheDocument();
    expect(screen.getAllByTestId(/poem-card-/)).toHaveLength(6);
    expect(screen.getByTestId("poem-card-01")).toHaveAttribute("href", poems[0].slug);
  });

  it("shows poem text and chapter navigation", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    renderRoute("/poems/01");

    expect(await screen.findByTestId("poem-content")).toHaveTextContent(
      "A clockmaker once carved an hour without a name,",
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(poems[0].title!);
    expect(screen.getByTestId("next-poem")).toHaveAttribute("href", poems[1].slug);
  });

  it("shows poem five as five titled acts", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    renderRoute("/poems/05");

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "The History That Almost Never Happened",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The Accidents of Existence" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The Innocence of the Opening Pages" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The Privilege of Hindsight" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The Right to Rewrite History" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "The Beginning, Once More" }),
    ).toBeInTheDocument();
  });

  it("shows a not-found page for unknown poem chapters", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    renderRoute("/poems/unknown");

    expect(await screen.findByRole("heading", { name: "A missing page" })).toBeInTheDocument();
  });

  it("includes the anniversary closing with its fallback photograph", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    renderRoute("/poems/06");

    expect(
      await screen.findByRole("heading", { name: poems[5].closingStatement! }),
    ).toBeInTheDocument();
    expect(screen.getByText("Golden anniversary photograph placeholder")).toBeInTheDocument();
    expect(screen.getByText("December 19, 2026")).toBeInTheDocument();
  });
});
