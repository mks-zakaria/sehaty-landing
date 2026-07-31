import type { Doctor } from '@/lib/doctors';
import type { Dictionary } from '@/lib/dictionaries';
import type { Locale } from '@/lib/i18n';
import { formatMad, languageNames } from '@/lib/format';
import { BookCta } from './BookCta';

/**
 * The two facts a patient checks before anything else — what it costs and
 * whether they will be understood — plus the desktop booking call to action.
 *
 * Shared by every design so the wording and the fallbacks stay identical; what a
 * design chooses is the *shape*: two cards, one inline row, or a stacked list in
 * a sidebar.
 */

interface FactsProps {
  doctor: Doctor;
  locale: Locale;
  t: Dictionary['doctor'];
  /** `cards` for a roomy page, `inline` for a dense one, `list` for a sidebar. */
  variant?: 'cards' | 'inline' | 'list';
  className?: string;
}

export function KeyFacts({
  doctor,
  locale,
  t,
  variant = 'cards',
  className = '',
}: FactsProps) {
  const fee =
    doctor.consultation_fee != null ? formatMad(doctor.consultation_fee, locale) : null;
  const languages =
    doctor.languages.length > 0 ? languageNames(doctor.languages, locale) : null;

  // Nothing on file: render nothing rather than a pair of empty boxes.
  if (!fee && !languages) return null;

  const entries = [
    fee ? { key: 'fee', label: t.fee, value: fee } : null,
    languages ? { key: 'languages', label: t.languages, value: languages } : null,
  ].filter((e): e is { key: string; label: string; value: string } => e !== null);

  if (variant === 'inline') {
    return (
      <dl className={`flex flex-wrap items-center gap-2 ${className}`}>
        {entries.map((entry) => (
          <div
            key={entry.key}
            className="flex items-baseline gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm dark:border-ink-700 dark:bg-ink-800"
          >
            <dt className="text-slate-500 dark:text-slate-400">{entry.label}</dt>
            <dd className="font-semibold text-brand-dark dark:text-white">{entry.value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  if (variant === 'list') {
    return (
      <dl className={`space-y-3 ${className}`}>
        {entries.map((entry) => (
          <div key={entry.key}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {entry.label}
            </dt>
            <dd className="mt-0.5 font-semibold text-brand-dark dark:text-white">
              {entry.value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {entries.map((entry) => (
        <div
          key={entry.key}
          className="rounded-2xl border border-brand/10 bg-brand/5 p-4 dark:border-brand-light/10 dark:bg-brand-light/5"
        >
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {entry.label}
          </dt>
          <dd className="mt-1 text-lg font-semibold text-brand-dark dark:text-white">
            {entry.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Booking, for screens wide enough that the sticky mobile bar is hidden.
 *
 * A lapsed subscription hides the button and says why: the page, the QR code and
 * the phone number all keep working, and a patient reading "call the cabinet" is
 * far better served than one clicking a button that leads to an empty agenda.
 */
export function BookingBlock({
  doctor,
  refTag,
  t,
  className = '',
}: {
  doctor: Doctor;
  refTag?: string;
  t: Dictionary['doctor'];
  className?: string;
}) {
  return (
    <div className={`hidden sm:block ${className}`}>
      {doctor.booking_enabled ? (
        <BookCta
          slug={doctor.slug}
          refCode={refTag}
          label={t.book}
          className="w-full sm:w-auto"
        />
      ) : (
        <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300">
          <span className="font-semibold">{t.bookingUnavailable}</span> {t.callInstead}
        </p>
      )}
    </div>
  );
}
