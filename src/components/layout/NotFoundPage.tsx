import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="grid min-h-[75svh] place-items-center bg-[radial-gradient(ellipse_at_top,#492934,#291820_70%)] px-5 py-20 text-center"
    >
      <div>
        <p className="text-sm font-medium tracking-[.2em] text-[#edc18c]">404</p>
        <h1
          tabIndex={-1}
          className="mt-4 font-display text-6xl font-medium outline-none sm:text-8xl"
        >
          A missing page
        </h1>
        <p className="mx-auto mt-4 max-w-sm font-prose text-base leading-relaxed text-[#f4ded0]">
          That page isn’t part of this story.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-12 items-center gap-2 border border-gold/70 px-4 text-sm text-[#f0cca0] hover:bg-wine"
        >
          <ArrowLeft size={17} aria-hidden="true" /> Back home
        </Link>
      </div>
    </main>
  );
}
