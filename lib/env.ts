/**
 * Public runtime configuration, read from env with sensible defaults.
 * NEXT_PUBLIC_* vars are inlined at build time and safe to expose.
 */

/** Base URL of the patient booking app — where "Book" CTAs deep-link. */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.snaptle.com';

/** Base URL of the public Snaptle API — the source of doctor data. */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://api.snaptle.com';

/**
 * Canonical base URL of *this* landing site (the brochure QR target).
 * Used for `<canonical>` links, OpenGraph URLs and the on-page QR code.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://snaptle.com';

/**
 * Outline the reserved advertising placements instead of rendering nothing.
 *
 * A working aid, not a feature flag for shipping ads: it exists so the blog
 * layout can be judged with the slots visible, without ever showing a reader an
 * empty box. See `components/AdSlot.tsx`.
 */
export const ADS_PREVIEW = process.env.NEXT_PUBLIC_ADS_PREVIEW === '1';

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

/**
 * Mailboxes printed on public pages: the removal address on every unclaimed
 * doctor listing, and the data-rights address in the privacy policy.
 *
 * Centralised because these are the addresses a doctor uses to exercise a legal
 * right, so they must always resolve to a mailbox we actually read. They were
 * scattered across six files pointing at `sehaty.ma` — a domain registered to a
 * third party since 2017, with live MX. Mail sent to ask for a listing to be
 * removed was being delivered to someone else's server.
 *
 * They now point at `snaptle.com`, which we own. Its MX is Namecheap email
 * forwarding, so each alias below must also be created in the registrar's Email
 * Forwarding panel: a domain we own still bounces mail to a mailbox that was
 * never set up, and a bounced removal request fails the doctor just as surely
 * as a misdelivered one.
 */
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@snaptle.com';
export const PRIVACY_EMAIL =
  process.env.NEXT_PUBLIC_PRIVACY_EMAIL ?? 'privacy@snaptle.com';
export const MODERATION_EMAIL =
  process.env.NEXT_PUBLIC_MODERATION_EMAIL ?? 'moderation@snaptle.com';
