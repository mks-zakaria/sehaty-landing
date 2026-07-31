/**
 * Page designs — the second, independent axis of a doctor's public page.
 *
 * The **template** (see `./templates`) answers *which sections a page has and in
 * what order*. That is a property of the specialty: a dentist is compared on
 * acts and prices whoever they are, so it is inherited and nobody picks it.
 *
 * A **layout** answers *what the page looks like* — hero shape, photo treatment,
 * one column or two, density, typography. Nothing about being a dentist implies
 * a look, so this one is chosen per doctor by staff during the onboarding visit.
 * It is also the part the doctor themselves reacts to: the page is shown to them
 * on a phone at their own desk, and "which of these do you prefer" is a far
 * better sales conversation than a feature list.
 *
 * The two compose. Every design renders every section the template asks for, in
 * the template's order — so choosing `editorial` can never lose a dentist their
 * price list, and no design needs to know a specialty exists.
 *
 * Designs are code, keys are data. The database stores only the key, so a fifth
 * design is a deploy rather than a migration, and a key that has been retired
 * falls back to `classic` instead of 500-ing a page whose QR is already printed
 * on a plaque.
 */

export const LAYOUTS = ['classic', 'editorial', 'compact', 'clinique'] as const;

export type LayoutKey = (typeof LAYOUTS)[number];

/**
 * What an unchosen page gets — and, deliberately, what every page published
 * before designs existed already looked like.
 */
export const DEFAULT_LAYOUT: LayoutKey = 'classic';

/** Resolve a stored key, falling back to `classic` for anything unknown. */
export function getLayoutKey(value: string | null | undefined): LayoutKey {
  return (LAYOUTS as readonly string[]).includes(value ?? '')
    ? (value as LayoutKey)
    : DEFAULT_LAYOUT;
}

/**
 * The accent at a given alpha, as an `rgba()` string.
 *
 * Designs tint whole bands with the accent, and the tint has to be computed here
 * rather than with a Tailwind opacity modifier or `color-mix()`: the accent
 * arrives as a CSS variable, and these pages are opened by QR scan on whatever
 * phone is in the waiting room — including browsers old enough that `color-mix`
 * silently paints nothing. `rgba()` has worked everywhere for twenty years.
 *
 * An unparseable colour returns transparent, which loses the tint and keeps the
 * text: a page with no hero wash is a small disappointment, a page with a black
 * band over black text is unreadable.
 */
export function accentTint(hex: string, alpha: number): string {
  const body = hex.trim().replace(/^#/, '');
  const full =
    body.length === 3
      ? body
          .split('')
          .map((c) => c + c)
          .join('')
      : body.slice(0, 6);
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return 'rgba(0, 0, 0, 0)';
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * How section headings are set, per design.
 *
 * Shared by all four so a section's *content* is written once: what differs
 * between designs is the rhythm and the heading treatment, not the markup of the
 * hours table or the price list.
 *
 * - `roomy` — generous stack, plain semibold headings (classic, clinique).
 * - `ruled` — hairline above each section, small-caps accent label (editorial).
 * - `tight` — phone-first density, muted label headings (compact).
 */
export type SectionTone = 'roomy' | 'ruled' | 'tight';

export interface ToneClasses {
  /** Applied to each `<section>` wrapper. */
  section: string;
  /** Applied to each section's `<h2>`. */
  heading: string;
}

export const SECTION_TONES: Record<SectionTone, ToneClasses> = {
  roomy: {
    section: 'mt-10',
    heading: 'text-lg font-semibold tracking-tight text-brand-dark dark:text-white',
  },
  ruled: {
    section: 'mt-12 border-t border-slate-200/70 pt-8 dark:border-ink-700',
    heading:
      'text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--accent)]',
  },
  tight: {
    section: 'mt-6',
    heading:
      'text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400',
  },
};

/** The tone each design sets its sections in. */
export const LAYOUT_TONES: Record<LayoutKey, SectionTone> = {
  classic: 'roomy',
  editorial: 'ruled',
  compact: 'tight',
  clinique: 'roomy',
};

export function sectionTone(layout: LayoutKey): ToneClasses {
  return SECTION_TONES[LAYOUT_TONES[layout]];
}
