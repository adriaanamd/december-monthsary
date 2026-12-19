import { useId, useRef } from "react";
import { LockKeyhole, X } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useUnlock } from "./unlock";

export function ResetExperienceDialog({ reseal = false }: { reseal?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const id = useId();
  const navigate = useNavigate();
  const { phase, reset } = useUnlock();
  if (phase !== "unlocked") return null;

  function confirm() {
    dialog.current?.close();
    reset();
    navigate({
      to: "/",
      hash: reseal ? "letter" : undefined,
      replace: true,
      state: reseal ? { resealed: true } : undefined,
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
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm text-[#efcead] underline underline-offset-4 hover:text-ivory"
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
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md border border-gold bg-midnight p-6 text-left text-ivory shadow-2xl backdrop:bg-[#110c12]/80 sm:p-8"
      >
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close reset dialog"
            className="absolute top-1 right-1 grid h-11 w-11 cursor-pointer place-items-center text-[#efd3af]"
          >
            <X size={19} aria-hidden="true" />
          </button>
          <h2 id={`${id}-title`} className="font-display text-4xl font-semibold">
            {reseal ? "Reseal the letter?" : "Return to the beginning?"}
          </h2>
          <p id={`${id}-detail`} className="mt-3 font-prose text-base leading-relaxed">
            The letter will be sealed again and the poems will stay locked until you reopen it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              ref={cancel}
              type="submit"
              className="min-h-11 cursor-pointer border border-gold/70 px-4 text-sm hover:bg-wine"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirm}
              className="min-h-11 cursor-pointer bg-[#e9c38d] px-4 text-sm font-semibold text-midnight hover:bg-ivory"
            >
              {reseal ? "Reseal and lock poems" : "Reset experience"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
