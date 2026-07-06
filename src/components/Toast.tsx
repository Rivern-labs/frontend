interface Props {
  kind: 'success' | 'error' | 'info'
  text: string
}

const DOT: Record<Props['kind'], string> = {
  success: 'bg-emerald-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
}

export default function Toast({ kind, text }: Props) {
  return (
    <div className="pointer-events-auto flex max-w-[320px] animate-pop-in items-start gap-2.5 rounded-xl border border-hair bg-white px-3.5 py-2.5 shadow-pop dark:border-hair-d dark:bg-[#1E1E1E] dark:shadow-pop-d">
      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${DOT[kind]}`} />
      <span className="text-[13px] leading-snug text-ink dark:text-ink-d">{text}</span>
    </div>
  )
}
