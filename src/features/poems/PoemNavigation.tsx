import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { poems } from "../../content/poems";
import type { Poem } from "../../content/poems/types";
import { getPoemTitle } from "./poemPresentation";

export function PoemNavigation({ poem }: { poem: Poem }) {
  const index = poems.indexOf(poem);
  const previous = poems[index - 1];
  const next = poems[index + 1];

  return (
    <nav
      aria-label="Poem navigation"
      className="mx-auto mt-10 grid max-w-[48rem] grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {previous && (
        <Link
          data-testid="previous-poem"
          to="/poems/$poemId"
          params={{ poemId: previous.id }}
          className="group flex min-h-14 items-center gap-3 rounded-2xl border border-(--paper-edge)/35 bg-(--paper-surface)/65 px-5 py-3.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-(--paper-accent)"
        >
          <ArrowLeft
            size={17}
            className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span className="font-display text-lg leading-snug">{getPoemTitle(previous)}</span>
        </Link>
      )}
      {next && (
        <Link
          data-testid="next-poem"
          to="/poems/$poemId"
          params={{ poemId: next.id }}
          className="group flex min-h-14 items-center justify-end gap-3 rounded-2xl border border-(--paper-edge)/35 bg-(--paper-surface)/65 px-5 py-3.5 text-right text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-(--paper-accent) sm:col-start-2"
        >
          <span className="font-display text-lg leading-snug">{getPoemTitle(next)}</span>
          <ArrowRight
            size={17}
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
      <div className="col-span-full mt-2 flex justify-center">
        <Link
          to="/poems"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-(--paper-edge)/40 px-5 py-2 text-xs font-medium tracking-[0.08em] text-(--paper-accent) uppercase transition-colors duration-300 hover:border-(--paper-accent)"
        >
          Return to the collection
        </Link>
      </div>
    </nav>
  );
}
