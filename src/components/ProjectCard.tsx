import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/site'
import { ArrowUpRight } from './Icons'
import { PixelImage } from './PixelImage'
import { EASE } from './ui/Reveal'

export function ProjectCard({
  project,
  aspect = 'aspect-[16/10]',
  index = 0,
  className = '',
}: {
  project: Project
  aspect?: string
  index?: number
  className?: string
}) {
  return (
    <motion.article
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease: EASE, delay: (index % 2) * 0.12 }}
    >
      <Link to={`/work/${project.slug}`} data-cursor="View" className="group block">
        <div className="relative">
          <PixelImage src={project.cover} alt={project.title} className={`w-full ${aspect}`} />
          <div className="absolute right-2 top-2 flex gap-1">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="flex items-center gap-2 text-lg font-medium tracking-tight transition-colors duration-500 group-hover:text-accent md:text-xl">
            {project.title}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45" />
          </h3>
          <span className="text-xs text-mist">{project.year}</span>
        </div>
        <p className="mt-1 max-w-md text-sm text-white/45">{project.role}</p>
      </Link>
    </motion.article>
  )
}
