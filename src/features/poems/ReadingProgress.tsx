import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

export function ReadingProgress() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(
          distance > 0
            ? Math.max(0, Math.min(100, Math.round((window.scrollY / distance) * 100)))
            : 0,
        );
      });
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div
      data-testid="reading-progress"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-1 bg-(--paper-edge)/25"
    >
      <div
        className="h-full origin-left bg-(--paper-accent) transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
