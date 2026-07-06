import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Login from '../components/Login'
import ThemeToggle from '../components/ThemeToggle'
import { JollyMark } from '../marketing/components/Brand'
import { AppDataProvider, useAppData } from './data/store'
import { Icon } from './components/icons'

const NAV = [
  { to: '/app', end: true, label: 'Assistant', icon: 'assistant' },
  { to: '/app/library', label: 'Library', icon: 'library' },
]

/* ------------------------------------------------------------------ *
 * Command palette (⌘K) — search the Library, or jump to an action.
 * ------------------------------------------------------------------ */

const ACTIONS = [
  { label: 'Ask the Assistant', to: '/app', icon: 'assistant' },
  { label: 'Open the Library', to: '/app/library', icon: 'library' },
]

function CommandBar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const { documents } = useAppData()
  const docs = useMemo(
    () => (q ? documents.filter((d) => d.name.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : []),
    [q, documents],
  )
  const actions = ACTIONS.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()))
  useEffect(() => { if (!open) setQ('') }, [open])
  if (!open) return null
  const go = (to: string) => { onClose(); nav(to) }

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-obsidian/50 px-4 pt-[14vh] backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-hair bg-white shadow-2xl dark:border-hair-d dark:bg-card-d" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-hair px-4 dark:border-hair-d">
          <Icon name="search" className="h-[18px] w-[18px] text-faint" />
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search documents or ask Jolly…"
            className="w-full bg-transparent py-4 text-[15px] text-ink outline-none placeholder:text-faint dark:text-ink-d"
            onKeyDown={(e) => { if (e.key === 'Enter') go('/app'); if (e.key === 'Escape') onClose() }}
          />
        </div>
        <div className="max-h-[52vh] overflow-y-auto p-2">
          <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Actions</div>
          {actions.map((a) => (
            <button key={a.label} onClick={() => go(a.to)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-paper dark:hover:bg-canvas-d">
              <Icon name={a.icon} className="h-[17px] w-[17px] text-muted dark:text-muted-d" />
              <span className="text-[14px] text-ink dark:text-ink-d">{a.label}</span>
            </button>
          ))}
          {docs.length > 0 && (
            <>
              <div className="px-3 pb-1.5 pt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Documents</div>
              {docs.map((d) => (
                <button key={d.id} onClick={() => go('/app/library')} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-paper dark:hover:bg-canvas-d">
                  <Icon name="document" className="h-[17px] w-[17px] text-faint" />
                  <span className="truncate text-[14px] text-ink dark:text-ink-d">{d.name}</span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Shell
 * ------------------------------------------------------------------ */

export default function ProductShell() {
  const { auth, logout } = useAuth()
  const [cmdOpen, setCmdOpen] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmdOpen((o) => !o) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!auth) return <Login />

  const navItemCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
      isActive
        ? 'bg-claret/10 font-medium text-claret'
        : 'text-muted hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06] dark:hover:text-ink-d'
    }`

  return (
    <AppDataProvider>
      <div className="flex h-screen overflow-hidden bg-canvas text-ink dark:bg-canvas-d dark:text-ink-d">
        {/* Sidebar */}
        <aside className={`${mobileNav ? 'fixed inset-y-0 left-0 z-50 flex' : 'hidden'} w-60 shrink-0 flex-col border-r border-hair bg-sidebar dark:border-hair-d dark:bg-sidebar-d md:flex`}>
          <Link to="/app" className="flex items-center gap-2.5 px-5 py-4" onClick={() => setMobileNav(false)}>
            <JollyMark size={22} />
            <span className="font-serif text-[19px] tracking-tight text-ink dark:text-ink-d">Jolly</span>
          </Link>

          <nav className="flex-1 space-y-0.5 px-3 py-2">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setMobileNav(false)} className={navItemCls}>
                <Icon name={n.icon} className="h-[18px] w-[18px]" />
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-0.5 border-t border-hair px-3 py-2 dark:border-hair-d">
            <NavLink to="/app/settings" onClick={() => setMobileNav(false)} className={navItemCls}>
              <Icon name="settings" className="h-[18px] w-[18px]" />
              Settings
            </NavLink>
            <ThemeToggle />
            <div className="mt-1 flex items-center justify-between gap-2 rounded-lg px-3 py-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-claret/15 text-[12px] font-semibold text-claret">
                  {(auth.email?.[0] ?? 'A').toUpperCase()}
                </div>
                <span className="truncate text-[12px] text-muted dark:text-muted-d">{auth.email}</span>
              </div>
              <button onClick={logout} title="Sign out" aria-label="Sign out" className="shrink-0 rounded p-1 text-faint transition-colors hover:text-claret">
                <Icon name="logout" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>

        {mobileNav && <div className="fixed inset-0 z-40 bg-obsidian/40 md:hidden" onClick={() => setMobileNav(false)} />}

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 shrink-0 items-center gap-3 border-b border-hair px-4 dark:border-hair-d md:px-6">
            <button className="md:hidden" onClick={() => setMobileNav(true)} aria-label="Open menu">
              <Icon name="menu" className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCmdOpen(true)}
              className="flex flex-1 items-center gap-2.5 rounded-lg border border-hair bg-black/[0.02] px-3 py-1.5 text-left text-[13px] text-faint transition-colors hover:border-claret/30 dark:border-hair-d dark:bg-white/[0.03] md:max-w-sm"
            >
              <Icon name="search" className="h-4 w-4" />
              Search or ask Jolly…
              <span className="ml-auto hidden rounded border border-hair px-1.5 py-0.5 font-mono text-[10px] text-faint dark:border-hair-d sm:block">⌘K</span>
            </button>
            <Link to="/" className="ml-auto hidden text-[12.5px] text-muted transition-colors hover:text-claret dark:text-muted-d sm:block">
              Website
            </Link>
          </header>

          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>

        <CommandBar open={cmdOpen} onClose={() => setCmdOpen(false)} />
      </div>
    </AppDataProvider>
  )
}
