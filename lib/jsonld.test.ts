import { describe, expect, it } from 'vitest';
import { doctorListJsonLd, jsonLdScript, physicianJsonLd } from './jsonld';
import { FIXTURE_DOCTORS, fixtureCityDirectory } from './fixtures';

const FULL = FIXTURE_DOCTORS[0]; // everything filled in
const SPARSE = FIXTURE_DOCTORS[2]; // no hours, no fee, no bio, landline only

describe('physicianJsonLd', () => {
  it('emits a Physician with the canonical url as its id', () => {
    const data = physicianJsonLd(FULL, { average: 4.7, count: 38 });
    expect(data['@type']).toBe('Physician');
    expect(data['@id']).toBe('https://sehaty.ma/dr/dr-amina-bennani');
  });

  it('expands each opening range into its own specification', () => {
    const data = physicianJsonLd(FULL, null);
    const hours = data.openingHoursSpecification as Record<string, string>[];
    // 5 split weekdays (2 ranges each) + Saturday morning = 11.
    expect(hours).toHaveLength(11);
    expect(hours[0]).toEqual({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'https://schema.org/Monday',
      opens: '09:00',
      closes: '12:30',
    });
  });

  it('maps weekday 6 to Sunday, not Saturday', () => {
    const sundayDoctor = FIXTURE_DOCTORS.find((d) =>
      d.opening_hours.some((h) => h.weekday === 6),
    )!;
    const hours = physicianJsonLd(sundayDoctor, null)
      .openingHoursSpecification as Record<string, string>[];
    expect(hours.at(-1)?.dayOfWeek).toBe('https://schema.org/Sunday');
  });

  it('prefers the district as addressLocality — it is what people search', () => {
    const address = physicianJsonLd(FULL, null).address as Record<string, string>;
    expect(address.addressLocality).toBe('Maârif');
    expect(address.addressRegion).toBe('Casablanca');
    expect(address.addressCountry).toBe('MA');
  });

  it('omits an aggregateRating when there are no reviews', () => {
    // A zero-count rating is invalid structured data and Google flags it.
    expect(physicianJsonLd(FULL, null).aggregateRating).toBeUndefined();
    expect(
      physicianJsonLd(FULL, { average: 0, count: 0 }).aggregateRating,
    ).toBeUndefined();
  });

  it('includes a rating when reviews exist', () => {
    const rating = physicianJsonLd(FULL, { average: 4.666, count: 38 })
      .aggregateRating as Record<string, number>;
    expect(rating.ratingValue).toBe(4.7);
    expect(rating.reviewCount).toBe(38);
  });

  it('omits every field the doctor has not supplied', () => {
    const data = physicianJsonLd(SPARSE, null);
    // Inventing values here would feed wrong data into search results.
    expect(data.openingHoursSpecification).toBeUndefined();
    expect(data.priceRange).toBeUndefined();
    expect(data.description).toBeUndefined();
    expect(data.image).toBeUndefined();
    expect(data.telephone).toBe('+212522364012');
  });

  it('falls back to the mobile when there is no landline', () => {
    const mobileOnly = FIXTURE_DOCTORS.find((d) => !d.phone_fixe)!;
    expect(physicianJsonLd(mobileOnly, null).telephone).toBe('+212670334455');
  });
});

describe('doctorListJsonLd', () => {
  it('numbers items from 1 in on-page order', () => {
    const page = fixtureCityDirectory('casablanca');
    const data = doctorListJsonLd(page.doctors, {
      name: 'Médecins à Casablanca',
      path: '/casablanca',
    });
    const items = data.itemListElement as Record<string, unknown>[];
    expect(data.numberOfItems).toBe(page.doctors.length);
    expect(items[0].position).toBe(1);
    expect(items.map((i) => i.name)).toEqual(page.doctors.map((d) => d.full_name));
  });

  it('handles an empty listing without inventing entries', () => {
    const data = doctorListJsonLd([], { name: 'Nowhere', path: '/nowhere' });
    expect(data.numberOfItems).toBe(0);
    expect(data.itemListElement).toEqual([]);
  });
});

describe('jsonLdScript', () => {
  it('escapes < so doctor-supplied text cannot close the script tag', () => {
    const evil = {
      ...FULL,
      bio: 'Bonjour</script><script>alert(1)</script>',
    };
    const rendered = jsonLdScript(physicianJsonLd(evil, null));
    expect(rendered).not.toContain('</script>');
    expect(rendered).toContain('\\u003c/script');
  });

  it('still parses back to the same object', () => {
    const data = physicianJsonLd(FULL, { average: 4.7, count: 38 });
    // The escape is a JSON string escape, so a parser round-trips it.
    expect(JSON.parse(jsonLdScript(data))).toEqual(data);
  });
});
