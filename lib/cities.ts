import { API_URL } from './env';
import type { Locale } from './i18n';
import { USE_FIXTURES } from './doctors';
import {
  fixtureCities,
  fixtureCityDirectory,
  fixtureCitySpecialties,
  fixtureDistricts,
} from './fixtures';

/** A browsable place — mirrors core's `PlaceRef`. */
export interface PlaceRef {
  /** URL segment, accent-folded: "Maârif" is served at `maarif`. */
  slug: string;
  /** How the place is written on the page — the most common stored spelling. */
  label: string;
  doctor_count: number;
}

/** A specialty available in a city — mirrors core's `CitySpecialtyRef`. */
export interface CitySpecialtyRef {
  slug: string;
  name_en: string;
  name_fr: string;
  name_ar: string;
  name_ary: string | null;
  doctor_count: number;
}

/** One doctor in a city listing — mirrors core's `DirectoryRow`. */
export interface DirectoryRow {
  slug: string;
  full_name: string;
  photo_url: string | null;
  city: string | null;
  district: string | null;
  consultation_fee: number | null;
  avg_stars: number;
  review_count: number;
  /** Display names, already localized to French by the API. */
  specialties: string[];
}

export interface DirectoryPage {
  total: number;
  doctors: DirectoryRow[];
}

const EMPTY_PAGE: DirectoryPage = { total: 0, doctors: [] };

/**
 * All fetches degrade to an empty result rather than throwing.
 *
 * These pages are statically generated, so an API blip during a build would
 * otherwise fail the whole deploy. An empty city list means "generate no city
 * pages this time", which is recoverable; a failed build is not.
 */
async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 3600 } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

/** Every city with at least one bookable doctor, busiest first. */
export async function getCities(): Promise<PlaceRef[]> {
  if (USE_FIXTURES) return fixtureCities();
  return getJson<PlaceRef[]>('/api/v1/cities', []);
}

/** Neighbourhoods inside a city that have doctors. */
export async function getDistricts(city: string): Promise<PlaceRef[]> {
  if (USE_FIXTURES) return fixtureDistricts(city);
  return getJson<PlaceRef[]>(
    `/api/v1/cities/${encodeURIComponent(city)}/districts`,
    [],
  );
}

/** Specialties practised in a city, most-served first. */
export async function getCitySpecialties(
  city: string,
): Promise<CitySpecialtyRef[]> {
  if (USE_FIXTURES) return fixtureCitySpecialties(city);
  return getJson<CitySpecialtyRef[]>(
    `/api/v1/cities/${encodeURIComponent(city)}/specialties`,
    [],
  );
}

/** Doctors in a city, optionally narrowed to one specialty or district. */
export async function getCityDoctors(
  city: string,
  opts: { specialty?: string; district?: string; limit?: number } = {},
): Promise<DirectoryPage> {
  if (USE_FIXTURES) return fixtureCityDirectory(city, opts);

  const params = new URLSearchParams({ city, limit: String(opts.limit ?? 50) });
  if (opts.specialty) params.set('specialty', opts.specialty);
  if (opts.district) params.set('district', opts.district);
  return getJson<DirectoryPage>(
    `/api/v1/doctors/directory?${params.toString()}`,
    EMPTY_PAGE,
  );
}

/**
 * Root-level segments that are real pages, not cities.
 *
 * Next.js resolves static segments before the `/[city]` dynamic one, so these
 * keep working regardless — but they must never be *generated* as city pages,
 * or the build would emit `/privacy` twice and dilute the SEO.
 */
export const RESERVED_SEGMENTS = new Set([
  'dr',
  'blog',
  'privacy',
  'terms',
  'review-policy',
  'right-of-reply',
  'api',
  '_next',
]);

export function isReservedSegment(segment: string): boolean {
  return RESERVED_SEGMENTS.has(segment.toLowerCase());
}

/** Localized specialty label, mirroring `specialtyLabel` for doctor pages. */
export function citySpecialtyLabel(specialty: CitySpecialtyRef, locale: Locale): string {
  if (locale === 'ary') {
    return specialty.name_ary || specialty.name_ar || specialty.name_fr;
  }
  if (locale === 'ar') return specialty.name_ar || specialty.name_fr;
  // `name_en` was already carried in the payload but only ever reached as the
  // last fallback behind French. For an English reader it is the first choice.
  if (locale === 'en') return specialty.name_en || specialty.name_fr;
  return specialty.name_fr || specialty.name_en;
}
