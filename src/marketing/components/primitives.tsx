import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

/* ------------------------------------------------------------------ *
 * Layout atoms
 * ------------------------------------------------------------------ */

export function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-10 ${className}`}>{children}</div>
}

export type Tone = 'bone' | 'paper' | 'dark'

const TONE_BG: Record<Tone, string> = {
  bone: 'bg-bone text-ink',
  paper: 'bg-paper text-ink',
  dark: 'bg-obsidian text-parchment',
}

export function Section({
  children,
  tone = 'bone',
  className = '',
  id,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`${TONE_BG[tone]} py-20 md:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Typography
 * ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  index,
  dark = false,
  className = '',
}: {
  children: ReactNode
  index?: string
  dark?: boolean
  className?: string
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-eyebrow ${
        dark ? 'text-claret-soft' : 'text-claret'
      } ${className}`}
    >
      {index && <span className="tabular-nums opacity-70">{index}</span>}
      <span className={`h-px w-6 ${dark ? 'bg-claret-soft/50' : 'bg-claret/40'}`} />
      <span>{children}</span>
    </div>
  )
}

export function Display({
  children,
  className = '',
  as: Tag = 'h2',
}: {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <Tag
      className={`font-serif font-normal leading-[1.04] tracking-[-0.015em] ${className}`}
    >
      {children}
    </Tag>
  )
}

export function Lede({
  children,
  dark = false,
  className = '',
}: {
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <p
      className={`max-w-prose2 text-[17px] leading-[1.6] ${
        dark ? 'text-parchment/70' : 'text-muted'
      } ${className}`}
    >
      {children}
    </p>
  )
}

/* ------------------------------------------------------------------ *
 * Buttons
 * ------------------------------------------------------------------ */

type BtnVariant = 'solid' | 'outline' | 'ghost' | 'ghost-light' | 'solid-light' | 'outline-light'

const BTN: Record<BtnVariant, string> = {
  solid:
    'bg-ink text-bone hover:bg-claret',
  'solid-light':
    'bg-bone text-obsidian hover:bg-claret hover:text-bone',
  outline:
    'border border-ink/25 text-ink hover:border-claret hover:text-claret',
  'outline-light':
    'border border-parchment/30 text-parchment hover:border-claret-soft hover:text-claret-soft',
  ghost:
    'text-ink hover:text-claret',
  'ghost-light':
    'text-parchment/90 hover:text-claret-soft',
}

export function Button({
  children,
  to,
  href,
  variant = 'solid',
  className = '',
  onClick,
}: {
  children: ReactNode
  to?: string
  href?: string
  variant?: BtnVariant
  className?: string
  onClick?: () => void
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded px-5 py-2.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${BTN[variant]} ${className}`
  if (to) return <Link to={to} className={cls} onClick={onClick}>{children}</Link>
  if (href) return <a href={href} className={cls} onClick={onClick}>{children}</a>
  return <button className={cls} onClick={onClick}>{children}</button>
}

export function ArrowLink({
  children,
  to,
  dark = false,
  className = '',
}: {
  children: ReactNode
  to: string
  dark?: boolean
  className?: string
}) {
  const ext = to.startsWith('http')
  const cls = `group inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors ${
    dark ? 'text-parchment hover:text-claret-soft' : 'text-ink hover:text-claret'
  } ${className}`
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
    </>
  )
  return ext ? (
    <a href={to} className={cls}>{inner}</a>
  ) : (
    <Link to={to} className={cls}>{inner}</Link>
  )
}

/* ------------------------------------------------------------------ *
 * Rules & misc
 * ------------------------------------------------------------------ */

export function Hairline({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  return <div className={`h-px w-full ${dark ? 'bg-parchment/12' : 'bg-ink/10'} ${className}`} />
}

export function SectionHead({
  eyebrow,
  index,
  title,
  lede,
  dark = false,
  align = 'left',
  className = '',
}: {
  eyebrow?: string
  index?: string
  title: ReactNode
  lede?: ReactNode
  dark?: boolean
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <Eyebrow index={index} dark={dark} className={align === 'center' ? 'justify-center' : ''}>
          {eyebrow}
        </Eyebrow>
      )}
      <Display as="h2" className={`mt-5 text-[clamp(28px,4vw,44px)] ${dark ? 'text-parchment' : 'text-ink'}`}>
        {title}
      </Display>
      {lede && <Lede dark={dark} className={`mt-5 ${align === 'center' ? 'mx-auto' : ''}`}>{lede}</Lede>}
    </div>
  )
}
