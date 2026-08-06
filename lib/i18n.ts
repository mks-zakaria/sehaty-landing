/**
 * Landing-site locales: French, English, Arabic (MSA) and Moroccan Darija
 * (Arabic script). English is here for the health writing, which travels
 * further than the directory does — the doctors themselves practise in Morocco.
 * Locale is chosen via the `lang` cookie (set by the LanguageSwitcher)
 * so every URL stays stable — critical because doctor pages (`/dr/[slug]`) are
 * printed QR targets that must not move.
 *
 * This module is import-safe from client components (pure constants/helpers).
 * The server-only cookie reader lives in `./locale.server` so `next/headers`
 * never leaks into the client bundle.
 */
export const LOCALES = ['fr', 'en', 'ar', 'ary'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fr';
export const LOCALE_COOKIE = 'lang';

/** Short label shown in the language switcher. */
export const localeLabels: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
  ary: 'الدارجة',
};

/** Text direction — Arabic and Darija are right-to-left. */
export function dir(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' || locale === 'ary' ? 'rtl' : 'ltr';
}

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}
