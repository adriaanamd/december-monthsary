import { CornerBotanical, Diamond, SurfaceGrain } from "../../../ornaments";

export const letterPaperClass =
  "bg-[radial-gradient(ellipse_at_50%_28%,#e8dcc7_20%,#dcc8a8_68%,#c4a37b_100%)] text-umber";

export function PaperGrain() {
  return <SurfaceGrain className="opacity-[0.15] mix-blend-multiply" />;
}

function ScrollFinial({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center ${isLeft ? "flex-row" : "flex-row-reverse"}`}
    >
      <div
        className={`h-3.5 w-2.5 border border-[#3e2618] bg-[linear-gradient(180deg,#5a3b26_0%,#8b6242_36%,#4b311f_85%,#2f1d11_100%)] shadow-sm sm:h-4 sm:w-3.5 ${
          isLeft ? "rounded-l-full" : "rounded-r-full"
        }`}
      />
      <div className="h-5 w-1.5 border-y border-[#745121] bg-[linear-gradient(180deg,#8c6427_0%,#e2be79_38%,#a47831_76%,#624419_100%)] sm:h-6 sm:w-2" />
      <div className="h-4 w-2 border-y border-[#3b2517] bg-[linear-gradient(180deg,#543724_0%,#7d563a_42%,#3c2617_100%)] sm:h-5 sm:w-2.5" />
    </div>
  );
}

export function PaperRoll({ position = "top" }: { position?: "top" | "bottom" }) {
  const isTop = position === "top";
  return (
    <div aria-hidden="true" className="relative z-20 mx-auto flex w-full items-center select-none">
      <ScrollFinial side="left" />
      <div
        className={`relative h-9 flex-1 overflow-hidden rounded-[10px] border border-[#6e4c32] sm:h-11 sm:rounded-[12px] ${
          isTop
            ? "bg-[linear-gradient(180deg,#6c482e_0%,#c7a274_16%,#ebd9bc_36%,#d4b895_64%,#8e6443_90%,#5c3c26_100%)] shadow-[0_14px_24px_-6px_rgba(20,22,15,0.75),inset_0_1px_1px_rgba(232,220,199,0.55)]"
            : "bg-[linear-gradient(180deg,#5f3e27_0%,#ba9364_18%,#e8dcc7_42%,#cba87c_72%,#7e5739_94%,#4f3320_100%)] shadow-[0_18px_32px_-8px_rgba(14,16,10,0.85),inset_0_1px_1px_rgba(232,220,199,0.45)]"
        }`}
      >
        <PaperGrain />
        <div
          className={`pointer-events-none absolute inset-x-4 h-px ${
            isTop ? "bottom-1.5 bg-[#5a3a24]/45" : "top-1.5 bg-[#fff2dc]/45"
          }`}
        />
        <span className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-[linear-gradient(90deg,rgba(62,38,22,0.55),transparent)]" />
        <span className="pointer-events-none absolute inset-y-0 right-0 w-2.5 bg-[linear-gradient(270deg,rgba(62,38,22,0.55),transparent)]" />
      </div>
      <ScrollFinial side="right" />
    </div>
  );
}

export function ScrollCornerMarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-5 top-14 bottom-14 text-umber/40 sm:inset-x-8 sm:top-16 sm:bottom-16"
    >
      <CornerBotanical className="absolute top-0 left-0 h-7 w-7 sm:h-8 sm:w-8" />
      <CornerBotanical className="absolute top-0 right-0 h-7 w-7 rotate-90 sm:h-8 sm:w-8" />
      <CornerBotanical className="absolute bottom-0 left-0 h-7 w-7 -rotate-90 sm:h-8 sm:w-8" />
      <CornerBotanical className="absolute right-0 bottom-0 h-7 w-7 rotate-180 sm:h-8 sm:w-8" />
    </div>
  );
}

export function WaxSeal({
  opening,
  closing = false,
  onOpen,
}: {
  opening: boolean;
  closing?: boolean;
  onOpen: () => void;
}) {
  const busy = opening || closing;
  return (
    <button
      data-testid="wax-seal"
      type="button"
      aria-label="Break the seal"
      aria-disabled={busy}
      onClick={onOpen}
      className={`group relative z-30 grid h-24 w-24 place-items-center rounded-full text-[#f0c79e] transition-transform duration-300 enabled:hover:scale-[1.06] sm:h-[6.5rem] sm:w-[6.5rem] ${
        opening ? "animate-seal-break" : closing ? "animate-seal-stamp" : "cursor-pointer"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full bg-terracotta/30 blur-lg transition-opacity duration-300 group-hover:opacity-90"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 110 110"
        className="absolute inset-0 h-full w-full drop-shadow-[0_10px_16px_rgba(22,16,12,0.68)]"
      >
        <defs>
          <radialGradient id="wax-body" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#c4593e" />
            <stop offset="46%" stopColor="#8d3325" />
            <stop offset="86%" stopColor="#5c1d16" />
            <stop offset="100%" stopColor="#42120e" />
          </radialGradient>
          <radialGradient id="wax-well" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#6c2319" />
            <stop offset="72%" stopColor="#842e21" />
            <stop offset="100%" stopColor="#4e1610" />
          </radialGradient>
        </defs>
        <path
          d="M54 5c10-1 18 4 25 2 8-1 14 5 17 13 2 7 9 13 8 22 0 9 4 17-1 25-4 8-3 17-10 23-8 6-14 13-24 12-9 0-16 5-25 1-8-3-18-3-23-11-6-8-13-15-11-25 2-9-5-16-2-25 2-9 5-17 12-23 7-5 14-12 24-11 4 0 7-3 10-3Z"
          fill="url(#wax-body)"
          stroke="#d89b72"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle
          cx="55"
          cy="55"
          r="33"
          fill="url(#wax-well)"
          stroke="#dfaa82"
          strokeOpacity="0.52"
          strokeWidth="1.5"
        />
        <circle
          cx="55"
          cy="55"
          r="28.5"
          fill="none"
          stroke="#3e120d"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        {opening && (
          <path
            d="M59 8 46 34l11 16-19 17 13 13-9 23"
            fill="none"
            stroke="#2a0c08"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <Diamond className="relative z-10 h-8 w-8 -rotate-6 drop-shadow-[0_1px_2px_rgba(38,12,8,0.85)] transition-transform duration-300 group-hover:rotate-0 sm:h-9 sm:w-9" />
    </button>
  );
}
