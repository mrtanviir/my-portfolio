import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { useInView } from 'motion/react'

export const HeroShader = lazy(() => import('./HeroShader'))
export const Logo3D = lazy(() => import('./Logo3D'))
export const ParticleWave = lazy(() => import('./ParticleWave'))

/**
 * Lazy-loads a 3D canvas and pauses its render loop when it's off-screen.
 * Usage: <Scene3D className="absolute inset-0">{(active) => <Logo3D active={active} />}</Scene3D>
 */
export function Scene3D({ children, className = '' }: { children: (active: boolean) => ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '20% 0px 20% 0px' })
  return (
    <div ref={ref} className={className}>
      <Suspense fallback={null}>{children(inView)}</Suspense>
    </div>
  )
}
