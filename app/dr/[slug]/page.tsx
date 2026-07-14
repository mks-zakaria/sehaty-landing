import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getDoctor,
  getDoctorRating,
  specialtiesLabel,
} from '@/lib/doctors';
import { landingUrl } from '@/lib/env';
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
  const doctor = await getDoctor(slug);

  if (!doctor) {
    return { title: 'Médecin introuvable' };
  }

  const specialties = specialtiesLabel(doctor);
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

  const [doctor, rating] = await Promise.all([
    getDoctor(slug),
    getDoctorRating(slug),
  ]);

  if (!doctor) {
    notFound();
  }

  const refTag = firstParam(ref);
  const canonicalUrl = landingUrl(doctor.slug);
  const feeLabel =
    doctor.consultation_fee != null
      ? `${doctor.consultation_fee.toLocaleString('fr-FR')} MAD`
      : null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
        <DoctorHeader doctor={doctor} rating={rating} />

        {/* Key facts */}
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {feeLabel && (
            <div className="rounded-xl bg-brand/5 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Tarif de consultation
              </dt>
              <dd className="mt-1 text-lg font-semibold text-brand-dark">
                {feeLabel}
              </dd>
            </div>
          )}
          {doctor.languages.length > 0 && (
            <div className="rounded-xl bg-brand/5 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Langues parlées
              </dt>
              <dd className="mt-1 text-lg font-semibold text-brand-dark">
                {doctor.languages.join(', ')}
              </dd>
            </div>
          )}
        </dl>

        {/* Primary CTA — deep-links into the patient booking app */}
        <div className="mt-8">
          <BookCta
            slug={doctor.slug}
            refCode={refTag}
            label="Prendre rendez-vous"
            className="w-full sm:w-auto"
          />
        </div>

        {doctor.bio?.trim() && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-brand-dark">
              Présentation
            </h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-slate-600">
              {doctor.bio}
            </p>
          </section>
        )}

        {doctor.address && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-brand-dark">
              Localisation
            </h2>
            <p className="mt-2 text-slate-600">
              {[doctor.address, doctor.city].filter(Boolean).join(', ')}
            </p>
            {doctor.lat != null && doctor.lng != null && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${doctor.lat},${doctor.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium text-brand hover:text-brand-dark"
              >
                Voir sur la carte →
              </a>
            )}
          </section>
        )}

        {/* Shareable QR pointing at this same public page */}
        <section className="mt-10">
          <DoctorQr url={canonicalUrl} />
        </section>
      </div>

      <p className="mt-6 text-center text-sm text-slate-400">
        Propulsé par{' '}
        <span className="font-semibold text-brand">Sehaty</span> — votre santé,
        simplement.
      </p>
    </main>
  );
}
