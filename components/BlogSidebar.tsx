import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { ArticleCard } from '@/components/ArticleCard';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import type { Article } from '@/lib/articles';
import type { Dictionary } from '@/lib/dictionaries';
import type { Locale } from '@/lib/i18n';

function Widget({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-soft dark:border-ink-700 dark:bg-ink-800">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/**
 * The column beside the articles.
 *
 * Sticky on a wide screen and stacked underneath on a phone, which is where
 * most of this traffic will read it. The order is deliberate: the language
 * control first because a reader who cannot read the page needs it before
 * anything else, then what to read next, then the reserved advertising slot
 * last — a sidebar that opens with an advert is one nobody scrolls.
 */
export function BlogSidebar({
  recent,
  locale,
  dict,
  currentSlug,
}: {
  recent: Article[];
  locale: Locale;
  dict: Dictionary;
  currentSlug?: string;
}) {
  const t = dict.blog;
  const list = recent.filter((article) => article.slug !== currentSlug).slice(0, 5);

  return (
    <aside className="space-y-5 lg:sticky lg:top-6">
      <Widget title={t.languageWidget}>
        <LanguageSwitcher current={locale} label={dict.switcher.label} />
        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t.languageHint}
        </p>
      </Widget>

      {list.length > 0 && (
        <Widget title={t.recent}>
          <div className="space-y-3">
            {list.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                validatedByLabel={t.validatedBy}
                compact
              />
            ))}
          </div>
        </Widget>
      )}

      <Widget title={t.forDoctors}>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.forDoctorsBody}
        </p>
        <Link
          href="/"
          className="mt-3 inline-block text-sm font-medium text-brand hover:underline dark:text-brand-light"
        >
          {t.forDoctorsCta} →
        </Link>
      </Widget>

      <AdSlot label="blog-sidebar" className="min-h-60" />
    </aside>
  );
}
