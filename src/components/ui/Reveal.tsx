import { motion, useInView, useMotionValue, useSpring, animate, type Variants } from 'motion/react'
import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const

/** Word-by-word masked reveal (each word slides up from behind a mask). */
export function RevealText({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  as = 'span',
  once = true,
  animateNow,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: ElementType
  once?: boolean
  /** If provided, controls the reveal instead of viewport detection. */
  animateNow?: boolean
}) {
  const Tag = as
  const words = text.split(' ')
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const child: Variants = {
    hidden: { y: '110%', rotate: 4 },
    show: { y: '0%', rotate: 0, transition: { duration: 1.1, ease: EASE } },
  }
  const controlled = animateNow !== undefined
  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        className="inline"
        variants={container}
        initial="hidden"
        {...(controlled
          ? { animate: animateNow ? 'show' : 'hidden' }
          : { whileInView: 'show', viewport: { once, margin: '0px 0px -10% 0px' } })}
        aria-hidden
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span variants={child} className="inline-block origin-bottom-left will-change-transform">
              {w}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Simple fade + rise + blur on scroll into view. */
export function FadeUp({
  children,
  delay = 0,
  className = '',
  y = 30,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  as?: 'div' | 'li' | 'p' | 'section' | 'span'
}) {
  const M = motion[as] as typeof motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

/** Thin line that draws itself horizontally. */
export function DrawLine({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={`h-px origin-left bg-white/10 ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: EASE }}
    />
  )
}

/** Wraps content in a magnetic hover effect. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 })
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Counts up to a number when it enters the viewport, keeping prefix/suffix (e.g. "+42%", "4.8★"). */
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const match = value.match(/^([^\d]*)([\d.]+)(.*)$/)

  useEffect(() => {
    if (!inView || !match || !ref.current) return
    const [, pre, num, suf] = match
    const target = parseFloat(num)
    const decimals = num.includes('.') ? num.split('.')[1].length : 0
    const controls = animate(0, target, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = pre + v.toFixed(decimals) + suf
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return (
    <span ref={ref} className={className}>
      {match ? match[1] + '0' + match[3] : value}
    </span>
  )
}

/** "Sans + italic serif" two-line heading used everywhere (e.g. "What I do. / How I work."). */
export function SplitHeading({
  top,
  italic,
  className = '',
  as = 'h2',
  delay = 0,
}: {
  top: string
  italic: string
  className?: string
  as?: ElementType
  delay?: number
}) {
  const Tag = as
  return (
    <Tag className={`display ${className}`}>
      <RevealText text={top} className="block" delay={delay} />
      <RevealText text={italic} className="block italic-serif" delay={delay + 0.12} />
    </Tag>
  )
}
