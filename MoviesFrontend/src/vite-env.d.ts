interface ViteTypeOptions {
  /** Disallow unknown keys */
  strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  /** Base URL of the Movies API server */
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  /** Environment variables in `.env` and/or `.env.[mode]` */
  readonly env: ImportMetaEnv
}
