import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getDoctor,
  getDoctorRating,
  specialtiesLabel,
} from '@/lib/doctors';
import { landingUrl } from '@/lib/env';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import { formatLocation, formatMad, languageNames } from '@/lib/format';
import { DoctorHeader } from '@/components/DoctorHeader';
import { DoctorQr } from '@/components/DoctorQr';
import { BookCta } from '@/components/BookCta';

/**
 * This page reads live doctor data from the API on every request, so it is
 * rendered dynamically at runtime — never statically at build time. That keeps
 * `next build` green even when no API is reachable during the build.
 */
export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ ref?: string | string[] }>;
}

function firstParam(v?: string | string[]): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [doctor, locale] = await Promise.all([getDoctor(slug), getLocale()]);
  const dict = getDictionary(locale);

  if (!doctor) {
    return { title: dict.doctor.notFound };
  }

  const specialties = specialtiesLabel(doctor, locale);
  const where = doctor.city ? ` à ${doctor.city}` : '';
  const title = specialties
    ? `${doctor.full_name} — ${specialties}${where}`
    : `${doctor.full_name}${where}`;
  const description =
    doctor.bio?.trim() ||
    `Prenez rendez-vous en ligne avec ${doctor.full_name}${
      specialties ? `, ${specialties}` : ''
    }${where} sur Sehaty.`;
  const canonical = `/dr/${doctor.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Sehaty`,
      description,
      type: 'profile',
      url: canonical,
      images: doctor.photo_url ? [{ url: doctor.photo_url }] : undefined,
    },
    twitter: {
      card: 'summary',
      title: `${title} | Sehaty`,
      description,
    },
  };
}

export default async function DoctorPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const { ref } = await searchParams;

  const [doctor, rating, locale] = await Promise.all([
    getDoctor(slug),
    getDoctorRating(slug),
    getLocale(),
  ]);
  const dict = getDictionary(locale);
  const t = dict.doctor;

  if (!doctor) {
    notFound();
  }

  const refTag = firstParam(ref);
  const canonicalUrl = landingUrl(doctor.slug);
  const feeLabel =
    doctor.consultation_fee != null
      ? formatMad(doctor.consultation_fee, locale)
      : null;

  return (
    <div className="aurora min-h-screen">
      {/* Slim glass top bar — reassures QR scanners they landed on Sehaty */}
      <header className="sticky top-0 z-40 border-b border-brand-dark/5 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/70">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5 sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="Sehaty — accueil">
            <svg aria-hidden viewBox="0 0 32 32" fill="none" className="h-7 w-7">
              <rect width="32" height="32" rx="9" fill="#2b73b3" />
              <path
                d="M16 23.5c-.3 0-.6-.1-.8-.3-2.5-2.1-6.7-6-6.7-9.4 0-2.3 1.8-4.1 4-4.1 1.4 0 2.6.7 3.5 1.9.9-1.2 2.1-1.9 3.5-1.9 2.2 0 4 1.8 4 4.1 0 3.4-4.2 7.3-6.7 9.4-.2.2-.5.3-.8.3Z"
                fill="#ffffff"
              />
              <path
                d="M15.1 13h1.8v2.1H19v1.8h-2.1V19h-1.8v-2.1H13v-1.8h2.1V13Z"
                fill="#34b3a0"
              />
            </svg>
            <span className="font-bold tracking-tight text-brand-dark dark:text-white">
              Sehaty
            </span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3 py-1 text-xs font-semibold text-brand-mint-deep dark:border-brand-mint/25 dark:bg-brand-mint/15 dark:text-brand-mint">
            <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
              <path
                fillRule="evenodd"
                d="M10 1.9 3.8 4.1v4.4c0 4 2.6 7.2 6.2 8.8 3.6-1.6 6.2-4.8 6.2-8.8V4.1L10 1.9Zm3.2 5.5a.9.9 0 0 0-1.3-1.2l-2.8 3-1-1a.9.9 0 1 0-1.3 1.2l1.7 1.7a.9.9 0 0 0 1.3 0l3.4-3.7Z"
                clipRule="evenodd"
              />
            </svg>
            {t.officialPage}
          </span>
        </div>
      </header>

      {/* Extra bottom padding on mobile so the sticky CTA bar never hides content */}
      <main className="mx-auto max-w-3xl px-4 pb-32 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="animate-rise rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lift sm:p-8 dark:border-ink-700 dark:bg-ink-800">
          <DoctorHeader
            doctor={doctor}
            rating={rating}
            labels={{ verified: t.verified, reviews: t.reviews }}
            locale={locale}
          />

          {/* Key facts */}
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {feeLabel && (
              <div className="rounded-2xl border border-brand/10 bg-brand/5 p-4 dark:border-brand-light/10 dark:bg-brand-light/5">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t.fee}
                </dt>
                <dd className="mt-1 text-lg font-semibold text-brand-dark dark:text-white">
                  {feeLabel}
                </dd>
              </div>
            )}
            {doctor.languages.length > 0 && (
              <div className="rounded-2xl border border-brand/10 bg-brand/5 p-4 dark:border-brand-light/10 dark:bg-brand-light/5">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t.languages}
                </dt>
                <dd className="mt-1 text-lg font-semibold text-brand-dark dark:text-white">
                  {languageNames(doctor.languages, locale)}
                </dd>
              </div>
            )}
          </dl>

          {/* Primary CTA — deep-links into the patient booking app (desktop / tablet).
              On mobile the sticky bottom bar below is the primary action. */}
          <div className="mt-8 hidden sm:block">
            <BookCta
              slug={doctor.slug}
              refCode={refTag}
              label={t.book}
              className="w-full sm:w-auto"
            />
          </div>

          {doctor.bio?.trim() && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
                {t.presentation}
              </h2>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-300">
                {doctor.bio}
              </p>
            </section>
          )}

          {doctor.address && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
                {t.location}
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                {formatLocation(doctor.address, doctor.city, locale)}
              </p>
              {doctor.lat != null && doctor.lng != null && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${doctor.lat},${doctor.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-4 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand/5 dark:border-ink-700 dark:text-brand-light dark:hover:border-brand-light dark:hover:bg-brand-light/10"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a6 6 0 0 0-6 6c0 4.2 5.2 9.4 5.4 9.6a.8.8 0 0 0 1.2 0C10.8 17.4 16 12.2 16 8a6 6 0 0 0-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {t.viewOnMap}
                </a>
              )}
            </section>
          )}

          {/* Shareable QR pointing at this same public page */}
          <section className="mt-10">
            <DoctorQr
              url={canonicalUrl}
              labels={{ title: t.sharePage, hint: t.qrHint, alt: t.qrAlt }}
            />
          </section>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400 dark:text-slate-500">
          {t.poweredBy}{' '}
          <span className="font-semibold text-brand dark:text-brand-light">
            Sehaty
          </span>{' '}
          — {dict.footer.copyright.replace(/^Sehaty\s*[—–-]\s*/, '')}
        </p>
      </main>

      {/* Sticky mobile booking bar — the primary action after a QR scan */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/70 bg-white/85 px-4 pt-3 backdrop-blur-xl sm:hidden dark:border-ink-700 dark:bg-ink-950/85">
        <BookCta
          slug={doctor.slug}
          refCode={refTag}
          label="Prendre rendez-vous"
          className="w-full"
        />
      </div>
    </div>
  );
}
