import Image from 'next/image';
import type { Doctor, RatingSummary } from '@/lib/doctors';
import { specialtyLabel } from '@/lib/doctors';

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
    <span aria-hidden className="text-brand-mint">
      {'★'.repeat(full)}
      <span className="text-slate-300">{'★'.repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand-mint/15 px-2.5 py-0.5 text-xs font-semibold text-brand-mint">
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
      Vérifié
    </span>
  );
}

export function DoctorHeader({
  doctor,
  rating,
}: {
  doctor: Doctor;
  rating?: RatingSummary | null;
}) {
  const isVerified = doctor.verification_status?.toUpperCase() === 'VERIFIED';
  const location = [doctor.address, doctor.city].filter(Boolean).join(', ');

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      {doctor.photo_url ? (
        <Image
          src={doctor.photo_url}
          alt={doctor.full_name}
          width={96}
          height={96}
          unoptimized
          className="h-24 w-24 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-brand/10 text-2xl font-bold text-brand"
        >
          {initials(doctor.full_name)}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold text-brand-dark sm:text-3xl">
            {doctor.full_name}
          </h1>
          {isVerified && <VerifiedBadge />}
        </div>

        {doctor.specialties.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {doctor.specialties.map((s) => (
              <span
                key={s.slug}
                className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand"
              >
                {specialtyLabel(s)}
              </span>
            ))}
          </div>
        )}

        {location && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 text-slate-400"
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
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
            <Stars rating={rating.average} />
            <span className="font-semibold text-brand-dark">
              {rating.average.toFixed(1)}
            </span>
            <span className="text-slate-400">
              ({rating.count} avis)
            </span>
          </p>
        )}
      </div>
    </header>
  );
}
