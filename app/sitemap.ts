import type { MetadataRoute } from 'next';
import { getCities, getCitySpecialties, isReservedSegment } from '@/lib/cities';
import { getArticles, languageAlternates, MAX_ARTICLES } from '@/lib/articles';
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

  const [cities, doctorSlugs, articles] = await Promise.all([
    getCities(),
    getDoctorSlugs(),
    // The API's ceiling. Past 200 published articles this sitemap starts
    // truncating and the list endpoint needs paging before it can grow.
    getArticles({ limit: MAX_ARTICLES }),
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
    // The articles are the only pages here that can rank on a condition rather
    // than a place, so they sit alongside the doctor pages rather than below the
    // legal ones. The index is listed too: it is what links them together.
    {
      url: `${base}/blog`,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    },
    ...articles.map((article) => {
      // Declare the other language here as well as in the page head. A crawler
      // that only ever reads the sitemap still learns that these two URLs are
      // one answer, instead of ranking them against each other.
      const languages = languageAlternates(article, articles);
      return {
        url: `${base}/blog/${article.slug}`,
        lastModified: article.published_at ? new Date(article.published_at) : lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        ...(Object.keys(languages).length > 0
          ? {
              alternates: {
                languages: Object.fromEntries(
                  Object.entries(languages).map(([locale, path]) => [locale, `${base}${path}`]),
                ),
              },
            }
          : {}),
      };
    }),
    ...['/terms', '/privacy', '/review-policy', '/right-of-reply'].map((path) => ({
      url: `${base}${path}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    })),
  ];
}
