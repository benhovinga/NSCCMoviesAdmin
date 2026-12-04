interface ViteTypeOptions {
  /** Disallow unknown keys */
  strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
  /** Name of the app */
  readonly VITE_APP_NAME: string;
  /** Base URL of the Movies API server */
  readonly VITE_MOVIES_API_BASE: string;
}

interface ImportMeta {
  /** Environment variables in `.env` and/or `.env.[mode]` */
  readonly env: ImportMetaEnv;
}
