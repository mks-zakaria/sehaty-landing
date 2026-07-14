import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDoctor, getDoctorSlugs } from '@/lib/doctors';
import { DoctorHeader } from '@/components/DoctorHeader';
import { BookCta } from '@/components/BookCta';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Pre-render the known doctor pages at build time (SSG). Unknown slugs are
 * rendered on demand and cached, so newly-onboarded doctors work without a
 * rebuild.
 */
export async function generateStaticParams() {
  const slugs = await getDoctorSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getDoctor(slug);

  if (!doctor) {
    return { title: 'Médecin introuvable' };
  }

  const title = `${doctor.name} — ${doctor.specialty} à ${doctor.city}`;
  const description = `Prenez rendez-vous en ligne avec ${doctor.name}, ${doctor.specialty} à ${doctor.city}. ${doctor.bio}`;

  return {
    title,
    description,
    openGraph: { title, description, type: 'profile' },
    alternates: { canonical: `/dr/${doctor.slug}` },
  };
}

export default async function DoctorPage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = await getDoctor(slug);

  if (!doctor) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
        <DoctorHeader doctor={doctor} />

        <div className="mt-6">
          <BookCta slug={doctor.slug} label="Réserver avec ce médecin" />
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-brand-dark">Présentation</h2>
          <p className="mt-2 leading-relaxed text-slate-600">{doctor.bio}</p>
        </section>

        {/* Placeholder: map section (wired to a maps provider later) */}
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-brand-dark">Localisation</h2>
          <div className="mt-2 flex h-56 items-center justify-center rounded-xl bg-brand/5 text-sm text-slate-400">
            Carte de {doctor.city} — à venir
          </div>
        </section>

        {/* Placeholder: reviews section (wired to the API later) */}
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-brand-dark">
            Avis des patients
          </h2>
          <div className="mt-2 rounded-xl bg-slate-50 p-6 text-sm text-slate-400">
            {doctor.reviewsCount} avis — affichage détaillé à venir.
          </div>
        </section>
      </div>
    </main>
  );
}
