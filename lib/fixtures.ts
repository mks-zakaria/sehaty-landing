import type { Doctor, RatingSummary } from './doctors';
import type {
  CitySpecialtyRef,
  DirectoryPage,
  DirectoryRow,
  PlaceRef,
} from './cities';

/**
 * Offline demo data for the public doctor page.
 *
 * Lets `npm run dev` render a convincing page with no API, database or Docker
 * running — which is both how this repo is developed and how the page gets
 * shown to a doctor across a desk.
 *
 * The four profiles are deliberately uneven so every rendering branch is
 * covered by at least one of them: a cabinet with no WhatsApp line, one with no
 * hours on file, one with no insurers, and one with no landline. A uniformly
 * complete fixture set would make the sparse-profile paths look fine while
 * leaving them untested.
 *
 * Never served in production — see `USE_FIXTURES` in `./doctors`.
 */

const DENTISTRY = {
  slug: 'dentistry',
  name_en: 'Dentistry',
  name_fr: 'Dentiste',
  name_ar: 'طب الأسنان',
  name_ary: 'طبيب السنان',
};

const CARDIOLOGY = {
  slug: 'cardiology',
  name_en: 'Cardiology',
  name_fr: 'Cardiologue',
  name_ar: 'أمراض القلب',
  name_ary: 'طبيب القلب',
};

const DERMATOLOGY = {
  slug: 'dermatology',
  name_en: 'Dermatology',
  name_fr: 'Dermatologue',
  name_ar: 'الأمراض الجلدية',
  name_ary: 'طبيب الجلد',
};

const GENERALIST = {
  slug: 'generalist',
  name_en: 'General practice',
  name_fr: 'Médecin généraliste',
  name_ar: 'طب عام',
  name_ary: 'طبيب عام',
};

/** Mon–Fri split at midday plus Saturday morning — the common cabinet week. */
const FULL_WEEK: Doctor['opening_hours'] = [
  { weekday: 0, ranges: [['09:00', '12:30'], ['15:00', '19:00']] },
  { weekday: 1, ranges: [['09:00', '12:30'], ['15:00', '19:00']] },
  { weekday: 2, ranges: [['09:00', '12:30'], ['15:00', '19:00']] },
  { weekday: 3, ranges: [['09:00', '12:30'], ['15:00', '19:00']] },
  { weekday: 4, ranges: [['09:00', '12:30'], ['15:00', '19:00']] },
  { weekday: 5, ranges: [['09:00', '13:00']] },
];

export const FIXTURE_DOCTORS: Doctor[] = [
  {
    // The showcase page — everything filled in. This is the one to demo.
    id: 1,
    slug: 'dr-amina-bennani',
    full_name: 'Dr. Amina Bennani',
    bio: "Chirurgien-dentiste installée au Maârif depuis 2016. Soins conservateurs, prothèse et esthétique dentaire. Cabinet équipé d'une radiographie panoramique numérique.",
    photo_url: null,
    address: '45 Rue Ibn Batouta, Maârif',
    city: 'Casablanca',
    district: 'Maârif',
    lat: 33.5822,
    lng: -7.6323,
    consultation_fee: 350,
    languages: ['fr', 'ar', 'ary'],
    timezone: 'Africa/Casablanca',
    verification_status: 'VERIFIED',
    claim_status: 'VERIFIED',
    booking_enabled: true,
    phone_fixe: '+212522250180',
    phone_mobile: '+212661445566',
    whatsapp: '+212661445566',
    opening_hours: FULL_WEEK,
    insurances: ['cnss', 'cnops', 'amo', 'saham'],
    tiers_payant: true,
    landing: {
      // The showcase: paid tier, own acts, prices and colour, editorial design.
      template: 'dentistry',
      template_is_default: true,
      layout: 'editorial',
      layout_is_default: false,
      accent: '#0f8a86',
      section_order: [],
      services: [
        { label: 'Consultation et bilan', price: 350 },
        { label: 'Détartrage', price: 400 },
        { label: 'Traitement de carie', price: 500 },
        { label: 'Blanchiment', price: 1800 },
      ],
      equipment: ['Radiographie panoramique numérique', 'Caméra intra-orale'],
      faq: [
        {
          question: 'Faut-il un rendez-vous ?',
          answer: 'Oui, sauf urgence — appelez le cabinet et nous vous placerons au plus tôt.',
        },
      ],
      tagline: 'Soins conservateurs, prothèse et esthétique dentaire.',
      is_personalized: true,
    },
    specialties: [DENTISTRY],
  },
  {
    // No dedicated WhatsApp line — the page must fall back to the mobile.
    id: 2,
    slug: 'dr-youssef-tazi',
    full_name: 'Dr. Youssef Tazi',
    bio: 'Cardiologue, ancien interne des hôpitaux de Casablanca. Consultations, échocardiographie et épreuve d’effort.',
    photo_url: null,
    address: '12 Boulevard d’Anfa, Gauthier',
    city: 'Casablanca',
    district: 'Gauthier',
    lat: 33.5889,
    lng: -7.632,
    consultation_fee: 450,
    languages: ['fr', 'ar', 'en'],
    timezone: 'Africa/Casablanca',
    verification_status: 'VERIFIED',
    claim_status: 'CLAIMED',
    booking_enabled: true,
    phone_fixe: '+212522277310',
    phone_mobile: '+212662118844',
    whatsapp: null,
    // Mornings only — a shorter week, still fully specified.
    opening_hours: [
      { weekday: 0, ranges: [['08:30', '13:00']] },
      { weekday: 1, ranges: [['08:30', '13:00']] },
      { weekday: 2, ranges: [['08:30', '13:00']] },
      { weekday: 3, ranges: [['08:30', '13:00']] },
      { weekday: 4, ranges: [['08:30', '13:00']] },
    ],
    insurances: ['cnss', 'amo', 'axa', 'wafa'],
    tiers_payant: false,
    landing: {
      // Free tier on the cardiology template: right shape, no own content —
      // and a design anyway, which a free page keeps.
      template: 'cardiology',
      template_is_default: true,
      layout: 'clinique',
      layout_is_default: false,
      accent: null,
      section_order: [],
      services: [],
      equipment: [],
      faq: [],
      tagline: null,
      is_personalized: false,
    },
    specialties: [CARDIOLOGY],
  },
  {
    // The sparse profile: landline only, no hours, no insurers. Exercises every
    // "hide the section" path at once — what a freshly imported doctor looks like.
    id: 3,
    slug: 'dr-salma-alaoui',
    full_name: 'Dr. Salma Alaoui',
    bio: null,
    photo_url: null,
    address: '8 Rue Molière, Anfa',
    city: 'Casablanca',
    district: 'Anfa',
    lat: 33.595,
    lng: -7.656,
    consultation_fee: null,
    languages: ['fr', 'ar'],
    timezone: 'Africa/Casablanca',
    verification_status: 'VERIFIED',
    claim_status: 'UNCLAIMED',
    booking_enabled: false,
    phone_fixe: '+212522364012',
    phone_mobile: null,
    whatsapp: null,
    opening_hours: [],
    insurances: [],
    tiers_payant: false,
    landing: {
      // Sparse + free, on the default template, phone-first design.
      template: 'general',
      template_is_default: true,
      layout: 'compact',
      layout_is_default: false,
      accent: null,
      section_order: [],
      services: [],
      equipment: [],
      faq: [],
      tagline: null,
      is_personalized: false,
    },
    specialties: [DERMATOLOGY],
  },
  {
    // Mobile-only practice, open on Sunday — "Appeler" has to use the mobile,
    // and the week table must not assume Saturday is the last open day.
    id: 4,
    slug: 'dr-hamza-idrissi',
    full_name: 'Dr. Hamza Idrissi',
    bio: 'Médecin généraliste à Hay Hassani. Consultations sans rendez-vous le dimanche matin.',
    photo_url: null,
    address: '210 Boulevard Oued Sebou, Hay Hassani',
    city: 'Casablanca',
    district: 'Hay Hassani',
    lat: 33.554,
    lng: -7.669,
    consultation_fee: 150,
    languages: ['ar', 'ary', 'fr'],
    timezone: 'Africa/Casablanca',
    verification_status: 'VERIFIED',
    claim_status: 'CLAIMED',
    booking_enabled: true,
    phone_fixe: null,
    phone_mobile: '+212670334455',
    whatsapp: '+212670334455',
    opening_hours: [
      { weekday: 1, ranges: [['10:00', '13:00'], ['16:00', '20:00']] },
      { weekday: 2, ranges: [['10:00', '13:00'], ['16:00', '20:00']] },
      { weekday: 3, ranges: [['10:00', '13:00'], ['16:00', '20:00']] },
      { weekday: 4, ranges: [['10:00', '13:00'], ['16:00', '20:00']] },
      { weekday: 6, ranges: [['10:00', '14:00']] },
    ],
    insurances: ['cnss', 'amo'],
    tiers_payant: true,
    landing: {
      template: 'general',
      template_is_default: true,
      // Nobody picked: the design every imported page already has.
      layout: 'classic',
      layout_is_default: true,
      accent: null,
      section_order: [],
      services: [],
      equipment: [],
      faq: [],
      tagline: null,
      is_personalized: false,
    },
    specialties: [GENERALIST],
  },
];

/** Ratings keyed by slug; a doctor absent here renders with no rating at all. */
const FIXTURE_RATINGS: Record<string, RatingSummary> = {
  'dr-amina-bennani': { average: 4.7, count: 38 },
  'dr-youssef-tazi': { average: 4.4, count: 12 },
  'dr-hamza-idrissi': { average: 4.9, count: 5 },
};

export function fixtureDoctor(slug: string): Doctor | null {
  return FIXTURE_DOCTORS.find((d) => d.slug === slug) ?? null;
}

export function fixtureRating(slug: string): RatingSummary | null {
  return FIXTURE_RATINGS[slug] ?? null;
}

/* --- City browse axes ----------------------------------------------------
 *
 * Derived from FIXTURE_DOCTORS rather than hand-listed, so the city pages and
 * the doctor pages can never disagree about who practises where. Adding a
 * doctor above automatically updates every count below.
 */

/** Mirrors `place_slug` in `sehaty.core.places`: fold accents, then slugify. */
function placeSlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip combining marks: "Maârif" -> "Maarif"
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Group display spellings by slug, most common spelling wins as the label. */
function groupPlaces(names: (string | null)[]): PlaceRef[] {
  const bySlug = new Map<string, Map<string, number>>();
  for (const name of names) {
    if (!name?.trim()) continue;
    const slug = placeSlug(name);
    if (!slug) continue;
    const spellings = bySlug.get(slug) ?? new Map<string, number>();
    spellings.set(name.trim(), (spellings.get(name.trim()) ?? 0) + 1);
    bySlug.set(slug, spellings);
  }

  return [...bySlug.entries()]
    .map(([slug, spellings]) => {
      const sorted = [...spellings.entries()].sort((a, b) => b[1] - a[1]);
      return {
        slug,
        label: sorted[0][0],
        doctor_count: [...spellings.values()].reduce((a, b) => a + b, 0),
      };
    })
    .sort((a, b) => b.doctor_count - a.doctor_count || a.label.localeCompare(b.label));
}

function doctorsInCity(city: string): Doctor[] {
  return FIXTURE_DOCTORS.filter((d) => d.city && placeSlug(d.city) === placeSlug(city));
}

export function fixtureCities(): PlaceRef[] {
  return groupPlaces(FIXTURE_DOCTORS.map((d) => d.city));
}

export function fixtureDistricts(city: string): PlaceRef[] {
  return groupPlaces(doctorsInCity(city).map((d) => d.district));
}

export function fixtureCitySpecialties(city: string): CitySpecialtyRef[] {
  const counts = new Map<string, { ref: Doctor['specialties'][number]; n: number }>();
  for (const doctor of doctorsInCity(city)) {
    for (const specialty of doctor.specialties) {
      const entry = counts.get(specialty.slug) ?? { ref: specialty, n: 0 };
      entry.n += 1;
      counts.set(specialty.slug, entry);
    }
  }
  return [...counts.values()]
    .map(({ ref, n }) => ({
      slug: ref.slug,
      name_en: ref.name_en,
      name_fr: ref.name_fr,
      name_ar: ref.name_ar,
      name_ary: ref.name_ary ?? null,
      doctor_count: n,
    }))
    .sort((a, b) => b.doctor_count - a.doctor_count || a.name_fr.localeCompare(b.name_fr));
}

function toDirectoryRow(doctor: Doctor): DirectoryRow {
  return {
    slug: doctor.slug,
    full_name: doctor.full_name,
    photo_url: doctor.photo_url,
    city: doctor.city,
    district: doctor.district,
    consultation_fee: doctor.consultation_fee,
    avg_stars: FIXTURE_RATINGS[doctor.slug]?.average ?? 0,
    review_count: FIXTURE_RATINGS[doctor.slug]?.count ?? 0,
    specialties: doctor.specialties.map((s) => s.name_fr),
  };
}

export function fixtureCityDirectory(
  city: string,
  opts: { specialty?: string; district?: string; limit?: number } = {},
): DirectoryPage {
  let matches = doctorsInCity(city);
  if (opts.specialty) {
    matches = matches.filter((d) => d.specialties.some((s) => s.slug === opts.specialty));
  }
  if (opts.district) {
    const target = placeSlug(opts.district);
    matches = matches.filter((d) => !!d.district && placeSlug(d.district) === target);
  }
  const rows = matches
    .map(toDirectoryRow)
    // Same ordering as the API's default: rating desc, then reviews.
    .sort((a, b) => b.avg_stars - a.avg_stars || b.review_count - a.review_count);
  return { total: rows.length, doctors: rows.slice(0, opts.limit ?? 50) };
}
