import { API_URL } from './env';

/**
 * Published medical articles — the SEO surface the directory alone cannot be.
 *
 * Three thousand listings that differ only by name and street are exactly what a
 * crawler declines to index. Articles about the conditions people actually search
 * for are the antidote, and unlike the listings they cannot be scraped back off
 * us.
 *
 * Two shapes arrive on the same route and render the same way:
 *
 * - a doctor's own answer to a patient question — `author` is them;
 * - an article written from the medical literature — no author, `sources` names
 *   the works, and `validations` names the doctors who put their name to it.
 *
 * Both are read-only here. Failures return null or an empty list rather than
 * throwing, for the same reason as the doctor pages: a build must not hard-fail
 * on a backend blip, and a page that renders slightly less is better than a 500.
 */

/**
 * One illustration. `brief` describes what the picture should show and arrives
 * with the draft; `url` appears only once a real image has been sourced, so an
 * entry with no url renders nothing — a fabricated medical diagram is worse than
 * none, because a reader trusts a picture far more readily than a sentence and
 * cannot check it.
 */
export interface ArticleImage {
  brief: string | null;
  alt: string | null;
  url: string | null;
  credit: string | null;
  credit_url: string | null;
}

/** One work a platform-written article was drawn from. */
export interface ArticleSource {
  work: string;
  locator: string | null;
}

/**
 * A doctor who put their name to an article.
 *
 * `slug` is the link back to their page — the entire consideration for the five
 * minutes they spent reading it, and the internal link that makes an article
 * worth publishing for the directory as well as for the reader.
 */
export interface ArticleValidation {
  doctor_id: number;
  full_name: string | null;
  slug: string | null;
  city: string | null;
  verdict: 'VALIDATED' | 'RECTIFIED' | 'ENRICHED';
  note: string | null;
  validated_at: string | null;
}

/**
 * The same answer published in another language.
 *
 * Carries the title, not just the language code: a switch showing "العربية"
 * alone asks the reader to trust that the other page is the same article.
 */
export interface ArticleTranslation {
  locale: string;
  slug: string;
  title: string;
}

/** Mirrors core's `ArticleView` (`GET /api/v1/articles/{slug}`). */
export interface Article {
  id: number;
  slug: string;
  title: string;
  summary: string | null;
  body: string;
  locale: string;
  /** Groups the language versions of one answer. Null when it has no pair. */
  topic_key: string | null;
  /** Other published languages of this same answer. */
  translations: ArticleTranslation[];
  specialty_slug: string | null;
  status: string;
  published_at: string | null;
  author_id: number | null;
  author_name: string | null;
  author_slug: string | null;
  author_city: string | null;
  sources: ArticleSource[];
  images: ArticleImage[];
  validations: ArticleValidation[];
  /** Readers' answers to "did this help you?". */
  helpful_votes: number;
  total_votes: number;
}

/** Cache tag for one article; lets an edit be pushed live via /api/revalidate. */
export function articleTag(slug: string): string {
  return `article:${slug}`;
}

/** Cache tag for the index and the sitemap. */
export const ARTICLES_TAG = 'articles';

/**
 * The API refuses anything above this and returns 422, which `res.ok` turns into
 * an empty list — a silent, total failure that looks exactly like "no articles
 * published yet". Clamped here so no caller can ask for a number that quietly
 * empties the page it was trying to fill.
 */
export const MAX_ARTICLES = 200;

/**
 * True while `next build` is prerendering.
 *
 * A build must never depend on a live API: CI has no route to it, and a
 * momentary blip should not fail a deploy. So the fetches below degrade
 * quietly during the build and are strict at runtime, which is where a wrong
 * answer gets cached and served to readers.
 */
const IS_BUILD = process.env.NEXT_PHASE === 'phase-production-build';

/**
 * Fetch, retrying once on a transient failure.
 *
 * The droplet occasionally takes a few seconds — a redeploy, a maintenance job
 * — and one retry absorbs that. Without it the choice is between caching a
 * wrong 404 and showing a 500, when the honest answer is simply "ask again".
 * A 404 is never retried: it is an answer, not a failure.
 */
async function fetchOnce(url: string, init: RequestInit): Promise<Response> {
  let last: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, init);
      if (res.ok || res.status === 404) return res;
      last = new Error(`HTTP ${res.status}`);
    } catch (error) {
      last = error;
    }
    if (attempt === 0) await new Promise((r) => setTimeout(r, 300));
  }
  throw last instanceof Error ? last : new Error(String(last));
}

/**
 * Fetch the list.
 *
 * Throws when the API cannot be reached, rather than returning an empty list.
 * An empty list is indistinguishable from "nothing published yet", and under
 * ISR that emptiness is then cached for an hour — so a two-second API blip
 * would blank the blog index, and empty the sitemap, until the window expired.
 * Throwing keeps the last good page being served instead.
 *
 * Pass `soft` where the articles decorate a page rather than being its reason
 * to exist — a missing "related" strip is not worth failing an article over.
 */
export async function getArticles(
  params: {
    specialty?: string;
    locale?: string;
    limit?: number;
    soft?: boolean;
  } = {},
): Promise<Article[]> {
  const qs = new URLSearchParams();
  if (params.specialty) qs.set('specialty', params.specialty);
  if (params.locale) qs.set('locale', params.locale);
  qs.set('limit', String(Math.min(params.limit ?? 100, MAX_ARTICLES)));
  try {
    const res = await fetchOnce(`${API_URL}/api/v1/articles?${qs.toString()}`, {
      next: { revalidate: 3600, tags: [ARTICLES_TAG] },
    });
    if (!res.ok) throw new Error(`articles list: HTTP ${res.status}`);
    const articles = await res.json();
    return Array.isArray(articles) ? (articles as Article[]) : [];
  } catch (error) {
    if (params.soft || IS_BUILD) return [];
    throw error;
  }
}

/**
 * A slug as it should be sent to the API, whatever state the router handed it in.
 *
 * Next gives a dynamic param back percent-encoded when it contains non-ASCII, so
 * encoding it again produces `%25D8%25A7...` and the API returns nothing. Pure
 * ASCII slugs are unaffected by either path, which is exactly why this went
 * unnoticed: every French article worked and every Arabic one 404'd.
 */
export function decodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    // A stray `%` that is not an escape — send it as it came rather than throw.
    return slug;
  }
}

/**
 * Fetch one article, or null when it genuinely does not exist.
 *
 * Only a 404 from the API means "no such article". Anything else — a timeout, a
 * 502, a connection reset — is the API having a moment, and returning null for
 * those makes the page call `notFound()`. Under ISR that 404 is then cached and
 * served to whoever asks next, including a crawler, which reads it as "this
 * page is gone" rather than "try again". A blip must not be able to delist an
 * article, so everything that is not a 404 throws.
 */
export async function getArticle(slug: string): Promise<Article | null> {
  const res = await fetchOnce(
    `${API_URL}/api/v1/articles/${encodeURIComponent(decodeSlug(slug))}`,
    { next: { revalidate: 3600, tags: [articleTag(decodeSlug(slug))] } },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`article ${slug}: HTTP ${res.status}`);
  return (await res.json()) as Article;
}

/**
 * Everyone whose name is on the article, author first.
 *
 * The author and the validators are the same thing to a reader — a named
 * physician standing behind the text — so the page shows one list rather than
 * making them work out the difference between a byline and an endorsement.
 * Entries with no page to link to are dropped: an unlinked name on a medical
 * article is a claim the reader cannot check.
 */
export function bylines(article: Article): Array<{
  name: string;
  slug: string;
  doctorId: number;
  city: string | null;
  verdict: ArticleValidation['verdict'] | 'AUTHOR';
  note: string | null;
}> {
  const out = [];
  if (article.author_slug && article.author_name) {
    out.push({
      name: article.author_name,
      slug: article.author_slug,
      doctorId: article.author_id ?? 0,
      city: article.author_city,
      verdict: 'AUTHOR' as const,
      note: null,
    });
  }
  for (const v of article.validations) {
    if (!v.slug || !v.full_name) continue;
    out.push({
      name: v.full_name,
      slug: v.slug,
      doctorId: v.doctor_id,
      city: v.city,
      verdict: v.verdict,
      note: v.note,
    });
  }
  return out;
}

/**
 * Direction for an article's own text.
 *
 * An article carries its own language, which is not necessarily the one the
 * reader is browsing in: an Arabic article opened while the interface is in
 * French must still be laid out right-to-left. Keyed off the article rather
 * than the UI, or half the library renders backwards.
 */
export function articleDir(locale: string): 'rtl' | 'ltr' {
  return locale === 'ar' || locale === 'ary' ? 'rtl' : 'ltr';
}

/** How many published articles exist in each language, most first. */
export function countByLocale(articles: Article[]): Array<[string, number]> {
  const counts = new Map<string, number>();
  for (const article of articles) {
    counts.set(article.locale, (counts.get(article.locale) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

function publishedAt(article: Article): number {
  return article.published_at ? Date.parse(article.published_at) : 0;
}

/**
 * What to read next.
 *
 * Ranked rather than filtered, so the block is never empty: an article on a
 * subject nobody else has written about yet still gets neighbours. Same
 * specialty counts for more than same language, because a reader who came for
 * the heart is more likely to want the other heart article than an unrelated
 * one they happen to be able to read — but language still counts, since a
 * suggestion nobody can read is not a suggestion.
 *
 * The article itself is excluded by slug, not by identity: the index and the
 * detail page fetch separately and would otherwise recommend the page you are
 * already on.
 */
export function relatedArticles(
  article: Pick<Article, 'slug' | 'locale' | 'specialty_slug'>,
  all: Article[],
  limit = 4,
): Article[] {
  return all
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      let score = 0;
      if (
        candidate.specialty_slug &&
        candidate.specialty_slug === article.specialty_slug
      ) {
        score += 3;
      }
      if (candidate.locale === article.locale) score += 2;
      return { candidate, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score || publishedAt(b.candidate) - publishedAt(a.candidate),
    )
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

/**
 * hreflang map for an article and its other languages.
 *
 * Without this, the French and Arabic versions of one answer look to a crawler
 * like two pages competing for the same subject, and it picks one. With it they
 * are one answer with two addresses, and each is served to the readers whose
 * language it is in.
 *
 * The article lists itself as well as its counterparts, because the annotation
 * has to be reciprocal to be believed. `x-default` points at the French version
 * when there is one: it is the site's default language, and it is what a reader
 * outside both audiences should land on.
 */
export function languageAlternates(
  article: Article,
  all?: Article[],
): Record<string, string> {
  // The detail read embeds the other languages; the list read does not, because
  // resolving them per row would cost a query per article. Where a list is at
  // hand — the sitemap has one — the pairs are recovered from the topic key
  // they already carry, which is the same grouping by another route.
  const siblings = all
    ? all
        .filter(
          (other) =>
            other.slug !== article.slug &&
            !!article.topic_key &&
            other.topic_key === article.topic_key,
        )
        .map((other) => ({ locale: other.locale, slug: other.slug }))
    : article.translations.map((t) => ({ locale: t.locale, slug: t.slug }));

  const versions = [{ locale: article.locale, slug: article.slug }, ...siblings];
  if (versions.length < 2) return {};

  const languages: Record<string, string> = {};
  for (const version of versions) {
    languages[version.locale] = `/blog/${version.slug}`;
  }
  const fallback = versions.find((v) => v.locale === 'fr') ?? versions[0];
  languages['x-default'] = `/blog/${fallback.slug}`;
  return languages;
}
