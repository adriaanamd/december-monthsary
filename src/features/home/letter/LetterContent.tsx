import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { letter } from "../../../content/letter";
import { Flourish } from "../../../ornaments";
import { letterPaperClass, PaperGrain, ScrollCornerMarks } from "./PaperArtifacts";

export function LetterContent({
  visible,
  opening,
  closing = false,
  pageIndex,
  poemsUnlocked,
  onPageChange,
  onReachEnd,
}: {
  visible: boolean;
  opening: boolean;
  closing?: boolean;
  pageIndex: number;
  poemsUnlocked: boolean;
  onPageChange: (nextPage: number) => void;
  onReachEnd: () => void;
}) {
  const totalPages = letter.pages.length;
  const safeIndex = Math.min(totalPages - 1, Math.max(0, pageIndex));
  const currentPage = letter.pages[safeIndex];
  const isFirstPage = safeIndex === 0;
  const isLastPage = safeIndex === totalPages - 1;
  const endSentinelRef = useRef<HTMLDivElement>(null);
  const previousPage = useRef(safeIndex);
  const animatePageTurn = previousPage.current !== safeIndex;

  useEffect(() => {
    previousPage.current = safeIndex;
  }, [safeIndex]);

  useEffect(() => {
    if (!visible || !isLastPage || poemsUnlocked) return;
    const sentinel = endSentinelRef.current;
    if (!sentinel) return;

    const checkInView = () => {
      const rect = sentinel.getBoundingClientRect();
      // Ignore zero-sized rects in non-layout environments such as jsdom.
      if (rect.width === 0 && rect.height === 0) return;
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        onReachEnd();
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                onReachEnd();
              }
            },
            { threshold: 0.5 },
          )
        : null;

    observer?.observe(sentinel);
    checkInView();

    window.addEventListener("scroll", checkInView, { passive: true });
    window.addEventListener("resize", checkInView, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", checkInView);
      window.removeEventListener("resize", checkInView);
    };
  }, [visible, isLastPage, poemsUnlocked, onReachEnd]);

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
            <p
              data-testid="letter-page-indicator"
              className="mt-2 text-center font-sans text-[11px] font-medium tracking-[0.2em] text-umber/70 uppercase"
            >
              {currentPage.label} · {safeIndex + 1} of {totalPages}
            </p>
            <div className="mx-auto mt-3 h-px w-16 bg-umber/30" />

            <div
              key={currentPage.id}
              className={`mt-8 space-y-5 font-prose text-base leading-[1.95] text-umber sm:text-lg ${
                animatePageTurn && visible ? "animate-glint" : ""
              }`}
            >
              {currentPage.paragraphs.map((paragraph, index) => (
                <p key={index} className={isFirstPage && index === 0 ? "font-medium" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            {isLastPage && (
              <div className="mt-10 border-t border-umber/20 pt-6">
                <p className="font-prose text-base italic">{letter.signoff}</p>
                <p className="mt-2 font-signature text-5xl leading-relaxed text-[#5c2b1e] sm:text-6xl">
                  {letter.signature}
                </p>
                <time
                  dateTime="2026-12-19"
                  className="font-sans text-xs font-medium tracking-[0.14em] text-umber/80 uppercase"
                >
                  {letter.date}
                </time>
              </div>
            )}

            <nav
              aria-label="Letter pages"
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-umber/20 pt-6"
            >
              <button
                type="button"
                data-testid="letter-prev-page"
                onClick={() => onPageChange(safeIndex - 1)}
                disabled={isFirstPage}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-umber/30 px-4 py-2 font-sans text-xs font-medium tracking-[0.12em] text-umber uppercase transition-colors duration-200 hover:border-umber/60 hover:bg-umber/5 disabled:cursor-default disabled:opacity-35 disabled:hover:border-umber/30 disabled:hover:bg-transparent"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div aria-hidden="true" className="flex items-center gap-1.5">
                {letter.pages.map((page, index) => (
                  <span
                    key={page.id}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      index === safeIndex ? "w-5 bg-[#5c2b1e]" : "w-2 bg-umber/25"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                data-testid="letter-next-page"
                onClick={() => onPageChange(safeIndex + 1)}
                disabled={isLastPage}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#5c2b1e]/40 bg-[#5c2b1e]/10 px-4 py-2 font-sans text-xs font-medium tracking-[0.12em] text-[#5c2b1e] uppercase transition-colors duration-200 hover:border-[#5c2b1e]/70 hover:bg-[#5c2b1e]/15 disabled:cursor-default disabled:border-umber/20 disabled:bg-transparent disabled:text-umber/35"
              >
                <span>Next</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </nav>

            {isLastPage && (
              <div
                ref={endSentinelRef}
                data-testid="letter-end-sentinel"
                aria-hidden="true"
                className="h-4 w-full"
              />
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
