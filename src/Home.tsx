import { useRef, useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, LockKeyhole } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { heroImage } from './content/images'
import { letter } from './content/letter'
import { Diamond, Flourish } from './ornaments'
import { ResetExperienceDialog } from './ResetExperienceDialog'
import { useUnlock } from './unlock'

function HeroSection() {
  const hero = useRef<HTMLElement>(null)
  const [failed, setFailed] = useState(false)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '9%'])

  return <section ref={hero} data-testid="hero-section" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#21151b]">
    <motion.div className="absolute inset-x-0 top-0 bottom-[19%] -z-30 bg-[#3b242a] sm:bottom-0 sm:left-[12%] lg:left-[17%]" style={reduce ? undefined : { y: drift }}>
      {failed ? <p className="absolute top-28 right-5 bg-midnight px-4 py-2 text-sm sm:right-14">Artwork unavailable</p> :
        <picture className="absolute inset-0 block">
          <source media="(max-width: 640px)" srcSet={heroImage.mobileSrc} />
          <img src={heroImage.src} alt={heroImage.alt} onError={() => setFailed(true)} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[50%_28%] sm:object-[left_44%]" />
        </picture>}
    </motion.div>
    <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#1a101a8c,transparent_24%,transparent_33%,#21151bea_67%,#21151b_80%)] sm:bg-[linear-gradient(90deg,#21151b_13%,#21151bf0_20%,#21151ba8_36%,#21151b26_60%,transparent_76%)]" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,#21151b9c,transparent_20%,transparent_64%,#21151b96)] sm:block" />
    <header className="mx-auto w-[calc(100%-2.5rem)] max-w-[1600px] border-b border-[#e7c4a4]/55 pt-5 pb-3 sm:w-[calc(100%-5rem)] sm:pt-8 lg:w-[88%]">
      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm font-medium tracking-[.055em] text-[#fff0da] sm:gap-x-3.5">
        <time dateTime="2026-06-19">19 June 2026</time><span aria-hidden="true">—</span><time dateTime="2026-12-19">19 December 2026</time>
      </p>
    </header>
    <div className="mx-auto flex w-[calc(100%-2.5rem)] max-w-[1600px] flex-1 flex-col items-start justify-end pt-[clamp(12rem,40svh,32rem)] pb-9 sm:w-[calc(100%-5rem)] sm:justify-center sm:pt-14 sm:pb-20 lg:w-[88%]">
      <p className="mb-3 font-signature text-[2.25rem] leading-none text-[#ffd2ad] sm:mb-5 sm:text-[2.8rem]">For Annah Claire,</p>
      <h1 id="hero-title" className="font-display text-[clamp(3.7rem,9.3vw,9.5rem)] leading-[.76] font-medium tracking-[-.055em] text-ivory">
        <span className="block">Six Months</span>
        <em className="mt-[.07em] block pl-[.42em] font-medium text-[#ffe2c9]">of Us</em>
      </h1>
      <p className="mt-5 max-w-[24rem] font-prose text-base leading-relaxed text-[#fff2e1] sm:mt-8 sm:text-lg">Half a year, and still only the beginning.</p>
      <Link to="/#letter" className="group mt-5 inline-flex min-h-12 items-center gap-8 border-b border-[#eac291]/70 pr-1 text-sm font-medium text-[#fff0d7] hover:border-ivory hover:text-white sm:mt-7">
        Read the letter <ArrowDown size={17} aria-hidden="true" className="transition-transform group-hover:translate-y-1" />
      </Link>
    </div>
  </section>
}

const paper = 'bg-[radial-gradient(ellipse_at_center,#f7e8c8_10%,#ead7b0_67%,#c39b63_100%)] text-sepia'

function PaperGrain() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-repeat opacity-[.19] mix-blend-multiply"
    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.53' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='.7'/%3E%3C/svg%3E")` }} />
}

function Roll() {
  return <div aria-hidden="true" className="relative z-10 mx-auto h-7 w-full rounded-[50%/22%] border border-[#76512f] bg-[linear-gradient(180deg,#74462c_0%,#d4aa71_20%,#f0d8a8_38%,#d2ac78_68%,#815334_95%)] shadow-[0_8px_14px_#1a0d13a8] before:absolute before:inset-y-0 before:left-0 before:w-4 before:rounded-[50%] before:bg-[repeating-radial-gradient(ellipse_at_center,#855735_0_1px,#b88b57_1px_2px,#e9ca91_2px_3px)] after:absolute after:inset-y-0 after:right-0 after:w-4 after:rounded-[50%] after:bg-[repeating-radial-gradient(ellipse_at_center,#855735_0_1px,#b88b57_1px_2px,#e9ca91_2px_3px)]" />
}

function WaxSeal({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return <button data-testid="wax-seal" type="button" aria-label="Break the seal" aria-disabled={opening} onClick={onOpen}
    className={`relative z-20 grid h-[5.1rem] w-[5.1rem] place-items-center rounded-[46%_52%_43%_48%] border border-[#d4937c]/55 bg-[radial-gradient(circle_at_32%_24%,#a95156_0%,#792c41_47%,#4b182a_82%)] text-[#ffccab] shadow-[inset_0_3px_5px_#ec9a8077,inset_0_-5px_7px_#330d24aa,0_6px_12px_#381422a6] transition-[filter,scale] enabled:hover:scale-105 enabled:hover:brightness-115 ${opening ? 'animate-seal-break' : 'cursor-pointer'}`}>
    <span className="grid h-[3.6rem] w-[3.6rem] rotate-[-8deg] place-items-center rounded-full border-2 border-double border-[#e8a18d]/65 shadow-[inset_0_0_0_3px_#5b2436,inset_0_1px_4px_#330d24]">
      <Diamond className="h-7 w-7" />
    </span>
    {opening && <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute inset-0 h-full w-full"><path d="M45 1 35 23l8 12-14 13 9 10-7 21" fill="none" stroke="#2e101b" strokeWidth="2" /></svg>}
  </button>
}

function LetterContent({ visible, opening }: { visible: boolean; opening: boolean }) {
  return <div className={`grid ${opening ? 'min-h-[6.25rem] animate-unroll grid-rows-[0fr]' : 'grid-rows-[1fr]'}`} inert={!visible}>
    <div className="min-h-0 overflow-hidden">
      <article data-testid={visible ? 'letter-content' : undefined} className={`relative mx-2 -my-1 px-5 py-12 sm:mx-4 sm:px-12 sm:py-16 lg:px-[4.5rem] ${paper}`}>
        <PaperGrain />
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-[#986e489c] sm:inset-5"/>
        <div className={`relative ${opening ? 'animate-ink' : ''}`}>
          <Flourish className="mx-auto w-14 text-[#805336]" />
          <h3 tabIndex={-1} className="mt-3 text-center font-display text-4xl font-semibold outline-none sm:text-5xl">{letter.title}</h3>
          <div className="mt-8 space-y-5 font-prose text-base leading-[1.9] sm:text-lg">
            <p className="italic">{letter.salutation}</p>
            {letter.paragraphs.map((paragraph, i) => <p key={i} className={paragraph.startsWith('[') ? 'text-sm italic' : undefined}>{paragraph}</p>)}
          </div>
          <div className="mt-8">
            <p className="font-prose text-base italic">{letter.signoff}</p>
            <p className="mt-1 font-signature text-5xl leading-relaxed sm:text-6xl">{letter.signature}</p>
            <time dateTime="2026-12-19" className="font-sans text-sm tracking-[.12em] uppercase">{letter.date}</time>
          </div>
        </div>
      </article>
    </div>
  </div>
}

function ParchmentScroll() {
  const { phase, open } = useUnlock()
  const activeBefore = useRef(false)
  const opening = phase === 'opening'
  const visible = phase === 'unlocked'
  useEffect(() => {
    if (visible && activeBefore.current) {
      document.querySelector<HTMLElement>('[data-testid="letter-content"] h3')?.focus({ preventScroll: true })
      activeBefore.current = false
    }
  }, [visible])
  function activate() {
    activeBefore.current = true
    open()
  }
  return <div className="mx-auto mt-12 w-full max-w-2xl">
    <div className="relative mx-auto w-full" aria-busy={opening}>
      <Roll />
      {!visible && <div className={`relative ${opening ? 'h-0' : 'h-[6.25rem]'}`}>
        <div aria-hidden="true" className={`absolute inset-x-2 top-[-8px] h-28 bg-[linear-gradient(180deg,#9b7044,#e2bd81_22%,#f5dfaa_52%,#c39c65_82%,#855533)] sm:inset-x-4 ${opening ? 'animate-seal-break' : ''}`}><PaperGrain /></div>
        <div aria-hidden="true" className={`absolute top-[-10px] left-1/2 z-10 h-[7.5rem] w-[3.75rem] -translate-x-1/2 border-x border-[#d7a589]/45 bg-[linear-gradient(90deg,#4b1629,#874353_35%,#61283d_70%,#3f1427)] ${opening ? 'animate-ribbon-loosen' : ''}`} />
        <div className="absolute top-2 left-1/2 z-20 -translate-x-1/2"><WaxSeal opening={opening} onOpen={activate} /></div>
      </div>}
      {(opening || visible) && <LetterContent visible={visible} opening={opening} />}
      <Roll />
    </div>
    <div className="mt-7 flex min-h-12 flex-col items-center gap-2">
      {visible ? <>
        <Link data-testid="unlock-poems-button" to="/poems" className="inline-flex min-h-12 items-center justify-center gap-3 border border-gold bg-[#e9c38d] px-4 py-2.5 text-center text-sm font-semibold text-midnight transition-colors hover:bg-ivory sm:px-6">
          Discover the Words I Saved for You <ArrowRight aria-hidden="true" size={18} className="shrink-0" />
        </Link>
        <ResetExperienceDialog reseal />
      </> : opening ? <p role="status" className="py-3 font-prose text-sm text-ivory italic">Opening the letter…</p> :
        <button type="button" onClick={activate} className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 px-4 text-sm font-medium tracking-[.18em] text-[#efc993] uppercase hover:text-ivory"><LockKeyhole size={15} aria-hidden="true" /> Break the seal</button>}
    </div>
  </div>
}

function ScrollSection() {
  const location = useLocation()
  return <section data-testid="scroll-section" id="letter" aria-labelledby="letter-heading" className="bg-[radial-gradient(ellipse_at_50%_35%,#462531_0%,#291820_68%)] px-5 pt-16 pb-20 text-center sm:pt-20 sm:pb-24">
    <Flourish className="mx-auto mb-6 w-[4.5rem] text-gold" />
    <p className="font-sans text-sm font-medium tracking-[.25em] text-[#e9c38d] uppercase">Private correspondence</p>
    <h2 id="letter-heading" tabIndex={-1} className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[.97] font-medium text-ivory outline-none sm:text-7xl">There are things a photograph <em className="text-[#efbd9c]">cannot say.</em></h2>
    <p className="mx-auto mt-5 font-prose text-base text-[#f1d8d0] italic">Some words were meant for you alone.</p>
    {location.state?.lockedRedirect && <p role="status" className="mx-auto mt-6 max-w-sm border border-gold/50 bg-midnight px-4 py-3 text-sm text-ivory">Every story has a beginning. Open the letter first.</p>}
    <div className="text-left"><ParchmentScroll /></div>
  </section>
}

export default function Home() {
  return <main id="main" tabIndex={-1}><HeroSection /><ScrollSection /></main>
}
