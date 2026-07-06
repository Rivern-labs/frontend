import { createContext, useContext, useState, type ReactNode } from 'react'
import { DOCUMENTS } from './mock'
import type { Document } from './types'

/* ------------------------------------------------------------------ *
 * In-session store for the Library. Seeds from sample documents;
 * documents ingested via POST /admin/ingest (BACKEND.md §4.5) are added
 * at runtime and persist while the app is open.
 * ------------------------------------------------------------------ */

interface AppData {
  documents: Document[]
  addDocument: (d: Omit<Document, 'id' | 'uploadedAt'>) => Document
}

const Ctx = createContext<AppData | null>(null)

function today(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<Document[]>(DOCUMENTS)

  function addDocument(input: Omit<Document, 'id' | 'uploadedAt'>): Document {
    const d: Document = { ...input, id: `d${Date.now()}`, uploadedAt: today() }
    setDocuments((cur) => [d, ...cur])
    return d
  }

  return <Ctx.Provider value={{ documents, addDocument }}>{children}</Ctx.Provider>
}

export function useAppData(): AppData {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAppData must be used within AppDataProvider')
  return c
}
