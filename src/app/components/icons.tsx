import type { ReactNode } from 'react'

/* One consistent stroke-icon family (Lucide-style, 1.6 stroke, 24 grid).
 * Replaces all emoji/glyph icons across the product. */

const PATHS: Record<string, ReactNode> = {
  assistant: <><path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 4V6a1 1 0 0 1 1-1Z" /><path d="M8.5 10h7M8.5 13h4" /></>,
  library: <><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5Z" /><path d="m13 4 5.2 1.2a1 1 0 0 1 .75 1.2l-2.9 12.3a1 1 0 0 1-1.2.74L10 19" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7.7 1.6 1.6 0 0 1-3.2 0 1.6 1.6 0 0 0-2.7-.7l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1-2.7 1.6 1.6 0 0 1 0-3.2 1.6 1.6 0 0 0 1-2.7l-.1-.1A2 2 0 1 1 7.4 4.3l.1.1a1.6 1.6 0 0 0 2.7-1 1.6 1.6 0 0 1 3.2 0 1.6 1.6 0 0 0 2.7 1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  upload: <><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" /></>,
  send: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
  arrowUp: <path d="M12 19V5m0 0-6 6m6-6 6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  logout: <><path d="M15 17l5-5-5-5" /><path d="M20 12H9" /><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z" />,
  document: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /></>,
  folder: <path d="M4 6a2 2 0 0 1 2-2h3l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />,
  scale: <><path d="M12 3v18" /><path d="M7 7h10" /><path d="M7 7 4 13a3 3 0 0 0 6 0Z" /><path d="M17 7l3 6a3 3 0 0 1-6 0Z" /><path d="M8 21h8" /></>,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  quote: <path d="M7 7h4v6H7a3 3 0 0 1 0-6Zm10 0h-4v6h4a3 3 0 0 0 0-6Z" />,
}

export function Icon({ name, className = 'h-[18px] w-[18px]' }: { name: keyof typeof PATHS | string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name] ?? null}
    </svg>
  )
}
