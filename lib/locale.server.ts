import { cookies } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './i18n';

/**
 * Resolve the active locale from the `lang` cookie (defaults to French).
 * Server-only — kept out of `./i18n` so client components can import the pure
 * locale constants without pulling in `next/headers`.
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
