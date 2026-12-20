import { letter } from "../../../content/letter";
import { Flourish } from "../../../ornaments";
import { letterPaperClass, PaperGrain, ScrollCornerMarks } from "./PaperArtifacts";

export function LetterContent({
  visible,
  opening,
  closing = false,
}: {
  visible: boolean;
  opening: boolean;
  closing?: boolean;
}) {
  return (
    <div
      className={`relative z-10 -my-5 grid sm:-my-6 ${
        opening
          ? "min-h-[8rem] animate-unroll grid-rows-[0fr] sm:min-h-[9rem]"
          : closing
            ? "min-h-[8rem] animate-rollup grid-rows-[1fr] sm:min-h-[9rem]"
            : "grid-rows-[1fr]"
      }`}
      inert={!visible}
    >
      <div className="min-h-0 overflow-hidden">
        <article
          data-testid={visible ? "letter-content" : undefined}
          className={`relative mx-[1.65rem] px-7 py-20 shadow-[inset_16px_0_26px_-14px_rgba(88,58,34,0.44),inset_-16px_0_26px_-14px_rgba(88,58,34,0.44)] sm:mx-[2.15rem] sm:px-14 sm:py-24 lg:px-[4.75rem] ${letterPaperClass}`}
        >
          <PaperGrain />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,rgba(78,50,30,0.48)_0%,rgba(110,74,46,0.16)_52%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(0deg,rgba(78,50,30,0.48)_0%,rgba(110,74,46,0.16)_52%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-12 bottom-12 rounded-[18px] border border-umber/25 sm:inset-x-6 sm:top-14 sm:bottom-14 sm:rounded-[22px]"
          />
          <ScrollCornerMarks />

          <div className={`relative ${opening ? "animate-ink" : closing ? "animate-ink-out" : ""}`}>
            <Flourish className="mx-auto w-20 text-umber/75" />
            <h3
              tabIndex={-1}
              className="mt-4 text-center font-display text-4xl font-medium tracking-[-0.02em] text-umber outline-none sm:text-5xl"
            >
              {letter.title}
            </h3>
            <div className="mx-auto mt-3 h-px w-16 bg-umber/30" />

            <div className="mt-8 space-y-5 font-prose text-base leading-[1.95] text-umber sm:text-lg">
              <p className="font-medium italic">{letter.salutation}</p>
              {letter.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={paragraph.startsWith("[") ? "text-sm text-umber/80 italic" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-umber/20 pt-6">
              <p className="font-prose text-base italic">{letter.signoff}</p>
              <p className="mt-1 font-signature text-5xl leading-relaxed text-[#5c2b1e] sm:text-6xl">
                {letter.signature}
              </p>
              <time
                dateTime="2026-12-19"
                className="font-sans text-xs font-medium tracking-[0.14em] text-umber/80 uppercase"
              >
                {letter.date}
              </time>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
