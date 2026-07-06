import { useEffect, useState } from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Banner() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className="relative z-[60] bg-obsidian text-parchment">
      <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-3 px-6 py-2 text-[12.5px]">
        <span className="text-parchment/70">Jolly Agents take legal work end-to-end.</span>
        <Link to="/agents" className="inline-flex items-center gap-1 font-medium text-claret-soft hover:text-parchment">
          See how <span>→</span>
        </Link>
        <button
          onClick={() => setOpen(false)}
          className="absolute right-5 text-parchment/40 hover:text-parchment"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function MarketingLayout() {
  return (
    <div className="min-h-screen bg-bone font-sans antialiased">
      <ScrollToTop />
      <Banner />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
