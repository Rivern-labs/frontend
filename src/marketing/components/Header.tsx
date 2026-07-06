import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MEGA_MENUS, DIRECT_LINKS, type MegaMenu } from '../data/nav'
import { Container } from './primitives'
import { Wordmark } from './Brand'
import { isComingSoon, ComingSoonPill } from '../../lib/features'

function StatusPill({ to }: { to: string }) {
  return isComingSoon(to) ? <ComingSoonPill /> : null
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

  function enter(label: string) {
    window.clearTimeout(closeTimer.current)
    setOpenMenu(label)
  }
  function leave() {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || openMenu
          ? 'border-b border-ink/10 bg-bone/90 backdrop-blur-md'
          : 'border-b border-transparent bg-bone/70 backdrop-blur-sm'
      }`}
      onMouseLeave={leave}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="Jolly home">
          <Wordmark />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {MEGA_MENUS.map((m) => (
            <button
              key={m.label}
              onMouseEnter={() => enter(m.label)}
              className={`flex items-center gap-1 rounded px-3 py-2 text-[13.5px] font-medium transition-colors ${
                openMenu === m.label ? 'text-claret' : 'text-ink/80 hover:text-ink'
              }`}
            >
              {m.label}
              <span className={`text-[9px] transition-transform ${openMenu === m.label ? 'rotate-180' : ''}`}>▾</span>
            </button>
          ))}
          {DIRECT_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onMouseEnter={() => enter('')}
              className="rounded px-3 py-2 text-[13.5px] font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/app"
            className="hidden rounded px-3 py-2 text-[13.5px] font-medium text-ink/80 transition-colors hover:text-ink md:block"
          >
            Log in
          </Link>
          <Link
            to="/contact-sales"
            className="rounded bg-ink px-4 py-2 text-[13px] font-medium text-bone transition-colors hover:bg-claret"
          >
            Request a Demo
          </Link>
          <button
            className="ml-1 flex h-9 w-9 items-center justify-center lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-5 bg-ink transition-transform ${mobileOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`block h-px w-5 bg-ink transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-5 bg-ink transition-transform ${mobileOpen ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </Container>

      {/* Mega-menu panel */}
      {openMenu && (
        <div
          className="absolute inset-x-0 top-full hidden border-b border-ink/10 bg-bone/95 backdrop-blur-md lg:block animate-fade-in"
          onMouseEnter={() => enter(openMenu)}
        >
          <Container className="py-8">
            <MegaPanel menu={MEGA_MENUS.find((m) => m.label === openMenu)!} />
          </Container>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && <MobileMenu />}
    </header>
  )
}

function MegaPanel({ menu }: { menu: MegaMenu }) {
  return (
    <div className="grid grid-cols-[1fr_320px] gap-10">
      <div className={`grid gap-8 ${menu.columns.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {menu.columns.map((col, i) => (
          <div key={i}>
            {col.heading && (
              <div className="mb-4 text-[10px] uppercase tracking-eyebrow text-faint">{col.heading}</div>
            )}
            <ul className="space-y-1">
              {col.items.map((it) => (
                <li key={it.to}>
                  <Link
                    to={it.to}
                    className="group block rounded-lg px-3 py-2 transition-colors hover:bg-paper"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-medium text-ink group-hover:text-claret">{it.label}</span>
                      <StatusPill to={it.to} />
                      {it.badge && (
                        <span className="rounded bg-claret/10 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide text-claret">
                          {it.badge}
                        </span>
                      )}
                    </div>
                    {it.desc && <div className="mt-0.5 text-[12.5px] leading-snug text-muted">{it.desc}</div>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {menu.feature && (
        <Link
          to={menu.feature.to}
          className="group flex flex-col justify-between rounded-xl bg-obsidian p-6 text-parchment transition-colors hover:bg-obsidian2"
        >
          <div>
            <div className="text-[10px] uppercase tracking-eyebrow text-claret-soft">{menu.feature.eyebrow}</div>
            <div className="mt-4 font-serif text-[22px] leading-tight">{menu.feature.title}</div>
            <p className="mt-2 text-[13px] leading-snug text-parchment/60">{menu.feature.desc}</p>
          </div>
          <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium">
            Explore <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </Link>
      )}
    </div>
  )
}

function MobileMenu() {
  return (
    <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-ink/10 bg-bone lg:hidden">
      <Container className="py-6">
        {MEGA_MENUS.map((m) => (
          <div key={m.label} className="border-b border-ink/8 py-4">
            <div className="mb-2 text-[11px] uppercase tracking-eyebrow text-claret">{m.label}</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {m.columns.flatMap((c) => c.items).map((it) => (
                <Link key={it.to} to={it.to} className="py-1.5 text-[14px] text-ink/80">
                  {it.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="flex gap-2 py-4">
          {DIRECT_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-[14px] font-medium text-ink/80">{l.label}</Link>
          ))}
        </div>
        <Link to="/contact-sales" className="mt-2 block rounded bg-ink px-4 py-3 text-center text-[14px] font-medium text-bone">
          Request a Demo
        </Link>
      </Container>
    </div>
  )
}
