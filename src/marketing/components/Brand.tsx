/* Jolly brand marks. Uses the existing logo asset (public/jolly.svg — a "J"
 * formed from scales of justice), inlined so it inherits currentColor and
 * recolors cleanly on light and dark surfaces. */

export function JollyMark({ size = 26, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="Jolly"
      className={className}
      fill="none"
    >
      <path
        d="M16 6v14.5M16 20.5c0 2.7-2 4.2-4.4 4.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M10.5 9.5h11M10.5 9.5l-2.4 5.2a3 3 0 0 0 4.8 0L10.5 9.5ZM21.5 9.5l-2.4 5.2a3 3 0 0 0 4.8 0L21.5 9.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Wordmark({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${dark ? 'text-parchment' : 'text-ink'} ${className}`}>
      <JollyMark size={24} />
      <span className="font-serif text-[21px] leading-none tracking-[-0.02em]">
        Jolly<span className="text-claret">.</span>
      </span>
    </span>
  )
}

export function Logomark({ size = 44, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg ${
        dark ? 'bg-parchment/8 text-parchment' : 'bg-obsidian text-parchment'
      }`}
      style={{ width: size, height: size }}
    >
      <JollyMark size={size * 0.6} />
    </span>
  )
}
