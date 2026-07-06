import { useState } from 'react'
import { PageHeader, PageBody, Tag, Btn, Empty } from '../components/ui'
import { Icon } from '../components/icons'
import { UploadModal } from '../components/dialogs'
import { useAppData } from '../data/store'

export default function Library() {
  const { documents } = useAppData()
  const [uploading, setUploading] = useState(false)
  const [q, setQ] = useState('')
  const docs = documents.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <>
      <PageHeader
        title="Library"
        subtitle="Upload documents to ingest them into Jolly's secure, India-hosted vault."
        actions={<Btn onClick={() => setUploading(true)}><Icon name="upload" className="h-4 w-4" /> Upload</Btn>}
      />
      {uploading && <UploadModal onClose={() => setUploading(false)} />}

      <PageBody className="mx-auto max-w-5xl">
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-hair bg-white px-3 dark:border-hair-d dark:bg-card-d">
          <Icon name="search" className="h-4 w-4 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search documents…"
            className="w-full bg-transparent py-2 text-[13.5px] text-ink outline-none placeholder:text-faint dark:text-ink-d"
          />
        </div>

        {docs.length === 0 ? (
          <Empty title="No documents yet" hint="Upload a PDF to ingest it into your Library." />
        ) : (
          <div className="overflow-hidden rounded-xl border border-hair dark:border-hair-d">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-hair text-[11px] uppercase tracking-[0.1em] text-faint dark:border-hair-d">
                  <th className="px-4 py-2.5 font-medium">Name</th>
                  <th className="px-4 py-2.5 font-medium">Type</th>
                  <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Size</th>
                  <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Uploaded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hair dark:divide-hair-d">
                {docs.map((d) => (
                  <tr key={d.id} className="transition-colors hover:bg-paper/40 dark:hover:bg-white/[0.03]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Icon name={d.type === 'Folder' ? 'folder' : 'document'} className="h-[17px] w-[17px] text-faint" />
                        <span className="text-ink dark:text-ink-d">{d.name}</span>
                        {d.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted dark:text-muted-d">{d.type}</td>
                    <td className="hidden px-4 py-3 tabular-nums text-muted dark:text-muted-d sm:table-cell">{d.sizeKB ? `${(d.sizeKB / 1024).toFixed(1)} MB` : '—'}</td>
                    <td className="hidden px-4 py-3 tabular-nums text-muted dark:text-muted-d sm:table-cell">{d.uploadedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PageBody>
    </>
  )
}
