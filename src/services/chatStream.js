/*
 * Lightweight WebSocket streaming helper for the legalAI chat contract.
 *
 * Server sends plain text frames (token/string fragments). On error it may
 * send a text frame prefixed with "[ERROR]".
 */
export function openChatWebSocket({
    wsBaseUrl,
    sessionId,
    token,
    onToken,
    onDone,
    onError,
}) {
    if (!wsBaseUrl) {
        throw new Error('WebSocket base URL is not configured.');
    }

    const url = new URL(`${wsBaseUrl.replace(/\/$/, '')}/ws/chat`);
    url.searchParams.set('sessionId', sessionId);
    url.searchParams.set('token', token);

    const ws = new WebSocket(url);

    ws.onopen = () => {
        // Backend may stream immediately based on session's initial query.
    };

    ws.onmessage = (event) => {
        const data = String(event.data ?? '');

        // Backend convention: text frame prefixed with [ERROR]
        if (data.startsWith('[ERROR]')) {
            onError?.(new Error(data.replace('[ERROR]', '').trim() || 'Chat stream error'));
            try {
                ws.close();
            } catch {
                // ignore
            }
            return;
        }

        onToken?.(data);
    };

    ws.onerror = () => {
        onError?.(new Error('WebSocket error'));
    };

    ws.onclose = () => {
        onDone?.();
    };

    return ws;
}
