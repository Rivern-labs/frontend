export interface AuthResponse {
  token: string | null
  userId: string | null
  email: string | null
  error?: string | null
}

export interface AuthState {
  token: string
  userId: string
  email: string
}

/** UI-level view state for the main canvas. */
export type ViewState = 'dashboard' | 'streaming'

/** A single node in the agent workflow execution tree (State 2). */
export type WorkflowNodeKind =
  | 'text'
  | 'file'
  | 'terms'
  | 'sources'
  | 'pending'

export interface WorkflowNode {
  id: string
  kind: WorkflowNodeKind
  title: string
  /** For 'text' nodes: streamed body text. */
  body?: string
  /** For 'file' nodes. */
  file?: { name: string; ext: string }
  /** For 'terms' nodes. */
  terms?: string[]
  /** For 'sources' nodes. */
  sources?: { label: string; kind: 'brand' | 'gov' | 'news' | 'finance' }[]
  done?: boolean
}
