/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Базовый URL API, например http://localhost:8000 */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
