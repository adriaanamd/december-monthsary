import { Diamond } from "../../../ornaments"

export const letterPaperClass =
  "bg-[radial-gradient(ellipse_at_center,#f7e8c8_10%,#ead7b0_67%,#c39b63_100%)] text-sepia"

export function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-repeat opacity-[.19] mix-blend-multiply"
      style={{
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'150\' height=\'150\'%3E%3Cfilter id=\'grain\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.53\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23grain)\' opacity=\'.7\'/%3E%3C/svg%3E")',
      }}
    />
  )
}

export function PaperRoll() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto h-7 w-full rounded-[50%/22%] border border-[#76512f] bg-[linear-gradient(180deg,#74462c_0%,#d4aa71_20%,#f0d8a8_38%,#d2ac78_68%,#815334_95%)] shadow-[0_8px_14px_#1a0d13a8] before:absolute before:inset-y-0 before:left-0 before:w-4 before:rounded-[50%] before:bg-[repeating-radial-gradient(ellipse_at_center,#855735_0_1px,#b88b57_1px_2px,#e9ca91_2px_3px)] after:absolute after:inset-y-0 after:right-0 after:w-4 after:rounded-[50%] after:bg-[repeating-radial-gradient(ellipse_at_center,#855735_0_1px,#b88b57_1px_2px,#e9ca91_2px_3px)]"
    />
  )
}

export function WaxSeal({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return (
    <button
      data-testid="wax-seal"
      type="button"
      aria-label="Break the seal"
      aria-disabled={opening}
      onClick={onOpen}
      className={`relative z-20 grid h-[5.1rem] w-[5.1rem] place-items-center rounded-[46%_52%_43%_48%] border border-[#d4937c]/55 bg-[radial-gradient(circle_at_32%_24%,#a95156_0%,#792c41_47%,#4b182a_82%)] text-[#ffccab] shadow-[inset_0_3px_5px_#ec9a8077,inset_0_-5px_7px_#330d24aa,0_6px_12px_#381422a6] transition-[filter,scale] enabled:hover:scale-105 enabled:hover:brightness-115 ${opening ? "animate-seal-break" : "cursor-pointer"}`}
    >
      <span className="grid h-[3.6rem] w-[3.6rem] rotate-[-8deg] place-items-center rounded-full border-2 border-double border-[#e8a18d]/65 shadow-[inset_0_0_0_3px_#5b2436,inset_0_1px_4px_#330d24]">
        <Diamond className="h-7 w-7" />
      </span>
      {opening && (
        <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
          <path d="M45 1 35 23l8 12-14 13 9 10-7 21" fill="none" stroke="#2e101b" strokeWidth="2" />
        </svg>
      )}
    </button>
  )
}
