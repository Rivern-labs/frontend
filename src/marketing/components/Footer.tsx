import { Link } from 'react-router-dom'
import { FOOTER_COLUMNS } from '../data/nav'
import { Container } from './primitives'
import { Logomark } from './Brand'

export default function Footer() {
  return (
    <footer className="border-t border-parchment/12 bg-obsidian pb-10 pt-16 text-parchment">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-6">
          <div className="col-span-2 md:col-span-1">
            <Logomark dark />
            <p className="mt-4 max-w-[16ch] text-[12.5px] leading-snug text-parchment/45">
              AI for legal and professional services.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="mb-4 text-[10px] uppercase tracking-eyebrow text-parchment/40">{col.heading}</div>
              <ul className="space-y-2.5">
                {col.items.map((it) =>
                  it.external ? (
                    <li key={it.label}>
                      <a href={it.to} className="text-[13px] text-parchment/65 transition-colors hover:text-parchment">
                        {it.label}
                      </a>
                    </li>
                  ) : (
                    <li key={it.label}>
                      <Link to={it.to} className="text-[13px] text-parchment/65 transition-colors hover:text-parchment">
                        {it.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-parchment/10 pt-6 text-[12px] text-parchment/45 md:flex-row md:items-center">
          <span>© {2026} Jolly, Inc. All rights reserved.</span>
          <div className="flex gap-5">
            <Link to="/legal" className="hover:text-parchment">Legal</Link>
            <Link to="/legal" className="hover:text-parchment">Privacy Policy</Link>
            <Link to="/press" className="hover:text-parchment">Press Kit</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
