import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { RouterProvider } from "@tanstack/react-router";
import { createStoryTestRouter } from "./test/storyRouter";
import { UnlockProvider, useUnlock } from "./unlock";

function UnlockControls() {
  const { phase, poemsUnlocked, letterPage, open, reseal, reset, setLetterPage, unlockPoems } =
    useUnlock();

  return (
    <>
      <output aria-label="unlock phase">{phase}</output>
      <output aria-label="poems unlocked">{String(poemsUnlocked)}</output>
      <output aria-label="letter page">{letterPage}</output>
      <button onClick={open}>Open</button>
      <button onClick={() => setLetterPage(5)}>Last Page</button>
      <button onClick={unlockPoems}>Reach End</button>
      <button onClick={reseal}>Reseal</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}

describe("unlock experience", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: true,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("opens immediately for reduced motion without unlocking poems until the end is reached", () => {
    render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked");
    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("false");

    fireEvent.click(screen.getByRole("button", { name: "Open" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked");
    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("false");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true");
    expect(localStorage.getItem("monthsary.poemsUnlocked.v1")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Reach End" }));

    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("true");
    expect(localStorage.getItem("monthsary.poemsUnlocked.v1")).toBe("true");
  });

  it("waits for the seal opening animation before opening the scroll", () => {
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
    render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );
    vi.useFakeTimers();

    fireEvent.click(screen.getByRole("button", { name: "Open" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("opening");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBeNull();
    act(() => vi.advanceTimersByTime(2449));
    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("opening");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBeNull();

    act(() => vi.advanceTimersByTime(1));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked");
    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("false");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true");
  });

  it("restores saved access and clears both scroll and poem access on reset", () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    localStorage.setItem("monthsary.poemsUnlocked.v1", "true");
    localStorage.setItem("monthsary.letterPage.v1", "5");
    const view = render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked");
    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("true");
    expect(screen.getByLabelText("letter page")).toHaveTextContent("5");

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked");
    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("false");
    expect(screen.getByLabelText("letter page")).toHaveTextContent("0");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("false");
    expect(localStorage.getItem("monthsary.poemsUnlocked.v1")).toBe("false");
    view.unmount();
  });

  it("plays the reseal animation before returning to locked and locks poems again", () => {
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
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    localStorage.setItem("monthsary.poemsUnlocked.v1", "true");
    localStorage.setItem("monthsary.letterPage.v1", "5");
    render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );
    vi.useFakeTimers();

    fireEvent.click(screen.getByRole("button", { name: "Reseal" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("closing");
    expect(screen.getByLabelText("poems unlocked")).toHaveTextContent("false");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("false");
    expect(localStorage.getItem("monthsary.poemsUnlocked.v1")).toBe("false");
    act(() => vi.advanceTimersByTime(1799));
    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("closing");

    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked");
    expect(screen.getByLabelText("letter page")).toHaveTextContent("0");
  });

  it("redirects locked poem visits to the letter when sealed", async () => {
    render(<RouterProvider router={createStoryTestRouter("/poems")} />);

    expect(
      await screen.findByText("Every story has a beginning. Open the letter first."),
    ).toBeInTheDocument();
  });

  it("redirects poem visits when the letter is open but not finished", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    render(<RouterProvider router={createStoryTestRouter("/poems")} />);

    expect(
      await screen.findByText("Finish reading the letter to the very end first."),
    ).toBeInTheDocument();
  });

  it("allows direct poem visits when the letter end was already reached", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    localStorage.setItem("monthsary.poemsUnlocked.v1", "true");
    render(<RouterProvider router={createStoryTestRouter("/poems")} />);

    expect(await screen.findByTestId("poetry-collection")).toBeInTheDocument();
  });
});
