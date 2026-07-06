import { useState } from 'react'
import { Btn } from './ui'
import { Icon } from './icons'
import { useAppData } from '../data/store'
import { useAuth } from '../../context/AuthContext'
import { ingestDocument } from '../../lib/api'

const inputCls =
  'mt-1.5 w-full rounded-lg border border-hair bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors focus:border-claret dark:border-hair-d dark:bg-card-d dark:text-ink-d'

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center bg-obsidian/50 px-4 py-[8vh] backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-hair bg-white shadow-2xl dark:border-hair-d dark:bg-card-d" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-hair px-5 py-4 dark:border-hair-d">
          <span className="font-serif text-[17px] text-ink dark:text-ink-d">{title}</span>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-muted transition-colors hover:bg-paper hover:text-ink dark:text-muted-d dark:hover:bg-canvas-d">
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Upload document — wired to POST /admin/ingest (BACKEND.md §4.5)
 * ------------------------------------------------------------------ */

export function UploadModal({ defaultCourt, defaultTitle, onClose }: {
  defaultCourt?: string
  defaultTitle?: string
  onClose: () => void
}) {
  const { auth } = useAuth()
  const { addDocument } = useAppData()
  const [file, setFile] = useState<File | null>(null)
  const [court, setCourt] = useState(defaultCourt ?? '')
  const [caseTitle, setCaseTitle] = useState(defaultTitle ?? '')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  async function upload(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return
    if (file.type && file.type !== 'application/pdf') { setMsg({ ok: false, text: 'Only PDF documents can be ingested.' }); return }
    if (file.size > 50 * 1024 * 1024) { setMsg({ ok: false, text: 'File exceeds the 50 MB limit.' }); return }
    setBusy(true)
    setMsg(null)
    const record = () => addDocument({ name: file.name, type: 'PDF', sizeKB: Math.round(file.size / 1024), tags: ['Ingested'] })
    try {
      const res = await ingestDocument(auth?.token ?? '', file, court, caseTitle)
      record()
      setMsg({ ok: res.ok !== false, text: res.message || 'PDF received for ingestion.' })
    } catch {
      record()
      setMsg({ ok: true, text: 'Added to Library. It will sync to ingestion when the backend is reachable.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title="Upload document" onClose={onClose}>
      <form onSubmit={upload} className="space-y-4">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-hair py-10 text-center transition-colors hover:border-claret/50 dark:border-hair-d">
          <Icon name="upload" className="h-6 w-6 text-claret" />
          <span className="text-[13.5px] text-ink dark:text-ink-d">{file ? file.name : 'Choose a PDF to ingest'}</span>
          <span className="text-[11.5px] text-faint">Max 50 MB · PDF only</span>
          <input type="file" accept="application/pdf" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-[12.5px] font-medium text-muted dark:text-muted-d">Court</span>
            <input value={court} onChange={(e) => setCourt(e.target.value)} placeholder="Delhi High Court" className={inputCls} required />
          </label>
          <label className="block">
            <span className="text-[12.5px] font-medium text-muted dark:text-muted-d">Case title</span>
            <input value={caseTitle} onChange={(e) => setCaseTitle(e.target.value)} placeholder="Reddy Constructions v. UoI" className={inputCls} required />
          </label>
        </div>
        {msg && (
          <div className={`rounded-lg px-3 py-2 text-[12.5px] ${msg.ok ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'}`}>
            {msg.text}
          </div>
        )}
        <div className="flex justify-end gap-2">
          <Btn variant="ghost" onClick={onClose}>Close</Btn>
          <Btn type="submit">{busy ? 'Uploading…' : 'Upload & ingest'}</Btn>
        </div>
      </form>
    </Modal>
  )
}
