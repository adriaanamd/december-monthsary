import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  computeFlakeCount,
  createSnowFlake,
  Snowfall,
  SnowfallProvider,
  SnowfallToggle,
  stepSnowFlake,
} from "./Snowfall";

function createStubContext() {
  return {
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    setTransform: vi.fn(),
    createRadialGradient: vi.fn(() => ({
      addColorStop: vi.fn(),
    })),
    fillStyle: "",
  } as unknown as CanvasRenderingContext2D;
}

describe("Snowfall", () => {
  let getContextSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    localStorage.clear();
    getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(createStubContext());
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
  });

  afterEach(() => {
    cleanup();
    getContextSpy.mockRestore();
    vi.unstubAllGlobals();
  });

  it("scales flake count within bounds for viewport sizes", () => {
    expect(computeFlakeCount(0, 800)).toBe(0);
    expect(computeFlakeCount(375, 667)).toBe(32);
    expect(computeFlakeCount(1440, 900)).toBe(68);
    expect(computeFlakeCount(3840, 2160)).toBe(96);
  });

  it("advances and wraps flakes deterministically", () => {
    const flake = createSnowFlake(800, 600, () => 0.5);
    flake.x = 798;
    flake.y = 599;
    flake.speedY = 40;
    flake.driftX = 20;
    flake.swayAmp = 0;

    stepSnowFlake(flake, 0.5, 0, 800, 600);

    expect(flake.y).toBeLessThan(0);
    expect(flake.x).toBeGreaterThanOrEqual(0);
    expect(flake.x).toBeLessThanOrEqual(800);
  });

  it("renders decorative snowfall by default and persists toggle state", () => {
    const rafSpy = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    const cancelSpy = vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    render(
      <SnowfallProvider>
        <Snowfall />
        <SnowfallToggle />
      </SnowfallProvider>,
    );

    const canvas = screen.getByTestId("snowfall-canvas");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("pointer-events-none");
    expect(rafSpy).toHaveBeenCalled();

    const toggle = screen.getByTestId("snowfall-toggle");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveTextContent("Snowfall on");

    fireEvent.click(toggle);

    expect(screen.queryByTestId("snowfall-canvas")).not.toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).toHaveTextContent("Snowfall off");
    expect(localStorage.getItem("monthsary.snowfall.v1")).toBe("false");
    expect(cancelSpy).toHaveBeenCalled();

    fireEvent.click(toggle);

    expect(screen.getByTestId("snowfall-canvas")).toBeInTheDocument();
    expect(localStorage.getItem("monthsary.snowfall.v1")).toBe("true");

    rafSpy.mockRestore();
    cancelSpy.mockRestore();
  });

  it("renders a static frame without animation when reduced motion is preferred", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
    const rafSpy = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);

    render(
      <SnowfallProvider>
        <Snowfall />
      </SnowfallProvider>,
    );

    expect(screen.getByTestId("snowfall-canvas")).toBeInTheDocument();
    expect(rafSpy).not.toHaveBeenCalled();

    rafSpy.mockRestore();
  });

  it("restores saved off preference from localStorage", () => {
    localStorage.setItem("monthsary.snowfall.v1", "false");

    render(
      <SnowfallProvider>
        <Snowfall />
        <SnowfallToggle />
      </SnowfallProvider>,
    );

    expect(screen.queryByTestId("snowfall-canvas")).not.toBeInTheDocument();
    expect(screen.getByTestId("snowfall-toggle")).toHaveAttribute("aria-pressed", "false");
  });
});
