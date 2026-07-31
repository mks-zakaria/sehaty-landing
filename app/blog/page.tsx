import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles, bylines } from '@/lib/articles';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';

/**
 * The index of published articles.
 *
 * This page exists to be crawled. The directory alone is three thousand listings
 * differing by name and street, which is the shape a search engine indexes
 * shallowly if at all; articles about the conditions people actually search for
 * are what give the domain something to rank on, and every one of them links to
 * the doctors who signed it.
 *
 * Regenerated hourly, and on demand when an article is published — a piece of
 * content nobody can find for an hour after publication is a piece of content
 * that missed its moment.
 */
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return {
    title: `${dict.blog.heading} | Sehaty`,
    description: dict.blog.subtitle,
    alternates: { canonical: '/blog' },
    openGraph: {
      title: `${dict.blog.heading} | Sehaty`,
      description: dict.blog.subtitle,
      type: 'website',
      url: '/blog',
    },
  };
}

export default async function BlogIndex() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.blog;
  const articles = await getArticles({ limit: 100 });

  return (
    <div className="aurora min-h-screen">
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
        <h1 className="text-fluid-h2 text-brand-dark dark:text-white">{t.heading}</h1>
        <p className="mt-3 text-fluid-lead text-slate-600 dark:text-slate-300">
          {t.subtitle}
        </p>

        {articles.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-slate-200/70 bg-white p-6 text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300">
            {t.empty}
          </p>
        ) : (
          <ul className="mt-10 space-y-4">
            {articles.map((article) => {
              // Named physicians are the reason to click, so they go on the card
              // rather than only on the article.
              const signed = bylines(article);
              return (
                <li
                  key={article.slug}
                  className="animate-rise rounded-2xl border border-slate-200/70 bg-white p-5 shadow-soft dark:border-ink-700 dark:bg-ink-800"
                >
                  <h2 className="text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
                    <Link href={`/blog/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h2>
                  {article.summary && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {article.summary}
                    </p>
                  )}
                  {signed.length > 0 && (
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      {t.validatedBy}{' '}
                      {signed.map((by, i) => (
                        <span key={by.slug}>
                          {i > 0 && ', '}
                          <Link
                            href={`/dr/${by.slug}`}
                            className="font-medium text-brand hover:underline dark:text-brand-light"
                          >
                            {by.name}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
