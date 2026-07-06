import type { ReactNode } from 'react'
import type { Verdict, Citation } from '../data/types'

/* ------------------------------------------------------------------ *
 * Page scaffolding
 * ------------------------------------------------------------------ */

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: ReactNode
  subtitle?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hair px-6 py-5 dark:border-hair-d md:px-8">
      <div>
        <h1 className="font-serif text-[24px] leading-tight tracking-[-0.01em] text-ink dark:text-ink-d">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-[13.5px] text-muted dark:text-muted-d">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

export function PageBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`px-6 py-6 md:px-8 ${className}`}>{children}</div>
}

export function Card({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl border border-hair bg-white dark:border-hair-d dark:bg-card-d ${
        onClick ? 'cursor-pointer transition-colors hover:border-claret/40' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-faint dark:text-muted-d">
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Buttons
 * ------------------------------------------------------------------ */

export function Btn({
  children,
  onClick,
  variant = 'solid',
  size = 'md',
  className = '',
  type = 'button',
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'solid' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
  className?: string
  type?: 'button' | 'submit'
}) {
  const v = {
    solid: 'bg-ink text-white hover:bg-claret dark:bg-ink-d dark:text-canvas-d dark:hover:bg-claret dark:hover:text-white',
    outline: 'border border-hair text-ink hover:border-claret hover:text-claret dark:border-hair-d dark:text-ink-d',
    ghost: 'text-muted hover:text-ink hover:bg-paper dark:text-muted-d dark:hover:text-ink-d dark:hover:bg-card-d',
    danger: 'border border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-400',
  }[variant]
  const s = size === 'sm' ? 'px-3 py-1.5 text-[12.5px]' : 'px-4 py-2 text-[13px]'
  return (
    <button type={type} onClick={onClick} className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors ${s} ${v} ${className}`}>
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ *
 * Verdict pill (OK / Review / Risk)
 * ------------------------------------------------------------------ */

const VERDICT: Record<Verdict, { cls: string; label: string }> = {
  ok: { cls: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400', label: 'OK' },
  review: { cls: 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400', label: 'Review' },
  risk: { cls: 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-400', label: 'Risk' },
}

export function VerdictPill({ v, label }: { v: Verdict; label?: string }) {
  const c = VERDICT[v]
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${c.cls}`}>
      {label ?? c.label}
    </span>
  )
}

export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'claret' | 'court' }) {
  const cls = {
    neutral: 'bg-paper text-muted dark:bg-card-d dark:text-muted-d',
    claret: 'bg-claret/10 text-claret',
    court: 'bg-obsidian/5 text-ink/70 dark:bg-white/5 dark:text-ink-d/70',
  }[tone]
  return <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ${cls}`}>{children}</span>
}

/* ------------------------------------------------------------------ *
 * Citation chip — clickable source reference
 * ------------------------------------------------------------------ */

export function CitationChip({ c, onClick }: { c: Citation; onClick?: (c: Citation) => void }) {
  const icon = c.kind === 'case' ? '§§' : c.kind === 'statute' ? '§' : '¶'
  return (
    <button
      onClick={() => onClick?.(c)}
      className="inline-flex max-w-full items-center gap-1 rounded border border-claret/25 bg-claret/5 px-1.5 py-0.5 text-[11px] font-medium text-claret transition-colors hover:bg-claret/10"
      title={c.ref}
    >
      <span className="opacity-60">{icon}</span>
      <span className="truncate">{c.ref}</span>
    </button>
  )
}

/* ------------------------------------------------------------------ *
 * Empty state
 * ------------------------------------------------------------------ */

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-hair py-16 text-center dark:border-hair-d">
      <div className="font-serif text-[18px] text-ink/70 dark:text-ink-d/70">{title}</div>
      {hint && <p className="mt-2 max-w-xs text-[13px] text-faint dark:text-muted-d">{hint}</p>}
    </div>
  )
}
