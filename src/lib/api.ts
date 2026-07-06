import type { AuthResponse } from './types'

const AUTH_BASE = import.meta.env.VITE_AUTH_BASE ?? 'http://localhost:8081'
const ADMIN_BASE = import.meta.env.VITE_ADMIN_BASE ?? 'http://localhost:8080'
const CHAT_BASE = import.meta.env.VITE_CHAT_BASE ?? 'http://localhost:8085'
const WS_BASE = import.meta.env.VITE_WS_BASE ?? 'ws://localhost:8085'

const DEV_MOCK = import.meta.env.VITE_DEV_MOCK === 'true'

/** Dummy demo credentials used when VITE_DEV_MOCK=true. */
export const DEMO_CREDENTIALS = { email: 'demo@jolly.ai', password: 'demo1234' }

const TOKEN_KEY = 'jolly.auth'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/* ----------------------------- token storage ---------------------------- */

export function loadAuth(): { token: string; userId: string; email: string } | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.token) return null
    return parsed
  } catch {
    return null
  }
}

export function saveAuth(auth: { token: string; userId: string; email: string }) {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(auth))
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY)
}

/**
 * Global 401 handler. Registered by AuthContext so any fetch that sees a 401
 * can force the app back to the sign-in screen (per BACKEND.md §6: no refresh).
 */
let onUnauthorized: (() => void) | null = null
export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn
}
function handle401() {
  clearAuth()
  onUnauthorized?.()
}

/* -------------------------------- auth ---------------------------------- */

export async function signIn(email: string, password: string): Promise<AuthResponse> {
  if (DEV_MOCK) {
    await wait(350)
    if (
      email.trim().toLowerCase() !== DEMO_CREDENTIALS.email ||
      password !== DEMO_CREDENTIALS.password
    ) {
      throw new Error('Invalid email or password')
    }
    return { token: mockToken(), userId: 'demo-user-0001', email: DEMO_CREDENTIALS.email }
  }
  const r = await fetch(`${AUTH_BASE}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const body = (await r.json()) as AuthResponse
  if (!r.ok) throw new Error(body?.error || 'Sign in failed')
  return body
}

export async function signUp(
  username: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  if (DEV_MOCK) {
    await wait(350)
    return { token: mockToken(), userId: 'demo-user-0001', email }
  }
  const r = await fetch(`${AUTH_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  })
  const body = (await r.json()) as AuthResponse
  if (!r.ok) throw new Error(body?.error || 'Sign up failed')
  return body
}

/** Kick off Google OAuth by navigating the browser to the auth service. */
export function googleOAuthUrl(): string {
  return `${AUTH_BASE}/auth/oauth2/google`
}

/* ------------------------------ ingestion ------------------------------- */

export interface IngestResult {
  ok: boolean
  message: string
}

/**
 * Upload a PDF to the admin ingestion pipeline.
 * BACKEND.md §4.5: the "invalid file type" case returns HTTP 200 with a text
 * body, so the frontend must treat the returned text as the real status.
 */
export async function ingestDocument(
  token: string,
  file: File,
  court: string,
  caseTitle: string,
): Promise<IngestResult> {
  if (DEV_MOCK) {
    await wait(700)
    if (!file || file.size === 0) return { ok: false, message: 'No PDF file provided' }
    return { ok: true, message: 'PDF received for ingestion' }
  }
  const fd = new FormData()
  fd.append('file', file)
  fd.append('court', court)
  fd.append('caseTitle', caseTitle)

  const r = await fetch(`${ADMIN_BASE}/admin/ingest`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: fd,
  })

  if (r.status === 401) {
    handle401()
    throw new Error('Session expired. Please sign in again.')
  }
  if (r.status === 413) {
    return { ok: false, message: 'File exceeds the 50MB limit.' }
  }

  const text = (await r.text()).trim()
  if (!r.ok) {
    return { ok: false, message: text || `Upload failed (${r.status})` }
  }
  // 200 but the body itself may signal an invalid type.
  const ok = text === 'PDF received for ingestion'
  return { ok, message: text }
}

/* --------------------------------- chat --------------------------------- */

/** POST /chat/new -> returns a plaintext sessionId. */
export async function createChatSession(
  token: string,
  initialQuery: string,
): Promise<string> {
  if (DEV_MOCK) {
    await wait(400)
    if (!initialQuery.trim()) throw new Error('query must not be blank')
    return 'mock-session-0001'
  }
  const r = await fetch(`${CHAT_BASE}/chat/new`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ initialQuery }),
  })

  if (r.status === 401) {
    handle401()
    throw new Error('Session expired. Please sign in again.')
  }
  if (!r.ok) {
    let msg = `Failed to start session (${r.status})`
    try {
      const j = await r.json()
      if (j?.error) msg = j.error
    } catch {
      /* ignore */
    }
    throw new Error(msg)
  }
  return (await r.text()).trim()
}

/**
 * Open the streaming chat WebSocket.
 * URL shape per BACKEND.md §4.8:
 *   ws://localhost:8085/ws/chat?sessionId=<id>&token=<jwt>
 */
export function openChatSocket(token: string, sessionId: string): WebSocket {
  if (DEV_MOCK) {
    return new MockWebSocket() as unknown as WebSocket
  }
  const url = new URL(`${WS_BASE}/ws/chat`)
  url.searchParams.set('sessionId', sessionId)
  url.searchParams.set('token', token)
  return new WebSocket(url.toString())
}

/** Send a follow-up message. conversationId must equal the URL sessionId. */
export function sendChatMessage(ws: WebSocket, sessionId: string, message: string) {
  ws.send(JSON.stringify({ conversationId: sessionId, message }))
}

/* ------------------------------ dev mocks ------------------------------- */

function mockToken(): string {
  // Cosmetic JWT-shaped string; never sent to a real server in mock mode.
  const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({
    sub: 'demo-user-0001',
    email: DEMO_CREDENTIALS.email,
  })}.mock`
}

const MOCK_REPLY =
  "Based on the complaint and the evidence gathered, Acme Corp's strongest " +
  'position rests on three pillars: (1) documented breach of the delivery ' +
  'obligations under Section 4.2, (2) the timely written notice served on ' +
  'Sterling Group, and (3) quantifiable damages evidenced by the attached ' +
  "invoices. I recommend leading the client email with the breach timeline, " +
  'then the notice record, and closing with the damages calculation.'

/** Minimal WebSocket stand-in that streams a canned response word-by-word. */
class MockWebSocket {
  readyState = 1 // OPEN
  onopen: (() => void) | null = null
  onmessage: ((ev: { data: string }) => void) | null = null
  onerror: (() => void) | null = null
  onclose: (() => void) | null = null
  private timer: ReturnType<typeof setInterval> | null = null

  constructor() {
    setTimeout(() => {
      this.onopen?.()
      this.stream(MOCK_REPLY)
    }, 250)
  }

  private stream(text: string) {
    const words = text.split(' ')
    let i = 0
    this.timer = setInterval(() => {
      if (i >= words.length || this.readyState !== 1) {
        if (this.timer) clearInterval(this.timer)
        this.readyState = 3
        this.onclose?.()
        return
      }
      this.onmessage?.({ data: words[i] + ' ' })
      i++
    }, 40)
  }

  send(raw: string) {
    // Echo a short follow-up acknowledgement for subsequent messages.
    try {
      const { message } = JSON.parse(raw)
      if (message) this.stream(`Understood. ${MOCK_REPLY}`)
    } catch {
      /* ignore */
    }
  }

  close() {
    this.readyState = 3
    if (this.timer) clearInterval(this.timer)
    this.onclose?.()
  }
}
