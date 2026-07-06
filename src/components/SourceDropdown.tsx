import { useEffect, useRef } from 'react'
import { Flag, FLAG_COUNTRIES } from './flags'

interface Props {
  onClose: () => void
  onSelect: (country: string) => void
}

/**
 * Floating source-filter panel (State 3). Renders a vertical, scrollable list of
 * jurisdictions, each row: flag graphic + country name.
 */
export default function SourceDropdown({ onClose, onSelect }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute left-0 top-[calc(100%+6px)] z-30 max-h-[300px] w-[248px] animate-pop-in overflow-y-auto rounded-xl border border-hair bg-white py-1.5 shadow-pop dark:border-hair-d dark:bg-[#1E1E1E] dark:shadow-pop-d"
      role="listbox"
    >
      {FLAG_COUNTRIES.map((country) => (
        <button
          key={country}
          onClick={() => {
            onSelect(country)
            onClose()
          }}
          className="flex w-full items-center gap-3 px-3.5 py-2 text-left text-[14px] text-ink transition-colors hover:bg-black/[0.045] dark:text-ink-d dark:hover:bg-white/[0.06]"
          role="option"
        >
          <Flag country={country} />
          <span>{country}</span>
        </button>
      ))}
    </div>
  )
}
