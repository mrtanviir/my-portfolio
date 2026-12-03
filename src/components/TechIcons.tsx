import type { ReactNode } from 'react'

type IconProps = { className?: string }

const wrap = (children: ReactNode, viewBox = '0 0 24 24', className = 'h-5 w-5') => (
  <svg viewBox={viewBox} fill="none" className={className} aria-hidden>
    {children}
  </svg>
)

export const TechLogos: Record<string, (p: IconProps) => ReactNode> = {
  react: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </g>,
      '0 0 24 24',
      className,
    ),
  nextjs: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9 15.5V8.5l7.5 9.5M15 8.5v4" />
      </g>,
      '0 0 24 24',
      className,
    ),
  typescript: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 11.5h4M9.5 11.5v5.5M16.8 12.2c-.5-.5-1.2-.7-1.9-.6-.8.1-1.4.6-1.4 1.3 0 .8.6 1.1 1.6 1.4 1 .3 1.7.6 1.7 1.5s-.7 1.4-1.7 1.4c-.9 0-1.6-.3-2-.8" />
      </g>,
      '0 0 24 24',
      className,
    ),
  tailwind: ({ className }) =>
    wrap(
      <path
        fill="currentColor"
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.48 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.48 12 7 12Z"
      />,
      '0 0 24 24',
      className,
    ),
  motion: ({ className }) =>
    wrap(
      <path fill="currentColor" d="M4 4h16v5.3h-8L4 4Zm0 5.3h8l8 5.4H4V9.3Zm0 5.4h8V20l-8-5.3Z" />,
      '0 0 24 24',
      className,
    ),
  threejs: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M12 3 21 19H3L12 3Z" />
        <path d="M12 8.5 16.5 16.5h-9L12 8.5Z" />
        <path d="M7.5 11 12 19l4.5-8" />
      </g>,
      '0 0 24 24',
      className,
    ),
  webgl: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5Z" />
        <path d="M12 2.5v19M3.5 7.5 12 12.5l8.5-5" />
      </g>,
      '0 0 24 24',
      className,
    ),
  blender: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="13.5" cy="13.5" r="5.5" />
        <circle cx="13.5" cy="13.5" r="2" fill="currentColor" stroke="none" />
        <path d="M10.5 9 6 5M8.5 12H3.5M9.5 16.5l-4 3" />
      </g>,
      '0 0 24 24',
      className,
    ),
  figma: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5">
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm3 3a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM9 15h3v3a3 3 0 0 1-3 3 3 3 0 0 1 0-6Z" />
      </g>,
      '0 0 24 24',
      className,
    ),
  python: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-3 0-3.5 1.3-3.5 2.8V8h4v1H6.5C4.5 9 3 10.2 3 12.5S4.3 16 6 16h1.8v-2c0-1.6 1.2-2.8 2.8-2.8h3.8c1.4 0 2.6-1 2.6-2.5V5.8C17 4.2 15.5 3 12 3Z" />
        <path d="M12 21c3 0 3.5-1.3 3.5-2.8V16h-4v-1h6c2 0 3.5-1.2 3.5-3.5S19.7 8 18 8h-1.8v2c0 1.6-1.2 2.8-2.8 2.8H9.6C8.2 12.8 7 13.8 7 15.3v2.9C7 19.8 8.5 21 12 21Z" />
        <circle cx="10.2" cy="5.6" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="13.8" cy="18.4" r="0.7" fill="currentColor" stroke="none" />
      </g>,
      '0 0 24 24',
      className,
    ),
  pytorch: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M16.6 7.4a6.5 6.5 0 1 1-9.2 0L12 2.8" />
        <circle cx="15" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
      </g>,
      '0 0 24 24',
      className,
    ),
  tensorflow: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M12 3 4 7.5v4.5l4.5-2.5V20l3.5 2V3Zm0 0 8 4.5V12l-4.5-2.5V13l3 1.7v3.3l-3-1.7V20L12 22" />
      </g>,
      '0 0 24 24',
      className,
    ),
  sklearn: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5">
        <circle cx="8" cy="14" r="4.5" />
        <circle cx="15.5" cy="9.5" r="4" />
        <path d="M11 11.5 13 10.5" strokeLinecap="round" />
      </g>,
      '0 0 24 24',
      className,
    ),
  opencv: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 3.5a4.2 4.2 0 1 0 3.7 6.1" />
        <path d="M6.5 12.5a4.2 4.2 0 1 0 3.7 6.1" />
        <path d="M17.5 12.5a4.2 4.2 0 1 0-3.7 6.1" />
      </g>,
      '0 0 24 24',
      className,
    ),
  openai: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="m12 6.5 4.8 2.8v5.4L12 17.5l-4.8-2.8V9.3L12 6.5Z" />
        <path d="M12 6.5V12m4.8-2.7L12 12m4.8 2.7L12 12m0 5.5V12m-4.8 2.7L12 12m-4.8-2.7L12 12" />
      </g>,
      '0 0 24 24',
      className,
    ),
  claude: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M7.5 4.2l9 15.6M16.5 4.2l-9 15.6" />
      </g>,
      '0 0 24 24',
      className,
    ),
  langchain: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="8.5" width="7" height="7" rx="2.5" />
        <rect x="13.5" y="8.5" width="7" height="7" rx="2.5" />
        <path d="M9 12h6" />
      </g>,
      '0 0 24 24',
      className,
    ),
  langgraph: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="6" cy="12" r="2.2" />
        <circle cx="18" cy="6.5" r="2.2" />
        <circle cx="18" cy="17.5" r="2.2" />
        <path d="M8.1 11 16 7.4M8.1 13l7.9 3.6M18 8.7v6.6" />
      </g>,
      '0 0 24 24',
      className,
    ),
  huggingface: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="9.2" cy="10" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="14.8" cy="10" r="0.9" fill="currentColor" stroke="none" />
        <path d="M8.5 14c1 1.6 2.2 2.2 3.5 2.2s2.5-.6 3.5-2.2" />
      </g>,
      '0 0 24 24',
      className,
    ),
  n8n: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="7" r="2" />
        <circle cx="12" cy="17" r="2" />
        <circle cx="19" cy="12" r="2" />
        <path d="M7 12h2.5c1 0 1-5 2.5-5M7 12h2.5c1 0 1 5 2.5 5M14 7c1.5 0 1.5 5 3 5M14 17c1.5 0 1.5-5 3-5" />
      </g>,
      '0 0 24 24',
      className,
    ),
  fastapi: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M13 6.5 8.5 13h3.5l-1 4.5L15.5 11H12l1-4.5Z" fill="currentColor" stroke="none" />
      </g>,
      '0 0 24 24',
      className,
    ),
  nodejs: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="M9.5 14.5v-5l5 5v-5" strokeLinecap="round" />
      </g>,
      '0 0 24 24',
      className,
    ),
  docker: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M3 13.5h15.5c1.5 0 2.8-1 3-2.5-.9-.4-1.9-.3-2.5.3-.3-1.1-1-1.9-2-2.2-.3 1.1-.1 2.2.5 2.9H3v1.5c0 3.2 2.8 5.5 6.8 5.5 4.8 0 8.5-2.6 9.5-6" />
        <path d="M6 10h2.5v2.5H6zM9.5 10H12v2.5H9.5zM13 10h2.5v2.5H13zM9.5 6.5H12V9H9.5z" />
      </g>,
      '0 0 24 24',
      className,
    ),
  supabase: ({ className }) =>
    wrap(
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        d="M13.5 3.5 5.5 13h6.5l-1.5 7.5 8-9.5H12l1.5-7.5Z"
      />,
      '0 0 24 24',
      className,
    ),
  git: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="7" cy="6" r="2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="10" r="2" />
        <path d="M7 8v8M9 6c3.5 0 8 .5 8 2" />
      </g>,
      '0 0 24 24',
      className,
    ),
  webhooks: ({ className }) =>
    wrap(
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="6.5" r="2.5" />
        <circle cx="6.5" cy="16.5" r="2.5" />
        <circle cx="17.5" cy="16.5" r="2.5" />
        <path d="M10.8 8.7 7.7 14.3M13.2 8.7l3.1 5.6M9 16.5h6" />
      </g>,
      '0 0 24 24',
      className,
    ),
}
