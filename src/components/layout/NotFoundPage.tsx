import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SurfaceGrain } from "../../ornaments";

export function NotFoundPage() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="relative isolate grid min-h-[75svh] place-items-center overflow-hidden bg-moss-deep px-5 py-20 text-center text-sand"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,rgba(198,107,61,0.18),rgba(30,35,25,0.95)_70%)]"
      />
      <SurfaceGrain className="opacity-[0.03]" />

      <div className="rounded-[28px] border border-clay/30 bg-moss-dark/65 px-8 py-12 shadow-2xl sm:px-14">
        <p className="text-xs font-medium tracking-[0.22em] text-ochre uppercase">404</p>
        <h1
          tabIndex={-1}
          className="mt-4 font-display text-5xl font-normal tracking-[-0.02em] text-sand outline-none sm:text-7xl"
        >
          A missing page
        </h1>
        <p className="mx-auto mt-4 max-w-sm font-prose text-base leading-relaxed text-oat italic">
          That page isn’t part of this story.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-ochre/55 bg-moss-deep/80 px-6 py-2.5 text-sm text-sand transition-colors duration-300 hover:border-ochre hover:bg-terracotta/25"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back home</span>
        </Link>
      </div>
    </main>
  );
}
