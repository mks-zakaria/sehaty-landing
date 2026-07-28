import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/env';

/**
 * Generated rather than static, so the sitemap it advertises follows the
 * deployment.
 *
 * It was a fixed file naming `https://sehaty.ma/sitemap.xml` — a domain
 * registered to someone else, which serves a JSON API. Every crawler that read
 * it was sent to a sitemap that does not exist, on a site we do not own, while
 * the real sitemap sat unreferenced. The one file whose whole job is pointing
 * a crawler at the index cannot be the one file that hardcodes the domain.
 */
export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL.replace(/\/$/, '');
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
