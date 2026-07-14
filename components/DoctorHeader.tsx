import type { Doctor } from '@/lib/doctors';

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-hidden className="text-brand-mint">
      {'★'.repeat(full)}
      <span className="text-slate-300">{'★'.repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

export function DoctorHeader({ doctor }: { doctor: Doctor }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <div
        aria-hidden
        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand/10 text-2xl font-bold text-brand"
      >
        {doctor.name
          .replace(/^Dr\.?\s*/i, '')
          .split(' ')
          .map((p) => p[0])
          .slice(0, 2)
          .join('')}
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-dark sm:text-3xl">
          {doctor.name}
        </h1>
        <p className="text-lg font-medium text-brand">{doctor.specialty}</p>
        <p className="text-sm text-slate-500">{doctor.city}</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
          <Stars rating={doctor.rating} />
          <span className="font-semibold text-brand-dark">
            {doctor.rating.toFixed(1)}
          </span>
          <span className="text-slate-400">
            ({doctor.reviewsCount} avis)
          </span>
        </p>
      </div>
    </header>
  );
}
