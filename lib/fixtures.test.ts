import { describe, expect, it } from 'vitest';
import { FIXTURE_DOCTORS, fixtureDoctor, fixtureRating } from './fixtures';
import { isOpenNow, telHref, whatsappHref } from './format';

/**
 * The fixtures exist to exercise every rendering branch of the doctor page.
 * These tests pin that guarantee: if someone "tidies" the fixture set into four
 * identically complete doctors, the sparse-profile paths silently stop being
 * covered and the demo stops matching what an imported doctor actually looks
 * like. Failing here is the signal to add a doctor back, not to relax the test.
 */

describe('fixture coverage', () => {
  it('includes a doctor with no opening hours', () => {
    expect(FIXTURE_DOCTORS.some((d) => d.opening_hours.length === 0)).toBe(true);
  });

  it('includes a doctor with no insurers on file', () => {
    expect(FIXTURE_DOCTORS.some((d) => d.insurances.length === 0)).toBe(true);
  });

  it('includes a doctor reachable on no WhatsApp number at all', () => {
    expect(
      FIXTURE_DOCTORS.some((d) => !whatsappHref(d.whatsapp ?? d.phone_mobile)),
    ).toBe(true);
  });

  it('includes a doctor with a mobile but no dedicated WhatsApp line', () => {
    // Exercises the fallback: the button still renders, using the mobile.
    expect(
      FIXTURE_DOCTORS.some((d) => !d.whatsapp && !!whatsappHref(d.phone_mobile)),
    ).toBe(true);
  });

  it('includes a doctor with no landline, so "Appeler" must use the mobile', () => {
    expect(
      FIXTURE_DOCTORS.some((d) => !d.phone_fixe && !!telHref(d.phone_mobile)),
    ).toBe(true);
  });

  it('includes a doctor open on a weekend day', () => {
    expect(
      FIXTURE_DOCTORS.some((d) =>
        d.opening_hours.some((h) => h.weekday === 5 || h.weekday === 6),
      ),
    ).toBe(true);
  });

  it('gives every doctor a reachable number of some kind', () => {
    for (const d of FIXTURE_DOCTORS) {
      expect(telHref(d.phone_fixe ?? d.phone_mobile)).not.toBeNull();
    }
  });
});

describe('fixture integrity', () => {
  it('has unique slugs', () => {
    const slugs = FIXTURE_DOCTORS.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('only exposes VERIFIED doctors, matching the real API contract', () => {
    for (const d of FIXTURE_DOCTORS) {
      expect(d.verification_status).toBe('VERIFIED');
    }
  });

  it('stores hours the page can actually evaluate', () => {
    for (const d of FIXTURE_DOCTORS) {
      for (const { weekday, ranges } of d.opening_hours) {
        expect(weekday).toBeGreaterThanOrEqual(0);
        expect(weekday).toBeLessThanOrEqual(6);
        for (const [from, to] of ranges) {
          expect(from).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
          expect(to).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
          expect(from < to).toBe(true);
        }
      }
      // Never throws, whatever the doctor's data looks like.
      expect(() => isOpenNow(d.opening_hours, d.timezone)).not.toThrow();
    }
  });
});

describe('lookups', () => {
  it('resolves a known slug and rejects an unknown one', () => {
    expect(fixtureDoctor('dr-amina-bennani')?.full_name).toBe('Dr. Amina Bennani');
    expect(fixtureDoctor('dr-nobody')).toBeNull();
  });

  it('returns null rather than a fake rating for an unrated doctor', () => {
    expect(fixtureRating('dr-salma-alaoui')).toBeNull();
    expect(fixtureRating('dr-amina-bennani')?.count).toBe(38);
  });
});
