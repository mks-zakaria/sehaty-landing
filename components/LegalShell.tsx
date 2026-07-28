import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/env';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';

interface LegalShellProps {
  /** Page title shown as the H1. */
  title: string;
  /** Short one-line summary displayed under the title. */
  intro: string;
  /** Human-readable date, e.g. "15 juillet 2026". */
  lastUpdated: string;
  children: React.ReactNode;
}

/**
 * Shared visual shell for the public legal pages (Terms, Privacy, Review
 * Policy, Right-of-Reply). Renders a consistent header with the title, a
 * "last updated" line and a prominent draft/legal-review banner so every legal
 * page carries the same disclaimer in the same place. Async server component:
 * the chrome (back-link, labels, draft banner, contact line) is read from the
 * dictionary for the active locale (French, Arabic or Darija). RTL is handled
 * globally via `<html dir>`; alignment uses logical Tailwind classes.
 */
export async function LegalShell({
  title,
  intro,
  lastUpdated,
  children,
}: LegalShellProps) {
  const t = getDictionary(await getLocale());

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <nav className="mb-8 text-sm">
        <Link
          href="/"
          className="font-medium text-brand hover:text-brand-dark"
        >
          {t.legal.backHome}
        </Link>
      </nav>

      <header className="border-b border-slate-100 pb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-lg text-slate-600">{intro}</p>
        <p className="mt-4 text-sm text-slate-400">
          {t.legal.lastUpdatedLabel}&nbsp;: {lastUpdated}
        </p>
      </header>

      {/* Draft / pending legal review banner — required on every legal page. */}
      <div
        role="note"
        className="mt-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
      >
        <p className="font-semibold">{t.legal.draftTitle}</p>
        <p className="mt-1 leading-relaxed">{t.legal.draftBody}</p>
      </div>

      <article className="legal-prose mt-10">{children}</article>

      <footer className="mt-12 border-t border-slate-100 pt-6 text-sm text-slate-400">
        <p>
          {t.legal.contactQuestion}{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-brand hover:text-brand-dark"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
