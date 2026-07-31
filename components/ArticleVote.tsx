'use client';

import { useState } from 'react';

/**
 * "Did this article help you?" — two buttons under every article.
 *
 * The tally is not a score for its own sake. An article with many readers and a
 * falling helpful rate is one to send back to a doctor, which is the loop that
 * makes a directory trustworthy rather than merely large. Showing the count also
 * does something the incumbents do not: it admits in public when a page is not
 * working.
 *
 * No account and no cookie. The API derives an anonymous per-article key from
 * the request and stores only a salted hash, so voting cannot become a record of
 * which health articles a person read.
 *
 * A failed vote says so rather than pretending. Silently swallowing it would
 * teach readers their answer does not matter, which is the opposite of the point.
 */

interface Labels {
  question: string;
  yes: string;
  no: string;
  thanks: string;
  /** Template with `{helpful}` and `{total}` — see the dictionary. */
  tally: string;
  failed: string;
}

export function ArticleVote({
  slug,
  apiUrl,
  initialHelpful,
  initialTotal,
  labels,
}: {
  slug: string;
  apiUrl: string;
  initialHelpful: number;
  initialTotal: number;
  labels: Labels;
}) {
  const [helpful, setHelpful] = useState(initialHelpful);
  const [total, setTotal] = useState(initialTotal);
  const [voted, setVoted] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function send(isHelpful: boolean) {
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch(
        `${apiUrl}/api/v1/articles/${encodeURIComponent(slug)}/vote`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ helpful: isHelpful }),
        },
      );
      if (!res.ok) throw new Error(String(res.status));
      const article = await res.json();
      setHelpful(article.helpful_votes ?? 0);
      setTotal(article.total_votes ?? 0);
      setVoted(isHelpful);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-10 rounded-2xl border border-slate-200/70 bg-white p-5 dark:border-ink-700 dark:bg-ink-800">
      <p className="text-sm font-semibold text-brand-dark dark:text-white">
        {voted === null ? labels.question : labels.thanks}
      </p>

      {voted === null && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void send(true)}
            disabled={busy}
            className="min-h-11 rounded-full border border-slate-300 px-5 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand/5 disabled:opacity-50 dark:border-ink-700 dark:text-brand-light"
          >
            {labels.yes}
          </button>
          <button
            type="button"
            onClick={() => void send(false)}
            disabled={busy}
            className="min-h-11 rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-600 transition-colors hover:border-slate-400 disabled:opacity-50 dark:border-ink-700 dark:text-slate-300"
          >
            {labels.no}
          </button>
        </div>
      )}

      {/* Shown once anyone has answered — including when the answer was "no". */}
      {total > 0 && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {labels.tally
            .replace('{helpful}', String(helpful))
            .replace('{total}', String(total))}
        </p>
      )}

      {failed && <p className="mt-2 text-xs text-danger">{labels.failed}</p>}
    </section>
  );
}
