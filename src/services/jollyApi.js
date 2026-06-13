import { APP_CONFIG } from '../config/appConfig.js';
import { requestJson, requestText } from './httpClient.js';
import { localDemoApi } from './localDemoApi.js';
import { openChatWebSocket } from './chatStream.js';

async function withDemoFallback(remoteCall, fallbackCall) {
  try {
    return await remoteCall();
  } catch (error) {
    if (!APP_CONFIG.demoMode) {
      throw error;
    }

    return fallbackCall();
  }
}

export const jollyApi = {
  getBootstrap({ signal } = {}) {
    return localDemoApi.getBootstrap({ signal });
  },

  /**
   * Demo-mode: returns the same structured object as before.
   * Real-mode: creates a chat session and streams assistant tokens over WebSocket.
   *
   * @returns {Promise<{ title?: string }>} resolves when stream completes
   */
  async ask(payload, { signal, token, onToken, onDone, onError } = {}) {
    if (APP_CONFIG.demoMode) {
      const response = await withDemoFallback(
        () => requestJson('/chat/new', { method: 'POST', body: { initialQuery: payload.query }, signal, token }),
        () => localDemoApi.ask(payload),
      );

      // When demo fallback is used, localDemoApi.ask returns structured {title,answer,sources,followUps}
      if (response?.answer !== undefined) {
        onToken?.(response.answer);
        onDone?.();
        return { title: response.title };
      }

      // If remote call succeeded unexpectedly in demoMode, continue streaming.
    }

    // Real backend flow: POST /chat/new -> WebSocket /chat/ws/chat
    const apiBaseUrl = APP_CONFIG.apiBaseUrl;
    if (!apiBaseUrl) {
      throw new Error('API base URL is not configured (VITE_API_BASE_URL).');
    }

    const sessionId = await withDemoFallback(
      () =>
        requestText('/chat/new', {
          method: 'POST',
          body: { initialQuery: payload.query },
          signal,
          token,
        }),
      () => null,
    );

    if (!sessionId) {
      // Fallback for demo behavior if the /chat/new call fails in demo mode.
      const response = await localDemoApi.ask(payload);
      onToken?.(response.answer);
      onDone?.();
      return { title: response.title };
    }

    await new Promise((resolve) => {
      const ws = openChatWebSocket({
        apiBaseUrl,
        sessionId,
        token,
        onToken: (chunk) => onToken?.(chunk),
        onError: (err) => {
          onError?.(err);
          resolve();
          try {
            ws.close();
          } catch {
            // ignore
          }
        },
        onDone: () => {
          onDone?.();
          resolve();
        },
      });

      if (ws && signal) {
        const onAbort = () => {
          try {
            ws.close();
          } catch {
            // ignore
          }
          resolve();
        };
        if (signal.aborted) onAbort();
        else signal.addEventListener('abort', onAbort, { once: true });
      }
    });

    return {};
  },

  createDraft(payload, { signal } = {}) {
    return localDemoApi.createDraft(payload, { signal });
  },

  signIn(credentials, { signal } = {}) {
    return withDemoFallback(
      () => requestJson('/auth/signin', { method: 'POST', body: credentials, signal }),
      () => localDemoApi.signIn(credentials),
    );
  },

  signUp(credentials, { signal } = {}) {
    return withDemoFallback(
      () => requestJson('/auth/signup', { method: 'POST', body: credentials, signal }),
      () => localDemoApi.signUp(credentials),
    );
  },

  health({ signal, token } = {}) {
    return withDemoFallback(
      () => requestText('/health', { signal, token }),
      () => localDemoApi.health(),
    );
  },

  ingestDocument({ file, court, caseTitle }, { signal, token } = {}) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('court', court);
    formData.append('caseTitle', caseTitle);

    return withDemoFallback(
      () => requestText('/admin/ingest', { method: 'POST', body: formData, signal, token }),
      () => localDemoApi.ingestDocument({ file, court, caseTitle }),
    );
  },
};
