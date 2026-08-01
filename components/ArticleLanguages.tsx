import type { ArticleTranslation } from '@/lib/articles';
import { articleDir } from '@/lib/articles';
import { isLocale, localeLabels } from '@/lib/i18n';

/**
 * The same answer, in the other language it was written in.
 *
 * Distinct from the site's language switcher, which changes the interface and
 * leaves you on the page you were reading. This moves you to a different
 * article — the counterpart written from the same sources — so it is a link and
 * not a toggle, and it names the article it leads to rather than only its
 * language. A reader handed "العربية" has to take it on faith that the other
 * page is the same piece; showing the title lets them see that it is.
 *
 * Renders nothing when there is no counterpart published, which is the normal
 * state for a doctor's own answer.
 */
export function ArticleLanguages({
  translations,
  label,
}: {
  translations: ArticleTranslation[];
  label: string;
}) {
  if (translations.length === 0) return null;

  return (
    <nav
      aria-label={label}
      className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-brand/15 bg-brand/5 px-4 py-3 dark:border-brand-light/15 dark:bg-brand-light/5"
    >
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </span>
      {translations.map((other) => (
        <a
          key={other.slug}
          // A plain anchor, not `next/link`. This is a full switch to a
          // different article in another script, so client-side prefetching
          // buys a reader nothing — and resolving a non-ASCII dynamic route on
          // the server is what made one of these pages return a 500 while its
          // identical sibling rendered.
          href={`/blog/${encodeURIComponent(other.slug)}`}
          // The link text is in the target language, so it must carry that
          // language's direction even inside a page laid out the other way.
          lang={other.locale}
          dir={articleDir(other.locale)}
          title={other.title}
          className="rounded-full bg-white px-3 py-1 text-sm font-medium text-brand shadow-sm transition-colors hover:text-brand-dark dark:bg-white/10 dark:text-brand-light"
        >
          {isLocale(other.locale) ? localeLabels[other.locale] : other.locale}
        </a>
      ))}
    </nav>
  );
}
