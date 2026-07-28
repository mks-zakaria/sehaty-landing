import Image from 'next/image';
import type { Doctor, RatingSummary } from '@/lib/doctors';
import { specialtyLabel } from '@/lib/doctors';
import type { Locale } from '@/lib/i18n';
import { formatLocation } from '@/lib/format';

function initials(fullName: string): string {
  return fullName
    .replace(/^Dr\.?\s*/i, '')
    .split(/\s+/)
    .map((p) => p[0] ?? '')
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-hidden className="tracking-tight text-amber-400">
      {'★'.repeat(full)}
      <span className="text-slate-300 dark:text-ink-700">
        {'★'.repeat(Math.max(0, 5 - full))}
      </span>
    </span>
  );
}

function VerifiedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-2.5 py-0.5 text-xs font-semibold text-brand-mint-deep dark:border-brand-mint/25 dark:bg-brand-mint/15 dark:text-brand-mint">
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-3.5 w-3.5"
      >
        <path
          fillRule="evenodd"
          d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.3 3.29 6.8-6.8a1 1 0 0 1 1.4 0Z"
          clipRule="evenodd"
        />
      </svg>
      {label}
    </span>
  );
}

export function DoctorHeader({
  doctor,
  rating,
  labels,
  locale,
}: {
  doctor: Doctor;
  rating?: RatingSummary | null;
  labels: { verified: string; reviews: (n: number) => string };
  locale: Locale;
}) {
  // Strict equality is load-bearing. Most pages are LISTED — published from a
  // public directory, nobody spoken to — and they must render fully without the
  // badge. Anything looser here re-badges several thousand doctors whose
  // licences no one has seen, which is the platform's credibility spent for
  // nothing.
  const isVerified = doctor.verification_status?.toUpperCase() === 'VERIFIED';
  const location = formatLocation(doctor.address, doctor.city, locale);

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      {doctor.photo_url ? (
        <Image
          src={doctor.photo_url}
          alt={doctor.full_name}
          width={96}
          height={96}
          unoptimized
          className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-brand/20 ring-offset-2 ring-offset-white dark:ring-brand-light/25 dark:ring-offset-ink-800"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand/15 to-brand-mint/15 text-2xl font-bold text-brand ring-2 ring-brand/15 ring-offset-2 ring-offset-white dark:from-brand-light/20 dark:to-brand-mint/20 dark:text-brand-light dark:ring-brand-light/20 dark:ring-offset-ink-800"
        >
          {initials(doctor.full_name)}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-brand-dark sm:text-3xl dark:text-white">
            {doctor.full_name}
          </h1>
          {isVerified && <VerifiedBadge label={labels.verified} />}
        </div>

        {doctor.specialties.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {doctor.specialties.map((s) => (
              <span
                key={s.slug}
                className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand dark:bg-brand-light/15 dark:text-brand-light"
              >
                {specialtyLabel(s, locale)}
              </span>
            ))}
          </div>
        )}

        {location && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 text-slate-400 dark:text-slate-500"
            >
              <path
                fillRule="evenodd"
                d="M10 2a6 6 0 0 0-6 6c0 4.2 5.2 9.4 5.4 9.6a.8.8 0 0 0 1.2 0C10.8 17.4 16 12.2 16 8a6 6 0 0 0-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
                clipRule="evenodd"
              />
            </svg>
            {location}
          </p>
        )}

        {rating && (
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Stars rating={rating.average} />
            <span className="font-semibold text-brand-dark dark:text-white">
              {rating.average.toFixed(1)}
            </span>
            <span className="text-slate-400 dark:text-slate-500">
              {labels.reviews(rating.count)}
            </span>
          </p>
        )}
      </div>
    </header>
  );
}
