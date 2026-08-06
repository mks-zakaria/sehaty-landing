import { describe, expect, it } from 'vitest';
import { articleJsonLd } from './jsonld';
import type { Article } from './articles';

/**
 * The byline is a credential claim, so it gets a test.
 *
 * A doctor who wrote an article is a `Physician`; the editor who writes from
 * the literature is a `Person`. Collapsing those two — typing a non-clinician
 * as a Physician to inherit the authority — is a false claim about medical
 * credentials on medical content, which is both untrue and the specific thing
 * health-content review looks for. Easy to reintroduce with a one-line
 * "simplification", hence the assertions below.
 */

const article = (over: Partial<Article> = {}): Article =>
  ({
    id: 1,
    slug: 'lhypertension',
    title: "L'hypertension",
    summary: 'Résumé.',
    body: '',
    locale: 'fr',
    topic_key: 'htn',
    specialty_slug: 'cardiology',
    status: 'PUBLISHED',
    published_at: '2026-08-01T00:00:00Z',
    scheduled_for: null,
    review_note: null,
    author_id: null,
    author_name: null,
    author_slug: null,
    author_city: null,
    sources: [],
    images: [],
    translations: [],
    validations: [],
    helpful_votes: 0,
    total_votes: 0,
    ...over,
  }) as Article;

describe('articleJsonLd author', () => {
  it('credits the editor as a Person when no doctor wrote it', () => {
    const author = articleJsonLd(article()).author as Record<string, string>;
    expect(author['@type']).toBe('Person');
    expect(author.name).toBe('Zakaria Makhkhas');
    // Never the physician namespace — that URL is a credential claim of its own.
    expect(author.url).not.toContain('/dr/');
    expect(author.url).toContain('/editorial');
  });

  it('credits a doctor author as a Physician linked to their page', () => {
    const author = articleJsonLd(
      article({ author_name: 'Dr Amina Bennani', author_slug: 'dr-amina-bennani', author_id: 7 }),
    ).author as Record<string, string>;
    expect(author['@type']).toBe('Physician');
    expect(author.name).toBe('Dr Amina Bennani');
    expect(author.url).toContain('/dr/dr-amina-bennani');
  });

  it('never emits reviewedBy from the byline alone', () => {
    // An unreviewed article must not look reviewed. The editor writing it is
    // not a medical check, and reviewedBy is the field a reader trusts for that.
    expect(articleJsonLd(article()).reviewedBy).toBeUndefined();
  });
});
