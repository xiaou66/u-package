/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_U_PREFIX: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
