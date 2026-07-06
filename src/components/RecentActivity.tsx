import { IconChat, IconDoc, IconMail, IconTable } from './icons'

interface RecentItem {
  id: string
  title: string
  time: string
  icon: React.ReactNode
  faded?: boolean
}

const ITEMS: RecentItem[] = [
  { id: '1', title: 'Analyze change of provisions for acquisitions', time: 'Today', icon: <IconTable width={16} height={16} /> },
  { id: '2', title: 'Compare SLAs for cloud documents', time: 'Today', icon: <IconChat width={16} height={16} /> },
  { id: '3', title: 'Email to client for provisions', time: 'Yesterday', icon: <IconMail width={16} height={16} /> },
  { id: '4', title: 'Legal Insights on Acquisition Provisions', time: 'Yesterday', icon: <IconDoc width={16} height={16} />, faded: true },
]

export default function RecentActivity() {
  return (
    <div className="mx-auto w-full max-w-[640px]">
      <h2 className="mb-1 px-1 text-[12px] font-medium text-faint dark:text-muted-d">
        Recent
      </h2>
      <div className="flex flex-col">
        {ITEMS.map((it) => (
          <button
            key={it.id}
            className={`group flex items-center justify-between rounded-lg px-1 py-2.5 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.04] ${
              it.faded ? 'opacity-40' : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-muted dark:text-muted-d">{it.icon}</span>
              <span className="truncate text-[13.5px] text-ink dark:text-ink-d">
                {it.title}
              </span>
            </div>
            <span className="ml-4 shrink-0 text-[12.5px] text-faint dark:text-muted-d">
              {it.time}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
