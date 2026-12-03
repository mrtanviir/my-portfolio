import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { clients, hero, site } from '../../data/site'
import { useAppReady } from '../../components/Preloader'
import { ArrowDownRight, ArrowUpRight, Download } from '../../components/Icons'
import { VelocityMarquee } from '../../components/Marquee'
import { EASE, Magnetic, RevealText } from '../../components/ui/Reveal'
import { HeroShader, Scene3D } from '../../three'

export function Hero() {
  const ready = useAppReady()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const blur = useTransform(scrollYProgress, [0, 0.7], ['blur(0px)', 'blur(12px)'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])

  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[640px] flex-col overflow-hidden">
      <Scene3D className="absolute inset-0">{(active) => <HeroShader active={active} scroll={scrollYProgress} />}</Scene3D>
      {/* fallback gradient while WebGL loads */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(100deg, #165e20 0%, #0b2810 40%, #030804 75%)' }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        style={{ y, opacity, filter: blur, scale }}
        className="container-x relative flex flex-1 flex-col items-center justify-center pt-20 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/70 backdrop-blur-md"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          {site.availability}
        </motion.div>

        <h1 className="display text-[clamp(3rem,8.5vw,8.5rem)]">
          <RevealText text={hero.greeting} className="block" animateNow={ready} delay={0.15} stagger={0.08} />
          <RevealText
            text={hero.italic}
            className="block italic-serif text-white/95"
            animateNow={ready}
            delay={0.3}
            stagger={0.08}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.7 }}
          className="mt-8 max-w-xl text-sm leading-relaxed text-white/70 md:text-base"
        >
          {hero.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.85 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <Link to="/contact" className="btn-primary">
              Start a project <ArrowUpRight />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/work" className="btn-ghost">
              View my work <ArrowDownRight />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={site.cvUrl} download="Tanvir-CV.pdf" className="btn-ghost">
              Download CV <Download />
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* client marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 1.1 }}
        className="relative pb-10"
      >
        <div className="container-x">
          <div className="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-white/40">
            <span>Trusted by brands worldwide</span>
            <span className="hidden items-center gap-2 sm:flex">
              Scroll
              <motion.span
                className="block h-6 w-px origin-top bg-white/50"
                animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>
        </div>
        <VelocityMarquee className="mask-fade-x" baseVelocity={-1.5}>
          {clients.map((c) => (
            <span
              key={c}
              className="mx-8 text-2xl font-semibold tracking-[0.08em] text-white/35 transition-colors duration-500 hover:text-white md:mx-14 md:text-3xl"
            >
              {c}
            </span>
          ))}
        </VelocityMarquee>
      </motion.div>
    </section>
  )
}
