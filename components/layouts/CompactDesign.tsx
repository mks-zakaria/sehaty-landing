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
 * Compact — everything above the fold that can be, nothing decorative.
 *
 * For the busy cabinet: a small round photo inline with the name, the fee and
 * languages as one row of pills instead of two cards, hairline-separated sections
 * at two thirds the vertical rhythm, and no hero wash at all. A patient standing
 * in the street with the QR code still in frame sees the phone number, the
 * address and today's hours without scrolling.
 *
 * The accent survives as the specialty line and the section rules — enough to
 * look chosen, not enough to cost a screenful.
 */
export function CompactDesign({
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
  const tone = sectionTone('compact');

  return (
    <div className="min-h-screen" style={accentStyle(accent)}>
      <DoctorTopBar officialPage={t.officialPage} />

      <main className="mx-auto max-w-2xl px-4 pb-32 pt-5 sm:px-6 sm:pb-12 sm:pt-8">
        <ClaimNotice doctor={doctor} locale={locale} dict={dict} />

        <div className="animate-rise divide-y divide-slate-200/70 rounded-2xl border border-slate-200/70 bg-white shadow-soft dark:divide-ink-700 dark:border-ink-700 dark:bg-ink-800">
          <div className="p-4 sm:p-5">
            <DoctorHeader
              doctor={doctor}
              rating={rating}
              labels={{ verified: t.verified, reviews: t.reviews }}
              locale={locale}
              variant="row"
              strapline={strapOf(doctor, template, locale)}
            />
            <KeyFacts
              doctor={doctor}
              locale={locale}
              t={t}
              variant="inline"
              className="mt-3"
            />
          </div>

          {/* Calling is the action; it sits in its own band so it is never more
              than a thumb-reach from the top of the page. */}
          <div className="p-4 sm:p-5">
            <ContactCtas
              doctor={doctor}
              labels={{ call: t.call, whatsapp: t.whatsapp, directions: t.directions }}
            />
            <BookingBlock doctor={doctor} refTag={refTag} t={t} className="mt-3" />
          </div>

          <div className="p-4 pt-1 sm:p-5 sm:pt-2">
            <DoctorSectionBlocks
              doctor={doctor}
              locale={locale}
              t={t}
              template={template}
              sections={sections}
              tone={tone}
            />

            <section className={tone.section}>
              <DoctorQr
                url={canonicalUrl}
                labels={{ title: t.sharePage, hint: t.qrHint, alt: t.qrAlt }}
              />
            </section>
          </div>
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
