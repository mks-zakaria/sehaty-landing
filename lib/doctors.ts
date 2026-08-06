import { API_URL } from './env';
import type { Locale } from './i18n';
import { FIXTURE_DOCTORS, fixtureDoctor, fixtureRating } from './fixtures';

/**
 * Serve the offline demo doctors instead of calling the API.
 *
 * Opt-in via `SEHATY_FIXTURES=1`, and hard-disabled in production regardless:
 * publishing invented doctors from the real site would be far worse than a page
 * that fails to load. Not a `NEXT_PUBLIC_` var, so it never reaches the client
 * bundle and cannot be flipped from a browser.
 */
export const USE_FIXTURES =
  process.env.NODE_ENV !== 'production' && process.env.SEHATY_FIXTURES === '1';

/** One specialty a doctor is tagged with — mirrors `SpecialtyRefOut`. */
export interface SpecialtyRef {
  slug: string;
  name_en: string;
  name_fr: string;
  name_ar: string;
  name_ary?: string | null;
}

/**
 * One open weekday — mirrors core's `OpeningHours`.
 *
 * `weekday` is 0=Monday .. 6=Sunday (the API's convention, shared with
 * `Availability.weekday`). A day the cabinet is closed is simply absent from
 * the list, so "not present" is the single test for closed. `ranges` holds
 * `["HH:MM", "HH:MM"]` pairs in the doctor's `timezone` — two of them is the
 * norm, since cabinets here almost always break at midday.
 */
export interface OpeningHours {
  weekday: number;
  ranges: [string, string][];
}

/**
 * Public doctor profile — mirrors the API's `DoctorPublicOut`
 * (`GET /api/v1/doctors/{slug}`). Only VERIFIED doctors are ever served here.
 */
export interface Doctor {
  id: number;
  slug: string;
  full_name: string;
  bio: string | null;
  photo_url: string | null;
  address: string | null;
  city: string | null;
  /** Neighbourhood — the more precise locality for JSON-LD and local search. */
  district: string | null;
  lat: number | null;
  lng: number | null;
  /**
   * How far to trust lat/lng. "APPROXIMATE" is a quartier centroid from
   * geocoding a written address, so directions must use the address instead.
   * null predates the field and is treated as exact.
   */
  geo_precision?: string | null;
  consultation_fee: number | null;
  languages: string[];
  /** IANA zone the `opening_hours` wall-clock times are expressed in. */
  timezone: string;
  verification_status: string;
  /** UNCLAIMED pages show a claim/removal banner. */
  claim_status: string;
  /**
   * False when the doctor's subscription has lapsed. The page, the QR code and
   * the call/WhatsApp buttons keep working either way — only online booking is
   * switched off, because a printed plaque outlives a subscription.
   */
  booking_enabled: boolean;
  /**
   * Public cabinet contact. Never the doctor's login phone — these are the
   * numbers printed on the page, and they drive its primary CTAs.
   */
  phone_fixe: string | null;
  phone_mobile: string | null;
  whatsapp: string | null;
  opening_hours: OpeningHours[];
  /** Accepted third-party payers as slugs: `["cnss", "cnops", ...]`. */
  insurances: string[];
  /** Cabinet advances the insurer's share instead of billing the patient in full. */
  tiers_payant: boolean;
  /** How this page is built — mirrors core's `LandingConfig`. */
  landing: LandingConfig;
  specialties: SpecialtyRef[];
}

/** One act a doctor performs, with an optional published price. */
export interface ServiceItem {
  label: string;
  price: number | null;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Per-doctor page configuration — mirrors core's `LandingConfig`.
 *
 * `template` is already resolved server-side (explicit choice → specialty
 * default → `general`), so the landing app never needs the specialty mapping.
 * Content fields are empty unless `is_personalized`, which is the paid tier.
 */
export interface LandingConfig {
  template: string;
  template_is_default: boolean;
  /**
   * Which design the template is built with ("classic", "editorial",
   * "compact", "clinique") — see `./layouts`. Always present; unlike the paid
   * content fields it is served on a free page too, because the design is the
   * directory's own look rather than something the doctor is renting.
   */
  layout: string;
  layout_is_default: boolean;
  accent: string | null;
  section_order: string[];
  services: ServiceItem[];
  equipment: string[];
  faq: FaqItem[];
  tagline: string | null;
  is_personalized: boolean;
}

/** One published review — subset of the API's `ReviewOut` we actually use. */
interface Review {
  id: number;
  stars: number;
  comment: string | null;
  created_at: string;
}

/** Aggregate rating derived from a doctor's published reviews. */
export interface RatingSummary {
  average: number;
  count: number;
}

/**
 * Fetch a single public doctor by slug from the Snaptle API.
 *
 * Runs server-side (SSR) — `fetch` in a server component is the correct Next.js
 * data-loading primitive here. Returns `null` when the slug is unknown (404) or
 * when the API is unreachable, so the page can render `notFound()` gracefully
 * and the production build never hard-fails on a down backend.
 */
export async function getDoctor(slug: string): Promise<Doctor | null> {
  if (USE_FIXTURES) return fixtureDoctor(slug);
  try {
    const res = await fetch(
      `${API_URL}/api/v1/doctors/${encodeURIComponent(slug)}`,
      // Cached and revalidated hourly, plus a per-doctor tag so an edit can be
      // pushed live immediately via /api/revalidate. This page is a printed QR
      // target and an SEO surface — re-fetching it on every scan wastes the CDN
      // and makes the page as slow as the API's worst moment.
      { next: { revalidate: 3600, tags: [doctorTag(slug)] } },
    );
    if (!res.ok) return null;
    return (await res.json()) as Doctor;
  } catch {
    return null;
  }
}

/** Cache tag for one doctor's data; revalidated when their profile changes. */
export function doctorTag(slug: string): string {
  return `doctor:${slug}`;
}

/** Cache tag for the directory/city listings, invalidated by any profile change. */
export const DOCTORS_TAG = 'doctors';

/**
 * Every public doctor slug — drives `generateStaticParams` on `/dr/[slug]`.
 *
 * Returns `[]` when the API is unreachable so a build never fails on a backend
 * blip; the pages then render on demand instead of being prerendered.
 */
export async function getDoctorSlugs(): Promise<string[]> {
  if (USE_FIXTURES) return FIXTURE_DOCTORS.map((d) => d.slug);
  try {
    const res = await fetch(`${API_URL}/api/v1/doctors/slugs`, {
      next: { revalidate: 3600, tags: [DOCTORS_TAG] },
    });
    if (!res.ok) return [];
    const slugs = await res.json();
    return Array.isArray(slugs) ? (slugs as string[]) : [];
  } catch {
    return [];
  }
}

/**
 * Fetch a doctor's published reviews and reduce them to an average rating.
 * Optional — returns `null` when there are no reviews or the call fails, so a
 * missing rating never blocks the profile from rendering.
 */
export async function getDoctorRating(
  slug: string,
): Promise<RatingSummary | null> {
  if (USE_FIXTURES) return fixtureRating(slug);
  try {
    const res = await fetch(
      `${API_URL}/api/v1/doctors/${encodeURIComponent(slug)}/reviews`,
      { next: { revalidate: 3600, tags: [doctorTag(slug)] } },
    );
    if (!res.ok) return null;
    const reviews = (await res.json()) as Review[];
    if (!Array.isArray(reviews) || reviews.length === 0) return null;
    const total = reviews.reduce((sum, r) => sum + (r.stars ?? 0), 0);
    return { average: total / reviews.length, count: reviews.length };
  } catch {
    return null;
  }
}

/** Localized specialty label in the active locale, with sensible fallbacks. */
export function specialtyLabel(s: SpecialtyRef, locale: Locale = 'fr'): string {
  if (locale === 'ary') return s.name_ary || s.name_ar || s.name_fr || s.slug;
  if (locale === 'ar') return s.name_ar || s.name_fr || s.slug;
  return s.name_fr || s.name_en || s.name_ar || s.slug;
}

/** Human-readable, comma-joined specialty list for a doctor. */
export function specialtiesLabel(doctor: Doctor, locale: Locale = 'fr'): string {
  const sep = locale === 'ar' || locale === 'ary' ? '، ' : ', ';
  return doctor.specialties.map((s) => specialtyLabel(s, locale)).join(sep);
}
