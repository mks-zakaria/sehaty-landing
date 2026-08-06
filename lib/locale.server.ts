import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './i18n';

/**
 * Resolve the active locale.
 *
 * An explicit choice wins: once the LanguageSwitcher has set the `lang` cookie,
 * that is the answer regardless of where the reader is.
 *
 * With no cookie we read `Accept-Language`. The first visit is the one that
 * decides whether someone stays, and traffic to the health writing arrives
 * from outside Morocco — it used to land in French with no hint that anything
 * else existed, and a reader who cannot read the page does not go hunting for
 * a switcher. French stays the fallback: it is the primary market, and an
 * absent or unrecognised header is not a reason to guess.
 *
 * Server-only — kept out of `./i18n` so client components can import the pure
 * locale constants without pulling in `next/headers`.
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  if (isLocale(value)) return value;

  return negotiate((await headers()).get('accept-language')) ?? DEFAULT_LOCALE;
}

/**
 * The first supported locale in the header's preference order, or null.
 *
 * Ranked by q-value rather than read in written order: `fr;q=0.2, en;q=0.9`
 * means English, and browsers do emit that. `ary` is tested before `ar` so a
 * Darija speaker is not handed MSA — the subtag is the more specific claim.
 */
function negotiate(header: string | null): Locale | null {
  if (!header) return null;

  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { tag: tag.trim().toLowerCase(), q: q ? Number(q.split('=')[1]) || 0 : 1 };
    })
    .filter((entry) => entry.tag)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    if (tag === '*') break;
    if (tag === 'ary' || tag.startsWith('ary-')) return 'ary';
    if (tag === 'ar' || tag.startsWith('ar-')) return 'ar';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
    if (tag === 'fr' || tag.startsWith('fr-')) return 'fr';
  }
  return null;
}
