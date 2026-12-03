import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '../data/site'
import { LogoMark } from './Logo'
import { socials } from './Chrome'
import { EASE, EASE_IN_OUT, Magnetic } from './ui/Reveal'
import { ArrowUpRight, Download } from './Icons'

export function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 400 && !open)
    setScrolled(v > 40)
  })

  useEffect(() => setOpen(false), [pathname])

  const active = nav.find((n) => pathname.startsWith(n.to))?.to

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: hidden ? 0 : 0.1 }}
      >
        <div className="flex items-center justify-between px-[clamp(1rem,2.4vw,2.5rem)] py-5">
          <Link to="/" aria-label={`${site.name} — home`} className="group relative z-10 flex items-center gap-3">
            <motion.span whileHover={{ rotate: -12, scale: 1.08 }} transition={{ type: 'spring', stiffness: 300 }}>
              <LogoMark className="h-7 w-7 text-white" />
            </motion.span>
            <span className="hidden overflow-hidden text-sm font-medium tracking-tight sm:block">
              <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
                {site.name}
              </span>
              <span className="absolute block translate-y-0 text-accent transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
                ©{String(site.year).slice(2)}
              </span>
            </span>
          </Link>

          {/* Center pill navigation */}
          <nav
            className={`absolute left-1/2 hidden -translate-x-1/2 items-center border p-1 backdrop-blur-xl transition-colors duration-500 md:flex ${
              scrolled ? 'border-white/10 bg-ink/60' : 'border-white/10 bg-white/[0.02]'
            }`}
            onMouseLeave={() => setHovered(null)}
          >
            {nav.map((item) => {
              const isActive = active === item.to
              const showPill = hovered ? hovered === item.to : isActive
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setHovered(item.to)}
                  className={`relative px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    isActive ? 'text-accent' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {showPill && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/[0.07]"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.cvUrl}
              download="Tanvir-CV.pdf"
              className="hidden items-center gap-1.5 border border-white/15 bg-white/[0.04] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-white/85 backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:inline-flex"
            >
              CV <Download className="h-3 w-3" />
            </a>
            <Magnetic strength={0.25} className="hidden sm:inline-block">
              <Link to="/contact" className="btn-primary group">
                <span className="relative overflow-hidden">
                  <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
                    Start a project
                  </span>
                  <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0">
                    Start a project
                  </span>
                </span>
              </Link>
            </Magnetic>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-white/10 bg-ink/50 backdrop-blur-md md:hidden"
            >
              <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="block h-px w-4 bg-white" />
              <motion.span animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }} className="block h-px w-4 bg-white" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-gradient-to-b from-deep to-ink px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <nav className="flex flex-col gap-2">
              {[{ label: 'Home', to: '/' }, ...nav].map((item, i) => (
                <div key={item.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    <Link to={item.to} className="flex items-baseline gap-4 text-5xl font-medium tracking-tight">
                      <span className="text-xs text-accent">0{i + 1}</span>
                      <span className={i % 2 ? 'italic-serif' : ''}>{item.label}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <a href={`mailto:${site.email}`} className="block text-lg underline underline-offset-4">
                {site.email}
              </a>
              <div className="flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} href={href} aria-label={label} className="flex h-10 w-10 items-center justify-center border border-white/15">
                    <Icon />
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <a href={site.cvUrl} download="Tanvir-CV.pdf" className="btn-ghost w-full justify-center">
                  Download CV <Download />
                </a>
                <Link to="/contact" className="btn-primary w-full justify-center">
                  Start a project <ArrowUpRight />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
