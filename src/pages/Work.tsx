import { AnimatePresence, motion } from 'motion/react'
import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight } from '../components/Icons'
import { Page } from '../components/Page'
import { ProjectCard } from '../components/ProjectCard'
import { DrawLine, EASE, FadeUp, Magnetic, SplitHeading } from '../components/ui/Reveal'
import { projectCategories, projects, site, type ProjectCategory } from '../data/site'

export default function Work() {
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get('category')
  const filter: 'All' | ProjectCategory =
    param && (projectCategories as readonly string[]).includes(param) ? (param as ProjectCategory) : 'All'

  const setFilter = (cat: 'All' | ProjectCategory) => {
    if (cat === 'All') setSearchParams({})
    else setSearchParams({ category: cat })
  }

  const categories: ('All' | ProjectCategory)[] = ['All', ...projectCategories]

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )

  const grouped = useMemo(
    () =>
      projectCategories.map((cat, idx) => ({
        id: String(idx + 1).padStart(2, '0'),
        category: cat,
        items: projects.filter((p) => p.category === cat),
      })),
    [],
  )

  return (
    <Page title={`Work — ${site.name}`}>
      <section className="relative pt-36 pb-28 md:pt-44 md:pb-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[55vh]"
          style={{
            background:
              'radial-gradient(60% 50% at 15% 10%, rgba(22,94,32,0.45), transparent 70%), linear-gradient(180deg, rgba(11,40,16,0.35), transparent)',
          }}
        />

        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-5">02 / Engineering portfolio</p>
              <SplitHeading top="Selected" italic="work." className="text-[clamp(3rem,7.5vw,7rem)]" as="h1" />
            </div>
            <FadeUp delay={0.15} className="max-w-sm">
              <p className="text-sm leading-relaxed text-white/60">
                Five progressive engineering systems spanning ML Foundation, ML Engineering, Generative AI, Agentic AI, and
                Production Agentic AI.
              </p>
            </FadeUp>
          </div>

          <DrawLine className="mt-12" />

          {/* Category filter pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = cat === filter
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    active ? 'text-white' : 'text-white/50 hover:text-white/85'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 border border-accent/60 bg-accent/15"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              )
            })}
            <span className="ml-auto hidden text-xs tabular-nums text-white/40 sm:inline">
              {String(filtered.length).padStart(2, '0')} {filtered.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          {/* Category-wise editorial showcase (exact order from ProjectList.txt) */}
          <AnimatePresence mode="wait">
            {filter === 'All' ? (
              <motion.div
                key="grouped"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-16 space-y-24 md:space-y-28"
              >
                {grouped.map((group) => (
                  <div key={group.category} id={group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-medium tracking-[0.14em] text-accent">{group.id}</span>
                        <h2 className="display text-2xl md:text-4xl">{group.category}</h2>
                      </div>
                      <button
                        onClick={() => setFilter(group.category)}
                        className="text-[11px] uppercase tracking-[0.12em] text-mist transition-colors hover:text-accent"
                      >
                        Focus track →
                      </button>
                    </div>

                    <div className="space-y-12">
                      {group.items.map((project, i) => (
                        <div key={project.slug} className="grid items-center gap-10 lg:grid-cols-12">
                          <div className="lg:col-span-7">
                            <ProjectCard project={project} index={i} aspect="aspect-[16/10]" />
                          </div>
                          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                            <div>
                              <p className="eyebrow text-accent">
                                {group.id} / {project.category}
                              </p>
                              <h3 className="mt-3 text-2xl font-medium tracking-tight text-white md:text-3xl">
                                {project.title}
                              </h3>
                              <p className="mt-4 text-sm leading-relaxed text-white/65">{project.summary}</p>
                            </div>

                            <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-5">
                              {project.results.map((r) => (
                                <div key={r.label}>
                                  <p className="text-lg font-semibold text-accent md:text-xl">{r.value}</p>
                                  <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-mist">{r.label}</p>
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-wrap gap-3">
                              <Magnetic>
                                <Link to={`/work/${project.slug}`} className="btn-primary rounded-md">
                                  Case study <ArrowUpRight />
                                </Link>
                              </Magnetic>
                              {project.githubUrl && (
                                <Magnetic>
                                  <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-ghost rounded-md"
                                  >
                                    Repository <ArrowUpRight />
                                  </a>
                                </Magnetic>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={filter}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-16 space-y-12"
              >
                {filtered.map((project, i) => (
                  <div key={project.slug} className="grid items-center gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <ProjectCard project={project} index={i} aspect="aspect-[16/10]" />
                    </div>
                    <div className="space-y-6 lg:col-span-5">
                      <p className="eyebrow text-accent">{project.category}</p>
                      <h2 className="display text-3xl md:text-4xl">{project.title}</h2>
                      <p className="text-sm leading-relaxed text-white/65">{project.summary}</p>
                      <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-5">
                        {project.results.map((r) => (
                          <div key={r.label}>
                            <p className="text-lg font-semibold text-accent md:text-xl">{r.value}</p>
                            <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-mist">{r.label}</p>
                          </div>
                        ))}
                      </div>
                      <Magnetic>
                        <Link to={`/work/${project.slug}`} className="btn-primary rounded-md">
                          Case study <ArrowUpRight />
                        </Link>
                      </Magnetic>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </Page>
  )
}
