import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { RouterProvider } from "@tanstack/react-router";
import { createStoryTestRouter } from "./test/storyRouter";
import { UnlockProvider, useUnlock } from "./unlock";

function UnlockControls() {
  const { phase, open, reseal, reset } = useUnlock();

  return (
    <>
      <output aria-label="unlock phase">{phase}</output>
      <button onClick={open}>Open</button>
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

  it("opens immediately for reduced motion and persists access", () => {
    render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked");
    fireEvent.click(screen.getByRole("button", { name: "Open" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true");
  });

  it("waits for the seal opening animation before granting access", () => {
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
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("true");
  });

  it("restores saved access and clears it on reset", () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    const view = render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("unlocked");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("false");
    view.unmount();
  });

  it("plays the reseal animation before returning to locked", () => {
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
    render(
      <UnlockProvider>
        <UnlockControls />
      </UnlockProvider>,
    );
    vi.useFakeTimers();

    fireEvent.click(screen.getByRole("button", { name: "Reseal" }));

    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("closing");
    expect(localStorage.getItem("monthsary.scrollUnlocked.v1")).toBe("false");
    act(() => vi.advanceTimersByTime(1799));
    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("closing");

    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByLabelText("unlock phase")).toHaveTextContent("locked");
  });

  it("redirects locked poem visits to the letter", async () => {
    render(<RouterProvider router={createStoryTestRouter("/poems")} />);

    expect(
      await screen.findByText("Every story has a beginning. Open the letter first."),
    ).toBeInTheDocument();
  });

  it("allows direct poem visits when access was already saved", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    render(<RouterProvider router={createStoryTestRouter("/poems")} />);

    expect(await screen.findByTestId("poetry-collection")).toBeInTheDocument();
  });
});
