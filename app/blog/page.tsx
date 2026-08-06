import type { Metadata } from 'next';
import { AdSlot } from '@/components/AdSlot';
import { BlogLanguageFilter, type LanguageOption } from '@/components/BlogLanguageFilter';
import { BlogSidebar } from '@/components/BlogSidebar';
import { countByLocale, getArticles } from '@/lib/articles';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import { localeLabels, isLocale } from '@/lib/i18n';

/**
 * The index of published articles.
 *
 * This page exists to be crawled. The directory alone is three thousand listings
 * differing by name and street, which is the shape a search engine indexes
 * shallowly if at all; articles about the conditions people actually search for
 * are what give the domain something to rank on, and every one of them links to
 * the doctors who signed it.
 *
 * Laid out as a blog rather than a bare list — article column, sidebar of
 * widgets, reserved advertising placements — because that is the shape a reader
 * already knows how to use, and because deciding where advertising goes while
 * the page is being built is the only way to keep it out of the middle of a
 * paragraph about someone's symptoms later.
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
    title: `${dict.blog.heading} | Snaptle`,
    description: dict.blog.subtitle,
    alternates: { canonical: '/blog' },
    openGraph: {
      title: `${dict.blog.heading} | Snaptle`,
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

  const counts = countByLocale(articles);
  const options: LanguageOption[] = [
    { value: '', label: t.allLanguages, count: articles.length },
    ...counts.map(([value, count]) => ({
      // An article may carry a locale the interface does not offer; show the
      // raw tag rather than dropping the articles.
      label: isLocale(value) ? localeLabels[value] : value,
      value,
      count,
    })),
  ];

  // Open on the reader's own language when there is something to read in it,
  // otherwise on everything — a blog that greets you empty because you switched
  // the interface looks broken rather than filtered.
  const initial = counts.some(([value]) => value === locale) ? locale : '';

  return (
    <div className="aurora min-h-screen">
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
        <header className="max-w-3xl">
          <h1 className="text-fluid-h2 text-brand-dark dark:text-white">{t.heading}</h1>
          <p className="mt-3 text-fluid-lead text-slate-600 dark:text-slate-300">
            {t.subtitle}
          </p>
        </header>

        <AdSlot label="blog-index-leaderboard" className="mt-8" />

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            {articles.length === 0 ? (
              <p className="rounded-2xl border border-slate-200/70 bg-white p-6 text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300">
                {t.empty}
              </p>
            ) : (
              <BlogLanguageFilter
                articles={articles}
                options={options}
                initial={initial}
                validatedByLabel={t.validatedBy}
                emptyLabel={t.empty}
              />
            )}
          </div>

          <BlogSidebar recent={articles} locale={locale} dict={dict} />
        </div>
      </main>
    </div>
  );
}
