import { useEffect, useRef } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Flourish } from "../../ornaments";
import { ResetExperienceDialog } from "../../ResetExperienceDialog";
import { useUnlock } from "../../unlock";
import { LetterContent } from "./letter/LetterContent";
import { PaperGrain, PaperRoll, WaxSeal } from "./letter/PaperArtifacts";

function ParchmentScroll() {
  const { phase, open } = useUnlock();
  const activeBefore = useRef(false);
  const opening = phase === "opening";
  const visible = phase === "unlocked";

  useEffect(() => {
    if (visible && activeBefore.current) {
      document
        .querySelector<HTMLElement>('[data-testid="letter-content"] h3')
        ?.focus({ preventScroll: true });
      activeBefore.current = false;
    }
  }, [visible]);

  function activate() {
    activeBefore.current = true;
    open();
  }

  return (
    <div className="mx-auto mt-12 w-full max-w-2xl">
      <div className="relative mx-auto w-full" aria-busy={opening}>
        <PaperRoll />
        {!visible && (
          <div className={`relative ${opening ? "h-0" : "h-[6.25rem]"}`}>
            <div
              aria-hidden="true"
              className={`absolute inset-x-2 top-[-8px] h-28 bg-[linear-gradient(180deg,#9b7044,#e2bd81_22%,#f5dfaa_52%,#c39c65_82%,#855533)] sm:inset-x-4 ${opening ? "animate-seal-break" : ""}`}
            >
              <PaperGrain />
            </div>
            <div
              aria-hidden="true"
              className={`absolute top-[-10px] left-1/2 z-10 h-[7.5rem] w-[3.75rem] -translate-x-1/2 border-x border-[#d7a589]/45 bg-[linear-gradient(90deg,#4b1629,#874353_35%,#61283d_70%,#3f1427)] ${opening ? "animate-ribbon-loosen" : ""}`}
            />
            <div className="absolute top-2 left-1/2 z-20 -translate-x-1/2">
              <WaxSeal opening={opening} onOpen={activate} />
            </div>
          </div>
        )}
        {(opening || visible) && <LetterContent visible={visible} opening={opening} />}
        <PaperRoll />
      </div>
      <div className="mt-7 flex min-h-12 flex-col items-center gap-2">
        {visible ? (
          <>
            <Link
              data-testid="unlock-poems-button"
              to="/poems"
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-gold bg-[#e9c38d] px-4 py-2.5 text-center text-sm font-semibold text-midnight transition-colors hover:bg-ivory sm:px-6"
            >
              Discover the Words I Saved for You{" "}
              <ArrowRight aria-hidden="true" size={18} className="shrink-0" />
            </Link>
            <ResetExperienceDialog reseal />
          </>
        ) : opening ? (
          <p role="status" className="py-3 font-prose text-sm text-ivory italic">
            Opening the letter…
          </p>
        ) : (
          <button
            type="button"
            onClick={activate}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 px-4 text-sm font-medium tracking-[.18em] text-[#efc993] uppercase hover:text-ivory"
          >
            <LockKeyhole size={15} aria-hidden="true" /> Break the seal
          </button>
        )}
      </div>
    </div>
  );
}

export function LetterSection() {
  const locationState = useRouterState({ select: (state) => state.location.state });
  return (
    <section
      data-testid="scroll-section"
      id="letter"
      aria-labelledby="letter-heading"
      className="bg-[radial-gradient(ellipse_at_50%_35%,#462531_0%,#291820_68%)] px-5 pt-16 pb-20 text-center sm:pt-20 sm:pb-24"
    >
      <Flourish className="mx-auto mb-6 w-[4.5rem] text-gold" />
      <p className="font-sans text-sm font-medium tracking-[.25em] text-[#e9c38d] uppercase">
        Private correspondence
      </p>
      <h2
        id="letter-heading"
        tabIndex={-1}
        className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[.97] font-medium text-ivory outline-none sm:text-7xl"
      >
        There are things a photograph <em className="text-[#efbd9c]">cannot say.</em>
      </h2>
      <p className="mx-auto mt-5 font-prose text-base text-[#f1d8d0] italic">
        Some words were meant for you alone.
      </p>
      {locationState?.lockedRedirect && (
        <p
          role="status"
          className="mx-auto mt-6 max-w-sm border border-gold/50 bg-midnight px-4 py-3 text-sm text-ivory"
        >
          Every story has a beginning. Open the letter first.
        </p>
      )}
      <div className="text-left">
        <ParchmentScroll />
      </div>
    </section>
  );
}
