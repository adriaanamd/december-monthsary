import { useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { heroImage } from "../../content/images";

export function HeroSection() {
  const hero = useRef<HTMLElement>(null);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);

  return (
    <section
      ref={hero}
      data-testid="hero-section"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#21151b]"
    >
      <motion.div
        className="absolute inset-x-0 top-0 bottom-[19%] -z-30 bg-[#3b242a] sm:bottom-0 sm:left-[12%] lg:left-[17%]"
        style={reduce ? undefined : { y: drift }}
      >
        {failed ? (
          <p className="absolute top-28 right-5 bg-midnight px-4 py-2 text-sm sm:right-14">
            Artwork unavailable
          </p>
        ) : (
          <picture className="absolute inset-0 block">
            <source media="(max-width: 640px)" srcSet={heroImage.mobileSrc} />
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              onError={() => setFailed(true)}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[50%_28%] sm:object-[left_44%]"
            />
          </picture>
        )}
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#1a101a8c,transparent_24%,transparent_33%,#21151bea_67%,#21151b_80%)] sm:bg-[linear-gradient(90deg,#21151b_13%,#21151bf0_20%,#21151ba8_36%,#21151b26_60%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,#21151b9c,transparent_20%,transparent_64%,#21151b96)] sm:block"
      />
      <header className="mx-auto w-[calc(100%-2.5rem)] max-w-[1600px] border-b border-[#e7c4a4]/55 pt-5 pb-3 sm:w-[calc(100%-5rem)] sm:pt-8 lg:w-[88%]">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm font-medium tracking-[.055em] text-[#fff0da] sm:gap-x-3.5">
          <time dateTime="2026-06-19">19 June 2026</time>
          <span aria-hidden="true">—</span>
          <time dateTime="2026-12-19">19 December 2026</time>
        </p>
      </header>
      <div className="mx-auto flex w-[calc(100%-2.5rem)] max-w-[1600px] flex-1 flex-col items-start justify-end pt-[clamp(12rem,40svh,32rem)] pb-9 sm:w-[calc(100%-5rem)] sm:justify-center sm:pt-14 sm:pb-20 lg:w-[88%]">
        <p className="mb-3 font-signature text-[2.25rem] leading-none text-[#ffd2ad] sm:mb-5 sm:text-[2.8rem]">
          For Annah Claire,
        </p>
        <h1
          id="hero-title"
          className="font-display text-[clamp(3.7rem,9.3vw,9.5rem)] leading-[.76] font-medium tracking-[-.055em] text-ivory"
        >
          <span className="block">Six Months</span>
          <em className="mt-[.07em] block pl-[.42em] font-medium text-[#ffe2c9]">of Us</em>
        </h1>
        <p className="mt-5 max-w-[24rem] font-prose text-base leading-relaxed text-[#fff2e1] sm:mt-8 sm:text-lg">
          Half a year, and still only the beginning.
        </p>
        <Link
          to="/"
          hash="letter"
          className="group mt-5 inline-flex min-h-12 items-center gap-8 border-b border-[#eac291]/70 pr-1 text-sm font-medium text-[#fff0d7] hover:border-ivory hover:text-white sm:mt-7"
        >
          Read the letter{" "}
          <ArrowDown
            size={17}
            aria-hidden="true"
            className="transition-transform group-hover:translate-y-1"
          />
        </Link>
      </div>
    </section>
  );
}
