import Link from 'next/link';
import type { DirectoryRow } from '@/lib/cities';
import type { Locale } from '@/lib/i18n';
import { cityName, formatMad } from '@/lib/format';

interface DoctorCardProps {
  doctor: DirectoryRow;
  locale: Locale;
  labels: { seeProfile: string };
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-500">
      <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
        <path d="m10 2.5 2.3 4.7 5.2.8-3.8 3.7.9 5.2-4.6-2.5-4.6 2.5.9-5.2L2.5 8l5.2-.8L10 2.5Z" />
      </svg>
      {value.toFixed(1)}
    </span>
  );
}

/**
 * One doctor in a city or specialty listing.
 *
 * The whole card is a single link to the doctor's page — a listing's only job
 * is to get someone onto a profile, so competing controls would only leak taps.
 * A doctor with no reviews shows no rating at all rather than a zero, which
 * reads as a bad score instead of as an absence.
 */
export function DoctorCard({ doctor, locale, labels }: DoctorCardProps) {
  const place = [doctor.district, doctor.city]
    .filter(Boolean)
    .map((p) => cityName(p as string, locale))
    .join(', ');

  return (
    <li>
      <Link
        href={`/dr/${doctor.slug}`}
        className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint dark:border-ink-700 dark:bg-ink-800 dark:hover:border-brand-light/40"
      >
        <div className="min-w-0">
          <p className="truncate font-semibold text-brand-dark dark:text-white">
            {doctor.full_name}
          </p>
          {doctor.specialties.length > 0 && (
            <p className="mt-0.5 truncate text-sm text-slate-600 dark:text-slate-300">
              {doctor.specialties.join(', ')}
            </p>
          )}
          {place && (
            <p className="mt-1 truncate text-sm text-slate-400 dark:text-slate-500">
              {place}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {doctor.review_count > 0 && <Stars value={doctor.avg_stars} />}
            {doctor.consultation_fee != null && (
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {formatMad(doctor.consultation_fee, locale)}
              </span>
            )}
          </div>
        </div>
        <span className="shrink-0 self-center text-sm font-semibold text-brand transition-colors group-hover:text-brand-dark dark:text-brand-light">
          {labels.seeProfile}
        </span>
      </Link>
    </li>
  );
}
