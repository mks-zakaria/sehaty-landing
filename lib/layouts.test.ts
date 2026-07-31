import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LAYOUT,
  LAYOUTS,
  LAYOUT_TONES,
  SECTION_TONES,
  accentTint,
  getLayoutKey,
  sectionTone,
} from './layouts';

describe('resolving the design a page was put on', () => {
  it('falls back to classic for anything it does not ship', () => {
    // A retired key must produce a plainer page, never a broken one: the URL is
    // printed on a plaque in a waiting room.
    expect(getLayoutKey('brutalist')).toBe('classic');
    expect(getLayoutKey(null)).toBe('classic');
    expect(getLayoutKey(undefined)).toBe('classic');
    expect(getLayoutKey('')).toBe('classic');
  });

  it('returns each design it does ship', () => {
    for (const key of LAYOUTS) {
      expect(getLayoutKey(key)).toBe(key);
    }
  });

  it('defaults to the design every already-published page has', () => {
    expect(DEFAULT_LAYOUT).toBe('classic');
    expect(LAYOUTS[0]).toBe('classic');
  });

  it('gives every design a section tone', () => {
    for (const key of LAYOUTS) {
      expect(SECTION_TONES[LAYOUT_TONES[key]]).toBeDefined();
      expect(sectionTone(key).heading).toBeTruthy();
    }
  });
});

describe('tinting a band with the accent', () => {
  it('expands both hex forms', () => {
    expect(accentTint('#0f8a86', 0.07)).toBe('rgba(15, 138, 134, 0.07)');
    expect(accentTint('#abc', 0.5)).toBe('rgba(170, 187, 204, 0.5)');
    // The stored colour may carry an alpha pair; the requested alpha wins.
    expect(accentTint('#0f8a86ff', 0.1)).toBe('rgba(15, 138, 134, 0.1)');
  });

  it('is transparent rather than black for a colour it cannot read', () => {
    // Losing the wash is a small disappointment. A black band over black text is
    // an unreadable page.
    expect(accentTint('rebeccapurple', 0.07)).toBe('rgba(0, 0, 0, 0)');
    expect(accentTint('#', 0.07)).toBe('rgba(0, 0, 0, 0)');
    expect(accentTint('', 0.07)).toBe('rgba(0, 0, 0, 0)');
  });
});
