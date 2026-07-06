import { IconKnowledge, IconPlus } from './icons'

const ITEMS: { label: string; mark: React.ReactNode }[] = [
  {
    label: 'Knowledge Base',
    mark: <IconKnowledge width={15} height={15} className="text-muted dark:text-muted-d" />,
  },
  {
    label: 'EDGAR',
    mark: (
      <span className="flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#4A6FA5] text-[8px] font-bold text-[#4A6FA5]">
        E
      </span>
    ),
  },
  {
    label: 'Ask LexisNexis®',
    mark: <span className="h-2.5 w-2.5 rounded-full bg-[#C8102E]" />,
  },
  {
    label: 'iManage',
    mark: <span className="h-2.5 w-2.5 rounded-full bg-[#2D6CDF]" />,
  },
]

export default function IntegrationsTray() {
  return (
    <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
      {ITEMS.map(({ label, mark }) => (
        <button
          key={label}
          className="flex items-center gap-2 rounded-full border border-hair bg-white px-3 py-[7px] text-[12.5px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#1C1C1C] dark:text-ink-d dark:hover:bg-[#242424]"
        >
          {mark}
          <span>{label}</span>
          <IconPlus width={13} height={13} className="text-faint dark:text-muted-d" />
        </button>
      ))}
    </div>
  )
}
