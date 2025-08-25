// / <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_API_KEY: string
  readonly VITE_ENABLE_ANALYTICS: string
  readonly VITE_ENABLE_ERROR_REPORTING: string
  readonly VITE_ENABLE_PERFORMANCE_MONITORING: string
  readonly VITE_GA_TRACKING_ID: string
  readonly VITE_GTM_ID: string
  readonly VITE_FACEBOOK_APP_ID: string
  readonly VITE_GOOGLE_CLIENT_ID: string
  readonly VITE_INSTAGRAM_CLIENT_ID: string
  readonly VITE_INSTAGRAM_CLIENT_SECRET: string
  readonly VITE_INSTAGRAM_REDIRECT_URI: string
  readonly VITE_WHATSAPP_API_URL: string
  readonly MODE: string
  readonly DEV: boolean
  readonly PROD: boolean
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Global window types
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}
