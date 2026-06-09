import { APP_CONFIG } from '../config/appConfig.js';

export class HttpError extends Error {
  constructor(message, { status, payload } = {}) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.payload = payload;
  }
}

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  return response.text();
}

export async function requestJson(path, { method = 'GET', body, signal, headers = {}, token } = {}) {
  if (!APP_CONFIG.apiBaseUrl) {
    throw new HttpError('Backend API base URL is not configured.');
  }

  const response = await fetch(`${APP_CONFIG.apiBaseUrl}${path}`, {
    method,
    signal,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new HttpError(`Backend request failed with status ${response.status}.`, {
      status: response.status,
      payload,
    });
  }

  return payload;
}

export async function requestText(path, { method = 'GET', body, signal, headers = {}, token } = {}) {
  if (!APP_CONFIG.apiBaseUrl) {
    throw new HttpError('Backend API base URL is not configured.');
  }

  const response = await fetch(`${APP_CONFIG.apiBaseUrl}${path}`, {
    method,
    signal,
    headers: {
      Accept: 'text/plain, application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body,
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new HttpError(`Backend request failed with status ${response.status}.`, {
      status: response.status,
      payload,
    });
  }

  return typeof payload === 'string' ? payload : JSON.stringify(payload);
}
