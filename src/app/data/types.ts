// Domain types for the Jolly product (Indian legal workspace).

export type Verdict = 'ok' | 'review' | 'risk'
export type MatterStage =
  | 'Pleadings'
  | 'Evidence'
  | 'Arguments'
  | 'Judgment Reserved'
  | 'Disposed'
  | 'Advisory'
  | 'Due Diligence'
  | 'Negotiation'

export interface Party {
  name: string
  role: string // e.g. "Petitioner", "Respondent No. 2", "Purchaser"
}

export interface Matter {
  id: string
  title: string
  clients: Party[]
  opposing: Party[]
  court: string // e.g. "Delhi High Court"
  bench?: string // e.g. "Hon'ble Ms. Justice R. Bhat"
  caseType?: string // e.g. "W.P.(C)", "CS(COMM)", "Advisory"
  caseNo?: string // e.g. "4521/2025"
  practiceArea: string
  stage: MatterStage
  nextHearing?: string // DD-MM-YYYY
  team: string[]
  docsCount: number
  updatedAt: string // DD-MM-YYYY
  summary: string
}

export interface Hearing {
  id: string
  matterId: string
  date: string // DD-MM-YYYY
  time?: string // e.g. "10:30 AM"
  court: string
  itemNo?: string
  purpose: string
  status: 'Upcoming' | 'Today' | 'Adjourned' | 'Completed'
}

export interface Document {
  id: string
  matterId?: string
  name: string
  type: 'PDF' | 'DOCX' | 'Folder' | 'Sheet'
  sizeKB?: number
  uploadedAt: string
  tags: string[]
}

export interface CaseLaw {
  id: string
  parties: string // "Vishaka v. State of Rajasthan"
  citation: string // "(1997) 6 SCC 241"
  court: 'Supreme Court of India' | string
  year: number
  judges: string[]
  practiceArea: string
  headnote: string
  held: string
  keyParas: { no: string; text: string }[]
  statutesReferred: string[]
  citedByCount: number
}

export interface Statute {
  id: string
  act: string // "Bharatiya Nyaya Sanhita, 2023"
  section: string // "§ 63"
  title: string
  text: string
  crossRefs: string[]
}

export interface Citation {
  kind: 'case' | 'statute' | 'document'
  ref: string // display text, e.g. "(1997) 6 SCC 241, ¶12"
  sourceId?: string // id into caseLaw / statutes / documents
  pinpoint?: string // "¶12" or "§ 17"
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  text: string
  citations?: Citation[]
  artifact?: Artifact
}

export interface Artifact {
  kind: 'draft' | 'table'
  title: string
  body?: string
  table?: { columns: string[]; rows: string[][] }
}

export interface Thread {
  id: string
  matterId?: string
  title: string
  updatedAt: string
  messages: Message[]
}

export interface TemplateField {
  name: string
  label: string
  placeholder?: string
  type?: 'text' | 'textarea' | 'date'
}

export interface Template {
  id: string
  name: string
  docType: string
  practiceArea: string
  description: string
  fields: TemplateField[]
  bodyTemplate: string // uses {{field}} tokens
}

export interface ReviewFinding {
  clause: string
  verdict: Verdict
  rationale: string
  suggestion?: string
  flag?: string // e.g. "Stamp Act", "GST", "Jurisdiction"
}

export interface Task {
  id: string
  matterId?: string
  title: string
  due: string // DD-MM-YYYY
  done: boolean
  priority: 'High' | 'Medium' | 'Low'
}

export interface UsageStat {
  product: string
  hoursSaved: number
  valueINR: number
  activeUsers: number
}

export interface ActivityItem {
  id: string
  who: string
  action: string
  target: string
  when: string // relative, e.g. "2h ago"
}
