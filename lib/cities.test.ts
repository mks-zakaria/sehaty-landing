import { describe, expect, it } from 'vitest';
import { citySpecialtyLabel, isReservedSegment, type CitySpecialtyRef } from './cities';
import { cityUrl, citySpecialtyUrl } from './env';
import {
  fixtureCities,
  fixtureCityDirectory,
  fixtureCitySpecialties,
  fixtureDistricts,
} from './fixtures';

const DENTISTRY: CitySpecialtyRef = {
  slug: 'dentistry',
  name_en: 'Dentistry',
  name_fr: 'Dentiste',
  name_ar: 'طب الأسنان',
  name_ary: 'طبيب السنان',
  doctor_count: 1,
};

describe('reserved segments', () => {
  it('rejects the real root pages so they are never generated as cities', () => {
    // Next resolves /privacy before /[city] anyway, but generating it here
    // would emit the same path twice and split its ranking signal.
    for (const segment of [
      'dr',
      'blog',
      'privacy',
      'terms',
      'review-policy',
      'right-of-reply',
    ]) {
      expect(isReservedSegment(segment)).toBe(true);
    }
  });

  it('is case-insensitive', () => {
    expect(isReservedSegment('Privacy')).toBe(true);
  });

  it('allows real city slugs', () => {
    expect(isReservedSegment('casablanca')).toBe(false);
    expect(isReservedSegment('rabat')).toBe(false);
  });
});

describe('url helpers', () => {
  it('builds city and city+specialty paths', () => {
    expect(cityUrl('casablanca')).toBe('/casablanca');
    expect(citySpecialtyUrl('casablanca', 'dentistry')).toBe('/casablanca/dentistry');
  });
});

describe('specialty labels', () => {
  it('falls back through ary -> ar -> fr', () => {
    expect(citySpecialtyLabel(DENTISTRY, 'fr')).toBe('Dentiste');
    expect(citySpecialtyLabel(DENTISTRY, 'ar')).toBe('طب الأسنان');
    expect(citySpecialtyLabel(DENTISTRY, 'ary')).toBe('طبيب السنان');
  });

  it('uses the Arabic name when no Darija one exists', () => {
    expect(citySpecialtyLabel({ ...DENTISTRY, name_ary: null }, 'ary')).toBe('طب الأسنان');
  });
});

describe('city fixtures', () => {
  it('derives cities from the doctor fixtures', () => {
    const cities = fixtureCities();
    expect(cities.map((c) => c.slug)).toContain('casablanca');
    // Counts are derived, so they cannot drift from FIXTURE_DOCTORS.
    expect(cities[0].doctor_count).toBeGreaterThan(0);
  });

  it('lists districts derived from addresses', () => {
    const districts = fixtureDistricts('casablanca');
    const slugs = districts.map((d) => d.slug);
    // "Maârif" must fold to "maarif" — the URL people actually type.
    expect(slugs).toContain('maarif');
    expect(slugs).toContain('anfa');
  });

  it('counts specialties within the city', () => {
    const specialties = fixtureCitySpecialties('casablanca');
    expect(specialties.map((s) => s.slug).sort()).toEqual([
      'cardiology',
      'dentistry',
      'dermatology',
      'generalist',
    ]);
  });

  it('returns nothing for an unknown city', () => {
    expect(fixtureCitySpecialties('atlantis')).toEqual([]);
    expect(fixtureDistricts('atlantis')).toEqual([]);
    expect(fixtureCityDirectory('atlantis').total).toBe(0);
  });

  it('filters the directory by specialty', () => {
    const page = fixtureCityDirectory('casablanca', { specialty: 'dentistry' });
    expect(page.total).toBe(1);
    expect(page.doctors[0].slug).toBe('dr-amina-bennani');
  });

  it('filters the directory by district, folding accents', () => {
    const page = fixtureCityDirectory('casablanca', { district: 'maarif' });
    expect(page.doctors.map((d) => d.slug)).toEqual(['dr-amina-bennani']);
  });

  it('orders by rating so the listing leads with the best-reviewed', () => {
    const page = fixtureCityDirectory('casablanca');
    const stars = page.doctors.map((d) => d.avg_stars);
    expect([...stars].sort((a, b) => b - a)).toEqual(stars);
  });

  it('reports an unrated doctor as zero reviews, not a fake score', () => {
    const page = fixtureCityDirectory('casablanca');
    const unrated = page.doctors.find((d) => d.slug === 'dr-salma-alaoui');
    expect(unrated?.review_count).toBe(0);
  });
});
