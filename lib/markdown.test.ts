import { describe, expect, it } from 'vitest';
import { faqPairs, headings, inlines, parseMarkdown } from './markdown';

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

describe('faqPairs', () => {
  const body = [
    '## Quand consulter un médecin',
    '',
    '- Une douleur qui dure.',
    '',
    '## Questions fréquentes',
    '',
    "**Faut-il arrêter la mer ?** Oui, le temps du traitement.",
    '',
    '**Y a-t-il de la fièvre ?** Habituellement pas, ou peu.',
  ].join('\n');

  it('lifts each question with its answer', () => {
    expect(faqPairs(body)).toEqual([
      { question: 'Faut-il arrêter la mer ?', answer: 'Oui, le temps du traitement.' },
      { question: 'Y a-t-il de la fièvre ?', answer: 'Habituellement pas, ou peu.' },
    ]);
  });

  it('works on Arabic without the heading being hardcoded', () => {
    const ar = ['## أسئلة شائعة', '', '**هل نفقأ الفقاعات؟** لا، العناية تحت إشراف طبي.'].join('\n');
    expect(faqPairs(ar)).toEqual([
      { question: 'هل نفقأ الفقاعات؟', answer: 'لا، العناية تحت إشراف طبي.' },
    ]);
  });

  it('ignores emphasis that is not a question', () => {
    // A bold run with nothing after it is emphasis, and a paragraph that merely
    // contains bold mid-sentence is prose.
    expect(faqPairs('**Attention**')).toEqual([]);
    expect(faqPairs('Le risque est **réel** ici.')).toEqual([]);
  });

  it('finds nothing in an article without an FAQ', () => {
    expect(faqPairs('## Titre\n\nUn paragraphe simple.')).toEqual([]);
  });
});
