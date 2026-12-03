import { motion } from 'motion/react'
import { skillGroups } from '../data/site'
import { TechLogos } from './TechIcons'
import { DrawLine, EASE, FadeUp, SplitHeading } from './ui/Reveal'

export function ToolsSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">Stack & Craft</p>
            <SplitHeading top="Tools &" italic="technologies." className="text-[clamp(2.4rem,5vw,4.5rem)]" />
          </div>
          <FadeUp delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              Every discipline separated clearly — from 3D WebGL interfaces and deep learning to autonomous agents and n8n
              automations.
            </p>
          </FadeUp>
        </div>

        <DrawLine className="mt-10 mb-14" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.9, delay: gi * 0.07, ease: EASE }}
              className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 backdrop-blur-sm transition-colors duration-500 hover:border-accent/50"
            >
              {/* subtle parrot corner glow on hover */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: 'radial-gradient(circle, rgba(141,245,66,0.22), transparent 70%)' }}
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.14em] text-accent">{group.id}</span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-white/35">
                    {String(group.items.length).padStart(2, '0')} tools
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-medium tracking-tight text-white">{group.title}</h3>
                <p className="mt-1 text-xs text-mist">{group.subtitle}</p>

                <div className="mt-6 grid gap-2.5">
                  {group.items.map((item) => {
                    const Icon = TechLogos[item.icon]
                    return (
                      <div
                        key={item.name}
                        className="flex items-center justify-between border border-white/[0.07] bg-ink/60 px-3.5 py-2.5 transition-all duration-300 hover:translate-x-1 hover:border-accent/40 hover:bg-accent/[0.06]"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/[0.03] text-accent">
                            {Icon ? <Icon className="h-4 w-4" /> : null}
                          </span>
                          <span className="text-sm font-medium text-white/90">{item.name}</span>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.1em] text-white/40">{item.badge}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 h-px w-10 bg-white/10 transition-all duration-500 group-hover:w-full group-hover:bg-accent/70" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
