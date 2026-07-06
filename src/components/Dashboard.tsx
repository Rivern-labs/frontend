import { IconBook, IconDraft, IconTable } from './icons'
import PromptInput from './PromptInput'
import IntegrationsTray from './IntegrationsTray'
import RecentActivity from './RecentActivity'

interface Props {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  onFilePick: (file: File) => void
  disabled?: boolean
}

export default function Dashboard({
  value,
  onChange,
  onSubmit,
  onFilePick,
  disabled,
}: Props) {
  return (
    <div className="relative flex h-full flex-col overflow-y-auto">
      {/* Top-right header */}
      <div className="flex justify-end px-8 pt-5">
        <button className="flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-ink dark:text-muted-d dark:hover:text-ink-d">
          <IconBook width={15} height={15} />
          Shared with you
        </button>
      </div>

      {/* Hero + input */}
      <div className="flex flex-col items-center px-6 pt-[6vh]">
        <img
          src="/jolly.svg"
          alt="Jolly"
          className="mb-3 h-9 w-9 opacity-90 dark:invert"
        />
        <h1 className="font-serif text-[42px] font-medium leading-none tracking-[-0.015em] text-ink dark:text-ink-d">
          Jolly
        </h1>

        <div className="mt-5 flex items-center gap-2.5">
          <HeroPill icon={<IconDraft width={15} height={15} />} label="Draft document" />
          <HeroPill icon={<IconTable width={15} height={15} />} label="Review table" />
        </div>

        <div className="mt-9 w-full max-w-[640px]">
          <PromptInput
            value={value}
            onChange={onChange}
            onSubmit={onSubmit}
            onFilePick={onFilePick}
            disabled={disabled}
          />
          <IntegrationsTray />
        </div>
      </div>

      {/* Recent */}
      <div className="mt-auto px-6 pb-10 pt-24">
        <RecentActivity />
      </div>
    </div>
  )
}

function HeroPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center gap-1.5 rounded-full border border-hair bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#1C1C1C] dark:text-ink-d dark:hover:bg-[#242424]">
      <span className="text-muted dark:text-muted-d">{icon}</span>
      {label}
    </button>
  )
}
