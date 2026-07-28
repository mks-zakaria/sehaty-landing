import { Fragment } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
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
import {
  formatLocation,
  formatMad,
  insuranceLabel,
  languageNames,
  telHref,
  whatsappHref,
} from '@/lib/format';
import { jsonLdScript, physicianJsonLd } from '@/lib/jsonld';
import { DoctorHeader } from '@/components/DoctorHeader';
import { DoctorQr } from '@/components/DoctorQr';
import { BookCta } from '@/components/BookCta';
import { ContactCtas } from '@/components/ContactCtas';
import { LandingBeacon } from '@/components/LandingBeacon';
import { OpeningHoursTable } from '@/components/OpeningHoursTable';
import { UnclaimedBanner } from '@/components/UnclaimedBanner';
import {
  EquipmentSection,
  FaqSection,
  ServicesSection,
} from '@/components/DoctorSections';
import {
  getTemplate,
  resolveSections,
  servicesLabel,
  strapline,
} from '@/lib/templates';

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
  // The specialty template decides which sections appear and in what order —
  // a dentist's page leads with acts and prices, a psychiatrist's with the
  // practitioner. Resolved server-side; `landing.template` already accounts for
  // an explicit staff choice falling back to the specialty default.
  const template = getTemplate(doctor.landing.template);
  const sections = resolveSections(template, doctor.landing.section_order);
  const accent = doctor.landing.accent ?? template.accent;

  // Same fallbacks as ContactCtas, for the sticky mobile bar.
  const stickyTel = telHref(doctor.phone_fixe ?? doctor.phone_mobile);
  const stickyWhatsapp = whatsappHref(doctor.whatsapp ?? doctor.phone_mobile);

  return (
    <div className="aurora min-h-screen">
      {/* schema.org Physician — lets search results show hours, address, phone
          and rating directly instead of just a blue link. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(physicianJsonLd(doctor, rating)),
        }}
      />
      <LandingBeacon slug={doctor.slug} apiUrl={API_URL} />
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
        {doctor.claim_status === 'UNCLAIMED' && (
          <UnclaimedBanner
            slug={doctor.slug}
            locale={locale}
            labels={{
              unclaimed: t.unclaimed,
              isThisYou: t.isThisYou,
              claimIt: t.claimIt,
              requestRemoval: t.requestRemoval,
              whyPublished: t.whyPublished,
            }}
          />
        )}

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

          {/* Primary actions after a QR scan: call the cabinet, message it, or
              navigate to it. Rendered above booking because these work today —
              booking depends on the doctor having an active agenda. */}
          <ContactCtas
            doctor={doctor}
            labels={{
              call: t.call,
              whatsapp: t.whatsapp,
              directions: t.directions,
            }}
            className="mt-6"
          />

          {/* Deep-links into the patient booking app (desktop / tablet).
              On mobile the sticky bottom bar below carries the actions.
              A lapsed subscription hides the booking CTA and says so — the page
              itself, the QR code and the call buttons keep working. */}
          <div className="mt-4 hidden sm:block">
            {doctor.booking_enabled ? (
              <BookCta
                slug={doctor.slug}
                refCode={refTag}
                label={t.book}
                className="w-full sm:w-auto"
              />
            ) : (
              <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300">
                <span className="font-semibold">{t.bookingUnavailable}</span>{' '}
                {t.callInstead}
              </p>
            )}
          </div>

          {/* Sections in the order this specialty's template asks for. A
              dentist leads with acts and prices; a psychiatrist leads with the
              practitioner and keeps reviews last. Each block renders nothing
              when it has no content, so a free page is simply shorter. */}
          {sections.map((section) => {
            switch (section) {
              case 'about':
                return (
                  <Fragment key={section}>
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
                  </Fragment>
                );
              case 'services':
                return (
                  <ServicesSection
                    key={section}
                    services={doctor.landing.services}
                    label={servicesLabel(template, locale)}
                    locale={locale}
                  />
                );
              case 'equipment':
                return (
                  <EquipmentSection
                    key={section}
                    equipment={doctor.landing.equipment}
                    label={t.equipment}
                  />
                );
              case 'hours':
                return (
                  <Fragment key={section}>
                    <OpeningHoursTable
                      hours={doctor.opening_hours}
                      timezone={doctor.timezone}
                      locale={locale}
                      labels={{
                        hours: t.hours,
                        openNow: t.openNow,
                        closedNow: t.closedNow,
                        closedDay: t.closedDay,
                      }}
                    />
                  </Fragment>
                );
              case 'insurance':
                return (
                  <Fragment key={section}>
                    {doctor.insurances.length > 0 && (
                      <section className="mt-10">
                        <h2 className="text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
                          {t.insurance}
                        </h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {doctor.insurances.map((slug) => (
                            <li
                              key={slug}
                              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-200"
                            >
                              {insuranceLabel(slug)}
                            </li>
                          ))}
                        </ul>
                        {doctor.tiers_payant && (
                          <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-mint-deep dark:text-brand-mint">
                            <svg
                              aria-hidden
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="h-4 w-4"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {t.tiersPayant}
                          </p>
                        )}
                      </section>
                    )}
                  </Fragment>
                );
              case 'location':
                return (
                  <Fragment key={section}>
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
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              doctor.geo_precision === 'APPROXIMATE' && doctor.address
                                ? `${doctor.address}, ${doctor.city ?? ''}`
                                : `${doctor.lat},${doctor.lng}`,
                            )}`}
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
                        {/* An approximate pin is the quartier, not the door.
                            Saying so is the difference between a useful hint
                            and a patient standing in the wrong street. */}
                        {doctor.geo_precision === 'APPROXIMATE' && (
                          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                            {t.approximateLocation}
                          </p>
                        )}
                      </section>
                    )}
                  </Fragment>
                );
              case 'faq':
                return (
                  <FaqSection key={section} faq={doctor.landing.faq} label={t.faq} />
                );
              default:
                return null;
            }
          })}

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

      {/* Sticky mobile action bar — what someone does right after scanning the
          waiting-room QR. Calling is the action that always works, so it leads;
          a doctor with no number on file falls back to the booking deep-link. */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/70 bg-white/85 px-4 pt-3 backdrop-blur-xl sm:hidden dark:border-ink-700 dark:bg-ink-950/85">
        {stickyTel ? (
          <div className="flex gap-2">
            <a
              href={stickyTel}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-base font-semibold text-white shadow-cta transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 dark:focus-visible:ring-offset-ink-950"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
              </svg>
              {t.call}
            </a>
            {stickyWhatsapp && (
              <a
                href={stickyWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsapp}
                className="inline-flex min-h-12 w-14 items-center justify-center rounded-full border border-slate-300 text-brand transition-colors hover:border-brand hover:bg-brand/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 dark:border-ink-700 dark:text-brand-light dark:focus-visible:ring-offset-ink-950"
              >
                <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-2.8.8.8-2.7-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3.1 4c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.7 2.8 4.3 3.8 2.1.8 2.6.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.8 6.8 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.3 0-.4.1-.5l.4-.5.3-.5v-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4Z" />
                </svg>
              </a>
            )}
          </div>
        ) : doctor.booking_enabled ? (
          <BookCta
            slug={doctor.slug}
            refCode={refTag}
            label={t.book}
            className="w-full"
          />
        ) : (
          <p className="py-2 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.bookingUnavailable}
          </p>
        )}
      </div>
    </div>
  );
}
