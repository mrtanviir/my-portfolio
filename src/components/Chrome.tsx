import { motion } from 'motion/react'
import { site } from '../data/site'
import { GitHub, Instagram, LinkedIn } from './Icons'
import { EASE } from './ui/Reveal'

/** Vertical grid lines in the background — part of the visual identity. */
export function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="container-x h-full">
        <div className="grid h-full grid-cols-4 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className={`h-full origin-top border-l border-white/[0.035] ${i >= 4 ? 'hidden md:block' : ''} ${
                i === 5 ? 'border-r' : ''
              }`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.8, delay: 0.2 + i * 0.08, ease: EASE }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const socials = [
  { href: site.socials.instagram, label: 'Instagram', Icon: Instagram },
  { href: site.socials.linkedin, label: 'LinkedIn', Icon: LinkedIn },
  { href: site.socials.github, label: 'GitHub', Icon: GitHub },
]

/** Fixed vertical social icons on the left edge (desktop). */
export function SideSocials() {
  return (
    <div className="fixed left-[clamp(1rem,2.4vw,2.5rem)] top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
      {socials.map(({ href, label, Icon }, i) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 + i * 0.1, duration: 0.9, ease: EASE }}
          className="group flex h-9 w-9 items-center justify-center border border-white/10 bg-ink/40 text-white/80 backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
        >
          <Icon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:scale-110" />
        </motion.a>
      ))}
    </div>
  )
}

export { socials }
