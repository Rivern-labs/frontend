import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...p,
})

export const IconSearch = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
)

export const IconSidebar = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M9 4v16" />
  </svg>
)

export const IconAssistant = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 11.5 12 5l8 6.5" />
    <path d="M6 10.5V19h12v-8.5" />
  </svg>
)

export const IconSpaces = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </svg>
)

export const IconWorkflows = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="6" height="5" rx="1.5" />
    <rect x="15" y="15" width="6" height="5" rx="1.5" />
    <path d="M6 9v4a2 2 0 0 0 2 2h7" />
  </svg>
)

export const IconKnowledge = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 4h11a2 2 0 0 1 2 2v13a1.5 1.5 0 0 0-1.5-1.5H5z" />
    <path d="M5 17.5V4" />
    <path d="M9 8.5h5M9 11.5h5" />
  </svg>
)

export const IconLibrary = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 5v14M9 5v14" />
    <path d="m13 6 4 13 3-1-4-13z" />
  </svg>
)

export const IconHistory = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
    <path d="M5 3v4h4" />
    <path d="M12 8v4.5l3 1.7" />
  </svg>
)

export const IconSettings = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="2.6" />
    <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" />
  </svg>
)

export const IconHelp = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.4a2.4 2.4 0 0 1 4.5 1c0 1.6-2.1 2-2.1 3.3" />
    <path d="M12 17h.01" />
  </svg>
)

export const IconSun = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.4 5.6l-1.4 1.4M7 17l-1.4 1.4M18.4 18.4 17 17M7 7 5.6 5.6" />
  </svg>
)

export const IconMoon = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 13.5A8 8 0 0 1 10.5 4a7 7 0 1 0 9.5 9.5" />
  </svg>
)

export const IconBook = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H12v15H5.5A1.5 1.5 0 0 0 4 20.5z" />
    <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H12v15h6.5a1.5 1.5 0 0 1 1.5 1.5z" />
  </svg>
)

export const IconDraft = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
    <path d="M13.5 3.5V8H18" />
    <path d="M9 13h6M9 16h4" />
  </svg>
)

export const IconTable = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17M3.5 14.5h17M9 4.5v15" />
  </svg>
)

export const IconPaperclip = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 11.5 12 19.5a4.5 4.5 0 0 1-6.4-6.4l8-8a3 3 0 0 1 4.3 4.3l-8 8a1.5 1.5 0 0 1-2.2-2.2l7.3-7.3" />
  </svg>
)

export const IconSources = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5 3.5 8h17z" />
    <path d="M5 8v8M9.5 8v8M14.5 8v8M19 8v8" />
    <path d="M3.5 19.5h17" />
  </svg>
)

export const IconGrid = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="7" height="7" rx="1.2" />
    <rect x="13" y="4" width="7" height="7" rx="1.2" />
    <rect x="4" y="13" width="7" height="7" rx="1.2" />
    <rect x="13" y="13" width="7" height="7" rx="1.2" />
  </svg>
)

export const IconSliders = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 8h9M17 8h3M4 16h3M11 16h9" />
    <circle cx="15" cy="8" r="2" />
    <circle cx="9" cy="16" r="2" />
  </svg>
)

export const IconMic = (p: P) => (
  <svg {...base(p)}>
    <rect x="9" y="3.5" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
    <path d="M12 18v2.5" />
  </svg>
)

export const IconImprove = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 19 9-9" />
    <path d="m13 5 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
    <path d="M18 13.5 18.6 15l1.4.6-1.4.6-.6 1.4-.6-1.4L16 15l1.4-.6z" />
  </svg>
)

export const IconPlus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const IconArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h13" />
    <path d="m12.5 5.5 6.5 6.5-6.5 6.5" />
  </svg>
)

export const IconChevronDown = (p: P) => (
  <svg {...base({ width: 14, height: 14, ...p })}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export const IconGlobe = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17M12 3.5c-2.5 2.4-2.5 14.6 0 17" />
  </svg>
)

export const IconDoc = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
    <path d="M13.5 3.5V8H18" />
  </svg>
)

export const IconChat = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 5.5h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H9l-4 3.5V6.5a1 1 0 0 1 1-1z" />
  </svg>
)

export const IconMail = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4 7 8 5.5L20 7" />
  </svg>
)

/** Small hollow bullet node for the workflow timeline. */
export const IconNodeDot = (p: P) => (
  <svg {...base({ width: 14, height: 14, ...p })}>
    <circle cx="12" cy="12" r="5" />
  </svg>
)

/** Filled/active step marker (searching, terms icons in the tree). */
export const IconSquareDots = (p: P) => (
  <svg {...base({ width: 15, height: 15, ...p })}>
    <path d="M4 7h9M4 12h6" />
    <circle cx="17" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="14" cy="14" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="18" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
  </svg>
)

export const IconTarget = (p: P) => (
  <svg {...base({ width: 15, height: 15, ...p })}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.4" />
    <path d="M12 2v3M12 19v3M22 12h-3M5 12H2" />
  </svg>
)

/** PDF glyph — red, with folded corner. */
export const IconPdf = (p: P) => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" {...p}>
    <path
      d="M7 2.75h7.2L18.25 6.8V19a2.25 2.25 0 0 1-2.25 2.25H7A2.25 2.25 0 0 1 4.75 19V5A2.25 2.25 0 0 1 7 2.75z"
      fill="#F9E4E1"
      stroke="#E0503A"
      strokeWidth="1.3"
    />
    <path d="M14 2.9V7h4" stroke="#E0503A" strokeWidth="1.3" fill="none" />
    <text
      x="11.4"
      y="16.6"
      textAnchor="middle"
      fontSize="5.4"
      fontWeight="700"
      fill="#D6402A"
      fontFamily="Inter, sans-serif"
    >
      PDF
    </text>
  </svg>
)

export const IconArrowLeft = (p: P) => (
  <svg {...base(p)}>
    <path d="M19 12H6" />
    <path d="m11.5 5.5-6.5 6.5 6.5 6.5" />
  </svg>
)

export const IconPencil = (p: P) => (
  <svg {...base({ width: 14, height: 14, ...p })}>
    <path d="M4 20h4l10-10-4-4L4 16z" />
    <path d="m13.5 6.5 4 4" />
  </svg>
)

export const IconBookmark = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 4h12v16l-6-4-6 4z" />
  </svg>
)

export const IconDownload = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 4v10" />
    <path d="m8 10.5 4 4 4-4" />
    <path d="M5 19h14" />
  </svg>
)

export const IconColumns = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M10 4v16M15 4v16" />
  </svg>
)

export const IconFilter = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 5h16l-6.5 8v5l-3 1.5V13z" />
  </svg>
)

export const IconEye = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.6" />
  </svg>
)

export const IconWrap = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 6h16M4 12h13a3 3 0 0 1 0 6h-4" />
    <path d="m14 15-2.5 3 2.5 3" transform="translate(0 -3)" />
    <path d="M4 18h5" />
  </svg>
)

export const IconCalendar = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 9.5h16M8 3.5v3M16 3.5v3" />
  </svg>
)

export const IconFolder = (p: P) => (
  <svg width={44} height={44} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.4a1.5 1.5 0 0 1 1.06.44l1.1 1.1a1.5 1.5 0 0 0 1.06.46H19.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
  </svg>
)

export const IconFolderShared = (p: P) => (
  <svg width={44} height={44} viewBox="0 0 24 24" fill="none" {...p}>
    <path
      d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.4a1.5 1.5 0 0 1 1.06.44l1.1 1.1a1.5 1.5 0 0 0 1.06.46H19.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"
      fill="currentColor"
    />
    <circle cx="12" cy="12.5" r="1.6" fill="#FAFAFA" />
    <circle cx="9" cy="13" r="1.3" fill="#FAFAFA" />
    <circle cx="15" cy="13" r="1.3" fill="#FAFAFA" />
    <path d="M6.6 17c0-1.3 1.1-2.2 2.4-2.2M17.4 17c0-1.3-1.1-2.2-2.4-2.2M9.4 16.6c0-1.5 1.2-2.5 2.6-2.5s2.6 1 2.6 2.5" stroke="#FAFAFA" strokeWidth="1" />
  </svg>
)

export const IconBookCollection = (p: P) => (
  <svg width={44} height={44} viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M6 4.5h9A1.5 1.5 0 0 1 16.5 6v13.5H6A1.5 1.5 0 0 1 4.5 18V6A1.5 1.5 0 0 1 6 4.5z" fill="currentColor" />
    <path d="M8.5 4.5v15" stroke="#FAFAFA" strokeWidth="1.1" />
    <path d="M11 8.5h3M11 11h3" stroke="#FAFAFA" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
)

export const IconDots = (p: P) => (
  <svg {...base({ width: 16, height: 16, ...p })}>
    <circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </svg>
)

export const IconUpload = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 15V5" />
    <path d="m8 8.5 4-4 4 4" />
    <path d="M5 19h14" />
  </svg>
)

export const IconUser = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8" r="3.4" />
    <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
  </svg>
)

export const IconWorkspace = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="16" height="12" rx="1.6" />
    <path d="M8.5 20h7M12 16v4" />
  </svg>
)

export const IconBriefcase = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="7.5" width="17" height="11" rx="2" />
    <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
    <path d="M3.5 12.5h17" />
  </svg>
)

export const IconPlaybook = (p: P) => (
  <svg {...base(p)}>
    <rect x="5" y="4" width="12" height="16" rx="1.5" />
    <path d="M8 8h6M8 11h6M8 14h4" />
  </svg>
)

export const IconAnalytics = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20V4" />
    <path d="M4 20h16" />
    <path d="m7 15 3-4 3 2 4-6" />
  </svg>
)

export const IconRoles = (p: P) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
    <path d="M16 6.5a3 3 0 0 1 0 6M20.5 19a5.5 5.5 0 0 0-4-5.3" />
  </svg>
)

export const IconUsers = IconRoles

export const IconIntegrations = (p: P) => (
  <svg {...base(p)}>
    <circle cx="7" cy="7" r="3" />
    <circle cx="17" cy="17" r="3" />
    <path d="M10 7h4a3 3 0 0 1 3 3v4" />
  </svg>
)

/** Spinning infinite-loop status ring for 'Preparing response clarity'. */
export const IconSpinner = (p: P) => (
  <svg
    {...base({ width: 16, height: 16, ...p })}
    className={`animate-spin-slow ${p.className ?? ''}`}
  >
    <path d="M12 3.5a8.5 8.5 0 1 1-8.4 7.2" opacity="0.9" />
  </svg>
)
