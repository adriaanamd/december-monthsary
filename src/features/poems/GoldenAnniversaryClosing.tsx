import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { closingImage } from "../../content/images";
import { Flourish } from "../../ornaments";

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
      className="relative mx-auto mt-14 max-w-[48rem] rounded-[28px] border border-(--paper-edge)/40 bg-(--paper-surface)/75 px-6 py-12 text-center shadow-[0_24px_48px_-24px_rgba(14,16,10,0.65)] sm:px-12 sm:py-14"
    >
      <div
        className={`mx-auto max-w-md overflow-hidden rounded-[22px] border border-ochre/55 bg-moss-deep p-2.5 shadow-lg ${inView ? "animate-glint" : ""}`}
      >
        {closingImage.src && !imageFailed ? (
          <img
            src={closingImage.src}
            onError={() => setImageFailed(true)}
            loading="lazy"
            alt={closingImage.alt}
            className="aspect-[3/2] w-full rounded-[16px] object-cover"
          />
        ) : (
          <div className="grid aspect-[3/2] place-items-center rounded-[16px] border border-ochre/35 px-4 font-prose text-sm text-oat italic">
            <p>
              {imageFailed ? "Photograph unavailable" : "Golden anniversary photograph placeholder"}
            </p>
          </div>
        )}
      </div>

      <Flourish className="mx-auto mt-8 w-20 text-ochre" />
      <h2 id="closing-title" className="mt-5 font-display text-3xl leading-snug italic sm:text-5xl">
        {statement}
      </h2>
      <p className="mt-4 text-xs font-medium tracking-[0.14em] text-(--paper-accent) uppercase">
        <time dateTime="2026-12-19">December 19, 2026</time>
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/poems"
          className="inline-flex min-h-11 items-center rounded-full border border-(--paper-edge)/50 px-5 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-300 hover:border-(--paper-accent)"
        >
          The collection
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-full border border-(--paper-edge)/50 px-5 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-300 hover:border-(--paper-accent)"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
