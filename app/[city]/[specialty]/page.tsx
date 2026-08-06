import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  citySpecialtyLabel,
  getCities,
  getCityDoctors,
  getCitySpecialties,
  isReservedSegment,
  type CitySpecialtyRef,
  type PlaceRef,
} from '@/lib/cities';
import { cityUrl } from '@/lib/env';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import { cityName } from '@/lib/format';
import { breadcrumbJsonLd, doctorListJsonLd, graph, jsonLdScript } from '@/lib/jsonld';
import { DoctorCard } from '@/components/DoctorCard';

interface PageProps {
  params: Promise<{ city: string; specialty: string }>;
}

/**
 * Pre-render every city+specialty pair that has at least one doctor.
 *
 * This is the page local search lands on ("dentiste casablanca"), so it is the
 * one that most needs to be static and indexable. Pairs with no doctors are
 * never generated — an empty listing ranks badly and reads as a dead site.
 */
export async function generateStaticParams() {
  const cities = (await getCities()).filter((c) => !isReservedSegment(c.slug));
  const perCity = await Promise.all(
    cities.map(async (city) => {
      const specialties = await getCitySpecialties(city.slug);
      return specialties.map((s) => ({ city: city.slug, specialty: s.slug }));
    }),
  );
  return perCity.flat();
}

export const dynamicParams = true;
export const revalidate = 3600;

async function resolve(
  citySlug: string,
  specialtySlug: string,
): Promise<{ city: PlaceRef; specialty: CitySpecialtyRef } | null> {
  if (isReservedSegment(citySlug)) return null;
  const city = (await getCities()).find((c) => c.slug === citySlug);
  if (!city) return null;
  const specialty = (await getCitySpecialties(city.slug)).find(
    (s) => s.slug === specialtySlug,
  );
  // A specialty nobody in this city practises is a 404, not an empty page.
  return specialty ? { city, specialty } : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug, specialty: specialtySlug } = await params;
  const [resolved, locale] = await Promise.all([
    resolve(citySlug, specialtySlug),
    getLocale(),
  ]);
  const dict = getDictionary(locale);

  if (!resolved) return { title: dict.city.notFound };

  const { city, specialty } = resolved;
  const label = cityName(city.label, locale);
  const specialtyName = citySpecialtyLabel(specialty, locale);
  const title = dict.city.specialtyIn(specialtyName, label);
  const canonical = `/${city.slug}/${specialty.slug}`;
  const description = `${dict.city.doctorCount(specialty.doctor_count)} — ${title}. Consultez les horaires, les tarifs et prenez rendez-vous sur Snaptle.`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title: `${title} | Snaptle`, description, url: canonical },
  };
}

export default async function CitySpecialtyPage({ params }: PageProps) {
  const { city: citySlug, specialty: specialtySlug } = await params;
  const [resolved, locale] = await Promise.all([
    resolve(citySlug, specialtySlug),
    getLocale(),
  ]);

  if (!resolved) notFound();

  const { city, specialty } = resolved;
  const dict = getDictionary(locale);
  const t = dict.city;
  const page = await getCityDoctors(city.slug, {
    specialty: specialty.slug,
    limit: 50,
  });

  const label = cityName(city.label, locale);
  const specialtyName = citySpecialtyLabel(specialty, locale);

  return (
    <div className="aurora min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            graph(
              doctorListJsonLd(page.doctors, {
                name: t.specialtyIn(specialtyName, label),
                path: `/${city.slug}/${specialty.slug}`,
              }),
              // The trail a local result prints under it: Snaptle > Casablanca >
              // Dentistes. It is also what tells a crawler the city page is the
              // parent of this one, rather than a sibling competing with it.
              breadcrumbJsonLd([
                { name: 'Snaptle', path: '/' },
                { name: label, path: `/${city.slug}` },
                { name: specialtyName },
              ]),
            ),
          ),
        }}
      />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <header>
          <Link
            href={cityUrl(city.slug)}
            className="text-sm font-semibold text-brand hover:underline dark:text-brand-light"
          >
            {t.backToCity(label)}
          </Link>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl dark:text-white">
            {t.specialtyIn(specialtyName, label)}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {t.doctorCount(page.total)}
          </p>
        </header>

        <section className="mt-8">
          {page.doctors.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">{t.noDoctors}</p>
          ) : (
            <ul className="grid gap-3">
              {page.doctors.map((doctor) => (
                <DoctorCard
                  key={doctor.slug}
                  doctor={doctor}
                  locale={locale}
                  labels={{ seeProfile: t.seeProfile }}
                />
              ))}
            </ul>
          )}
        </section>

        <p className="mt-10">
          <Link
            href={cityUrl(city.slug)}
            className="text-sm font-semibold text-brand hover:underline dark:text-brand-light"
          >
            {t.allSpecialties}
          </Link>
        </p>
      </main>
    </div>
  );
}
