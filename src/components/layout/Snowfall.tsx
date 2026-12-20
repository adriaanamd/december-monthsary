import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Snowflake } from "lucide-react";

const snowfallKey = "monthsary.snowfall.v1";

interface SnowFlake {
  x: number;
  y: number;
  radius: number;
  depth: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  opacity: number;
  rgb: string;
}

interface SnowfallContextValue {
  enabled: boolean;
  toggle: () => void;
}

const SnowfallContext = createContext<SnowfallContextValue>({
  enabled: true,
  toggle: () => {},
});

function readSnowfallPreference(): boolean {
  try {
    const stored = localStorage.getItem(snowfallKey);
    return stored === null ? true : stored === "true";
  } catch {
    return true;
  }
}

function saveSnowfallPreference(enabled: boolean) {
  try {
    localStorage.setItem(snowfallKey, String(enabled));
  } catch {
    // Keep the in-memory preference when storage is unavailable.
  }
}

export function computeFlakeCount(width: number, height: number): number {
  if (width <= 0 || height <= 0) return 0;
  return Math.min(96, Math.max(32, Math.round((width * height) / 19000)));
}

export function createSnowFlake(width: number, height: number, random = Math.random): SnowFlake {
  const depth = random();
  const isNear = depth >= 0.82;
  const isMid = depth >= 0.45 && !isNear;

  const radius = isNear
    ? 3.8 + random() * 2.6
    : isMid
      ? 1.8 + random() * 1.3
      : 0.9 + random() * 0.8;

  const speedY = isNear ? 44 + random() * 24 : isMid ? 28 + random() * 18 : 16 + random() * 12;

  const opacity = isNear
    ? 0.16 + random() * 0.12
    : isMid
      ? 0.34 + random() * 0.26
      : 0.22 + random() * 0.2;

  // Warm ivory-sand and candlelight oat tones to match the organic paper palette.
  const rgb = random() < 0.22 ? "228, 203, 166" : "248, 241, 228";

  return {
    x: random() * width,
    y: random() * height,
    radius,
    depth,
    speedY,
    driftX: (random() - 0.5) * 6,
    swayAmp: 8 + depth * 18,
    swayFreq: 0.45 + random() * 0.65,
    swayPhase: random() * Math.PI * 2,
    opacity,
    rgb,
  };
}

export function stepSnowFlake(
  flake: SnowFlake,
  dt: number,
  elapsed: number,
  width: number,
  height: number,
): void {
  const breeze = Math.sin(elapsed * 0.22) * 8 * (0.35 + flake.depth * 0.65);
  const sway = Math.cos(elapsed * flake.swayFreq + flake.swayPhase) * flake.swayAmp;

  flake.y += flake.speedY * dt;
  flake.x += (flake.driftX + breeze + sway * 0.35) * dt;

  const margin = flake.radius * 2 + 8;
  if (flake.y > height + margin) {
    flake.y = -margin;
    flake.x = ((flake.x % width) + width) % width;
  }
  if (flake.x > width + margin) {
    flake.x = -margin;
  } else if (flake.x < -margin) {
    flake.x = width + margin;
  }
}

function drawSnowFlakes(
  ctx: CanvasRenderingContext2D,
  flakes: SnowFlake[],
  width: number,
  height: number,
) {
  ctx.clearRect(0, 0, width, height);

  for (const flake of flakes) {
    if (flake.depth >= 0.45) {
      const gradient = ctx.createRadialGradient(
        flake.x,
        flake.y,
        0,
        flake.x,
        flake.y,
        flake.radius,
      );
      gradient.addColorStop(0, `rgba(${flake.rgb}, ${flake.opacity})`);
      gradient.addColorStop(0.55, `rgba(${flake.rgb}, ${flake.opacity * 0.6})`);
      gradient.addColorStop(1, `rgba(${flake.rgb}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = `rgba(${flake.rgb}, ${flake.opacity})`;
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function SnowfallProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(readSnowfallPreference());
  }, []);

  function toggle() {
    setEnabled((prev) => {
      const next = !prev;
      saveSnowfallPreference(next);
      return next;
    });
  }

  return (
    <SnowfallContext.Provider value={{ enabled, toggle }}>{children}</SnowfallContext.Provider>
  );
}

export function useSnowfall() {
  return useContext(SnowfallContext);
}

export function Snowfall() {
  const { enabled } = useSnowfall();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return;
    }
    if (!ctx) return;

    const context = ctx;
    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    let reducedMotion = motionQuery?.matches ?? false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: SnowFlake[] = [];
    let rafId = 0;
    let lastTime = 0;
    let elapsed = 0;

    function syncSize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = computeFlakeCount(width, height);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createSnowFlake(width, height));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createSnowFlake(width, height));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function tick(now: number) {
      if (reducedMotion || document.hidden) {
        rafId = 0;
        return;
      }

      if (lastTime === 0) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      for (const flake of flakes) {
        stepSnowFlake(flake, dt, elapsed, width, height);
      }
      drawSnowFlakes(context, flakes, width, height);
      rafId = window.requestAnimationFrame(tick);
    }

    function renderOrAnimate() {
      stopLoop();
      drawSnowFlakes(context, flakes, width, height);
      if (!reducedMotion && !document.hidden) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function handleResize() {
      syncSize();
      drawSnowFlakes(context, flakes, width, height);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopLoop();
      } else {
        renderOrAnimate();
      }
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      reducedMotion = event.matches;
      renderOrAnimate();
    }

    syncSize();
    renderOrAnimate();

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery?.addEventListener?.("change", handleMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery?.removeEventListener?.("change", handleMotionChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="snowfall-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}

export function SnowfallToggle() {
  const { enabled, toggle } = useSnowfall();

  return (
    <button
      type="button"
      data-testid="snowfall-toggle"
      aria-pressed={enabled}
      onClick={toggle}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-300 ${
        enabled
          ? "border-ochre/45 bg-moss-dark/75 text-sand hover:border-ochre hover:bg-moss-dark"
          : "border-clay/25 bg-moss-dark/40 text-oat/75 hover:border-clay/55 hover:text-sand"
      }`}
    >
      <Snowflake size={14} aria-hidden="true" className={enabled ? "text-ochre" : "text-oat/55"} />
      <span>{enabled ? "Snowfall on" : "Snowfall off"}</span>
    </button>
  );
}
