import type { Locale } from './i18n';

/** BCP-47 locale for Intl number/date formatting. */
function localeFor(locale: Locale): string {
  return locale === 'ar' || locale === 'ary' ? 'ar-MA' : 'fr-FR';
}

/** List separator — Arabic comma for the RTL locales. */
function listSep(locale: Locale): string {
  return locale === 'ar' || locale === 'ary' ? '، ' : ', ';
}

/** Fee amount + localized dirham name (MAD / درهم). */
export function formatMad(amount: number, locale: Locale): string {
  const n = amount.toLocaleString(localeFor(locale));
  return locale === 'ar' || locale === 'ary' ? `${n} درهم` : `${n} MAD`;
}

const LANGUAGE_NAMES: Record<Locale, Record<string, string>> = {
  fr: { fr: 'Français', ar: 'Arabe', ary: 'Darija', en: 'Anglais', es: 'Espagnol', ber: 'Amazigh', zgh: 'Amazigh' },
  ar: { fr: 'الفرنسية', ar: 'العربية', ary: 'الدارجة', en: 'الإنجليزية', es: 'الإسبانية', ber: 'الأمازيغية', zgh: 'الأمازيغية' },
  ary: { fr: 'الفرنسية', ar: 'العربية', ary: 'الدارجة', en: 'النݣليزية', es: 'الإسبانية', ber: 'الأمازيغية', zgh: 'الأمازيغية' },
};

/** Localized, comma-joined names for a doctor's spoken-language codes. */
export function languageNames(codes: string[], locale: Locale): string {
  return codes.map((c) => LANGUAGE_NAMES[locale][c.toLowerCase()] ?? c).join(listSep(locale));
}

/** Arabic names for the main Moroccan cities (shared by ar + ary). */
const CITY_AR: Record<string, string> = {
  casablanca: 'الدار البيضاء',
  rabat: 'الرباط',
  marrakech: 'مراكش',
  marrakesh: 'مراكش',
  fes: 'فاس',
  fès: 'فاس',
  tanger: 'طنجة',
  tangier: 'طنجة',
  agadir: 'أكادير',
  meknes: 'مكناس',
  meknès: 'مكناس',
  oujda: 'وجدة',
  kenitra: 'القنيطرة',
  kénitra: 'القنيطرة',
  tetouan: 'تطوان',
  tétouan: 'تطوان',
  sale: 'سلا',
  salé: 'سلا',
  mohammedia: 'المحمدية',
  'el jadida': 'الجديدة',
  nador: 'الناظور',
  'beni mellal': 'بني ملال',
  safi: 'آسفي',
  khouribga: 'خريبكة',
  laayoune: 'العيون',
  temara: 'تمارة',
  témara: 'تمارة',
  settat: 'سطات',
  berrechid: 'برشيد',
};

/** Translate a known city for the RTL locales; unknown cities pass through. */
export function cityName(city: string, locale: Locale): string {
  if (locale !== 'ar' && locale !== 'ary') return city;
  return CITY_AR[city.trim().toLowerCase()] ?? city;
}

/**
 * A doctor's location line: drops a trailing city that duplicates the `city`
 * field, localizes any known city token, and rejoins with the locale-correct
 * separator. Free-text street names stay as entered.
 */
export function formatLocation(
  address: string | null | undefined,
  city: string | null | undefined,
  locale: Locale,
): string {
  const parts = (address ?? '')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (city && !parts.some((p) => p.toLowerCase() === city.toLowerCase())) {
    parts.push(city);
  }
  return parts.map((p) => cityName(p, locale)).join(listSep(locale));
}
