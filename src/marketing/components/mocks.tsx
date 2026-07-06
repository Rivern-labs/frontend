import type { ReactNode } from 'react'

/* Faux product-UI mockups. Always render in the light "app" theme so the
 * marketing surface shows what Jolly actually looks like. Pure CSS/SVG. */

export function AppWindow({ children, title = 'Jolly' }: { children: ReactNode; title?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/12 bg-white shadow-[0_24px_60px_-20px_rgba(20,18,15,0.35)]">
      <div className="flex items-center gap-2 border-b border-ink/8 bg-[#FBFAF7] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/12" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/12" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/12" />
        <span className="ml-3 font-serif text-[13px] text-ink/70">{title}</span>
      </div>
      <div className="bg-white">{children}</div>
    </div>
  )
}

type Verdict = 'ok' | 'warn' | 'risk'
const PILL: Record<Verdict, string> = {
  ok: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  warn: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  risk: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}
function Pill({ v, children }: { v: Verdict; children: ReactNode }) {
  return (
    <span className={`inline-flex rounded px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${PILL[v]}`}>
      {children}
    </span>
  )
}

/* ---- Review table (Library / Contract Intelligence) ---- */
export function ReviewTableMock() {
  const rows: { doc: string; term: string; v: Verdict; label: string }[] = [
    { doc: 'Ashcroft Supply Agreement.pdf', term: 'Force Majeure', v: 'risk', label: 'Disputed' },
    { doc: 'Meridian Master Services.pdf', term: 'Force Majeure', v: 'ok', label: 'Standard' },
    { doc: 'Corbin Hart License.pdf', term: 'Force Majeure', v: 'warn', label: 'Review' },
    { doc: 'Delacroix Purchase Order.pdf', term: 'Force Majeure', v: 'risk', label: 'Disputed' },
    { doc: 'Sterling Distribution.pdf', term: 'Force Majeure', v: 'ok', label: 'Standard' },
  ]
  return (
    <AppWindow title="Library — Review">
      <div className="px-5 pb-5 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-serif text-[15px] text-ink">Force Majeure across 5 contracts</span>
          <span className="rounded bg-ink/5 px-2 py-1 text-[11px] text-ink/50">Run again</span>
        </div>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-y border-ink/8 text-[11px] uppercase tracking-wide text-ink/40">
              <th className="py-2 font-medium">Document</th>
              <th className="py-2 font-medium">Clause</th>
              <th className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-[12.5px] text-ink/80">
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-ink/6">
                <td className="flex items-center gap-2 py-2.5">
                  <span className="text-rose-500">▤</span>
                  {r.doc}
                </td>
                <td className="py-2.5 text-ink/50">{r.term}</td>
                <td className="py-2.5"><Pill v={r.v}>{r.label}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppWindow>
  )
}

/* ---- Chat / Assistant ---- */
export function ChatMock() {
  const chips = ['Summarize this matter', 'Draft a client memo', 'Compare these two contracts']
  return (
    <AppWindow title="Assistant">
      <div className="space-y-4 px-5 py-6">
        <div className="ml-auto max-w-[75%] rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-[13px] text-white">
          Compare the indemnification clauses in these three NDAs and flag anything off-market.
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#F5F3EE] px-4 py-3 text-[13px] leading-relaxed text-ink/80">
          Across the three agreements, two use mutual indemnification; the Corbin Hart draft is
          one-sided. Clause 8.2 caps liability at fees paid
          <sup className="ml-0.5 text-claret">[1]</sup>, which is below your playbook floor.
          <div className="mt-2 flex gap-1.5">
            <span className="rounded bg-white px-1.5 py-0.5 text-[10px] text-ink/50 ring-1 ring-ink/8">NDA_Corbin.pdf</span>
            <span className="rounded bg-white px-1.5 py-0.5 text-[10px] text-ink/50 ring-1 ring-ink/8">Playbook §4</span>
          </div>
        </div>
        <div className="rounded-xl border border-ink/10 bg-white p-2.5">
          <div className="text-[12.5px] text-ink/35">Ask Jolly anything. Type @ to add sources.</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <span key={c} className="rounded-full border border-ink/10 px-2.5 py-1 text-[11px] text-ink/55">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </AppWindow>
  )
}

/* ---- Reasoning trace (Agents / Assistant) ---- */
export function ReasoningMock() {
  const steps = [
    { t: 'Assessing the request', done: true },
    { t: 'Reviewing 3 attached documents', done: true },
    { t: 'Checking terms against your playbook', done: true },
    { t: 'Searching trusted legal sources', done: false },
    { t: 'Drafting the comparison memo', done: false },
  ]
  return (
    <AppWindow title="Agents — Run">
      <div className="px-6 py-6">
        <div className="mb-4 font-serif text-[15px] text-ink">Cross-border NDA comparison</div>
        <ol className="space-y-3.5">
          {steps.map((s, i) => (
            <li key={i} className="flex items-center gap-3 text-[13px]">
              <span
                className={`flex h-4.5 w-4.5 items-center justify-center rounded-full text-[10px] ${
                  s.done ? 'bg-claret text-white' : 'border border-ink/20 text-transparent'
                }`}
                style={{ height: 18, width: 18 }}
              >
                ✓
              </span>
              <span className={s.done ? 'text-ink/75' : 'text-ink/40'}>{s.t}</span>
              {!s.done && i === 3 && (
                <span className="ml-1 flex gap-0.5">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-claret" />
                  <span className="h-1 w-1 animate-pulse rounded-full bg-claret" style={{ animationDelay: '0.2s' }} />
                  <span className="h-1 w-1 animate-pulse rounded-full bg-claret" style={{ animationDelay: '0.4s' }} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </AppWindow>
  )
}

/* ---- Agent library grid ---- */
export function AgentGridMock() {
  const agents = [
    ['M&A', 'Draft disclosure schedule'],
    ['Litigation', 'Summarize deposition'],
    ['Real Estate', 'Review lease abstract'],
    ['Capital Markets', 'Prospectus comparison'],
    ['Antitrust', 'HSR filing check'],
    ['Employment', 'Policy redline'],
  ]
  return (
    <AppWindow title="Agents — Library">
      <div className="grid grid-cols-2 gap-px bg-ink/8">
        {agents.map(([tag, name], i) => (
          <div key={i} className="bg-white p-4">
            <div className="text-[10px] uppercase tracking-wide text-claret">{tag}</div>
            <div className="mt-1.5 text-[13px] text-ink/80">{name}</div>
          </div>
        ))}
      </div>
    </AppWindow>
  )
}

/* ---- Analytics dashboard (Insights) ---- */
export function AnalyticsMock() {
  const bars = [72, 48, 91, 63, 80, 55]
  const products = ['Assistant', 'Agents', 'Workflows', 'Word', 'Spaces', 'Outlook']
  return (
    <AppWindow title="Insights">
      <div className="grid grid-cols-2 gap-5 px-6 py-6">
        <div>
          <div className="text-[11px] uppercase tracking-wide text-ink/40">Active users vs. peer firms</div>
          <svg viewBox="0 0 200 90" className="mt-3 w-full">
            <polyline points="0,70 33,55 66,58 100,35 133,40 166,18 200,22" fill="none" stroke="#4338CA" strokeWidth="2" />
            <polyline points="0,80 33,74 66,70 100,66 133,60 166,55 200,52" fill="none" stroke="#C9C2B4" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-wide text-ink/40">Adoption by product</div>
          <div className="mt-4 flex h-[70px] items-end gap-2">
            {bars.map((b, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t bg-claret/80" style={{ height: `${b}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex gap-2 text-[8px] text-ink/35">
            {products.map((p) => <span key={p} className="flex-1 text-center">{p.slice(0, 4)}</span>)}
          </div>
        </div>
      </div>
    </AppWindow>
  )
}

/* ---- File table (Library / Vault) ---- */
export function FileTableMock() {
  const files = [
    ['Financials', 'Folder', 'Jun 26'],
    ['Material Contracts', 'Folder', 'Jun 26'],
    ['Board Minutes 2024.pdf', 'PDF', 'Jun 20'],
    ['Diligence Report.pdf', 'PDF', 'Jun 18'],
    ['Cap Table.xlsx', 'Sheet', 'Jun 15'],
  ]
  return (
    <AppWindow title="Library — Whitford Lane">
      <table className="w-full border-collapse text-left text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/8 text-[11px] uppercase tracking-wide text-ink/40">
            <th className="px-5 py-2.5 font-medium">Name</th>
            <th className="py-2.5 font-medium">Type</th>
            <th className="py-2.5 font-medium">Modified</th>
          </tr>
        </thead>
        <tbody className="text-ink/80">
          {files.map((f, i) => (
            <tr key={i} className="border-b border-ink/6">
              <td className="flex items-center gap-2 px-5 py-2.5">
                <span className={f[1] === 'Folder' ? 'text-claret/70' : 'text-ink/30'}>{f[1] === 'Folder' ? '▸' : '▤'}</span>
                {f[0]}
              </td>
              <td className="py-2.5 text-ink/50">{f[1]}</td>
              <td className="py-2.5 text-ink/50">{f[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppWindow>
  )
}

/* ---- Phone mock (Mobile) ---- */
export function PhoneMock() {
  return (
    <div className="mx-auto w-[240px] overflow-hidden rounded-[2rem] border-[6px] border-obsidian bg-white shadow-[0_24px_60px_-20px_rgba(20,18,15,0.4)]">
      <div className="bg-obsidian px-4 pb-2 pt-3 text-center text-[11px] text-parchment/60">Jolly</div>
      <div className="space-y-3 p-4">
        <div className="rounded-lg bg-[#F5F3EE] p-3 text-[12px] text-ink/70">
          What are the key risks in the Meridian lease?
        </div>
        <div className="rounded-lg border border-ink/8 p-3 text-[11.5px] leading-relaxed text-ink/60">
          Three items stand out: an uncapped escalation clause, a broad assignment
          restriction, and a short cure period<sup className="text-claret">[1]</sup>.
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-ink/10 px-3 py-2 text-[11px] text-ink/35">
          <span className="text-claret">◉</span> Scan a document
        </div>
      </div>
    </div>
  )
}
