import { DoctorHeader } from '@/components/DoctorHeader';
import { DoctorQr } from '@/components/DoctorQr';
import { ContactCtas } from '@/components/ContactCtas';
import {
  DoctorSectionBlocks,
  hasSectionContent,
} from '@/components/DoctorSectionBlocks';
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

/** The two sections this design pins into its panel instead of the flow. */
const PINNED = ['hours', 'location'] as const;

/**
 * Clinique — the practice beside the practitioner, in two columns.
 *
 * For a cabinet whose patients are trying to *get there*: where it is and when it
 * is open are lifted out of the page flow into a panel that stays put while the
 * rest scrolls, with the phone buttons and the QR code in the same panel. On a
 * phone the panel sits directly under the name, so the address is the second
 * thing read rather than the seventh.
 *
 * Pinning is a move, never a removal: hours and location are taken out of the
 * flow *only if the specialty template asked for them*, and they are rendered by
 * the same components in the same order, so nothing a patient needs can go
 * missing because of where a design puts it.
 */
export function CliniqueDesign({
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
  const tone = sectionTone('clinique');

  // Filtered on content as well as on key: this design draws a container around
  // each group, and an empty container is a white box with a border in it.
  const present = sections.filter((s) => hasSectionContent(s, doctor));
  const pinned = present.filter((s) => (PINNED as readonly string[]).includes(s));
  const flowing = present.filter((s) => !(PINNED as readonly string[]).includes(s));
  const shared = { doctor, locale, t, template, tone };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-ink-950" style={accentStyle(accent)}>
      <DoctorTopBar officialPage={t.officialPage} />

      <main className="mx-auto max-w-5xl px-4 pb-32 pt-6 sm:px-6 sm:pb-16 sm:pt-10">
        <ClaimNotice doctor={doctor} locale={locale} dict={dict} />

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-8 lg:gap-y-6">
          {/* 1 — who they are */}
          <div className="animate-rise rounded-3xl border border-slate-200/70 bg-white p-6 shadow-soft sm:p-7 lg:col-start-1 lg:row-start-1 dark:border-ink-700 dark:bg-ink-800">
            <DoctorHeader
              doctor={doctor}
              rating={rating}
              labels={{ verified: t.verified, reviews: t.reviews }}
              locale={locale}
              variant="aside"
              strapline={strapOf(doctor, template, locale)}
            />
            <KeyFacts doctor={doctor} locale={locale} t={t} className="mt-5" />
            <BookingBlock doctor={doctor} refTag={refTag} t={t} className="mt-4" />
          </div>

          {/* 2 — how to get there. Second on a phone, pinned on a desktop. */}
          <aside className="mt-5 rounded-3xl border border-slate-200/70 bg-white p-5 shadow-soft lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:mt-0 dark:border-ink-700 dark:bg-ink-800">
            <ContactCtas
              doctor={doctor}
              labels={{ call: t.call, whatsapp: t.whatsapp, directions: t.directions }}
              className="flex-col items-stretch"
            />
            {/* The pinned blocks carry their own headings, so the panel needs
                none of its own. */}
            {pinned.length > 0 && (
              <div>
                <DoctorSectionBlocks {...shared} sections={pinned} />
              </div>
            )}
            <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-ink-700">
              <DoctorQr
                url={canonicalUrl}
                labels={{ title: t.sharePage, hint: t.qrHint, alt: t.qrAlt }}
              />
            </div>
          </aside>

          {/* 3 — everything else, in the template's order. Absent entirely on a
              page with nothing else to say, rather than an empty card. */}
          {flowing.length > 0 && (
            <div className="mt-5 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-soft sm:p-7 lg:col-start-1 lg:row-start-2 lg:mt-0 dark:border-ink-700 dark:bg-ink-800">
              <div className="[&>section:first-child]:mt-0">
                <DoctorSectionBlocks {...shared} sections={flowing} />
              </div>
            </div>
          )}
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
