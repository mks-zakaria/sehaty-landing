import { describe, expect, it } from 'vitest';
import { headings, inlines, parseMarkdown } from './markdown';

describe('the article body shape', () => {
  it('turns ## into real headings, not printed hashes', () => {
    // The failure this exists to prevent: the page showing
    // "## Quand consulter un médecin" to a reader.
    const blocks = parseMarkdown('Réponse directe.\n\n## Quand consulter un médecin\n\nAllez-y.');

    expect(blocks.map((b) => b.kind)).toEqual(['paragraph', 'heading', 'paragraph']);
    expect(headings('## Une\n\ntexte\n\n## Deux')).toEqual(['Une', 'Deux']);
  });

  it('joins wrapped lines into one paragraph and splits on blank lines', () => {
    const blocks = parseMarkdown('une ligne\nqui continue\n\nun autre paragraphe');

    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toMatchObject({ kind: 'paragraph' });
  });

  it('collects consecutive dashes into one list', () => {
    const blocks = parseMarkdown('avant\n\n- un\n- deux\n\naprès');

    expect(blocks.map((b) => b.kind)).toEqual(['paragraph', 'list', 'paragraph']);
    expect(blocks[1]).toMatchObject({ items: [[{ text: 'un', bold: false }], [{ text: 'deux', bold: false }]] });
  });
});

describe('bold runs', () => {
  it('marks the text between double stars', () => {
    expect(inlines('a **b** c')).toEqual([
      { text: 'a ', bold: false },
      { text: 'b', bold: true },
      { text: ' c', bold: false },
    ]);
  });

  it('leaves an unclosed marker alone rather than guessing', () => {
    // Better a visible stray ** than half the article silently rendered bold.
    expect(inlines('a ** b')).toEqual([{ text: 'a ** b', bold: false }]);
  });
});
