import type { Article } from './articles';
import { faqPairs } from './markdown';
import type { Doctor } from './doctors';
import type { DirectoryRow } from './cities';
import { landingUrl, SITE_URL } from './env';
import { EDITOR } from './editorial';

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
    '@type': 'MedicalWebPage',
    '@id': `${base}/blog/${article.slug}`,
    headline: article.title,
    url: `${base}/blog/${article.slug}`,
    inLanguage: article.locale,
    // Both dates are the publication: an article edited after the fact keeps its
    // original `published_at`, so claiming a later modification would be a guess.
    datePublished: article.published_at ?? undefined,
    publisher: { '@type': 'Organization', name: 'Snaptle', url: base },
  };

  if (article.summary) data.description = article.summary;
  // A doctor who wrote the article is a Physician and links to their own page.
  // Everything else was written from the literature by the editor, who is a
  // Person: typing a non-clinician as a Physician borrows a credential he does
  // not hold, on precisely the content where that claim gets checked. The
  // medicine is vouched for by `reviewedBy`, never by the byline.
  data.author =
    article.author_slug && article.author_name
      ? { '@type': 'Physician', name: article.author_name, url: `${base}/dr/${article.author_slug}` }
      : { '@type': 'Person', name: EDITOR.name, url: `${base}${EDITOR.url}` };
  if (reviewers.length) data.reviewedBy = reviewers;
  if (article.sources.length) {
    data.citation = article.sources.map((source) =>
      source.locator ? `${source.work} — ${source.locator}` : source.work,
    );
  }
  return data;
}

/**
 * The article's own question-and-answer section, as structured data.
 *
 * This is the piece that decides whether an article is *quoted* rather than
 * merely listed. Every one of these articles ends with the questions a patient
 * actually types, and a crawler that cannot see them has to infer the answer
 * from prose. Returns null when there is no FAQ — an empty FAQPage is a
 * structured-data error, not a neutral one.
 */
export function faqJsonLd(body: string): Json | null {
  const pairs = faqPairs(body);
  if (pairs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: pairs.map((pair) => ({
      '@type': 'Question',
      name: pair.question,
      acceptedAnswer: { '@type': 'Answer', text: pair.answer },
    })),
  };
}

/**
 * Where this page sits, for the trail Google prints under a result.
 *
 * `item` is omitted on the last crumb: it is the page being viewed, and a
 * self-referential link there is what makes the trail render as a loop.
 */
export function breadcrumbJsonLd(trail: Array<{ name: string; path?: string }>): Json {
  const base = SITE_URL.replace(/\/$/, '');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => {
      const entry: Json = {
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
      };
      if (crumb.path) entry.item = `${base}${crumb.path}`;
      return entry;
    }),
  };
}

/**
 * Combine several objects into one script tag.
 *
 * A page carrying three separate `application/ld+json` blocks is valid but
 * gives a crawler three unrelated documents; a `@graph` says they describe the
 * same page.
 */
export function graph(...parts: Array<Json | null>): Json {
  return {
    '@context': 'https://schema.org',
    // The context is declared once, here. The builders each carry their own so
    // they stay valid when emitted alone, and a repeated one inside a node is
    // redundant at best and a validator warning at worst — so it is dropped on
    // the way in rather than removed from the builders.
    '@graph': parts
      .filter((part): part is Json => part !== null)
      .map(({ '@context': _dropped, ...node }) => node),
  };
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
