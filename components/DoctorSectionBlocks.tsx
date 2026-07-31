import { Fragment } from 'react';
import type { Doctor } from '@/lib/doctors';
import type { Dictionary } from '@/lib/dictionaries';
import type { Locale } from '@/lib/i18n';
import type { SectionKey, Template } from '@/lib/templates';
import { servicesLabel } from '@/lib/templates';
import type { ToneClasses } from '@/lib/layouts';
import { formatLocation, insuranceLabel } from '@/lib/format';
import { OpeningHoursTable } from './OpeningHoursTable';
import {
  EquipmentSection,
  FaqSection,
  ServicesSection,
} from './DoctorSections';

/**
 * The body of a doctor page: every section the specialty template asks for, in
 * the template's order, set in the design's rhythm.
 *
 * This lives apart from the designs on purpose. What a patient needs to read is
 * decided by the template and written exactly once — so a new design cannot lose
 * a dentist their price list or a psychiatrist their FAQ, and adding a section
 * does not mean editing four files. A design chooses the *tone* (spacing and
 * heading treatment) and where the block goes; never what is in it.
 *
 * Each block renders nothing when it has no content, so a free page is simply a
 * shorter document rather than a run of empty headings.
 */

export interface SectionContext {
  doctor: Doctor;
  locale: Locale;
  t: Dictionary['doctor'];
  template: Template;
  tone: ToneClasses;
}

export function AboutSection({ doctor, t, tone }: SectionContext) {
  if (!doctor.bio?.trim()) return null;
  return (
    <section className={tone.section}>
      <h2 className={tone.heading}>{t.presentation}</h2>
      <p className="mt-2 whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-300">
        {doctor.bio}
      </p>
    </section>
  );
}

export function InsuranceSection({ doctor, t, tone }: SectionContext) {
  if (doctor.insurances.length === 0) return null;
  return (
    <section className={tone.section}>
      <h2 className={tone.heading}>{t.insurance}</h2>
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
          <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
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
  );
}

export function LocationSection({ doctor, locale, t, tone }: SectionContext) {
  if (!doctor.address) return null;
  return (
    <section className={tone.section}>
      <h2 className={tone.heading}>{t.location}</h2>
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
          <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path
              fillRule="evenodd"
              d="M10 2a6 6 0 0 0-6 6c0 4.2 5.2 9.4 5.4 9.6a.8.8 0 0 0 1.2 0C10.8 17.4 16 12.2 16 8a6 6 0 0 0-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
              clipRule="evenodd"
            />
          </svg>
          {t.viewOnMap}
        </a>
      )}
      {/* An approximate pin is the quartier, not the door. Saying so is the
          difference between a useful hint and a patient in the wrong street. */}
      {doctor.geo_precision === 'APPROXIMATE' && (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.approximateLocation}
        </p>
      )}
    </section>
  );
}

export function HoursSection({ doctor, locale, t, tone }: SectionContext) {
  return (
    <OpeningHoursTable
      hours={doctor.opening_hours}
      timezone={doctor.timezone}
      locale={locale}
      tone={tone}
      labels={{
        hours: t.hours,
        openNow: t.openNow,
        closedNow: t.closedNow,
        closedDay: t.closedDay,
      }}
    />
  );
}

/**
 * Whether a section would render anything for this doctor.
 *
 * The blocks already return null when they are empty, which is all a
 * single-column design needs. A design that puts sections in a container of its
 * own — a sidebar, a second card — needs to know *before* drawing the container,
 * or a sparse free page shows an empty white box with a border and no content.
 *
 * `reviews` and `qr` are never content here: the QR is placed by the design, and
 * individual reviews are not published on the page (only the rating summary in
 * the header is).
 */
export function hasSectionContent(section: SectionKey, doctor: Doctor): boolean {
  switch (section) {
    case 'about':
      return Boolean(doctor.bio?.trim());
    case 'services':
      return doctor.landing.services.length > 0;
    case 'equipment':
      return doctor.landing.equipment.length > 0;
    case 'faq':
      return doctor.landing.faq.length > 0;
    case 'hours':
      return doctor.opening_hours.length > 0;
    case 'insurance':
      return doctor.insurances.length > 0;
    case 'location':
      return Boolean(doctor.address);
    default:
      return false;
  }
}

/**
 * Render the given section keys, in the given order.
 *
 * `sections` is passed in rather than read off the template so a design can hold
 * some back — the clinique design pins hours and location into its sidebar, and
 * hands the rest here. Anything it keeps it must render itself; nothing is
 * dropped silently.
 */
export function DoctorSectionBlocks({
  sections,
  ...ctx
}: SectionContext & { sections: SectionKey[] }) {
  return (
    <>
      {sections.map((section) => {
        switch (section) {
          case 'about':
            return <AboutSection key={section} {...ctx} />;
          case 'services':
            return (
              <ServicesSection
                key={section}
                services={ctx.doctor.landing.services}
                label={servicesLabel(ctx.template, ctx.locale)}
                locale={ctx.locale}
                tone={ctx.tone}
              />
            );
          case 'equipment':
            return (
              <EquipmentSection
                key={section}
                equipment={ctx.doctor.landing.equipment}
                label={ctx.t.equipment}
                tone={ctx.tone}
              />
            );
          case 'hours':
            return <HoursSection key={section} {...ctx} />;
          case 'insurance':
            return <InsuranceSection key={section} {...ctx} />;
          case 'location':
            return <LocationSection key={section} {...ctx} />;
          case 'faq':
            return (
              <FaqSection
                key={section}
                faq={ctx.doctor.landing.faq}
                label={ctx.t.faq}
                tone={ctx.tone}
              />
            );
          // 'qr' is placed by the design, not by the template order: it is a
          // tool for the doctor, not a section a patient reads.
          default:
            return <Fragment key={section} />;
        }
      })}
    </>
  );
}
