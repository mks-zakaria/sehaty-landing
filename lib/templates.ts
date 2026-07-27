import type { Locale } from './i18n';

/**
 * Specialty templates for the public doctor page.
 *
 * A template is a named bundle of **sections, accent and copy** — never markup.
 * The database stores only which template a doctor uses, so adding an eleventh
 * look is a deploy rather than a migration.
 *
 * What differs between specialties is not decoration, it is *what a patient
 * needs in order to choose*:
 *
 * - a dentist is picked on acts, prices and equipment;
 * - a psychiatrist on discretion, whether teleconsultation exists, and what a
 *   first appointment involves — a wall of star ratings is actively off-putting
 *   for someone deciding whether to seek help at all;
 * - a gynaecologist very often on whether the practitioner is a woman;
 * - a paediatrician on walk-ins, vaccination and whether the waiting room suits
 *   children.
 *
 * So the section list and its order change per template, and reviews are pushed
 * down (never removed) where leading with them would misread the moment.
 */

/** Every section the doctor page knows how to render. */
export type SectionKey =
  | 'about'
  | 'services'
  | 'equipment'
  | 'hours'
  | 'insurance'
  | 'location'
  | 'faq'
  | 'reviews'
  | 'qr';

export interface Template {
  /** Brand accent; overridden by a personalised doctor's own colour. */
  accent: string;
  /** Ordered sections. Anything absent is not rendered for this specialty. */
  sections: SectionKey[];
  /**
   * Short line under the specialty when the doctor has written no tagline.
   * Deliberately factual — the Ordre restricts promotional claims, so these
   * describe the practice rather than praise it.
   */
  strapline: Partial<Record<Locale, string>>;
  /** Heading for the services block, which is not "Services" everywhere. */
  servicesLabel: Partial<Record<Locale, string>>;
}

const BRAND = '#2b73b3';

/**
 * Ordering rules of thumb encoded below:
 * - `services` leads where the patient is choosing an act (dental, derm, ortho).
 * - `hours` leads where availability is the deciding factor (generalist, paeds).
 * - `about` leads where trust and discretion decide (psychiatry, gynaecology).
 */
export const TEMPLATES: Record<string, Template> = {
  general: {
    accent: BRAND,
    sections: ['about', 'hours', 'insurance', 'location', 'reviews', 'qr'],
    strapline: {
      fr: 'Consultations sur rendez-vous.',
      ar: 'الاستشارات بموعد مسبق.',
      ary: 'الكشف بالموعد.',
    },
    servicesLabel: { fr: 'Actes et soins', ar: 'الخدمات', ary: 'الخدمات' },
  },

  dentistry: {
    accent: '#0f8a86',
    // Acts and prices first: a dental patient is comparing a specific treatment.
    sections: ['services', 'equipment', 'about', 'hours', 'insurance', 'location', 'faq', 'reviews', 'qr'],
    strapline: {
      fr: 'Soins dentaires, prothèse et esthétique.',
      ar: 'علاج الأسنان، التركيبات والتجميل.',
      ary: 'تصليح السنان، التركيبات والتجميل.',
    },
    servicesLabel: { fr: 'Soins et tarifs', ar: 'العلاجات والأثمنة', ary: 'العلاجات والثمن' },
  },

  orthopedics: {
    accent: '#3f6ea5',
    sections: ['services', 'equipment', 'about', 'hours', 'insurance', 'location', 'reviews', 'qr'],
    strapline: {
      fr: 'Traumatologie, articulations et rééducation.',
      ar: 'الرضوض، المفاصل وإعادة التأهيل.',
      ary: 'الكسور، المفاصل وإعادة التأهيل.',
    },
    servicesLabel: { fr: 'Actes pratiqués', ar: 'الخدمات', ary: 'الخدمات' },
  },

  gynecology: {
    accent: '#a8557f',
    // Trust before logistics; equipment (échographie) matters, prices rarely do.
    sections: ['about', 'services', 'equipment', 'hours', 'insurance', 'location', 'faq', 'reviews', 'qr'],
    strapline: {
      fr: 'Suivi gynécologique, grossesse et échographie.',
      ar: 'المتابعة النسائية، الحمل والتصوير بالصدى.',
      ary: 'المتابعة ديال النساء، الحمل والإيكوغرافي.',
    },
    servicesLabel: { fr: 'Suivi et examens', ar: 'المتابعة والفحوصات', ary: 'المتابعة والفحوصات' },
  },

  psychiatry: {
    accent: '#5f6caf',
    // Reviews sit last on purpose: someone deciding whether to seek help should
    // meet the practitioner and the practicalities first, not a star rating.
    sections: ['about', 'faq', 'hours', 'insurance', 'location', 'reviews', 'qr'],
    strapline: {
      fr: 'Consultations confidentielles, sur rendez-vous.',
      ar: 'استشارات سرّية، بموعد مسبق.',
      ary: 'استشارات سرّية، بالموعد.',
    },
    servicesLabel: { fr: 'Prise en charge', ar: 'الرعاية', ary: 'الرعاية' },
  },

  pediatrics: {
    accent: '#e08a3c',
    // Parents decide on when they can be seen, then on vaccination.
    sections: ['hours', 'services', 'about', 'insurance', 'location', 'faq', 'reviews', 'qr'],
    strapline: {
      fr: 'Suivi de l’enfant, vaccination et urgences.',
      ar: 'متابعة الطفل، التلقيح والحالات المستعجلة.',
      ary: 'متابعة الدراري، التلقيح والمستعجلات.',
    },
    servicesLabel: { fr: 'Suivi et vaccination', ar: 'المتابعة والتلقيح', ary: 'المتابعة والتلقيح' },
  },

  dermatology: {
    accent: '#c96f5a',
    sections: ['services', 'equipment', 'about', 'hours', 'insurance', 'location', 'faq', 'reviews', 'qr'],
    strapline: {
      fr: 'Peau, cheveux et ongles — médical et esthétique.',
      ar: 'الجلد، الشعر والأظافر — طبي وتجميلي.',
      ary: 'الجلد، الشعر والضفار — طبي وتجميلي.',
    },
    servicesLabel: { fr: 'Actes et tarifs', ar: 'الخدمات والأثمنة', ary: 'الخدمات والثمن' },
  },

  ophthalmology: {
    accent: '#2f7f9e',
    // Equipment is the differentiator here (OCT, champ visuel).
    sections: ['equipment', 'services', 'about', 'hours', 'insurance', 'location', 'reviews', 'qr'],
    strapline: {
      fr: 'Vue, dépistage et chirurgie de l’œil.',
      ar: 'البصر، الفحص وجراحة العين.',
      ary: 'البصر، الفحص وجراحة العين.',
    },
    servicesLabel: { fr: 'Examens et actes', ar: 'الفحوصات والخدمات', ary: 'الفحوصات والخدمات' },
  },

  cardiology: {
    accent: '#b5484c',
    sections: ['equipment', 'about', 'services', 'hours', 'insurance', 'location', 'reviews', 'qr'],
    strapline: {
      fr: 'Cœur, tension et épreuve d’effort.',
      ar: 'القلب، الضغط واختبار الجهد.',
      ary: 'القلب، الضغط واختبار الجهد.',
    },
    servicesLabel: { fr: 'Examens cardiaques', ar: 'فحوصات القلب', ary: 'فحوصات القلب' },
  },
};

/** Resolve a template key, falling back to `general` for anything unknown. */
export function getTemplate(key: string | null | undefined): Template {
  return TEMPLATES[key ?? ''] ?? TEMPLATES.general;
}

/**
 * The sections to render, in order.
 *
 * A personalised doctor may reorder; anything they omit is appended rather than
 * dropped, so a bad custom order can never hide their opening hours.
 */
export function resolveSections(
  template: Template,
  customOrder: string[] | undefined,
): SectionKey[] {
  if (!customOrder?.length) return template.sections;
  const allowed = new Set(template.sections);
  const chosen = customOrder.filter((s): s is SectionKey => allowed.has(s as SectionKey));
  const missing = template.sections.filter((s) => !chosen.includes(s));
  return [...chosen, ...missing];
}

/** Localised strapline, falling back through French. */
export function strapline(template: Template, locale: Locale): string {
  return template.strapline[locale] ?? template.strapline.fr ?? '';
}

export function servicesLabel(template: Template, locale: Locale): string {
  return template.servicesLabel[locale] ?? template.servicesLabel.fr ?? '';
}
