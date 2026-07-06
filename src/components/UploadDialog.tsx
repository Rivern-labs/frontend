import { useEffect, useState, type FormEvent } from 'react'
import { IconPdf } from './icons'

interface Props {
  file: File
  busy: boolean
  onCancel: () => void
  onConfirm: (court: string, caseTitle: string) => void
}

/**
 * Collects the `court` and `caseTitle` metadata required by POST /admin/ingest
 * before uploading a PDF. caseTitle defaults to the filename (sans extension).
 */
export default function UploadDialog({ file, busy, onCancel, onConfirm }: Props) {
  const [court, setCourt] = useState('')
  const [caseTitle, setCaseTitle] = useState(file.name.replace(/\.pdf$/i, ''))

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !busy) onCancel()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [busy, onCancel])

  const valid = court.trim().length > 0 && caseTitle.trim().length > 0
  const sizeMb = (file.size / (1024 * 1024)).toFixed(1)

  function submit(e: FormEvent) {
    e.preventDefault()
    if (valid && !busy) onConfirm(court.trim(), caseTitle.trim())
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 px-6 backdrop-blur-[2px] dark:bg-black/50">
      <form
        onSubmit={submit}
        className="w-full max-w-[420px] animate-pop-in rounded-2xl border border-hair bg-white p-5 shadow-pop dark:border-hair-d dark:bg-[#1B1B1B] dark:shadow-pop-d"
      >
        <h2 className="text-[15px] font-semibold text-ink dark:text-ink-d">
          Upload document
        </h2>
        <p className="mt-0.5 text-[12.5px] text-muted dark:text-muted-d">
          Add case details before ingesting this PDF.
        </p>

        {/* File chip */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-hair bg-card px-3.5 py-2.5 dark:border-hair-d dark:bg-[#141414]">
          <div className="flex min-w-0 items-center gap-2.5">
            <IconPdf width={18} height={18} />
            <span className="truncate text-[13.5px] text-ink dark:text-ink-d">
              {file.name}
            </span>
          </div>
          <span className="ml-3 shrink-0 text-[11.5px] text-faint dark:text-muted-d">
            {sizeMb} MB
          </span>
        </div>

        <Field
          label="Case title"
          value={caseTitle}
          onChange={setCaseTitle}
          placeholder="Acme Corp v. Sterling Group"
        />
        <Field
          label="Court"
          value={court}
          onChange={setCourt}
          placeholder="Supreme Court of India"
        />

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-lg px-3.5 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-black/[0.04] disabled:opacity-50 dark:text-muted-d dark:hover:bg-white/[0.06]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!valid || busy}
            className="rounded-lg bg-ink px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-white dark:text-ink"
          >
            {busy ? 'Uploading…' : 'Upload'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <label className="mt-3.5 block">
      <span className="mb-1.5 block text-[12px] font-medium text-muted dark:text-muted-d">
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="w-full rounded-lg border border-hair bg-canvas px-3 py-[9px] text-[13.5px] text-ink outline-none transition-colors placeholder:text-faint focus:border-ink/30 dark:border-hair-d dark:bg-[#141414] dark:text-ink-d dark:placeholder:text-muted-d dark:focus:border-white/30"
      />
    </label>
  )
}
