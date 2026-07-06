/**
 * Minimal inline SVG flags (20×14, rounded 2px) — reliable cross-platform,
 * since Windows does not render flag emoji. Approximate but recognizable.
 */
import type { ReactNode } from 'react'

const W = 20
const H = 14

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg width={W} height={H} viewBox="0 0 20 14" className="shrink-0">
      <defs>
        <clipPath id="fr">
          <rect width="20" height="14" rx="2" />
        </clipPath>
      </defs>
      <g clipPath="url(#fr)">
        {children}
        <rect
          width="20"
          height="14"
          rx="2"
          fill="none"
          stroke="rgba(0,0,0,0.10)"
          strokeWidth="1"
        />
      </g>
    </svg>
  )
}

const vert = (a: string, b: string, c: string) => (
  <Frame>
    <rect width="6.67" height="14" fill={a} />
    <rect x="6.67" width="6.66" height="14" fill={b} />
    <rect x="13.33" width="6.67" height="14" fill={c} />
  </Frame>
)

const horiz = (a: string, b: string, c: string) => (
  <Frame>
    <rect width="20" height="4.67" fill={a} />
    <rect y="4.67" width="20" height="4.66" fill={b} />
    <rect y="9.33" width="20" height="4.67" fill={c} />
  </Frame>
)

const FLAGS: Record<string, ReactNode> = {
  France: vert('#0055A4', '#FFFFFF', '#EF4135'),
  Germany: horiz('#000000', '#DD0000', '#FFCE00'),
  Colombia: (
    <Frame>
      <rect width="20" height="7" fill="#FCD116" />
      <rect y="7" width="20" height="3.5" fill="#003893" />
      <rect y="10.5" width="20" height="3.5" fill="#CE1126" />
    </Frame>
  ),
  Ecuador: (
    <Frame>
      <rect width="20" height="7" fill="#FFDD00" />
      <rect y="7" width="20" height="3.5" fill="#034EA2" />
      <rect y="10.5" width="20" height="3.5" fill="#ED1C24" />
    </Frame>
  ),
  Chile: (
    <Frame>
      <rect width="20" height="7" fill="#FFFFFF" />
      <rect y="7" width="20" height="7" fill="#D52B1E" />
      <rect width="7" height="7" fill="#0039A6" />
    </Frame>
  ),
  Croatia: horiz('#FF0000', '#FFFFFF', '#171796'),
  'Czech Republic': (
    <Frame>
      <rect width="20" height="7" fill="#FFFFFF" />
      <rect y="7" width="20" height="7" fill="#D7141A" />
      <path d="M0 0 L9 7 L0 14 Z" fill="#11457E" />
    </Frame>
  ),
  Denmark: (
    <Frame>
      <rect width="20" height="14" fill="#C60C30" />
      <rect x="6" width="2.4" height="14" fill="#FFFFFF" />
      <rect y="5.8" width="20" height="2.4" fill="#FFFFFF" />
    </Frame>
  ),
  'Dominican Republic': (
    <Frame>
      <rect width="20" height="14" fill="#002D62" />
      <rect x="10" width="10" height="7" fill="#CE1126" />
      <rect y="7" width="10" height="7" fill="#CE1126" />
      <rect x="8.6" width="2.8" height="14" fill="#FFFFFF" />
      <rect y="5.6" width="20" height="2.8" fill="#FFFFFF" />
    </Frame>
  ),
  Finland: (
    <Frame>
      <rect width="20" height="14" fill="#FFFFFF" />
      <rect x="5.5" width="2.6" height="14" fill="#003580" />
      <rect y="5.7" width="20" height="2.6" fill="#003580" />
    </Frame>
  ),
  India: (
    <Frame>
      <rect width="20" height="4.67" fill="#FF9933" />
      <rect y="4.67" width="20" height="4.66" fill="#FFFFFF" />
      <rect y="9.33" width="20" height="4.67" fill="#138808" />
      <circle cx="10" cy="7" r="1.8" fill="none" stroke="#000080" strokeWidth="0.5" />
    </Frame>
  ),
  'United States': (
    <Frame>
      <rect width="20" height="14" fill="#FFFFFF" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} y={i * 2.15} width="20" height="1.08" fill="#B22234" />
      ))}
      <rect width="9" height="7.53" fill="#3C3B6E" />
    </Frame>
  ),
  'EUR-Lex': (
    <Frame>
      <rect width="20" height="14" fill="#003399" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2
        return (
          <circle
            key={i}
            cx={10 + Math.cos(a) * 4}
            cy={7 + Math.sin(a) * 4}
            r="0.7"
            fill="#FFCC00"
          />
        )
      })}
    </Frame>
  ),
}

export function Flag({ country }: { country: string }) {
  return (
    <>{FLAGS[country] ?? <Frame><rect width="20" height="14" fill="#D8D8D8" /></Frame>}</>
  )
}

export const FLAG_COUNTRIES = [
  'Chile',
  'Colombia',
  'Croatia',
  'Czech Republic',
  'Denmark',
  'Dominican Republic',
  'Ecuador',
  'EUR-Lex',
  'Finland',
  'France',
  'Germany',
  'India',
  'United States',
]
