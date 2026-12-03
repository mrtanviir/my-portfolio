import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { Logo3D, Scene3D } from '../../three'

function Phase({
  progress,
  range,
  step,
  top,
  italic,
  sub,
}: {
  progress: MotionValue<number>
  range: [number, number, number, number]
  step: string
  top: string
  italic: string
  sub?: string
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0])
  const y = useTransform(progress, [range[0], range[1], range[2], range[3]], [44, 0, 0, -44])
  const x = useTransform(progress, [range[0], range[1], range[2], range[3]], [28, 0, 0, -18])
  const filter = useTransform(progress, range, ['blur(12px)', 'blur(0px)', 'blur(0px)', 'blur(12px)'])
  return (
    <motion.div
      style={{ opacity, y, x, filter }}
      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center md:text-left"
    >
      <p className="eyebrow mb-4 text-accent">{step}</p>
      <h2 className="display text-[clamp(2.2rem,5vw,4.8rem)]">
        <span className="block">{top}</span>
        <span className="italic-serif block text-white/90">{italic}</span>
      </h2>
      {sub && <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/60 md:mx-0">{sub}</p>}
    </motion.div>
  )
}

/** Sticky scroll-driven section: 3D T logo sits cleanly on the left while philosophy text animates on the right. */
export function Curiosity() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 1, 0.45])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Ambient Light Parrot glow anchored behind the left 3D T logo */}
        <motion.div aria-hidden style={{ opacity: glow }} className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-[28%] h-[68vmin] w-[68vmin] -translate-x-1/2 -translate-y-1/2 rounded-full md:left-[26%] md:top-1/2"
            style={{
              background:
                'radial-gradient(circle, rgba(141,245,66,0.28) 0%, rgba(11,40,16,0.45) 42%, transparent 72%)',
            }}
          />
          <div
            className="absolute left-1/2 top-0 h-full w-[38vmin] -translate-x-1/2 md:left-[26%]"
            style={{ background: 'linear-gradient(180deg, rgba(141,245,66,0.12), transparent 60%)' }}
          />
        </motion.div>

        {/* Strict 2-column split: Left = 3D T logo, Right = animated text */}
        <div className="container-x relative grid h-full grid-rows-2 items-center gap-4 py-16 md:grid-cols-12 md:grid-rows-1 md:gap-8 md:py-0">
          <div className="relative h-full w-full md:col-span-6">
            <Scene3D className="absolute inset-0">{(active) => <Logo3D active={active} progress={scrollYProgress} />}</Scene3D>
          </div>

          <div className="relative h-full w-full md:col-span-6">
            <Phase
              progress={scrollYProgress}
              range={[0, 0.06, 0.28, 0.36]}
              step="01 / Discovery"
              top="It starts with"
              italic="curiosity."
              sub="I start with the brief: who is it for, what needs to change and what do we need to make?"
            />
            <Phase
              progress={scrollYProgress}
              range={[0.36, 0.44, 0.62, 0.7]}
              step="02 / Craft & Motion"
              top="Ideas into"
              italic="experiences."
              sub="Blending AI engineering, 3D WebGL, and fluid motion into products that feel alive."
            />
            <Phase
              progress={scrollYProgress}
              range={[0.7, 0.78, 0.94, 1]}
              step="03 / Execution"
              top="Crafted with"
              italic="intention."
              sub="Every pixel, every easing curve, every millisecond — considered."
            />
          </div>
        </div>

        {/* progress rail */}
        <div className="absolute right-[clamp(1rem,2.4vw,2.5rem)] top-1/2 hidden h-40 w-px -translate-y-1/2 bg-white/10 md:block">
          <motion.div style={{ height: bar }} className="w-px bg-accent" />
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-white/30">
          02 / Philosophy
        </div>
      </div>
    </section>
  )
}
