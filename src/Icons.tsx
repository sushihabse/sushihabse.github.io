/** @jsxImportSource react */
import type { ReactNode } from 'react'

export type IconName = 'github' | 'linkedin' | 'facebook' | 'arrow' | 'code' | 'layers' | 'spark' | 'globe' | 'book' | 'mail' | 'download' | 'plus'
const paths: Record<IconName, ReactNode> = {
  github: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.8c0-1.1-.4-1.8-.9-2.2 3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 18.9 5a5 5 0 0 0-.1-3.5s-1.1-.4-3.7 1.4a12.6 12.6 0 0 0-6.7 0C5.8 1.1 4.7 1.5 4.7 1.5A5 5 0 0 0 4.6 5a5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8-.4.4-.8 1.1-.8 2.2v3.8" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7M11.5 17v-7m0 3a3 3 0 0 1 6 0v4" /><circle cx="7.5" cy="6.9" r=".5" /></>,
  facebook: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M14 21V11h3l.5-4H14V5.8c0-.5.4-.8 1-.8h2M10 11h4" /></>,
  arrow: <path d="M5 19 19 5M5 5h14v14" />,
  code: <><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" /></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
  spark: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  book: <><path d="M12 5v16M3 3l9 2 9-2v16l-9 2-9-2V3Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
}
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`pf-svg ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>
}
