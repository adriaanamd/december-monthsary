import { ResetExperienceDialog } from "../../ResetExperienceDialog";

export function AppFooter() {
  return (
    <footer className="border-t border-[#ad8b65]/40 bg-[#21151d] px-5 py-5 text-ivory sm:px-10 lg:px-[5vw]">
      <div className="mx-auto flex min-h-12 max-w-[1550px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="font-signature text-3xl text-[#eed6be]">Adriaan</p>
        <ResetExperienceDialog />
      </div>
    </footer>
  );
}
