import type { Article } from './articles';
import type { Doctor } from './doctors';
import type { DirectoryRow } from './cities';
import { landingUrl, SITE_URL } from './env';

/**
 * schema.org structured data.
 *
 * This is the single biggest lever for local medical search: it is what lets a
 * result show hours, address, phone and rating directly in Google rather than
 * just a blue link. It is also *why* hours and address are structured columns
 * rather than free text — `openingHoursSpecification` needs machine-readable
 * days and times, and there is no way back from a prose blob.
 *
 * Only facts actually on file are emitted. Inventing a field to fill the shape
 * (a guessed phone, a default opening time) is worse than omitting it: it feeds
 * wrong information into search results the doctor is judged by.
 */

/** schema.org uses full English day names; our weekday is 0=Monday. */
const SCHEMA_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

type Json = Record<string, unknown>;

/** Drop null/undefined/empty-array entries so no empty properties are emitted. */
function compact(input: Json): Json {
  return Object.fromEntries(
    Object.entries(input).filter(
      ([, value]) =>
        value !== null &&
        value !== undefined &&
        !(Array.isArray(value) && value.length === 0),
    ),
  );
}

function postalAddress(doctor: Doctor): Json | null {
  if (!doctor.address && !doctor.city) return null;
  return compact({
    '@type': 'PostalAddress',
    streetAddress: doctor.address ?? null,
    // The neighbourhood is the more precise locality when we have one; it is
    // also what local searches actually name ("dentiste maarif").
    addressLocality: doctor.district ?? doctor.city ?? null,
    addressRegion: doctor.district ? doctor.city : null,
    addressCountry: 'MA',
  });
}

function openingHours(doctor: Doctor): Json[] {
  return doctor.opening_hours.flatMap(({ weekday, ranges }) =>
    ranges.map(([opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${SCHEMA_DAYS[weekday]}`,
      opens,
      closes,
    })),
  );
}

/**
 * `Physician` for a doctor's public page.
 *
 * Uses the `Physician` type (a `MedicalBusiness`) rather than bare `Person`,
 * because it is the one Google associates with practice details — hours,
 * address, accepted insurance.
 */
export function physicianJsonLd(
  doctor: Doctor,
  rating: { average: number; count: number } | null,
): Json {
  const url = landingUrl(doctor.slug);
  const phone = doctor.phone_fixe ?? doctor.phone_mobile;

  return compact({
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': url,
    name: doctor.full_name,
    url,
    description: doctor.bio ?? null,
    image: doctor.photo_url ?? null,
    telephone: phone ?? null,
    medicalSpecialty: doctor.specialties.map((s) => s.name_en),
    address: postalAddress(doctor),
    geo:
      doctor.lat != null && doctor.lng != null
        ? {
            '@type': 'GeoCoordinates',
            latitude: doctor.lat,
            longitude: doctor.lng,
          }
        : null,
    openingHoursSpecification: openingHours(doctor),
    availableLanguage: doctor.languages,
    priceRange: doctor.consultation_fee != null ? `${doctor.consultation_fee} MAD` : null,
    // Only emit a rating when reviews exist. A zero-count aggregateRating is
    // invalid structured data and Google flags it.
    aggregateRating:
      rating && rating.count > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: Number(rating.average.toFixed(1)),
            reviewCount: rating.count,
            bestRating: 5,
            worstRating: 1,
          }
        : null,
  });
}

/**
 * `ItemList` for a city or city+specialty listing.
 *
 * Positions are 1-based and follow the on-page order, so the structured data
 * matches what a visitor sees rather than asserting a different ranking.
 */
export function doctorListJsonLd(
  doctors: DirectoryRow[],
  { name, path }: { name: string; path: string },
): Json {
  const base = SITE_URL.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: `${base}${path}`,
    numberOfItems: doctors.length,
    itemListElement: doctors.map((doctor, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: landingUrl(doctor.slug),
      name: doctor.full_name,
    })),
  };
}

/**
 * `MedicalWebPage` for one article, with every physician who signed it.
 *
 * The type matters: `MedicalWebPage` is what tells Google this is health content
 * to be held to health standards, and `reviewedBy` is the field that carries the
 * named physicians who checked it. That pairing — medical content plus a real
 * reviewer — is precisely what the guidelines ask of pages about someone's
 * health, and it is the reason the validation flow exists at all rather than us
 * simply publishing what the generator wrote.
 *
 * Only doctors with a page to link to are emitted, for the same reason the page
 * only prints those: a reviewer a reader cannot look up is an unverifiable claim.
 */
export function articleJsonLd(article: Article): Json {
  const base = SITE_URL.replace(/\/$/, '');
  const reviewers = article.validations
    .filter((v) => v.slug && v.full_name)
    .map((v) => ({
      '@type': 'Physician',
      name: v.full_name,
      url: `${base}/dr/${v.slug}`,
    }));

  const data: Json = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: article.title,
    url: `${base}/blog/${article.slug}`,
    inLanguage: article.locale,
    // Both dates are the publication: an article edited after the fact keeps its
    // original `published_at`, so claiming a later modification would be a guess.
    datePublished: article.published_at ?? undefined,
    publisher: { '@type': 'Organization', name: 'Sehaty', url: base },
  };

  if (article.summary) data.description = article.summary;
  if (article.author_slug && article.author_name) {
    data.author = {
      '@type': 'Physician',
      name: article.author_name,
      url: `${base}/dr/${article.author_slug}`,
    };
  }
  if (reviewers.length) data.reviewedBy = reviewers;
  if (article.sources.length) {
    data.citation = article.sources.map((source) =>
      source.locator ? `${source.work} — ${source.locator}` : source.work,
    );
  }
  return data;
}

/**
 * Serialize for a `<script type="application/ld+json">` tag.
 *
 * `<` is escaped so a stray `</script>` inside doctor-supplied text (a bio, a
 * name) cannot close the tag early and inject markup into the page.
 */
export function jsonLdScript(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
