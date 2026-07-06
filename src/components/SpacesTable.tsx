import { useState } from 'react'
import {
  IconArrowLeft,
  IconBookmark,
  IconCalendar,
  IconColumns,
  IconDoc,
  IconDownload,
  IconEye,
  IconFilter,
  IconPencil,
  IconSidebar,
  IconSliders,
} from './icons'

interface Row {
  name: string
  date: string
  lessor: string
  lessee: string
  premises: string
  term: string
}

const ROWS: Row[] = [
  { name: 'Nexora Solutions Lease.pdf', date: 'May 19, 2010', lessor: 'MetroHaven Spaces, LLC (Delaware limi…', lessee: 'Nexora Solutions, Inc. (a Delaware corpo…', premises: 'The premises to be leased are located at 1625…', term: '123 months (initi…' },
  { name: 'Valtrexia Tech Lease.pdf', date: 'January 01, 2012', lessor: 'Flexura Offices, Inc. (Missouri corporatio…', lessee: 'Valtrexia Tech, Inc. (a Delaware corporati…', premises: '6,837 rentable square feet of office space at 2…', term: 'Until December…' },
  { name: 'Orbix Dynamics Lease.pdf', date: 'December 03, 2013', lessor: 'UrbanNest Workspaces, LLC (Delaware li…', lessee: 'Orbix Dynamics, Inc. (South Carolina corp…', premises: 'The premises to be leased are located at 701 V…', term: '36 months' },
  { name: 'Lumeno Systems Lease.pdf', date: 'October 08, 2015', lessor: 'PrimeLevel Suites, L.P. (a Texas limited pa…', lessee: 'Lumeno Systems, INC (Utah corporation)', premises: 'The premises to be leased are located at 301 E…', term: 'Until February 2…' },
  { name: 'Zenthive Labs Lease.pdf', date: 'August 09, 2016', lessor: 'VaultPoint Leasing, LLC (South Carolina l…', lessee: 'Zenthive Labs, Inc. (a Delaware corporation)', premises: 'The premises to be leased are located at 2130…', term: '126 months (initi…' },
  { name: 'Quorix Industries Lease.pdf', date: 'October 25, 2017', lessor: 'Cornerstone Commons, LLC (Delaware co…', lessee: 'Quorix Industries, Inc. (Tennessee corpora…', premises: 'The premises to be leased are located in the D…', term: '10 years (initial…' },
  { name: 'Triloop Innovations Lease.pdf', date: 'May 06, 2015', lessor: 'Skybridge Office Group, LLC (a Florida li…', lessee: 'Triloop Innovations, Inc. (South Carolina co…', premises: 'Approximately 3,002 square feet on the 2nd flo…', term: 'Until August 31…' },
  { name: 'Aethercrest Media Lease.pdf', date: 'December 13, 2013', lessor: 'Nexspace Realty, LLC (Delaware limited l…', lessee: 'Aethercrest Media, Inc. (a Texas corporati…', premises: 'The premises to be leased are located at 655…', term: '15 years' },
  { name: 'Brightspur Ventures Lease.pdf', date: 'April 16, 2014', lessor: 'ModuFlex Properties (public instrumenta…', lessee: 'Brightspur Ventures, Inc. (a Delaware corp…', premises: 'The premises are described in Ex…', term: '60 months (initia…' },
  { name: 'Clarivex Energy Lease.pdf', date: 'February 01, 2006', lessor: 'Horizon Hub Offices, LLC (Tennessee li…', lessee: 'Clarivex Energy, Inc. (a Delaware corpora…', premises: 'A state-of-the-art distribution center and cal…', term: '7 years, 3 mont…' },
  { name: 'Noventara Health Lease.pdf', date: 'November 11, 2004', lessor: 'Echelon Workspaces, INC. (Maryland cor…', lessee: 'Noventara Health, Inc. (Washington corpor…', premises: 'Total combined square footage of 6,890 rentab…', term: 'Until January 3…' },
  { name: 'Fynex Global Lease.pdf', date: 'March 23, 2012', lessor: 'BlueSlate Leasing Co., LLC', lessee: 'Fynex Global, Inc. (a Delaware corporation)', premises: 'The premises to be leased are located at 615 W…', term: 'Until the twenti…' },
  { name: 'Driftloop Studios Lease.pdf', date: 'February 07, 2011', lessor: 'ElevateSpace Solutions, LLC (a Wisconsi…', lessee: 'Driftloop Studios, Inc. (a Delaware corpora…', premises: '340 E. Middlefield Road, Mountain View, Calif…', term: '66 months (initi…' },
  { name: 'Bluefract Capital Lease.pdf', date: 'August 01, 2014', lessor: 'AnchorBay Office Group, L.L.C. (Utah Lim…', lessee: 'Bluefract Capital, Inc. (a Delaware corpora…', premises: 'Nine buildings at 10, 11, 12, 14, 15, 16, 17, 18, and…', term: '51 months (initia…' },
  { name: 'Mindspire Technologies Lease.pdf', date: 'May 01, 2006', lessor: 'CoreAxis Properties, LLC (Minnesota limi…', lessee: 'Mindspire Technologies, Inc. (Washington…', premises: 'The premises to be leased are located at 747 E…', term: '120 months (initi…' },
]

const COLS = [
  { key: 'name', label: 'Name', icon: <IconDoc width={13} height={13} />, w: 'w-[220px]' },
  { key: 'date', label: 'Effective Date', icon: <IconCalendar width={13} height={13} />, w: 'w-[150px]' },
  { key: 'lessor', label: 'Lessor (name, entity type, jurisdiction)', w: 'w-[260px]' },
  { key: 'lessee', label: 'Lessee (name, entity type, jurisdiction)', w: 'w-[260px]' },
  { key: 'premises', label: 'Premises', w: 'w-[280px]' },
  { key: 'term', label: 'Lease Term', w: 'w-[150px]' },
] as const

interface Props {
  title: string
  onBack: () => void
}

export default function SpacesTable({ title, onBack }: Props) {
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [verified, setVerified] = useState(true)

  function toggle(i: number) {
    setSelected((s) => {
      const n = new Set(s)
      n.has(i) ? n.delete(i) : n.add(i)
      return n
    })
  }

  return (
    <div className="flex h-full flex-col">
      {/* Top nav bar */}
      <div className="flex items-center justify-between border-b border-hair px-4 py-2.5 dark:border-hair-d">
        <div className="flex min-w-0 items-center gap-2">
          <button
            onClick={onBack}
            aria-label="Back"
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06]"
          >
            <IconArrowLeft width={17} height={17} />
          </button>
          <span className="truncate text-[13.5px] text-muted dark:text-muted-d">Project name</span>
          <span className="text-faint dark:text-muted-d">›</span>
          <span className="truncate text-[13.5px] font-medium text-ink dark:text-ink-d">
            {title === 'Lease Agreements' ? 'Extract Terms from Lease Agreements' : title}
          </span>
          <button className="text-faint hover:text-ink dark:text-muted-d dark:hover:text-ink-d">
            <IconPencil width={13} height={13} />
          </button>
        </div>
        <div className="flex items-center gap-1.5">
          <BarBtn icon={<IconBookmark width={14} height={14} />} label="Save as workflow" />
          <BarBtn icon={<IconDownload width={14} height={14} />} label="Export" />
          <button
            aria-label="Toggle columns"
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-black/[0.04] dark:text-muted-d dark:hover:bg-white/[0.06]"
          >
            <IconSidebar width={15} height={15} />
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-hair px-4 py-2 dark:border-hair-d">
        <div className="flex items-center gap-1.5">
          <ToolBtn icon={<IconFilter width={14} height={14} />} label="Filter" />
          <ToolBtn icon={<IconColumns width={14} height={14} />} label="Manage columns" />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setVerified((v) => !v)}
            className="flex items-center gap-2 text-[12.5px] text-muted dark:text-muted-d"
          >
            Show verified cells
            <span
              className={`relative h-4 w-7 rounded-full transition-colors ${
                verified ? 'bg-ink dark:bg-white' : 'bg-black/15 dark:bg-white/20'
              }`}
            >
              <span
                className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-transform dark:bg-[#1A1A1A] ${
                  verified ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
          </button>
          <button className="text-muted hover:text-ink dark:text-muted-d dark:hover:text-ink-d">
            <IconEye width={16} height={16} />
          </button>
          <div className="flex items-center gap-0.5 text-muted dark:text-muted-d">
            <button className="rounded p-1 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]">
              <IconSliders width={15} height={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Data grid */}
      <div className="flex-1 overflow-auto">
        <table className="min-w-max border-collapse text-[12.5px]">
          <thead className="sticky top-0 z-10 bg-canvas dark:bg-canvas-d">
            <tr className="text-left text-muted dark:text-muted-d">
              <th className="sticky left-0 z-20 w-[70px] border-b border-r border-hair bg-canvas px-3 py-2 font-medium dark:border-hair-d dark:bg-canvas-d">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="accent-ink dark:accent-white" />
                  <span className="text-faint">#</span>
                </div>
              </th>
              {COLS.map((c) => (
                <th
                  key={c.key}
                  className={`border-b border-r border-hair px-3 py-2 font-medium dark:border-hair-d ${c.w}`}
                >
                  <div className="flex items-center gap-1.5">
                    {'icon' in c && c.icon}
                    <span className="truncate">{c.label}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={i} className="text-ink hover:bg-black/[0.015] dark:text-ink-d dark:hover:bg-white/[0.03]">
                <td className="sticky left-0 z-10 border-b border-r border-hair bg-canvas px-3 py-2 dark:border-hair-d dark:bg-canvas-d">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selected.has(i)}
                      onChange={() => toggle(i)}
                      className="accent-ink dark:accent-white"
                    />
                    <span className="text-faint dark:text-muted-d">{i + 1}</span>
                  </div>
                </td>
                <td className="border-b border-r border-hair px-3 py-2 dark:border-hair-d">
                  <div className="flex items-center gap-2">
                    <IconDoc width={13} height={13} className="shrink-0 text-muted dark:text-muted-d" />
                    <span className="truncate">{r.name}</span>
                  </div>
                </td>
                <Cell verified={verified}>{r.date}</Cell>
                <Cell verified={verified}>{r.lessor}</Cell>
                <Cell verified={verified}>{r.lessee}</Cell>
                <Cell verified={verified}>{r.premises}</Cell>
                <Cell verified={verified}>{r.term}</Cell>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Cell({ children, verified }: { children: React.ReactNode; verified: boolean }) {
  return (
    <td
      className={`max-w-[280px] truncate border-b border-r border-hair px-3 py-2 dark:border-hair-d ${
        verified ? '' : 'text-muted dark:text-muted-d'
      }`}
    >
      {children}
    </td>
  )
}

function BarBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center gap-1.5 rounded-lg border border-hair bg-white px-2.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#1C1C1C] dark:text-ink-d dark:hover:bg-[#242424]">
      {icon}
      {label}
    </button>
  )
}

function ToolBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[12.5px] text-muted transition-colors hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06] dark:hover:text-ink-d">
      {icon}
      {label}
    </button>
  )
}
