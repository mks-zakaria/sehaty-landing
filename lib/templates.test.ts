import { describe, expect, it } from 'vitest';
import {
  TEMPLATES,
  getTemplate,
  resolveSections,
  servicesLabel,
  strapline,
  type SectionKey,
} from './templates';

describe('template resolution', () => {
  it('falls back to general for an unknown or missing key', () => {
    expect(getTemplate('astrology')).toBe(TEMPLATES.general);
    expect(getTemplate(null)).toBe(TEMPLATES.general);
    expect(getTemplate(undefined)).toBe(TEMPLATES.general);
  });

  it('returns the specialty template when known', () => {
    expect(getTemplate('dentistry')).toBe(TEMPLATES.dentistry);
  });
});

describe('what actually differs between specialties', () => {
  it('leads with services for a dentist and with hours for a paediatrician', () => {
    // A dental patient compares a treatment; a parent compares availability.
    expect(TEMPLATES.dentistry.sections[0]).toBe('services');
    expect(TEMPLATES.pediatrics.sections[0]).toBe('hours');
  });

  it('leads with trust for psychiatry and gynaecology', () => {
    expect(TEMPLATES.psychiatry.sections[0]).toBe('about');
    expect(TEMPLATES.gynecology.sections[0]).toBe('about');
  });

  it('puts reviews last for psychiatry', () => {
    // Someone deciding whether to seek help should not meet a star rating first.
    const s = TEMPLATES.psychiatry.sections;
    expect(s.indexOf('reviews')).toBeGreaterThan(s.indexOf('about'));
    expect(s.filter((x) => x !== 'qr').at(-1)).toBe('reviews');
  });

  it('gives ophthalmology and cardiology an equipment-first page', () => {
    expect(TEMPLATES.ophthalmology.sections[0]).toBe('equipment');
    expect(TEMPLATES.cardiology.sections[0]).toBe('equipment');
  });

  it('gives every template a distinct accent from at least one other', () => {
    const accents = new Set(Object.values(TEMPLATES).map((t) => t.accent));
    expect(accents.size).toBeGreaterThan(5);
  });

  it('always keeps hours, location and the QR reachable', () => {
    // Whatever the specialty, a patient must be able to find and reach them.
    for (const [key, t] of Object.entries(TEMPLATES)) {
      expect(t.sections, key).toContain('hours');
      expect(t.sections, key).toContain('location');
      expect(t.sections, key).toContain('qr');
    }
  });
});

describe('custom section order', () => {
  it('uses the template order when there is no override', () => {
    expect(resolveSections(TEMPLATES.dentistry, [])).toEqual(TEMPLATES.dentistry.sections);
    expect(resolveSections(TEMPLATES.dentistry, undefined)).toEqual(
      TEMPLATES.dentistry.sections,
    );
  });

  it('honours a doctor’s ordering', () => {
    const order: SectionKey[] = ['about', 'services'];
    expect(resolveSections(TEMPLATES.dentistry, order).slice(0, 2)).toEqual(order);
  });

  it('appends anything omitted rather than dropping it', () => {
    // A bad custom order must never be able to hide the opening hours.
    const result = resolveSections(TEMPLATES.dentistry, ['about']);
    expect(result).toContain('hours');
    expect(result).toContain('location');
    expect([...result].sort()).toEqual([...TEMPLATES.dentistry.sections].sort());
  });

  it('ignores sections the template does not have', () => {
    const result = resolveSections(TEMPLATES.psychiatry, ['equipment', 'about']);
    expect(result).not.toContain('equipment');
    expect(result[0]).toBe('about');
  });
});

describe('copy', () => {
  it('is written for all three locales', () => {
    for (const [key, t] of Object.entries(TEMPLATES)) {
      for (const locale of ['fr', 'ar', 'ary'] as const) {
        expect(strapline(t, locale), `${key}/${locale}`).not.toBe('');
        expect(servicesLabel(t, locale), `${key}/${locale}`).not.toBe('');
      }
    }
  });

  it('names the services block per specialty rather than generically', () => {
    expect(servicesLabel(TEMPLATES.dentistry, 'fr')).toBe('Soins et tarifs');
    expect(servicesLabel(TEMPLATES.cardiology, 'fr')).toBe('Examens cardiaques');
  });
});
