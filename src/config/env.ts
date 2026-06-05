export const env = {
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? '',
  isDev: process.env.NODE_ENV === 'development',
  isProd: process.env.NODE_ENV === 'production',
} as const;
