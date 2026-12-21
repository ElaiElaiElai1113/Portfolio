/// <reference types="vite/client" />
declare const __STUDY_HTML__: Record<string, Record<string,string>>;
declare const __COVER_VARIANTS__: Record<string,string>;

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
