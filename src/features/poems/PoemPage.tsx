import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Poem } from "../../content/poems/types";
import { SurfaceGrain } from "../../ornaments";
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
      className="relative isolate min-h-svh overflow-hidden bg-(--paper-base) pt-4 pb-20 text-(--paper-ink) [background-image:var(--paper-pattern)] sm:pt-6"
    >
      <SurfaceGrain className="opacity-[0.035]" />
      <ReadingProgress key={poem.id} />

      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <Link
          to="/poems"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-(--paper-edge)/45 bg-(--paper-surface)/70 px-4 py-2 text-xs font-medium tracking-[0.06em] text-(--paper-accent) uppercase transition-colors duration-300 hover:border-(--paper-accent)"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>The Words Between Us</span>
        </Link>
      </div>

      <PoemHeader poem={poem} />

      <div className="px-5 sm:px-10">
        <article
          data-testid="poem-content"
          aria-label="Poem text"
          className="relative mx-auto max-w-[48rem] space-y-8 rounded-[26px] border border-(--paper-edge)/35 bg-(--paper-surface)/60 px-6 py-10 shadow-[0_24px_48px_-24px_rgba(18,14,10,0.4)] sm:rounded-[32px] sm:px-12 sm:py-14"
        >
          {poem.acts?.length ? (
            <div className="space-y-12">
              <nav
                aria-label="Poem acts"
                className="flex flex-wrap gap-2 border-b border-(--paper-edge)/35 pb-6"
              >
                {poem.acts.map((act) => (
                  <a
                    key={act.chapter}
                    href={`#poem-act-${act.chapter}`}
                    className="inline-flex min-h-9 items-center rounded-full border border-(--paper-edge)/45 bg-(--paper-base)/45 px-3.5 py-1 text-xs font-medium tracking-[0.06em] text-(--paper-accent) transition-colors duration-300 hover:border-(--paper-accent)"
                  >
                    Act {act.chapter}
                  </a>
                ))}
              </nav>

              {poem.acts.map((act) => (
                <section
                  key={act.chapter}
                  aria-labelledby={`poem-act-${act.chapter}`}
                  data-testid={`poem-act-${act.chapter}`}
                  className="scroll-mt-8 space-y-8 border-t border-(--paper-edge)/35 pt-9 first:border-t-0 first:pt-0"
                >
                  <header className="border-l-2 border-(--paper-accent) ps-4">
                    <p className="text-xs font-semibold tracking-[0.16em] text-(--paper-accent) uppercase">
                      Act {act.chapter}
                    </p>
                    <h2
                      id={`poem-act-${act.chapter}`}
                      className="mt-2 font-display text-3xl leading-tight font-normal sm:text-4xl"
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
