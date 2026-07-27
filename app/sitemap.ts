import type { MetadataRoute } from 'next';
import { getCities, getCitySpecialties, isReservedSegment } from '@/lib/cities';
import { getDoctorSlugs } from '@/lib/doctors';
import { SITE_URL } from '@/lib/env';

/**
 * Sitemap for every public page.
 *
 * Without this Google has to discover several hundred doctor and city pages by
 * following links, which for a site whose entire strategy is ranking on
 * "dentiste casablanca" is the difference between being indexed in days and in
 * months. It is regenerated on the same hourly cycle as the pages themselves.
 *
 * Priorities are ordered by what actually earns: the city+specialty pages are
 * what local search lands on, doctor pages are what converts, and the legal
 * pages exist to be findable rather than ranked.
 */
export const revalidate = 3600;

const base = SITE_URL.replace(/\/$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const [cities, doctorSlugs] = await Promise.all([
    getCities(),
    getDoctorSlugs(),
  ]);

  const browsable = cities.filter((city) => !isReservedSegment(city.slug));

  // One entry per city+specialty pair that actually has doctors — the same set
  // the routes prerender, so the sitemap never advertises a 404.
  const specialtyEntries = (
    await Promise.all(
      browsable.map(async (city) => {
        const specialties = await getCitySpecialties(city.slug);
        return specialties.map((specialty) => ({
          url: `${base}/${city.slug}/${specialty.slug}`,
          lastModified,
          changeFrequency: 'daily' as const,
          priority: 0.9,
        }));
      }),
    )
  ).flat();

  return [
    {
      url: base,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...browsable.map((city) => ({
      url: `${base}/${city.slug}`,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    ...specialtyEntries,
    ...doctorSlugs.map((slug) => ({
      url: `${base}/dr/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...['/terms', '/privacy', '/review-policy', '/right-of-reply'].map((path) => ({
      url: `${base}${path}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    })),
  ];
}
