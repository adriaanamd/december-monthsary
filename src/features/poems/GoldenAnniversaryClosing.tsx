import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { closingImage } from "../../content/images";

const label = "text-sm font-medium tracking-[.045em]";

export function GoldenAnniversaryClosing({ statement }: { statement?: string }) {
  const [imageFailed, setImageFailed] = useState(false);
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="closing-title"
      className="relative mx-auto mt-16 max-w-[46rem] border-t border-[#a87f43] py-10 text-center sm:py-14"
    >
      <div
        className={`mx-auto max-w-md border border-[#c39a58] bg-[#211b19] p-2 ${inView ? "animate-glint" : ""}`}
      >
        {closingImage.src && !imageFailed ? (
          <img
            src={closingImage.src}
            onError={() => setImageFailed(true)}
            loading="lazy"
            alt={closingImage.alt}
            className="aspect-[3/2] w-full object-cover"
          />
        ) : (
          <div className="grid aspect-[3/2] place-items-center border border-[#a87f43]/50 px-3 font-prose text-sm text-[#f3d6a5] italic">
            <p>
              {imageFailed ? "Photograph unavailable" : "Golden anniversary photograph placeholder"}
            </p>
          </div>
        )}
      </div>
      <h2 id="closing-title" className="mt-8 font-display text-4xl leading-none italic sm:text-5xl">
        {statement}
      </h2>
      <p className={`mt-5 text-[#e7bd83] ${label}`}>
        <time dateTime="2026-12-19">December 19, 2026</time>
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/poems"
          className="inline-flex min-h-12 items-center px-4 text-sm underline decoration-gold/70 underline-offset-5 hover:decoration-ivory"
        >
          The collection
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-12 items-center px-4 text-sm underline decoration-gold/70 underline-offset-5 hover:decoration-ivory"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
