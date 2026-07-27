/**
 * Public runtime configuration, read from env with sensible defaults.
 * NEXT_PUBLIC_* vars are inlined at build time and safe to expose.
 */

/** Base URL of the patient booking app — where "Book" CTAs deep-link. */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.sehaty.ma';

/** Base URL of the public Sehaty API — the source of doctor data. */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://api.sehaty.ma';

/**
 * Canonical base URL of *this* landing site (the brochure QR target).
 * Used for `<canonical>` links, OpenGraph URLs and the on-page QR code.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sehaty.ma';

/** Absolute canonical URL of a doctor's public landing page. */
export function landingUrl(slug: string): string {
  return `${SITE_URL.replace(/\/$/, '')}/dr/${slug}`;
}

/** Path to a city hub, e.g. `/casablanca`. */
export function cityUrl(city: string): string {
  return `/${encodeURIComponent(city)}`;
}

/**
 * Path to a city+specialty listing, e.g. `/casablanca/dentiste`.
 *
 * This is the page local search actually lands on ("dentiste casablanca"), so
 * the segments stay stable once published — changing them forfeits the ranking.
 */
export function citySpecialtyUrl(city: string, specialty: string): string {
  return `/${encodeURIComponent(city)}/${encodeURIComponent(specialty)}`;
}
