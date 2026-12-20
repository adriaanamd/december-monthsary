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
      className="group flex min-h-44 flex-col justify-between rounded-[22px] border border-clay/35 bg-moss-dark/70 p-6 text-sand shadow-[0_14px_30px_-16px_rgba(14,16,10,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:border-ochre/70 hover:bg-moss-dark"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-ochre/35 bg-moss-deep/80 px-3.5 py-1.5 text-oat">
          <ChapterMotif motif={poem.motif} className="h-4 w-4 shrink-0 text-terracotta" />
          <span
            aria-label={`Chapter ${poem.chapter}`}
            className="font-display text-lg leading-none"
          >
            {poem.chapter}
          </span>
        </div>
        <ArrowRight
          size={18}
          aria-hidden="true"
          className="mt-1 shrink-0 text-oat/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-sand"
        />
      </div>

      <div className="mt-5">
        <h2 className="font-display text-3xl leading-[1.02] font-normal tracking-[-0.015em] text-sand sm:text-[2.1rem]">
          {getPoemTitle(poem)}
        </h2>
        <p className="mt-2.5 font-prose text-sm leading-relaxed text-oat/95">{poem.description}</p>
      </div>

      <p className="mt-5 text-xs font-medium tracking-[0.06em] text-[#e5a67b] uppercase">
        {getPoemReadTime(poem)}
      </p>
    </Link>
  );
}
