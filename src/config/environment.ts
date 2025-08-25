// Environment configuration
export const config = {
  // API Configuration
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    timeout: 10000,
  },

  // App Configuration
  app: {
    name: 'ConvoBoost',
    version: '1.0.0',
    environment: import.meta.env.MODE,
    isDevelopment: import.meta.env.DEV,
    isProduction: import.meta.env.PROD,
  },

  // Feature Flags
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    errorReporting: import.meta.env.VITE_ENABLE_ERROR_REPORTING === 'true',
    performanceMonitoring: import.meta.env.VITE_ENABLE_PERFORMANCE_MONITORING === 'true',
  },

  // Analytics Configuration
  analytics: {
    gtmId: import.meta.env.VITE_GTM_ID,
    gaTrackingId: import.meta.env.VITE_GA_TRACKING_ID,
  },

  // Social Media Configuration
  social: {
    facebook: {
      appId: import.meta.env.VITE_FACEBOOK_APP_ID,
    },
    google: {
      clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
    },
    instagram: {
      clientId: import.meta.env.VITE_INSTAGRAM_CLIENT_ID,
      clientSecret: import.meta.env.VITE_INSTAGRAM_CLIENT_SECRET,
      redirectUri: import.meta.env.VITE_INSTAGRAM_REDIRECT_URI || (typeof window !== 'undefined' ? `${window.location.origin}/login` : 'http://localhost:3001/login'),
    },
  },

  // External Services
  services: {
    whatsapp: {
      apiUrl: import.meta.env.VITE_WHATSAPP_API_URL,
    },
  },
}

// Type-safe environment variables
export const getEnvVar = (key: keyof ImportMetaEnv, defaultValue?: string): string => {
  const value = import.meta.env[key]
  if (value === undefined && defaultValue === undefined) {
    throw new Error(`Environment variable ${key} is required but not set`)
  }
  return String(value || defaultValue || '')
}

// Development helpers
export const isDevelopment = config.app.isDevelopment
export const isProduction = config.app.isProduction
