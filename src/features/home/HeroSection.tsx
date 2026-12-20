import { useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { heroImage } from "../../content/images";
import { SurfaceGrain } from "../../ornaments";

export function HeroSection() {
  const hero = useRef<HTMLElement>(null);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);

  return (
    <section
      ref={hero}
      data-testid="hero-section"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-moss-deep text-sand"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_76%_42%,rgba(198,107,61,0.2),transparent_68%),radial-gradient(ellipse_60%_55%_at_18%_25%,rgba(96,108,56,0.24),transparent_70%),radial-gradient(ellipse_80%_45%_at_50%_100%,rgba(40,47,34,0.85),transparent_72%)]"
      />
      <SurfaceGrain className="opacity-[0.03]" />

      <header className="mx-auto flex w-[calc(100%-2.5rem)] max-w-[1440px] flex-wrap items-center justify-between gap-4 border-b border-clay/30 pt-5 pb-3.5 sm:w-[calc(100%-5rem)] sm:pt-7 sm:pb-4">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm font-medium tracking-[0.04em] text-oat sm:gap-x-3.5">
          <time dateTime="2026-06-19">19 June 2026</time>
          <span aria-hidden="true" className="text-ochre">
            —
          </span>
          <time dateTime="2026-12-19">19 December 2026</time>
        </p>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <Link
            to="/"
            hash="letter"
            className="inline-flex min-h-10 items-center rounded-full border border-clay/35 bg-moss-dark/65 px-4 text-xs font-medium tracking-[0.06em] text-sand uppercase transition-colors duration-300 hover:border-ochre/70 hover:bg-moss-dark"
          >
            The letter
          </Link>
        </nav>
      </header>

      <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 py-8 sm:w-[calc(100%-5rem)] sm:py-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-14">
        <div className="order-2 flex flex-col items-start lg:order-1">
          <p className="mb-3 font-signature text-[2.3rem] leading-none text-oat sm:mb-4 sm:text-[2.95rem]">
            For Annah Claire,
          </p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(3.35rem,7.8vw,7.25rem)] leading-[0.86] font-normal tracking-[-0.03em] text-sand [font-variation-settings:'SOFT'_50,'WONK'_1]"
          >
            <span className="block">Six Months</span>
            <em className="mt-[0.08em] block pl-[0.38em] font-normal italic text-[#e5a67b]">
              of Us
            </em>
          </h1>

          <p className="mt-5 max-w-[24rem] font-prose text-base leading-relaxed text-oat sm:mt-7 sm:text-lg">
            Half a year, and still only the beginning.
          </p>

          <Link
            to="/"
            hash="letter"
            className="group mt-7 inline-flex min-h-12 items-center gap-4 rounded-full border border-ochre/60 bg-moss-dark/85 px-6 py-3 text-sm font-medium text-sand shadow-[0_14px_30px_-12px_rgba(18,20,14,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:border-ochre hover:bg-terracotta/25 sm:mt-9"
          >
            <span>Read the letter</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-terracotta/30 text-oat transition-transform duration-300 group-hover:translate-y-0.5 group-hover:bg-terracotta/45">
              <ArrowDown size={15} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="relative order-1 lg:order-2">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-4 -z-10 rounded-[36px] bg-[radial-gradient(circle_at_55%_45%,rgba(198,107,61,0.34),rgba(192,142,58,0.16)_48%,transparent_74%)] blur-2xl ${reduce ? "" : "animate-breathe"}`}
          />
          <figure className="relative overflow-hidden rounded-[24px] border border-ochre/35 bg-umber shadow-[0_28px_64px_-18px_rgba(16,18,12,0.88)] sm:rounded-[32px]">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
              <motion.div
                className="absolute inset-0 -top-[5%] -bottom-[5%]"
                style={reduce ? undefined : { y: drift }}
              >
                {failed ? (
                  <div className="grid h-full w-full place-items-center bg-moss-dark px-6 text-center">
                    <p className="font-prose text-sm text-oat italic">Artwork unavailable</p>
                  </div>
                ) : (
                  <picture className="block h-full w-full">
                    <source media="(max-width: 640px)" srcSet={heroImage.mobileSrc} />
                    <img
                      src={heroImage.src}
                      alt={heroImage.alt}
                      onError={() => setFailed(true)}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-[50%_38%]"
                    />
                  </picture>
                )}
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(180deg,rgba(30,35,25,0.14)_0%,transparent_24%,transparent_72%,rgba(30,35,25,0.52)_100%)] ring-1 ring-inset ring-sand/15"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
