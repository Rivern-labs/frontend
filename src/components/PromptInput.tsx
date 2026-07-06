import { useRef, useState, type KeyboardEvent } from 'react'
import {
  IconChevronDown,
  IconGrid,
  IconImprove,
  IconMic,
  IconPaperclip,
  IconSliders,
  IconSources,
  IconArrowRight,
} from './icons'
import SourceDropdown from './SourceDropdown'

interface Props {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  onFilePick: (file: File) => void
  disabled?: boolean
}

export default function PromptInput({
  value,
  onChange,
  onSubmit,
  onFilePick,
  disabled,
}: Props) {
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const [jurisdiction, setJurisdiction] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const hasText = value.trim().length > 0

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (hasText && !disabled) onSubmit()
    }
  }

  return (
    <div className="w-full">
      {/* Context tags row */}
      <div className="mb-2 flex items-center justify-between px-1.5">
        <button className="flex items-center gap-1 text-[13px] text-muted transition-colors hover:text-ink dark:text-muted-d dark:hover:text-ink-d">
          Client matter <IconChevronDown className="mt-px opacity-70" />
        </button>
        <button className="flex items-center gap-1 text-[13px] text-muted transition-colors hover:text-ink dark:text-muted-d dark:hover:text-ink-d">
          Prompts <IconChevronDown className="mt-px opacity-70" />
        </button>
      </div>

      {/* Textarea card */}
      <div className="rounded-2xl border border-hair bg-card px-4 pb-2.5 pt-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors focus-within:border-ink/15 dark:border-hair-d dark:bg-card-d dark:focus-within:border-white/20">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          rows={hasText ? 3 : 1}
          placeholder="Ask Jolly anything. Type @ to add sources."
          className="block w-full bg-transparent text-[15px] leading-relaxed text-ink outline-none placeholder:text-faint dark:text-ink-d dark:placeholder:text-muted-d"
          style={{ minHeight: hasText ? 72 : 26 }}
        />

        {/* Bottom bar */}
        <div className="mt-2 flex items-center justify-between">
          <div className="relative flex items-center gap-1">
            <TriggerBtn
              icon={<IconPaperclip width={16} height={16} />}
              label="Files"
              onClick={() => fileRef.current?.click()}
            />
            <TriggerBtn
              icon={<IconSources width={16} height={16} />}
              label="Sources"
              active={sourcesOpen}
              onClick={() => setSourcesOpen((v) => !v)}
            />
            {hasText && (
              <TriggerBtn
                icon={<IconImprove width={16} height={16} />}
                label="Improve"
              />
            )}
            {sourcesOpen && (
              <SourceDropdown
                onClose={() => setSourcesOpen(false)}
                onSelect={setJurisdiction}
              />
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {jurisdiction && (
              <span className="mr-1 hidden text-[12px] text-muted sm:inline dark:text-muted-d">
                {jurisdiction}
              </span>
            )}
            <UtilBtn icon={<IconGrid width={17} height={17} />} label="Layout" />
            <UtilBtn icon={<IconSliders width={17} height={17} />} label="Tune" />
            {hasText ? (
              <button
                onClick={() => !disabled && onSubmit()}
                disabled={disabled}
                aria-label="Send"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-white dark:text-ink"
              >
                <IconArrowRight width={18} height={18} />
              </button>
            ) : (
              <>
                <span className="mx-0.5 h-4 w-px bg-hair dark:bg-hair-d" />
                <UtilBtn icon={<IconMic width={17} height={17} />} label="Voice" />
              </>
            )}
          </div>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) onFilePick(f)
          e.target.value = ''
        }}
      />
    </div>
  )
}

function TriggerBtn({
  icon,
  label,
  onClick,
  active,
}: {
  icon: React.ReactNode
  label: string
  onClick?: () => void
  active?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors ${
        active
          ? 'bg-black/[0.06] text-ink dark:bg-white/[0.08] dark:text-ink-d'
          : 'text-muted hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06] dark:hover:text-ink-d'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}

function UtilBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      aria-label={label}
      title={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06] dark:hover:text-ink-d"
    >
      {icon}
    </button>
  )
}
