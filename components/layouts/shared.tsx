import type { CSSProperties } from 'react';
import type { Doctor, RatingSummary } from '@/lib/doctors';
import type { Dictionary } from '@/lib/dictionaries';
import type { Locale } from '@/lib/i18n';
import type { SectionKey, Template } from '@/lib/templates';
import { strapline } from '@/lib/templates';
import { accentTint } from '@/lib/layouts';
import { UnclaimedBanner } from '@/components/UnclaimedBanner';

/**
 * What every page design is given, and the few pieces none of them may change.
 *
 * A design decides arrangement: where the photo goes, how dense the page is, one
 * column or two. It does not decide what a patient is told. The claim notice, the
 * Snaptle footer line and the resolved strapline live here so that stays true.
 */

export interface DoctorPageProps {
  doctor: Doctor;
  rating: RatingSummary | null;
  locale: Locale;
  dict: Dictionary;
  /** Which sections this specialty wants, already in order. */
  template: Template;
  sections: SectionKey[];
  /** Resolved accent: the doctor's own colour if paid for, else the template's. */
  accent: string;
  refTag?: string;
  canonicalUrl: string;
}

/**
 * The accent, handed to CSS so a design can style with `var(--accent)`.
 *
 * The two tints come with it, pre-mixed: a band painted with the raw accent is
 * unreadable, and the alternative — a Tailwind opacity modifier over a CSS
 * variable — resolves to nothing on the older phone browsers these pages are
 * scanned with. The stronger tint is for the dark surface, where the same alpha
 * disappears.
 */
export function accentStyle(accent: string): CSSProperties {
  return {
    '--accent': accent,
    '--accent-tint': accentTint(accent, 0.07),
    '--accent-tint-strong': accentTint(accent, 0.16),
  } as CSSProperties;
}

/**
 * One line under the doctor's name.
 *
 * Their own words when they have paid for the page and written a tagline;
 * otherwise the specialty's factual strapline. Never nothing: an empty line under
 * a name reads as a page that was abandoned half-built, and the Ordre's rules on
 * promotional claims are why the fallback describes the practice rather than
 * praising it.
 */
export function strapOf(doctor: Doctor, template: Template, locale: Locale): string {
  return doctor.landing.tagline?.trim() || strapline(template, locale);
}

/**
 * "Is this you?" — shown only on a page nobody has claimed.
 *
 * Identical in all four designs and always above the fold: it is the platform's
 * legal answer to a doctor who finds a page about them they never asked for.
 */
export function ClaimNotice({
  doctor,
  locale,
  dict,
}: {
  doctor: Doctor;
  locale: Locale;
  dict: Dictionary;
}) {
  if (doctor.claim_status !== 'UNCLAIMED') return null;
  const t = dict.doctor;
  return (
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
  );
}

export function PoweredBy({ dict }: { dict: Dictionary }) {
  return (
    <p className="mt-6 text-center text-sm text-slate-400 dark:text-slate-500">
      {dict.doctor.poweredBy}{' '}
      <span className="font-semibold text-brand dark:text-brand-light">Snaptle</span> —{' '}
      {dict.footer.copyright.replace(/^Snaptle\s*[—–-]\s*/, '')}
    </p>
  );
}
