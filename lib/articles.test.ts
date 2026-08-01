import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  MAX_ARTICLES,
  getArticle,
  languageAlternates,
  articleDir,
  bylines,
  countByLocale,
  decodeSlug,
  getArticles,
  relatedArticles,
  type Article,
} from './articles';

const BASE: Article = {
  id: 1,
  slug: 'hernie-discale',
  title: "C'est quoi une hernie discale ?",
  summary: null,
  body: 'x'.repeat(200),
  locale: 'fr',
  topic_key: null,
  translations: [],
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

  it('refuses to report an empty library when the API is down', async () => {
    // Returning [] here is indistinguishable from "nothing published yet", and
    // under ISR that emptiness is cached for an hour — a two-second blip would
    // blank the index and empty the sitemap.
    vi.stubGlobal('fetch', async () => {
      throw new Error('connection refused');
    });

    await expect(getArticles()).rejects.toThrow();
  });

  it('degrades quietly where the articles only decorate a page', async () => {
    vi.stubGlobal('fetch', async () => {
      throw new Error('connection refused');
    });

    await expect(getArticles({ soft: true })).resolves.toEqual([]);
  });
});

describe('getArticle', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reports a genuinely missing article as absent', async () => {
    vi.stubGlobal('fetch', async () => ({ status: 404, ok: false }) as unknown as Response);

    await expect(getArticle('never-written')).resolves.toBeNull();
  });

  it('does not turn an API outage into a missing article', async () => {
    // The page calls notFound() on null. Under ISR that 404 is cached and
    // served to a crawler, which reads it as "gone" rather than "try later" —
    // so a blip must never be able to delist an article.
    vi.stubGlobal('fetch', async () => ({ status: 502, ok: false }) as unknown as Response);
    await expect(getArticle('vitamine-d')).rejects.toThrow();

    vi.stubGlobal('fetch', async () => {
      throw new Error('ECONNRESET');
    });
    await expect(getArticle('vitamine-d')).rejects.toThrow();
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

describe('articleDir', () => {
  it('lays an article out by its own language, not the reader’s', () => {
    // The case this exists for: an Arabic article opened while the interface
    // is French. Keying direction off the UI renders half the library
    // backwards.
    expect(articleDir('ar')).toBe('rtl');
    expect(articleDir('ary')).toBe('rtl');
    expect(articleDir('fr')).toBe('ltr');
  });
});

describe('countByLocale', () => {
  it('counts the languages, most first', () => {
    const articles = [
      { ...BASE, slug: 'a', locale: 'fr' },
      { ...BASE, slug: 'b', locale: 'ar' },
      { ...BASE, slug: 'c', locale: 'ar' },
    ];
    expect(countByLocale(articles)).toEqual([
      ['ar', 2],
      ['fr', 1],
    ]);
  });

  it('has nothing to offer for an empty library', () => {
    expect(countByLocale([])).toEqual([]);
  });
});

describe('relatedArticles', () => {
  const heart = { ...BASE, slug: 'coeur', specialty_slug: 'cardiology', locale: 'fr' };
  const heartAr = { ...BASE, slug: 'قلب', specialty_slug: 'cardiology', locale: 'ar' };
  const heartFr = { ...BASE, slug: 'coeur-2', specialty_slug: 'cardiology', locale: 'fr' };
  const skin = { ...BASE, slug: 'peau', specialty_slug: 'dermatology', locale: 'fr' };

  it('never suggests the article you are already reading', () => {
    const out = relatedArticles(heart, [heart, skin]);
    expect(out.map((a) => a.slug)).toEqual(['peau']);
  });

  it('puts the same subject first, and prefers a language you can read', () => {
    const out = relatedArticles(heart, [skin, heartAr, heartFr]);
    expect(out.map((a) => a.slug)).toEqual(['coeur-2', 'قلب', 'peau']);
  });

  it('still fills the block when nothing shares the subject', () => {
    // A lone article on a new subject must not get an empty "read next".
    const orphan = { ...BASE, slug: 'seul', specialty_slug: 'urology', locale: 'fr' };
    expect(relatedArticles(orphan, [skin, heartAr]).length).toBe(2);
  });

  it('breaks ties on recency', () => {
    const older = { ...skin, slug: 'vieux', published_at: '2020-01-01T00:00:00Z' };
    const newer = { ...skin, slug: 'neuf', published_at: '2026-01-01T00:00:00Z' };
    const out = relatedArticles(heart, [older, newer]);
    expect(out.map((a) => a.slug)).toEqual(['neuf', 'vieux']);
  });

  it('honours the limit', () => {
    const many = Array.from({ length: 9 }, (_, i) => ({ ...skin, slug: `p${i}` }));
    expect(relatedArticles(heart, many).length).toBe(4);
    expect(relatedArticles(heart, many, 2).length).toBe(2);
  });
});

describe('surviving a blip', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('retries once before giving up', async () => {
    let calls = 0;
    vi.stubGlobal('fetch', async () => {
      calls += 1;
      if (calls === 1) throw new Error('ECONNRESET');
      return { ok: true, status: 200, json: async () => [] } as unknown as Response;
    });

    await expect(getArticles()).resolves.toEqual([]);
    expect(calls).toBe(2);
  });

  it('does not retry a 404 — that is an answer, not a failure', async () => {
    let calls = 0;
    vi.stubGlobal('fetch', async () => {
      calls += 1;
      return { ok: false, status: 404 } as unknown as Response;
    });

    await expect(getArticle('never-written')).resolves.toBeNull();
    expect(calls).toBe(1);
  });

  it('retries a 502 before failing', async () => {
    let calls = 0;
    vi.stubGlobal('fetch', async () => {
      calls += 1;
      return { ok: false, status: 502 } as unknown as Response;
    });

    await expect(getArticle('vitamine-d')).rejects.toThrow();
    expect(calls).toBe(2);
  });
});

describe('languageAlternates', () => {
  const fr = { ...BASE, slug: 'coup-de-soleil', locale: 'fr', topic_key: 'sunburn' };
  const ar = { ...BASE, slug: 'ضربة-شمس', locale: 'ar', topic_key: 'sunburn' };
  const other = { ...BASE, slug: 'autre', locale: 'fr', topic_key: 'kidney-stones' };

  it('is reciprocal and names a default', () => {
    const linked = { ...fr, translations: [{ locale: 'ar', slug: ar.slug, title: 'ض' }] };
    expect(languageAlternates(linked)).toEqual({
      fr: '/blog/coup-de-soleil',
      ar: '/blog/ضربة-شمس',
      // French is the site default, so it is what a reader outside both
      // audiences should land on.
      'x-default': '/blog/coup-de-soleil',
    });
  });

  it('recovers the pair from a list, where translations are not embedded', () => {
    // The sitemap reads the list endpoint, which does not carry them.
    expect(languageAlternates(fr, [fr, ar, other])).toEqual({
      fr: '/blog/coup-de-soleil',
      ar: '/blog/ضربة-شمس',
      'x-default': '/blog/coup-de-soleil',
    });
  });

  it('says nothing when an article stands alone', () => {
    // An hreflang set of one is worse than none: it claims a relationship that
    // does not exist.
    expect(languageAlternates({ ...fr, topic_key: null }, [fr, other])).toEqual({});
    expect(languageAlternates(fr, [fr])).toEqual({});
  });

  it('never groups two articles that share nothing but a language', () => {
    expect(languageAlternates(fr, [fr, other])).toEqual({});
  });
});
