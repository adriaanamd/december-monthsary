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
      className="mx-auto mt-10 grid max-w-[46rem] grid-cols-1 gap-x-3 border-t border-(--paper-edge) pt-3 sm:grid-cols-2"
    >
      {previous && (
        <Link
          data-testid="previous-poem"
          to="/poems/$poemId"
          params={{ poemId: previous.id }}
          className="flex min-h-12 items-center gap-2.5 px-2 py-3 text-sm hover:bg-(--paper-surface)"
        >
          <ArrowLeft size={17} className="shrink-0" aria-hidden="true" />
          <span>{getPoemTitle(previous)}</span>
        </Link>
      )}
      {next && (
        <Link
          data-testid="next-poem"
          to="/poems/$poemId"
          params={{ poemId: next.id }}
          className="flex min-h-12 items-center justify-end gap-2.5 px-2 py-3 text-right text-sm hover:bg-(--paper-surface) sm:col-start-2"
        >
          <span>{getPoemTitle(next)}</span>
          <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
        </Link>
      )}
      <Link
        to="/poems"
        className="col-span-full mx-auto inline-flex min-h-12 items-center justify-center px-4 text-sm text-(--paper-accent) underline decoration-(--paper-edge) underline-offset-4"
      >
        Return to the collection
      </Link>
    </nav>
  );
}
