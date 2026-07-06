import { useState, type ReactNode } from 'react'
import {
  Container,
  Section,
  Display,
  Eyebrow,
  Lede,
  Button,
  ArrowLink,
  Hairline,
  SectionHead,
  type Tone,
} from './primitives'
import type { Stat, Testimonial, Cert } from '../data/site'

/* ------------------------------------------------------------------ *
 * Card grid — generic feature cards
 * ------------------------------------------------------------------ */

export interface FeatureCard {
  title: string
  desc: string
  to?: string
  meta?: string
}

export function CardGrid({
  cards,
  cols = 3,
  dark = false,
  numbered = false,
}: {
  cards: FeatureCard[]
  cols?: 2 | 3 | 4
  dark?: boolean
  numbered?: boolean
}) {
  const grid = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[cols]
  return (
    <div className={`grid grid-cols-1 gap-px ${grid} overflow-hidden rounded-lg ${dark ? 'bg-parchment/12' : 'bg-ink/10'}`}>
      {cards.map((c, i) => {
        const body = (
          <div
            className={`group flex h-full flex-col p-7 transition-colors ${
              dark ? 'bg-obsidian hover:bg-obsidian2' : 'bg-bone hover:bg-paper'
            }`}
          >
            {numbered && (
              <span className={`mb-6 font-serif text-[15px] ${dark ? 'text-claret-soft' : 'text-claret'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
            )}
            {c.meta && (
              <span className={`mb-3 text-[11px] uppercase tracking-eyebrow ${dark ? 'text-parchment/50' : 'text-faint'}`}>
                {c.meta}
              </span>
            )}
            <h3 className={`font-serif text-[19px] leading-snug ${dark ? 'text-parchment' : 'text-ink'}`}>
              {c.title}
            </h3>
            <p className={`mt-2.5 flex-1 text-[14px] leading-[1.55] ${dark ? 'text-parchment/60' : 'text-muted'}`}>
              {c.desc}
            </p>
            {c.to && (
              <span className={`mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium ${dark ? 'text-parchment' : 'text-ink'}`}>
                Learn more
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </span>
            )}
          </div>
        )
        return c.to ? (
          <a key={i} href={c.to}>{body}</a>
        ) : (
          <div key={i}>{body}</div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Stat row
 * ------------------------------------------------------------------ */

export function StatRow({ stats, dark = true }: { stats: Stat[]; dark?: boolean }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${stats.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
      {stats.map((s, i) => (
        <div
          key={i}
          className={`border-t py-8 pr-6 ${dark ? 'border-parchment/15' : 'border-ink/10'}`}
        >
          <div className={`font-serif text-[clamp(38px,5vw,56px)] leading-none tracking-[-0.02em] ${dark ? 'text-parchment' : 'text-ink'}`}>
            {s.value}
          </div>
          <div className={`mt-3 text-[13px] leading-snug ${dark ? 'text-parchment/55' : 'text-muted'}`}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * CTA band (footer of most pages)
 * ------------------------------------------------------------------ */

export function CTABand({
  title = 'Unlock professional-class AI for your firm.',
  primary = { label: 'Request a Demo', to: '/contact-sales' },
}: {
  title?: string
  primary?: { label: string; to: string }
}) {
  return (
    <section className="border-t border-parchment/12 bg-obsidian2 py-16 text-parchment">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Display as="h2" className="max-w-xl text-[clamp(26px,3.4vw,38px)] text-parchment">
            {title}
          </Display>
          <Button to={primary.to} variant="solid-light" className="shrink-0">
            {primary.label}
          </Button>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Feature rows — alternating copy + visual slot
 * ------------------------------------------------------------------ */

export interface FeatureRow {
  eyebrow?: string
  title: string
  desc: string
  points?: { title: string; desc: string }[]
  visual?: ReactNode
}

export function FeatureRows({ rows, dark = false }: { rows: FeatureRow[]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-20 md:gap-28">
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className={i % 2 === 1 ? 'md:order-2' : ''}>
            {r.eyebrow && <Eyebrow index={String(i + 1).padStart(2, '0')} dark={dark}>{r.eyebrow}</Eyebrow>}
            <Display as="h3" className={`mt-4 text-[clamp(24px,3vw,34px)] ${dark ? 'text-parchment' : 'text-ink'}`}>
              {r.title}
            </Display>
            <Lede dark={dark} className="mt-4 text-[16px]">{r.desc}</Lede>
            {r.points && (
              <dl className="mt-8 flex flex-col gap-6">
                {r.points.map((p, j) => (
                  <div key={j}>
                    <dt className={`text-[14.5px] font-medium ${dark ? 'text-parchment' : 'text-ink'}`}>{p.title}</dt>
                    <dd className={`mt-1 text-[13.5px] leading-[1.55] ${dark ? 'text-parchment/55' : 'text-muted'}`}>{p.desc}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className={i % 2 === 1 ? 'md:order-1' : ''}>
            {r.visual ?? <MockFrame dark={dark} />}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Neutral placeholder frame when no specific mock is supplied. */
export function MockFrame({ dark = false, label }: { dark?: boolean; label?: string }) {
  return (
    <div
      className={`flex aspect-[4/3] items-center justify-center rounded-xl border ${
        dark ? 'border-parchment/12 bg-obsidian2' : 'border-ink/10 bg-paper'
      }`}
    >
      <span className={`font-serif text-3xl ${dark ? 'text-parchment/20' : 'text-ink/15'}`}>{label ?? 'Jolly'}</span>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Logo marquee
 * ------------------------------------------------------------------ */

export function LogoMarquee({ logos, dark = false }: { logos: string[]; dark?: boolean }) {
  const doubled = [...logos, ...logos]
  return (
    <div className="relative overflow-hidden">
      <div className="flex w-max animate-marquee gap-14">
        {doubled.map((l, i) => (
          <span
            key={i}
            className={`whitespace-nowrap font-serif text-[19px] tracking-tight ${
              dark ? 'text-parchment/45' : 'text-ink/40'
            }`}
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Quote carousel
 * ------------------------------------------------------------------ */

export function QuoteCarousel({ items, dark = false }: { items: Testimonial[]; dark?: boolean }) {
  const [active, setActive] = useState(0)
  const t = items[active]
  return (
    <div>
      <figure>
        <blockquote className={`font-serif text-[clamp(22px,2.8vw,32px)] leading-[1.35] tracking-[-0.01em] ${dark ? 'text-parchment' : 'text-ink'}`}>
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className={`mt-8 text-[13.5px] ${dark ? 'text-parchment/60' : 'text-muted'}`}>
          <span className={dark ? 'text-parchment' : 'text-ink'}>{t.name}</span> — {t.title}, {t.org}
        </figcaption>
      </figure>
      <div className="mt-10 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Testimonial ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === active
                ? dark ? 'w-8 bg-claret-soft' : 'w-8 bg-claret'
                : dark ? 'w-1.5 bg-parchment/25' : 'w-1.5 bg-ink/20'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Cert grid
 * ------------------------------------------------------------------ */

/** Compliance seal — a self-contained SVG badge (no external assets, CSP-safe). */
function CertSeal({ label, dark }: { label: string; dark: boolean }) {
  const ring = dark ? '#C9A24B' : '#4338CA'
  const face = dark ? '#1b1815' : '#FBFAF7'
  const ink = dark ? '#EFE9DD' : '#26221D'
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" className="shrink-0" aria-hidden="true">
      {/* scalloped seal edge */}
      <g fill={ring}>
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2
          return <circle key={i} cx={24 + Math.cos(a) * 21} cy={24 + Math.sin(a) * 21} r={2.4} />
        })}
      </g>
      <circle cx="24" cy="24" r="20" fill={face} stroke={ring} strokeWidth="1.5" />
      <circle cx="24" cy="24" r="16.5" fill="none" stroke={ring} strokeOpacity="0.4" strokeWidth="0.8" />
      <text
        x="24"
        y="26"
        textAnchor="middle"
        fontSize={label.length > 4 ? 7.5 : 9}
        fontWeight="700"
        fill={ink}
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="0.02em"
      >
        {label}
      </text>
      <text x="24" y="34.5" textAnchor="middle" fontSize="4.4" fill={ring} fontFamily="ui-sans-serif, system-ui">
        ✓ VERIFIED
      </text>
    </svg>
  )
}

export function CertGrid({ certs, dark = true }: { certs: Cert[]; dark?: boolean }) {
  return (
    <div className={`grid grid-cols-1 gap-px overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-3 ${dark ? 'bg-parchment/12' : 'bg-ink/10'}`}>
      {certs.map((c, i) => (
        <a
          key={i}
          href={c.href}
          className={`flex items-center gap-4 px-6 py-6 transition-colors ${
            dark ? 'bg-obsidian hover:bg-obsidian2' : 'bg-bone hover:bg-paper'
          }`}
        >
          <CertSeal label={c.seal ?? c.name.slice(0, 4)} dark={dark} />
          <span className="min-w-0">
            <span className={`block font-serif text-[16px] leading-tight ${dark ? 'text-parchment' : 'text-ink'}`}>{c.name}</span>
            <span className={`mt-1 block text-[11px] uppercase tracking-eyebrow ${dark ? 'text-parchment/45' : 'text-faint'}`}>
              Details →
            </span>
          </span>
        </a>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * FAQ accordion
 * ------------------------------------------------------------------ */

export function Accordion({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className={`divide-y ${dark ? 'divide-parchment/12' : 'divide-ink/10'} border-y ${dark ? 'border-parchment/12' : 'border-ink/10'}`}>
      {items.map((it, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
          >
            <span className={`font-serif text-[18px] ${dark ? 'text-parchment' : 'text-ink'}`}>{it.q}</span>
            <span className={`shrink-0 text-lg ${dark ? 'text-claret-soft' : 'text-claret'}`}>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && (
            <p className={`animate-fade-in pb-6 pr-10 text-[14.5px] leading-[1.6] ${dark ? 'text-parchment/60' : 'text-muted'}`}>
              {it.a}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Feature tabs (How teams use X)
 * ------------------------------------------------------------------ */

export function FeatureTabs({ tabs, dark = false }: { tabs: { label: string; desc: string }[]; dark?: boolean }) {
  const [active, setActive] = useState(0)
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[280px_1fr] md:gap-16">
      <div className={`flex flex-col border-l ${dark ? 'border-parchment/12' : 'border-ink/10'}`}>
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`-ml-px border-l-2 py-3 pl-5 text-left text-[15px] transition-colors ${
              i === active
                ? dark ? 'border-claret-soft text-parchment' : 'border-claret text-ink'
                : dark ? 'border-transparent text-parchment/45 hover:text-parchment/70' : 'border-transparent text-faint hover:text-muted'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex items-center">
        <Display as="h3" className={`text-[clamp(22px,2.6vw,30px)] ${dark ? 'text-parchment' : 'text-ink'}`}>
          {tabs[active].desc}
        </Display>
      </div>
    </div>
  )
}

/* re-export for pages */
export { Container, Section, Display, Eyebrow, Lede, Button, ArrowLink, Hairline, SectionHead }
export type { Tone }
