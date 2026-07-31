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
 * Editorial — a full-width tinted hero, then one wide column of ruled sections.
 *
 * For the doctor who is buying a page and wants it to look like one: their
 * portrait large and centred, their name at display size, their own tagline as a
 * lead line, and section headings set as small-caps accent labels above hairline
 * rules rather than as bold text in a box.
 *
 * The hero is tinted with the accent through `--accent`, which is the doctor's
 * own colour when they have paid for one and the specialty's otherwise — so the
 * design reads as theirs without any per-doctor CSS existing anywhere.
 */
export function EditorialDesign({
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
  const tone = sectionTone('editorial');

  return (
    <div className="min-h-screen" style={accentStyle(accent)}>
      <DoctorTopBar officialPage={t.officialPage} />

      {/* The tint is the accent at low alpha, pre-mixed in `accentStyle`, so one
          chosen colour dresses both the light and the dark surface. */}
      <div className="border-b border-slate-200/70 bg-[var(--accent-tint)] dark:border-ink-700 dark:bg-[var(--accent-tint-strong)]">
        <div className="animate-rise mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
          <DoctorHeader
            doctor={doctor}
            rating={rating}
            labels={{ verified: t.verified, reviews: t.reviews }}
            locale={locale}
            variant="banner"
            strapline={strapOf(doctor, template, locale)}
          />

          <ContactCtas
            doctor={doctor}
            labels={{ call: t.call, whatsapp: t.whatsapp, directions: t.directions }}
            className="mt-7 justify-center"
          />
          <div className="mt-3 flex justify-center">
            <BookingBlock doctor={doctor} refTag={refTag} t={t} />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 pb-32 pt-2 sm:px-6 sm:pb-16">
        <div className="pt-6">
          <ClaimNotice doctor={doctor} locale={locale} dict={dict} />
        </div>

        <KeyFacts doctor={doctor} locale={locale} t={t} className="mt-6" />

        <DoctorSectionBlocks
          doctor={doctor}
          locale={locale}
          t={t}
          template={template}
          sections={sections}
          tone={tone}
        />

        <section className={tone.section}>
          <h2 className={tone.heading}>{t.sharePage}</h2>
          <div className="mt-3">
            <DoctorQr
              url={canonicalUrl}
              labels={{ title: t.sharePage, hint: t.qrHint, alt: t.qrAlt }}
            />
          </div>
        </section>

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
