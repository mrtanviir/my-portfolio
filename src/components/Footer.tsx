import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { socials } from './Chrome'
import { ArrowUpRight } from './Icons'
import { EASE, Magnetic, RevealText } from './ui/Reveal'
import { useLenis } from '../lib/SmoothScroll'

function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Dhaka',
      }).format(new Date())
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time} GMT+6</span>
}

function BottomBar() {
  const lenis = useLenis()
  return (
    <div className="relative flex flex-col gap-4 border-t border-white/10 py-6 text-[11px] text-white/55 md:flex-row md:items-center md:justify-between">
      <span>
        © {site.year} {site.fullName}. All rights reserved.
      </span>
      <span className="hidden md:inline">
        Dhaka — <LocalTime />
      </span>
      <div className="flex gap-5">
        {socials.map(({ href, label }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
            {label} <ArrowUpRight className="h-2.5 w-2.5" />
          </a>
        ))}
      </div>
      <div className="flex gap-5">
        <a href={site.cvUrl} download="Tanvir-CV.pdf" className="hover:text-accent">
          Download CV
        </a>
        <Link to="/legal" className="hover:text-white">
          Legal & privacy
        </Link>
        <button
          onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2.2 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          className="hover:text-white"
        >
          Back to top ↑
        </button>
      </div>
    </div>
  )
}

function FullFooter() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const bigY = useTransform(scrollYProgress, [0.3, 1], ['45%', '0%'])
  const glow = useTransform(scrollYProgress, [0, 1], [0.2, 1])
  const letters = site.name.toUpperCase().split('')

  return (
    <footer ref={ref} className="relative z-10 overflow-hidden border-t border-white/5">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: glow,
          background:
            'radial-gradient(90% 80% at 15% 100%, rgba(92,209,28,0.42), transparent 60%), radial-gradient(70% 60% at 85% 110%, rgba(22,94,32,0.6), transparent 60%), linear-gradient(180deg, #030804 0%, #071d0b 60%, #103d17 100%)',
        }}
      />

      <div className="container-x relative pt-28 md:pt-40">
        <div className="flex items-start justify-between gap-8">
          <div>
            <h2 className="display text-[clamp(2.6rem,7vw,6.5rem)]">
              <RevealText text="Have something" className="block" />
              <RevealText text="in mind?" className="block italic-serif" delay={0.1} />
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="mt-8 text-sm text-white/60"
            >
              Tell me about your project and what you need help with.
            </motion.p>
            <motion.a
              href={`mailto:${site.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1, ease: EASE }}
              className="link-underline mt-4 inline-block text-xl md:text-2xl"
            >
              {site.email}
            </motion.a>
          </div>
          <Magnetic strength={0.4}>
            <Link to="/contact" aria-label="Start a project" className="group block p-4" data-cursor="Let's talk">
              <ArrowUpRight className="h-16 w-16 text-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-45 md:h-28 md:w-28" />
            </Link>
          </Magnetic>
        </div>

        {/* giant name */}
        <div className="relative mt-16 select-none overflow-hidden md:mt-10" aria-hidden>
          <motion.div style={{ y: bigY }} className="flex justify-center">
            {letters.map((l, i) => (
              <motion.span
                key={i}
                className="italic-serif inline-block text-[clamp(6rem,24vw,24rem)] leading-[0.8] text-white/95"
                initial={{ y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: i * 0.06, ease: EASE }}
                whileHover={{ y: '-6%', color: '#8df542', transition: { duration: 0.4 } }}
              >
                {l}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <BottomBar />
      </div>
    </footer>
  )
}

export function Footer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <footer className="relative z-10 bg-ink">
        <div className="container-x">
          <BottomBar />
        </div>
      </footer>
    )
  }
  return <FullFooter />
}
