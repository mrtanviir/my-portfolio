import { AnimatePresence, motion } from 'motion/react'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { site } from '../data/site'
import { LogoMark } from './Logo'
import { useLenis } from '../lib/SmoothScroll'
import { EASE, EASE_IN_OUT } from './ui/Reveal'

const ReadyContext = createContext(false)
/** True once the intro preloader has finished — use it to start hero animations. */
export const useAppReady = () => useContext(ReadyContext)

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [count, setCount] = useState(0)
  const lenis = useLenis()

  useEffect(() => {
    lenis?.stop()
    if (ready) lenis?.start()
  }, [lenis, ready])

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const duration = 1900
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // ease-in-out quart, with a small "stall" feel in the middle
      const e = t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2
      setCount(Math.round(e * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setReady(true), 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <ReadyContext.Provider value={ready}>
      {children}
      <AnimatePresence>
        {!ready && (
          <motion.div
            key="preloader"
            className="fixed inset-0 z-[300] flex flex-col justify-between overflow-hidden bg-ink p-[clamp(1rem,2.4vw,2.5rem)]"
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            initial={{ clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 1.1, ease: EASE_IN_OUT }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: 'radial-gradient(60% 50% at 50% 55%, rgba(22,94,32,0.4), transparent 70%)' }}
            />
            <div className="relative flex justify-between text-[11px] uppercase tracking-[0.14em] text-mist">
              <span>{site.role}</span>
              <span>Portfolio ©{site.year}</span>
            </div>

            <div className="relative flex flex-col items-center gap-6">
              <motion.div
                initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 1.4, ease: EASE }}
              >
                <LogoMark className="h-14 w-14" gradient />
              </motion.div>
              <div className="h-px w-48 overflow-hidden bg-white/10">
                <div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${count}%` }} />
              </div>
            </div>

            <div className="relative flex items-end justify-between">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.2 }}
                  className="text-2xl font-medium tracking-tight md:text-4xl"
                >
                  {site.name} <span className="italic-serif text-white/60">— {site.alias}</span>
                </motion.p>
              </div>
              <span className="font-serif text-6xl italic tabular-nums leading-none text-white md:text-[9rem]">
                {String(count).padStart(3, '0')}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ReadyContext.Provider>
  )
}
