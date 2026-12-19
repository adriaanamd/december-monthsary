import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { poems } from "../../content/poems";
import { PoemCard } from "./PoemCard";

export function PoetryCollection() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-testid="poetry-collection"
      className="min-h-svh bg-[#291820] px-5 pb-20 sm:px-10 sm:pb-28"
    >
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center gap-2.5 py-3 text-sm text-[#f0cca0] hover:text-white"
        >
          <ArrowLeft size={17} aria-hidden="true" /> Back home
        </Link>
        <header className="max-w-4xl pt-8 pb-9 sm:pt-14 sm:pb-14">
          <h1
            tabIndex={-1}
            className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-[.85] font-medium tracking-[-.035em] outline-none"
          >
            The Words <em className="block text-[#edc6af]">Between Us</em>
          </h1>
          <p className="mt-5 font-prose text-base text-[#f4ded0] italic sm:text-lg">
            Six pieces of a story that is still being written.
          </p>
        </header>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {poems.map((poem) => (
            <PoemCard key={poem.id} poem={poem} />
          ))}
        </div>
        <p className="mt-4 w-full border-t border-[#9d7972]/70 pt-4 text-sm text-[#e7b89e]">
          Provisional chapter titles
        </p>
      </div>
    </main>
  );
}
