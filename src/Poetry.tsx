import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { closingImage, heroImage } from './content/images'
import { poems } from './content/poems'
import type { Poem } from './content/poems/types'
import { ChapterMotif } from './ornaments'

const themes = {
  memory: { base: '#2b1921', surface: '#442b31', ink: '#fff0e4', accent: '#e7b48d', edge: '#a07965', pattern: 'radial-gradient(ellipse at 50% 10%,#55343a,transparent 75%)' },
  longing: { base: '#291917', surface: '#3e2922', ink: '#fff1dc', accent: '#edc88f', edge: '#aa8056', pattern: 'repeating-linear-gradient(90deg,transparent 0 9.8%,#d9ae7720 10%,transparent 10.2% 20%),radial-gradient(ellipse at top,#58382c,transparent 70%)' },
  love: { base: '#f5e4e4', surface: '#f9ece9', ink: '#472737', accent: '#783d57', edge: '#a47182', pattern: 'radial-gradient(ellipse at 50% 10%,#fff9ed,#efdcde 78%)' },
  marriage: { base: '#fbf3e2', surface: '#fff8e9', ink: '#433222', accent: '#795524', edge: '#ae8950', pattern: 'radial-gradient(ellipse at 50% 15%,#fffdf6,#f1e4cd 86%)' },
  time: { base: '#e8d5b7', surface: '#f3e4ce', ink: '#413122', accent: '#734621', edge: '#936e48', pattern: 'repeating-linear-gradient(0deg,transparent 0 5px,#6d451e0d 6px 7px),linear-gradient(180deg,#e8d9c6,#e6c59c)' },
  gold: { base: '#151217', surface: '#252019', ink: '#fff0d9', accent: '#edc37e', edge: '#ac8750', pattern: 'radial-gradient(ellipse at top,#382c21,transparent 70%)' },
}

function themeStyle(theme: Poem['theme']) {
  const { base, surface, ink, accent, edge, pattern } = themes[theme]
  return { '--paper-base': base, '--paper-surface': surface, '--paper-ink': ink, '--paper-accent': accent, '--paper-edge': edge, '--paper-pattern': pattern } as CSSProperties
}

const label = 'text-sm font-medium tracking-[.045em]'
const titleOf = (poem: Poem) => poem.title || poem.themeTitle
const timeOf = (poem: Poem) => {
  const words = poem.stanzas.flat().join(' ').trim().match(/\S+/g)?.length ?? 0
  return words ? `${Math.ceil(words / 200)} min read` : 'Text forthcoming'
}

function PoemCard({ poem }: { poem: Poem }) {
  return <Link data-testid={`poem-card-${poem.id}`} to={poem.slug}
    className="group grid min-h-40 grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] gap-x-3 border-t border-[#9d7972]/70 px-1 py-5 text-ivory hover:bg-[#38232c] sm:grid-cols-[3.25rem_minmax(0,1fr)_1.25rem] sm:gap-x-4 sm:px-2">
    <div className="flex flex-col items-start gap-2 text-[#e7b89e]">
      <span aria-label={`Chapter ${poem.chapter}`} className="font-display text-3xl leading-none">{poem.chapter}</span>
      <ChapterMotif motif={poem.motif} className="ml-0.5 h-5 w-5 shrink-0" />
    </div>
    <div>
      <h2 className="font-display text-4xl leading-[.95] font-medium">{titleOf(poem)}</h2>
      <p className="mt-2.5 font-prose text-sm leading-relaxed text-[#f1dacf]">{poem.description}</p>
      <p className="mt-3 text-sm text-[#e7b89e]">{timeOf(poem)}</p>
    </div>
    <ArrowRight size={18} aria-hidden="true" className="mt-1 shrink-0 text-[#e7b89e] transition-transform group-hover:translate-x-1" />
  </Link>
}

export function PoetryCollection() {
  return <main id="main" tabIndex={-1} data-testid="poetry-collection" className="min-h-svh bg-[#291820] px-5 pb-20 sm:px-10 sm:pb-28">
    <div className="mx-auto max-w-5xl">
      <Link to="/" className="inline-flex min-h-12 items-center gap-2.5 py-3 text-sm text-[#f0cca0] hover:text-white"><ArrowLeft size={17} aria-hidden="true" /> Back home</Link>
      <header className="max-w-4xl pt-8 pb-9 sm:pt-14 sm:pb-14">
        <h1 tabIndex={-1} className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-[.85] font-medium tracking-[-.035em] outline-none">The Words <em className="block text-[#edc6af]">Between Us</em></h1>
        <p className="mt-5 font-prose text-base text-[#f4ded0] italic sm:text-lg">Six pieces of a story that is still being written.</p>
      </header>
      <div className="grid gap-x-10 sm:grid-cols-2">{poems.map(poem => <PoemCard key={poem.id} poem={poem} />)}</div>
      <p className="mt-4 w-full border-t border-[#9d7972]/70 pt-4 text-sm text-[#e7b89e]">Provisional chapter titles</p>
    </div>
  </main>
}

function ReadingProgress() {
  const { pathname } = useLocation()
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    function update() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - window.innerHeight
        setProgress(distance > 0 ? Math.max(0, Math.min(100, Math.round(window.scrollY / distance * 100))) : 0)
      })
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])
  return <div data-testid="reading-progress" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}
    className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px]">
    <div className="h-full origin-left bg-(--paper-accent)" style={{ transform: `scaleX(${progress / 100})` }} />
  </div>
}

function PoemHeader({ poem }: { poem: Poem }) {
  return <header className="relative isolate px-5 pt-12 pb-10 sm:px-10 sm:pt-20 sm:pb-14">
    {poem.theme === 'memory' && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[50%_48%] opacity-15 [mask-image:linear-gradient(black,transparent)]" style={{ backgroundImage: `url(${heroImage.src})` }} />}
    <div className="mx-auto max-w-[46rem]">
      <p className={`flex items-center gap-2.5 text-(--paper-accent) ${label}`}><ChapterMotif motif={poem.motif} className="h-5 w-5 shrink-0" /> Chapter {poem.chapter}</p>
      <h1 tabIndex={-1} className="mt-4 font-display text-[clamp(3rem,7.5vw,6rem)] leading-[.87] font-medium tracking-[-.035em] outline-none">{titleOf(poem)}</h1>
      {poem.subtitle && <p className="mt-4 font-prose text-lg italic">{poem.subtitle}</p>}
      {poem.dedication && <p className="mt-4 font-signature text-4xl">{poem.dedication}</p>}
    </div>
  </header>
}

function PoemStanza({ lines }: { lines: readonly string[] }) {
  return <p className="font-prose text-[clamp(1rem,2.4vw,1.2rem)] leading-[1.95]">{lines.map((line, i) => <span className="block min-h-[1.5em] ps-[1em] -indent-[1em] wrap-break-word whitespace-pre-wrap" key={i}>{line}</span>)}</p>
}

function PoemNavigation({ poem }: { poem: Poem }) {
  const index = poems.indexOf(poem)
  const prev = poems[index - 1]
  const next = poems[index + 1]
  return <nav aria-label="Poem navigation" className="mx-auto mt-10 grid max-w-[46rem] grid-cols-1 gap-x-3 border-t border-(--paper-edge) pt-3 sm:grid-cols-2">
    {prev && <Link data-testid="previous-poem" to={prev.slug} className="flex min-h-12 items-center gap-2.5 px-2 py-3 text-sm hover:bg-(--paper-surface)"><ArrowLeft size={17} className="shrink-0" aria-hidden="true" /> <span>{titleOf(prev)}</span></Link>}
    {next && <Link data-testid="next-poem" to={next.slug} className="flex min-h-12 items-center justify-end gap-2.5 px-2 py-3 text-right text-sm hover:bg-(--paper-surface) sm:col-start-2"><span>{titleOf(next)}</span> <ArrowRight size={17} className="shrink-0" aria-hidden="true" /></Link>}
    <Link to="/poems" className="col-span-full mx-auto inline-flex min-h-12 items-center justify-center px-4 text-sm text-(--paper-accent) underline decoration-(--paper-edge) underline-offset-4">Return to the collection</Link>
  </nav>
}

function GoldenAnniversaryClosing({ statement }: { statement?: string }) {
  const [imageFailed, setImageFailed] = useState(false)
  const section = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!section.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])
  return <section ref={section} aria-labelledby="closing-title" className="relative mx-auto mt-16 max-w-[46rem] border-t border-[#a87f43] py-10 text-center sm:py-14">
    <div className={`mx-auto max-w-md border border-[#c39a58] bg-[#211b19] p-2 ${inView ? 'animate-glint' : ''}`}>
      {closingImage.src && !imageFailed ? <img src={closingImage.src} onError={() => setImageFailed(true)} loading="lazy" alt={closingImage.alt} className="aspect-[3/2] w-full object-cover" /> :
        <div className="grid aspect-[3/2] place-items-center border border-[#a87f43]/50 px-3 font-prose text-sm text-[#f3d6a5] italic"><p>{imageFailed ? 'Photograph unavailable' : 'Golden anniversary photograph placeholder'}</p></div>}
    </div>
    <h2 id="closing-title" className="mt-8 font-display text-4xl leading-none italic sm:text-5xl">{statement}</h2>
    <p className={`mt-5 text-[#e7bd83] ${label}`}><time dateTime="2026-12-19">December 19, 2026</time></p>
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <Link to="/poems" className="inline-flex min-h-12 items-center px-4 text-sm underline decoration-gold/70 underline-offset-5 hover:decoration-ivory">The collection</Link>
      <Link to="/" className="inline-flex min-h-12 items-center px-4 text-sm underline decoration-gold/70 underline-offset-5 hover:decoration-ivory">Back home</Link>
    </div>
  </section>
}

export function PoemPage({ poem }: { poem: Poem }) {
  return <main id="main" tabIndex={-1} style={themeStyle(poem.theme)} className="min-h-svh bg-(--paper-base) pb-16 text-(--paper-ink) [background-image:var(--paper-pattern)]">
    <ReadingProgress key={poem.id} />
    <div className="mx-auto max-w-6xl px-5 sm:px-10"><Link to="/poems" className="inline-flex min-h-12 items-center gap-2.5 text-sm text-(--paper-accent) hover:underline"><ArrowLeft size={17} aria-hidden="true" /> The Words Between Us</Link></div>
    <PoemHeader poem={poem} />
    <div className="px-5 sm:px-10">
      <article data-testid="poem-content" aria-label="Poem text" className="relative mx-auto max-w-[46rem] space-y-8 border-t border-(--paper-edge) py-9 sm:py-14">
        {poem.stanzas.length ? poem.stanzas.map((stanza, i) => <PoemStanza key={i} lines={stanza} />) :
          <div className="min-h-32 py-3">
            <p className="font-prose text-base leading-relaxed italic">Poem forthcoming.</p>
            {poem.expectedStanzas && <p className="mt-3 text-sm text-(--paper-accent)">Planned length: approximately {poem.expectedStanzas} stanzas.</p>}
          </div>}
      </article>
      {poem.id === '06' && <GoldenAnniversaryClosing statement={poem.closingStatement} />}
      <PoemNavigation poem={poem} />
    </div>
  </main>
}
