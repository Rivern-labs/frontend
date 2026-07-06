import { useRef, useState } from 'react'
import { ingestDocument } from '../lib/api'
import {
  IconAnalytics,
  IconArrowLeft,
  IconBriefcase,
  IconDots,
  IconHistory,
  IconIntegrations,
  IconPlaybook,
  IconRoles,
  IconSearch,
  IconUpload,
  IconUser,
  IconUsers,
  IconWorkspace,
} from './icons'

type Section =
  | 'Profile'
  | 'Workspace'
  | 'Client matters'
  | 'Playbooks'
  | 'Analytics'
  | 'Roles'
  | 'Users'
  | 'Integrations'
  | 'Workspace history'

const SECTIONS: { key: Section; Icon: typeof IconUser }[] = [
  { key: 'Profile', Icon: IconUser },
  { key: 'Workspace', Icon: IconWorkspace },
  { key: 'Client matters', Icon: IconBriefcase },
  { key: 'Playbooks', Icon: IconPlaybook },
  { key: 'Analytics', Icon: IconAnalytics },
  { key: 'Roles', Icon: IconRoles },
  { key: 'Users', Icon: IconUsers },
  { key: 'Integrations', Icon: IconIntegrations },
  { key: 'Workspace history', Icon: IconHistory },
]

interface PlaybookRow {
  name: string
  modified: string
  size: string
  status: string
}

interface Props {
  token: string
  onBack: () => void
  onToast: (kind: 'success' | 'error' | 'info', text: string) => void
}

export default function SettingsPortal({ token, onBack, onToast }: Props) {
  const [active, setActive] = useState<Section>('Playbooks')
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState<PlaybookRow[]>([
    {
      name: 'Commercial Deal Playbook.pdf',
      modified: 'Mar 25, 2025',
      size: '3.12 KB',
      status: 'Available to everyone',
    },
  ])
  const inputRef = useRef<HTMLInputElement>(null)

  async function upload(files: FileList) {
    for (const file of Array.from(files)) {
      if (file.type && file.type !== 'application/pdf') {
        onToast('error', `${file.name}: only PDF documents are supported.`)
        continue
      }
      onToast('info', `Uploading ${file.name}…`)
      try {
        const res = await ingestDocument(token, file, 'Playbook', file.name.replace(/\.pdf$/i, ''))
        if (res.ok) {
          setRows((r) => [
            {
              name: file.name,
              modified: 'Today',
              size: `${(file.size / 1024).toFixed(2)} KB`,
              status: 'Available to everyone',
            },
            ...r,
          ])
          onToast('success', `${file.name}: ${res.message}`)
        } else {
          onToast('error', `${file.name}: ${res.message}`)
        }
      } catch (e) {
        onToast('error', e instanceof Error ? e.message : 'Upload failed')
      }
    }
  }

  const filtered = rows.filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="flex h-full bg-canvas text-ink dark:bg-canvas-d dark:text-ink-d">
      {/* Inner settings nav */}
      <aside className="flex w-[230px] shrink-0 flex-col border-r border-hair bg-sidebar px-3 pt-4 dark:border-hair-d dark:bg-sidebar-d">
        <button
          onClick={onBack}
          className="mb-5 flex items-center gap-2 px-1 text-[13px] text-muted transition-colors hover:text-ink dark:text-muted-d dark:hover:text-ink-d"
        >
          <IconArrowLeft width={16} height={16} />
          Back to app
        </button>
        <div className="mb-1 px-2 text-[11px] font-medium uppercase tracking-wide text-faint dark:text-muted-d">
          Settings
        </div>
        <nav className="flex flex-col gap-0.5">
          {SECTIONS.map(({ key, Icon }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`flex items-center gap-[11px] rounded-lg px-2.5 py-[7px] text-[13.5px] transition-colors ${
                active === key
                  ? 'bg-black/[0.055] font-medium text-ink dark:bg-white/[0.08] dark:text-ink-d'
                  : 'text-muted hover:bg-black/[0.035] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.05] dark:hover:text-ink-d'
              }`}
            >
              <Icon width={16} height={16} className="shrink-0" />
              {key}
            </button>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="border-b border-hair px-8 py-5 dark:border-hair-d">
          <h1 className="text-[20px] font-semibold tracking-[-0.01em]">Settings</h1>
          <p className="mt-0.5 text-[13px] text-muted dark:text-muted-d">Manage your settings</p>
        </div>

        {active === 'Playbooks' ? (
          <div className="px-8 py-6">
            {/* Sub tools */}
            <div className="flex items-center justify-between">
              <div className="relative">
                <IconSearch
                  width={14}
                  height={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-faint dark:text-muted-d"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search playbooks..."
                  className="w-[240px] rounded-lg border border-hair bg-white py-2 pl-9 pr-3 text-[13px] text-ink outline-none transition-colors placeholder:text-faint focus:border-ink/25 dark:border-hair-d dark:bg-[#1A1A1A] dark:text-ink-d dark:placeholder:text-muted-d"
                />
              </div>
              <button
                onClick={() => inputRef.current?.click()}
                className="flex items-center gap-1.5 rounded-lg border border-hair bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#1C1C1C] dark:text-ink-d dark:hover:bg-[#242424]"
              >
                <IconUpload width={15} height={15} />
                Upload files
              </button>
            </div>

            {/* Table */}
            <div className="mt-5">
              <div className="grid grid-cols-[1fr_150px_100px_180px_90px] border-b border-hair px-1 pb-2 text-[12px] font-medium text-muted dark:border-hair-d dark:text-muted-d">
                <span>File name</span>
                <span>Date modified</span>
                <span>Size</span>
                <span>Status</span>
                <span className="text-right">Actions</span>
              </div>
              <div className="bg-black/[0.02] px-1 py-1.5 text-[12px] font-medium text-muted dark:bg-white/[0.03] dark:text-muted-d">
                Published
              </div>
              {filtered.map((r, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_150px_100px_180px_90px] items-center border-b border-hair px-1 py-3 text-[13px] text-ink dark:border-hair-d dark:text-ink-d"
                >
                  <span className="truncate">{r.name}</span>
                  <span className="text-muted dark:text-muted-d">{r.modified}</span>
                  <span className="text-muted dark:text-muted-d">{r.size}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    <span className="text-muted dark:text-muted-d">{r.status}</span>
                  </span>
                  <span className="flex items-center justify-end gap-1">
                    <button className="rounded-md border border-hair px-2.5 py-1 text-[12.5px] font-medium text-ink transition-colors hover:bg-black/[0.03] dark:border-hair-d dark:text-ink-d dark:hover:bg-white/[0.06]">
                      View
                    </button>
                    <button
                      aria-label="More"
                      className="flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-black/[0.04] dark:text-muted-d dark:hover:bg-white/[0.06]"
                    >
                      <IconDots width={15} height={15} />
                    </button>
                  </span>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="px-1 py-8 text-center text-[13px] text-muted dark:text-muted-d">
                  No playbooks match “{query}”.
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="px-8 py-16 text-center text-[13.5px] text-muted dark:text-muted-d">
            {active} settings.
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) upload(e.target.files)
            e.target.value = ''
          }}
        />
      </main>
    </div>
  )
}
