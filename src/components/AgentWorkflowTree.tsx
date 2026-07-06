import type { ReactNode } from 'react'
import {
  IconChevronDown,
  IconNodeDot,
  IconPdf,
  IconSearch,
  IconSpinner,
  IconSquareDots,
  IconTarget,
} from './icons'

export type StreamStatus = 'working' | 'done' | 'error'

interface Props {
  query: string
  fileName?: string | null
  streamedText: string
  status: StreamStatus
  error?: string | null
}

/** Demonstrative keyword tokens + web sources matching the reference design. */
const TERMS = ['breach', 'damages', 'notice', 'performance', 'obligations', 'liability']

const SOURCES: { label: string; kind: 'brand' | 'gov' | 'news' | 'finance' }[] = [
  { label: 'Acme Corp', kind: 'brand' },
  { label: 'Acme Corp Legal & Compliance', kind: 'brand' },
  { label: 'Acme Corp Product Overview', kind: 'brand' },
  { label: 'Sterling Group', kind: 'gov' },
  { label: 'Sterling Group Investments', kind: 'finance' },
  { label: 'Sterling Group News', kind: 'finance' },
  { label: 'Law360', kind: 'news' },
  { label: 'Reuters Legal News', kind: 'news' },
  { label: 'Payments Dive', kind: 'finance' },
  { label: 'FX Markets', kind: 'finance' },
  { label: 'BIS Publications', kind: 'gov' },
  { label: 'Mondaq Legal Analysis', kind: 'news' },
]

const SOURCE_TINT: Record<string, string> = {
  brand: 'bg-[#1F2937]',
  gov: 'bg-[#7C3AED]',
  news: 'bg-[#DC2626]',
  finance: 'bg-[#0891B2]',
}

export default function AgentWorkflowTree({
  query,
  fileName,
  streamedText,
  status,
  error,
}: Props) {
  const working = status === 'working'

  return (
    <div className="mx-auto w-full max-w-[720px] animate-fade-in px-1 py-6">
      {/* Status header */}
      <button className="mb-5 flex items-center gap-1.5 text-[14px] font-medium text-ink dark:text-ink-d">
        {working ? (
          <>
            <IconSpinner width={15} height={15} className="text-muted dark:text-muted-d" />
            Working…
          </>
        ) : status === 'error' ? (
          <span className="text-red-500">Stopped</span>
        ) : (
          'Completed'
        )}
        <IconChevronDown className="opacity-60" />
      </button>

      <div className="flex flex-col">
        {/* Assessing query */}
        <Node icon={<IconNodeDot className="text-muted dark:text-muted-d" />} title="Assessing query">
          <Para>
            I will analyze the facts and documents related to your request
            {query.trim() ? ` — “${shortSubject(query)}” — ` : ' '}
            to identify the strongest pieces of evidence supporting my client's position. I'll
            examine key facts, review attached documents for favorable evidence, and evaluate
            potential defenses and weaknesses in the opposing party's claims.
          </Para>
        </Node>

        {/* Reviewing attached file */}
        {fileName && (
          <Node
            icon={<IconPdf width={15} height={15} />}
            title="Reviewing attached file"
          >
            <div className="mt-1 flex items-center justify-between rounded-xl border border-hair bg-white px-3.5 py-3 dark:border-hair-d dark:bg-[#1C1C1C]">
              <div className="flex items-center gap-2.5">
                <IconPdf width={18} height={18} />
                <span className="text-[13.5px] text-ink dark:text-ink-d">{fileName}</span>
              </div>
              <span className="text-[11px] font-semibold tracking-wide text-faint dark:text-muted-d">
                PDF
              </span>
            </div>
          </Node>
        )}

        {/* Checking for terms */}
        <Node
          icon={<IconSquareDots className="text-muted dark:text-muted-d" />}
          title="Checking for terms in attached file"
        >
          <div className="mt-1.5 flex flex-wrap gap-2">
            {TERMS.map((t) => (
              <span
                key={t}
                className="flex items-center gap-1.5 rounded-full border border-hair bg-white px-2.5 py-1 text-[12.5px] text-ink dark:border-hair-d dark:bg-[#1C1C1C] dark:text-ink-d"
              >
                <IconSearch width={12} height={12} className="text-faint dark:text-muted-d" />
                {t}
              </span>
            ))}
          </div>
        </Node>

        {/* Searching the web */}
        <Node
          icon={<IconTarget className="text-muted dark:text-muted-d" />}
          title="Searching the web for relevant information"
        >
          <div className="mt-1.5 flex flex-wrap gap-2">
            {SOURCES.map((s) => (
              <span
                key={s.label}
                className="flex items-center gap-1.5 rounded-md border border-hair bg-white px-2 py-1 text-[12px] text-ink dark:border-hair-d dark:bg-[#1C1C1C] dark:text-ink-d"
              >
                <span
                  className={`flex h-[13px] w-[13px] items-center justify-center rounded-[3px] text-[7px] font-bold text-white ${SOURCE_TINT[s.kind]}`}
                >
                  {s.label[0]}
                </span>
                {s.label}
              </span>
            ))}
          </div>
        </Node>

        {/* Evaluating evidence strength */}
        <Node
          icon={<IconNodeDot className="text-muted dark:text-muted-d" />}
          title="Evaluating evidence strength"
        >
          <Para>
            I have reviewed the complaint and completed web research on the relevant parties.
            I'll now evaluate the strength of each piece of evidence, consider how well it
            supports the legal claims, and identify any gaps or areas where additional evidence
            may be needed.
          </Para>
        </Node>

        {/* Live streamed response / preparing */}
        <Node
          icon={
            working ? (
              <IconSpinner width={15} height={15} className="text-muted dark:text-muted-d" />
            ) : (
              <IconNodeDot className="text-muted dark:text-muted-d" />
            )
          }
          title={working && !streamedText ? 'Preparing response clarity' : 'Response'}
          last
        >
          {error ? (
            <div className="mt-1 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[13px] text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
              {error}
            </div>
          ) : streamedText ? (
            <Para>
              {streamedText}
              {working && <span className="ml-0.5 inline-block h-[15px] w-[2px] translate-y-[2px] animate-pulse bg-ink dark:bg-ink-d" />}
            </Para>
          ) : (
            !working && (
              <Para>The assistant has finished processing your request.</Para>
            )
          )}
        </Node>
      </div>
    </div>
  )
}

function Node({
  icon,
  title,
  children,
  last,
}: {
  icon: ReactNode
  title: string
  children?: ReactNode
  last?: boolean
}) {
  return (
    <div className="relative flex gap-3 pb-5">
      {/* timeline trace */}
      {!last && (
        <span className="absolute left-[7px] top-6 h-[calc(100%-1rem)] w-px bg-hair dark:bg-hair-d" />
      )}
      <span className="relative z-10 mt-0.5 flex h-[15px] w-[15px] shrink-0 items-center justify-center">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-medium text-ink dark:text-ink-d">{title}</div>
        {children}
      </div>
    </div>
  )
}

function Para({ children }: { children: ReactNode }) {
  return (
    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted dark:text-muted-d">
      {children}
    </p>
  )
}

function shortSubject(query: string): string {
  const q = query.trim()
  if (!q) return 'matter'
  return q.length > 60 ? q.slice(0, 60).trim() + '…' : q
}
