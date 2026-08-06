import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  articleDir,
  bylines,
  getArticle,
  getArticles,
  languageAlternates,
  relatedArticles,
  type Article,
} from '@/lib/articles';
import { getLocale } from '@/lib/locale.server';
import { getDictionary, type Dictionary } from '@/lib/dictionaries';
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, graph, jsonLdScript } from '@/lib/jsonld';
import { AdSlot } from '@/components/AdSlot';
import { ArticleBody } from '@/components/ArticleBody';
import { ArticleCard } from '@/components/ArticleCard';
import { ArticleLanguages } from '@/components/ArticleLanguages';
import { ArticleVote } from '@/components/ArticleVote';
import { ArticleBeacon } from '@/components/ArticleBeacon';
import { BlogSidebar } from '@/components/BlogSidebar';
import { DoctorByline } from '@/components/DoctorByline';
import { API_URL } from '@/lib/env';
import { EDITOR } from '@/lib/editorial';

/**
 * One published article.
 *
 * The page carries three things a health page has to carry, and each is there
 * for a reason that outlives SEO:
 *
 * - **who stands behind it** — named physicians, each linked to their own page.
 *   That link is the entire consideration for the five minutes they spent
 *   reading it, and it is what a reader needs in order to weigh medical claims
 *   about their own body.
 * - **what it was drawn from** — the works cited. An article about a disease
 *   that cites nothing is indistinguishable from one a machine invented.
 * - **that it is not a consultation.** Printed on every article, not buried in
 *   the terms, because someone reading about their own symptoms at 2am is
 *   exactly the person who will act on it.
 */
export const revalidate = 3600;

/** Articles published since the last build still resolve, then get cached. */
export const dynamicParams = true;

export async function generateStaticParams() {
  // Soft: if the API is unreachable at build time, prerender nothing and let
  // `dynamicParams` serve the pages on demand — better than failing the build.
  const articles = await getArticles({ limit: 200, soft: true });
  return articles.map((article) => ({ slug: article.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: 'Snaptle' };

  const canonical = `/blog/${article.slug}`;
  const description =
    article.summary?.trim() || `${article.body.slice(0, 155).trim()}…`;

  return {
    title: `${article.title} | Snaptle`,
    description,
    alternates: { canonical, languages: languageAlternates(article) },
    openGraph: {
      title: `${article.title} | Snaptle`,
      description,
      type: 'article',
      url: canonical,
      publishedTime: article.published_at ?? undefined,
    },
  };
}

/** How this doctor's name got onto the article. */
function verdictLabel(
  verdict: ReturnType<typeof bylines>[number]['verdict'],
  t: Dictionary['blog'],
): string {
  if (verdict === 'AUTHOR') return t.author;
  if (verdict === 'RECTIFIED') return t.rectified;
  if (verdict === 'ENRICHED') return t.enriched;
  return t.validated;
}

function Signatories({ article, t }: { article: Article; t: Dictionary['blog'] }) {
  const signed = bylines(article);
  // A platform-written article carries no doctor as its author, and used to
  // carry no name at all — which on a page about someone's body reads as
  // machine output however well it cites. The editor is named instead, and
  // linked to the page that says plainly that he is not a doctor.
  const writtenByEditor = !(article.author_slug && article.author_name);

  return (
    <section className="mt-10 rounded-2xl border border-brand/15 bg-brand/5 p-5 dark:border-brand-light/15 dark:bg-brand-light/5">
      {writtenByEditor && (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t.writtenBy}{' '}
          <Link
            href={EDITOR.url}
            className="font-semibold text-brand hover:underline dark:text-brand-light"
          >
            {EDITOR.name}
          </Link>
        </p>
      )}
      {signed.length === 0 ? null : (
      <>
      <h2 className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {t.validatedBy}
      </h2>
      <ul className="mt-3 space-y-3">
        {signed.map((by) => (
          <li key={by.slug} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <DoctorByline
              articleSlug={article.slug}
              apiUrl={API_URL}
              doctorSlug={by.slug}
              doctorId={by.doctorId}
              name={by.name}
            />
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {verdictLabel(by.verdict, t)}
              {by.city ? ` · ${by.city}` : ''}
            </span>
            {/* What they corrected or added, in their words — the difference
                between a credit and a rubber stamp. */}
            {by.note && (
              <p className="w-full text-sm text-slate-600 dark:text-slate-300">{by.note}</p>
            )}
          </li>
        ))}
      </ul>
      </>
      )}
    </section>
  );
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const [article, locale, all] = await Promise.all([
    getArticle(slug),
    getLocale(),
    // Soft: a missing "related" strip is not worth failing the article over.
    getArticles({ limit: 100, soft: true }),
  ]);
  const dict = getDictionary(locale);
  const t = dict.blog;

  if (!article) {
    notFound();
  }

  const related = relatedArticles(article, all);
  const published = article.published_at
    ? new Intl.DateTimeFormat(locale === 'ary' ? 'ar-MA' : locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(article.published_at))
    : null;

  return (
    <div className="aurora min-h-screen">
      {/* MedicalWebPage + reviewedBy: the pairing that tells a search engine this
          is health content checked by named physicians. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            graph(
              articleJsonLd(article),
              // The questions the article ends with, so they can be quoted
              // rather than merely indexed.
              faqJsonLd(article.body),
              breadcrumbJsonLd([
                { name: 'Snaptle', path: '/' },
                { name: t.heading, path: '/blog' },
                { name: article.title },
              ]),
            ),
          ),
        }}
      />

      <ArticleBeacon slug={article.slug} apiUrl={API_URL} />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
        <Link
          href="/blog"
          className="text-sm text-brand hover:underline dark:text-brand-light"
        >
          ← {t.backToBlog}
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
        {/* The article carries its own direction: an Arabic article opened while
            the interface is in French must still read right-to-left. */}
        <article dir={articleDir(article.locale)} lang={article.locale}>
          <h1 className="text-fluid-h2 text-brand-dark dark:text-white">
            {article.title}
          </h1>
          {published && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {t.publishedOn} {published}
            </p>
          )}
          {article.summary && (
            <p className="mt-3 text-fluid-lead text-slate-600 dark:text-slate-300">
              {article.summary}
            </p>
          )}


          {/* Above the body, not below it: a reader who cannot read this page
              needs the other language before they start, not after. */}
          <ArticleLanguages translations={article.translations} label={t.alsoIn} />

          <ArticleBody body={article.body} />

          {/* Only illustrations that actually exist. A brief with no image is a
              note to whoever sources it, not something to show a reader. */}
          {article.images
            .filter((image) => image.url)
            .map((image) => (
              <figure key={image.url} className="mt-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.url!}
                  alt={image.alt ?? ''}
                  className="w-full rounded-2xl border border-slate-200/70 dark:border-ink-700"
                />
                {image.credit && (
                  <figcaption className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {image.credit_url ? (
                      <a href={image.credit_url} rel="noopener noreferrer" target="_blank">
                        {image.credit}
                      </a>
                    ) : (
                      image.credit
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
        </article>

        {/* After the article, before the credits: the first point at which a
            reader has finished what they came for. */}
        <AdSlot label="blog-article-end" className="mt-10" />

        <Signatories article={article} t={t} />

        {article.sources.length > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t.sources}
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {article.sources.map((source) => (
                <li key={`${source.work}-${source.locator ?? ''}`}>
                  {source.work}
                  {source.locator ? ` — ${source.locator}` : ''}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ArticleVote
          slug={article.slug}
          apiUrl={API_URL}
          initialHelpful={article.helpful_votes}
          initialTotal={article.total_votes}
          labels={{
            question: t.voteQuestion,
            yes: t.voteYes,
            no: t.voteNo,
            thanks: t.voteThanks,
            tally: t.voteTally,
            failed: t.voteFailed,
          }}
        />

        {/* Never in the footer, never in the terms: the person most likely to act
            on this is reading about their own symptoms right now. */}
        <p className="mt-8 rounded-2xl border border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300">
          {t.disclaimer}
        </p>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t.related}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((next) => (
                <ArticleCard
                  key={next.slug}
                  article={next}
                  validatedByLabel={t.validatedBy}
                />
              ))}
            </div>
          </section>
        )}
          </div>

          <BlogSidebar
            recent={all}
            locale={locale}
            dict={dict}
            currentSlug={article.slug}
          />
        </div>
      </main>
    </div>
  );
}
