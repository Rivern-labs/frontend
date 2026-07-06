import { useRef, useState, type DragEvent } from 'react'
import { ingestDocument } from '../lib/api'
import { IconPdf } from './icons'

interface Props {
  token: string
  onBack: () => void
  onToast: (kind: 'success' | 'error' | 'info', text: string) => void
}

interface Staged {
  file: File
  status: 'pending' | 'uploading' | 'done' | 'error'
  message?: string
}

export default function CreateKnowledgeBase({ token, onBack, onToast }: Props) {
  const [name, setName] = useState('Fraud Cases')
  const [dragging, setDragging] = useState(false)
  const [staged, setStaged] = useState<Staged[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  async function ingestFiles(files: FileList | File[]) {
    const list = Array.from(files).filter((f) => !f.type || f.type === 'application/pdf')
    if (list.length === 0) {
      onToast('error', 'Only PDF documents can be ingested.')
      return
    }
    const caseTitle = name.trim() || 'Untitled'
    for (const file of list) {
      setStaged((s) => [...s, { file, status: 'uploading' }])
      try {
        // caseTitle maps the collection/category name into the ingest payload;
        // court carries the KB context per the integration recipe.
        const res = await ingestDocument(token, file, 'Knowledge Base', caseTitle)
        setStaged((s) =>
          s.map((x) =>
            x.file === file
              ? { ...x, status: res.ok ? 'done' : 'error', message: res.message }
              : x,
          ),
        )
        onToast(res.ok ? 'success' : 'error', `${file.name}: ${res.message}`)
      } catch (e) {
        const message = e instanceof Error ? e.message : 'Upload failed'
        setStaged((s) => s.map((x) => (x.file === file ? { ...x, status: 'error', message } : x)))
        onToast('error', `${file.name}: ${message}`)
      }
    }
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files.length) ingestFiles(e.dataTransfer.files)
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Breadcrumb */}
      <div className="border-b border-hair px-8 py-5 dark:border-hair-d">
        <button
          onClick={onBack}
          className="mb-1 text-[12.5px] text-muted transition-colors hover:text-ink dark:text-muted-d dark:hover:text-ink-d"
        >
          Knowledge Base /
        </button>
        <h1 className="text-[22px] font-semibold tracking-[-0.01em] text-ink dark:text-ink-d">
          Create knowledge base
        </h1>
        <p className="mt-0.5 text-[13px] text-muted dark:text-muted-d">
          Distribute a repository of files to your organization.
        </p>
      </div>

      <div className="mx-auto max-w-[620px] px-8 py-7">
        {/* Info blockquote */}
        <p className="text-[13.5px] leading-relaxed text-muted dark:text-muted-d">
          A Knowledge base is a repository of files that can be shared with the entire
          organization. It allows you to organize and maintain relevant internal documents
          accessible across your team.
        </p>

        {/* Name */}
        <div className="mt-8">
          <label className="mb-2 block text-[13px] font-semibold text-ink dark:text-ink-d">
            Knowledge base name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-hair bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-faint focus:border-ink/25 dark:border-hair-d dark:bg-[#1A1A1A] dark:text-ink-d dark:focus:border-white/25"
          />
        </div>

        {/* Files */}
        <div className="mt-7">
          <label className="mb-2 block text-[13px] font-semibold text-ink dark:text-ink-d">
            Files <span className="font-normal text-muted dark:text-muted-d">(Optional)</span>
          </label>

          <div
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={`flex items-center justify-between rounded-xl border border-dashed px-5 py-6 transition-colors ${
              dragging
                ? 'border-ink/40 bg-black/[0.02] dark:border-white/40 dark:bg-white/[0.03]'
                : 'border-hair dark:border-hair-d'
            }`}
          >
            <div>
              <div className="text-[14px] font-semibold text-ink dark:text-ink-d">
                Drag and drop files here
              </div>
              <div className="mt-0.5 text-[13px] text-muted dark:text-muted-d">
                Choose from your computer
              </div>
            </div>
            <button
              onClick={() => inputRef.current?.click()}
              className="rounded-lg border border-hair bg-white px-3.5 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#242424] dark:text-ink-d dark:hover:bg-[#2A2A2A]"
            >
              Browse files
            </button>
          </div>

          {/* Staged list */}
          {staged.length > 0 && (
            <div className="mt-3 flex flex-col gap-1.5">
              {staged.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-hair bg-white px-3 py-2 dark:border-hair-d dark:bg-[#1A1A1A]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <IconPdf width={16} height={16} />
                    <span className="truncate text-[13px] text-ink dark:text-ink-d">
                      {s.file.name}
                    </span>
                  </div>
                  <span
                    className={`ml-3 shrink-0 text-[12px] ${
                      s.status === 'done'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : s.status === 'error'
                          ? 'text-red-500'
                          : 'text-muted dark:text-muted-d'
                    }`}
                  >
                    {s.status === 'uploading'
                      ? 'Uploading…'
                      : s.status === 'done'
                        ? 'Ingested'
                        : s.status === 'error'
                          ? 'Failed'
                          : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* OR separator */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-hair dark:bg-hair-d" />
            <span className="text-[11px] uppercase tracking-wide text-faint dark:text-muted-d">
              or
            </span>
            <div className="h-px flex-1 bg-hair dark:bg-hair-d" />
          </div>

          {/* Cloud import strips */}
          <div className="flex flex-col gap-2.5">
            <CloudStrip
              label="SharePoint (with OneDrive)"
              mark={<SharePointMark />}
              onClick={() => onToast('info', 'SharePoint import is not configured in this build.')}
            />
            <CloudStrip
              label="Google Drive"
              mark={<GoogleDriveMark />}
              onClick={() => onToast('info', 'Google Drive import is not configured in this build.')}
            />
          </div>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) ingestFiles(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}

function CloudStrip({
  label,
  mark,
  onClick,
}: {
  label: string
  mark: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-xl border border-hair bg-white px-4 py-3 text-[13.5px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#1A1A1A] dark:text-ink-d dark:hover:bg-[#222]"
    >
      {mark}
      {label}
    </button>
  )
}

function SharePointMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="5" fill="#036C70" />
      <circle cx="15.5" cy="12.5" r="4.5" fill="#1A9BA1" />
      <circle cx="11" cy="18" r="3.6" fill="#37C6D0" />
    </svg>
  )
}

function GoogleDriveMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#00832d" d="M17.5 6 6 26l6 10 11.5-20z" />
      <path fill="#2684fc" d="M30.5 6h-13l11.5 20h13z" />
      <path fill="#ffba00" d="m42 26-11.5 20H12l6-10z" transform="translate(-6 0)" />
      <path fill="#00ac47" d="M23.5 26 12 46h24z" />
      <path fill="#ffba00" d="M36 26H23.5L36 46l6-10z" />
      <path fill="#ff4131" d="M30.5 6h-13L30 26h12.5z" opacity="0" />
    </svg>
  )
}
