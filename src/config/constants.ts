export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_BACKEND_URL ?? '',
  TIMEOUT: 10000,
} as const;

export const STORAGE_KEYS = {
  UI: 'ui-storage',
  XML_PARSER: 'xml-parser-storage',
} as const;

export const ROUTES = {
  HOME: '/',
  XML_PARSER: {
    UPLOAD: '/xml-parser/upload',
    RESULTS: '/xml-parser/results',
  },
} as const;
