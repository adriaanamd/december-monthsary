import { heroImage } from "../../content/images";
import type { Poem } from "../../content/poems/types";
import { ChapterMotif } from "../../ornaments";
import { getPoemTitle } from "./poemPresentation";

const label = "text-sm font-medium tracking-[.045em]";

export function PoemHeader({ poem }: { poem: Poem }) {
  return (
    <header className="relative isolate px-5 pt-12 pb-10 sm:px-10 sm:pt-20 sm:pb-14">
      {poem.theme === "memory" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-[50%_48%] opacity-15 [mask-image:linear-gradient(black,transparent)]"
          style={{ backgroundImage: `url(${heroImage.src})` }}
        />
      )}
      <div className="mx-auto max-w-[46rem]">
        <p className={`flex items-center gap-2.5 text-(--paper-accent) ${label}`}>
          <ChapterMotif motif={poem.motif} className="h-5 w-5 shrink-0" /> Chapter {poem.chapter}
        </p>
        <h1
          tabIndex={-1}
          className="mt-4 font-display text-[clamp(3rem,7.5vw,6rem)] leading-[.87] font-medium tracking-[-.035em] outline-none"
        >
          {getPoemTitle(poem)}
        </h1>
        {poem.subtitle && <p className="mt-4 font-prose text-lg italic">{poem.subtitle}</p>}
        {poem.dedication && <p className="mt-4 font-signature text-4xl">{poem.dedication}</p>}
      </div>
    </header>
  );
}
