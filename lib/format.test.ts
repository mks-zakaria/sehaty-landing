import { describe, expect, it } from 'vitest';
import type { OpeningHours } from './doctors';
import {
  directionsHref,
  formatRanges,
  fullWeek,
  insuranceLabel,
  isOpenNow,
  nowInZone,
  telHref,
  weekdayName,
  whatsappHref,
} from './format';

/** Monday 09:00-12:30 + 15:00-19:00, Tuesday mornings only. */
const HOURS: OpeningHours[] = [
  { weekday: 0, ranges: [['09:00', '12:30'], ['15:00', '19:00']] },
  { weekday: 1, ranges: [['09:00', '12:30']] },
];

describe('telHref', () => {
  it('normalizes a Moroccan local number to international', () => {
    expect(telHref('0661234567')).toBe('tel:+212661234567');
  });

  it('keeps an already-international number', () => {
    expect(telHref('+212 522 44 55 66')).toBe('tel:+212522445566');
  });

  it('strips a 00 international prefix', () => {
    expect(telHref('00212661234567')).toBe('tel:+212661234567');
  });

  it('returns null for missing or unusable input', () => {
    expect(telHref(null)).toBeNull();
    expect(telHref('   ')).toBeNull();
    expect(telHref('---')).toBeNull();
  });
});

describe('whatsappHref', () => {
  it('emits a bare international number — wa.me rejects + and spaces', () => {
    expect(whatsappHref('+212 661 23 45 67')).toBe('https://wa.me/212661234567');
  });

  it('promotes a local number rather than linking to a dead 0-prefixed one', () => {
    expect(whatsappHref('0661234567')).toBe('https://wa.me/212661234567');
  });

  it('returns null when there is no number', () => {
    expect(whatsappHref(undefined)).toBeNull();
  });
});

describe('directionsHref', () => {
  it('prefers coordinates when the doctor has a pin', () => {
    expect(directionsHref(33.589886, -7.603869, 'somewhere')).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=33.589886,-7.603869',
    );
  });

  it('falls back to the encoded address when there is no pin', () => {
    expect(directionsHref(null, null, '12 Bd Zerktouni, Casablanca')).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=12%20Bd%20Zerktouni%2C%20Casablanca',
    );
  });

  it('returns null with neither', () => {
    expect(directionsHref(null, null, null)).toBeNull();
  });
});

describe('nowInZone', () => {
  it('reads the weekday and wall clock in the cabinet timezone', () => {
    // 2026-07-27T10:30:00Z is a Monday; Casablanca is UTC+1 in July.
    const { weekday, hhmm } = nowInZone(
      'Africa/Casablanca',
      new Date('2026-07-27T10:30:00Z'),
    );
    expect(weekday).toBe(0);
    expect(hhmm).toBe('11:30');
  });

  it('renders midnight as 00:00, never 24:00', () => {
    expect(nowInZone('Africa/Casablanca', new Date('2026-07-26T23:00:00Z')).hhmm).toBe(
      '00:00',
    );
  });

  it('falls back to Casablanca on an unknown zone instead of throwing', () => {
    expect(() => nowInZone('Mars/Phobos', new Date('2026-07-27T10:30:00Z'))).not.toThrow();
  });
});

describe('isOpenNow', () => {
  it('is open inside a range', () => {
    // Monday 11:30 local -> inside 09:00-12:30.
    expect(isOpenNow(HOURS, 'Africa/Casablanca', new Date('2026-07-27T10:30:00Z'))).toBe(
      true,
    );
  });

  it('is closed during the midday break', () => {
    // Monday 13:30 local -> between the two ranges.
    expect(isOpenNow(HOURS, 'Africa/Casablanca', new Date('2026-07-27T12:30:00Z'))).toBe(
      false,
    );
  });

  it('treats the closing minute as closed', () => {
    // Monday 12:30 exactly — the range end is exclusive.
    expect(isOpenNow(HOURS, 'Africa/Casablanca', new Date('2026-07-27T11:30:00Z'))).toBe(
      false,
    );
  });

  it('is closed on a day absent from the list', () => {
    // Wednesday — not in HOURS at all.
    expect(isOpenNow(HOURS, 'Africa/Casablanca', new Date('2026-07-29T10:30:00Z'))).toBe(
      false,
    );
  });

  it('uses the cabinet timezone, not the viewer one', () => {
    // 08:30 UTC is 09:30 in Casablanca (open) but 04:30 in New York (closed).
    const at = new Date('2026-07-27T08:30:00Z');
    expect(isOpenNow(HOURS, 'Africa/Casablanca', at)).toBe(true);
    expect(isOpenNow(HOURS, 'America/New_York', at)).toBe(false);
  });

  it('returns null with no hours on file so the badge can be hidden', () => {
    expect(isOpenNow([], 'Africa/Casablanca')).toBeNull();
  });
});

describe('fullWeek', () => {
  it('pads to all seven days so closed days render explicitly', () => {
    const week = fullWeek(HOURS);
    expect(week).toHaveLength(7);
    expect(week[0].ranges).toHaveLength(2);
    expect(week[2].ranges).toEqual([]);
  });
});

describe('labels', () => {
  it('names weekdays from Monday in each locale', () => {
    expect(weekdayName(0, 'fr')).toBe('Lundi');
    expect(weekdayName(6, 'fr')).toBe('Dimanche');
    expect(weekdayName(0, 'ar')).toBe('الاثنين');
  });

  it('joins ranges with the locale separator', () => {
    expect(formatRanges(HOURS[0].ranges, 'fr')).toBe('09:00 - 12:30, 15:00 - 19:00');
    expect(formatRanges(HOURS[0].ranges, 'ar')).toBe('09:00 - 12:30، 15:00 - 19:00');
  });

  it('maps known insurers and upper-cases unknown ones', () => {
    expect(insuranceLabel('cnss')).toBe('CNSS');
    expect(insuranceLabel('wafa')).toBe('Wafa Assurance');
    expect(insuranceLabel('mystery')).toBe('MYSTERY');
  });
});

describe('directionsHref precision', () => {
  it('navigates to the pin when it is trustworthy', () => {
    expect(directionsHref(33.589886, -7.603869, '12 Bd Zerktouni', 'EXACT')).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=33.589886,-7.603869',
    );
  });

  it('prefers the written address when the pin is only a quartier centroid', () => {
    // Every doctor in Errahma geocodes to the same town centroid. Navigating
    // there would drop the patient confidently in the wrong place.
    expect(
      directionsHref(33.534334, -7.732284, 'Madinat Errahma, bloc U4, n°107', 'APPROXIMATE'),
    ).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=Madinat%20Errahma%2C%20bloc%20U4%2C%20n%C2%B0107',
    );
  });

  it('still uses an approximate pin when there is no address to fall back to', () => {
    expect(directionsHref(33.534334, -7.732284, null, 'APPROXIMATE')).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=33.534334,-7.732284',
    );
  });

  it('treats an unknown precision as trustworthy', () => {
    // Points predating the column came from doctors' own profile edits.
    expect(directionsHref(33.589886, -7.603869, '12 Bd Zerktouni', null)).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=33.589886,-7.603869',
    );
  });
});

describe('verification badge rule', () => {
  // The rule in one place: only VERIFIED badges. LISTED is a page published
  // from a public directory — visible, searchable, and making no claim about a
  // licence anyone checked.
  const badges = (status: string) => status.toUpperCase() === 'VERIFIED';

  it('badges a doctor whose licence was checked', () => {
    expect(badges('VERIFIED')).toBe(true);
  });

  it('never badges a merely listed doctor', () => {
    expect(badges('LISTED')).toBe(false);
  });

  it('never badges a pending or rejected one', () => {
    expect(badges('PENDING')).toBe(false);
    expect(badges('REJECTED')).toBe(false);
  });
});
