import { letter } from "../../../content/letter";
import { Flourish } from "../../../ornaments";
import { letterPaperClass, PaperGrain } from "./PaperArtifacts";

export function LetterContent({ visible, opening }: { visible: boolean; opening: boolean }) {
  return (
    <div
      className={`grid ${opening ? "min-h-[6.25rem] animate-unroll grid-rows-[0fr]" : "grid-rows-[1fr]"}`}
      inert={!visible}
    >
      <div className="min-h-0 overflow-hidden">
        <article
          data-testid={visible ? "letter-content" : undefined}
          className={`relative mx-2 -my-1 px-5 py-12 sm:mx-4 sm:px-12 sm:py-16 lg:px-[4.5rem] ${letterPaperClass}`}
        >
          <PaperGrain />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#986e489c] sm:inset-5"
          />
          <div className={`relative ${opening ? "animate-ink" : ""}`}>
            <Flourish className="mx-auto w-14 text-[#805336]" />
            <h3
              tabIndex={-1}
              className="mt-3 text-center font-display text-4xl font-semibold outline-none sm:text-5xl"
            >
              {letter.title}
            </h3>
            <div className="mt-8 space-y-5 font-prose text-base leading-[1.9] sm:text-lg">
              <p className="italic">{letter.salutation}</p>
              {letter.paragraphs.map((paragraph, index) => (
                <p key={index} className={paragraph.startsWith("[") ? "text-sm italic" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <p className="font-prose text-base italic">{letter.signoff}</p>
              <p className="mt-1 font-signature text-5xl leading-relaxed sm:text-6xl">
                {letter.signature}
              </p>
              <time dateTime="2026-12-19" className="font-sans text-sm tracking-[.12em] uppercase">
                {letter.date}
              </time>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
