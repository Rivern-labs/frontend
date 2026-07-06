/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AUTH_BASE: string
  readonly VITE_ADMIN_BASE: string
  readonly VITE_CHAT_BASE: string
  readonly VITE_WS_BASE: string
  readonly VITE_DEV_MOCK: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
