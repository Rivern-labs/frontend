import { useCallback, useRef, useState } from 'react'
import { createChatSession, openChatSocket, sendChatMessage } from './api'
import type { StreamStatus } from '../components/AgentWorkflowTree'

interface ChatSessionState {
  status: StreamStatus | 'idle'
  sessionId: string | null
  text: string
  error: string | null
}

/**
 * Manages the full chat lifecycle per BACKEND.md §4.7/§4.8:
 *   POST /chat/new -> plaintext sessionId
 *   open ws /ws/chat?sessionId=..&token=..
 *   each text frame = a streamed fragment; append to `text`
 *   frames prefixed with [ERROR] halt the stream and surface the trace
 */
export function useChatSession(token: string) {
  const [state, setState] = useState<ChatSessionState>({
    status: 'idle',
    sessionId: null,
    text: '',
    error: null,
  })
  const wsRef = useRef<WebSocket | null>(null)

  const start = useCallback(
    async (initialQuery: string) => {
      // Reset + tear down any prior socket.
      wsRef.current?.close()
      setState({ status: 'working', sessionId: null, text: '', error: null })

      let sessionId: string
      try {
        sessionId = await createChatSession(token, initialQuery)
      } catch (e) {
        setState((s) => ({
          ...s,
          status: 'error',
          error: e instanceof Error ? e.message : 'Failed to start session',
        }))
        return
      }

      setState((s) => ({ ...s, sessionId }))

      const ws = openChatSocket(token, sessionId)
      wsRef.current = ws

      ws.onmessage = (ev) => {
        const frame = typeof ev.data === 'string' ? ev.data : ''
        if (frame.startsWith('[ERROR]')) {
          const detail = frame.slice('[ERROR]'.length).trim()
          setState((s) => ({
            ...s,
            status: 'error',
            error: detail || 'The assistant encountered an error.',
          }))
          ws.close()
          return
        }
        setState((s) => ({ ...s, text: s.text + frame }))
      }

      ws.onerror = () => {
        setState((s) =>
          s.status === 'error'
            ? s
            : { ...s, status: 'error', error: 'Connection error. Please try again.' },
        )
      }

      ws.onclose = () => {
        setState((s) => (s.status === 'working' ? { ...s, status: 'done' } : s))
      }
    },
    [token],
  )

  /** Send a follow-up message on the open socket. */
  const send = useCallback((message: string) => {
    const ws = wsRef.current
    if (!ws || ws.readyState !== WebSocket.OPEN) return
    setState((s) => ({ ...s, status: 'working' }))
    sendChatMessage(ws, state.sessionId ?? '', message)
  }, [state.sessionId])

  const reset = useCallback(() => {
    wsRef.current?.close()
    wsRef.current = null
    setState({ status: 'idle', sessionId: null, text: '', error: null })
  }, [])

  return { ...state, start, send, reset }
}
