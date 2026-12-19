import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Poem } from "../../content/poems/types";
import { ChapterMotif } from "../../ornaments";
import { getPoemReadTime, getPoemTitle } from "./poemPresentation";

export function PoemCard({ poem }: { poem: Poem }) {
  return (
    <Link
      data-testid={`poem-card-${poem.id}`}
      to="/poems/$poemId"
      params={{ poemId: poem.id }}
      className="group grid min-h-40 grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] gap-x-3 border-t border-[#9d7972]/70 px-1 py-5 text-ivory hover:bg-[#38232c] sm:grid-cols-[3.25rem_minmax(0,1fr)_1.25rem] sm:gap-x-4 sm:px-2"
    >
      <div className="flex flex-col items-start gap-2 text-[#e7b89e]">
        <span aria-label={`Chapter ${poem.chapter}`} className="font-display text-3xl leading-none">
          {poem.chapter}
        </span>
        <ChapterMotif motif={poem.motif} className="ml-0.5 h-5 w-5 shrink-0" />
      </div>
      <div>
        <h2 className="font-display text-4xl leading-[.95] font-medium">{getPoemTitle(poem)}</h2>
        <p className="mt-2.5 font-prose text-sm leading-relaxed text-[#f1dacf]">
          {poem.description}
        </p>
        <p className="mt-3 text-sm text-[#e7b89e]">{getPoemReadTime(poem)}</p>
      </div>
      <ArrowRight
        size={18}
        aria-hidden="true"
        className="mt-1 shrink-0 text-[#e7b89e] transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
