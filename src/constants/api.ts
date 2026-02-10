export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:3000'

export const API_PATHS = {
  garage: '/garage',
  engine: '/engine',
  winners: '/winners',
} as const
