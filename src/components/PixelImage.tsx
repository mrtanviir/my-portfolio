import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { useMemo, useRef, useState } from 'react'

/**
 * Image with a pixel-dissolve reveal when it enters the viewport,
 * a scroll parallax, and a pixel "glitch wave" on hover.
 */
export function PixelImage({
  src,
  alt,
  className = '',
  cols = 16,
  rows = 10,
  parallax = 8,
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  cols?: number
  rows?: number
  parallax?: number
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const [hoverKey, setHoverKey] = useState(0)
  const [failed, setFailed] = useState(false)
  const cells = useMemo(() => Array.from({ length: cols * rows }, () => Math.random()), [cols, rows])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])

  return (
    <div
      ref={ref}
      className={`group/img relative overflow-hidden bg-night ${className}`}
      onMouseEnter={() => setHoverKey((k) => k + 1)}
    >
      <motion.div className="absolute -inset-[10%]" style={{ y }}>
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ocean via-deep to-ink">
            <span className="eyebrow">{alt}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover/img:scale-[1.06]"
          />
        )}
      </motion.div>

      {/* reveal pixels */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
      >
        {cells.map((r, i) => (
          <span
            key={i}
            className="bg-ink"
            style={{
              opacity: inView ? 0 : 1,
              transition: 'opacity 0.25s linear',
              transitionDelay: inView ? `${0.1 + r * 0.75}s` : '0s',
              marginRight: -1,
              marginBottom: -1,
            }}
          />
        ))}
      </div>

      {/* hover glitch wave */}
      {hoverKey > 0 && (
        <div
          key={hoverKey}
          aria-hidden
          className="pointer-events-none absolute inset-0 grid"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
        >
          {cells.map((r, i) => {
            const col = i % cols
            const show = r > 0.72
            return (
              <span
                key={i}
                style={
                  show
                    ? {
                        animation: `pixel-flash 0.55s ${col * 0.025 + r * 0.08}s both`,
                        background: r > 0.9 ? 'rgba(141,245,66,0.55)' : 'rgba(3,8,4,0.75)',
                      }
                    : undefined
                }
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
