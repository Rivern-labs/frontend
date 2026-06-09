export const APP_CONFIG = Object.freeze({
  productName: 'Jolly AI',
  tagline: 'Legal Intelligence',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  wsBaseUrl: import.meta.env.VITE_WS_BASE_URL || '',
  demoMode: import.meta.env.VITE_DEMO_MODE !== 'false',
  storageKeys: Object.freeze({
    session: 'jollyai_session',
    seenAuthGate: 'jollyai_seen_auth_gate',
  }),
});

export const ROUTES = Object.freeze({
  home: 'home',
  thread: 'thread',
  library: 'library',
  draft: 'draft',
});

export const CUSTOMIZE_TYPES = Object.freeze({
  skills: 'skills',
  connectors: 'connectors',
  workflows: 'workflows',
});
