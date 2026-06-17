import type { AuthResponse } from '@/app/types/api';

// ─── Logger ───
const LOG_PREFIX = '[Jolly AI]';

function log(action: string, ...args: unknown[]) {
  console.log(`${LOG_PREFIX} ${action}`, ...args);
}

function logError(action: string, error: unknown) {
  console.error(`${LOG_PREFIX} ❌ ${action}`, error);
}

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;
const WS_BASE = process.env.NEXT_PUBLIC_WS_BASE_URL!;

if (!BASE) throw new Error('NEXT_PUBLIC_API_BASE_URL not set');
if (!WS_BASE) throw new Error('NEXT_PUBLIC_WS_BASE_URL not set');

export async function signUp(username: string, email: string, password: string) {
  log('signUp — initiating', { username, email });
  const r = await fetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  const body = await r.json();
  if (!r.ok) {
    logError('signUp — failed', body);
    throw body;
  }
  log('signUp — success', { userId: (body as AuthResponse).userId, email: (body as AuthResponse).email });
  return body as AuthResponse;
}

export async function signIn(email: string, password: string) {
  log('signIn — initiating', { email });
  const r = await fetch(`${BASE}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const body = await r.json();
  if (!r.ok) {
    logError('signIn — failed', body);
    throw body;
  }
  log('signIn — success', { userId: (body as AuthResponse).userId, email: (body as AuthResponse).email });
  return body as AuthResponse;
}

export async function ingest(token: string, file: File, court: string, caseTitle: string) {
  log('ingest — initiating', { court, caseTitle, fileName: file.name, fileSize: file.size });
  const fd = new FormData();
  fd.append('file', file);
  fd.append('court', court);
  fd.append('caseTitle', caseTitle);
  const r = await fetch(`${BASE}/admin/ingest`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: fd,
  });
  if (!r.ok) {
    const text = await r.text();
    logError('ingest — failed', { status: r.status, text });
    throw new Error(text);
  }
  const text = await r.text();
  log('ingest — success', { response: text });
  return text;
}

export async function createChatSession(token: string, initialQuery: string) {
  log('createChatSession — initiating', { initialQuery });
  const r = await fetch(`${BASE}/chat/new`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ initialQuery }),
  });
  if (!r.ok) {
    const err = await r.json();
    logError('createChatSession — failed', err);
    throw err;
  }
  const sessionId = await r.text();
  log('createChatSession — success', { sessionId });
  return sessionId as string;
}

export function openChatSocket(token: string, sessionId: string): WebSocket {
  // Use WS_BASE from env, fallback to known URL as default
  const url = new URL(`${WS_BASE}/ws/chat`);
  url.searchParams.set('sessionId', sessionId);
  url.searchParams.set('token', token);
  log('openChatSocket — connecting', { url: url.toString() });

  const ws = new WebSocket(url);
  // NOTE: Caller (ChatView) is responsible for setting onopen/onmessage/onclose/onerror
  return ws;
}

export function sendChatMessage(ws: WebSocket, sessionId: string, message: string) {
  log('sendChatMessage — sending', { sessionId, messageLength: message.length });
  ws.send(JSON.stringify({ conversationId: sessionId, message }));
}
