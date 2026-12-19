import { Camera, Flower2, Hourglass, Scale, Sparkles } from "lucide-react";
import type { Motif } from "./content/poems/types";

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 24" fill="none" className={className}>
      <path
        d="M1 12h23m24 0h23M25 12c4 0 8-4 11-10 3 6 7 10 11 10-4 0-8 4-11 10-3-6-7-10-11-10Z"
        stroke="currentColor"
      />
      <path d="m36 8 3 4-3 4-3-4 3-4Z" fill="currentColor" />
    </svg>
  );
}

export function Diamond({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 1c1.7 6.6 4.4 9.3 11 11-6.6 1.7-9.3 4.4-11 11C10.3 16.4 7.6 13.7 1 12 7.6 10.3 10.3 7.6 12 1Z"
        stroke="currentColor"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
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
  if (motif === "arch")
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M2 22h20M5 22V10a7 7 0 1 1 14 0v12M8 22V10a4 4 0 1 1 8 0v12M2 18h3m14 0h3M12 1v3" />
      </svg>
    );
  const Icon = icons[motif];
  return <Icon aria-hidden="true" strokeWidth={1.2} className={className} />;
}
