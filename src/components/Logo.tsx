import { useId } from 'react'

/**
 * Logo mark geometry (100×100 box, SVG coordinates).
 * Shared between the 2D SVG logo and the extruded 3D logo,
 * so if you change the shape here both update.
 */
export const LOGO_SHAPES: [number, number][][] = [
  [
    [10, 10],
    [98, 10],
    [86, 32],
    [0, 32],
  ],
  [
    [42, 40],
    [74, 40],
    [52, 100],
    [34, 80],
  ],
]

const toPath = (pts: [number, number][]) => 'M' + pts.map((p) => p.join(' ')).join(' L') + ' Z'

export function LogoMark({ className = 'h-6 w-6', gradient = false }: { className?: string; gradient?: boolean }) {
  const id = useId()
  return (
    <svg viewBox="-2 0 104 104" className={className} aria-hidden>
      {gradient && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c7ff8c" />
            <stop offset="1" stopColor="#5cd11c" />
          </linearGradient>
        </defs>
      )}
      {LOGO_SHAPES.map((s, i) => (
        <path key={i} d={toPath(s)} fill={gradient ? `url(#${id})` : 'currentColor'} />
      ))}
    </svg>
  )
}
