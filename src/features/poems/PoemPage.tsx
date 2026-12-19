import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Poem } from "../../content/poems/types";
import { GoldenAnniversaryClosing } from "./GoldenAnniversaryClosing";
import { PoemHeader } from "./PoemHeader";
import { PoemNavigation } from "./PoemNavigation";
import { PoemStanza } from "./PoemStanza";
import { getPoemThemeStyle } from "./poemPresentation";
import { ReadingProgress } from "./ReadingProgress";

export function PoemPage({ poem }: { poem: Poem }) {
  return (
    <main
      id="main"
      tabIndex={-1}
      style={getPoemThemeStyle(poem.theme)}
      className="min-h-svh bg-(--paper-base) pb-16 text-(--paper-ink) [background-image:var(--paper-pattern)]"
    >
      <ReadingProgress key={poem.id} />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <Link
          to="/poems"
          className="inline-flex min-h-12 items-center gap-2.5 text-sm text-(--paper-accent) hover:underline"
        >
          <ArrowLeft size={17} aria-hidden="true" /> The Words Between Us
        </Link>
      </div>
      <PoemHeader poem={poem} />
      <div className="px-5 sm:px-10">
        <article
          data-testid="poem-content"
          aria-label="Poem text"
          className="relative mx-auto max-w-[46rem] space-y-8 border-t border-(--paper-edge) py-9 sm:py-14"
        >
          {poem.acts?.length ? (
            <div className="space-y-10">
              {poem.acts.map((act) => (
                <section
                  key={act.chapter}
                  aria-labelledby={`poem-act-${act.chapter}`}
                  data-testid={`poem-act-${act.chapter}`}
                  className="space-y-8 border-t border-(--paper-edge) pt-8 first:border-t-0 first:pt-0"
                >
                  <header className="border-l-2 border-(--paper-accent) ps-4">
                    <p className="text-xs font-semibold tracking-[.16em] text-(--paper-accent) uppercase">
                      Act {act.chapter}
                    </p>
                    <h2
                      id={`poem-act-${act.chapter}`}
                      className="mt-2 font-display text-4xl leading-none font-medium"
                    >
                      {act.title}
                    </h2>
                  </header>
                  <div className="space-y-8">
                    {act.stanzas.map((stanza, index) => (
                      <PoemStanza key={index} lines={stanza} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : poem.stanzas.length ? (
            poem.stanzas.map((stanza, index) => <PoemStanza key={index} lines={stanza} />)
          ) : (
            <div className="min-h-32 py-3">
              <p className="font-prose text-base leading-relaxed italic">Poem forthcoming.</p>
            </div>
          )}
        </article>
        {poem.id === "06" && <GoldenAnniversaryClosing statement={poem.closingStatement} />}
        <PoemNavigation poem={poem} />
      </div>
    </main>
  );
}
