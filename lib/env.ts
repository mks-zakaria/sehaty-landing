/**
 * Public runtime configuration, read from env with sensible defaults.
 * NEXT_PUBLIC_* vars are inlined at build time and safe to expose.
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.sehaty.ma';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://api.sehaty.ma';
