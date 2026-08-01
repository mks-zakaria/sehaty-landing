import Link from 'next/link';
import { articleDir, bylines, type Article } from '@/lib/articles';

/**
 * One article in a list.
 *
 * Shared by the index, the sidebar and the "read next" block so a card looks
 * the same wherever a reader meets it. The card carries its article's own
 * direction and language: a list mixing French and Arabic entries has to lay
 * each one out correctly, whichever language the interface is in.
 */
export function ArticleCard({
  article,
  validatedByLabel,
  compact = false,
}: {
  article: Article;
  validatedByLabel: string;
  compact?: boolean;
}) {
  // Named physicians are the reason to click, so they go on the card rather
  // than only on the article.
  const signed = compact ? [] : bylines(article);

  return (
    <article
      dir={articleDir(article.locale)}
      lang={article.locale}
      className={
        compact
          ? 'border-b border-slate-200/70 pb-3 last:border-0 last:pb-0 dark:border-ink-700'
          : 'animate-rise h-full rounded-2xl border border-slate-200/70 bg-white p-5 shadow-soft transition-shadow hover:shadow-md dark:border-ink-700 dark:bg-ink-800'
      }
    >
      <h3
        className={
          compact
            ? 'text-sm font-medium leading-snug text-brand-dark dark:text-slate-100'
            : 'text-lg font-semibold tracking-tight text-brand-dark dark:text-white'
        }
      >
        <Link href={`/blog/${article.slug}`} className="hover:underline">
          {article.title}
        </Link>
      </h3>

      {!compact && article.summary && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {article.summary}
        </p>
      )}

      {signed.length > 0 && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {validatedByLabel}{' '}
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
    </article>
  );
}
