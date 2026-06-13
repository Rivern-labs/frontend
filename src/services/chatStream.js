/*
 * Lightweight WebSocket streaming helper for the legalAI chat contract.
 *
 * Server sends plain text frames (token/string fragments). On error it may
 * send a text frame prefixed with "[ERROR]".
 */

function toWsUrl(baseUrl) {
    return baseUrl.replace(/^http:\/\//, 'ws://').replace(/^https:\/\//, 'wss://');
}

export function openChatWebSocket({
    apiBaseUrl,
    sessionId,
    token,
    onToken,
    onDone,
    onError,
}) {
    if (!apiBaseUrl) {
        throw new Error('API base URL is not configured.');
    }

    const wsBase = toWsUrl(apiBaseUrl.replace(/\/$/, ''));
    const url = new URL(`${wsBase}/chat/ws/chat`);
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
