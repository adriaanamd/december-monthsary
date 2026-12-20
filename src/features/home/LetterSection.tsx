import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { letter } from "../../content/letter";
import { Flourish, SurfaceGrain } from "../../ornaments";
import { ResetExperienceDialog } from "../../ResetExperienceDialog";
import { useUnlock } from "../../unlock";
import { LetterContent } from "./letter/LetterContent";
import { PaperGrain, PaperRoll, WaxSeal } from "./letter/PaperArtifacts";

function SealedOverlay({
  opening,
  closing,
  onOpen,
}: {
  opening: boolean;
  closing: boolean;
  onOpen: () => void;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute inset-x-[1.65rem] -top-4 -bottom-4 bg-[linear-gradient(180deg,#6e4c32_0%,#c7a274_16%,#e8dcc7_44%,#d4b895_72%,#7e5739_94%,#5a3b25_100%)] shadow-[inset_16px_0_24px_-14px_rgba(78,50,30,0.5),inset_-16px_0_24px_-14px_rgba(78,50,30,0.5),0_18px_32px_-14px_rgba(14,16,10,0.75)] sm:inset-x-[2.15rem] ${
          opening ? "animate-seal-break" : closing ? "animate-bundle-in" : ""
        }`}
      >
        <PaperGrain />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#8f6845]/30" />
      </div>

      <div
        aria-hidden="true"
        className={`absolute -top-5 -bottom-5 left-1/2 z-10 w-14 -translate-x-1/2 shadow-[0_8px_18px_rgba(24,14,10,0.55)] sm:w-16 ${
          opening ? "animate-ribbon-loosen" : closing ? "animate-ribbon-tie" : ""
        }`}
      >
        <div className="relative h-full w-full rounded-xs border-x border-ochre/45 bg-[linear-gradient(90deg,#5b2318_0%,#9d3d28_30%,#c66b3d_52%,#8d3523_78%,#4f1d14_100%)]">
          <div className="absolute inset-y-0 left-1.5 w-px bg-oat/35" />
          <div className="absolute inset-y-0 right-1.5 w-px bg-oat/35" />
        </div>
        <div
          className="mx-auto -mt-1 flex w-10 justify-between"
          style={{ filter: "drop-shadow(0 4px 6px rgba(18,12,8,0.45))" }}
        >
          <span className="h-5 w-4 origin-top -rotate-12 rounded-b-xs bg-[linear-gradient(180deg,#8d3523,#5b2318)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" />
          <span className="h-5 w-4 origin-top rotate-12 rounded-b-xs bg-[linear-gradient(180deg,#8d3523,#5b2318)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" />
        </div>
      </div>

      <div className="absolute inset-0 z-20 grid place-items-center">
        <WaxSeal opening={opening} closing={closing} onOpen={onOpen} />
      </div>
    </>
  );
}

function ParchmentScroll() {
  const { phase, poemsUnlocked, letterPage, open, setLetterPage, unlockPoems } = useUnlock();
  const scrollWrap = useRef<HTMLDivElement>(null);
  const activeBefore = useRef(false);
  const turnedPage = useRef(false);
  const previousPhase = useRef(phase);
  const opening = phase === "opening";
  const closing = phase === "closing";
  const visible = phase === "unlocked";
  const totalPages = letter.pages.length;
  const isLastPage = letterPage >= totalPages - 1;

  useEffect(() => {
    const prev = previousPhase.current;
    previousPhase.current = phase;

    if (visible && activeBefore.current) {
      document
        .querySelector<HTMLElement>('[data-testid="letter-content"] h3')
        ?.focus({ preventScroll: true });
      activeBefore.current = false;
    } else if (closing) {
      const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollWrap.current?.scrollIntoView?.({
        block: "center",
        behavior: noMotion ? "instant" : "smooth",
      });
    } else if (prev === "closing" && phase === "locked") {
      document
        .querySelector<HTMLElement>('[data-testid="wax-seal"]')
        ?.focus({ preventScroll: true });
    }
  }, [phase, visible, closing]);

  useLayoutEffect(() => {
    if (!turnedPage.current || !visible) return;
    turnedPage.current = false;
    scrollWrap.current?.scrollIntoView?.({ block: "start", behavior: "instant" });
    document
      .querySelector<HTMLElement>('[data-testid="letter-content"] h3')
      ?.focus({ preventScroll: true });
  }, [letterPage, visible]);

  function activate() {
    activeBefore.current = true;
    open();
  }

  function handlePageChange(nextPage: number) {
    turnedPage.current = true;
    setLetterPage(nextPage);
  }

  return (
    <div ref={scrollWrap} className="mx-auto mt-12 w-full max-w-[44rem] scroll-mt-6">
      <div className="relative mx-auto w-full" aria-busy={opening || closing}>
        <PaperRoll position="top" />

        <div className="relative">
          {!visible && !closing && (
            <div className={`relative z-10 ${opening ? "h-0" : "h-32 sm:h-36"}`}>
              <SealedOverlay opening={opening} closing={false} onOpen={activate} />
            </div>
          )}

          {(opening || visible || closing) && (
            <LetterContent
              visible={visible}
              opening={opening}
              closing={closing}
              pageIndex={letterPage}
              poemsUnlocked={poemsUnlocked}
              onPageChange={handlePageChange}
              onReachEnd={unlockPoems}
            />
          )}

          {closing && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 sm:h-36">
              <SealedOverlay opening={false} closing onOpen={activate} />
            </div>
          )}
        </div>

        <PaperRoll position="bottom" />
      </div>

      <div className="mt-9 flex min-h-12 flex-col items-center gap-3">
        {visible ? (
          <>
            {poemsUnlocked ? (
              <Link
                data-testid="unlock-poems-button"
                to="/poems"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-ochre/70 bg-terracotta px-6 py-3 text-center text-sm font-semibold text-sand shadow-[0_14px_30px_-10px_rgba(198,107,61,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b55c30] sm:px-8"
              >
                <span>Discover the Words I Saved for You</span>
                <ArrowRight
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            ) : (
              <p
                role="status"
                data-testid="letter-progress-hint"
                className="py-2 text-center font-prose text-sm text-oat italic"
              >
                {isLastPage
                  ? "Read to the very end of this page to unlock what awaits."
                  : `Read through all ${totalPages} pages to unlock what awaits.`}
              </p>
            )}
            <ResetExperienceDialog reseal />
          </>
        ) : opening ? (
          <p role="status" className="py-3 font-prose text-sm text-oat italic">
            Opening the letter…
          </p>
        ) : closing ? (
          <p role="status" className="py-3 font-prose text-sm text-oat italic">
            Resealing the letter…
          </p>
        ) : (
          <button
            type="button"
            onClick={activate}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-ochre/45 bg-moss-deep/80 px-6 py-3 text-xs font-medium tracking-[0.16em] text-oat uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-ochre hover:bg-terracotta/20 hover:text-sand"
          >
            <LockKeyhole size={15} aria-hidden="true" />
            <span>Break the seal</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function LetterSection() {
  const locationState = useRouterState({ select: (state) => state.location.state });
  const { phase } = useUnlock();
  return (
    <section
      data-testid="scroll-section"
      id="letter"
      aria-labelledby="letter-heading"
      className="relative isolate overflow-hidden bg-moss-dark px-5 pt-20 pb-24 text-center text-sand sm:pt-24 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_48%_at_50%_42%,rgba(198,107,61,0.16),transparent_70%),radial-gradient(ellipse_90%_60%_at_50%_100%,rgba(30,35,25,0.85),transparent_75%)]"
      />
      <SurfaceGrain className="opacity-[0.03]" />

      <div className="mx-auto max-w-3xl">
        <Flourish className="mx-auto mb-6 w-24 text-ochre" />
        <p className="font-sans text-xs font-medium tracking-[0.22em] text-oat uppercase">
          Private correspondence
        </p>
        <h2
          id="letter-heading"
          tabIndex={-1}
          className="mx-auto mt-4 font-display text-5xl leading-[0.96] font-normal tracking-[-0.02em] text-sand outline-none sm:text-7xl"
        >
          There are things a photograph <em className="italic text-[#e5a67b]">cannot say.</em>
        </h2>
        <p className="mx-auto mt-5 font-prose text-base text-oat italic sm:text-lg">
          Some words were meant for you alone.
        </p>

        {locationState?.lockedRedirect && (
          <p
            role="status"
            className="mx-auto mt-6 max-w-sm rounded-2xl border border-ochre/45 bg-moss-deep/90 px-5 py-3.5 text-sm text-sand shadow-lg"
          >
            {phase === "unlocked"
              ? "Finish reading the letter to the very end first."
              : "Every story has a beginning. Open the letter first."}
          </p>
        )}
      </div>

      <div className="text-left">
        <ParchmentScroll />
      </div>
    </section>
  );
}
