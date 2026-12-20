import { Camera, Flower2, Hourglass, Scale, Sparkles } from "lucide-react";
import type { Motif } from "./content/poems/types";

const grainUrl =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.68' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='.75'/%3E%3C/svg%3E\")";

export function SurfaceGrain({ className = "opacity-[0.03]" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-repeat ${className}`}
      style={{ backgroundImage: grainUrl }}
    />
  );
}

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 24" fill="none" className={className}>
      <path
        d="M2 12h31m30 0h31M34 12c4.5 0 9-4 14-10 5 6 9.5 10 14 10-4.5 0-9 4-14 10-5-6-9.5-10-14-10Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="12" r="1.5" fill="currentColor" />
      <circle cx="82" cy="12" r="1.5" fill="currentColor" />
      <path d="m48 8.2 3.2 3.8-3.2 3.8-3.2-3.8 3.2-3.8Z" fill="currentColor" />
    </svg>
  );
}

export function CornerBotanical({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <path
        d="M4 32V14C4 8.477 8.477 4 14 4h18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M9 19c0-5.5 4.5-10 10-10-1.8 4.4-5.6 8.2-10 10Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="4" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Diamond({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" fill="none" className={className}>
      <path
        d="M14 2c1.9 7.2 4.8 10.1 12 12-7.2 1.9-10.1 4.8-12 12-1.9-7.2-4.8-10.1-12-12 7.2-1.9 10.1-4.8 12-12Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m14 7.5 2.4 4.1 4.1 2.4-4.1 2.4L14 20.5l-2.4-4.1L7.5 14l4.1-2.4L14 7.5Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}

const icons = {
  camera: Camera,
  scales: Scale,
  flower: Flower2,
  hourglass: Hourglass,
  stars: Sparkles,
};

export function ChapterMotif({ motif, className = "" }: { motif: Motif; className?: string }) {
  if (motif === "arch") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
      >
        <path d="M2 22h20M5 22V10a7 7 0 1 1 14 0v12M8 22V10a4 4 0 1 1 8 0v12M2 18h3m14 0h3M12 1v3" />
      </svg>
    );
  }
  const Icon = icons[motif];
  return <Icon aria-hidden="true" strokeWidth={1.35} className={className} />;
}
