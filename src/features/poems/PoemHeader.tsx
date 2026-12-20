import { heroImage } from "../../content/images";
import type { Poem } from "../../content/poems/types";
import { ChapterMotif } from "../../ornaments";
import { getPoemTitle } from "./poemPresentation";

export function PoemHeader({ poem }: { poem: Poem }) {
  return (
    <header className="relative isolate px-5 pt-10 pb-8 sm:px-10 sm:pt-14 sm:pb-12">
      {poem.theme === "memory" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-[50%_45%] opacity-15 [mask-image:linear-gradient(black,transparent)]"
          style={{ backgroundImage: `url(${heroImage.src})` }}
        />
      )}
      <div className="mx-auto max-w-[48rem]">
        <p className="inline-flex items-center gap-2 rounded-full border border-(--paper-edge)/40 bg-(--paper-surface)/75 px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-(--paper-accent) uppercase">
          <ChapterMotif motif={poem.motif} className="h-4 w-4 shrink-0" />
          <span>Chapter {poem.chapter}</span>
        </p>
        <h1
          tabIndex={-1}
          className="mt-5 font-display text-[clamp(2.75rem,7vw,5.4rem)] leading-[0.9] font-normal tracking-[-0.025em] outline-none"
        >
          {getPoemTitle(poem)}
        </h1>
        {poem.subtitle && (
          <p className="mt-4 font-prose text-lg leading-relaxed italic opacity-90">
            {poem.subtitle}
          </p>
        )}
        {poem.dedication && <p className="mt-4 font-signature text-4xl">{poem.dedication}</p>}
      </div>
    </header>
  );
}
