export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_BACKEND_URL ?? '',
  TIMEOUT: 10000,
} as const;

export const STORAGE_KEYS = {
  UI: 'ui-storage',
} as const;

export const ROUTES = {
  HOME: '/',
} as const;
