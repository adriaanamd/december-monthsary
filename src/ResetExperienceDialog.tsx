import { useId, useRef } from "react";
import { LockKeyhole, X } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useUnlock } from "./unlock";

export function ResetExperienceDialog({ reseal = false }: { reseal?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const id = useId();
  const navigate = useNavigate();
  const { phase, reseal: resealScroll, reset } = useUnlock();
  if (phase !== "unlocked") return null;

  function confirm() {
    dialog.current?.close();
    if (reseal) {
      resealScroll();
      return;
    }
    reset();
    navigate({
      to: "/",
      replace: true,
    });
  }

  return (
    <>
      <button
        data-testid={reseal ? "reseal-letter" : "reset-experience"}
        type="button"
        onClick={() => {
          dialog.current?.showModal();
          cancel.current?.focus();
        }}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm text-oat underline decoration-clay/50 underline-offset-4 transition-colors duration-300 hover:text-sand hover:decoration-ochre"
      >
        {reseal ? (
          <>
            <LockKeyhole size={15} aria-hidden="true" /> Reseal the letter
          </>
        ) : (
          "Experience it from the beginning"
        )}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-detail`}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-[26px] border border-ochre/45 bg-moss-dark p-6 text-left text-sand shadow-2xl backdrop:bg-[#141710]/80 sm:p-8"
      >
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close reset dialog"
            className="absolute top-2 right-2 grid h-11 w-11 cursor-pointer place-items-center rounded-full text-oat transition-colors duration-200 hover:bg-moss-deep hover:text-sand"
          >
            <X size={19} aria-hidden="true" />
          </button>
          <h2 id={`${id}-title`} className="pr-8 font-display text-3xl font-normal sm:text-4xl">
            {reseal ? "Reseal the letter?" : "Return to the beginning?"}
          </h2>
          <p id={`${id}-detail`} className="mt-3 font-prose text-base leading-relaxed text-oat">
            The letter will be sealed again and the poems will stay locked until you read it to the
            end again.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              ref={cancel}
              type="submit"
              className="min-h-11 cursor-pointer rounded-full border border-clay/55 px-5 text-sm text-sand transition-colors duration-200 hover:border-ochre hover:bg-moss-deep"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirm}
              className="min-h-11 cursor-pointer rounded-full bg-terracotta px-5 text-sm font-semibold text-sand transition-colors duration-200 hover:bg-[#b55c30]"
            >
              {reseal ? "Reseal and lock poems" : "Reset experience"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
