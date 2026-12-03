import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from '../components/Icons'
import { Page } from '../components/Page'
import { PixelImage } from '../components/PixelImage'
import { CountUp, DrawLine, FadeUp, Magnetic, RevealText } from '../components/ui/Reveal'
import { projects, site } from '../data/site'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  if (!project) return <Navigate to="/work" replace />

  const next = projects[(index + 1) % projects.length]

  return (
    <Page title={`${project.title} — ${site.name}`}>
      <article className="relative pt-32 pb-24 md:pt-40 md:pb-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[65vh]"
          style={{
            background: `radial-gradient(60% 50% at 50% 0%, ${project.accent}2e, transparent 70%)`,
          }}
        />

        <div className="container-x relative">
          <Link to="/work" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-mist hover:text-white">
            <ArrowLeft /> Back to work
          </Link>

          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <h1 className="display text-[clamp(2.8rem,7vw,6.5rem)]">
                <RevealText text={project.title} />
              </h1>
            </div>
            <FadeUp delay={0.15} className="md:col-span-4">
              <p className="text-sm leading-relaxed text-white/65">{project.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    Visit Live Demo <ArrowUpRight />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                    Source Code <ArrowUpRight />
                  </a>
                )}
              </div>
            </FadeUp>
          </div>

          {/* Hero visual */}
          <div className="mt-12 md:mt-16">
            <PixelImage src={project.cover} alt={project.title} priority className="aspect-[16/9] w-full" />
          </div>

          {/* Metadata strip */}
          <div className="mt-14 grid grid-cols-2 gap-8 border-y border-white/10 py-8 md:grid-cols-4">
            <div>
              <p className="eyebrow mb-2">Category</p>
              <Link
                to={`/work?category=${encodeURIComponent(project.category)}`}
                className="text-sm text-accent hover:underline"
              >
                {project.category}
              </Link>
            </div>
            <div>
              <p className="eyebrow mb-2">Client</p>
              <p className="text-sm text-white">{project.client}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">Role</p>
              <p className="text-sm text-white">{project.role}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">Year</p>
              <p className="text-sm text-white">{project.year}</p>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="mt-20 grid gap-14 md:grid-cols-12">
            <FadeUp className="md:col-span-5">
              <p className="eyebrow mb-4">01 / The Challenge</p>
              <h2 className="display text-3xl md:text-4xl">
                Understanding <span className="italic-serif">the problem.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="md:col-span-6 md:col-start-7">
              <p className="text-base leading-relaxed text-white/70">{project.challenge}</p>
            </FadeUp>
          </div>

          {/* Gallery 1 */}
          {project.gallery[0] && (
            <div className="mt-20">
              <PixelImage src={project.gallery[0]} alt={`${project.title} detail`} className="aspect-[16/10] w-full" />
            </div>
          )}

          <div className="mt-20 grid gap-14 md:grid-cols-12">
            <FadeUp className="md:col-span-5">
              <p className="eyebrow mb-4">02 / The Solution</p>
              <h2 className="display text-3xl md:text-4xl">
                Crafted <span className="italic-serif">direction.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="md:col-span-6 md:col-start-7">
              <p className="text-base leading-relaxed text-white/70">{project.solution}</p>
            </FadeUp>
          </div>

          {/* Results */}
          <div className="mt-24">
            <p className="eyebrow mb-6">03 / Impact</p>
            <DrawLine />
            <div className="grid gap-8 py-12 sm:grid-cols-3">
              {project.results.map((r, i) => (
                <FadeUp key={r.label} delay={i * 0.1}>
                  <div className="display text-4xl text-accent md:text-6xl">
                    <CountUp value={r.value} />
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.12em] text-mist">{r.label}</p>
                </FadeUp>
              ))}
            </div>
            <DrawLine />
          </div>

          {/* Gallery 2 */}
          {project.gallery[1] && (
            <div className="mt-20">
              <PixelImage src={project.gallery[1]} alt={`${project.title} showcase`} className="aspect-[16/10] w-full" />
            </div>
          )}

          {/* Next project */}
          <div className="mt-28 border-t border-white/10 pt-16">
            <p className="eyebrow mb-6">Next project</p>
            <Link to={`/work/${next.slug}`} data-cursor="Next" className="group flex flex-wrap items-center justify-between gap-6">
              <div>
                <h2 className="display text-[clamp(2.4rem,6vw,5rem)] transition-colors group-hover:text-accent">
                  {next.title} <span className="italic-serif text-white/50">({next.year})</span>
                </h2>
                <p className="mt-2 text-sm text-white/50">{next.role}</p>
              </div>
              <Magnetic>
                <span className="flex h-16 w-16 items-center justify-center border border-white/15 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Magnetic>
            </Link>
          </div>
        </div>
      </article>
    </Page>
  )
}
