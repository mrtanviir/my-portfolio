import { motion, useScroll, useTransform, AnimatePresence, type MotionValue } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { awards, projectCategories, projects, testimonials } from '../../data/site'
import { ProjectCard } from '../../components/ProjectCard'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '../../components/Icons'
import { DrawLine, EASE, FadeUp, SplitHeading } from '../../components/ui/Reveal'

/* ───────────────────────── Selected work ───────────────────────── */

export function SelectedWork() {
  const featuredSlugs = [
    'customer-support-triage-agent',
    'multi-agent-research',
    'rag-document-assistant',
    'customer-churn-ml',
    'sentimentflow-nlp',
  ]
  const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as typeof projects
  const [a, b, c, d, e] = featured.length >= 5 ? featured : projects
  return (
    <section className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-24">
          <div>
            <p className="eyebrow mb-5">01 / Selected work</p>
            <SplitHeading top="Selected" italic="work." className="text-[clamp(2.6rem,6vw,5.5rem)]" />
          </div>
          <FadeUp>
            <Link to="/work" className="btn-ghost">
              All projects <span className="text-accent">({String(projects.length).padStart(2, '0')})</span> <ArrowUpRight />
            </Link>
          </FadeUp>
        </div>

        <div className="space-y-24 md:space-y-36">
          {a && <ProjectCard project={a} className="md:mx-[6%]" aspect="aspect-[16/10]" />}
          <div className="grid gap-16 md:grid-cols-12 md:gap-10">
            {b && <ProjectCard project={b} className="md:col-span-6" aspect="aspect-[16/10]" />}
            {c && <ProjectCard project={c} index={1} className="md:col-span-6 md:mt-32" aspect="aspect-[16/10]" />}
          </div>
          {d && <ProjectCard project={d} className="md:mx-[12%]" aspect="aspect-[16/10]" />}
          <div className="grid gap-16 md:grid-cols-12 md:gap-10">
            {e && <ProjectCard project={e} className="md:col-span-7" aspect="aspect-[16/10]" />}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
              className="md:col-span-5 md:mt-20"
            >
              <Link
                to="/work"
                data-cursor="Explore"
                className="group relative flex aspect-[16/10] flex-col justify-between overflow-hidden border border-white/10 p-8"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-accent-2 to-ocean transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100" />
                <span className="eyebrow relative group-hover:text-ink/80">Archive</span>
                <div className="relative flex items-end justify-between">
                  <span className="display text-4xl transition-colors group-hover:text-ink md:text-5xl">
                    See all
                    <br />
                    <span className="italic-serif">projects</span>
                  </span>
                  <ArrowUpRight className="h-10 w-10 transition-all duration-700 ease-[var(--ease-expo)] group-hover:rotate-45 group-hover:text-ink" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* 5 AI/ML & Agentic Engineering Tracks (from ProjectList.txt) */}
        <div className="mt-28 border-t border-white/10 pt-20 md:mt-36">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Progression Roadmap</p>
              <h3 className="display text-3xl md:text-5xl">
                {projectCategories.length} engineering <span className="italic-serif text-accent">tracks.</span>
              </h3>
            </div>
            <Link to="/work" className="link-underline text-xs uppercase tracking-[0.14em] text-mist hover:text-accent">
              Open full archive →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projectCategories.map((cat, idx) => {
              const items = projects.filter((p) => p.category === cat)
              return (
                <FadeUp key={cat} delay={idx * 0.05}>
                  <div className="group flex h-full flex-col justify-between border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/50">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-[0.14em] text-accent">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <Link
                          to={`/work?category=${encodeURIComponent(cat)}`}
                          className="text-[10px] uppercase tracking-[0.12em] text-white/45 transition-colors hover:text-accent"
                        >
                          View track ↗
                        </Link>
                      </div>
                      <Link
                        to={`/work?category=${encodeURIComponent(cat)}`}
                        className="mt-3 block text-xl font-medium tracking-tight text-white transition-colors hover:text-accent"
                      >
                        {cat}
                      </Link>
                    </div>

                    <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                      {items.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/work/${p.slug}`}
                          className="flex items-center justify-between py-1.5 text-sm text-white/70 transition-colors hover:text-accent"
                        >
                          <span>{p.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Scroll-lit statement ───────────────────────── */

function Word({ children, progress, range, italic }: { children: string; progress: MotionValue<number>; range: [number, number]; italic?: boolean }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const color = useTransform(progress, [range[0], range[1]], ['#98b39a', '#ffffff'])
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity, color }} className={italic ? 'italic-serif' : ''}>
        {children}
      </motion.span>
    </span>
  )
}

export function Statement({
  text = 'I design and build digital experiences that feel effortless, look unforgettable and help ambitious brands grow.',
  italicWords = ['effortless,', 'unforgettable', 'grow.'],
}: {
  text?: string
  italicWords?: string[]
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const words = text.split(' ')
  return (
    <section className="relative py-24 md:py-36">
      <div className="container-x">
        <p className="eyebrow mb-10">Manifesto</p>
        <p ref={ref} className="display max-w-6xl text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[1.08]">
          {words.map((w, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]} italic={italicWords.includes(w)}>
                {w}
              </Word>
            )
          })}
        </p>
      </div>
    </section>
  )
}

/* ───────────────────────── Testimonials ───────────────────────── */

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const t = testimonials[index]
  const go = (d: number) => setState(([i]) => [(i + d + testimonials.length) % testimonials.length, d])

  return (
    <section className="relative py-28 md:py-40">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow mb-5">04 / Collaborations</p>
          <SplitHeading top="In their" italic="words." className="text-[clamp(2.4rem,4.5vw,4rem)]" />
        </div>
        <div className="md:col-span-8">
          <span className="italic-serif block text-6xl leading-none text-accent">“</span>
          <div className="relative min-h-[260px] md:min-h-[220px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: dir * -40, filter: 'blur(8px)' }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <blockquote className="text-xl leading-snug tracking-tight text-white/90 md:text-[1.9rem]">{t.quote}</blockquote>
                <div className="mt-10">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="mt-1 text-xs text-white/45">{t.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <DrawLine className="mt-10" />
          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs tabular-nums text-white/60">
              {String(index + 1).padStart(2, '0')} <span className="text-white/30">/ {String(testimonials.length).padStart(2, '0')}</span>
            </span>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-10 w-10 items-center justify-center border border-white/10 transition-colors hover:border-accent hover:text-accent">
                <ArrowLeft />
              </button>
              <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-10 w-10 items-center justify-center border border-white/10 transition-colors hover:border-accent hover:text-accent">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Awards ───────────────────────── */

export function Awards() {
  return (
    <section className="relative pb-28 md:pb-40">
      <div className="container-x">
        <p className="eyebrow mb-8">05 / Awards & recognition</p>
        <DrawLine />
        {awards.map((a, i) => (
          <FadeUp key={a.title} delay={i * 0.08}>
            <div className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden border-b border-white/10 py-6">
              <span className="absolute inset-0 origin-left scale-x-0 bg-white/[0.03] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
              <span className="relative col-span-2 flex h-10 w-10 items-center justify-center bg-white text-sm font-bold text-ink md:col-span-1">
                {a.org[0]}.
              </span>
              <span className="relative col-span-6 text-lg tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:col-span-5 md:text-2xl">
                {a.title}
              </span>
              <span className="italic-serif relative col-span-4 hidden text-lg text-white/60 md:block">{a.org}</span>
              <span className="relative col-span-4 text-right text-xs text-white/50 md:col-span-2">{a.year}</span>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
