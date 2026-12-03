import { motion } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { useLenis } from '../lib/SmoothScroll'
import { LogoMark } from './Logo'
import { EASE, EASE_IN_OUT } from './ui/Reveal'
import { Footer } from './Footer'

/**
 * Wraps every route. Handles the curtain page transition
 * (rises from the bottom on exit, leaves through the top on enter),
 * scroll reset and document title.
 */
export function Page({
  children,
  title,
  footer = 'compact',
}: {
  children: ReactNode
  title?: string
  footer?: 'full' | 'compact' | false
}) {
  const lenis = useLenis()

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (title) document.title = title
  }, [title])

  return (
    <>
      <motion.main
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.25 } }}
        exit={{ opacity: 0.6, y: -60, transition: { duration: 0.7, ease: EASE_IN_OUT } }}
      >
        {children}
        {footer === 'full' && <Footer />}
        {footer === 'compact' && <Footer compact />}
      </motion.main>

      {/* exit curtain */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[120] origin-bottom bg-gradient-to-t from-ocean to-deep"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.7, ease: EASE_IN_OUT }}
      />
      {/* enter curtain */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[120] flex origin-top items-center justify-center bg-gradient-to-b from-ocean to-deep"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      >
        <motion.div initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <LogoMark className="h-10 w-10 text-white" />
        </motion.div>
      </motion.div>
    </>
  )
}
