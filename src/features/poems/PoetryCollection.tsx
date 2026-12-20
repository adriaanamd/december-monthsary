import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { poems } from "../../content/poems";
import { Flourish, SurfaceGrain } from "../../ornaments";
import { PoemCard } from "./PoemCard";

export function PoetryCollection() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-testid="poetry-collection"
      className="relative isolate min-h-svh overflow-hidden bg-moss-deep px-5 pt-6 pb-20 text-sand sm:px-10 sm:pt-8 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_65%_45%_at_80%_12%,rgba(198,107,61,0.16),transparent_70%),radial-gradient(ellipse_60%_50%_at_12%_75%,rgba(96,108,56,0.2),transparent_70%)]"
      />
      <SurfaceGrain className="opacity-[0.03]" />

      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-clay/35 bg-moss-dark/70 px-4 py-2 text-xs font-medium tracking-[0.06em] text-oat uppercase transition-colors duration-300 hover:border-ochre/70 hover:text-sand"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back home</span>
        </Link>

        <header className="max-w-4xl pt-10 pb-10 sm:pt-14 sm:pb-14">
          <Flourish className="mb-5 w-20 text-ochre" />
          <h1
            tabIndex={-1}
            className="font-display text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.87] font-normal tracking-[-0.03em] text-sand outline-none"
          >
            The Words <em className="block italic text-[#e5a67b]">Between Us</em>
          </h1>
          <p className="mt-5 font-prose text-base text-oat italic sm:text-lg">
            Six pieces of a story that is still being written.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2">
          {poems.map((poem) => (
            <PoemCard key={poem.id} poem={poem} />
          ))}
        </div>

        <p className="mt-8 border-t border-clay/30 pt-5 text-xs font-medium tracking-[0.08em] text-oat/80 uppercase">
          Provisional chapter titles
        </p>
      </div>
    </main>
  );
}
