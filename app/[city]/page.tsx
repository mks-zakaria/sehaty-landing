import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  citySpecialtyLabel,
  getCities,
  getCityDoctors,
  getCitySpecialties,
  getDistricts,
  isReservedSegment,
} from '@/lib/cities';
import { citySpecialtyUrl } from '@/lib/env';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import { cityName } from '@/lib/format';
import { breadcrumbJsonLd, doctorListJsonLd, graph, jsonLdScript } from '@/lib/jsonld';
import { DoctorCard } from '@/components/DoctorCard';

interface PageProps {
  params: Promise<{ city: string }>;
}

/**
 * Pre-render one page per city that actually has doctors.
 *
 * Reserved root segments are filtered out defensively. Next.js resolves static
 * routes like `/privacy` before this dynamic one either way, but generating
 * them here would emit the same path twice and split its ranking signal.
 */
export async function generateStaticParams() {
  const cities = await getCities();
  return cities
    .filter((c) => !isReservedSegment(c.slug))
    .map((c) => ({ city: c.slug }));
}

/** Unknown cities still render on demand, then 404 if they have no doctors. */
export const dynamicParams = true;
export const revalidate = 3600;

async function resolveCity(slug: string) {
  if (isReservedSegment(slug)) return null;
  const cities = await getCities();
  return cities.find((c) => c.slug === slug) ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const [city, locale] = await Promise.all([resolveCity(slug), getLocale()]);
  const dict = getDictionary(locale);

  if (!city) return { title: dict.city.notFound };

  const label = cityName(city.label, locale);
  const title = dict.city.doctorsIn(label);
  const description = `${dict.city.doctorCount(city.doctor_count)} — ${title}. Trouvez un médecin près de chez vous et prenez rendez-vous sur Snaptle.`;

  return {
    title,
    description,
    alternates: { canonical: `/${city.slug}` },
    openGraph: { title: `${title} | Snaptle`, description, url: `/${city.slug}` },
  };
}

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const [city, locale] = await Promise.all([resolveCity(slug), getLocale()]);

  if (!city) notFound();

  const dict = getDictionary(locale);
  const t = dict.city;
  const [specialties, districts, page] = await Promise.all([
    getCitySpecialties(city.slug),
    getDistricts(city.slug),
    getCityDoctors(city.slug, { limit: 24 }),
  ]);

  const label = cityName(city.label, locale);

  return (
    <div className="aurora min-h-screen">
      {/* ItemList mirrors the on-page order, so the structured data never
          asserts a ranking the visitor does not actually see. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            graph(
              doctorListJsonLd(page.doctors, {
                name: t.doctorsIn(label),
                path: `/${city.slug}`,
              }),
              breadcrumbJsonLd([{ name: 'Snaptle', path: '/' }, { name: label }]),
            ),
          ),
        }}
      />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <header>
          <Link
            href="/"
            className="text-sm font-semibold text-brand hover:underline dark:text-brand-light"
          >
            {dict.nav.home}
          </Link>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl dark:text-white">
            {t.doctorsIn(label)}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {t.doctorCount(city.doctor_count)}
          </p>
        </header>

        {specialties.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
              {t.browseSpecialties}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {specialties.map((specialty) => (
                <li key={specialty.slug}>
                  <Link
                    href={citySpecialtyUrl(city.slug, specialty.slug)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-brand-dark transition-colors hover:border-brand hover:bg-brand/5 dark:border-ink-700 dark:bg-ink-800 dark:text-white dark:hover:border-brand-light"
                  >
                    {citySpecialtyLabel(specialty, locale)}
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {specialty.doctor_count}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {districts.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
              {t.browseDistricts}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {districts.map((district) => (
                <li
                  key={district.slug}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-200"
                >
                  {district.label}
                  <span className="ms-1.5 text-xs text-slate-400 dark:text-slate-500">
                    {district.doctor_count}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10">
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
      </main>
    </div>
  );
}
