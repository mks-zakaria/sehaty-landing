import { DoctorHeader } from '@/components/DoctorHeader';
import { DoctorQr } from '@/components/DoctorQr';
import { ContactCtas } from '@/components/ContactCtas';
import { DoctorSectionBlocks } from '@/components/DoctorSectionBlocks';
import { BookingBlock, KeyFacts } from '@/components/DoctorFacts';
import { DoctorStickyBar } from '@/components/DoctorStickyBar';
import { DoctorTopBar } from '@/components/DoctorTopBar';
import { sectionTone } from '@/lib/layouts';
import {
  ClaimNotice,
  PoweredBy,
  accentStyle,
  strapOf,
  type DoctorPageProps,
} from './shared';

/**
 * Classic — one card, photo beside the name, everything stacked.
 *
 * The default, and deliberately the design every page published from the
 * directory import already has: a doctor whose QR code is printed on a plaque
 * must not find their page restyled because a default moved. It is also the
 * safest of the four on a cheap Android phone, which is what most scans are.
 */
export function ClassicDesign({
  doctor,
  rating,
  locale,
  dict,
  template,
  sections,
  accent,
  refTag,
  canonicalUrl,
}: DoctorPageProps) {
  const t = dict.doctor;
  const tone = sectionTone('classic');

  return (
    <div className="aurora min-h-screen" style={accentStyle(accent)}>
      <DoctorTopBar officialPage={t.officialPage} />

      {/* Extra bottom padding on mobile so the sticky CTA bar never hides content */}
      <main className="mx-auto max-w-3xl px-4 pb-32 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <ClaimNotice doctor={doctor} locale={locale} dict={dict} />

        <div className="animate-rise rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lift sm:p-8 dark:border-ink-700 dark:bg-ink-800">
          <DoctorHeader
            doctor={doctor}
            rating={rating}
            labels={{ verified: t.verified, reviews: t.reviews }}
            locale={locale}
            strapline={strapOf(doctor, template, locale)}
          />

          <KeyFacts doctor={doctor} locale={locale} t={t} className="mt-6" />

          {/* Primary actions after a QR scan: call the cabinet, message it, or
              navigate to it. Above booking because these work today — booking
              depends on the doctor having an active agenda. */}
          <ContactCtas
            doctor={doctor}
            labels={{ call: t.call, whatsapp: t.whatsapp, directions: t.directions }}
            className="mt-6"
          />

          <BookingBlock doctor={doctor} refTag={refTag} t={t} className="mt-4" />

          <DoctorSectionBlocks
            doctor={doctor}
            locale={locale}
            t={t}
            template={template}
            sections={sections}
            tone={tone}
          />

          {/* Shareable QR pointing at this same public page */}
          <section className={tone.section}>
            <DoctorQr
              url={canonicalUrl}
              labels={{ title: t.sharePage, hint: t.qrHint, alt: t.qrAlt }}
            />
          </section>
        </div>

        <PoweredBy dict={dict} />
      </main>

      <DoctorStickyBar
        doctor={doctor}
        refTag={refTag}
        labels={{
          call: t.call,
          whatsapp: t.whatsapp,
          book: t.book,
          bookingUnavailable: t.bookingUnavailable,
        }}
      />
    </div>
  );
}
