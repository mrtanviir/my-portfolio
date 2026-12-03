import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight } from '../components/Icons'
import { Page } from '../components/Page'
import { PixelImage } from '../components/PixelImage'
import { DrawLine, EASE, FadeUp, Magnetic, SplitHeading } from '../components/ui/Reveal'
import { process, projects, services, site } from '../data/site'
import { useLenis } from '../lib/SmoothScroll'
import { ParticleWave, Scene3D } from '../three'

export default function Approach() {
  const lenis = useLenis()

  const scrollToService = (id: string) => {
    const el = document.getElementById(`service-${id}`)
    if (!el) return
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Page title={`Approach — ${site.name}`}>
      {/* Header */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[60vh]"
          style={{
            background:
              'radial-gradient(60% 50% at 80% 10%, rgba(22,94,32,0.45), transparent 70%), linear-gradient(180deg, rgba(11,40,16,0.3), transparent)',
          }}
        />
        <div className="container-x relative">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">03 / My approach</p>
              <SplitHeading top="Working" italic="with me." className="text-[clamp(3rem,7.5vw,7rem)]" as="h1" />
            </div>
            <FadeUp delay={0.15} className="md:col-span-5">
              <p className="text-sm leading-relaxed text-white/65">
                Whether you need a complete brand identity, a Figma design system or a custom WebGL website built from scratch,
                we define the scope together so every step stays clear and purposeful.
              </p>
              <Link to="/contact" className="link-underline mt-6 inline-flex items-center gap-1.5 text-sm text-accent">
                Let&apos;s collaborate <ArrowUpRight />
              </Link>
            </FadeUp>
          </div>

          <DrawLine className="mt-14" />

          {/* Quick jump links */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToService(s.id)}
                className="group flex items-center justify-between border border-white/10 bg-white/[0.02] px-5 py-4 text-left transition-colors hover:border-accent/60 hover:bg-accent/5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="text-[11px] text-accent">{s.id}</span>
                  <span className="text-sm font-medium text-white/90">
                    {s.title} <span className="italic-serif text-base text-white/70">{s.italic}</span>
                  </span>
                </span>
                <ArrowDownRight className="h-3.5 w-3.5 text-white/40 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service sections */}
      <section className="relative pb-24">
        <div className="container-x space-y-28 md:space-y-40">
          {services.map((s) => {
            const project = projects.find((p) => p.slug === s.project) ?? projects[0]
            return (
              <article
                id={`service-${s.id}`}
                key={s.id}
                className="grid items-center gap-12 border-t border-white/10 pt-16 md:grid-cols-12 md:gap-10 md:pt-24"
              >
                <div className="md:col-span-6">
                  <p className="eyebrow mb-4">
                    {s.id} / {s.title} {s.italic}
                  </p>
                  <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">
                    {s.title} <span className="italic-serif text-white/90">{s.italic}</span>
                  </h2>
                  <FadeUp delay={0.1}>
                    <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/65">{s.description}</p>
                  </FadeUp>

                  <p className="mt-8 text-xs uppercase tracking-[0.12em] text-accent">{s.listTitle}</p>
                  <ul className="mt-4 space-y-3">
                    {s.items.map((item, idx) => (
                      <FadeUp key={item} as="li" delay={0.05 * idx} className="flex items-start gap-3 text-sm text-white/80">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </FadeUp>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-3">
                    <Magnetic>
                      <Link to="/contact" className="btn-primary">
                        Let&apos;s talk <ArrowUpRight />
                      </Link>
                    </Magnetic>
                    <Magnetic>
                      <Link to="/work" className="btn-ghost">
                        View my work
                      </Link>
                    </Magnetic>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 1, ease: EASE }}
                  className="md:col-span-6"
                >
                  <Link to={`/work/${project.slug}`} data-cursor="View" className="group block">
                    <div className="relative">
                      <PixelImage src={project.cover} alt={project.title} className="aspect-[16/10] w-full" />
                      <div className="absolute right-2 top-2 flex gap-1">
                        {project.tags.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-accent">
                        {project.title} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
                      </span>
                      <span className="text-xs text-mist">{project.year}</span>
                    </div>
                  </Link>
                </motion.div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Process 01–05 with Three.js ParticleWave */}
      <section className="relative overflow-hidden border-t border-white/10 py-28 md:py-40">
        <Scene3D className="pointer-events-none absolute inset-0 opacity-50">
          {(active) => <ParticleWave active={active} />}
        </Scene3D>
        <div className="container-x relative">
          <p className="eyebrow mb-5">How it happens</p>
          <SplitHeading top="From brief" italic="to launch." className="text-[clamp(2.4rem,5vw,4.5rem)]" />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <FadeUp key={p.step} delay={i * 0.08}>
                <div className="group flex h-full flex-col justify-between border border-white/10 bg-ink/70 p-6 backdrop-blur-md transition-colors hover:border-accent/60">
                  <div>
                    <span className="text-xs tabular-nums text-accent">{p.step}</span>
                    <h3 className="mt-4 text-xl font-medium tracking-tight">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{p.text}</p>
                  </div>
                  <div className="mt-8 h-px w-8 bg-white/15 transition-all duration-500 group-hover:w-full group-hover:bg-accent" />
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
