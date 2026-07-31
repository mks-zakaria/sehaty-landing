import Image from 'next/image';
import type { Doctor, RatingSummary } from '@/lib/doctors';
import { specialtyLabel } from '@/lib/doctors';
import type { Locale } from '@/lib/i18n';
import { formatLocation } from '@/lib/format';

/**
 * Who this is: photo, name, specialties, where, and how they are rated.
 *
 * The four page designs arrange the same five facts differently — `variant` is
 * that arrangement, and it is the only thing they get to change. Every design
 * shows the whole identity block, and the VERIFIED badge is drawn by exactly one
 * piece of code, because "is this doctor verified" is a claim the platform makes
 * and must not vary with a styling choice.
 */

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
      <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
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

function Photo({
  doctor,
  size,
  shape = 'round',
}: {
  doctor: Doctor;
  size: number;
  shape?: 'round' | 'rounded';
}) {
  const radius = shape === 'round' ? 'rounded-full' : 'rounded-2xl';
  const box = { width: size, height: size };

  if (doctor.photo_url) {
    return (
      <Image
        src={doctor.photo_url}
        alt={doctor.full_name}
        width={size}
        height={size}
        unoptimized
        style={box}
        className={`shrink-0 ${radius} object-cover ring-2 ring-brand/20 ring-offset-2 ring-offset-white dark:ring-brand-light/25 dark:ring-offset-ink-800`}
      />
    );
  }
  return (
    <div
      aria-hidden
      style={box}
      className={`flex shrink-0 items-center justify-center ${radius} bg-gradient-to-br from-brand/15 to-brand-mint/15 font-bold text-brand ring-2 ring-brand/15 ring-offset-2 ring-offset-white dark:from-brand-light/20 dark:to-brand-mint/20 dark:text-brand-light dark:ring-brand-light/20 dark:ring-offset-ink-800`}
    >
      <span style={{ fontSize: Math.max(14, Math.round(size / 3.6)) }}>
        {initials(doctor.full_name)}
      </span>
    </div>
  );
}

function LocationLine({ location, className = '' }: { location: string; className?: string }) {
  if (!location) return null;
  return (
    <p
      className={`flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 ${className}`}
    >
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
  );
}

function RatingLine({
  rating,
  labels,
  className = '',
}: {
  rating: RatingSummary;
  labels: { reviews: (n: number) => string };
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 ${className}`}
    >
      <Stars rating={rating.average} />
      <span className="font-semibold text-brand-dark dark:text-white">
        {rating.average.toFixed(1)}
      </span>
      <span className="text-slate-400 dark:text-slate-500">
        {labels.reviews(rating.count)}
      </span>
    </p>
  );
}

export type HeaderVariant = 'default' | 'banner' | 'row' | 'aside';

interface DoctorHeaderProps {
  doctor: Doctor;
  rating?: RatingSummary | null;
  labels: { verified: string; reviews: (n: number) => string };
  locale: Locale;
  /** Which design is asking. */
  variant?: HeaderVariant;
  /**
   * One line under the name: the doctor's own tagline when they have written
   * one, otherwise the specialty's factual strapline. Resolved by the caller.
   */
  strapline?: string | null;
}

export function DoctorHeader({
  doctor,
  rating,
  labels,
  locale,
  variant = 'default',
  strapline,
}: DoctorHeaderProps) {
  // Strict equality is load-bearing. Most pages are LISTED — published from a
  // public directory, nobody spoken to — and they must render fully without the
  // badge. Anything looser here re-badges several thousand doctors whose
  // licences no one has seen, which is the platform's credibility spent for
  // nothing.
  const isVerified = doctor.verification_status?.toUpperCase() === 'VERIFIED';
  const location = formatLocation(doctor.address, doctor.city, locale);
  const specialties = doctor.specialties.map((s) => specialtyLabel(s, locale));

  if (variant === 'banner') {
    // Editorial: the doctor is the cover of their own page.
    return (
      <header className="flex flex-col items-center text-center">
        <Photo doctor={doctor} size={128} />
        <h1 className="mt-5 text-fluid-h2 text-brand-dark dark:text-white">
          {doctor.full_name}
        </h1>
        {specialties.length > 0 && (
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--accent)]">
            {specialties.join(' · ')}
          </p>
        )}
        {strapline && (
          <p className="mt-3 max-w-xl text-fluid-lead text-slate-600 dark:text-slate-300">
            {strapline}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {isVerified && <VerifiedBadge label={labels.verified} />}
          <LocationLine location={location} />
          {rating && <RatingLine rating={rating} labels={labels} />}
        </div>
      </header>
    );
  }

  if (variant === 'row') {
    // Compact: identity in the smallest honest amount of vertical space.
    return (
      <header>
        <div className="flex items-center gap-3">
          <Photo doctor={doctor} size={56} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-xl font-bold tracking-tight text-brand-dark dark:text-white">
                {doctor.full_name}
              </h1>
              {isVerified && <VerifiedBadge label={labels.verified} />}
            </div>
            {specialties.length > 0 && (
              <p className="truncate text-sm text-[color:var(--accent)]">
                {specialties.join(' · ')}
              </p>
            )}
          </div>
        </div>
        {strapline && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {strapline}
          </p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <LocationLine location={location} />
          {rating && <RatingLine rating={rating} labels={labels} />}
        </div>
      </header>
    );
  }

  if (variant === 'aside') {
    // Clinique: a square portrait beside the practice, which leads the page.
    return (
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        <Photo doctor={doctor} size={88} shape="rounded" />
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-brand-dark dark:text-white">
              {doctor.full_name}
            </h1>
            {isVerified && <VerifiedBadge label={labels.verified} />}
          </div>
          {specialties.length > 0 && (
            <p className="text-sm font-semibold text-[color:var(--accent)]">
              {specialties.join(' · ')}
            </p>
          )}
          {strapline && (
            <p className="text-sm text-slate-600 dark:text-slate-300">{strapline}</p>
          )}
          {rating && <RatingLine rating={rating} labels={labels} />}
        </div>
      </header>
    );
  }

  // Classic — the arrangement every page published so far already has.
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      <Photo doctor={doctor} size={96} />

      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-brand-dark sm:text-3xl dark:text-white">
            {doctor.full_name}
          </h1>
          {isVerified && <VerifiedBadge label={labels.verified} />}
        </div>

        {specialties.length > 0 && (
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

        {strapline && (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{strapline}</p>
        )}

        <LocationLine location={location} className="mt-1" />
        {rating && <RatingLine rating={rating} labels={labels} className="mt-1" />}
      </div>
    </header>
  );
}
