import { API_URL } from './env';
import type { Locale } from './i18n';

/** One specialty a doctor is tagged with — mirrors `SpecialtyRefOut`. */
export interface SpecialtyRef {
  slug: string;
  name_en: string;
  name_fr: string;
  name_ar: string;
  name_ary?: string | null;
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
  lat: number | null;
  lng: number | null;
  consultation_fee: number | null;
  languages: string[];
  verification_status: string;
  specialties: SpecialtyRef[];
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
 * Fetch a single public doctor by slug from the Sehaty API.
 *
 * Runs server-side (SSR) — `fetch` in a server component is the correct Next.js
 * data-loading primitive here. Returns `null` when the slug is unknown (404) or
 * when the API is unreachable, so the page can render `notFound()` gracefully
 * and the production build never hard-fails on a down backend.
 */
export async function getDoctor(slug: string): Promise<Doctor | null> {
  try {
    const res = await fetch(
      `${API_URL}/api/v1/doctors/${encodeURIComponent(slug)}`,
      { cache: 'no-store' },
    );
    if (!res.ok) return null;
    return (await res.json()) as Doctor;
  } catch {
    return null;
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
  try {
    const res = await fetch(
      `${API_URL}/api/v1/doctors/${encodeURIComponent(slug)}/reviews`,
      { cache: 'no-store' },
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
