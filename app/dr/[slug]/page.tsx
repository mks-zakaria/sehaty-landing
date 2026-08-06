import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getDoctor,
  getDoctorRating,
  getDoctorSlugs,
  specialtiesLabel,
} from '@/lib/doctors';
import { API_URL, landingUrl } from '@/lib/env';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import { breadcrumbJsonLd, graph, jsonLdScript, physicianJsonLd } from '@/lib/jsonld';
import { LandingBeacon } from '@/components/LandingBeacon';
import { DoctorPageDesign } from '@/components/layouts';
import { getTemplate, resolveSections } from '@/lib/templates';

/**
 * Pre-render every published doctor page at build time, then keep them fresh
 * with hourly ISR plus on-demand revalidation (`/api/revalidate`).
 *
 * These pages are printed QR targets: a scan in a waiting room must resolve
 * instantly from the CDN, not wait on the API. An unreachable API during a build
 * yields an empty slug list rather than a failure, so the build stays green and
 * the pages simply render on demand instead.
 *
 * The live "open now" badge is a client component precisely so that caching
 * these pages cannot freeze it at build time.
 *
 * The page itself resolves two independent choices and then delegates:
 *
 * - the **template** — which sections this specialty needs and in what order;
 * - the **layout** — which of the four designs staff put this doctor on.
 *
 * Both arrive already resolved from the API (`landing.template` accounts for an
 * explicit staff choice falling back to the specialty default), so nothing here
 * needs to know that specialties or price tiers exist.
 */
export async function generateStaticParams() {
  const slugs = await getDoctorSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** A doctor added since the last build still resolves, then gets cached. */
export const dynamicParams = true;
export const revalidate = 3600;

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
    }${where} sur Snaptle.`;
  const canonical = `/dr/${doctor.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Snaptle`,
      description,
      type: 'profile',
      url: canonical,
      images: doctor.photo_url ? [{ url: doctor.photo_url }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Snaptle`,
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

  if (!doctor) {
    notFound();
  }

  const template = getTemplate(doctor.landing.template);
  const sections = resolveSections(template, doctor.landing.section_order);

  return (
    <>
      {/* schema.org Physician — lets search results show hours, address, phone
          and rating directly instead of just a blue link. Outside the design, so
          the structured data a doctor is found by can never depend on which
          design they were put on. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            graph(
              physicianJsonLd(doctor, rating),
              breadcrumbJsonLd([
                { name: 'Snaptle', path: '/' },
                ...(doctor.city ? [{ name: doctor.city, path: `/${encodeURIComponent(doctor.city.toLowerCase())}` }] : []),
                { name: doctor.full_name },
              ]),
            ),
          ),
        }}
      />
      <LandingBeacon slug={doctor.slug} apiUrl={API_URL} />

      <DoctorPageDesign
        layout={doctor.landing.layout}
        doctor={doctor}
        rating={rating}
        locale={locale}
        dict={dict}
        template={template}
        sections={sections}
        // The doctor's own colour when they have paid for one, else the
        // specialty's. Designs read it as `var(--accent)`.
        accent={doctor.landing.accent ?? template.accent}
        refTag={firstParam(ref)}
        canonicalUrl={landingUrl(doctor.slug)}
      />
    </>
  );
}
