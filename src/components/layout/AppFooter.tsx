import { ResetExperienceDialog } from "../../ResetExperienceDialog";
import { SnowfallToggle } from "./Snowfall";

export function AppFooter() {
  return (
    <footer className="border-t border-clay/25 bg-moss-deep px-5 py-6 text-sand sm:px-10 lg:px-[5vw]">
      <div className="mx-auto flex min-h-12 max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="font-signature text-3xl text-oat">Adriaan</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <SnowfallToggle />
          <ResetExperienceDialog />
        </div>
      </div>
    </footer>
  );
}
