import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, services } from '../../data/site'
import { ArrowUpRight } from '../../components/Icons'
import { EASE, EASE_IN_OUT, FadeUp, SplitHeading } from '../../components/ui/Reveal'

/** "What I do / How I work" — hovering a service swaps the showcased project. */
export function ApproachPreview() {
  const [active, setActive] = useState(0)
  const service = services[active]
  const project = projects.find((p) => p.slug === service.project) ?? projects[0]

  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 60% at 20% 30%, rgba(22,94,32,0.45), transparent 70%), linear-gradient(180deg, transparent, rgba(11,40,16,0.7) 40%, transparent)',
        }}
      />
      <div className="container-x relative grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <p className="eyebrow mb-5">03 / My approach</p>
          <SplitHeading top="What I do." italic="How I work." className="text-[clamp(2.6rem,5.5vw,5rem)]" />

          <Link to={`/work/${project.slug}`} data-cursor="View" className="group mt-12 block">
            <div className="relative aspect-[16/10] overflow-hidden bg-night">
              <AnimatePresence initial={false}>
                <motion.img
                  key={project.cover}
                  src={project.cover}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.2 }}
                  animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 1, ease: EASE_IN_OUT }}
                />
              </AnimatePresence>
              <div className="absolute right-2 top-2 z-10 flex gap-1">
                {project.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-2 text-accent">
                {project.title} <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
              </span>
              <span className="text-xs text-white/50">{project.year}</span>
            </div>
          </Link>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-28">
          <FadeUp>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              I design interfaces and visual identities. Depending on the project, I can work on the Figma designs, the art
              direction or build the website too.
            </p>
          </FadeUp>

          <ul className="mt-12">
            {services.map((s, i) => {
              const isActive = i === active
              return (
                <li key={s.id} className="border-b border-white/10">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-baseline gap-4 py-6 text-left"
                  >
                    <span className={`text-[10px] transition-colors ${isActive ? 'text-accent' : 'text-white/40'}`}>{s.id}</span>
                    <span
                      className={`italic-serif text-3xl transition-all duration-500 md:text-[2.6rem] ${
                        isActive ? 'translate-x-2 text-white' : 'text-white/35 group-hover:text-white/60'
                      }`}
                    >
                      {s.title} {s.italic}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-sm pb-6 pl-8 text-sm leading-relaxed text-white/55">{s.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          <FadeUp delay={0.2} className="mt-10">
            <Link to="/approach" className="btn-primary">
              Explore my approach <ArrowUpRight />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
