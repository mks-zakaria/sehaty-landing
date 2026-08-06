import type { Locale } from './i18n';
import type { OpeningHours } from './doctors';

/**
 * BCP-47 locale for Intl number/date formatting.
 *
 * English resolves to en-GB, not en-US: day/month ordering then matches the
 * French and Arabic renderings of the same page, and a practice's opening date
 * should not read differently depending on which language you picked. Grouped
 * numerals are identical either way.
 */
function localeFor(locale: Locale): string {
  if (locale === 'ar' || locale === 'ary') return 'ar-MA';
  return locale === 'en' ? 'en-GB' : 'fr-FR';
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
  en: { fr: 'French', ar: 'Arabic', ary: 'Darija', en: 'English', es: 'Spanish', ber: 'Amazigh', zgh: 'Amazigh' },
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

/* --- Cabinet contact ----------------------------------------------------- */

/** Digits only, with Moroccan local numbers promoted to the 212 country code. */
function digits(phone: string): string {
  let d = phone.replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  // 0661234567 -> 212661234567. Leave anything already international alone.
  if (d.startsWith('0') && d.length === 10) d = `212${d.slice(1)}`;
  return d;
}

/** `tel:` href for a cabinet number, or null when there is nothing to call. */
export function telHref(phone: string | null | undefined): string | null {
  if (!phone?.trim()) return null;
  const d = digits(phone);
  return d ? `tel:+${d}` : null;
}

/**
 * `wa.me` href. WhatsApp requires a bare international number with no `+`,
 * no spaces and no leading zeros, so a raw stored value is never usable as-is.
 */
export function whatsappHref(phone: string | null | undefined): string | null {
  if (!phone?.trim()) return null;
  const d = digits(phone);
  return d ? `https://wa.me/${d}` : null;
}

/**
 * Google Maps directions for a pin, falling back to a free-text address.
 *
 * An APPROXIMATE pin is a quartier centroid produced by geocoding a written
 * address — right neighbourhood, wrong door. Navigating to it would drop a
 * patient somewhere confidently wrong, which is worse than the slightly fuzzy
 * search Maps does on the written address. So the address wins whenever the
 * coordinates are known to be approximate.
 */
export function directionsHref(
  lat: number | null | undefined,
  lng: number | null | undefined,
  address: string | null | undefined,
  precision?: string | null,
): string | null {
  const trustPin = lat != null && lng != null && precision !== 'APPROXIMATE';
  if (!trustPin && address?.trim()) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  }
  if (lat != null && lng != null) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }
  if (address?.trim()) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  }
  return null;
}

/* --- Insurance ----------------------------------------------------------- */

/**
 * Display names for the payers a Moroccan cabinet accepts. These are brand and
 * scheme names, so they stay in Latin script across all three locales; unknown
 * slugs fall back to upper-case.
 */
const INSURANCE_NAMES: Record<string, string> = {
  cnss: 'CNSS',
  cnops: 'CNOPS',
  amo: 'AMO',
  ramed: 'RAMED',
  far: 'FAR',
  saham: 'Saham',
  sanlam: 'Sanlam',
  axa: 'AXA',
  wafa: 'Wafa Assurance',
  rma: 'RMA',
  allianz: 'Allianz',
  atlanta: 'Atlanta',
  marocaine: 'La Marocaine Vie',
  mcma: 'MCMA',
  mgpap: 'MGPAP',
  mutuelle: 'Mutuelle',
};

export function insuranceLabel(slug: string): string {
  return INSURANCE_NAMES[slug.trim().toLowerCase()] ?? slug.toUpperCase();
}

/* --- Opening hours ------------------------------------------------------- */

/** Weekday names, index 0=Monday to match `OpeningHours.weekday`. */
const WEEKDAYS: Record<Locale, string[]> = {
  fr: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  ar: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
  ary: ['التنين', 'التلات', 'لاربع', 'لخميس', 'الجمعة', 'السبت', 'لحد'],
};

export function weekdayName(weekday: number, locale: Locale): string {
  return WEEKDAYS[locale][weekday] ?? String(weekday);
}

/** `09:00 - 12:30` pairs joined for one day, in the locale's separator. */
export function formatRanges(
  ranges: [string, string][],
  locale: Locale,
): string {
  return ranges.map(([from, to]) => `${from} - ${to}`).join(listSep(locale));
}

/**
 * Full Monday-to-Sunday week, so a closed day is shown explicitly rather than
 * silently missing — patients read a gap as an error, not as "closed".
 */
export function fullWeek(
  hours: OpeningHours[],
): { weekday: number; ranges: [string, string][] }[] {
  const byDay = new Map(hours.map((h) => [h.weekday, h.ranges]));
  return Array.from({ length: 7 }, (_, weekday) => ({
    weekday,
    ranges: byDay.get(weekday) ?? [],
  }));
}

const SHORT_DAY_TO_INDEX: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

/**
 * The weekday + `HH:MM` it currently is *in the cabinet's own timezone*, which
 * is rarely the viewer's. `hourCycle: 'h23'` avoids the `hour12: false` engines
 * that render midnight as `24`.
 */
export function nowInZone(
  timezone: string,
  now: Date = new Date(),
): { weekday: number; hhmm: string } {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    // Unknown/blank zone — fall back rather than throwing in a render.
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Casablanca',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now);
  }
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    weekday: SHORT_DAY_TO_INDEX[get('weekday')] ?? 0,
    hhmm: `${get('hour')}:${get('minute')}`,
  };
}

/**
 * Whether the cabinet is open right now. Returns null when no hours are on
 * file, so the caller can render nothing instead of a misleading "Fermé".
 *
 * Zero-padded `HH:MM` compares correctly as a string, which is why the API
 * stores it that way.
 */
export function isOpenNow(
  hours: OpeningHours[],
  timezone: string,
  now: Date = new Date(),
): boolean | null {
  if (hours.length === 0) return null;
  const { weekday, hhmm } = nowInZone(timezone, now);
  const today = hours.find((h) => h.weekday === weekday);
  if (!today) return false;
  return today.ranges.some(([from, to]) => hhmm >= from && hhmm < to);
}
