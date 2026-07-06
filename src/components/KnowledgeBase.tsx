import { useState } from 'react'
import {
  IconBookCollection,
  IconDots,
  IconFolder,
  IconFolderShared,
  IconPlus,
  IconSearch,
} from './icons'

type Kind = 'kb' | 'folder' | 'shared'

interface Collection {
  name: string
  caption: string
  kind: Kind
}

const COLLECTIONS: Collection[] = [
  { name: 'Fraud Cases', caption: 'Knowledge base', kind: 'kb' },
  { name: 'Licensing Agreements', caption: 'Knowledge base', kind: 'kb' },
  { name: 'Motions for Summary Judgment', caption: '2,593 files · Shared', kind: 'shared' },
  { name: 'SPAs', caption: '1,498 files', kind: 'folder' },
  { name: 'Lease Agreements', caption: '851 files · Shared', kind: 'shared' },
  { name: 'Shareholder Agreements', caption: '3,202 files', kind: 'folder' },
  { name: 'Trial Transcripts', caption: '744 files · Shared', kind: 'shared' },
]

const TABS = ['All', 'Private', 'Shared'] as const

interface Props {
  onOpenFolder: (name: string) => void
  onCreate: () => void
}

export default function KnowledgeBase({ onOpenFolder, onCreate }: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('All')
  const [query, setQuery] = useState('')

  const filtered = COLLECTIONS.filter((c) => {
    const matchesTab =
      tab === 'All' ||
      (tab === 'Shared' && c.caption.includes('Shared')) ||
      (tab === 'Private' && !c.caption.includes('Shared'))
    const matchesQuery = c.name.toLowerCase().includes(query.trim().toLowerCase())
    return matchesTab && matchesQuery
  })

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="border-b border-hair px-8 py-5 dark:border-hair-d">
        <h1 className="text-[20px] font-semibold tracking-[-0.01em] text-ink dark:text-ink-d">
          Knowledge Base
        </h1>
        <p className="mt-0.5 text-[13px] text-muted dark:text-muted-d">
          Store and analyze thousands of files
        </p>
      </div>

      <div className="mx-auto max-w-[1120px] px-8 py-6">
        {/* Create project card */}
        <button
          onClick={onCreate}
          className="group flex w-[248px] flex-col rounded-xl border border-hair bg-white p-4 text-left transition-colors hover:border-ink/25 hover:bg-black/[0.01] dark:border-hair-d dark:bg-[#1A1A1A] dark:hover:border-white/25"
        >
          <span className="mb-8 flex h-6 w-6 items-center justify-center text-faint dark:text-muted-d">
            <IconPlus width={20} height={20} />
          </span>
          <span className="text-[14px] font-semibold text-ink dark:text-ink-d">
            Create project
          </span>
          <span className="mt-0.5 text-[12px] text-muted dark:text-muted-d">
            Upload a new collection of files
          </span>
        </button>

        {/* Tabs + search */}
        <div className="mt-7 flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-lg bg-black/[0.03] p-0.5 dark:bg-white/[0.05]">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  tab === t
                    ? 'bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-[#2A2A2A] dark:text-ink-d'
                    : 'text-muted hover:text-ink dark:text-muted-d dark:hover:text-ink-d'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="relative">
            <IconSearch
              width={15}
              height={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-faint dark:text-muted-d"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-[260px] rounded-lg border border-hair bg-white py-2 pl-9 pr-3 text-[13px] text-ink outline-none transition-colors placeholder:text-faint focus:border-ink/25 dark:border-hair-d dark:bg-[#1A1A1A] dark:text-ink-d dark:placeholder:text-muted-d"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((c) => (
            <CollectionCard key={c.name} c={c} onOpen={() => onOpenFolder(c.name)} />
          ))}
        </div>
      </div>
    </div>
  )
}

function CollectionCard({ c, onOpen }: { c: Collection; onOpen: () => void }) {
  const Icon =
    c.kind === 'kb' ? IconBookCollection : c.kind === 'shared' ? IconFolderShared : IconFolder
  return (
    <div className="group cursor-pointer" onClick={onOpen}>
      <div className="relative flex h-[128px] items-center justify-center rounded-xl bg-black/[0.03] transition-colors group-hover:bg-black/[0.05] dark:bg-white/[0.04] dark:group-hover:bg-white/[0.06]">
        <span className="text-[#C4C4C4] dark:text-[#4A4A4A]">
          <Icon />
        </span>
        <button
          onClick={(e) => e.stopPropagation()}
          aria-label="More"
          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-md text-faint opacity-0 transition-opacity hover:bg-black/[0.06] group-hover:opacity-100 dark:text-muted-d dark:hover:bg-white/[0.08]"
        >
          <IconDots width={15} height={15} />
        </button>
      </div>
      <div className="mt-2 flex items-start justify-between">
        <div className="min-w-0">
          <div className="truncate text-[13.5px] font-medium text-ink dark:text-ink-d">
            {c.name}
          </div>
          <div className="mt-0.5 text-[12px] text-muted dark:text-muted-d">{c.caption}</div>
        </div>
      </div>
    </div>
  )
}
