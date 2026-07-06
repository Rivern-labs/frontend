// Feature availability for the MARKETING site only.
//
// Features backed by a real endpoint in BACKEND.md (chat → Assistant,
// document ingest → Library) ship in the product today and carry no label.
// Everything else is marketed as "Coming soon". The product app only ever
// shows shipped features, so this is not used there.

const SOON = new Set<string>([
  '/platform/research',
  '/platform/workflows',
  '/platform/integrations',
  '/platform/spaces',
  '/platform/mobile',
  '/agents',
  '/contract-intelligence',
  '/insights',
])

export function isComingSoon(path: string): boolean {
  return SOON.has(path)
}

/** Subtle "Coming soon" tag — used in the nav mega-menu and on page heros. */
export function ComingSoonBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-sand/30 bg-sand/10 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.08em] text-sand ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sand/70" />
      Coming soon
    </span>
  )
}

/** Compact variant for dense nav rows. */
export function ComingSoonPill({ className = '' }: { className?: string }) {
  return (
    <span className={`rounded-full bg-sand/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-sand ${className}`}>
      Soon
    </span>
  )
}
