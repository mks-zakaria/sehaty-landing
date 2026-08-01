'use client';

import { useState } from 'react';
import { ArticleCard } from '@/components/ArticleCard';
import type { Article } from '@/lib/articles';

export interface LanguageOption {
  /** Article locale, or '' for "all languages". */
  value: string;
  label: string;
  count: number;
}

/**
 * The article list, filtered by the language the articles are written in.
 *
 * Deliberately separate from the site's language switcher, which changes the
 * interface. They are different questions — a Moroccan reader may browse a
 * French interface and want to read in Arabic — and conflating them means a
 * reader who switches the interface silently loses half the library.
 *
 * Filtering happens in the browser over an already-fetched list rather than by
 * URL. The library is small enough that it is instant, the page stays
 * statically generated, and `/blog` keeps one URL instead of minting a
 * near-duplicate per language for a crawler to sort out.
 */
export function BlogLanguageFilter({
  articles,
  options,
  initial,
  validatedByLabel,
  emptyLabel,
}: {
  articles: Article[];
  options: LanguageOption[];
  initial: string;
  validatedByLabel: string;
  emptyLabel: string;
}) {
  const [selected, setSelected] = useState(initial);
  const shown = selected
    ? articles.filter((article) => article.locale === selected)
    : articles;

  return (
    <>
      {options.length > 1 && (
        <div
          role="group"
          className="mb-6 flex flex-wrap items-center gap-2 border-b border-slate-200/70 pb-4 dark:border-ink-700"
        >
          {options.map((option) => {
            const active = option.value === selected;
            return (
              <button
                key={option.value || 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(option.value)}
                className={
                  active
                    ? 'rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white shadow-sm'
                    : 'rounded-full border border-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-500 transition-colors hover:border-brand hover:text-brand dark:border-ink-700 dark:text-slate-400 dark:hover:text-brand-light'
                }
              >
                {option.label}
                <span className="ms-1.5 font-normal opacity-70">{option.count}</span>
              </button>
            );
          })}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-slate-200/70 bg-white p-6 text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300">
          {emptyLabel}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              validatedByLabel={validatedByLabel}
            />
          ))}
        </div>
      )}
    </>
  );
}
