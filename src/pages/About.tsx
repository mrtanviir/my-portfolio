import { AnimatePresence, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download } from '../components/Icons'
import { Page } from '../components/Page'
import { ToolsSection } from '../components/ToolsSection'
import { CountUp, DrawLine, EASE, FadeUp, Magnetic, RevealText, SplitHeading } from '../components/ui/Reveal'
import { about, site, timeline, type TimelineItem } from '../data/site'

function TimelineRow({ item, onActive }: { item: TimelineItem; onActive: (year: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-40% 0px -45% 0px' })

  useEffect(() => {
    if (inView) onActive(item.year)
  }, [inView, item.year, onActive])

  return (
    <div ref={ref} className="group relative border-l border-white/10 pb-16 pl-8 last:pb-0 md:pl-12">
      <span
        className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border transition-all duration-500 ${
          inView ? 'scale-125 border-accent bg-accent shadow-[0_0_16px_rgba(141,245,66,0.9)]' : 'border-white/30 bg-ink'
        }`}
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.12em] text-mist">
        <span>{item.date}</span>
        <span className="text-white/25">·</span>
        <span className="text-accent">{item.type}</span>
        <span className="text-white/25">·</span>
        <span>{item.place}</span>
      </div>
      <h3 className="mt-3 text-2xl font-medium tracking-tight text-white md:text-3xl">{item.title}</h3>
      <p className="mt-1 text-sm text-white/60">{item.role}</p>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">{item.text}</p>
    </div>
  )
}

export default function About() {
  const [activeYear, setActiveYear] = useState(timeline[0]?.year ?? '2026')

  return (
    <Page title={`About — ${site.name}`}>
      {/* Exact hero-image.png full-bleed studio hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#041006]">
        {/* Full-bleed crisp studio scene (Tanvir, MacBook, Clean Code books, T mug, green shelf) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            src={about.studioPortrait}
            alt={`${site.fullName} at studio desk`}
            initial={{ scale: 1.03, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="hidden h-full w-full object-cover object-right-bottom md:block"
          />
          {/* Tiny bottom blend into Stats section without dimming the studio portrait */}
          <div
            aria-hidden
            className="hidden md:block absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink via-ink/40 to-transparent"
          />
        </div>

        {/* Left foreground content aligned above the desk & books, matching hero-image.png */}
        <div className="container-x relative z-10 pt-28 pb-16 md:pt-28 md:pb-36">
          <div className="max-w-[580px]">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="eyebrow text-white/60">01 / About me</span>
              <span className="h-px w-20 bg-white/20" />
            </motion.div>

            <h1 className="display text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.98]">
              <RevealText text={about.storyTitle} className="block font-semibold text-white" delay={0.08} />
              <span className="italic-serif block text-white">
                <RevealText text={about.storyItalic.replace(/\.$/, '')} className="inline" delay={0.16} />
                <span className="text-accent">.</span>
              </span>
            </h1>

            <div className="mt-7 max-w-[530px] space-y-5 text-sm leading-[1.72] text-white/80 md:text-[15px]">
              {about.story.map((p, i) => (
                <FadeUp key={i} delay={0.2 + i * 0.08}>
                  <p>{p}</p>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.34} className="mt-9 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <a href={site.cvUrl} download="Tanvir-CV.pdf" className="btn-primary rounded-md px-5 py-3">
                  Download CV <Download />
                </a>
              </Magnetic>
              <Magnetic>
                <Link to="/work" className="btn-ghost rounded-md bg-ink/40 px-5 py-3 backdrop-blur-sm">
                  See my work <ArrowRight />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/contact" className="btn-ghost rounded-md bg-ink/40 px-5 py-3 backdrop-blur-sm">
                  Start a project <ArrowRight />
                </Link>
              </Magnetic>
            </FadeUp>
          </div>

          {/* Mobile portrait */}
          <FadeUp delay={0.22} className="mt-10 md:hidden">
            <div className="overflow-hidden rounded-md border border-white/10">
              <img
                src="/images/about/tanvir-studio.jpg"
                alt={`${site.fullName} at studio desk`}
                className="aspect-[16/14] w-full object-cover object-top"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 md:py-24">
        <div className="container-x">
          <DrawLine />
          <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
            {about.stats.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.08}>
                <div className="display text-4xl text-white md:text-6xl">
                  <CountUp value={s.value} />
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.12em] text-mist">{s.label}</p>
              </FadeUp>
            ))}
          </div>
          <DrawLine />
        </div>
      </section>

      {/* Sticky Timeline — "Along the way." */}
      <section className="relative py-24 md:py-36">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <p className="eyebrow mb-4">Education & Experience</p>
              <SplitHeading top="Along" italic="the way." className="text-[clamp(2.4rem,5vw,4.5rem)]" />

              <div className="mt-8 h-24 overflow-hidden md:mt-12 md:h-36">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeYear}
                    initial={{ y: '80%', opacity: 0, filter: 'blur(8px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-80%', opacity: 0, filter: 'blur(8px)' }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="display text-7xl font-semibold tabular-nums text-accent md:text-[7rem]"
                  >
                    {activeYear}
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-white/35">A practice in progress</p>
            </div>
          </div>

          <div className="md:col-span-7">
            {timeline.map((item) => (
              <TimelineRow key={`${item.year}-${item.title}`} item={item} onActive={setActiveYear} />
            ))}
          </div>
        </div>
      </section>

      {/* Categorized & Decorated Tools & Technologies with Logos */}
      <ToolsSection />
    </Page>
  )
}
