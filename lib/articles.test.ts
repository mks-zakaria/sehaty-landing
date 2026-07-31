import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  MAX_ARTICLES,
  bylines,
  decodeSlug,
  getArticles,
  type Article,
} from './articles';

const BASE: Article = {
  id: 1,
  slug: 'hernie-discale',
  title: "C'est quoi une hernie discale ?",
  summary: null,
  body: 'x'.repeat(200),
  locale: 'fr',
  specialty_slug: 'orthopedics',
  status: 'PUBLISHED',
  published_at: '2026-07-30T10:00:00Z',
  author_id: null,
  author_name: null,
  author_slug: null,
  author_city: null,
  sources: [{ work: "Gray's Anatomy", locator: '41e éd.' }],
  images: [],
  validations: [],
  helpful_votes: 0,
  total_votes: 0,
};

describe('who the article says stands behind it', () => {
  it('puts the author first, then the doctors who signed it', () => {
    const signed = bylines({
      ...BASE,
      author_id: 7,
      author_name: 'Dr Amina Bennani',
      author_slug: 'dr-amina-bennani-casablanca',
      author_city: 'Casablanca',
      validations: [
        {
          doctor_id: 9,
          full_name: 'Dr Karim Alami',
          slug: 'dr-karim-alami-rabat',
          city: 'Rabat',
          verdict: 'RECTIFIED',
          note: 'La sciatique n’est pas systématique.',
          validated_at: '2026-07-30T09:00:00Z',
        },
      ],
    });

    expect(signed.map((b) => b.verdict)).toEqual(['AUTHOR', 'RECTIFIED']);
    expect(signed.map((b) => b.doctorId)).toEqual([7, 9]);
    expect(signed.map((b) => b.slug)).toEqual([
      'dr-amina-bennani-casablanca',
      'dr-karim-alami-rabat',
    ]);
  });

  it('drops a name with no page to link to', () => {
    // An unlinked physician name on a medical article is a claim the reader
    // cannot check — worse than showing nobody.
    const signed = bylines({
      ...BASE,
      validations: [
        {
          doctor_id: 9,
          full_name: 'Dr Karim Alami',
          slug: null,
          city: 'Rabat',
          verdict: 'VALIDATED',
          note: null,
          validated_at: null,
        },
      ],
    });

    expect(signed).toEqual([]);
  });

  it('is empty for an unsigned platform article', () => {
    // Which is why the page shows no "validated by" block at all rather than an
    // empty heading implying someone checked it.
    expect(bylines(BASE)).toEqual([]);
  });
});


describe('asking the API for articles', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('never asks for more than the API will serve', async () => {
    // The API caps `limit` at 200 and 422s above it, which `res.ok` turns into an
    // empty list — a total, silent failure that reads as "nothing published yet".
    // That is exactly how the sitemap shipped with no articles in it.
    const calls: string[] = [];
    vi.stubGlobal('fetch', async (url: string) => {
      calls.push(url);
      return { ok: true, json: async () => [] } as unknown as Response;
    });

    await getArticles({ limit: 500 });

    expect(calls[0]).toContain(`limit=${MAX_ARTICLES}`);
    expect(calls[0]).not.toContain('limit=500');
  });

  it('is empty rather than broken when the API is down', async () => {
    vi.stubGlobal('fetch', async () => {
      throw new Error('connection refused');
    });

    await expect(getArticles()).resolves.toEqual([]);
  });
});

describe('slugs that are not ASCII', () => {
  it('does not double-encode a slug the router already encoded', () => {
    // Next hands non-ASCII dynamic params back percent-encoded. Encoding again
    // produced %25D8%25A7… and every Arabic article 404'd while every French one
    // worked — the bug hid behind the fact that ASCII survives both paths.
    const arabic = 'التعب-الدائم-هل-يمكن-أن-يكون-فقر-دم';

    expect(decodeSlug(encodeURIComponent(arabic))).toBe(arabic);
    expect(decodeSlug(arabic)).toBe(arabic);
  });

  it('leaves a stray percent alone rather than throwing', () => {
    expect(decodeSlug('100%-naturel')).toBe('100%-naturel');
  });
});
