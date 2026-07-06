import {
  IconAssistant,
  IconHelp,
  IconHistory,
  IconKnowledge,
  IconLibrary,
  IconSearch,
  IconSettings,
  IconSidebar,
  IconSpaces,
  IconWorkflows,
} from './icons'
import ThemeToggle from './ThemeToggle'

export type NavKey =
  | 'assistant'
  | 'spaces'
  | 'workflows'
  | 'knowledge'
  | 'library'
  | 'history'
  | 'settings'

const NAV: { key: NavKey; label: string; Icon: typeof IconAssistant }[] = [
  { key: 'assistant', label: 'Assistant', Icon: IconAssistant },
  { key: 'spaces', label: 'Spaces', Icon: IconSpaces },
  { key: 'workflows', label: 'Workflows', Icon: IconWorkflows },
  { key: 'knowledge', label: 'Knowledge Base', Icon: IconKnowledge },
  { key: 'library', label: 'Library', Icon: IconLibrary },
]

interface Props {
  active: NavKey
  onNavigate: (key: NavKey) => void
  onNewChat: () => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export default function Sidebar({
  active,
  onNavigate,
  onNewChat,
  collapsed,
  onToggleCollapse,
}: Props) {
  if (collapsed) {
    return (
      <aside className="flex w-[56px] flex-col items-center border-r border-hair bg-sidebar py-3 dark:border-hair-d dark:bg-sidebar-d">
        <button
          onClick={onToggleCollapse}
          aria-label="Expand sidebar"
          className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06]"
        >
          <IconSidebar />
        </button>
        <div className="flex flex-1 flex-col items-center gap-1">
          {NAV.map(({ key, Icon, label }) => (
            <button
              key={key}
              title={label}
              onClick={() => onNavigate(key)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                active === key
                  ? 'bg-black/[0.06] text-ink dark:bg-white/[0.08] dark:text-ink-d'
                  : 'text-muted hover:bg-black/[0.04] dark:text-muted-d dark:hover:bg-white/[0.06]'
              }`}
            >
              <Icon width={18} height={18} />
            </button>
          ))}
        </div>
        <ThemeToggle compact />
      </aside>
    )
  }

  return (
    <aside className="flex w-[236px] shrink-0 flex-col border-r border-hair bg-sidebar dark:border-hair-d dark:bg-sidebar-d">
      {/* Workspace header */}
      <div className="px-3 pt-3">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[#2A2A2A] text-[10px] font-semibold tracking-tight text-white dark:bg-[#3A3A3A]">
              WL
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              aria-label="Search"
              className="flex h-7 w-7 items-center justify-center rounded-md text-faint hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06]"
            >
              <IconSearch width={15} height={15} />
            </button>
            <button
              aria-label="Collapse sidebar"
              onClick={onToggleCollapse}
              className="flex h-7 w-7 items-center justify-center rounded-md text-faint hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06]"
            >
              <IconSidebar width={15} height={15} />
            </button>
          </div>
        </div>
        <div className="mt-2 px-1 text-[13.5px] font-medium text-ink dark:text-ink-d">
          Whitford Lane
        </div>
      </div>

      {/* Create CTA */}
      <div className="px-3 pt-4">
        <button
          onClick={onNewChat}
          className="w-full rounded-lg border border-hair bg-white py-[9px] text-[13px] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#1E1E1E] dark:text-ink-d dark:hover:bg-[#242424]"
        >
          Create
        </button>
      </div>

      {/* Primary nav */}
      <nav className="mt-3 flex flex-col gap-0.5 px-3">
        {NAV.map(({ key, label, Icon }) => (
          <NavItem
            key={key}
            label={label}
            Icon={Icon}
            active={active === key}
            onClick={() => onNavigate(key)}
          />
        ))}
      </nav>

      <div className="flex-1" />

      {/* Bottom tray: History, Settings + theme toggle, Help */}
      <div className="flex flex-col gap-0.5 px-3 pb-4">
        <NavItem
          label="History"
          Icon={IconHistory}
          active={active === 'history'}
          onClick={() => onNavigate('history')}
        />
        <NavItem
          label="Settings"
          Icon={IconSettings}
          active={active === 'settings'}
          onClick={() => onNavigate('settings')}
          trailing={<ThemeToggle compact />}
        />
        <NavItem label="Help" Icon={IconHelp} onClick={() => {}} />
      </div>
    </aside>
  )
}

function NavItem({
  label,
  Icon,
  active,
  onClick,
  trailing,
}: {
  label: string
  Icon: typeof IconAssistant
  active?: boolean
  onClick: () => void
  trailing?: React.ReactNode
}) {
  return (
    <div className="group flex items-center">
      <button
        onClick={onClick}
        className={`flex flex-1 items-center gap-[11px] rounded-lg px-2.5 py-[7px] text-[13.5px] transition-colors ${
          active
            ? 'bg-black/[0.055] font-medium text-ink dark:bg-white/[0.08] dark:text-ink-d'
            : 'text-muted hover:bg-black/[0.035] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.05] dark:hover:text-ink-d'
        }`}
      >
        <Icon width={17} height={17} className="shrink-0" />
        <span className="truncate">{label}</span>
      </button>
      {trailing}
    </div>
  )
}
